import { useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { contact, form } from "../content";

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

/** The "Plan Your Next Step" form, shown directly on the page. */
export default function ContactForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [sentName, setSentName] = useState("");
  const box = useRef<HTMLDivElement>(null);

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
      const first = (["name", "email", "phone"] as const).find((k) => errs[k]);
      if (first) document.getElementById(`f-${first}`)?.focus();
      return;
    }
    const ejs = form.emailjs;
    const useEmailJs = Boolean(ejs.serviceId && ejs.templateId && ejs.publicKey);
    if (!useEmailJs && !form.endpoint) {
      setStatus("not-connected");
      return;
    }
    setStatus("sending");
    try {
      const res = useEmailJs
        ? await fetch("https://api.emailjs.com/api/v1.0/email/send", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              service_id: ejs.serviceId,
              template_id: ejs.templateId,
              user_id: ejs.publicKey,
              template_params: {
                name: values.name.trim(),
                email: values.email.trim(),
                phone: values.phone.trim(),
                message: values.message.trim() || "No message was added.",
                time:
                  new Date().toLocaleString("en-US", {
                    timeZone: "America/New_York",
                    dateStyle: "full",
                    timeStyle: "short",
                  }) + " (New York time)",
              },
            }),
          })
        : await fetch(form.endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ ...form.extra, ...values, company: fd.get("company") ?? "" }),
          });
      if (res.ok) {
        setSentName(values.name.trim().split(" ")[0]);
        setValues(empty);
        setTouched({});
        setErrors({});
        setStatus("sent");
        requestAnimationFrame(() => box.current?.querySelector<HTMLElement>("[data-focus]")?.focus());
      } else {
        setStatus(res.status === 503 ? "not-connected" : "error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div
      ref={box}
      className="relative mx-auto mt-16 w-full max-w-3xl sm:mt-28 bg-paper text-left text-ink shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)]"
    >
      <span className="absolute inset-x-0 top-0 block h-[3px] bg-gold" aria-hidden="true" />

      <div className="px-6 py-10 sm:px-12 sm:py-14">
        {status === "sent" ? (
          <div className="py-8 text-center" role="status">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-gold text-gold-ink">
              <Check size={28} strokeWidth={1.5} />
            </span>
            <h3 data-focus tabIndex={-1} className="mt-8 font-serif text-4xl font-bold text-night outline-none">
              {form.successTitle}
              {sentName ? `, ${sentName}` : ""}.
            </h3>
            <p className="mx-auto mt-4 max-w-sm text-[1.1rem] leading-relaxed text-mute">{form.successBody}</p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="btn-lux mt-10 text-[0.9rem] font-bold tracking-[0.22em] text-night uppercase"
            >
              Send another message
            </button>
          </div>
        ) : (
          <>
            <h3 className="font-serif text-[clamp(2rem,4vw,2.75rem)] leading-[1.05] font-bold text-night">{contact.cta}</h3>
            <p className="mt-3 max-w-lg text-[1.1rem] leading-relaxed text-mute">{form.intro}</p>

            <form onSubmit={submit} noValidate className="mt-10 flex flex-col gap-4">
              <Field id="f-name" label={form.fields.name} required error={touched.name ? errors.name : undefined}>
                <input
                  id="f-name" name="name" type="text" autoComplete="name"
                  value={values.name} onChange={set("name")} onBlur={blur("name")}
                  aria-invalid={Boolean(touched.name && errors.name)} aria-describedby="f-name-err"
                  className={inputCls}
                />
              </Field>
              <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                <Field id="f-email" label={form.fields.email} required error={touched.email ? errors.email : undefined}>
                  <input
                    id="f-email" name="email" type="email" autoComplete="email" inputMode="email"
                    value={values.email} onChange={set("email")} onBlur={blur("email")}
                    aria-invalid={Boolean(touched.email && errors.email)} aria-describedby="f-email-err"
                    className={inputCls}
                  />
                </Field>
                <Field id="f-phone" label={form.fields.phone} required error={touched.phone ? errors.phone : undefined}>
                  <input
                    id="f-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel"
                    value={values.phone} onChange={set("phone")} onBlur={blur("phone")}
                    aria-invalid={Boolean(touched.phone && errors.phone)} aria-describedby="f-phone-err"
                    className={inputCls}
                  />
                </Field>
              </div>
              <Field id="f-message" label={form.fields.message}>
                <textarea
                  id="f-message" name="message" rows={4}
                  placeholder={form.fields.messagePlaceholder}
                  value={values.message} onChange={set("message")}
                  className={`${inputCls} resize-y leading-relaxed placeholder:text-ink/40`}
                />
              </Field>

              {/* honeypot (hidden from people) */}
              <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

              {(status === "error" || status === "not-connected") && (
                <p role="alert" className="border-l-2 border-gold bg-ivory px-4 py-3 text-[0.95rem] text-ink">
                  {status === "error" ? form.errorBody : form.notConnected}
                </p>
              )}

              <p className="text-[0.9rem] leading-relaxed text-mute">
                By sending, you agree that Vaknin Holdings may contact you by email, phone, or text message about your
                inquiry. Message and data rates may apply; reply STOP to opt out. See our{" "}
                <a href="/privacy" target="_blank" rel="noopener" className="text-gold-ink underline underline-offset-2">
                  Privacy Policy
                </a>
                .
              </p>

              <div className="mt-2 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[0.9rem] text-mute">* Required</p>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-lux solid justify-center text-[0.95rem] font-bold tracking-[0.2em] uppercase disabled:opacity-60"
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
  );
}

const inputCls =
  "w-full border-0 border-b border-line bg-transparent px-0 py-3 text-[1.05rem] text-night outline-none transition-colors duration-500 focus:border-gold aria-[invalid=true]:border-red-700/70";

function Field({
  id, label, required, error, children,
}: {
  id: string; label: string; required?: boolean; error?: string; children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="font-sans text-[0.9rem] font-bold tracking-[0.18em] uppercase text-mute">
        {label}
        {required && <span className="text-gold-ink"> *</span>}
      </label>
      {children}
      <p id={`${id}-err`} className="mt-1 min-h-[1.1rem] text-[0.9rem] leading-5 text-red-800" aria-live="polite">
        {error ?? ""}
      </p>
    </div>
  );
}
