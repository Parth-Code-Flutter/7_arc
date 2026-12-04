import { Inquiry } from "./inquiry";
import { site } from "@/config/site";

export function ContactSection() {
  return (
    <section className="studio studio-contact reveal" id="contact">
      <div className="rise">
        <p>Start a project</p>
        <h2>Tell us what you want built.</h2>
        <p>
          A product, a deadline, and what done looks like is enough. We reply from the studio.
        </p>
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <a href={`tel:${site.phoneHref}`}>{site.phoneDisplay}</a>
        <address>
          {site.address}
          <br />
          {site.legalName}
        </address>
      </div>
      <div className="rise" style={{ ["--i" as string]: 1 }}>
        <Inquiry />
      </div>
    </section>
  );
}
