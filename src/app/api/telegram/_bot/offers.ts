// ============================================================================
// OFFERS — B2B AdTech monetization hook. The model stays 100% brand-neutral
// (it never recommends a partner); referral offers are injected HERE, in code,
// based on the structured metadata (category_tag + danger_index) the model
// returns. This keeps the persona clean and the dispatch backend-controlled.
//
// The map is intentionally EMPTY by default: the wiring is fully in place, but
// no offer is injected until partners are configured, so user-facing output is
// unchanged until monetization is switched on.
// ============================================================================

import type { CategoryTag, DangerIndex } from './taxonomy';

export interface PartnerOffer {
    label: string; // short CTA text, e.g. "Безопасный гель для стирки от партнёра"
    url: string;   // referral URL with attribution params
}

// Backend-tunable mapping: category → partner offer. Extend this (or load it
// from KV / a config endpoint later) to turn monetization on per category.
const PARTNER_OFFERS: Partial<Record<CategoryTag, PartnerOffer>> = {
    // Example wiring (kept commented so output stays unchanged for now):
    // leather_care: { label: 'Проф. уход за кожей', url: 'https://partner.example/leather?ref=cleanscan' },
    // laundry_detergent: { label: 'Гипоаллергенный гель', url: 'https://partner.example/laundry?ref=cleanscan' },
};

// Picks a partner offer for a given category. `danger` is accepted so future
// rules can target risky products (e.g. only upsell a safer alternative when
// danger_index is YELLOW/RED). Returns null when no offer applies.
export function selectPartnerOffer(tag: CategoryTag, _danger: DangerIndex): PartnerOffer | null {
    return PARTNER_OFFERS[tag] ?? null;
}

// Renders an offer as a lightweight markdown footer block. markdownToTelegramHtml
// turns the [label](url) link into a clickable Telegram link.
export function renderOfferFooter(offer: PartnerOffer): string {
    return `\n\n—\n🛒 [${offer.label}](${offer.url})`;
}

const DANGER_RANK: Record<DangerIndex, number> = { NONE: 0, GREEN: 1, YELLOW: 2, RED: 3 };

// Returns the higher-risk of two danger indices (used by the compare flow to
// pick a single danger signal for offer selection).
export function worseDanger(a: DangerIndex, b: DangerIndex): DangerIndex {
    return DANGER_RANK[a] >= DANGER_RANK[b] ? a : b;
}
