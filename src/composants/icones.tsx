import {
  BookOpen, ChartColumn, Cog, DraftingCompass, Droplets, Dumbbell, FlaskConical, Laptop, Luggage,
  Megaphone, Palette, Shapes, Shield, Ship, Sigma, Sprout, Stethoscope, type LucideIcon,
} from 'lucide-react';

const icones: Record<string, LucideIcon> = {
  'book-open': BookOpen, 'chart-column': ChartColumn, cog: Cog, 'drafting-compass': DraftingCompass,
  droplets: Droplets, dumbbell: Dumbbell, 'flask-conical': FlaskConical,
  laptop: Laptop, luggage: Luggage, megaphone: Megaphone, palette: Palette, shield: Shield, ship: Ship,
  sigma: Sigma, sprout: Sprout, stethoscope: Stethoscope,
};

export function IconeDomaine({ nom, className }: { nom: string; className?: string }) {
  const Icone = icones[nom] ?? Shapes;
  return <Icone aria-hidden className={className} />;
}
