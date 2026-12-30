export interface LabExperiment {
  id: string;
  title: string;
  /** Shown on a white tile. */
  logo: string;
  /** A few words, one line. */
  description: string;
  /** Not shown, but found by the search on the projects page. */
  tags: string[];
  href?: string;
}

export const EXPERIMENTS: LabExperiment[] = [
  {
    id: "openchamber-antigravity",
    logo: "/logos/antigravity.svg",
    title: "Antigravity for OpenChamber",
    description: "Connects Google's CLI over ACP and MCP",
    tags: ["AI agents", "ACP", "MCP", "OpenCode", "TypeScript", "Open Source", "Extension", "GitHub"],
    href: "https://github.com/yunuseyvz/openchamber-antigravity",
  },
  {
    id: "ai-landline-assistant",
    logo: "/logos/asterisk.svg",
    title: "AI phone assistant",
    description: "Self-hosted Asterisk and Dograh for Dolphin Market",
    tags: ["Asterisk", "Dograh", "OpenAI Realtime API", "VoIP", "Whisper", "Piper", "Docker"],
  },
  {
    id: "self-hosting",
    logo: "/logos/coolify.svg",
    title: "Self-hosting",
    description: "Three servers, easily managed with Coolify",
    tags: ["Homelab", "Coolify", "Docker", "Traefik", "Umami", "Tailscale", "WireGuard", "Linux", "VPS"],
  },
];

export function getExperiments(): LabExperiment[] {
  return EXPERIMENTS;
}
