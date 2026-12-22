import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Same drawing as src/app/icon.svg, scaled to 180px.
export default function AppleIcon() {
  return new ImageResponse(
    <svg
      width="180"
      height="180"
      viewBox="0 0 32 32"
      role="img"
      aria-label="h_"
    >
      <rect width="32" height="32" fill="#0a0a0a" />
      <path
        d="M8 6V24M8 15C8 12 10 11 12.5 11C15.2 11 17 12.4 17 15V24"
        fill="none"
        stroke="#ededed"
        strokeWidth="3"
      />
      <path d="M19.5 24H27" fill="none" stroke="#4ade80" strokeWidth="3" />
    </svg>,
    size,
  );
}
