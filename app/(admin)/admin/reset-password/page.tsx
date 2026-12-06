import Link from "next/link";
import Image from "next/image";
import FormField from "../../../../components/admin/FormField";
import Button from "../../../../components/admin/Button";
export default function AdminResetPasswordPage() {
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
              Reset password
            </h1>
            <p className="mt-1 text-sm text-text-secondary">
              Choose a new password and confirm it below.
            </p>
          </div>
        </div>

        <form action="#" className="space-y-4">
          <FormField
            id="new-password"
            label="New password"
            type="password"
            name="newPassword"
            placeholder="Enter a new password"
            autoComplete="new-password"
            required
          />

          <FormField
            id="confirm-password"
            label="Confirm password"
            type="password"
            name="confirmPassword"
            placeholder="Re-enter your new password"
            autoComplete="new-password"
            required
          />

          <div className="pt-2">
            <Button type="submit" fullWidth>
              Update password
            </Button>
          </div>
        </form>

        <div className="mt-6 pt-4 border-t border-border">
          <Link
            href="/admin/login"
            className="text-sm font-medium text-text-secondary hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary rounded"
          >
            Back to sign in
          </Link>
        </div>
      </div>
    </main>
  );
}
