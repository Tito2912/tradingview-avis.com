import Link from 'next/link';
import { TableOfContents } from '@/components/TableOfContents';
import { FAQ } from '@/components/FAQ';
import { CTABox } from '@/components/CTABox';
import { AffiliateDisclosure } from '@/components/AffiliateDisclosure';
import { RiskNotice } from '@/components/RiskNotice';
import type { Post } from '@/lib/types';

type Locale = 'fr' | 'en' | 'es' | 'de';

function localeFromCanonical(canonical?: string): Locale {
  let pathname = canonical ?? '';
  try {
    if (/^https?:\/\//.test(pathname)) pathname = new URL(pathname).pathname;
  } catch {
    // ignore
  }
  if (/^\/en(\/|$)/.test(pathname)) return 'en';
  if (/^\/es(\/|$)/.test(pathname)) return 'es';
  if (/^\/de(\/|$)/.test(pathname)) return 'de';
  return 'fr';
}

const LABELS: Record<
  Locale,
  { jump: string; quick: string; next: string; toc: string; noToc: string; updated: string; dateLocale: string; tradingview: string }
> = {
  fr: { jump: 'Aller à', quick: 'Réponse rapide', next: 'À lire ensuite', toc: 'Sur cette page', noToc: '(Sommaire indisponible)', updated: 'MAJ', dateLocale: 'fr-FR', tradingview: 'Ouvrir TradingView (bannière sponsorisée)' },
  en: { jump: 'Jump to', quick: 'Quick answer', next: 'Read next', toc: 'On this page', noToc: '(No table of contents)', updated: 'Updated', dateLocale: 'en-GB', tradingview: 'Open TradingView (sponsored banner)' },
  es: { jump: 'Ir a', quick: 'Respuesta rápida', next: 'Para seguir leyendo', toc: 'En esta página', noToc: '(Índice no disponible)', updated: 'Actualizado', dateLocale: 'es-ES', tradingview: 'Abrir TradingView (banner patrocinado)' },
  de: { jump: 'Springe zu', quick: 'Kurzantwort', next: 'Weiterlesen', toc: 'Auf dieser Seite', noToc: '(Kein Inhaltsverzeichnis)', updated: 'Aktualisiert', dateLocale: 'de-DE', tradingview: 'TradingView öffnen (gesponsertes Banner)' },
};

const ETORO_BANNERS: Record<
  Locale,
  { href: string; src: string; width: number; height: number; ariaLabel: string; alt: string }
> = {
  fr: {
    href: 'https://med.etoro.com/B21618_A126072_TClick.aspx',
    src: 'https://med.etoro.com/B21618_A126072_TGet.aspx',
    width: 970,
    height: 250,
    ariaLabel: 'Ouvrir eToro (bannière sponsorisée)',
    alt: 'eToro',
  },
  en: {
    href: 'https://med.etoro.com/B21391_A126072_TClick.aspx',
    src: 'https://med.etoro.com/B21391_A126072_TGet.aspx',
    width: 728,
    height: 90,
    ariaLabel: 'Open eToro (sponsored banner)',
    alt: 'eToro',
  },
  es: {
    href: 'https://med.etoro.com/B21706_A126072_TClick.aspx',
    src: 'https://med.etoro.com/B21706_A126072_TGet.aspx',
    width: 970,
    height: 250,
    ariaLabel: 'Abrir eToro (banner patrocinado)',
    alt: 'eToro',
  },
  de: {
    href: 'https://med.etoro.com/B21035_A126072_TClick.aspx',
    src: 'https://med.etoro.com/B21035_A126072_TGet.aspx',
    width: 970,
    height: 250,
    ariaLabel: 'eToro öffnen (gesponsertes Banner)',
    alt: 'eToro',
  },
};

export function ArticleLayout({ post }: { post: Post }) {
  const locale = localeFromCanonical(post.canonical);
  const t = LABELS[locale];
  const showEtoroBanner = post.slug.toLowerCase().includes('etoro');
  const showTradingViewBanner = post.slug.toLowerCase().includes('tradingview');
  const showAffiliateDisclosure = Boolean(post.hasAffiliateLinks) && post.slug !== 'bitpanda';

  return (
    <article className="article stack">
      <header>
        <div className="badges">
          <span className="badge">{post.type.toUpperCase()}</span>
          {post.primaryKeyword ? <span className="badge">KW: {post.primaryKeyword}</span> : null}
          {post.updatedAt ? <span className="badge">{t.updated}: {new Date(post.updatedAt).toLocaleDateString(t.dateLocale)}</span> : null}
        </div>
        <h1>{post.title}</h1>
        <p className="lede">{post.description}</p>

        {post.jumpLinks?.length ? (
          <div className="card">
            <strong>{t.jump}</strong>
            <ul className="list">
              {post.jumpLinks.map((j) => (
                <li key={j.href}>
                  <a href={j.href}>{j.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </header>

      <div className="article-grid">
        <div className="stack">
          {post.quickAnswer?.length ? (
            <section aria-label={t.quick} className="card">
              <strong>{t.quick}</strong>
              <ul className="list">
                {post.quickAnswer.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </section>
          ) : null}

          {showAffiliateDisclosure ? <AffiliateDisclosure locale={locale} /> : null}
          {showAffiliateDisclosure || showTradingViewBanner ? <RiskNotice locale={locale} /> : null}

          {showEtoroBanner ? (
            <section aria-label="eToro banner" className="card">
              <a
                aria-label={ETORO_BANNERS[locale].ariaLabel}
                href={ETORO_BANNERS[locale].href}
                rel="sponsored nofollow noopener noreferrer"
                target="_blank"
              >
                <img
                  src={ETORO_BANNERS[locale].src}
                  alt={ETORO_BANNERS[locale].alt}
                  width={ETORO_BANNERS[locale].width}
                  height={ETORO_BANNERS[locale].height}
                  loading="lazy"
                  decoding="async"
                  style={{ display: 'block', maxWidth: '100%', height: 'auto', border: 0 }}
                />
              </a>
            </section>
          ) : null}

          {showTradingViewBanner ? (
            <section aria-label="TradingView banner" className="card">
              <a
                aria-label={t.tradingview}
                href="https://www.awin1.com/cread.php?s=4612099&v=117793&q=590384&r=2738708"
                rel="sponsored nofollow noopener noreferrer"
                target="_blank"
              >
                <img
                  src="https://www.awin1.com/cshow.php?s=4612099&v=117793&q=590384&r=2738708"
                  alt="TradingView"
                  width="936"
                  height="120"
                  loading="lazy"
                  decoding="async"
                  style={{ display: 'block', maxWidth: '100%', height: 'auto', border: 0 }}
                />
              </a>
            </section>
          ) : null}

          <div className="stack">{post.content}</div>

          {post.cta ? (
            <CTABox
              body={post.cta.body}
              buttonHref={post.cta.buttonHref}
              buttonLabel={post.cta.buttonLabel}
              title={post.cta.title}
            />
          ) : null}

          <hr className="hr" />

          {post.faq?.length ? <FAQ items={post.faq} /> : null}

          {post.internalLinks?.length ? (
            <section className="card">
              <h2 id="next-steps">{t.next}</h2>
              <ul className="list">
                {post.internalLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.anchor}</Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        <aside aria-label={t.toc} className="article-toc">
          <div className="card">
            <strong>{t.toc}</strong>
            <TableOfContents emptyLabel={t.noToc} headings={post.headings} />
          </div>
        </aside>
      </div>
    </article>
  );
}
