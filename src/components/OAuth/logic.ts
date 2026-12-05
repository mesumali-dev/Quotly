"use client";

import { useState } from "react";

export interface UseOAuthConsentProps {
  clientId: string;
  redirectUri: string;
  state?: string;
  codeChallenge?: string;
  codeChallengeMethod?: string;
  scope?: string;
  isAlreadyLoggedIn: boolean;
}

// <======< Custom Hook for OAuth Consent State & Submit >======>
export function useOAuthConsent(props: UseOAuthConsentProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleAuthorize = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!props.isAlreadyLoggedIn && (!username.trim() || !password)) {
      setErrorMessage("Please enter your Quotly username and password.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/oauth/authorize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientId: props.clientId,
          redirectUri: props.redirectUri,
          state: props.state,
          codeChallenge: props.codeChallenge,
          codeChallengeMethod: props.codeChallengeMethod,
          scope: props.scope,
          username: username.trim() || undefined,
          password: password || undefined,
        }),
      });

      const data = (await res.json()) as {
        success?: boolean;
        redirectUrl?: string;
        message?: string;
      };

      if (!res.ok || !data.success || !data.redirectUrl) {
        setErrorMessage(data.message || "Authorization failed.");
        setIsSubmitting(false);
        return;
      }

      window.location.href = data.redirectUrl;
    } catch {
      setErrorMessage("Network error while authorizing connection.");
      setIsSubmitting(false);
    }
  };

  return {
    username,
    setUsername,
    password,
    setPassword,
    isSubmitting,
    errorMessage,
    handleAuthorize,
  };
}
