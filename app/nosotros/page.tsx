import type { Metadata } from 'next';
import Image from 'next/image';
import { ButtonLink } from '@/components/Button';
import { ImageTriptych } from '@/components/ImageTriptych';
import { PageHeader } from '@/components/PageHeader';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'Nosotros',
  description:
    'La historia de COCO: bachas de concreto de diseño creadas en Paraguay por el arquitecto Juan Calderoli.',
};

const story = [
  {
    title: 'Nace en la pandemia',
    text: 'COCO empezó como una búsqueda personal: llevar el concreto a piezas de diseño, hechas a mano en Paraguay.',
  },
  {
    title: 'Dos años de prueba y error',
    text: 'Mezclas, moldes, curados y terminaciones. Cada pieza fallida nos enseñó algo sobre el material.',
  },
  {
    title: 'Formación en Estados Unidos',
    text: 'Con la beca YLAI (Young Leaders of the Americas Initiative), Juan pasó 40 días en Concreteworks, en San Francisco, y se formó con el Concrete Countertop Institute.',
  },
  {
    title: 'Una mezcla propia',
    text: 'De vuelta en Paraguay, desarrollamos nuestro concreto de alta performance, adaptado a insumos locales y probado durante años.',
  },
];

export default function NosotrosPage() {
  return (
    <main>
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <PageHeader eyebrow="Nosotros" title={site.voice} />
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <ImageTriptych
          priority
          images={[
            { src: '/images/ambientes/composicion-pedestal-02.webp', alt: 'Bachas COCO sobre un pedestal' },
            { src: '/images/ambientes/coleccion-grilla-vertical.webp', alt: 'Bachas COCO de distintos colores ordenadas en grilla' },
            { src: '/images/ambientes/coleccion-cuadradas-02.webp', alt: 'Bachas cuadradas COCO en fila' },
          ]}
        />
      </div>

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <p className="mb-3 text-[11px] tracking-[var(--tracking-label)] text-concreto uppercase">Nuestra historia</p>
            <h2 className="text-3xl leading-tight font-light md:text-5xl">Del taller en Paraguay a una categoría nueva</h2>
          </div>
          <ol className="flex flex-col">
            {story.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-arena py-6 last:border-b">
                <span className="text-sm text-concreto tabular-nums">0{i + 1}</span>
                <div>
                  <h3 className="text-lg font-normal">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-concreto">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-beige">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 md:px-8 md:py-28 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div className="relative aspect-square overflow-hidden">
            <Image
              src="/images/nosotros/juan-calderoli.webp"
              alt="Juan Calderoli, fundador de COCO, sosteniendo una bacha color carbón en el taller"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="mb-3 text-[11px] tracking-[var(--tracking-label)] text-concreto uppercase">Fundador</p>
            <h2 className="text-3xl font-light md:text-5xl">Juan Calderoli</h2>
            <p className="mt-2 text-sm tracking-[0.12em] uppercase">Arquitecto</p>
            <div className="mt-6 flex max-w-lg flex-col gap-4 leading-relaxed">
              <p>
                Juan lleva más de 15 años diseñando y construyendo espacios. En cada obra vio lo mismo: el concreto
                estaba en todas partes, pero casi siempre escondido. Era estructura, nunca protagonista.
              </p>
              <p>
                COCO nace de esa pregunta: ¿qué pasa si el material más honesto de la construcción se trabaja con el
                cuidado de una pieza de diseño? La respuesta empezó con años de prueba y error.
              </p>
              <p>
                Esa búsqueda lo llevó a San Francisco. Con la beca YLAI pasó 40 días en Concreteworks, viendo de cerca
                cómo se trabaja el concreto de diseño a otro nivel, y se formó con el Concrete Countertop Institute.
                Volvió con una certeza: eso también se podía hacer en Paraguay. De ahí salió nuestra mezcla propia,
                adaptada a insumos locales.
              </p>
              <p>
                Hoy Juan diseña cada modelo con mirada de arquitecto: la proporción, el espesor de cada borde, la forma
                en que la luz se apoya sobre la superficie. Nada se deja al azar, porque cada bacha va a vivir en un
                espacio real, todos los días, durante años.
              </p>
              <p>
                Y eligió hacerlo acá. Con manos paraguayas e insumos locales, para demostrar que desde Paraguay se puede
                crear diseño que dialoga con el mundo.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-tinta text-hueso">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-32">
          <p className="mb-6 text-[11px] tracking-[var(--tracking-label)] text-hueso/60 uppercase">Visión</p>
          <p className="max-w-4xl text-3xl leading-tight font-light md:text-6xl">
            Crear la categoría de concreto de diseño desde Paraguay hacia el mundo.
          </p>
          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/shop" variant="light">
              Ver colección
            </ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}
