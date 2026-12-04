"use client";

import { useEffect, useState } from "react";
import PrivateGate from "../components/PrivateGate";
import PageHeading from "../components/PageHeading";
import { authClient } from "@/app/lib/auth-client";
import { useToast } from "../components/ToastProvider";
import { useRouter } from "next/navigation";
import { ImagePlus, Mail, UserRound } from "lucide-react";
import ProfileAvatar from "../components/ProfileAvatar";

function ProfileContent() {
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const [name, setName] = useState(user?.name || "");
  const [image, setImage] = useState(user?.image || "");
  const [saving, setSaving] = useState(false);
  const { showToast } = useToast();
  const router = useRouter();

  useEffect(() => {
    setName(user?.name || "");
    setImage(user?.image || "");
  }, [user?.name, user?.image]);

  const handleSave = async (event) => {
    event.preventDefault();
    if (name.trim().length < 2) return showToast("Your name should contain at least 2 characters.", "error");
    if (!/^https?:\/\//i.test(image)) return showToast("Enter a valid photo URL.", "error");
    setSaving(true);
    try {
      const { error } = await authClient.updateUser({ name: name.trim(), image: image.trim() });
      if (error) throw new Error(error.message || "Profile could not be updated.");
      showToast("Your profile has been updated.");
      router.refresh();
    } catch (err) {
      showToast(err.message || "Could not update your profile.", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="page-shell max-w-3xl py-12 sm:py-16"><PageHeading eyebrow="Your account" title="Profile settings" description="Keep your name and profile photo up to date so people know who is organising and joining events." /><div className="mt-9 rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-9"><div className="mb-8 flex items-center gap-4"><div className="grid h-16 w-16 place-items-center overflow-hidden rounded-2xl bg-teal-100 text-xl font-bold text-teal-800 dark:bg-teal-900 dark:text-teal-100"><ProfileAvatar src={image} name={name} /></div><div><h2 className="text-lg font-bold text-slate-900 dark:text-white">{name || "YouthCollab member"}</h2><p className="text-sm text-slate-500 dark:text-slate-400">Member account</p></div></div><form onSubmit={handleSave} className="space-y-5"><div><label htmlFor="name" className="form-label"><UserRound className="h-4 w-4" /> Display name</label><input id="name" value={name} onChange={(event) => setName(event.target.value)} className="form-input" minLength={2} maxLength={70} required /></div><div><label htmlFor="email" className="form-label"><Mail className="h-4 w-4" /> Email address</label><input id="email" value={user?.email || ""} readOnly className="form-input cursor-not-allowed bg-slate-50 text-slate-500 dark:bg-slate-800" /><p className="mt-1 text-xs text-slate-400">Your email address is used for sign-in and cannot be changed here.</p></div><div><label htmlFor="image" className="form-label"><ImagePlus className="h-4 w-4" /> Profile photo URL</label><input id="image" type="url" value={image} onChange={(event) => setImage(event.target.value)} placeholder="https://example.com/photo.jpg" className="form-input" required /></div><button type="submit" disabled={saving} className="btn-primary w-full sm:w-auto">{saving ? "Saving profile..." : "Save profile"}</button></form></div></main>
  );
}

export default function ProfilePage() {
  return <PrivateGate><ProfileContent /></PrivateGate>;
}
