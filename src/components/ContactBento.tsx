import Image from "next/image";
import "./contact.css";

function AuthPreview() {
  return (
    <div className="auth-fade" aria-hidden="true">
      <div className="auth-sheet">
        <div className="auth-logo">
          <svg viewBox="0 0 20 20" width="20" height="20">
            <rect width="20" height="20" rx="4" />
            <path d="M4 16 9 4h3l4 12h-3l-2.5-8-3.4 8Zm5 0 2-5 1.5 5Z" fill="white" />
          </svg>
          Nexus
        </div>
        Email
        <div className="auth-field">you@example.com</div>
        Password
        <div className="auth-field">••••••••</div>
        <div className="auth-submit">Sign in</div>
        <div className="auth-divider">or continue with</div>
        <div className="auth-providers">
          <span><b>G</b> Google</span>
          <span><svg viewBox="0 0 16 16" width="10" height="10"><circle cx="8" cy="8" r="8" /><path fill="white" d="M4 3 6 5Q8 4 10 5L12 3V6Q14 11 9 12V16H7V12Q2 11 4 6Z" /></svg> GitHub</span>
        </div>
        <div className="auth-signup">Don’t have an account? <strong>Sign up</strong></div>

      </div>
    </div>
  );
}

const card = "flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm shadow-black/10 ring-1 ring-black/10";

export default function ContactBento() {
  return (
    <section id="contact" aria-label="Contact">
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 px-4 py-20 md:grid-cols-2 md:py-32">
        <div className={card}>
          <div className="contact-caption">
            <h3>You’re secure, everywhere</h3>
            <p>Protect accounts around the world with encrypted connections, monitoring and built-in security checks.</p>
          </div>
          <div className="contact-world" aria-hidden="true">
            {["manu", "1", "8"].map(id => (
              <span key={id}><Image src={"/workflow-" + id + ".webp"} width={26} height={26} alt="" /></span>
            ))}
          </div>
        </div>
        <div className={card}>
          <div className="contact-caption">
            <h3>Easy auth setup</h3>
            <p>Set up a simple login flow in just a few minutes.</p>
          </div>
          <AuthPreview />
        </div>
      </div>
    </section>
  );
}
