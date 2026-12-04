import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, Check, X } from "lucide-react";
import { form } from "../content";

type Values = { name: string; email: string; phone: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;
type Status = "idle" | "sending" | "sent" | "error" | "not-connected";

const empty: Values = { name: "", email: "", phone: "", message: "" };

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.phone.replace(/[^\d]/g, "").length < 7) e.phone = "Please enter a valid phone number.";
  return e;
}

export default function ContactModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const panel = useRef<HTMLDivElement>(null);
  const firstField = useRef<HTMLInputElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const titleId = useId();

  // Open / close side effects: scroll lock, focus, Escape, focus trap
  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => firstField.current?.focus(), 350);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>("button, input, textarea, a[href]");
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      lastFocus.current?.focus();
    };
  }, [open, onClose]);

  // Reset a finished form after it closes
  useEffect(() => {
    if (open || status === "idle" || status === "sending") return;
    const t = setTimeout(() => {
      if (status === "sent") setValues(empty);
      setStatus("idle");
      setTouched({});
      setErrors({});
    }, 700);
    return () => clearTimeout(t);
  }, [open, status]);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [k]: e.target.value };
    setValues(next);
    if (touched[k]) setErrors(validate(next));
  };
  const blur = (k: keyof Values) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validate(values));
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("company")) return; // honeypot: bots fill hidden fields
    const errs = validate(values);
    setErrors(errs);
    setTouched({ name: true, email: true, phone: true, message: true });
    if (Object.keys(errs).length) {
      panel.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
      return;
    }
    if (!form.endpoint) {
      setStatus("not-connected");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(form.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...form.extra, ...values, company: fd.get("company") ?? "" }),
      });
      setStatus(res.ok ? "sent" : res.status === 503 ? "not-connected" : "error");
    } catch {
      setStatus("error");
    }
  };

  const done = status === "sent";

  return createPortal(
    <div
      className={`fixed inset-0 z-[75] flex items-end justify-center sm:items-center sm:p-4 ${open ? "" : "pointer-events-none"}`}
      aria-hidden={!open}
    >
      {/* backdrop */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-pine/85 backdrop-blur-sm transition-opacity duration-700 ease-[var(--ease-lux)] ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Panel: always fits the viewport. Full screen on phones; on larger screens
          it is as tall as the window allows (capped), and the message box absorbs the difference. */}
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`relative flex h-[100dvh] w-full flex-col overflow-y-auto overscroll-contain bg-paper text-left text-ink shadow-2xl transition-all duration-700 ease-[var(--ease-lux)] sm:h-[min(46rem,calc(100dvh-2rem))] sm:max-w-2xl ${
          open ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
        }`}
      >
        {/* gold top rule */}
        <span
          className={`absolute inset-x-0 top-0 block h-[3px] origin-left bg-gold transition-transform delay-300 duration-1000 ease-[var(--ease-lux)] ${
            open ? "scale-x-100" : "scale-x-0"
          }`}
        />
        <button
          type="button"
          onClick={onClose}
          className="absolute top-[clamp(0.5rem,1.6vh,1.25rem)] right-[clamp(0.5rem,1.6vh,1.25rem)] z-10 grid h-11 w-11 place-items-center text-ink/60 transition-colors hover:text-night"
          aria-label="Close"
          tabIndex={open ? 0 : -1}
        >
          <X size={22} strokeWidth={1.25} />
        </button>

        <div className="flex min-h-0 flex-1 flex-col px-6 pt-[clamp(2.5rem,6vh,4rem)] pb-[clamp(1.25rem,4vh,3rem)] sm:px-12">
          {done ? (
            <div className="my-auto py-6 text-center" role="status">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-gold text-gold-ink">
                <Check size={28} strokeWidth={1.5} />
              </span>
              <h2 id={titleId} className="mt-8 font-serif text-4xl font-bold text-night">
                {form.successTitle}
                {values.name.trim() ? `, ${values.name.trim().split(" ")[0]}` : ""}.
              </h2>
              <p className="mx-auto mt-4 max-w-sm text-[1.05rem] leading-relaxed text-mute">{form.successBody}</p>
              <button
                type="button"
                onClick={onClose}
                className="btn-lux mt-10 text-[0.85rem] font-bold tracking-[0.24em] text-night uppercase"
              >
                Close
              </button>
            </div>
          ) : (
            <>
              <p className="label text-gold-ink [@media(max-height:700px)]:hidden">Vaknin Holdings</p>
              <h2
                id={titleId}
                className="mt-[clamp(0.25rem,1.2vh,1rem)] pr-10 font-serif text-[clamp(1.9rem,5.2vh,3rem)] leading-[1.05] font-bold text-night"
              >
                {form.title}
              </h2>
              <p className="mt-[clamp(0.4rem,1.4vh,1rem)] max-w-md text-[clamp(0.92rem,1.9vh,1.02rem)] leading-relaxed text-mute [@media(max-height:700px)]:hidden">
                {form.intro}
              </p>

              <form
                onSubmit={submit}
                noValidate
                className="mt-[clamp(0.75rem,3vh,2.5rem)] flex min-h-0 flex-1 flex-col gap-[clamp(0.25rem,1.2vh,1rem)]"
              >
                <Field id="f-name" label={form.fields.name} required error={touched.name ? errors.name : undefined}>
                  <input
                    ref={firstField} id="f-name" name="name" type="text" autoComplete="name"
                    value={values.name} onChange={set("name")} onBlur={blur("name")}
                    aria-invalid={Boolean(touched.name && errors.name)} aria-describedby="f-name-err"
                    tabIndex={open ? 0 : -1} className={inputCls}
                  />
                </Field>
                <div className="grid gap-x-8 gap-y-[clamp(0.25rem,1.2vh,1rem)] sm:grid-cols-2">
                  <Field id="f-email" label={form.fields.email} required error={touched.email ? errors.email : undefined}>
                    <input
                      id="f-email" name="email" type="email" autoComplete="email" inputMode="email"
                      value={values.email} onChange={set("email")} onBlur={blur("email")}
                      aria-invalid={Boolean(touched.email && errors.email)} aria-describedby="f-email-err"
                      tabIndex={open ? 0 : -1} className={inputCls}
                    />
                  </Field>
                  <Field id="f-phone" label={form.fields.phone} required error={touched.phone ? errors.phone : undefined}>
                    <input
                      id="f-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel"
                      value={values.phone} onChange={set("phone")} onBlur={blur("phone")}
                      aria-invalid={Boolean(touched.phone && errors.phone)} aria-describedby="f-phone-err"
                      tabIndex={open ? 0 : -1} className={inputCls}
                    />
                  </Field>
                </div>
                {/* the message box grows/shrinks to fill whatever height is left */}
                <Field id="f-message" label={form.fields.message} className="flex min-h-[4.5rem] flex-1 flex-col">
                  <textarea
                    id="f-message" name="message"
                    placeholder={form.fields.messagePlaceholder}
                    value={values.message} onChange={set("message")}
                    tabIndex={open ? 0 : -1}
                    className={`${inputCls} min-h-[2.25rem] flex-1 resize-none leading-relaxed placeholder:text-ink/35`}
                  />
                </Field>

                {/* honeypot (hidden from people) */}
                <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                {(status === "error" || status === "not-connected") && (
                  <p role="alert" className="border-l-2 border-gold bg-ivory px-4 py-2.5 text-sm text-ink">
                    {status === "error" ? form.errorBody : form.notConnected}
                  </p>
                )}

                <p className="text-[0.8rem] leading-relaxed text-mute [@media(max-height:700px)]:text-[0.72rem] [@media(max-height:700px)]:leading-snug">
                  By sending, you agree that Vaknin Holdings may contact you by email, phone, or text message about your
                  inquiry. Message and data rates may apply; reply STOP to opt out. See our{" "}
                  <a href="/privacy" target="_blank" rel="noopener" className="text-gold-ink underline underline-offset-2" tabIndex={open ? 0 : -1}>
                    Privacy Policy
                  </a>
                  .
                </p>

                <div className="mt-[clamp(0.25rem,1vh,0.75rem)] flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[0.8rem] text-mute [@media(max-height:700px)]:hidden">* Required</p>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    tabIndex={open ? 0 : -1}
                    className="btn-lux solid !py-[clamp(0.85rem,2vh,1.15rem)] text-[0.85rem] font-bold tracking-[0.24em] uppercase disabled:opacity-60"
                  >
                    {status === "sending" ? form.sending : form.submit}
                    {status !== "sending" && <ArrowRight size={16} strokeWidth={1.5} />}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}

const inputCls =
  "w-full border-0 border-b border-line bg-transparent px-0 py-[clamp(0.4rem,1.3vh,0.75rem)] text-base text-night outline-none transition-colors duration-500 focus:border-gold aria-[invalid=true]:border-red-700/70";

function Field({
  id, label, required, error, className = "", children,
}: {
  id: string; label: string; required?: boolean; error?: string; className?: string; children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="label text-[0.78rem] text-mute [@media(max-height:700px)]:text-[0.7rem]">
        {label}
        {required && <span className="text-gold-ink"> *</span>}
      </label>
      {children}
      <p id={`${id}-err`} className="mt-1 min-h-[1rem] text-xs leading-4 text-red-800" aria-live="polite">
        {error ?? ""}
      </p>
    </div>
  );
}
