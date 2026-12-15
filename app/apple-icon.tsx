import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#141A18",
          borderRadius: "36px",
        }}
      >
        <svg
          width="126"
          height="126"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M4 7.5L19.5 4L14.5 28L4 7.5Z" fill="#2A7D64" />
          <path d="M18 11.5L28 15L14.5 28L18 11.5Z" fill="#EB6834" />
          <path
            d="M14 14L23.5 8.5L18.5 18.5L14 14Z"
            fill="#1F5D4A"
            opacity="0.95"
          />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
