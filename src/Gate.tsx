import { useState, type ReactNode } from "react";
import { VStack } from "@astryxdesign/core/VStack";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { TextInput } from "@astryxdesign/core/TextInput";
import { Logo } from "./Logo";
import { PIN_HASH } from "./pin";

/**
 * Keeps the site behind a PIN while it is not finished.
 * Only a SHA-256 fingerprint of the PIN is in the code. This stops casual visitors and
 * search engines, not someone who reads the source: GitHub Pages has no real login.
 * To change the PIN: `npm run pin -- <new PIN>`. To remove the gate: set PIN_HASH to "".
 */
const STORAGE_KEY = "picked-pin";

export async function hashPin(pin: string): Promise<string> {
  const data = new TextEncoder().encode(`picked:${pin.trim()}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

function isUnlocked(): boolean {
  if (!PIN_HASH) return true;
  try {
    return window.localStorage.getItem(STORAGE_KEY) === PIN_HASH;
  } catch {
    return false;
  }
}

export function Gate({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(isUnlocked);
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);

  if (open) return <>{children}</>;

  const submit = async () => {
    if (!pin || busy) return;
    setBusy(true);
    const ok = (await hashPin(pin)) === PIN_HASH;
    setBusy(false);
    if (ok) {
      try {
        window.localStorage.setItem(STORAGE_KEY, PIN_HASH);
      } catch {
        /* private mode: unlocked for this visit only */
      }
      setOpen(true);
    } else {
      setError(true);
      setPin("");
    }
  };

  return (
    <VStack as="main" className="gate" gap={6} align="center" justify="center">
      <Logo size="lg" />
      <VStack gap={2} align="center">
        <Heading level={1}>Web se připravuje</Heading>
        <Text color="secondary">Zadejte PIN pro náhled.</Text>
      </VStack>
      <VStack gap={3} className="gate__form">
        <TextInput
          label="PIN"
          isLabelHidden
          type="password"
          inputMode="numeric"
          autoComplete="off"
          enterKeyHint="go"
          placeholder="PIN"
          value={pin}
          hasAutoFocus
          width="100%"
          onChange={(v) => {
            setPin(v);
            setError(false);
          }}
          onEnter={submit}
          status={error ? { type: "error", message: "Špatný PIN" } : undefined}
        />
        <Button label="Vstoupit" variant="primary" isLoading={busy} onClick={submit} />
      </VStack>
    </VStack>
  );
}
