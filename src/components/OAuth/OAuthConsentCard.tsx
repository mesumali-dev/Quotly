"use client";

import Image from "next/image";
import { CheckIcon, InputField, PlugIcon } from "@/components/common/ui";
import { useOAuthConsent, type UseOAuthConsentProps } from "./logic";

interface OAuthConsentCardProps extends UseOAuthConsentProps {
  platformLabel: string;
}

const PERMISSIONS = [
  "Create and search quotations with automatic PDF links",
  "Create, view, and convert quotations into invoices",
  "Record payment slips and check client/dashboard balances",
];

export default function OAuthConsentCard({
  platformLabel,
  isAlreadyLoggedIn,
  ...oauthProps
}: OAuthConsentCardProps) {
  const {
    username,
    setUsername,
    password,
    setPassword,
    isSubmitting,
    errorMessage,
    handleAuthorize,
  } = useOAuthConsent({ ...oauthProps, isAlreadyLoggedIn });

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-100/90 shadow-[0_12px_40px_rgba(5,4,3,0.06)] p-6 sm:p-8 space-y-6">
        {/* Header Branding */}
        <div className="flex flex-col items-center text-center space-y-3 pb-4 border-b border-gray-100">
          <Image src="/logo.svg" alt="Quotly" width={140} height={35} className="h-9 w-auto object-contain" priority />
          <div className="inline-flex items-center gap-1.5 bg-[#F95F07]/10 text-[#F95F07] px-3 py-1 rounded-full text-xs font-semibold">
            <PlugIcon size={13} />
            <span>Connect {platformLabel}</span>
          </div>
          <h1 className="text-lg font-bold text-[#050403]">
            Authorize AI Connector Access
          </h1>
          <p className="text-xs text-gray-500 leading-relaxed">
            <strong>{platformLabel}</strong> wants permission to interact with your Quotly workspace.
          </p>
        </div>

        {/* Permissions List */}
        <div className="rounded-xl bg-gray-50/70 border border-gray-100 p-4 space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#050403]">
            Permissions Requested
          </p>
          <ul className="space-y-2">
            {PERMISSIONS.map((perm) => (
              <li key={perm} className="flex items-start gap-2.5 text-xs text-gray-700">
                <span className="w-4 h-4 rounded-full bg-[#F95F07]/15 text-[#F95F07] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon size={10} />
                </span>
                <span>{perm}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Form */}
        <form onSubmit={handleAuthorize} className="space-y-4">
          {!isAlreadyLoggedIn ? (
            <>
              <div className="space-y-1.5">
                <label htmlFor="oauthUsername" className="block text-xs font-semibold text-[#050403]">
                  Quotly Username
                </label>
                <InputField
                  id="oauthUsername"
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  focusColor="orange"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="oauthPassword" className="block text-xs font-semibold text-[#050403]">
                  Password
                </label>
                <InputField
                  id="oauthPassword"
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  focusColor="orange"
                />
              </div>
            </>
          ) : (
            <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs text-emerald-800 font-medium">
              Signed in to Quotly. Click below to approve access.
            </div>
          )}

          {errorMessage && (
            <div className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-700 font-medium">
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 px-4 rounded-lg bg-[#F95F07] hover:bg-[#e05506] text-white text-xs font-semibold tracking-wider shadow-[0_4px_14px_rgba(249,95,7,0.25)] transition-all cursor-pointer disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-none"
          >
            {isSubmitting ? "Authorizing..." : `Authorize & Connect ${platformLabel}`}
          </button>
        </form>
      </div>
    </div>
  );
}
