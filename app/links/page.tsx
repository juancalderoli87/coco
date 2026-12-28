import type { Metadata } from 'next';
import Image from 'next/image';
import { buttonClass } from '@/components/Button';
import { WhatsAppIcon } from '@/components/icons';
import { Logo } from '@/components/Logo';
import { site, whatsappMessages } from '@/data/site';
import { whatsappLink } from '@/lib/format';

// Página para el link de la bio de Instagram: cococoncretecompany.com/links

export const metadata: Metadata = {
  title: 'Links',
  description: 'Escribinos por WhatsApp, descargá el catálogo 2027 o mirá la tienda de bachas COCO.',
};

const catalog2027 = '/catalogo-coco-2027.pdf';

const links = [
  { label: 'Ver catálogo 2027', href: catalog2027, note: 'PDF, 3,7 MB', external: true },
  { label: 'Ver la tienda', href: '/shop' },
  { label: 'Programa para profesionales', href: '/profesionales' },
  { label: 'Instagram', href: site.instagram.url, note: site.instagram.handle, external: true },
];

export default function LinksPage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-col items-center px-5 pt-10 pb-20 text-center">
      <div className="relative aspect-square w-full overflow-hidden">
        <Image
          src="/images/ambientes/bano-arcilla-marmol.webp"
          alt="Bacha COCO color arcilla sobre mesada de mármol"
          fill
          priority
          sizes="(min-width: 448px) 448px, 100vw"
          className="object-cover"
        />
      </div>

      <Logo variant="isologo" tone="gris" className="mt-8 h-10 w-auto" priority />
      <p className="mt-4 text-sm leading-relaxed text-concreto">
        Bachas de concreto de alta performance (UHPC).
        <br />
        {site.madeIn}.
      </p>

      <a
        href={whatsappLink(whatsappMessages.general)}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClass('primary', 'mt-8 w-full bg-whatsapp text-tinta hover:bg-whatsapp/85')}
      >
        <WhatsAppIcon />
        Escribinos por WhatsApp
      </a>
      <p className="mt-2 text-xs text-concreto">{site.whatsapp.display}</p>

      <ul className="mt-6 flex w-full flex-col gap-3">
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className={buttonClass('secondary', 'w-full')}
            >
              {l.label}
            </a>
            {l.note && <p className="mt-1 text-xs text-concreto">{l.note}</p>}
          </li>
        ))}
      </ul>

      <p className="mt-10 text-xs leading-relaxed text-concreto">
        {site.showroom.address}, {site.showroom.city}
        <br />
        {site.showroom.note}
      </p>
    </main>
  );
}
