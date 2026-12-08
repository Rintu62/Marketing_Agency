interface TurnstileVerifyResponse {
  success: boolean;
  "error-codes"?: string[];
}

function isPlaceholderKey(value: string | undefined): boolean {
  if (!value) return true;
  const trimmed = value.trim();
  return !trimmed || /^0x4A{10,}$/.test(trimmed);
}

export async function verifyTurnstileToken(
  token: string | undefined,
  remoteIp: string
): Promise<{ valid: boolean; reason?: string }> {
  const secretKey = process.env.TURNSTILE_SECRET_KEY?.trim();
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();

  // Only enforce Turnstile when real (non-placeholder) keys are configured
  if (isPlaceholderKey(secretKey) || isPlaceholderKey(siteKey)) {
    return { valid: true };
  }

  if (!token) {
    return { valid: false, reason: "Please complete the human verification check." };
  }

  try {
    const formData = new URLSearchParams();
    formData.append("secret", secretKey as string);
    formData.append("response", token);
    formData.append("remoteip", remoteIp);

    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData.toString(),
      }
    );

    if (!response.ok) {
      return { valid: false, reason: "Could not verify Turnstile token." };
    }

    const result = (await response.json()) as TurnstileVerifyResponse;
    if (!result.success) {
      return { valid: false, reason: "Spam verification failed. Please try again." };
    }

    return { valid: true };
  } catch (error) {
    console.error("Turnstile verification request failed:", error);
    return { valid: false, reason: "Verification service unreachable." };
  }
}
