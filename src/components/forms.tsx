"use client";

import { useActionState } from "react";
import type { FormState } from "@/lib/types";

const empty: FormState = { error: "" };

export function LoginForm({
  action,
  nextPath,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  nextPath: string;
}) {
  const [state, formAction, pending] = useActionState(action, empty);
  return (
    <form className="stack card" action={formAction}>
      <input type="hidden" name="next" value={nextPath} />
      {state.error ? <p className="banner bad" role="alert">{state.error}</p> : null}
      <label className="field">
        <span>Email</span>
        <input name="email" type="email" autoComplete="username" required />
      </label>
      <label className="field">
        <span>Password</span>
        <input name="password" type="password" autoComplete="current-password" required minLength={8} />
      </label>
      <button className="btn btn-amber" type="submit" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

export function RegisterForm({ action }: { action: (prev: FormState, formData: FormData) => Promise<FormState> }) {
  const [state, formAction, pending] = useActionState(action, empty);
  return (
    <form className="stack card" action={formAction}>
      {state.error ? <p className="banner bad" role="alert">{state.error}</p> : null}
      <label className="field">
        <span>Name</span>
        <input name="name" required minLength={2} autoComplete="name" />
      </label>
      <label className="field">
        <span>Email</span>
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label className="field">
        <span>Password</span>
        <input name="password" type="password" required minLength={8} autoComplete="new-password" />
      </label>
      <p className="muted">New accounts open as a member. The stop time starts at 18:00. You can change it on your profile.</p>
      <button className="btn btn-amber" type="submit" disabled={pending}>
        {pending ? "Opening…" : "Open a desk"}
      </button>
    </form>
  );
}

export function ContactForm({
  action,
  defaults,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  defaults?: { name?: string; email?: string };
}) {
  const [state, formAction, pending] = useActionState(action, empty);
  return (
    <form className="stack card" action={formAction}>
      {state.error ? <p className="banner bad" role="alert">{state.error}</p> : null}
      <label className="field">
        <span>Name</span>
        <input name="name" required defaultValue={defaults?.name || ""} />
      </label>
      <label className="field">
        <span>Email</span>
        <input name="email" type="email" required defaultValue={defaults?.email || ""} />
      </label>
      <label className="field">
        <span>Subject</span>
        <input name="subject" required />
      </label>
      <label className="field">
        <span>Message</span>
        <textarea name="message" required minLength={12} />
      </label>
      <p className="muted">This form stores the message on this machine. It does not send email.</p>
      <button className="btn btn-amber" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

export function DayForm({
  action,
  defaults,
  people,
  surface,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  defaults: { id?: string; loggedOn: string; score: string; late: string; note: string; ownerId?: string };
  people: { id: string; name: string; email: string }[] | null;
  surface: "desk" | "admin";
}) {
  const [state, formAction, pending] = useActionState(action, empty);
  return (
    <form className="stack card" action={formAction}>
      {defaults.id ? <input type="hidden" name="id" value={defaults.id} /> : null}
      <input type="hidden" name="surface" value={surface} />
      {state.error ? <p className="banner bad" role="alert">{state.error}</p> : null}
      {people ? (
        <label className="field">
          <span>Person</span>
          <select name="ownerId" defaultValue={defaults.ownerId || people[0]?.id}>
            {people.map((person) => (
              <option key={person.id} value={person.id}>
                {person.name} · {person.email}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <label className="field">
        <span>Workday</span>
        <input name="loggedOn" type="date" required defaultValue={defaults.loggedOn} />
      </label>
      <label className="field">
        <span>Workload score, 1 to 10</span>
        <select name="score" defaultValue={defaults.score || "5"} required>
          {Array.from({ length: 10 }, (_, index) => String(index + 1)).map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </label>
      <fieldset className="stack">
        <legend>Worked past the stop time?</legend>
        <label className="check">
          <input type="radio" name="late" value="yes" defaultChecked={defaults.late === "yes"} required />
          Yes
        </label>
        <label className="check">
          <input type="radio" name="late" value="no" defaultChecked={defaults.late !== "yes"} />
          No
        </label>
      </fieldset>
      <label className="field">
        <span>Note</span>
        <textarea name="note" defaultValue={defaults.note} maxLength={500} />
      </label>
      <button className="btn btn-amber" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save workday"}
      </button>
    </form>
  );
}

export function ProfileForm({
  action,
  defaults,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  defaults: { name: string; phone: string; address: string; stopTime: string; notifyOnWeek: boolean };
}) {
  const [state, formAction, pending] = useActionState(action, empty);
  return (
    <form className="stack card" action={formAction}>
      {state.error ? <p className="banner bad" role="alert">{state.error}</p> : null}
      <label className="field">
        <span>Name</span>
        <input name="name" required defaultValue={defaults.name} />
      </label>
      <label className="field">
        <span>Phone</span>
        <input name="phone" defaultValue={defaults.phone} />
      </label>
      <label className="field">
        <span>Address</span>
        <input name="address" defaultValue={defaults.address} />
      </label>
      <label className="field">
        <span>Stop time</span>
        <input name="stopTime" required defaultValue={defaults.stopTime} pattern="([01]\d|2[0-3]):[0-5]\d" />
      </label>
      <label className="check">
        <input type="checkbox" name="notifyOnWeek" defaultChecked={defaults.notifyOnWeek} />
        Notify me when LATE_DAYS files a week
      </label>
      <button className="btn btn-amber" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save profile"}
      </button>
    </form>
  );
}

export function PasswordForm({ action }: { action: (prev: FormState, formData: FormData) => Promise<FormState> }) {
  const [state, formAction, pending] = useActionState(action, empty);
  return (
    <form className="stack card" action={formAction}>
      {state.error ? <p className="banner bad" role="alert">{state.error}</p> : null}
      <label className="field">
        <span>Current password</span>
        <input name="current" type="password" required autoComplete="current-password" />
      </label>
      <label className="field">
        <span>New password</span>
        <input name="next" type="password" required minLength={8} autoComplete="new-password" />
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Updating…" : "Change password"}
      </button>
    </form>
  );
}

export function UserForm({
  action,
  roles,
  admin,
  defaults,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  roles: { id: string; name: string }[];
  admin: boolean;
  defaults: {
    id?: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    stopTime: string;
    roleId: string;
    active: boolean;
    notifyOnWeek: boolean;
  };
}) {
  const [state, formAction, pending] = useActionState(action, empty);
  return (
    <form className="stack card" action={formAction}>
      {defaults.id ? <input type="hidden" name="id" value={defaults.id} /> : null}
      {state.error ? <p className="banner bad" role="alert">{state.error}</p> : null}
      <label className="field">
        <span>Name</span>
        <input name="name" required defaultValue={defaults.name} />
      </label>
      <label className="field">
        <span>Email</span>
        <input name="email" type="email" required defaultValue={defaults.email} />
      </label>
      <label className="field">
        <span>Phone</span>
        <input name="phone" defaultValue={defaults.phone} />
      </label>
      <label className="field">
        <span>Address</span>
        <input name="address" defaultValue={defaults.address} />
      </label>
      <label className="field">
        <span>Stop time</span>
        <input name="stopTime" required defaultValue={defaults.stopTime || "18:00"} />
      </label>
      {admin ? (
        <label className="field">
          <span>Role</span>
          <select name="roleId" defaultValue={defaults.roleId}>
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <p className="banner">Staff accounts cannot edit roles. New people are members.</p>
      )}
      <label className="check">
        <input type="checkbox" name="active" defaultChecked={defaults.active} />
        Active
      </label>
      <label className="check">
        <input type="checkbox" name="notifyOnWeek" defaultChecked={defaults.notifyOnWeek} />
        Notify when a week is filed
      </label>
      <label className="field">
        <span>{defaults.id ? "Replacement password (optional)" : "Password"}</span>
        <input name="password" type="password" autoComplete="new-password" minLength={defaults.id ? undefined : 8} />
      </label>
      <button className="btn btn-amber" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save account"}
      </button>
    </form>
  );
}

export function PostForm({
  action,
  defaults,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  defaults: { id?: string; title: string; slug: string; excerpt: string; content: string; authorName: string; published: boolean };
}) {
  const [state, formAction, pending] = useActionState(action, empty);
  return (
    <form className="stack card" action={formAction}>
      {defaults.id ? <input type="hidden" name="id" value={defaults.id} /> : null}
      {state.error ? <p className="banner bad" role="alert">{state.error}</p> : null}
      <label className="field">
        <span>Title</span>
        <input name="title" required defaultValue={defaults.title} />
      </label>
      <label className="field">
        <span>Slug</span>
        <input name="slug" defaultValue={defaults.slug} />
      </label>
      <label className="field">
        <span>Excerpt</span>
        <textarea name="excerpt" required defaultValue={defaults.excerpt} />
      </label>
      <label className="field">
        <span>Body</span>
        <textarea name="content" required defaultValue={defaults.content} />
      </label>
      <label className="field">
        <span>Author</span>
        <input name="authorName" required defaultValue={defaults.authorName} />
      </label>
      <label className="check">
        <input type="checkbox" name="published" defaultChecked={defaults.published} />
        Published
      </label>
      <button className="btn btn-amber" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save post"}
      </button>
    </form>
  );
}
