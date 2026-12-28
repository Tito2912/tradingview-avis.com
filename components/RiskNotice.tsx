type Locale = 'fr' | 'en' | 'es' | 'de';

const COPY: Record<Locale, { label: string; body: string }> = {
  fr: {
    label: 'Risque :',
    body: ' le trading et l’investissement comportent un risque de perte en capital. Ce contenu est informatif et ne constitue pas un conseil en investissement.',
  },
  en: {
    label: 'Risk:',
    body: ' trading and investing involve a risk of losing capital. This content is for information only and is not investment advice.',
  },
  es: {
    label: 'Riesgo:',
    body: ' el trading y la inversión conllevan un riesgo de pérdida de capital. Este contenido es informativo y no constituye asesoramiento de inversión.',
  },
  de: {
    label: 'Risiko:',
    body: ' Trading und Geldanlage sind mit dem Risiko eines Kapitalverlusts verbunden. Diese Inhalte dienen nur der Information und sind keine Anlageberatung.',
  },
};

export function RiskNotice({ locale }: { locale: Locale }) {
  const copy = COPY[locale];
  return (
    <p className="dim mt-16" data-risk-notice>
      <strong>{copy.label}</strong>
      {copy.body}
    </p>
  );
}
