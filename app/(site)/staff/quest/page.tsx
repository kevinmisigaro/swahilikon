import type { Metadata } from "next";
import { ShieldAlert } from "lucide-react";
import { RedesignPage } from "@/components/redesign/ui";
import { StaffQuestConsole } from "@/components/site/StaffQuestConsole";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Staff — Quest Console" };

export default async function StaffQuestPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const admin = user
    ? (
        await supabase.from("admin_profiles").select("full_name, role").eq("id", user.id).maybeSingle()
      ).data
    : null;

  if (!user || !admin) {
    return (
      <RedesignPage className="px-6 py-24 text-center">
        <div className="mx-auto max-w-md">
          <ShieldAlert className="mx-auto text-brick" size={40} />
          <h1 className="font-comic mt-3 text-4xl">Staff access only</h1>
          <p className="mt-2">
            Sign in to My SKC with an authorised staff account to open the
            Quest verification console.
          </p>
        </div>
      </RedesignPage>
    );
  }

  return (
    <RedesignPage className="px-6 py-16">
      <div className="mx-auto max-w-2xl">
        <div className="text-sm font-extrabold tracking-[0.12em]">
          SIGNED IN AS {admin.full_name.toUpperCase()}
        </div>
        <h1 className="font-comic m-0 mt-2 text-5xl leading-[1.05]">Quest staff console</h1>
        <p className="mt-4">
          Look up a visitor&apos;s Fan Pass code and approve the checkpoint
          they&apos;ve just completed. Each pass can only be approved once per
          checkpoint.
        </p>
        <div className="mt-8">
          <StaffQuestConsole />
        </div>
      </div>
    </RedesignPage>
  );
}
