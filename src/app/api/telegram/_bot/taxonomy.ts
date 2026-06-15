// ============================================================================
// TAXONOMY — the SINGLE SOURCE OF TRUTH for B2B AdTech metadata tags.
//
// These `as const` arrays are the only place tag values are defined. From them
// we derive (1) the Zod runtime validators, (2) the Vertex controlled-generation
// `responseSchema` enums and (3) the TypeScript types. One array → three
// consumers → zero drift, and Vertex's enum constraint physically prevents the
// model from hallucinating a tag the backend can't map to a partner.
// ============================================================================

// Surfaces being cleaned (used when content_type = "stain").
export const SURFACE_TAGS = [
    'textile_stain',
    'leather_stain',
    'furniture_stain',
    'carpet_stain',
    'floor_stain',
    'wall_stain',
    'stone_stain',
    'tech_surface',
    'metal_stain',
    'glass_stain',
    'unknown_surface',
] as const;

// Product purposes (used when content_type = "product_*", and for compare).
export const PRODUCT_TAGS = [
    'laundry_detergent',
    'stain_remover',
    'dishwashing',
    'surface_cleaner',
    'glass_cleaner',
    'floor_cleaner',
    'kitchen_cleaner',
    'bathroom_cleaner',
    'leather_care',
    'shoe_care',
    'car_care',
    'hand_soap',
    'body_wash',
    'shampoo',
    'conditioner',
    'face_cosmetic',
    'body_cosmetic',
    'unknown_product',
] as const;

// The full category space for the photo analyzer: any surface, any product, or
// "other" for unrecognised images.
export const PHOTO_CATEGORY_TAGS = [...SURFACE_TAGS, ...PRODUCT_TAGS, 'other'] as const;

// Assessed risk level. NONE = not applicable (unreadable / unrecognised).
export const DANGER_LEVELS = ['GREEN', 'YELLOW', 'RED', 'NONE'] as const;

export type SurfaceTag = typeof SURFACE_TAGS[number];
export type ProductTag = typeof PRODUCT_TAGS[number];
export type CategoryTag = typeof PHOTO_CATEGORY_TAGS[number];
export type DangerIndex = typeof DANGER_LEVELS[number];
