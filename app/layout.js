import "./globals.css";

export const metadata = {
  title: "PsychoOptima Studio v3.1.1 — Psikometrinin Geleceği",
  description:
    "Sıfır kurulumlu gömülü Portable R motoru ve Karınca Kolonisi Optimizasyonu ile açık bilim standartlarında ölçek kısaltma. Ahmet Hakan Açıker tarafından geliştirilmiştir.",
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr" className="h-full">
      <body className="min-h-full flex flex-col bg-slate-950">{children}</body>
    </html>
  );
}
