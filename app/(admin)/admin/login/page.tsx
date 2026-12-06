import Link from "next/link";
import Image from "next/image";
import FormField from "../../../../components/admin/FormField";
import Button from "../../../../components/admin/Button";

export default function AdminLoginPage() {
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
              Admin sign in
            </h1>
            <p className="mt-1 text-sm text-text-secondary">
              Enter your store administrator credentials to open the workspace.
            </p>
          </div>
        </div>

        <form action="#" className="space-y-4">
          <FormField
            id="login-email"
            label="Email address"
            type="email"
            name="email"
            placeholder="admin@kuyeni.com"
            autoComplete="email"
            required
          />

          <FormField
            id="login-password"
            label="Password"
            type="password"
            name="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            required
          />

          <div className="flex items-center justify-end pt-0.5">
            <Link
              href="/admin/forgot-password"
              className="text-sm font-medium text-text-secondary hover:text-text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary rounded"
            >
              Forgot password?
            </Link>
          </div>

          <div className="pt-2 flex flex-col gap-3">
            <Button type="submit" fullWidth>
              Sign in
            </Button>
            <Link
              href="/admin"
              className="text-center text-sm font-medium text-text-secondary hover:text-text-primary py-2 rounded-xl border border-border bg-bg-secondary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary"
            >
              Preview dashboard UI
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
