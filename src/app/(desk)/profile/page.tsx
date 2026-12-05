import { Flash } from "@/components/bits";
import { PasswordForm, ProfileForm } from "@/components/forms";
import type { Query } from "@/lib/types";
import { changePassword, updateProfile } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export default async function ProfilePage({ searchParams }: { searchParams: Promise<Query> }) {
  const user = await requireUser();
  const query = await searchParams;
  return (
    <div className="stack">
      <Flash query={query} />
      <p className="kicker">Profile</p>
      <h1>{user.name}</h1>
      <p>
        Signed in as {user.email}. Role {user.role}. The stop time is the clock your yes or no refers to.
      </p>
      <ProfileForm
        action={updateProfile}
        defaults={{
          name: user.name,
          phone: user.phone,
          address: user.address,
          stopTime: user.stopTime,
          notifyOnWeek: user.notifyOnWeek,
        }}
      />
      <h2>Password</h2>
      <PasswordForm action={changePassword} />
    </div>
  );
}
