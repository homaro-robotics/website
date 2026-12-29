import { createPublicKey, verify, type JsonWebKey } from "node:crypto";

type Jwk = JsonWebKey & { kid: string };

async function googleKeys(): Promise<Jwk[]> {
  const res = await fetch("https://www.googleapis.com/oauth2/v3/certs", { signal: AbortSignal.timeout(5_000) });
  return (await res.json()).keys;
}

// The email in a Google sign-in token, or null when the token isn't a valid, current one issued for this site.
export async function googleEmail(token: string, clientId: string, getKeys = googleKeys): Promise<string | null> {
  try {
    const [head, body, signature] = token.split(".");
    const parse = (part: string) => JSON.parse(Buffer.from(part, "base64url").toString());
    const { alg, kid } = parse(head);
    const jwk = (await getKeys()).find((key) => key.kid === kid);
    if (alg !== "RS256" || !jwk) return null;
    const key = createPublicKey({ key: jwk, format: "jwk" });
    if (!verify("RSA-SHA256", Buffer.from(`${head}.${body}`), key, Buffer.from(signature, "base64url"))) return null;

    const claims = parse(body);
    const ours =
      claims.aud === clientId &&
      ["https://accounts.google.com", "accounts.google.com"].includes(claims.iss) &&
      claims.exp * 1000 > Date.now() &&
      claims.email_verified === true;
    return ours ? String(claims.email).toLowerCase() : null;
  } catch (error) {
    console.error("Google token check failed", error);
    return null;
  }
}
