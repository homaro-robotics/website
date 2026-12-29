import assert from "node:assert/strict";
import { generateKeyPairSync, sign } from "node:crypto";
import test from "node:test";
import { googleEmail } from "./google-token.ts";

const pair = () => generateKeyPairSync("rsa", { modulusLength: 2048 });
const google = pair();
const keys = async () => [{ ...google.publicKey.export({ format: "jwk" }), kid: "k1" }];
const good = { aud: "me", iss: "https://accounts.google.com", exp: Date.now() / 1000 + 60, email: "Dev@Gmail.com", email_verified: true };

function token(claims, { key = google.privateKey, alg = "RS256" } = {}) {
  const enc = (v) => Buffer.from(JSON.stringify(v)).toString("base64url");
  const data = `${enc({ alg, kid: "k1" })}.${enc(claims)}`;
  return `${data}.${sign("RSA-SHA256", Buffer.from(data), key).toString("base64url")}`;
}

test("accepts only valid tokens issued for this site", async () => {
  const check = (t) => googleEmail(t, "me", keys);
  assert.equal(await check(token(good)), "dev@gmail.com");
  assert.equal(await check(token(good, { key: pair().privateKey })), null, "forged signature");
  assert.equal(await check(token(good, { alg: "none" })), null, "wrong algorithm");
  assert.equal(await check(token({ ...good, aud: "other-site" })), null, "another site's token");
  assert.equal(await check(token({ ...good, iss: "evil.com" })), null, "wrong issuer");
  assert.equal(await check(token({ ...good, exp: 1 })), null, "expired");
  assert.equal(await check(token({ ...good, email_verified: false })), null, "unverified email");
  assert.equal(await check("rubbish"), null);
});
