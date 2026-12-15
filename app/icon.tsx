import { ImageResponse } from "next/og";

export const size = {
  width: 192,
  height: 192,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "transparent",
        }}
      >
        <svg
          width="176"
          height="176"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M4 7.5L19.5 4L14.5 28L4 7.5Z" fill="#1F5D4A" />
          <path d="M18 11.5L28 15L14.5 28L18 11.5Z" fill="#D9531E" />
          <path
            d="M14 14L23.5 8.5L18.5 18.5L14 14Z"
            fill="#164536"
            opacity="0.9"
          />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
