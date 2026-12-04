"use client";

import { useState } from "react";
import { ImagePlus, MapPin, CalendarDays, Type, AlignLeft, Tag } from "lucide-react";
import { getTodayForDateInput } from "@/app/lib/api";

const eventTypes = ["Cleanup", "Plantation", "Donation", "Education", "Food Distribution", "Health Camp", "Animal Welfare", "Other"];

export default function EventForm({ initialData = {}, onSubmit, submitLabel = "Publish event", busy = false }) {
  const [form, setForm] = useState({
    title: initialData.title || "",
    description: initialData.description || "",
    eventType: initialData.eventType || "Cleanup",
    imageUrl: initialData.imageUrl || "",
    location: initialData.location || "",
    eventDate: initialData.eventDate ? new Date(initialData.eventDate).toISOString().slice(0, 10) : "",
  });
  const [errors, setErrors] = useState({});

  const changeField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (form.title.trim().length < 5) nextErrors.title = "Please use a title with at least 5 characters.";
    if (form.description.trim().length < 20) nextErrors.description = "Add a little more detail (at least 20 characters).";
    if (!form.eventType) nextErrors.eventType = "Choose an event type.";
    if (!/^https?:\/\//i.test(form.imageUrl.trim())) nextErrors.imageUrl = "Enter a valid image URL starting with http:// or https://.";
    if (form.location.trim().length < 3) nextErrors.location = "Add a location so volunteers know where to meet.";
    if (!form.eventDate || form.eventDate <= getTodayForDateInput()) nextErrors.eventDate = "Choose a future date. Past dates and today are not allowed.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) onSubmit({ ...form, title: form.title.trim(), description: form.description.trim(), location: form.location.trim(), imageUrl: form.imageUrl.trim() });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div><label className="form-label" htmlFor="title"><Type className="h-4 w-4" /> Event title</label><input id="title" name="title" value={form.title} onChange={changeField} placeholder="e.g. Weekend neighbourhood clean-up" className="form-input" maxLength={100} required />{errors.title && <p className="field-error">{errors.title}</p>}</div>
      <div><label className="form-label" htmlFor="description"><AlignLeft className="h-4 w-4" /> What will happen?</label><textarea id="description" name="description" value={form.description} onChange={changeField} placeholder="Share the purpose of the event, what volunteers will do, and anything they should bring." className="form-input min-h-32 resize-y" maxLength={1500} required />{errors.description && <p className="field-error">{errors.description}</p>}<p className="mt-1 text-right text-xs text-slate-400">{form.description.length}/1500</p></div>
      <div className="grid gap-6 sm:grid-cols-2"><div><label className="form-label" htmlFor="eventType"><Tag className="h-4 w-4" /> Event type</label><select id="eventType" name="eventType" value={form.eventType} onChange={changeField} className="form-input">{eventTypes.map((type) => <option key={type} value={type}>{type}</option>)}</select>{errors.eventType && <p className="field-error">{errors.eventType}</p>}</div><div><label className="form-label" htmlFor="eventDate"><CalendarDays className="h-4 w-4" /> Event date</label><input id="eventDate" name="eventDate" type="date" min={getTodayForDateInput()} value={form.eventDate} onChange={changeField} className="form-input" required />{errors.eventDate && <p className="field-error">{errors.eventDate}</p>}</div></div>
      <div><label className="form-label" htmlFor="location"><MapPin className="h-4 w-4" /> Meeting location</label><input id="location" name="location" value={form.location} onChange={changeField} placeholder="Area, neighbourhood, city" className="form-input" maxLength={160} required />{errors.location && <p className="field-error">{errors.location}</p>}</div>
      <div><label className="form-label" htmlFor="imageUrl"><ImagePlus className="h-4 w-4" /> Event cover image URL</label><input id="imageUrl" name="imageUrl" type="url" value={form.imageUrl} onChange={changeField} placeholder="https://example.com/event-photo.jpg" className="form-input" required />{errors.imageUrl && <p className="field-error">{errors.imageUrl}</p>}<p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">Use a direct image link. A clear photo helps people understand the activity before they join.</p></div>
      <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800"><p className="text-xs text-slate-500 dark:text-slate-400">Please double-check the date and meeting point before publishing.</p><button type="submit" disabled={busy} className="btn-primary min-w-40 disabled:cursor-not-allowed disabled:opacity-60">{busy ? "Saving event..." : submitLabel}</button></div>
    </form>
  );
}
