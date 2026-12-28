import type { Metadata } from 'next';
import { BlogHub, type BlogHubPostCard } from '@/components/BlogHub';
import { AffiliateDisclosure } from '@/components/AffiliateDisclosure';
import { RiskNotice } from '@/components/RiskNotice';
import { getLocalizedBlogPosts } from '@/lib/content';
import { buildAlternatesForBlogIndex, getOgImage } from '@/lib/seo';
import { pageTitle } from '@/lib/title';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: pageTitle('TradingView Blog 2025 — Guías, tutoriales y comparaciones'),
  description:
    'Centro de contenido de TradingView: guías paso a paso, tutoriales de Pine Script, comparaciones, mejores prácticas y casos de uso.',
  alternates: buildAlternatesForBlogIndex('es'),
  openGraph: {
    type: 'website',
    title: 'TradingView Blog',
    description:
      'Centro de contenido de TradingView: guías paso a paso, tutoriales de Pine Script, comparaciones, mejores prácticas y casos de uso.',
    url: '/es/blog',
    images: [{ url: getOgImage('es') }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TradingView Blog',
    description:
      'Centro de contenido de TradingView: guías paso a paso, tutoriales de Pine Script, comparaciones, mejores prácticas y casos de uso.',
    images: [getOgImage('es')],
  },
};

export default async function EsBlogPage() {
  const posts = await getLocalizedBlogPosts('es');

  type Tag = BlogHubPostCard['tags'][number];

  function inferTags(slug: string): Tag[] {
    const tags = new Set<Tag>(['guide']);
    if (slug === 'blog-tradingview') {
      tags.add('comparison');
      tags.add('invest');
      return [...tags];
    }
    if (slug.includes('vs-') || slug.includes('alternatives')) tags.add('comparison');
    if (slug.includes('pine')) tags.add('pine');
    if (slug.includes('pricing') || slug.includes('brokers')) tags.add('invest');
    return [...tags];
  }

  const cards: BlogHubPostCard[] = posts.map((p) => ({
    href: `/es/blog/${p.slug}`,
    title: p.title,
    description: p.description,
    dateLabel: p.date ? new Date(p.date).toLocaleDateString('es-ES', { year: 'numeric', month: 'short', day: 'numeric' }) : undefined,
    readingTimeLabel: p.slug === 'blog-tradingview' ? '~12 min' : undefined,
    tags: inferTags(p.slug),
    image: p.slug === 'blog-tradingview' ? { src: '/images/hero-banner.webp', alt: 'Captura de TradingView para la guía completa' } : undefined,
    ctaLabel: 'Leer artículo',
  }));

  return (
    <div className="stack">
      <BlogHub
        emptyText="Ningún artículo coincide con tu búsqueda."
        filters={[
          { key: 'all', label: 'Todos' },
          { key: 'guide', label: 'Guías' },
          { key: 'comparison', label: 'Comparaciones' },
          { key: 'pine', label: 'Pine Script' },
          { key: 'invest', label: 'Invertir' },
        ]}
        filtersLabel="Filtros de categoría"
        heading="El Blog de TradingView"
        posts={cards}
        searchLabel="Buscar un artículo"
        searchPlaceholder="Buscar un artículo…"
        subtitle="Guías paso a paso, comparaciones, Pine Script, casos de uso — todo lo que necesitas para dominar TradingView."
      />

      <section className="card" aria-label="Suscripción a la newsletter">
        <h2>Recibe nuestras últimas guías</h2>
        <p className="muted">Un correo por semana con setups educativos, checklists y novedades de TradingView.</p>
        <ul className="list">
          <li>Contenido accionable</li>
          <li>Sin spam, baja en 1 clic</li>
        </ul>
        <form method="POST" data-netlify="true" name="newsletter" netlify-honeypot="bot-field">
          <input type="hidden" name="form-name" value="newsletter" />
          <p className="sr-only">
            <label>
              No completar: <input name="bot-field" />
            </label>
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <input
              name="email"
              type="email"
              required
              placeholder="Tu email"
              style={{
                flex: '1 1 240px',
                padding: '10px 12px',
                border: '1px solid var(--border)',
                borderRadius: 12,
                font: 'inherit',
              }}
            />
            <button className="cta-btn" type="submit">
              Suscribirse
            </button>
          </div>
        </form>
      </section>

      <section className="card" aria-label="Llamada a la acción">
        <AffiliateDisclosure locale="es" />
        <RiskNotice locale="es" />
        <h2>¿Listo para probar TradingView?</h2>
        <p className="muted">
          Gráficos avanzados, indicadores, alertas del servidor e integraciones con brokers. Nuevos usuarios: código promo personal de 15 $
          enviado por email tras la primera compra (válido 12 meses, no aplicable a precios en oferta).
        </p>
        <a
          className="cta-btn big"
          href="https://fr.tradingview.com/?aff_id=152551"
          rel="noopener nofollow sponsored noreferrer"
          target="_blank"
        >
          Prueba gratis de 30 días
        </a>
      </section>
    </div>
  );
}
