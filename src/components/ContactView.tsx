"use client";

import { useState } from "react";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import { RAM_PROFILE } from "@/data/ramPortfolio";

export default function ContactView() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("SEO, AEO, GEO & LLMO");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [humanCheck, setHumanCheck] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "error" | "sent">(
    "idle"
  );
  const [errorText, setErrorText] = useState("");
  const [referenceId, setReferenceId] = useState("");
  const [emailSent, setEmailSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (humanCheck.trim() !== "13") {
      setStatus("error");
      setErrorText("Quick check failed: please enter 13 for 7 + 6.");
      return;
    }

    setStatus("submitting");
    setErrorText("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          interest,
          company,
          message,
          humanCheck,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorText(data.error || "Unable to submit right now.");
        return;
      }
      setReferenceId(data.referenceId || "");
      setEmailSent(Boolean(data.deliveredViaEmail));
      setStatus("sent");
    } catch {
      setStatus("error");
      setErrorText("Network error — please try WhatsApp or email directly.");
    }
  };

  const whatsappSummaryUrl = `${RAM_PROFILE.whatsappHref}?text=${encodeURIComponent(
    `Hi Ram${referenceId ? ` (Ref ${referenceId})` : ""}, I'm ${name || "reaching out"} (${email || "no email"}) regarding ${interest}. ${message}`
  )}`;

  const mailtoUrl = `mailto:${RAM_PROFILE.email}?subject=${encodeURIComponent(
    `[${interest}] Inquiry from ${name}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nPhone: ${phone}\nCompany: ${company || "N/A"}\n\n${message}`
  )}`;

  return (
    <section className="contact-page-wrap">
      <div className="container">
        <PageBreadcrumbs items={[{ label: "Contact" }]} dark />
        <div className="eyebrow eyebrow--light">
          <span>CONTACT · KURNOOL, ANDHRA PRADESH</span>
        </div>
        <h1 className="inner-hero__title" style={{ color: "var(--on-night)" }}>
          Let&apos;s <em className="serif-accent">talk.</em>
        </h1>
        <p
          className="inner-hero__sub"
          style={{ color: "rgba(245, 241, 234, 0.76)" }}
        >
          WhatsApp or a quick call is the fastest way to reach me — or send your
          project or role details using the form.
        </p>

        <div className="contact-split">
          {/* Left Column: Direct Channels */}
          <div>
            <p
              style={{
                fontSize: 16,
                color: "rgba(245, 241, 234, 0.85)",
                margin: "0 0 18px",
              }}
            >
              Hi, I&apos;m <strong>{RAM_PROFILE.name}</strong> ({RAM_PROFILE.role}
              ). Messages here come directly to me — fluent in{" "}
              {RAM_PROFILE.languages.join(", ")}.
            </p>

            <div className="contact-rows">
              <a
                href={RAM_PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-row"
              >
                <div>
                  <span className="contact-row__lbl">WHATSAPP · FASTEST</span>
                  <span className="contact-row__val">
                    +91 {RAM_PROFILE.phone}
                  </span>
                </div>
                <span aria-hidden="true">↗</span>
              </a>

              <a href={RAM_PROFILE.phoneHref} className="contact-row">
                <div>
                  <span className="contact-row__lbl">DIRECT PHONE CALL</span>
                  <span className="contact-row__val">{RAM_PROFILE.phone}</span>
                </div>
                <span aria-hidden="true">↗</span>
              </a>

              <a href={`mailto:${RAM_PROFILE.email}`} className="contact-row">
                <div>
                  <span className="contact-row__lbl">EMAIL</span>
                  <span className="contact-row__val">{RAM_PROFILE.email}</span>
                </div>
                <span aria-hidden="true">↗</span>
              </a>

              <div className="contact-row" style={{ cursor: "default" }}>
                <div>
                  <span className="contact-row__lbl">LOCATION</span>
                  <span className="contact-row__val" style={{ fontSize: 14 }}>
                    {RAM_PROFILE.address}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Light Cream Form Card */}
          <div className="contact-form-card">
            <h2>Tell me about your project or role</h2>
            <p>
              Validated via <code>/api/contact</code> with instant WhatsApp and
              email handoff.
            </p>

            {status === "sent" ? (
              <div
                style={{
                  padding: 24,
                  borderRadius: 16,
                  background: "#EDE6DA",
                  border: "1px solid #DCD4C6",
                }}
              >
                <strong
                  style={{ display: "block", fontSize: 19, marginBottom: 6 }}
                >
                  Inquiry validated {referenceId ? `(${referenceId})` : ""}
                </strong>
                <p
                  style={{
                    margin: "0 0 18px",
                    fontSize: 14.5,
                    color: "#2E2A23",
                  }}
                >
                  {emailSent
                    ? "Your inquiry has been delivered to Ram Palla's inbox. For an even faster reply, tap WhatsApp below."
                    : "Your inquiry passed validation cleanly. Send it directly via WhatsApp or open your email client below for immediate delivery."}
                </p>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <a
                    href={whatsappSummaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--whatsapp"
                  >
                    Send on WhatsApp →
                  </a>
                  <a href={mailtoUrl} className="btn btn--accent">
                    Send via Email ↗
                  </a>
                  <button
                    type="button"
                    className="btn btn--dark"
                    onClick={() => setStatus("idle")}
                  >
                    Edit details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="form-grid">
                <div className="form-field">
                  <label htmlFor="cName">Your Name</label>
                  <input
                    id="cName"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="cPhone">Phone / WhatsApp</label>
                  <input
                    id="cPhone"
                    type="tel"
                    required
                    placeholder="+91 98..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="cEmail">Email</label>
                  <input
                    id="cEmail"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="cInterest">Interested In</label>
                  <select
                    id="cInterest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                  >
                    <option>SEO, AEO, GEO &amp; LLMO</option>
                    <option>App Store Optimization (ASO)</option>
                    <option>Google App &amp; Search Ads</option>
                    <option>Meta Ads (Sales, B2B Leads, WhatsApp)</option>
                    <option>Full-Time Digital Marketing Role</option>
                  </select>
                </div>

                <div className="form-field form-field--full">
                  <label htmlFor="cCompany">
                    Company / App / Website (Optional)
                  </label>
                  <input
                    id="cCompany"
                    type="text"
                    placeholder="e.g. Company name or Play Store / website link"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </div>

                <div className="form-field form-field--full">
                  <label htmlFor="cMessage">What do you need help with?</label>
                  <textarea
                    id="cMessage"
                    rows={4}
                    required
                    placeholder="Share your goals, current traffic/CPI, or role details..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                <div className="form-field form-field--full">
                  <label htmlFor="cCheck">Quick check: what is 7 + 6?</label>
                  <input
                    id="cCheck"
                    type="text"
                    required
                    placeholder="Enter answer"
                    value={humanCheck}
                    onChange={(e) => setHumanCheck(e.target.value)}
                  />
                </div>

                {status === "error" && (
                  <p
                    className="form-field--full"
                    style={{
                      margin: 0,
                      color: "#C2410C",
                      fontSize: 13.5,
                      fontWeight: 600,
                    }}
                  >
                    {errorText}
                  </p>
                )}

                <div className="form-field--full" style={{ marginTop: 6 }}>
                  <button
                    type="submit"
                    className="btn btn--accent"
                    disabled={status === "submitting"}
                  >
                    {status === "submitting"
                      ? "Validating…"
                      : "Send message →"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
