import type { ReactNode } from "react";

export const OG_SIZE = {
  width: 1200,
  height: 630,
};

export function OgFrame({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
        backgroundColor: "#08070c",
        backgroundImage:
          "radial-gradient(ellipse at 80% 10%, rgba(111,69,214,0.42) 0%, transparent 38%), radial-gradient(ellipse at 10% 100%, rgba(72,49,133,0.3) 0%, transparent 44%), linear-gradient(135deg, #100c18 0%, #08070c 60%, #100b19 100%)",
        color: "#f8f6fc",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          position: "absolute",
          left: 36,
          top: 36,
          right: 36,
          bottom: 36,
          borderRadius: 30,
          border: "1px solid rgba(226,214,255,0.2)",
          background:
            "linear-gradient(145deg, rgba(255,255,255,0.085), rgba(255,255,255,0.025) 46%, rgba(111,69,214,0.09))",
          boxShadow:
            "0 30px 90px rgba(0,0,0,0.42), inset 0 1px 0 rgba(255,255,255,0.16)",
        }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          position: "relative",
          width: "100%",
          height: "100%",
          padding: "62px 70px 52px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 48,
                height: 48,
                borderRadius: 15,
                border: "1px solid rgba(230,216,255,0.45)",
                background:
                  "linear-gradient(145deg, rgba(198,153,255,0.9), rgba(111,69,214,0.82))",
                color: "#fff",
                fontSize: 26,
                fontWeight: 800,
                boxShadow: "0 8px 26px rgba(111,69,214,0.35)",
              }}
            >
              R
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <div style={{ fontSize: 23, fontWeight: 800, letterSpacing: 0.2 }}>
                RefMe_
              </div>
              <div
                style={{
                  color: "rgba(231,224,242,0.66)",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: 2.4,
                }}
              >
                DEVELOPER REFERENCE
              </div>
            </div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            paddingTop: 22,
            paddingBottom: 22,
          }}
        >
          {children}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            color: "rgba(231,224,242,0.58)",
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: 0.6,
          }}
        >
          <span>YASH-PLUTO / REFME</span>
          <span>REFMEV1.VERCEL.APP</span>
        </div>
      </div>
    </div>
  );
}
