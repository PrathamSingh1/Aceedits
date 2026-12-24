import Image from "next/image";
import type { FormEvent } from "react";
import "./contact.css";

const card = "overflow-hidden rounded-2xl bg-white shadow-sm shadow-black/10 ring-1 ring-black/10";

export default function ContactBento({ email }: { email: string }) {
  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent("Editing inquiry from " + data.get("name"));
    const body = encodeURIComponent(
      `${data.get("message")}\r\n\r\n${data.get("name")}\r\n${data.get("email")}`
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Contact Us</h2>
      <p className="section-note">
        Email me what you’re making, where it will run, and when you need it.
        <br />
        If you have a rough cut or a reference, include a link.
      </p>
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 px-4 md:grid-cols-2">
        <div className={card + " contact-location"}>
          <h3>Based in India</h3>
          <p>I work with creators and brands worldwide.</p>
          <a href={`mailto:${email}`}>{email}</a>
          <div className="contact-world" aria-hidden="true">
            <Image src="/contact-world.svg" width={2000} height={857} alt="" unoptimized />
            <div className="map-marker">
              <span>We are here</span>
              <i /><i /><i />
            </div>
          </div>
        </div>
        <form className={card + " project-form"} onSubmit={openDraft}>
          <label>
            Full Name
            <input name="name" autoComplete="name" placeholder="Your name" required maxLength={100} pattern=".*\S.*" />
          </label>
          <label>
            Email Address
            <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
          </label>
          <label>
            Message
            <textarea name="message" placeholder="What are you working on?" rows={4} required />
          </label>
          <button type="submit" aria-describedby="draft-note">Create email draft</button>
          <small id="draft-note">Review and send in your email app.</small>
        </form>
      </div>
    </section>
  );
}
