"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Download,
  Monitor,
  ShieldCheck,
  Cpu,
  HardDrive,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
  FileCode,
  GitFork,
  PackageCheck,
} from "lucide-react";

const DOWNLOAD_URL =
  "https://github.com/hakacik/psychooptima-releases/releases/download/v3.1.1/PsychoOptima.Studio.Setup.3.1.1.exe";
const GITHUB_URL = "https://github.com/hakacik/psychooptima-studio";

export default function DownloadAppPage() {
  const [downloadStarted, setDownloadStarted] = useState(false);

  const handleDownload = () => {
    setDownloadStarted(true);
    setTimeout(() => setDownloadStarted(false), 6000);
  };

  const grad =
    "bg-gradient-to-r from-indigo-300 via-sky-200 to-emerald-300 bg-clip-text text-transparent";

  return (
    <main className="min-h-screen bg-slate-950 text-slate-200 antialiased selection:bg-emerald-400/30 relative overflow-hidden">
      {/* Arka Plan Işık Efektleri */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#1e1b4b_0%,_#020617_70%)]" />

      {/* Üst Navigasyon */}
      <nav className="relative z-20 border-b border-white/10 bg-slate-950/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Tanıtım Sayfasına Dön
          </Link>
          <div className="flex items-center gap-4">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 transition hover:text-white"
            >
              <GitFork className="h-3.5 w-3.5" /> GitHub
            </a>
            <span className="inline-flex items-center gap-2 font-semibold tracking-tight text-white">
              <Image
                src="/logo.png"
                alt="PsychoOptima Logo"
                width={32}
                height={32}
                loading="eager"
                className="h-8 w-8 shrink-0 object-contain drop-shadow-[0_0_8px_rgba(52,211,153,0.2)]"
              />
              <span>
                Psycho<span className="text-emerald-400">Optima</span>{" "}
                <span className="font-mono text-xs text-indigo-300 ml-1">
                  Studio v3.1.1
                </span>
              </span>
            </span>
          </div>
        </div>
      </nav>

      <div className="relative z-10 mx-auto max-w-5xl px-6 py-16 space-y-16">
        {/* Başlık ve Ana İndirme Kartı */}
        <section className="text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 font-mono text-xs text-emerald-300"
          >
            <Sparkles className="h-3.5 w-3.5" /> PsychoOptima Studio v3.1.1
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-bold tracking-tight text-white md:text-6xl"
          >
            PsychoOptima Studio v3.1.1’i <br />
            <span className={grad}>Bilgisayarınıza İndirin</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto max-w-2xl text-base text-slate-400 md:text-lg"
          >
            Etik kurul onaylı hassas araştırma verilerinizi hiçbir bulut sunucusuna yüklemeden, sıfır kurulumlu gömülü 64-bit Portable R motoruyla kendi işlemcinizde analiz edin.
          </motion.p>

          {/* Ana İndirme Kutusu */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="mx-auto mt-8 max-w-3xl rounded-3xl border border-white/15 bg-white/5 p-8 backdrop-blur-xl shadow-2xl"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4 text-left">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/30 to-emerald-500/20 ring-1 ring-white/15">
                  <Monitor className="h-8 w-8 text-emerald-300" />
                </div>
                <div>
                  <span className="rounded-md bg-indigo-500/20 px-2.5 py-0.5 font-mono text-xs text-indigo-300">
                    Windows 10 / 11 (64-bit) • NSIS Kurulum • v3.1.1
                  </span>
                  <h2 className="mt-1 text-xl font-bold text-white">
                    PsychoOptima Studio v3.1.1
                  </h2>
                  <p className="text-xs text-slate-300 mt-1">
                    Sıfır kurulumlu gömülü 64-bit R (r-portable) + NSIS kurulum paketi
                  </p>
                </div>
              </div>

              <div className="flex w-full md:w-auto shrink-0 flex-col items-center">
                <a
                  href={DOWNLOAD_URL}
                  rel="noopener noreferrer"
                  onClick={handleDownload}
                  className="group inline-flex w-full md:w-auto shrink-0 items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-indigo-500 to-emerald-500 px-7 py-4 font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:scale-105"
                >
                  <Download className="h-5 w-5 transition group-hover:translate-y-0.5" />
                  İndir (.EXE) · v3.1.1
                </a>
              </div>
            </div>

            <p className="mt-4 text-center font-mono text-xs text-slate-300">
              v3.1.1 • Windows 64-bit Kurulum (.exe) • Gömülü Portable R Dahil (Harici R Gerektirmez)
            </p>

            {downloadStarted && (
              <div className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-200 flex items-center justify-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>
                  İndirme başlatıldı! Kurulum sihirbazı (.exe) gömülü Portable R motorunu otomatik yapılandırır; harici R kurulumu gerekmez.
                </span>
              </div>
            )}

            <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>%100 Çevrimdışı Veri Gizliliği (KVKK)</span>
              </div>
              <div className="flex items-center gap-2">
                <Cpu className="h-4 w-4 text-indigo-400 shrink-0" />
                <span>Çoklu Çekirdek WLSMV / MLR (Varsayılan 8 Çekirdek)</span>
              </div>
              <div className="flex items-center gap-2">
                <FileCode className="h-4 w-4 text-sky-400 shrink-0" />
                <span>Resmi stuart::heuristics() Çapa Kilidi &amp; .R Betiği</span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Kurulum ve Gömülü R Motoru Özeti */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-xl space-y-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <HardDrive className="h-5 w-5 text-indigo-400" />
              1. Tek Tıkla NSIS Windows Kurulumu
            </h3>
            <ol className="space-y-3 text-sm text-slate-300 list-decimal list-inside">
              <li>
                Yukarıdaki butondan resmi <strong>v3.1.1 Windows 64-bit NSIS Kurulum (.exe)</strong> paketini indirin ve çalıştırın.
              </li>
              <li>
                Windows SmartScreen uyarısı çıkarsa <em>&quot;Ek bilgi (More info)&quot;</em> seçeneğine tıklayıp <strong>&quot;Yine de çalıştır (Run anyway)&quot;</strong> butonuna basın.
              </li>
              <li>
                Kurulum tamamlandığında masaüstü kısayolundan PsychoOptima Studio v3.1.1’i doğrudan başlatın.
              </li>
            </ol>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-xl space-y-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <PackageCheck className="h-5 w-5 text-emerald-400" />
              2. Sıfır Kurulumlu Gömülü 64-bit R (r-portable)
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              PsychoOptima Studio v3.1.1, izole <strong>64-bit R (<code className="text-emerald-300">r-portable</code>)</strong>,{" "}
              <code className="text-emerald-300">stuart</code> ve{" "}
              <code className="text-emerald-300">lavaan</code> çekirdeğini NSIS kurulum paketi içinde hazır sunar. Bilgisayarınıza ayrıca R veya paket kurmanız gerekmez.
            </p>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>• Çoklu çekirdek <code>WLSMV</code> / <code>MLR</code> hızlandırma (varsayılan 8 çekirdek)</li>
              <li>• Resmi <code>stuart::heuristics()</code> çapa kilidi ile zorunlu maddelerde %100 koruma</li>
              <li>• Uygulama kapatıldığında arka plan R süreçlerinin otomatik ve tam temizliği</li>
            </ul>
          </div>
        </section>

        {/* Doğrulanmış Benchmark Özeti */}
        <section className="rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-white/10 pb-4 mb-5">
            <h3 className="text-base font-semibold text-white">
              Doğrulanmış Ampirik Benchmark — BFI (N = 2800, Split-Half)
            </h3>
            <span className="font-mono text-xs text-emerald-300">
              %50/%50 Split-Half • WLSMV (8 Çekirdek) • 25 → 15 Madde • 5/5 Çapa Madde (%100 Korundu)
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-3 font-mono text-xs">
            <div className="rounded-xl border border-white/10 bg-slate-950/60 p-4">
              <p className="text-indigo-300 mb-1">Doğrulama (Validation) Uyumu</p>
              <p className="text-slate-200">CFI = 0.965 · TLI = 0.953</p>
              <p className="text-slate-400 mt-0.5">RMSEA = 0.066 · SRMR = 0.057</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-slate-950/60 p-4">
              <p className="text-indigo-300 mb-1">Çapa Kilidi &amp; Uzun Form</p>
              <p className="text-emerald-300 text-sm font-semibold">5/5 Çapa (%100) · r = 0.883 – 0.930</p>
              <p className="text-slate-400 mt-0.5">Tüm boyutlarda ω &gt; α</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-slate-950/60 p-4">
              <p className="text-indigo-300 mb-1">Cinsiyet Ölçme Değişmezliği</p>
              <p className="text-emerald-300 text-sm font-semibold">Tam Skaler Değişmezlik</p>
              <p className="text-slate-400 mt-0.5">ΔCFI = 0.001</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
