import type { Metadata } from 'next';

const TITLE_SUFFIX = ' | TradingView Avis';
const TITLE_MAX = 70;

/**
 * Le gabarit du layout ajoute TITLE_SUFFIX à chaque titre. On ne garde ce suffixe que si le <title> final
 * reste dans la limite de 70 caractères ; sinon le titre de la page est utilisé seul.
 */
export function pageTitle(base: string): Metadata['title'] {
  const withSuffix = `${base}${TITLE_SUFFIX}`;
  return { absolute: withSuffix.length <= TITLE_MAX ? withSuffix : base };
}
