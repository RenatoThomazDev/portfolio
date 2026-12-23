import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Miniaturas servidas em AVIF (ou WebP), no tamanho de cada tela.
  // qualities: só 75 (miniaturas e foto do Sobre); o Next 15 avisa quando "quality" não está na lista.
  images: { formats: ["image/avif", "image/webp"], deviceSizes: [390, 640, 768, 1024, 1280, 1600, 1920], qualities: [75] },
  // Endereços antigos das demonstrações (quando eram arquivos em /public) continuam funcionando.
  // O projeto do salão deu lugar à agenda online.
  redirects: async () => [
    { source: "/demos/:demo/index.html", destination: "/demos/:demo", permanent: true },
    { source: "/projetos/salao", destination: "/projetos/agenda", permanent: true },
  ],
  // A rota das demos lê site/demos/*.html com readFile: o rastreamento de arquivos não enxerga isso sozinho, então
  // os HTML vão junto explicitamente com a função (Vercel), caso ela precise rodar fora do pré-render do build.
  outputFileTracingIncludes: { "/demos/[demo]": ["./demos/**/*"] },
};

export default nextConfig;
