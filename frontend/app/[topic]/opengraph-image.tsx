import { ImageResponse } from "next/og";
import { getTopicBySlug } from "../../src/lib/mdx";
import { OG_SIZE, OgFrame } from "../../src/lib/og-image";

export const alt = "RefMe topic guide in a liquid-glass cover";
export const size = OG_SIZE;
export const contentType = "image/png";

function text(value: unknown, fallback: string) {
  const safeValue = typeof value === "string" ? value.replace(/[^\x20-\x7e]/g, " ").trim() : "";
  return safeValue || fallback;
}

export default async function Image({
  params,
}: {
  params: Promise<{ topic: string }>;
}) {
  const { topic } = await params;
  const frontmatter = /^[a-z0-9-]+$/.test(topic)
    ? getTopicBySlug(topic)?.frontmatter
    : null;
  const title = text(frontmatter?.title, topic.replace(/-/g, " "));
  const description = text(
    frontmatter?.description,
    "Practical notes, examples, and patterns for modern developers.",
  );
  const category = text(frontmatter?.category, "DEVELOPER GUIDE").toUpperCase();
  const titleSize = title.length > 19 ? 49 : title.length > 13 ? 59 : 70;

  return new ImageResponse(
    (
      <OgFrame>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            gap: 34,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: 650,
              gap: 18,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                alignSelf: "flex-start",
                padding: "9px 13px",
                borderRadius: 999,
                border: "1px solid rgba(198,153,255,0.32)",
                backgroundColor: "rgba(198,153,255,0.1)",
                color: "#e3d3ff",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: 1.5,
              }}
            >
              {category}
            </div>
            <div
              style={{
                display: "flex",
                color: "#fff",
                fontSize: titleSize,
                fontWeight: 800,
                letterSpacing: -2,
                lineHeight: 1.05,
              }}
            >
              {title}
            </div>
            <div
              style={{
                display: "flex",
                maxWidth: 630,
                color: "rgba(237,232,245,0.78)",
                fontSize: 22,
                lineHeight: 1.45,
              }}
            >
              {description}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginTop: 4,
                color: "rgba(231,224,242,0.62)",
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              <span style={{ color: "#c699ff", fontSize: 18 }}>&gt;</span>
              refmev1.vercel.app/{topic}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              width: 340,
              height: 300,
              padding: 22,
              borderRadius: 25,
              border: "1px solid rgba(230,216,255,0.26)",
              background:
                "linear-gradient(145deg, rgba(255,255,255,0.13), rgba(255,255,255,0.045) 58%, rgba(111,69,214,0.14))",
              boxShadow:
                "0 22px 55px rgba(0,0,0,0.34), inset 0 1px 0 rgba(255,255,255,0.2)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingBottom: 15,
                borderBottom: "1px solid rgba(255,255,255,0.13)",
                color: "rgba(237,232,245,0.66)",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: 1.1,
              }}
            >
              <span>QUICK REFERENCE</span>
              <span style={{ color: "#c699ff" }}>GUIDE</span>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                flex: 1,
                gap: 13,
              }}
            >
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <span style={{ color: "#c699ff", fontSize: 22, fontWeight: 700 }}>
                  {"</>"}
                </span>
                <span
                  style={{
                    color: "#f7f3ff",
                    fontSize: 18,
                    fontWeight: 700,
                  }}
                >
                  Learn by building
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  height: 1,
                  backgroundColor: "rgba(255,255,255,0.14)",
                }}
              />
              <div style={{ display: "flex", gap: 8 }}>
                {["EXAMPLES", "PATTERNS", "NOTES"].map((item) => (
                  <span
                    key={item}
                    style={{
                      display: "flex",
                      padding: "8px 9px",
                      borderRadius: 9,
                      border: "1px solid rgba(255,255,255,0.13)",
                      backgroundColor: "rgba(10,8,15,0.27)",
                      color: "#ddd1f2",
                      fontSize: 9,
                      fontWeight: 700,
                      letterSpacing: 0.5,
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
                paddingTop: 13,
                borderTop: "1px solid rgba(255,255,255,0.13)",
                color: "rgba(231,224,242,0.62)",
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              <span style={{ color: "#c699ff" }}>•</span>
              Clear notes. Real-world code.
            </div>
          </div>
        </div>
      </OgFrame>
    ),
    size,
  );
}