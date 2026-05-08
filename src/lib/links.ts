import {
  ArrowUpRight,
  BookOpenText,
  Instagram,
  Mail,
  Play,
  Video,
  type LucideIcon,
} from "lucide-react";

export type LinkItem = {
  title: string;
  description: string;
  url: string;
  icon: LucideIcon;
  accent?: string;
  ariaLabel: string;
  badge?: string;
};

export const floatingStats = [
  { label: "publicacoes", value: "43" },
  { label: "seguidores", value: "27,7 mil" },
  { label: "seguindo", value: "895" },
];

export const links: LinkItem[] = [
  {
    title: "Guia Completo Financiamento Caixa",
    description: "Tudo o que você precisa saber para acelerar a conquista do seu lar.",
    url: "https://ebookdl.netlify.app/",
    icon: BookOpenText,
    accent: "from-amber-200/30 via-amber-500/20 to-transparent",
    ariaLabel: "Abrir guia completo financiamento caixa",
    badge: "Destaque",
  },
  {
    title: "YouTube",
    description: "Assista aos vídeos e aprofunde sua jornada com conteúdo completo.",
    url: "https://www.youtube.com/@lyziane_lyzi",
    icon: Play,
    accent: "from-red-300/20 via-red-500/15 to-transparent",
    ariaLabel: "Abrir canal no YouTube",
  },
  {
    title: "TikTok",
    description: "Conteúdos rápidos, dicas praticas e bastidores do dia a dia.",
    url: "https://www.tiktok.com/@lyzianesantos",
    icon: Video,
    accent: "from-cyan-300/15 via-fuchsia-500/10 to-transparent",
    ariaLabel: "Abrir perfil no TikTok",
  },
  // {
  //   title: "Instagram",
  //   description: "Lifestyle, obra, inspiração e conteúdo visual da rotina real.",
  //   url: "https://www.instagram.com/lyziane_lyzi",
  //   icon: Instagram,
  //   accent: "from-pink-300/20 via-orange-500/15 to-transparent",
  //   ariaLabel: "Abrir perfil no Instagram",
  // },
  {
    title: "Contato",
    description: "Fale comigo de forma rápida para parcerias, dúvidas e oportunidades.",
    url: "mailto:contato.lyziane@gmail.com",
    icon: Mail,
    accent: "from-emerald-300/20 via-emerald-500/15 to-transparent",
    ariaLabel: "Abrir contato no Gmail",
  },
];

export const terminalLines = [
  'const objetivo = "casaPropria";',
  "const disciplina = true;",
  "const fe = infinita;",
  "const lar = emConstrucao;",
];

export const previewPills = [
  {
    icon: ArrowUpRight,
    text: "Marketing",
  },
  {
    icon: ArrowUpRight,
    text: "Caixa",
  },
  {
    icon: ArrowUpRight,
    text: "Lifestyle",
  },
];
