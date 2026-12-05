import { cookies } from "next/headers";
import OAuthConsentCard from "@/components/OAuth/OAuthConsentCard";
import { detectOAuthPlatform } from "@/lib/plugin/plugin-auth-service";

export const dynamic = "force-dynamic";

const LABELS: Record<string, string> = {
  chatgpt: "ChatGPT",
  claude: "Claude",
  gemini: "Google Gemini",
  cursor: "Cursor",
  custom: "AI Assistant",
};

interface AuthorizePageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function getParam(
  params: Record<string, string | string[] | undefined>,
  key: string,
): string | undefined {
  const val = params[key];
  return Array.isArray(val) ? val[0] : val;
}

export default async function OAuthAuthorizePage({ searchParams }: AuthorizePageProps) {
  const [params, cookieStore] = await Promise.all([searchParams, cookies()]);

  const clientId = getParam(params, "client_id") || "mcp-client";
  const redirectUri = getParam(params, "redirect_uri") || "";
  const state = getParam(params, "state");
  const codeChallenge = getParam(params, "code_challenge");
  const codeChallengeMethod = getParam(params, "code_challenge_method");
  const scope = getParam(params, "scope");

  if (!redirectUri) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl border border-slate-100 shadow-sm p-6 text-center space-y-2">
          <h1 className="text-base font-bold text-[#050403]">Invalid OAuth Request</h1>
          <p className="text-xs text-gray-500">
            Missing required <code>redirect_uri</code> parameter from connector client.
          </p>
        </div>
      </div>
    );
  }

  const platform = detectOAuthPlatform(clientId, redirectUri);
  const platformLabel = LABELS[platform] || "AI Assistant";
  const isAlreadyLoggedIn = cookieStore.get("session")?.value === "true";

  return (
    <OAuthConsentCard
      platformLabel={platformLabel}
      clientId={clientId}
      redirectUri={redirectUri}
      state={state}
      codeChallenge={codeChallenge}
      codeChallengeMethod={codeChallengeMethod}
      scope={scope}
      isAlreadyLoggedIn={isAlreadyLoggedIn}
    />
  );
}
