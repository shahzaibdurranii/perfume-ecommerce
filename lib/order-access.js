import crypto from "crypto";

function getOrderAccessSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!secret) {
    throw new Error("ADMIN_SESSION_SECRET must be configured.");
  }

  return secret;
}

export function createOrderAccessToken(orderNumber) {
  return crypto
    .createHmac("sha256", getOrderAccessSecret())
    .update(`order-access:${orderNumber}`)
    .digest("hex");
}

export function isValidOrderAccessToken(orderNumber, token) {
  if (typeof token !== "string" || !/^[a-f0-9]{64}$/i.test(token)) {
    return false;
  }

  const expected = createOrderAccessToken(orderNumber);
  const providedBuffer = Buffer.from(token, "hex");
  const expectedBuffer = Buffer.from(expected, "hex");

  return (
    providedBuffer.length === expectedBuffer.length &&
    crypto.timingSafeEqual(providedBuffer, expectedBuffer)
  );
}
