import { useState } from 'react';
import { motion } from 'framer-motion';
import { Expand, LayoutGrid, Rows3 } from 'lucide-react';
import type { PortfolioPhoto } from '../data/portfolio';

interface MasonryGalleryProps {
  photos: PortfolioPhoto[];
  onSelectPhoto: (index: number) => void;
}

type GalleryMode = 'masonry' | 'editorial';

function GalleryFigure({
  photo,
  index,
  onSelect,
  editorialSpan,
}: {
  photo: PortfolioPhoto;
  index: number;
  onSelect: () => void;
  editorialSpan?: string;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.65, delay: Math.min((index % 4) * 0.06, 0.24), ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden border border-white/10 bg-[#141412] ${editorialSpan ?? 'mb-6 break-inside-avoid'}`}
    >
      <button
        type="button"
        onClick={onSelect}
        data-cursor="VIEW"
        aria-label={`Open ${photo.title} in full-screen viewer`}
        className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C69C6D]"
      >
        <div className="relative overflow-hidden bg-[#191816]">
          <img
            src={photo.src}
            alt={photo.title}
            loading={index < 2 ? 'eager' : 'lazy'}
            decoding="async"
            onLoad={() => setLoaded(true)}
            className={`block w-full h-auto transition-all duration-700 ease-out group-hover:scale-[1.025] ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {!loaded && (
            <div className="aspect-[4/5] w-full animate-pulse bg-[#1B1A18]" />
          )}

          {/* Subtle hover overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0C]/80 via-transparent to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />

          <div className="pointer-events-none absolute top-3.5 right-3.5 flex h-8 w-8 items-center justify-center border border-white/25 bg-[#0D0D0C]/65 text-[#F4F1EA] opacity-0 backdrop-blur-xs transition-all duration-300 group-hover:opacity-100">
            <Expand className="h-3.5 w-3.5" />
          </div>
        </div>

        <figcaption className="flex items-baseline justify-between gap-4 border-t border-white/10 px-4 py-3.5">
          <div className="min-w-0">
            <p className="truncate font-serif text-lg text-[#F4F1EA]">{photo.title}</p>
            <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[#9A9389]">
              {photo.caption}
            </p>
          </div>
          <span className="shrink-0 font-mono text-[10px] tracking-[0.18em] text-[#C69C6D]">
            {String(index + 1).padStart(2, '0')}
          </span>
        </figcaption>
      </button>
    </motion.figure>
  );
}

export function MasonryGallery({ photos, onSelectPhoto }: MasonryGalleryProps) {
  const [mode, setMode] = useState<GalleryMode>('masonry');

  return (
    <div>
      {/* Exhibition Toolbar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <p className="font-mono text-xs tracking-[0.2em] text-[#9A9389] uppercase">
          Exhibition Plates · {String(photos.length).padStart(2, '0')} Frames
        </p>

        <div className="inline-flex items-center border border-white/12 bg-[#141412] p-1">
          <button
            type="button"
            onClick={() => setMode('masonry')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors ${
              mode === 'masonry'
                ? 'bg-[#F4F1EA] text-[#0D0D0C]'
                : 'text-[#9A9389] hover:text-[#F4F1EA]'
            }`}
          >
            <LayoutGrid className="h-3 w-3" />
            <span>Masonry</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('editorial')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors ${
              mode === 'editorial'
                ? 'bg-[#F4F1EA] text-[#0D0D0C]'
                : 'text-[#9A9389] hover:text-[#F4F1EA]'
            }`}
          >
            <Rows3 className="h-3 w-3" />
            <span>Editorial</span>
          </button>
        </div>
      </div>

      {mode === 'masonry' ? (
        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
          {photos.map((photo, index) => (
            <GalleryFigure
              key={photo.id}
              photo={photo}
              index={index}
              onSelect={() => onSelectPhoto(index)}
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12">
          {photos.map((photo, index) => {
            const pattern = index % 3;
            const spanClass =
              pattern === 0
                ? 'md:col-span-7'
                : pattern === 1
                ? 'md:col-span-5 md:mt-14'
                : 'md:col-span-6 md:col-start-4';

            return (
              <GalleryFigure
                key={photo.id}
                photo={photo}
                index={index}
                onSelect={() => onSelectPhoto(index)}
                editorialSpan={spanClass}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
