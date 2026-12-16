const SWYTCH_FORM_URL =
  "https://us-central1-vertexifycx-orbit.cloudfunctions.net/leadForm?form=TuLcDMExa0WEvREvsmry";

export function ContactForm() {
  return (
    <main className="section dark-section">
      <style>{`
        .estimate-form-frame {
          width: 100%;
          height: 1220px;
          border: 0;
          border-radius: 16px;
          background: #FAF6EC;
          display: block;
        }
        @media (max-width: 640px) {
          .estimate-form-frame {
            height: 1400px;
          }
          .estimate-form-wrap {
            padding: 10px !important;
            border-radius: 20px !important;
          }
        }
      `}</style>

      <div className="container" style={{ maxWidth: 860 }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div className="eyebrow" style={{ color: "var(--gold-soft)" }}>
            Request an Estimate
          </div>

          <h1 style={{ marginTop: 14 }}>
            Let&apos;s talk about your surface transformation!
          </h1>

          <p style={{ marginTop: 20, fontSize: "1.15rem" }}>
            Prefer to talk?{" "}
            <a
              href="tel:+12087141951"
              style={{
                color: "var(--gold-soft)",
                fontWeight: 700,
                whiteSpace: "nowrap",
              }}
            >
              208.714.1951
            </a>
          </p>
        </div>

        <div
          className="form-wrap estimate-form-wrap"
          style={{ padding: 16, maxWidth: 760, margin: "0 auto" }}
        >
          <iframe
            className="estimate-form-frame"
            src={SWYTCH_FORM_URL}
            title="Request an Estimate — Inland Pacific Coatings"
            loading="lazy"
            scrolling="no"
          />
        </div>

        <div style={{ maxWidth: 760, margin: "48px auto 0" }}>
          <p className="lead">
            From countertop resurfacing and custom epoxy counters to decorative
            floors, garages, and outdoor living surfaces — plus residential and
            commercial painting and roof rejuvenation for asphalt shingles —
            Inland Pacific Coatings is built to help clients create spaces that
            look elevated and perform beautifully. Tell us about your project.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 24,
              marginTop: 32,
            }}
          >
            <p style={{ margin: 0 }}>
              <strong style={{ color: "var(--gold-soft)" }}>Phone:</strong>
              <br />
              <a href="tel:+12087141951">208.714.1951</a>
            </p>
            <p style={{ margin: 0 }}>
              <strong style={{ color: "var(--gold-soft)" }}>Email:</strong>
              <br />
              <a href="mailto:kevin@ipcepoxy.com">kevin@ipcepoxy.com</a>
            </p>
            <p style={{ margin: 0 }}>
              <strong style={{ color: "var(--gold-soft)" }}>
                Service Area:
              </strong>
              <br />
              Coeur d&apos;Alene, Spokane, and surrounding Inland Northwest
              communities
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
