import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume — Vanshika Kadian",
  description: "Vanshika Kadian, MS Data Science at Michigan State. Data science, applied ML and quant research.",
};

export default function ResumePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#FDFBF8",
        padding: "48px 24px",
        fontFamily: "var(--font-instrument), system-ui, sans-serif",
      }}
    >
      <div style={{ maxWidth: "480px", width: "100%" }}>
        <h1
          style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontSize: "clamp(32px, 6vw, 48px)",
            fontStyle: "italic",
            fontWeight: 600,
            color: "#1a1a1a",
            marginBottom: "8px",
            lineHeight: 1.1,
          }}
        >
          vanshika kadian
        </h1>

        <p style={{ fontSize: "14px", color: "rgba(0,0,0,0.45)", marginBottom: "4px" }}>
          ms data science, michigan state university
        </p>
        <p style={{ fontSize: "14px", color: "rgba(0,0,0,0.45)", marginBottom: "4px" }}>
          data science · applied ml · quant research
        </p>
        <p style={{ fontSize: "14px", color: "rgba(0,0,0,0.45)", marginBottom: "40px" }}>
          seeking summer 2027 internships · east lansing, open to relocate
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "40px" }}>
          <a
            href="/resume-ds.pdf"
            download
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "12px 24px",
              borderRadius: "9999px",
              background: "#1a1a1a",
              color: "#FDFBF8",
              fontSize: "14px",
              fontWeight: 500,
              textDecoration: "none",
              transition: "opacity 0.15s",
            }}
          >
            resume (data science) ↓
          </a>
          <a
            href="/resume-quant.pdf"
            download
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "12px 24px",
              borderRadius: "9999px",
              background: "transparent",
              color: "#1a1a1a",
              fontSize: "14px",
              fontWeight: 500,
              textDecoration: "none",
              border: "1px solid rgba(0,0,0,0.2)",
              transition: "background 0.15s",
            }}
          >
            resume (quant research) ↓
          </a>
        </div>

        <div style={{ display: "flex", gap: "24px" }}>
          {[
            { label: "linkedin", href: "https://linkedin.com/in/vanshika-kadian" },
            { label: "github", href: "https://github.com/vanshikadian" },
            { label: "email", href: "mailto:kadianva@msu.edu" },
            { label: "portfolio", href: "/" },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              style={{
                fontSize: "12px",
                color: "rgba(0,0,0,0.4)",
                textDecoration: "underline",
                textUnderlineOffset: "3px",
              }}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
