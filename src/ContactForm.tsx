import { useEffect, useRef, useState, type FormEvent } from "react";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { TextInput } from "@astryxdesign/core/TextInput";
import { TextArea } from "@astryxdesign/core/TextArea";
import { CONTACT, useLang } from "./i18n";
import { PATHS } from "./router";
import { count } from "./analytics";

const LOOKS_LIKE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Sends the message through Formspark to the studio's mailbox; a reply goes to the visitor's address. */
async function send(fields: { email: string; name: string; message: string }) {
  const res = await fetch(`https://submit-form.com/${CONTACT.formId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      ...fields,
      _email: { from: "Picked web", subject: `Zpráva z webu: ${fields.name || fields.email}` },
    }),
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error(`Form: HTTP ${res.status}`);
}

export function ContactForm() {
  const { t } = useLang();
  const f = t.contact.form;
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [checked, setChecked] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const doneRef = useRef<HTMLElement>(null);

  // The form is gone once sent, so the focus moves to the confirmation.
  useEffect(() => {
    if (state === "sent") doneRef.current?.focus();
  }, [state]);

  const emailOk = LOOKS_LIKE_EMAIL.test(email.trim());
  const messageOk = message.trim() !== "";

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (state === "sending") return;
    setChecked(true);
    if (!emailOk) return emailRef.current?.focus();
    if (!messageOk) return messageRef.current?.focus();
    setState("sending");
    try {
      await send({ email: email.trim(), name: name.trim(), message: message.trim() });
      setState("sent");
      count("Odeslaný formulář");
    } catch {
      setState("failed");
    }
  };

  if (state === "sent")
    return (
      <VStack ref={doneRef} className="form__done" gap={2} role="status" tabIndex={-1}>
        <Text type="large" weight="semibold">
          {f.sent}
        </Text>
        <Text color="secondary">
          {f.sentLine} {email.trim()}
        </Text>
      </VStack>
    );

  return (
    <VStack as="form" className="form" gap={5} onSubmit={onSubmit}>
      <TextInput
        ref={emailRef}
        inputMode="email"
        autoCapitalize="none"
        hasSpellCheck={false}
        label={f.email}
        value={email}
        onChange={setEmail}
        isRequired
        size="lg"
        autoComplete="email"
        htmlName="email"
        status={checked && !emailOk ? { type: "error", message: f.emailError } : undefined}
      />
      <TextInput
        label={f.name}
        value={name}
        onChange={setName}
        isOptional
        size="lg"
        autoComplete="name"
        htmlName="name"
      />
      <TextArea
        ref={messageRef}
        label={f.message}
        value={message}
        onChange={setMessage}
        placeholder={f.placeholder}
        isRequired
        rows={5}
        size="lg"
        htmlMaxLength={5000}
        htmlName="message"
        status={checked && !messageOk ? { type: "error", message: f.messageError } : undefined}
      />
      <Text type="supporting" color="secondary">
        {f.note}{" "}
        <a className="form__link" href={PATHS.privacy}>
          {t.nav.privacy}
        </a>
      </Text>
      <HStack>
        <Button type="submit" label={f.send} variant="primary" size="lg" isLoading={state === "sending"} />
      </HStack>
      <VStack role="alert">
        {state === "failed" && (
          <Text>
            {f.failed} {CONTACT.email}
          </Text>
        )}
      </VStack>
    </VStack>
  );
}
