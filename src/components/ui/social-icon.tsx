'use client';

// ============================================================
//  SocialIcon — DYNAMIC brand & contact icon component.
//
//  1. Built-in contact utilities (email, phone, resume, website,
//     and linkedin) render their respective Lucide icons.
//  2. All other link types are fetched directly by their slug
//     from Simple Icons CDN (https://cdn.simpleicons.org/<slug>).
//  3. NO aliases are used.
//  4. If an icon does not exist (404 or missing), it renders
//     ONE default icon: Lucide <ExternalLink />.
// ============================================================

import { useEffect, useState } from 'react';
import { Mail, Phone, Globe, FileText, ExternalLink, Linkedin } from 'lucide-react';
import { socialSlug } from '@/lib/social-slug';

export { socialSlug } from '@/lib/social-slug';

// Module-level cache: slug → cleaned SVG markup (or null when 404 / absent)
const iconCache = new Map<string, string | null>();

function DynamicSimpleIcon({
  slug,
  size,
  className,
}: {
  slug: string;
  size: number | string;
  className?: string;
}) {
  // Always start empty so SSR and initial client hydration produce identical HTML
  // even if the client's module-level iconCache is already warm.
  const [svg, setSvg] = useState<string | null>(null);
  const [notFound, setNotFound] = useState<boolean>(false);

  useEffect(() => {
    if (!slug) {
      setSvg(null);
      setNotFound(true);
      return;
    }

    const cached = iconCache.get(slug);
    if (cached !== undefined) {
      if (cached === null) {
        setNotFound(true);
        setSvg(null);
      } else {
        setNotFound(false);
        setSvg(cached);
      }
      return;
    }

    let active = true;
    fetch(`https://cdn.simpleicons.org/${slug}`)
      .then((res) => (res.ok ? res.text() : null))
      .then((text) => {
        if (!active) return;
        if (text) {
          // Normalize fill to currentColor so it responds to CSS hover colors
          const cleanSvg = text.replace(/fill="[^"]*"/g, 'fill="currentColor"');
          iconCache.set(slug, cleanSvg);
          setSvg(cleanSvg);
          setNotFound(false);
        } else {
          iconCache.set(slug, null);
          setSvg(null);
          setNotFound(true);
        }
      })
      .catch(() => {
        if (!active) return;
        iconCache.set(slug, null);
        setSvg(null);
        setNotFound(true);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  // If no icon exists, render the single default icon (ExternalLink)
  if (notFound) {
    return <ExternalLink size={size} className={className} aria-hidden="true" />;
  }

  // Placeholder while fetching
  if (!svg) {
    return (
      <span
        className={`shrink-0 inline-block opacity-0 ${className ?? ''}`}
        style={{ width: size, height: size }}
        aria-hidden="true"
      />
    );
  }

  return (
    <span
      className={`shrink-0 inline-flex items-center justify-center [&>svg]:block [&>svg]:w-full [&>svg]:h-full [&>svg]:fill-current ${className ?? ''}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

export interface SocialIconProps {
  type?: string | null;
  size?: number | string;
  className?: string;
}

export function SocialIcon({
  type,
  size = 16,
  className,
}: SocialIconProps) {
  const normalized = (type ?? '').trim().toLowerCase();

  // 1. Built-in contact actions & platforms not on Simple Icons CDN
  if (normalized === 'email') {
    return <Mail size={size} className={className} aria-hidden="true" />;
  }
  if (normalized === 'phone') {
    return <Phone size={size} className={className} aria-hidden="true" />;
  }
  if (normalized === 'resume') {
    return <FileText size={size} className={className} aria-hidden="true" />;
  }
  if (normalized === 'website') {
    return <Globe size={size} className={className} aria-hidden="true" />;
  }
  if (normalized === 'linkedin') {
    return <Linkedin size={size} className={className} aria-hidden="true" />;
  }

  // 2. Direct slug from type (no aliases)
  const slug = socialSlug(normalized);
  return <DynamicSimpleIcon slug={slug} size={size} className={className} />;
}
