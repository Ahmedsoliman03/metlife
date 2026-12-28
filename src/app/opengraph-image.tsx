import { ImageResponse } from "next/og";

export const alt = "MetLife Egypt — Insurance, Savings & Employee Benefits";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background:
            "linear-gradient(135deg, #071D35 0%, #004F86 58%, #007ABC 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Accent & Brand Header */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          <div
            style={{
              width: "140px",
              height: "8px",
              borderRadius: "999px",
              background:
                "linear-gradient(90deg, #007ABC 0%, #00ACA0 50%, #A4CE4E 100%)",
            }}
          />

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
              }}
            >
              {/* MetLife Folded M SVG */}
              <svg width="52" height="52" viewBox="0 0 64 64" fill="none">
                <rect width="64" height="64" rx="14" fill="#FFFFFF" />
                <path
                  d="M8 18C8 12.8 12.8 10 17.4 12.9L32 22.2V52H15C11.1 52 8 48.9 8 45V18Z"
                  fill="#007ABC"
                />
                <path
                  d="M56 18C56 12.8 51.2 10 46.6 12.9L32 22.2V52H49C52.9 52 56 48.9 56 45V18Z"
                  fill="#A4CE4E"
                />
              </svg>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <span
                  style={{
                    fontSize: "34px",
                    fontWeight: 800,
                    letterSpacing: "-0.02em",
                  }}
                >
                  MetLife Egypt
                </span>
                <span
                  style={{
                    fontSize: "16px",
                    color: "#A4CE4E",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                  }}
                >
                  BILINGUAL DIGITAL EXPERIENCE · EN & AR
                </span>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                padding: "10px 20px",
                borderRadius: "999px",
                border: "1px solid rgba(255,255,255,0.25)",
                background: "rgba(255,255,255,0.1)",
                fontSize: "16px",
                fontWeight: 700,
              }}
            >
              FRA License No. 10 · Since 1997
            </div>
          </div>
        </div>

        {/* Center Value Proposition */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              fontSize: "54px",
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
            }}
          >
            Solutions Adapted to Each Life Story & Business.
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "rgba(255,255,255,0.82)",
              lineHeight: 1.4,
            }}
          >
            Life Insurance · Unit-Linked Wealth (IWB & Indexa) · Employee Benefits · 3,227+ Medical Providers
          </div>
        </div>

        {/* Bottom Stats Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.18)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "rgba(255,255,255,0.9)",
          }}
        >
          <div style={{ display: "flex", gap: "42px" }}>
            <div style={{ display: "flex", gap: "10px", alignItems: "baseline" }}>
              <span style={{ fontSize: "28px", fontWeight: 800, color: "#A4CE4E" }}>
                150+
              </span>
              <span>Years Global Heritage</span>
            </div>
            <div style={{ display: "flex", gap: "10px", alignItems: "baseline" }}>
              <span style={{ fontSize: "28px", fontWeight: 800, color: "#A4CE4E" }}>
                270K+
              </span>
              <span>Customers in Egypt</span>
            </div>
            <div style={{ display: "flex", gap: "10px", alignItems: "baseline" }}>
              <span style={{ fontSize: "28px", fontWeight: 800, color: "#A4CE4E" }}>
                11
              </span>
              <span>Egypt Branches</span>
            </div>
          </div>

          <span style={{ fontWeight: 700, color: "#A4CE4E" }}>
            Support: 19798 · 19097
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
