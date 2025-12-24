import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function IntakePage() {
  const supabase = await createSupabaseServerClient();
  const { data: userData } = await supabase.auth.getUser();
  const user = userData.user;

  if (!user) {
    redirect("/signin");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("first_name")
    .eq("id", user.id)
    .single();

  const firstName = profile?.first_name ?? "there";

  return (
    <div className="min-h-screen bg-[#f6f7f9] text-zinc-900">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-56 left-1/2 h-[640px] w-[640px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,_rgba(16,185,129,0.22),_rgba(14,116,144,0.06),_transparent_70%)] blur-2xl" />
          <div className="absolute -bottom-72 right-0 h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle_at_center,_rgba(56,189,248,0.2),_transparent_70%)] blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,_rgba(24,24,27,0.06)_1px,_transparent_1px),_linear-gradient(to_bottom,_rgba(24,24,27,0.06)_1px,_transparent_1px)] bg-[size:72px_72px] opacity-40" />
        </div>

        <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 py-16 sm:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-500">
            Intake
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-zinc-950 sm:text-6xl">
            Hey, {firstName}.
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-zinc-600">
            We’re ready to capture your financial intake and personalize the
            actions that follow.
          </p>
        </main>
      </div>
    </div>
  );
}
