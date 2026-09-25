const { prisma } = require("../lib/prisma");

async function test() {
  console.log("Testing connection...");
  const categories = await prisma.category.findMany();
  console.log("Categories found:", categories.map(c => ({ id: c.id, name: c.name })));

  // Test payload similar to what ProductForm sends
  const testPayload = {
    name: "Test Product " + Date.now(),
    basePrice: 2500,
    stock: 10,
    status: "PUBLISHED",
    featured: false,
    categoryId: categories[0]?.id || null,
    options: [
      { name: "Size", values: ["50ml", "100ml"] }
    ],
    variants: [
      {
        title: "50ml",
        sku: "TEST-50",
        price: 2500,
        stock: 5,
        optionValuePairs: [{ optionName: "Size", valueName: "50ml" }]
      },
      {
        title: "100ml",
        sku: "TEST-100",
        price: 4500,
        stock: 5,
        optionValuePairs: [{ optionName: "Size", valueName: "100ml" }]
      }
    ]
  };

  console.log("Attempting to create product via Prisma transaction...");
  try {
    const finalSlug = "test-product-" + Date.now();
    const result = await prisma.$transaction(async (tx) => {
      const product = await tx.product.create({
        data: {
          name: testPayload.name,
          slug: finalSlug,
          basePrice: testPayload.basePrice,
          stock: testPayload.stock,
          status: testPayload.status,
          categoryId: testPayload.categoryId,
        }
      });

      const optionMap = {};
      const optionValueMap = {};

      for (let pos = 0; pos < testPayload.options.length; pos++) {
        const opt = testPayload.options[pos];
        const createdOpt = await tx.productOption.create({
          data: {
            productId: product.id,
            name: opt.name,
            position: pos,
          }
        });
        optionMap[opt.name] = createdOpt;

        for (const val of opt.values) {
          const createdVal = await tx.productOptionValue.create({
            data: {
              optionId: createdOpt.id,
              name: val,
            }
          });
          optionValueMap[`${opt.name}:${val}`] = createdVal;
        }
      }

      for (const variant of testPayload.variants) {
        const createdVariant = await tx.productVariant.create({
          data: {
            productId: product.id,
            title: variant.title,
            sku: variant.sku,
            price: variant.price,
            stock: variant.stock,
          }
        });

        for (const pair of variant.optionValuePairs) {
          const key = `${pair.optionName}:${pair.valueName}`;
          const valObj = optionValueMap[key];
          if (valObj) {
            await tx.variantOptionValue.create({
              data: {
                variantId: createdVariant.id,
                optionValueId: valObj.id,
              }
            });
          }
        }
      }

      return product;
    });

    console.log("SUCCESS! Created product ID:", result.id);
  } catch (err) {
    console.error("TRANSACTION ERROR:", err);
  }
}

test().catch(console.error).finally(() => process.exit(0));
