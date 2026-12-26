import {
  BookOpen, ChartColumn, Cog, DraftingCompass, Droplets, Dumbbell, FlaskConical, Landmark, Languages, Laptop, Luggage,
  Megaphone, Palette, Scale, Shapes, Shield, Ship, Sigma, Sprout, Stethoscope, Users, type LucideIcon,
} from 'lucide-react';

const icones: Record<string, LucideIcon> = {
  'book-open': BookOpen, 'chart-column': ChartColumn, cog: Cog, 'drafting-compass': DraftingCompass,
  droplets: Droplets, dumbbell: Dumbbell, 'flask-conical': FlaskConical, landmark: Landmark, languages: Languages,
  laptop: Laptop, luggage: Luggage, megaphone: Megaphone, palette: Palette, scale: Scale, shield: Shield, ship: Ship,
  sigma: Sigma, sprout: Sprout, stethoscope: Stethoscope, users: Users,
};

export function IconeDomaine({ nom, className }: { nom: string; className?: string }) {
  const Icone = icones[nom] ?? Shapes;
  return <Icone aria-hidden className={className} />;
}
