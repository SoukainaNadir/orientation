import {
  BookOpen, ChartColumn, Cog, DraftingCompass, Dumbbell, Laptop, Luggage, Megaphone,
  Palette, Scale, Shapes, Shield, Sprout, Stethoscope, type LucideIcon,
} from 'lucide-react';

const icones: Record<string, LucideIcon> = {
  'book-open': BookOpen, 'chart-column': ChartColumn, cog: Cog, 'drafting-compass': DraftingCompass,
  dumbbell: Dumbbell, laptop: Laptop, luggage: Luggage, megaphone: Megaphone, palette: Palette,
  scale: Scale, shield: Shield, sprout: Sprout, stethoscope: Stethoscope,
};

export function IconeDomaine({ nom, className }: { nom: string; className?: string }) {
  const Icone = icones[nom] ?? Shapes;
  return <Icone aria-hidden className={className} />;
}
