export interface SiteConfig {
  readonly brand: string;
  readonly domain: string;
  readonly url: string;
  readonly githubUrl: string;
  readonly contactUrl: string;
  readonly kofi: {
    readonly enabled: boolean;
    readonly url: string;
  };
  readonly copyrightYear: number;
}

export const SITE_CONFIG: SiteConfig = {
  brand: "ArkhWorks",
  domain: "arkhworks.com",
  url: "https://arkhworks.com",
  githubUrl: "https://github.com/knowarkh",
  // Jamais d'adresse e-mail brute exposée dans le DOM
  contactUrl: "https://github.com/knowarkh",
  // Désactivé tant que la page Ko-fi n'est pas ouverte
  kofi: {
    enabled: false,
    url: "",
  },
  copyrightYear: 2026,
};

/**
 * Assainit une URL externe pour n'autoriser que les liens https:// valides.
 */
export function sanitizeHttpsUrl(rawUrl?: string): string | undefined {
  if (!rawUrl) return undefined;
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === "https:" ? parsed.toString() : undefined;
  } catch {
    return undefined;
  }
}
