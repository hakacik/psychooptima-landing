"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from "framer-motion";
import {
  SplitSquareHorizontal,
  Upload,
  Cpu,
  ScrollText,
  GitFork,
  Mail,
  Scale,
  Download,
  Lock,
  Gauge,
  PackageCheck,
  CheckCircle2,
} from "lucide-react";

const DOWNLOAD_URL =
  "https://github.com/hakacik/psychooptima-releases/releases/download/v3.1.1/PsychoOptima.Studio.Setup.3.1.1.exe";
const GITHUB_URL = "https://github.com/hakacik/psychooptima-studio";

/* eslint-disable react-hooks/purity, react-hooks/set-state-in-effect */
/* ───────────── 3D: ACO ağ animasyonu ───────────── */
function AntNetwork({ count = 150 }) {
  const group = useRef();
  const ants = useRef();

  const { pts, positions, lines, edges } = useMemo(() => {
    const pts = Array.from({ length: count }, () =>
      new THREE.Vector3(
        (Math.random() - 0.5) * 11,
        (Math.random() - 0.5) * 6.5,
        (Math.random() - 0.5) * 6
      )
    );
    const positions = new Float32Array(count * 3);
    pts.forEach((p, i) => p.toArray(positions, i * 3));
    const l = [],
      edges = [];
    for (let i = 0; i < count; i++)
      for (let j = i + 1; j < count; j++)
        if (pts[i].distanceTo(pts[j]) < 1.7) {
          l.push(...pts[i].toArray(), ...pts[j].toArray());
          edges.push([i, j]);
        }
    return { pts, positions, lines: new Float32Array(l), edges };
  }, [count]);

  const antData = useMemo(
    () =>
      Array.from({ length: 40 }, () => ({
        e: edges[Math.floor(Math.random() * edges.length)],
        t: Math.random(),
        s: 0.2 + Math.random() * 0.4,
      })),
    [edges]
  );
  const antPos = useMemo(() => new Float32Array(40 * 3), []);

  useFrame((state, dt) => {
    const g = group.current;
    g.rotation.y += dt * 0.05;
    g.rotation.x = THREE.MathUtils.lerp(
      g.rotation.x,
      -state.pointer.y * 0.35,
      0.05
    );
    g.position.x = THREE.MathUtils.lerp(
      g.position.x,
      state.pointer.x * 0.6,
      0.05
    );
    antData.forEach((a, i) => {
      a.t += dt * a.s;
      if (a.t > 1) {
        a.t = 0;
        a.e = edges[Math.floor(Math.random() * edges.length)];
      }
      new THREE.Vector3()
        .lerpVectors(pts[a.e[0]], pts[a.e[1]], a.t)
        .toArray(antPos, i * 3);
    });
    ants.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#818cf8"
          size={0.07}
          sizeAttenuation
          transparent
          opacity={0.9}
        />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#6366f1" transparent opacity={0.22} />
      </lineSegments>
      <points ref={ants}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[antPos, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#34d399"
          size={0.14}
          sizeAttenuation
          transparent
          opacity={1}
        />
      </points>
      <Float floatIntensity={1.2} speed={1.5}>
        <mesh>
          <icosahedronGeometry args={[0.9, 1]} />
          <meshBasicMaterial color="#34d399" wireframe transparent opacity={0.35} />
        </mesh>
      </Float>
    </group>
  );
}

function HeroScene() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return (
    <Canvas
      camera={{ fov: 60, position: [0, 1.75, 7] }}
      dpr={[1, 2]}
      eventPrefix="client"
      eventSource={typeof document !== "undefined" ? document.body : undefined}
    >
      <AntNetwork />
    </Canvas>
  );
}
/* eslint-enable react-hooks/purity, react-hooks/set-state-in-effect */

/* ───────────── 3D tilt kart ───────────── */
function TiltCard({ icon: Icon, title, tag, desc, delay = 0 }) {
  const x = useMotionValue(0),
    y = useMotionValue(0);
  const cfg = { stiffness: 200, damping: 18 };
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), cfg);
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), cfg);
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      style={{ perspective: 900 }}
    >
      <motion.div
        onMouseMove={move}
        onMouseLeave={() => {
          x.set(0);
          y.set(0);
        }}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="h-full rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-xl transition-colors hover:border-emerald-400/40"
      >
        <div style={{ transform: "translateZ(40px)" }}>
          <div className="mb-5 inline-flex rounded-xl bg-gradient-to-br from-indigo-500/30 to-emerald-400/20 p-3 ring-1 ring-white/10">
            <Icon className="h-6 w-6 text-emerald-300" />
          </div>
          <p className="mb-1 font-mono text-xs uppercase tracking-widest text-indigo-300">
            {tag}
          </p>
          <h3 className="mb-2 text-xl font-semibold text-white">{title}</h3>
          <p className="text-sm leading-relaxed text-slate-400">{desc}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ───────────── İçerik ───────────── */
const features = [
  {
    icon: PackageCheck,
    tag: "r-portable · NSIS · stuart · lavaan",
    title: "Sıfır Kurulumlu Gömülü 64-bit R Motoru",
    desc: "İzole 64-bit R (r-portable) + stuart + lavaan çekirdeği ve tek tıkla NSIS kurulum sihirbazı; harici R kurulumu gerektirmeden çalışır ve kapanışta tam süreç temizliği sağlar.",
  },
  {
    icon: Gauge,
    tag: "WLSMV / MLR · 8 Çekirdek",
    title: "Çoklu Çekirdek WLSMV / MLR Hızlandırma",
    desc: "Donanıma göre dinamik paralel çekirdek ölçekleme (varsayılan 8 çekirdek), çoklu çekirdek WLSMV ve MLR tahmincileri, canlı süre sayacı ve gerçekçi tamamlanma tahmini.",
  },
  {
    icon: Lock,
    tag: "stuart::heuristics() · ACO",
    title: "Resmi stuart::heuristics() Çapa Kilidi",
    desc: "Resmi stuart::heuristics() çapa kilidi ile kuramsal olarak zorunlu çapa maddeleri %100 koruyan çok amaçlı Karınca Kolonisi Optimizasyonu (ACO).",
  },
  {
    icon: SplitSquareHorizontal,
    tag: "Split-Half · APA 7 · Open Science",
    title: "Çapraz Geçerleme & APA 7 Raporlama",
    desc: "%50/%50 Split-Half doğrulama, tam skaler ölçme değişmezliği analizi, APA 7 uyumlu tablolar ve tekrarlanabilir .R betiği üretimi.",
  },
];

const benchmarkMetrics = [
  {
    tag: "Veri Seti & Protokol",
    value: "BFI (N = 2800 · Split-Half)",
    detail:
      "%50/%50 Split-Half, çoklu çekirdek WLSMV (varsayılan 8 çekirdek), 25 maddeden 15 maddeye kısaltma; 5/5 çapa madde %100 korundu.",
  },
  {
    tag: "Doğrulama (Validation) Uyumu",
    value: "CFI = 0.965 · TLI = 0.953",
    detail: "RMSEA = 0.066 · SRMR = 0.057 ile bağımsız doğrulama yarısında güçlü model uyumu.",
  },
  {
    tag: "Uzun Form Korelasyonu",
    value: "r = 0.883 – 0.930",
    detail: "Orijinal formla yüksek kapsam örtüşmesi, tüm boyutlarda ω > α iç tutarlılık ve 5/5 çapa maddede %100 koruma.",
  },
  {
    tag: "Cinsiyet Ölçme Değişmezliği",
    value: "Tam Skaler Değişmezlik",
    detail: "Tam skaler cinsiyet değişmezliği doğrulandı (ΔCFI = 0.001).",
  },
];

const steps = [
  {
    icon: Upload,
    title: "Veri Yükleme & Çapa Kilidi",
    desc: "CSV dosyanızı yükleyin. Veri doğrulanır, faktör yapısı eşleştirilir ve resmi stuart::heuristics() çapa kilidi ile zorunlu maddeler kilitlenir.",
  },
  {
    icon: Cpu,
    title: "Çoklu Çekirdek ACO Optimizasyonu",
    desc: "Gömülü 64-bit R (r-portable) motoru, WLSMV / MLR tahmincileriyle madde alt kümelerini paralel çekirdeklerde (varsayılan 8 çekirdek) tarar ve Split-Half çapraz geçerlemeyle doğrular.",
  },
  {
    icon: ScrollText,
    title: "Nihai Rapor ve Metin Üretimi",
    desc: "APA 7 tabloları, ölçme değişmezliği bulguları, yöntem metni ve tekrarlanabilir R script'i indirmeye hazır hale gelir.",
  },
];

const resources = [
  {
    name: "stuart",
    kind: "R paketi",
    desc: "Subtests Using Algorithmic Rummaging Techniques. Psikometrik ölçeklerin algoritmik olarak kısaltılması için ACO ve ilişkili yöntemler sunar.",
  },
  {
    name: "lavaan",
    kind: "R paketi",
    desc: "Yapısal eşitlik modellemesi ve doğrulayıcı faktör analizi için açık kaynaklı çatı (Rosseel, 2012).",
  },
  {
    name: "Karınca Kolonisi Optimizasyonu",
    kind: "Yöntem",
    desc: "Dorigo ve Stützle (2004) kökenli sürü zekâsı yaklaşımı; ölçek kısaltmaya Leite, Huang ve Marcoulides (2008) uyarlamıştır.",
  },
  {
    name: "APA 7 ve Açık Bilim",
    kind: "Standart",
    desc: "Raporlama APA 7. baskı yönergelerine, analiz akışı ise şeffaflık ve yeniden üretilebilirlik ilkelerine göre kurgulanmıştır.",
  },
];

/* ───────────── Sayfa ───────────── */
export default function Page() {
  const tl = useRef(null);
  const year = new Date().getFullYear();
  const { scrollYProgress } = useScroll({
    target: tl,
    offset: ["start 75%", "end 60%"],
  });
  const grad =
    "bg-gradient-to-r from-indigo-300 via-sky-200 to-emerald-300 bg-clip-text text-transparent";

  return (
    <main className="min-h-screen bg-slate-950 text-slate-200 antialiased selection:bg-emerald-400/30">
      {/* ── Nav ── */}
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/50 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
          <span className="inline-flex items-center gap-2.5 font-semibold tracking-tight text-white">
            <Image
              src="/logo.png"
              alt="PsychoOptima Logo"
              width={36}
              height={36}
              loading="eager"
              className="h-9 w-9 shrink-0 object-contain drop-shadow-[0_0_8px_rgba(52,211,153,0.2)]"
            />
            <span>
              Psycho<span className="text-emerald-400">Optima</span> Studio
            </span>
            <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
              v3.1.1
            </span>
          </span>
          <div className="hidden gap-7 text-sm text-slate-400 md:flex">
            <a href="#ozellikler" className="hover:text-white transition-colors">Özellikler</a>
            <a href="#dogrulama" className="hover:text-white transition-colors">Benchmark</a>
            <a href="#nasil" className="hover:text-white transition-colors">Nasıl Çalışır</a>
            <a href="#kaynaklar" className="hover:text-white transition-colors">Kaynaklar</a>
            <Link href="/app" className="text-emerald-300 hover:text-white transition-colors">
              İndir (v3.1.1)
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#1e1b4b_0%,_#020617_70%)]" />
        <div className="absolute inset-0">
          <HeroScene />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-950" />
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-mono text-xs text-emerald-300 backdrop-blur-xl"
          >
            PsychoOptima Studio v3.1.1
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-5xl font-bold tracking-tight text-white md:text-7xl"
          >
            PsychoOptima Studio:
            <br />
            <span className={grad}>Psikometrinin Geleceği</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.8 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-slate-400 md:text-xl"
          >
            Sıfır kurulumlu gömülü Portable R motoru ve çoklu çekirdekli Karınca
            Kolonisi Optimizasyonu ile açık bilim standartlarında ölçek kısaltma.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <a
              href={DOWNLOAD_URL}
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-emerald-500 px-7 py-3.5 font-medium text-white shadow-lg shadow-indigo-500/25 transition hover:scale-105"
            >
              <Download className="h-4 w-4 transition group-hover:translate-y-0.5" />
              Windows İçin İndir (.exe) · v3.1.1
            </a>
            <Link
              href="/app"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 font-medium text-white backdrop-blur-xl transition hover:bg-white/10"
            >
              İndirme Merkezi
            </Link>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 font-medium text-slate-200 backdrop-blur-xl transition hover:bg-white/10"
            >
              <GitFork className="h-4 w-4" /> GitHub
            </a>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.8 }}
            className="mt-4 font-mono text-xs text-slate-400"
          >
            v3.1.1 • Windows 64-bit Kurulum (.exe) • Gömülü Portable R Dahil (Harici R Gerektirmez)
          </motion.p>
        </div>
      </section>

      {/* ── Özellikler ── */}
      <section id="ozellikler" className="mx-auto max-w-6xl px-6 py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <h2 className={`text-3xl font-bold md:text-5xl ${grad}`}>
            v3.1.1 Çekirdek Mimari
          </h2>
          <p className="mt-4 text-slate-400">
            Bilimsel titizlik, sıfır kurulumlu yüksek performanslı masaüstü motoruyla buluşuyor.
          </p>
        </motion.div>
        <div className="grid gap-6 sm:grid-cols-2">
          {features.map((f, i) => (
            <TiltCard key={f.title} delay={i * 0.1} {...f} />
          ))}
        </div>
      </section>

      {/* ── Doğrulanmış Ampirik Benchmark ── */}
      <section id="dogrulama" className="mx-auto max-w-6xl px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl md:p-10"
        >
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-3 py-1 font-mono text-xs text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" /> v3.1.1 Doğrulanmış Ampirik Benchmark
              </span>
              <h2 className={`mt-3 text-2xl font-bold md:text-4xl ${grad}`}>
                BFI (N = 2800) Doğrulama Özeti
              </h2>
            </div>
            <p className="font-mono text-xs text-indigo-300">
              Split-Half • 25 → 15 Madde • 5/5 Çapa Madde (%100 Korundu) • WLSMV + 8 Çekirdek
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {benchmarkMetrics.map((m, i) => (
              <motion.div
                key={m.tag}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-2xl border border-white/10 bg-slate-950/60 p-6"
              >
                <p className="font-mono text-xs uppercase tracking-wider text-indigo-300">
                  {m.tag}
                </p>
                <p className="mt-2 font-mono text-xl font-bold text-emerald-300 md:text-2xl">
                  {m.value}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {m.detail}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-400/5 px-5 py-3.5 font-mono text-xs text-slate-300">
            <span>BFI (N = 2800, Split-Half): CFI = 0.965 · TLI = 0.953 · RMSEA = 0.066 · SRMR = 0.057</span>
            <span className="text-emerald-300">Tam Skaler Cinsiyet Değişmezliği (ΔCFI = 0.001) · 5/5 Çapa %100 Korundu</span>
          </div>
        </motion.div>
      </section>

      {/* ── Nasıl Çalışır ── */}
      <section id="nasil" className="mx-auto max-w-3xl px-6 py-28">
        <h2 className={`mb-16 text-center text-3xl font-bold md:text-5xl ${grad}`}>
          Sistem Nasıl Çalışır?
        </h2>
        <div ref={tl} className="relative pl-12">
          <div className="absolute left-[19px] top-0 h-full w-px bg-white/10" />
          <motion.div
            style={{ scaleY: scrollYProgress, transformOrigin: "top" }}
            className="absolute left-[19px] top-0 h-full w-px bg-gradient-to-b from-indigo-400 to-emerald-400"
          />
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.6 }}
              className="relative mb-14 last:mb-0"
            >
              <div className="absolute -left-12 flex h-10 w-10 items-center justify-center rounded-full border border-emerald-400/40 bg-slate-950 ring-4 ring-slate-950">
                <s.icon className="h-4 w-4 text-emerald-300" />
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                <p className="mb-1 font-mono text-xs text-indigo-300">
                  ADIM {i + 1}
                </p>
                <h3 className="mb-2 text-xl font-semibold text-white">
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-400">
                  {s.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Kaynaklar ── */}
      <section id="kaynaklar" className="mx-auto max-w-6xl px-6 py-28">
        <h2 className={`mb-4 text-center text-3xl font-bold md:text-5xl ${grad}`}>
          Akademik Temeller
        </h2>
        <p className="mx-auto mb-14 max-w-2xl text-center text-slate-400">
          PsychoOptima, kendini kanıtlamış açık kaynaklı R ekosisteminin
          üzerinde yükselir.
        </p>
        <div className="grid gap-5 md:grid-cols-2">
          {resources.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-6 backdrop-blur-xl"
            >
              <span className="rounded-full bg-emerald-400/10 px-3 py-1 font-mono text-xs text-emerald-300">
                {r.kind}
              </span>
              <h3 className="mb-2 mt-4 text-lg font-semibold text-white">
                {r.name}
              </h3>
              <p className="text-sm leading-relaxed text-slate-400">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 text-sm text-slate-500 md:flex-row">
          <div className="flex items-center gap-2.5">
            <Image
              src="/logo.png"
              alt="PsychoOptima Logo"
              width={32}
              height={32}
              className="h-8 w-8 shrink-0 object-contain drop-shadow-[0_0_6px_rgba(52,211,153,0.18)]"
            />
            <p>© {year} PsychoOptima Studio v3.1.1. Tüm hakları saklıdır.</p>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <GitFork className="h-4 w-4" /> GitHub
            </a>
            <a
              href="mailto:iletisim@ornek.com"
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="h-4 w-4" /> İletişim
            </a>
            <a
              href="#"
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Scale className="h-4 w-4" /> Araştırmacı Kullanım Koşulları
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
