import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: "#2a2825",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 22,
            height: 14,
            display: "flex",
            gap: 2,
          }}
        >
          <div style={{ width: 3, height: 14, background: "#e8a317" }} />
          <div style={{ width: 3, height: 14, background: "#e8a317" }} />
          <div style={{ width: 3, height: 14, background: "#f4efe6" }} />
          <div style={{ width: 3, height: 14, background: "#e8a317" }} />
          <div style={{ width: 3, height: 14, background: "#f4efe6" }} />
        </div>
      </div>
    ),
    size,
  );
}
