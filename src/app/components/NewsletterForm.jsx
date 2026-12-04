"use client";

import { useState } from "react";
import { Check } from "lucide-react";

export default function NewsletterForm() {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubscribed(true);
  };

  return (
    <form
      className="flex flex-col gap-3 rounded-2xl bg-white/10 p-4 backdrop-blur sm:flex-row"
      onSubmit={handleSubmit}
    >
      <input
        aria-label="Email address"
        type="email"
        required
        placeholder="Your email address"
        className="min-w-0 flex-1 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-teal-50/60 focus:border-white/60"
      />
      <button
        type="submit"
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-teal-800 transition hover:bg-teal-50"
      >
        {subscribed ? "Subscribed" : "Subscribe"}
        <Check className="h-4 w-4" />
      </button>
    </form>
  );
}
