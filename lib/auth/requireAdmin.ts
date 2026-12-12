import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

const adminEmails = (process.env.ADMIN_EMAILS ?? "")
  .split(",")
  .map((email) => email.trim().toLowerCase());

export async function requireAdmin() {
  const user = await currentUser();
  const email = user?.primaryEmailAddress?.emailAddress?.toLowerCase();

  if (!email || !adminEmails.includes(email)) {
    redirect("/sign-in");
  }

  return user;
}
