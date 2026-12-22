import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { OG_SIZE, OgFrame } from "../src/lib/og-image";

export const alt =
  "RefMe_ developer reference by Yash-Pluto on GitHub";
export const size = OG_SIZE;
export const contentType = "image/png";
export const runtime = "nodejs";

export default async function Image() {
  const avatar = await readFile(join(process.cwd(), "public", "github-avatar.jpg"));
  const avatarSrc = `data:image/jpeg;base64,${avatar.toString("base64")}`;

  return new ImageResponse(
    (
      <OgFrame>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            gap: 36,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: 590,
              gap: 17,
            }}
          >
            <div
              style={{
                display: "flex",
                color: "#c699ff",
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: 2.2,
              }}
            >
              GITHUB PROFILE
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 17 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 70,
                  height: 70,
                  borderRadius: 24,
                  border: "1px solid rgba(255,255,255,0.25)",
                  overflow: "hidden",
                  background:
                    "linear-gradient(145deg, #30234a, #17121e 64%, #6f45d6)",
                  boxShadow: "0 12px 32px rgba(0,0,0,0.3)",
                }}
              >
                <img
                  src={avatarSrc}
                  alt="Yash-Pluto GitHub avatar"
                  width={70}
                  height={70}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 42, fontWeight: 800, letterSpacing: -1.5 }}>
                    Yash-Pluto
                  </span>
                  <span
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 22,
                      height: 22,
                      borderRadius: 999,
                      backgroundColor: "#6f45d6",
                      color: "#fff",
                      fontSize: 13,
                      fontWeight: 800,
                    }}
                  >
                    GH
                  </span>
                </div>
                <span
                  style={{
                    color: "rgba(231,224,242,0.65)",
                    fontSize: 16,
                    fontWeight: 600,
                  }}
                >
                  Lead maintainer · RefMe
                </span>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                maxWidth: 570,
                color: "#e9e4f0",
                fontSize: 23,
                lineHeight: 1.42,
              }}
            >
              Building a clear, fast technical reference for the modern developer community.
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                alignSelf: "flex-start",
                gap: 10,
                marginTop: 4,
                padding: "12px 17px",
                borderRadius: 13,
                border: "1px solid rgba(255,255,255,0.18)",
                backgroundColor: "rgba(255,255,255,0.07)",
                color: "#f5f0ff",
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              <span style={{ color: "#c699ff" }}>&gt;</span>
              github.com/yash-pluto/refme
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: 335,
              padding: 21,
              gap: 15,
              borderRadius: 24,
              border: "1px solid rgba(230,216,255,0.23)",
              background:
                "linear-gradient(145deg, rgba(255,255,255,0.12), rgba(255,255,255,0.045) 56%, rgba(111,69,214,0.12))",
              boxShadow:
                "0 20px 50px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.18)",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 5,
                paddingBottom: 13,
                borderBottom: "1px solid rgba(255,255,255,0.12)",
              }}
            >
              <span
                style={{
                  color: "rgba(231,224,242,0.58)",
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: 1.5,
                }}
              >
                FEATURED REPOSITORY
              </span>
              <span style={{ fontSize: 18, fontWeight: 700 }}>
                yash-pluto / refme
              </span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {[
                ["40", "MERGED"],
                ["7", "STARS"],
                ["0", "OPEN PRS"],
                ["0", "ISSUES"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    width: 137,
                    height: 75,
                    padding: "0 13px",
                    borderRadius: 13,
                    border: "1px solid rgba(255,255,255,0.12)",
                    backgroundColor: "rgba(7,6,12,0.34)",
                    gap: 5,
                  }}
                >
                  <span style={{ color: "#fff", fontSize: 25, fontWeight: 800 }}>
                    {value}
                  </span>
                  <span
                    style={{
                      color: "rgba(231,224,242,0.58)",
                      fontSize: 9,
                      fontWeight: 700,
                      letterSpacing: 1.1,
                    }}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: 43,
                borderRadius: 12,
                background:
                  "linear-gradient(100deg, #f8f6fc, #e8defc)",
                color: "#17101f",
                fontSize: 13,
                fontWeight: 800,
              }}
            >
              Contribute on GitHub &gt;
            </div>
          </div>
        </div>
      </OgFrame>
    ),
    size,
  );
}
