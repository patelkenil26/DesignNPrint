import { ogImageContentType, ogImageSize, renderOgCard } from '@/lib/ogImage';

export const alt = 'Design N Prints — design, printing and packaging services in Ahmedabad';
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default async function OpenGraphImage() {
  return renderOgCard({
    eyebrow: 'Design and printing, all in one place',
    title: 'Printing Services in Ahmedabad',
    subtitle: 'Boxes, visiting cards, brochures, stickers, pouches and packaging — since 2008.',
    accent: 'red',
  });
}
