// ============================================================
//  lib/contact-link-types.ts — Dynamic icon lookup & utilities
//  for contact and social link types.
//
//  Option lists in the admin UI are managed dynamically via the
//  Configuration CRUD tab (keys: contact_link_types, social_link_types).
//  Icons are rendered dynamically via <SocialIcon />, which:
//   1. Maps utilities (email, phone, etc.) to Lucide icons.
//   2. Dynamically resolves any brand platform via Simple Icons CDN
//      (just like SkillIcon does for skills).
//   3. Falls back to ExternalLink for unknown types.
// ============================================================

import { createElement, type ComponentType, type SVGProps } from 'react';
import { SocialIcon } from '@/components/ui/social-icon';

export { SocialIcon, socialSlug } from '@/components/ui/social-icon';

export type ContactLinkIcon = ComponentType<
  SVGProps<SVGSVGElement> & {
    size?: number | string;
    color?: string;
    strokeWidth?: number | string;
    'aria-hidden'?: boolean | 'true' | 'false';
  }
>;

export interface ContactLinkType {
  value: string;
  label: string;
  icon: ContactLinkIcon;
}

/**
 * Safely retrieves an icon component for any link type.
 * Works dynamically for any custom brand type added via Admin CRUD.
 */
export function getContactLinkIcon(type?: string | null): ContactLinkIcon {
  const resolvedType = type ?? '';
  return function DynamicLinkIcon(props: {
    size?: number | string;
    className?: string;
    'aria-hidden'?: boolean | 'true' | 'false';
  }) {
    return createElement(SocialIcon, { type: resolvedType, ...props });
  };
}

/**
 * Derived: dynamic icon lookup by type value.
 * Uses a Proxy so ANY property access (including newly added admin types)
 * returns a valid dynamic icon component!
 */
export const CONTACT_LINK_ICON_MAP: Record<string, ContactLinkIcon> = new Proxy(
  {},
  {
    get(_target, prop: string) {
      return getContactLinkIcon(prop);
    },
  },
);
