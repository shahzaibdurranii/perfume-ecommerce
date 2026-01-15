
import Image from 'next/image';
import Link from 'next/link';
import { Leaf, FlaskConical, Feather } from 'lucide-react';


export default function AboutPage() {
  return (

    <main className="bg-white text-gray-900 ">

      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center text-center">
        <Image
          src="/images/banner.jpg" 
          alt="Artistic display of Éclat Parfums"
          layout="fill"
          objectFit="cover"
          className="z-0"
          priority
        />
        <div className="absolute inset-0 bg-white opacity-60 z-10"></div>

        <div className="relative z-20 p-6 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-serif font-light text-black mb-4">
            The Soul of Scent
          </h1>
          <p className="text-lg md:text-xl text-gray-700">
            We believe perfume is an art form. A memory. A silent expression of
            self.
          </p>
        </div>
      </section>

     
      <section className="container mx-auto py-24 px-6 grid md:grid-cols-2 gap-16 items-center">
        
        <div className="relative h-96 w-full rounded-sm overflow-hidden">
          <Image
            src="/images/mens.jpg" 
            alt="The founders of Éclat Parfums in their workshop"
            layout="fill"
            objectFit="cover"
          />
        </div>


        <div>
          <h2 className="text-3xl md:text-4xl font-serif font-light text-black mb-6">
            From a Memory to a Masterpiece
          </h2>
          <p className="text-gray-700 mb-4 leading-relaxed">

            Éclat Parfums was born from a simple, powerful idea: to capture
            life's most fleeting moments in a bottle. Founded in 2023 by master
            perfumer Elara Dubois, our journey began in a small Parisian
            atelier, driven by a passion for rare ingredients and the timeless
            art of French perfumery.
          </p>
          <p className="text-gray-700 leading-relaxed">

            We are not just a brand; we are storytellers. Each fragrance is a
            chapter, a blend of tradition and modernity designed to evoke
            emotion, stir memory, and become an unseen, unforgettable part of
            who you are.
          </p>
        </div>
      </section>


      <section className="bg-gray-50 py-24 px-6">
        <div className="container mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-light text-black mb-4">
              The Art of Perfumery
            </h2>
            <p className="text-gray-700">
              Our commitment to quality is uncompromising. We blend artisanal
              craftsmanship with a modern conscience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">

            <div className="flex flex-col items-center">
              <div className="p-4 bg-white border border-gray-200 rounded-full mb-4">
                <Leaf className="text-black h-10 w-10" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold text-black mb-2">
                Rarest Ingredients
              </h3>
              <p className="text-gray-700">

                We travel the
                globe to source the finest, ethically-harvested botanicals—from
                Grasse jasmine to Madagascan vanilla.
              </p>
            </div>


            <div className="flex flex-col items-center">
              <div className="p-4 bg-white border border-gray-200 rounded-full mb-4">
                <FlaskConical
                  className="text-black h-10 w-10"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="text-xl font-semibold text-black mb-2">
                Small-Batch Craft
              </h3>
              <p className="text-gray-700">

                Every fragrance is meticulously blended, macerated, and bottled
                in small batches to ensure unparalleled quality and potency.
              </p>
            </div>


            <div className="flex flex-col items-center">
              <div className="p-4 bg-white border border-gray-200 rounded-full mb-4">
                <Feather className="text-black h-10 w-10" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold text-black mb-2">
                Sustainable Luxury
              </h3>
              <p className="text-gray-700">

                We are 100% cruelty-free. Our packaging is recyclable and
                designed to be as beautiful as it is responsible.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto py-24 px-6 grid md:grid-cols-2 gap-16 items-center">

        <div>
          <h2 className="text-3xl md:text-4xl font-serif font-light text-black mb-6">
            A Note from Our Founder
          </h2>
          <blockquote className="border-l-4 border-gray-400 pl-6 text-gray-800 italic text-xl md:text-2xl leading-relaxed">

            "Scent is the most powerful link to memory. My dream was to create
            fragrances that do more than just smell good—they feel like a
            rediscovered memory, a hidden part of yourself."
          </blockquote>
          <p className="mt-6 text-black font-semibold text-lg">

           Founder - Premium Perfume Store
          </p>
          <p className="text-gray-700">Master Perfumer & Founder</p>
        </div>


        <div className="relative h-96 w-full rounded-sm overflow-hidden order-first md:order-last">

          <Image
            src="/images/hero1.jpg" 
            alt="Elara Dubois, founder of Éclat Parfums"
            layout="fill"
            objectFit="cover"
            objectPosition="top"
          />
        </div>
      </section>

      <section className="bg-gray-50 py-24 px-6 text-center">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif font-light text-black mb-6">
            Find Your Signature
          </h2>
          <p className="text-gray-700 max-w-xl mx-auto mb-8">
            Your story is unique. Your scent should be too. Explore our
            collections and find the fragrance that speaks to you.
          </p>
          <Link
            href="/products" 
            className="inline-block bg-black text-white font-bold py-3 px-10 rounded-2xl uppercase tracking-wider
                       transition-all duration-300 hover:bg-gray-800 hover:shadow-lg"
          >
            Shop All Perfumes
          </Link>
        </div>
      </section>
    </main>
  );
}