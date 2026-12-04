"use client";
import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/config/site";

export function Inquiry({ initialService = "", options = [] }: { initialService?: string; options?: string[] }) {
  const [ready, setReady] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const body = [`Name: ${fields.get("name")}`, `Email: ${fields.get("email")}`, `Service: ${fields.get("service") || "To discuss"}`, "", fields.get("message")].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Project inquiry from " + fields.get("name"))}&body=${encodeURIComponent(body)}`;
    setReady(true);
  }
  return <form className="inquiry" onSubmit={submit}><h2>Project brief</h2>
    <label>Your name<input name="name" required autoComplete="name" maxLength={150}/></label>
    <label>Email address<input name="email" required type="email" autoComplete="email"/></label>
    <label>Service<select name="service" defaultValue={initialService}><option value="">Let’s work it out together</option>{options.map(option => <option key={option}>{option}</option>)}</select></label>
    <label>What do you have in mind?<textarea name="message" required rows={4} maxLength={4000}/></label>
    <button className="button" type="submit">Prepare project email <ArrowUpRight size={17}/></button>
    <small>Opens your email app with your brief ready to send.</small>
    {ready && <p role="status">You can also email the studio directly at <a href={`mailto:${site.email}`}>{site.email}</a>.</p>}
  </form>;
}
