import Link from "next/link";
import Image from "next/image";
import FormField from "../../../../components/admin/FormField";
import Button from "../../../../components/admin/Button";

export default function AdminForgotPasswordPage() {
  return (
    <main className="min-h-screen bg-bg-primary px-4 py-10 flex items-center justify-center">
      <div className="w-full max-w-md rounded-3xl bg-surface border border-border p-6 sm:p-8 shadow-sm">
        <div className="mb-6 flex flex-col items-start gap-4">
          <div className="bg-surface border border-border rounded-2xl px-3.5 py-2 inline-flex items-center">
            <Image
              src="/kuyeni.png"
              alt="KUYENI logo"
              width={132}
              height={36}
              className="h-7 w-auto object-contain"
              priority
            />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-text-primary">
              Forgot password
            </h1>
            <p className="mt-1 text-sm text-text-secondary">
              Enter your administrator email address to request reset
              instructions.
            </p>
          </div>
        </div>

        <form action="#" className="space-y-5">
          <FormField
            id="forgot-email"
            label="Email address"
            type="email"
            name="email"
            placeholder="admin@kuyeni.com"
            autoComplete="email"
            required
          />

          <Button type="submit" fullWidth>
            Send reset link
          </Button>
        </form>

        <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-sm">
          <Link
            href="/admin/login"
            className="font-medium text-text-secondary hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary rounded"
          >
            Back to sign in
          </Link>
          <Link
            href="/admin/reset-password"
            className="font-medium text-text-secondary hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary rounded"
          >
            Reset password page
          </Link>
        </div>
      </div>
    </main>
  );
}
