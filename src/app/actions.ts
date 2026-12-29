"use server";

import { resolveMx } from "node:dns/promises";
import { googleEmail } from "@/lib/google-token";

export type WaitlistState = { status: "idle" | "done" | "error"; message?: string; email?: string; robot?: string; offerContact?: boolean };

// False only when DNS says the domain takes no mail. A lookup outage must not turn people away.
// ponytail: proves the domain, not the mailbox. A confirmation email is the upgrade.
async function takesMail(domain: string) {
  try {
    // An empty exchange is a "null MX": the domain refuses all mail.
    return (await resolveMx(domain)).some((record) => record.exchange);
  } catch (error) {
    const { code } = error as NodeJS.ErrnoException;
    return code !== "ENOTFOUND" && code !== "ENODATA";
  }
}

// A leading apostrophe makes a sheet store the value as text, never run it as a formula.
const sheetText = (value: string) => (/^[=+\-@]/.test(value) ? `'${value}` : value);

// Appends the email to a Google Sheet through an Apps Script web app (docs/waitlist-sheet.md).
export async function joinWaitlist(_: WaitlistState, form: FormData): Promise<WaitlistState> {
  // Honeypot: people never see this field, bots fill it.
  if (form.get("company")) return { status: "done" };

  const robot = String(form.get("robot") ?? "").trim().slice(0, 500);
  const token = String(form.get("google") ?? "");
  let email: string;
  if (token) {
    const verified = await googleEmail(token, process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? "");
    if (!verified) return { status: "error", message: "Google sign-in expired. Use your email instead.", robot };
    email = verified;
  } else {
    email = String(form.get("email") ?? "").trim().toLowerCase();
    // Any provider is fine. A leading = + - @ is refused so a sheet never reads it as a formula.
    if (email.length > 254 || !/^[^=+\-@\s][^\s@]*@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { status: "error", message: "Enter a valid email address.", email, robot };
    }
    if (!(await takesMail(email.slice(email.lastIndexOf("@") + 1)))) {
      return { status: "error", message: "That domain can't receive email. Check the spelling.", email, robot };
    }
  }

  const failed: WaitlistState = {
    status: "error",
    message: "We couldn't save your email. Try again, or write to us.",
    email,
    robot,
    offerContact: true,
  };
  const url = process.env.WAITLIST_SHEET_URL;
  if (!url) {
    console.error("WAITLIST_SHEET_URL is not set");
    return failed;
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      body: new URLSearchParams({
        email: sheetText(email),
        robot: sheetText(robot),
        source: token ? "Google" : "Email",
        key: process.env.WAITLIST_SHEET_KEY ?? "",
      }),
      signal: AbortSignal.timeout(10_000),
    });
    // Apps Script answers 200 even when the script throws, so check the body.
    const body = await res.json();
    if (body.ok !== true) throw new Error("sheet did not confirm");
    return { status: "done" };
  } catch (error) {
    console.error("Waitlist save failed", error);
    return failed;
  }
}
