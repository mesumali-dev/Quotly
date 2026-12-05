import { BrandingSide, LoginForm } from "@/components/auth";

export default function LoginPage() {
  return (
    <main className="min-h-screen w-full flex flex-col lg:flex-row bg-[#F9FAFA]">
      {/* Left Column: Quotly Visual Branding */}
      <BrandingSide />

      {/* Right Column: Portal Login Card */}
      <LoginForm />
    </main>
  );
}
