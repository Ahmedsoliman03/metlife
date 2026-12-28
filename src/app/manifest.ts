import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MetLife Egypt | ميت لايف مصر",
    short_name: "MetLife EG",
    description:
      "Life insurance, unit-linked savings & investments, employee benefits, claims tracker, and Egypt medical provider network.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#007abc",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
