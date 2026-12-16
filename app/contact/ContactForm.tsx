const SWYTCH_FORM_URL =
  "https://us-central1-vertexifycx-orbit.cloudfunctions.net/leadForm?form=TuLcDMExa0WEvREvsmry";

export function ContactForm() {
  return (
    <main className="section dark-section">
      <div className="container two-col">
        <div>
          <div className="eyebrow" style={{ color: "var(--gold-soft)" }}>
            Request an Estimate
          </div>

          <h1 style={{ marginTop: 14 }}>
            Let's talk about your surface transformation!
          </h1>

          <p className="lead" style={{ marginTop: 18 }}>
            From countertop resurfacing and custom epoxy counters to decorative
            floors, garages, and outdoor living surfaces — plus residential and
            commercial painting and roof rejuvenation for asphalt shingles —
            Inland Pacific Coatings is built to help clients create spaces that
            look elevated and perform beautifully. Tell us about your project.
          </p>

          <p>
            <strong style={{ color: "var(--gold-soft)" }}>Phone:</strong>{" "}
            208.714.1951
          </p>
          <p>
            <strong style={{ color: "var(--gold-soft)" }}>Email:</strong>{" "}
            kevin@ipcepoxy.com
          </p>
          <p>
            <strong style={{ color: "var(--gold-soft)" }}>Service Area:</strong>{" "}
            Coeur d&apos;Alene, Spokane, and surrounding Inland Northwest
            communities
          </p>
        </div>

        <div className="form-wrap">
          <p style={{ marginTop: 0 }}>
            In the project details, a few specifics help us quote faster:
          </p>
          <ul style={{ marginTop: 8, paddingLeft: 18, lineHeight: 1.6 }}>
            <li>
              <strong>Roof rejuvenation:</strong> roof age, shingle type, and
              any granule loss, curling, or leaks.
            </li>
            <li>
              <strong>Painting:</strong> interior, exterior, or cabinets —
              which rooms or areas, and roughly how large.
            </li>
            <li>
              <strong>Epoxy &amp; concrete:</strong> floor, countertop, garage,
              or patio — about how big, and the look you have in mind.
            </li>
            <li>
              <strong>Tub &amp; sink reglazing:</strong> how many, what
              material, and any chips or cracks.
            </li>
          </ul>

          <iframe
            src={SWYTCH_FORM_URL}
            title="Request an Estimate — Inland Pacific Coatings"
            loading="lazy"
            style={{
              width: "100%",
              minHeight: 980,
              border: 0,
              borderRadius: 16,
              background: "#FAF6EC",
              display: "block",
            }}
          />
        </div>
      </div>
    </main>
  );
}
