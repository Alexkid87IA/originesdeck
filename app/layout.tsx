import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Origines Media - Investment Platform',
  description: 'Découvrez notre plateforme d\'investissement et notre deck interactif',
  keywords: 'investment, media, deck, origines',
  authors: [{ name: 'Origines Media' }],
  openGraph: {
    title: 'Origines Media - Investment Platform',
    description: 'Découvrez notre plateforme d\'investissement et notre deck interactif',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}