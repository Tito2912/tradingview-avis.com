type Locale = 'fr' | 'en' | 'es' | 'de';

const COPY: Record<Locale, { label: string; body: string }> = {
  fr: {
    label: 'Disclosure :',
    body: ' certains liens de cette page sont sponsorisés (affiliation). Nous pouvons percevoir une commission si vous utilisez ces liens, sans surcoût pour vous.',
  },
  en: {
    label: 'Disclosure:',
    body: ' some links on this page are sponsored (affiliate). We may earn a commission if you use these links, at no extra cost to you.',
  },
  es: {
    label: 'Divulgación:',
    body: ' algunos enlaces de esta página son patrocinados (afiliación). Podemos recibir una comisión si utiliza estos enlaces, sin coste adicional para usted.',
  },
  de: {
    label: 'Hinweis:',
    body: ' Einige Links auf dieser Seite sind gesponsert (Affiliate). Wir können eine Provision erhalten, wenn Sie diese Links nutzen – ohne Mehrkosten für Sie.',
  },
};

export function AffiliateDisclosure({ locale }: { locale: Locale }) {
  const copy = COPY[locale];
  return (
    <p className="dim mt-16" data-affiliate-disclosure>
      <strong>{copy.label}</strong>
      {copy.body}
    </p>
  );
}
