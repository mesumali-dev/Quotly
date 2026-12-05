import { BrandingSide, LoginForm } from "@/components/auth";

export default function LoginPage() {
  return (
    <main className="min-h-screen w-full flex flex-col lg:flex-row bg-[#f8f8f7] lg:h-screen lg:overflow-hidden">
      {/* Left Column: AL Jabal Technical Services Visual Branding */}
      <BrandingSide />

      {/* Right Column: Portal Login Card */}
      <LoginForm />
    </main>
  );
}
