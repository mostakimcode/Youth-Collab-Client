"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, UserRound, Mail, ImagePlus, KeyRound, HeartHandshake } from "lucide-react";
import { authClient } from "@/app/lib/auth-client";
import { useToast } from "../components/ToastProvider";

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const { showToast } = useToast();

  const handleRegister = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setPasswordError("");
    const form = event.currentTarget;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const image = form.image.value.trim();
    const password = form.password.value;

    if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || password.length < 6) {
      setPasswordError("Use at least 6 characters with one uppercase and one lowercase letter.");
      return;
    }
    if (!/^https?:\/\//i.test(image)) {
      setErrorMessage("Please add a valid photo URL starting with http:// or https://.");
      return;
    }

    setLoading(true);
    try {
      const { error } = await authClient.signUp.email({ name, email, password, image });
      if (error) {
        setErrorMessage(error.message || "Your account could not be created.");
        return;
      }
      showToast("Your YouthCollab account is ready. Welcome aboard!");
      router.replace("/");
      router.refresh();
    } catch (err) {
      setErrorMessage(err.message || "We couldn't create your account. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleRegister = async () => {
    setGoogleLoading(true);
    setErrorMessage("");
    try {
      const { error } = await authClient.signIn.social({ provider: "google", callbackURL: "/" });
      if (error) setErrorMessage(error.message || "Google sign-in is not available yet. Check the OAuth setup.");
    } catch (err) {
      setErrorMessage(err.message || "Google sign-in could not be started.");
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <main className="auth-surface flex min-h-[78vh] items-center justify-center px-4 py-14"><div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white bg-white shadow-[0_25px_80px_rgba(21,76,65,.12)] dark:border-slate-800 dark:bg-slate-900 md:grid-cols-[.9fr_1.1fr]">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-[#0b7769] p-10 text-white md:flex lg:p-12"><div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-[55px] border-white/10" /><div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-teal-400/20 blur-2xl" /><div className="relative"><Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-teal-50"><HeartHandshake className="h-6 w-6" /> YouthCollab</Link><p className="mt-14 text-xs font-bold uppercase tracking-[.2em] text-teal-100">Make room for good</p><h1 className="mt-4 text-4xl font-extrabold leading-tight">A better community begins with people.</h1><p className="mt-5 max-w-sm text-sm leading-7 text-teal-50/80">Create your account, find local causes, and meet people who are ready to help.</p></div><p className="relative text-xs text-teal-100/70">Small actions. Stronger communities.</p></div>
      <div className="p-6 sm:p-10 lg:p-14"><Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-teal-700 dark:text-slate-400 dark:hover:text-teal-300"><ArrowLeft className="h-4 w-4" /> Back to home</Link><div className="mt-7"><p className="text-xs font-bold uppercase tracking-[.18em] text-teal-700 dark:text-teal-300">Join the community</p><h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Create your account</h2><p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">A few details and you&apos;re ready to take part.</p></div>
        <form onSubmit={handleRegister} className="mt-7 space-y-4"><div><label className="form-label" htmlFor="name"><UserRound className="h-4 w-4" /> Full name</label><input id="name" name="name" type="text" autoComplete="name" placeholder="Your name" className="form-input" minLength={2} maxLength={70} required /></div><div><label className="form-label" htmlFor="email"><Mail className="h-4 w-4" /> Email address</label><input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" className="form-input" required /></div><div><label className="form-label" htmlFor="image"><ImagePlus className="h-4 w-4" /> Profile photo URL</label><input id="image" name="image" type="url" placeholder="https://example.com/your-photo.jpg" className="form-input" required /></div><div><label className="form-label" htmlFor="password"><KeyRound className="h-4 w-4" /> Password</label><div className="relative"><input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="Create a password" className="form-input !pr-12" minLength={6} required onChange={(event) => { const value = event.target.value; setPasswordError(value && (!/[A-Z]/.test(value) || !/[a-z]/.test(value) || value.length < 6) ? "Use 6+ characters with uppercase and lowercase letters." : ""); }} /><button type="button" onClick={() => setShowPassword((value) => !value)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button></div>{passwordError && <p className="field-error">{passwordError}</p>}<p className="mt-1 text-xs text-slate-400">At least 6 characters, including uppercase and lowercase letters.</p></div>
          {errorMessage && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200">{errorMessage}</p>}
          <button type="submit" disabled={loading} className="btn-primary w-full">{loading ? "Creating account..." : "Create account"}</button>
        </form>
        <div className="my-5 flex items-center gap-3"><span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" /><span className="text-xs font-medium text-slate-400">or sign up with</span><span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" /></div>
        <button type="button" onClick={handleGoogleRegister} disabled={googleLoading} className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"><GoogleMark />{googleLoading ? "Connecting to Google..." : "Continue with Google"}</button>
        <p className="mt-7 text-center text-sm text-slate-500 dark:text-slate-400">Already have an account? <Link href="/login" className="font-bold text-teal-700 hover:underline dark:text-teal-300">Sign in</Link></p>
      </div>
    </div></main>
  );
}

function GoogleMark() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5"><path fill="#4285F4" d="M21.6 12.23c0-.72-.06-1.25-.19-1.8H12v3.27h5.52a4.86 4.86 0 0 1-2.05 3.19v2.12h3.32c1.94-1.78 2.81-4.4 2.81-6.78Z"/><path fill="#34A853" d="M12 22c2.7 0 4.96-.89 6.62-2.42l-3.32-2.12c-.9.6-2.05.96-3.3.96-2.6 0-4.8-1.76-5.59-4.13H2.99v2.19A10 10 0 0 0 12 22Z"/><path fill="#FBBC05" d="M6.41 14.29a6.03 6.03 0 0 1 0-4.58V7.52H2.99a10 10 0 0 0 0 8.96l3.42-2.19Z"/><path fill="#EA4335" d="M12 5.58c1.47 0 2.78.5 3.82 1.51l2.86-2.86C16.95 2.63 14.7 1.7 12 1.7a10 10 0 0 0-9.01 5.82l3.42 2.19C7.2 7.34 9.4 5.58 12 5.58Z"/></svg>;
}
