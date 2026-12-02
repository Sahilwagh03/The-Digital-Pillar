export interface ClientLogoMatch {
  src: string;
  alt: string;
  invertOnDark: boolean;
}

interface LogoRule {
  tokens: string[];
  src: string;
  alt: string;
  invertOnDark?: boolean;
}

const CLIENT_LOGO_RULES: LogoRule[] = [
  {
    tokens: ["afc academy", "afc"],
    src: "/images/partners/AFC-Academy.png",
    alt: "AFC Academy logo",
  },
  {
    tokens: ["aishwaryam"],
    src: "/images/partners/Aishwaryam.png",
    alt: "Aishwaryam logo",
  },
  {
    tokens: ["bookavibe", "book a vibe"],
    src: "/images/partners/Bookavibe.png",
    alt: "Bookavibe logo",
  },
  {
    tokens: ["chulbul", "rmh foods", "rmh dining", "rmh"],
    src: "/images/partners/Chulbul.png",
    alt: "Chulbul logo",
  },
  {
    tokens: ["crown 8", "crown8"],
    src: "/images/partners/Crown-8.png",
    alt: "Crown 8 logo",
  },
  {
    tokens: ["iskcon"],
    src: "/images/partners/Iskcon.png",
    alt: "ISKCON logo",
  },
  {
    tokens: ["jmh"],
    src: "/images/partners/JMH.png",
    alt: "JMH logo",
  },
  {
    tokens: ["kalptaru", "kalpataru"],
    src: "/images/partners/Kalptaru.png",
    alt: "Kalptaru logo",
  },
  {
    tokens: ["rohan karan", "rohan karan infra"],
    src: "/images/partners/Rohan-Karan-Infra.png",
    alt: "Rohan Karan Infra logo",
  },
  {
    tokens: ["karan group"],
    src: "/images/partners/Karan-Group.png",
    alt: "Karan Group logo",
  },
  {
    tokens: ["karandikar", "karandikar sankul"],
    src: "/images/partners/Karandikar-Sankul.png",
    alt: "Karandikar Sankul logo",
  },
  {
    tokens: ["md group"],
    src: "/images/partners/MD-group.png",
    alt: "MD Group logo",
  },
  {
    tokens: ["marbella"],
    src: "/images/partners/Marbella.png",
    alt: "Marbella logo",
  },
  {
    tokens: ["nakshtra", "nakshatra"],
    src: "/images/partners/nakshtra.png",
    alt: "Nakshtra logo",
  },
  {
    tokens: ["panchgandharva"],
    src: "/images/partners/Panchgandharva.png",
    alt: "Panchgandharva logo",
  },
  {
    tokens: ["table stories"],
    src: "/images/partners/Table-Stories.png",
    alt: "Table Stories logo",
  },
  {
    tokens: ["tyk tyk", "tyktyk"],
    src: "/images/partners/Tyk-Tyk.png",
    alt: "Tyk-Tyk logo",
  },
  {
    tokens: ["meta"],
    src: "/images/meta-logo.svg",
    alt: "Meta logo",
    invertOnDark: false,
  },
  {
    tokens: ["hubspot"],
    src: "/images/ai-logos/hubspot.svg",
    alt: "HubSpot logo",
    invertOnDark: false,
  },
  {
    tokens: ["whatsapp"],
    src: "/images/ai-logos/whatsapp.svg",
    alt: "WhatsApp logo",
    invertOnDark: false,
  },
  {
    tokens: ["airtable"],
    src: "/images/ai-logos/airtable.svg",
    alt: "Airtable logo",
    invertOnDark: false,
  },
  {
    tokens: ["openai"],
    src: "/images/ai-logos/openai.svg",
    alt: "OpenAI logo",
    invertOnDark: false,
  },
  {
    tokens: ["claude"],
    src: "/images/ai-logos/claude.svg",
    alt: "Claude logo",
    invertOnDark: false,
  },
  {
    tokens: ["zapier"],
    src: "/images/ai-logos/zapier.svg",
    alt: "Zapier logo",
    invertOnDark: false,
  },
  {
    tokens: ["n8n"],
    src: "/images/ai-logos/n8n.svg",
    alt: "n8n logo",
    invertOnDark: false,
  },
  {
    tokens: ["make"],
    src: "/images/ai-logos/make.svg",
    alt: "Make logo",
    invertOnDark: false,
  },
];

function normalizeName(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/**
 * Resolves a client or partner brand name to a verified local logo asset when one exists.
 */
export function getClientLogo(name?: string | null): ClientLogoMatch | null {
  if (!name) return null;
  const normalized = normalizeName(name);
  if (!normalized) return null;

  for (const rule of CLIENT_LOGO_RULES) {
    for (const token of rule.tokens) {
      if (
        normalized === token ||
        normalized.startsWith(`${token} `) ||
        normalized.endsWith(` ${token}`) ||
        normalized.includes(` ${token} `)
      ) {
        return {
          src: rule.src,
          alt: rule.alt,
          invertOnDark: rule.invertOnDark ?? true,
        };
      }
    }
  }

  return null;
}

/**
 * Generates a compact 1-2 character monogram fallback for structured cards without a partner logo file.
 */
export function getClientInitials(name: string): string {
  const words = name
    .replace(/['’]/g, "")
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean);

  if (words.length === 0) return "DP";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}
