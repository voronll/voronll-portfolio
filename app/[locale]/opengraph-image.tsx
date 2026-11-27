import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { locales, type Locale } from "@/i18n/routing";

export const alt = "Eduardo Bachosky — Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type Messages = {
  hero: { name: string; role: string };
  meta: { description: string };
};

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = (locales as readonly string[]).includes(raw)
    ? (raw as Locale)
    : "pt-BR";

  const messages = (await import(`../../messages/${locale}.json`))
    .default as Messages;

  const cwd = process.cwd();
  const [photo, regular, bold] = await Promise.all([
    readFile(join(cwd, "public/images/hero-wbg.png")),
    readFile(join(cwd, "node_modules/geist/dist/fonts/geist-mono/GeistMono-Regular.ttf")),
    readFile(join(cwd, "node_modules/geist/dist/fonts/geist-mono/GeistMono-Bold.ttf")),
  ]);
  const photoSrc = `data:image/png;base64,${photo.toString("base64")}`;

  // "Full Stack Developer · React · Next.js · TypeScript" → título + chips
  const [title, ...stack] = messages.hero.role.split("·").map((s) => s.trim());

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: 64,
          gap: 56,
          fontFamily: "Geist Mono",
          color: "#e8ecf4",
          background:
            "radial-gradient(circle at 15% 20%, #1e2a44 0%, transparent 55%), radial-gradient(circle at 85% 90%, #1b3a3a 0%, transparent 50%), #0c0e14",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 300,
            height: 420,
            borderRadius: 28,
            overflow: "hidden",
            border: "2px solid rgba(255,255,255,0.12)",
            background: "rgba(15,18,25,0.6)",
            flexShrink: 0,
          }}
        >
          <img
            src={photoSrc}
            alt=""
            width={300}
            height={420}
            style={{ objectFit: "cover", filter: "grayscale(100%)" }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05 }}>
            {messages.hero.name}
          </div>
          <div
            style={{
              fontSize: 32,
              color: "#8b95a8",
              marginTop: 16,
              textTransform: "uppercase",
              letterSpacing: 2,
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 36 }}>
            {stack.map((tech) => (
              <div
                key={tech}
                style={{
                  display: "flex",
                  fontSize: 24,
                  padding: "8px 18px",
                  borderRadius: 12,
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
              >
                {tech}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 22, color: "#8b95a8", marginTop: 48 }}>
            voronll-portfolio.vercel.app
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist Mono", data: regular, weight: 400, style: "normal" },
        { name: "Geist Mono", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
