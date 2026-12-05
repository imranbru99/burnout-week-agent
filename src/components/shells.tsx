import Link from "next/link";
import { logout } from "@/server/auth-actions";
import { ThemeToggle } from "@/components/theme-toggle";
import type { SessionUser } from "@/lib/types";

const publicLinks = [
  ["How it works", "/how-it-works"],
  ["Stop time", "/stop-time"],
  ["Week row", "/week-row"],
  ["Pricing", "/pricing"],
  ["Journal", "/blog"],
  ["FAQ", "/faq"],
  ["Contact", "/contact"],
];

const deskLinks = [
  ["/dashboard", "Today"],
  ["/week", "Week"],
  ["/days", "Days"],
  ["/late", "Late"],
  ["/on-time", "On time"],
  ["/calendar", "Calendar"],
  ["/export", "Export"],
  ["/guide", "Guide"],
  ["/notifications", "Notices"],
  ["/profile", "Profile"],
  ["/settings", "Settings"],
];

const adminLinks = [
  ["/admin", "Overview"],
  ["/admin/days", "Days"],
  ["/admin/weeks", "Weeks"],
  ["/admin/charts", "Charts"],
  ["/admin/users", "People"],
  ["/admin/roles", "Roles"],
  ["/admin/permissions", "Permissions"],
  ["/admin/jobs", "Jobs"],
  ["/admin/audit", "Audit"],
  ["/admin/settings", "Settings"],
  ["/admin/blog", "Journal"],
  ["/admin/contacts", "Messages"],
  ["/admin/notifications", "Notices"],
  ["/admin/notes", "Notes"],
  ["/admin/media", "Media"],
  ["/admin/pricing", "Pricing"],
  ["/admin/testimonials", "Quotes"],
];

export function SiteHeader({ company, user }: { company: string; user: SessionUser | null }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link className="brand" href="/">
          <strong>{company}</strong>
          <span>A week row and a stop time</span>
        </Link>
        <nav className="nav" aria-label="Public">
          {publicLinks.map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <ThemeToggle />
        {user ? (
          <Link className="btn btn-amber" href="/dashboard">
            Desk
          </Link>
        ) : (
          <Link className="btn btn-amber" href="/login">
            Sign in
          </Link>
        )}
      </div>
    </header>
  );
}

export function SiteFooter({ company }: { company: string }) {
  return (
    <footer className="footer">
      <div className="wrap row">
        <span>{company} keeps a stop time and a weekday score. It does not diagnose burnout.</span>
        <Link href="/about">About</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <Link href="/disclaimer">Disclaimer</Link>
        <Link href="/boundaries">Boundaries</Link>
        <Link href="/accessibility">Accessibility</Link>
        <Link href="/features">Features</Link>
      </div>
    </footer>
  );
}

export function DeskFrame({
  user,
  company,
  path,
  children,
}: {
  user: SessionUser;
  company: string;
  path: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <Link className="brand" href="/dashboard">
            <strong>{company}</strong>
            <span>
              {user.name} · stop {user.stopTime}
            </span>
          </Link>
          <ThemeToggle />
          <form action={logout}>
            <button className="btn btn-ghost" type="submit">
              Sign out
            </button>
          </form>
        </div>
      </header>
      <div className="desk-grid">
        <aside className="side">
          <p>Desk</p>
          <nav aria-label="Desk">
            {deskLinks.map(([href, label]) => (
              <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>
                {label}
              </Link>
            ))}
            {user.role !== "USER" ? (
              <Link href="/admin" aria-current={path.startsWith("/admin") ? "page" : undefined}>
                Admin
              </Link>
            ) : null}
          </nav>
        </aside>
        <div className="stack">{children}</div>
      </div>
    </>
  );
}

export function AdminFrame({
  user,
  company,
  path,
  children,
}: {
  user: SessionUser;
  company: string;
  path: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <Link className="brand" href="/admin">
            <strong>{company}</strong>
            <span>
              {user.role} · {user.name}
            </span>
          </Link>
          <Link href="/dashboard">Desk</Link>
          <ThemeToggle />
          <form action={logout}>
            <button className="btn btn-ghost" type="submit">
              Sign out
            </button>
          </form>
        </div>
      </header>
      <div className="desk-grid">
        <aside className="side">
          <p>Admin</p>
          <nav aria-label="Admin">
            {adminLinks.map(([href, label]) => (
              <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>
                {label}
              </Link>
            ))}
          </nav>
        </aside>
        <div className="stack">{children}</div>
      </div>
    </>
  );
}
