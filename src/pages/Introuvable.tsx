import { Link } from 'react-router';
import { Titre } from '../composants/base.tsx';
import { t } from '../langue/langue.ts';

export const Introuvable = () => (
  <>
    <Titre>{t("Cette page n'existe pas")}</Titre>
    <Link to="/explorer" className="mx-5 inline-flex min-h-12 items-center rounded-full bg-majorelle px-6 font-semibold text-white">{t('Aller à Explorer')}</Link>
  </>
);
