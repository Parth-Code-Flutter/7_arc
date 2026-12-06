"use client";
import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { site } from "@/config/site";

const budgets = ["Under ₹2L", "₹2L – ₹5L", "₹5L – ₹15L", "₹15L+", "Not sure yet"];

export function Inquiry({ initialService = "", options = [] }: { initialService?: string; options?: string[] }) {
  const [ready, setReady] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const f = new FormData(event.currentTarget);
    const body = [
      `Name: ${f.get("name")}`,
      `Email: ${f.get("email")}`,
      `Company: ${f.get("company") || "-"}`,
      `Service: ${f.get("service") || "To discuss"}`,
      `Budget: ${f.get("budget") || "Not specified"}`,
      "",
      f.get("message"),
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Project inquiry from " + f.get("name"))}&body=${encodeURIComponent(body)}`;
    setReady(true);
  }
  return <form className="form" onSubmit={submit}>
    <h2>Project brief</h2>
    <div className="form-row">
      <label className="field">Your name<input name="name" required autoComplete="name" maxLength={150}/></label>
      <label className="field">Work email<input name="email" required type="email" autoComplete="email"/></label>
    </div>
    <div className="form-row">
      <label className="field">Company<input name="company" autoComplete="organization" maxLength={150}/></label>
      <label className="field">Service<select name="service" defaultValue={initialService}><option value="">Not sure yet</option>{options.map(o => <option key={o}>{o}</option>)}</select></label>
    </div>
    <fieldset className="budget"><legend>Estimated budget</legend>
      {budgets.map(b => <label key={b}><input type="radio" name="budget" value={b}/><span>{b}</span></label>)}
    </fieldset>
    <label className="field">What are you building?<textarea name="message" required rows={5} maxLength={4000} placeholder="A few lines about the product, the users, and your timeline."/></label>
    <button className="btn btn-primary" type="submit">Send project brief <Send size={17}/></button>
    <p className="form-note">Opens your email app with the brief filled in, ready to send.</p>
    {ready && <p className="form-status" role="status">Didn’t open? Email us directly at <a href={`mailto:${site.email}`}>{site.email}</a>.</p>}
  </form>;
}
