"use client";

import { useActionState, useId, useRef, useState } from "react";
import { joinWaitlist, type WaitlistState } from "@/app/actions";
import { site } from "@/content/site";
import { Cross, Spinner } from "./icons";

const initial: WaitlistState = { status: "idle" };
const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

type GoogleId = {
  initialize(options: { client_id: string; callback: (response: { credential: string }) => void }): void;
  renderButton(parent: HTMLElement, options: Record<string, string | number>): void;
};
declare global {
  interface Window { google?: { accounts: { id: GoogleId } } }
}

// Google's script loads the first time someone opens the pop-up, not with the page.
let script: Promise<void> | undefined;
function loadGoogle() {
  script ??= new Promise((resolve, reject) => {
    const el = document.createElement("script");
    el.src = "https://accounts.google.com/gsi/client";
    el.onload = () => resolve();
    el.onerror = () => { script = undefined; reject(new Error("Google sign-in did not load")); };
    document.head.append(el);
  });
  return script;
}

// For display only. The server checks the token itself.
function emailIn(token: string): string {
  const body = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
  return JSON.parse(atob(body)).email;
}

const field = "mt-2 w-full rounded-[8px] border border-muted/40 bg-deep px-4";

// "lg" is the view's one coral button; "sm" is the quiet header version.
export function Waitlist({ size = "lg" }: { size?: "lg" | "sm" }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const googleSlot = useRef<HTMLDivElement>(null);
  const id = useId();
  const [state, action, pending] = useActionState(joinWaitlist, initial);
  const [token, setToken] = useState("");
  const [googleReady, setGoogleReady] = useState(false);
  const look =
    size === "lg"
      ? "h-12 rounded-[8px] bg-coral px-6 text-navy hover:bg-[#ff9182]"
      : "h-10 rounded-[6px] border border-muted/40 px-4 text-[15px] hover:bg-raised";

  async function open() {
    dialog.current?.showModal();
    if (!clientId || token || state.status === "done") return;
    try {
      await loadGoogle();
      const slot = googleSlot.current;
      if (!slot || !window.google) return;
      // Set on every open: the page has several of these buttons and Google keeps one callback.
      window.google.accounts.id.initialize({ client_id: clientId, callback: ({ credential }) => setToken(credential) });
      slot.replaceChildren();
      window.google.accounts.id.renderButton(slot, { theme: "outline", size: "large", text: "continue_with", width: Math.min(slot.clientWidth, 400) });
      setGoogleReady(true);
    } catch {
      setGoogleReady(false); // the email field still works
    }
  }

  return (
    <>
      <button type="button" onClick={open} className={`cursor-pointer font-semibold whitespace-nowrap transition-colors ${look}`}>
        Join waitlist
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={`${id}-title`}
        // A click on the backdrop targets the dialog element itself.
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="m-auto w-[min(28rem,calc(100%-2rem))] rounded-[16px] border border-muted/25 bg-raised p-0 text-left text-base text-paper backdrop:bg-deep/80 open:animate-[rise_300ms_cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none"
      >
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <h2 id={`${id}-title`} className="text-2xl font-semibold">
              {state.status === "done" ? "You're on the waitlist" : "Join the waitlist"}
            </h2>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className="-m-2 cursor-pointer p-2 text-muted hover:text-paper">
              <Cross />
            </button>
          </div>
          {state.status === "done" ? (
            <p role="status" className="mt-4">We&apos;ll email you when your spot opens.</p>
          ) : (
            <form action={action} className="mt-6 space-y-4">
              {token ? (
                <p className="flex flex-wrap justify-between gap-2">
                  <span>Signed in as {emailIn(token)}</span>
                  <button type="button" onClick={() => { setToken(""); setGoogleReady(false); }} className="cursor-pointer text-muted underline underline-offset-4 hover:text-paper">
                    Use email instead
                  </button>
                  <input type="hidden" name="google" value={token} />
                </p>
              ) : (
                <>
                  {clientId && (
                    <div className={googleReady ? "" : "h-0 overflow-hidden"}>
                      {/* Google draws its own button here; the light scheme keeps its frame transparent */}
                      <div ref={googleSlot} className="flex justify-center [color-scheme:light]" />
                      <p className="mt-4 flex items-center gap-4 text-sm text-muted before:h-px before:flex-1 before:bg-muted/25 after:h-px after:flex-1 after:bg-muted/25">or</p>
                    </div>
                  )}
                  <div>
                    <label htmlFor={`${id}-email`} className="block text-muted">Email</label>
                    <input id={`${id}-email`} name="email" type="email" key={state.email} defaultValue={state.email} required maxLength={254} autoComplete="email" className={`${field} h-12`} />
                  </div>
                </>
              )}
              <div>
                <label htmlFor={`${id}-robot`} className="block text-muted">Your robot and task (optional)</label>
                <textarea id={`${id}-robot`} name="robot" key={state.robot} defaultValue={state.robot} rows={2} maxLength={500} className={`${field} resize-none py-3`} />
              </div>
              <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              {state.status === "error" && (
                <p role="alert" className="text-sm">
                  {state.message}{" "}
                  {state.offerContact && <a href={`mailto:${site.contactEmail}`} className="underline">{site.contactEmail}</a>}
                </p>
              )}
              <button type="submit" disabled={pending} className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-coral font-semibold text-navy hover:bg-[#ff9182] disabled:cursor-wait disabled:opacity-70">
                {pending && <Spinner />}
                {pending ? "Saving" : "Join waitlist"}
              </button>
              <p className="text-sm text-muted">We only use this to contact you about Homaro.</p>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
