"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, ChevronDown, HeartHandshake, LogOut, Menu, Moon, Sun, X, PlusCircle, Settings2, CalendarCheck } from "lucide-react";
import { authClient } from "@/app/lib/auth-client";
import { useTheme } from "./ThemeProvider";
import { useToast } from "./ToastProvider";
import ProfileAvatar from "./ProfileAvatar";

const publicLinks = [
  { label: "Home", href: "/" },
  { label: "Upcoming events", href: "/upcoming-events" },
];

const memberLinks = [
  { label: "Create event", href: "/create-event", icon: PlusCircle },
  { label: "Manage events", href: "/manage-events", icon: Settings2 },
  { label: "Joined events", href: "/joined-events", icon: CalendarCheck },
];

export default function Navbar() {
  const { data: session, isPending } = authClient.useSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const profileRef = useRef(null);
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const user = session?.user;

  useEffect(() => {
    setMenuOpen(false);
    setProfileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const closeDropdown = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) setProfileOpen(false);
    };
    document.addEventListener("mousedown", closeDropdown);
    return () => document.removeEventListener("mousedown", closeDropdown);
  }, []);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await authClient.signOut();
      setProfileOpen(false);
      router.replace("/");
      router.refresh();
      showToast("You have signed out successfully.");
    } catch {
      showToast("Could not sign out. Please try again.", "error");
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
      <nav className="page-shell flex h-[76px] items-center justify-between gap-4" aria-label="Main navigation">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="YouthCollab home">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-teal-700 text-white shadow-sm"><HeartHandshake className="h-5 w-5" /></span>
          <span className="leading-tight"><span className="block text-[17px] font-extrabold tracking-tight text-slate-900 dark:text-white">Youth<span className="text-teal-700 dark:text-teal-300">Collab</span></span><span className="hidden text-[10px] font-medium tracking-[0.12em] text-slate-500 sm:block">GOOD THINGS HAPPEN TOGETHER</span></span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {publicLinks.map((link) => (
            <Link key={link.href} href={link.href} className={`text-sm font-semibold transition ${pathname === link.href ? "text-teal-700 dark:text-teal-300" : "text-slate-600 hover:text-teal-700 dark:text-slate-300 dark:hover:text-teal-300"}`}>{link.label}</Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <button onClick={toggleTheme} className="icon-button" aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`} title="Change theme">{theme === "light" ? <Moon className="h-[18px] w-[18px]" /> : <Sun className="h-[18px] w-[18px]" />}</button>
          {!isPending && !user && <><Link href="/login" className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800">Log in</Link><Link href="/register" className="btn-primary !px-4 !py-2.5">Get started <ArrowUpRight className="h-4 w-4" /></Link></>}
          {!isPending && user && (
            <div className="relative" ref={profileRef}>
              <button onClick={() => setProfileOpen((open) => !open)} className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1 pl-1 pr-3 transition hover:border-teal-300 dark:border-slate-700 dark:bg-slate-900" aria-expanded={profileOpen} aria-label="Open profile menu">
                <span title={user.name || "YouthCollab member"} className="grid h-9 w-9 place-items-center overflow-hidden rounded-full bg-teal-100 text-xs font-bold text-teal-800 dark:bg-teal-900 dark:text-teal-100"><ProfileAvatar src={user.image} name={user.name} /></span>
                <span className="max-w-24 truncate text-sm font-semibold text-slate-700 dark:text-slate-200">{user.name?.split(" ")[0] || "Account"}</span><ChevronDown className="h-4 w-4 text-slate-400" />
              </button>
              {profileOpen && <div className="absolute right-0 top-12 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900">
                <div className="border-b border-slate-100 px-3 py-3 dark:border-slate-800"><p className="truncate text-sm font-bold text-slate-900 dark:text-white">{user.name || "YouthCollab member"}</p><p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">{user.email}</p></div>
                <div className="py-2">{memberLinks.map(({ label, href, icon: Icon }) => <Link key={href} href={href} onClick={() => setProfileOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-teal-50 hover:text-teal-800 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-teal-200"><Icon className="h-4 w-4" />{label}</Link>)}<Link href="/profile" onClick={() => setProfileOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-teal-50 hover:text-teal-800 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-teal-200"><Settings2 className="h-4 w-4" />Profile settings</Link></div>
                <div className="border-t border-slate-100 pt-2 dark:border-slate-800"><button onClick={handleLogout} disabled={loggingOut} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-rose-600 hover:bg-rose-50 disabled:opacity-50 dark:hover:bg-rose-950/40"><LogOut className="h-4 w-4" />{loggingOut ? "Signing out..." : "Sign out"}</button></div>
              </div>}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button onClick={toggleTheme} className="icon-button" aria-label="Change theme">{theme === "light" ? <Moon className="h-[18px] w-[18px]" /> : <Sun className="h-[18px] w-[18px]" />}</button>
          <button onClick={() => setMenuOpen((open) => !open)} className="icon-button" aria-label="Toggle navigation">{menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
        </div>
      </nav>

      {menuOpen && <div className="border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-950 md:hidden">
        <div className="page-shell space-y-1">{publicLinks.map((link) => <Link key={link.href} href={link.href} className="block rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-teal-50 dark:text-slate-200 dark:hover:bg-slate-900">{link.label}</Link>)}
          {!isPending && user && <>{memberLinks.map(({ label, href, icon: Icon }) => <Link key={href} href={href} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-teal-50 dark:text-slate-200 dark:hover:bg-slate-900"><Icon className="h-4 w-4" />{label}</Link>)}<Link href="/profile" className="block rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-teal-50 dark:text-slate-200 dark:hover:bg-slate-900">Profile settings</Link><button onClick={handleLogout} disabled={loggingOut} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"><LogOut className="h-4 w-4" />{loggingOut ? "Signing out..." : "Sign out"}</button></>}
          {!isPending && !user && <div className="grid grid-cols-2 gap-3 pt-3"><Link href="/login" className="btn-secondary">Log in</Link><Link href="/register" className="btn-primary">Get started</Link></div>}
        </div>
      </div>}
    </header>
  );
}
