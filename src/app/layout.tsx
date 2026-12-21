import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "QXV NFT",
  description: "QXV — Quantum X Vault NFT marketplace (QC-721)",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
