// app/layout.tsx
// CE FICHIER EST STATIQUE ET GÈRE L'ENVELOPPE GLOBALE ET LES BOUTONS DE LANGUE.
import type { Metadata } from "next";
import "./globals.css";
import { DM_Sans, Mulish, Noto_Sans_Kannada, Instrument_Sans } from 'next/font/google';
import LocalFont from 'next/font/local';





export const metadata: Metadata = {
  title: "Élodie Rougeaux-Léaux - Portfolio",
  description: "Portfolio de l'artiste plasticienne Élodie Rougeaux-Léaux.",
};

export const euphemia = LocalFont({
  src: "../public/fonts/Euphemia-UCAS.ttf.woff",
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-dm-sans',
});

const mulish = Mulish({
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  variable: '--font-mulish',
});

const notoSansKannada = Noto_Sans_Kannada({
  subsets: ['kannada'],
  weight: ['400', '700', '100','300', '200'],
  variable: '--font-noto-sans-kannada',
});

export const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight:['400', '700'],
  variable:'--font-instrument'


})

export default function RootLayout({children}: {children: React.ReactNode}) {

  return (
    <html className={`${dmSans.variable} ${mulish.variable} ${notoSansKannada.variable} ${instrumentSans.variable} ${euphemia.className}`} lang="fr">
      <body
        className={`antialiased flex flex-col `}
      >
        <div className="flex-1 ">
          {children}
        </div>
        <footer>
          <div className=" w-full text-end">
            <p className="text-sm "></p>
          </div>
        </footer>
      </body>
    </html>
  );
}
