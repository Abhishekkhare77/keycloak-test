import { auth } from "@/auth";
import SignOutBtn from "@/components/SIgnOutBtn";
import { redirect } from "next/navigation";

export default async function HomePage() {
  const session = await auth();

  if (!session?.user) {
    return redirect("/api/auth/signin");
  }

  return (
    <div>
      <h1>Welcome, {session.user.name || session.user.email}</h1>
      <SignOutBtn />
    </div>
  );
}
