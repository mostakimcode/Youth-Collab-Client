import Link from "next/link";

import {
  HeartHandshake,
  UsersRound,
  Mail,
  MapPin,
  ArrowUpRight
} from "lucide-react";

import {
  FaInstagram,
  FaLinkedinIn,
  FaFacebookF
} from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="mt-20 bg-[#102c29] text-white">
      <div className="page-shell grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-teal-500 text-white">
              <UsersRound className="h-5 w-5" />
            </span>
            <span className="text-lg font-extrabold">YouthCollab</span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-7 text-teal-50/70">
            A place for people who want to turn good intentions into meaningful action in their communities.
          </p>
          <div className="mt-5 flex gap-2">
            <a className="social-link" href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <FaInstagram className="h-4 w-4" />
            </a>
            <a className="social-link" href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedinIn className="h-4 w-4" />
            </a>
            <a className="social-link" href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
              <FaFacebookF className="h-4 w-4" />
            </a>
            <a className="social-link" href="https://x.com/" target="_blank" rel="noreferrer" aria-label="X">
              <FaXTwitter className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div><h3 className="text-sm font-bold">Explore platform</h3><div className="mt-5 space-y-3 text-sm text-teal-50/70"><Link className="footer-link" href="/upcoming-events">Upcoming events</Link><Link className="footer-link" href="/create-event">Create an event</Link><Link className="footer-link" href="/joined-events">Joined events</Link></div></div>
        <div><h3 className="text-sm font-bold">Get involved</h3><div className="mt-5 space-y-3 text-sm text-teal-50/70"><p className="flex items-center gap-2"><HeartHandshake className="h-4 w-4" /> Volunteer locally</p><p className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Make your neighbourhood better</p><p className="flex items-center gap-2"><Mail className="h-4 w-4" /> Connect with organisers</p></div></div>
        <div><h3 className="text-sm font-bold">A little reminder</h3><p className="mt-5 text-sm leading-7 text-teal-50/70">Every helpful action counts. Start with one event, invite a friend, and make a difference together.</p><Link href="/upcoming-events" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-200 hover:text-white">Find an event <ArrowUpRight className="h-4 w-4" /></Link></div>
      </div>
      <div className="border-t border-white/10"><div className="page-shell flex flex-col gap-2 py-5 text-xs text-teal-50/50 sm:flex-row sm:items-center sm:justify-between"><span>© {new Date().getFullYear()} YouthCollab. Built for community action.</span><span>Small actions. Stronger communities.</span></div></div>
    </footer>
  );
}
