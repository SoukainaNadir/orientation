import { Link } from 'react-router';
import { Titre } from '../composants/base.tsx';

export const Introuvable = () => (
  <>
    <Titre>Cette page n'existe pas</Titre>
    <Link to="/explorer" className="mx-5 inline-flex min-h-12 items-center rounded-full bg-majorelle px-6 font-semibold text-white">Aller à Explorer</Link>
  </>
);
