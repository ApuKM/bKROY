
import Link from "next/link";

export default function AccountSuspendedPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
      <h1 className="text-3xl font-bold text-red-600 mb-4">
        Account Suspended
      </h1>
      <p className="text-lg text-zinc-400 mb-6">
        You are suspended or banned. Please use another email address to
        register again.
      </p>
      <Link
        href="/auth/register"
        className="px-6 py-2 bg-[#0A7C6E] hover:bg-[#0A7C6E] text-white rounded-md transition-colors"
      >
        Register a New Account
      </Link>
    </div>
  );
}
