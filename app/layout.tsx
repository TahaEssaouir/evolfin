import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'EVOLFIN — Maîtrisez le risque de change',
  description: 'Conseil indépendant en gestion du risque de change, trade finance et accompagnement des entreprises marocaines à l’international.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
