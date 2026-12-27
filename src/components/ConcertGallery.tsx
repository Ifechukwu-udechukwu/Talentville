import { useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Images } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { concertAlbums } from "@/data/concertAlbums";
import "./concert-gallery.css";

type Album = typeof concertAlbums[number];

function AlbumCard({ album }: { album: Album }) {
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);
  const photos = album.photos;
  const photo = photos[index];
  const cover = album.cover.map(id => photos.find(item => item.id === id)).filter(Boolean) as typeof photos;
  const move = (direction: number) => setIndex(current => (current + direction + photos.length) % photos.length);

  return (
    <Dialog>
      <article className="concert-album-card">
        <div className="concert-album-mosaic" aria-hidden="true">
          {cover.map(item => <img key={item.id} src={item.thumbnail} alt="" loading="lazy" decoding="async" width={item.width} height={item.height} />)}
          <span className="concert-album-count"><Images size={15} /> {photos.length} photos</span>
        </div>
        <div className="concert-album-info">
          <div>
            <p className="concert-album-kicker">{album.edition} · {album.date}</p>
            <h3>{album.title}</h3>
            <p className="concert-album-location">{album.location}</p>
          </div>
          <DialogTrigger asChild>
            <button type="button" className="concert-album-button" onClick={() => setIndex(0)} aria-label={`Explore gallery: ${album.title}`}>
              Explore Gallery <ArrowUpRight size={17} aria-hidden="true" />
            </button>
          </DialogTrigger>
        </div>
      </article>
      <DialogContent className="concert-viewer" onKeyDown={event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault(); move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}>
        <div className="concert-viewer-heading">
          <DialogTitle>{album.title}</DialogTitle>
          <DialogDescription>{album.date} · {album.location}</DialogDescription>
        </div>
        <div className="concert-viewer-stage" onTouchStart={event => { startX.current = event.touches[0].clientX; }} onTouchEnd={event => {
          if (startX.current === null) return;
          const delta = event.changedTouches[0].clientX - startX.current;
          startX.current = null;
          if (Math.abs(delta) > 45) move(delta < 0 ? 1 : -1);
        }}>
          <img key={photo.id} src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} decoding="async" />
          <button className="concert-viewer-arrow previous" type="button" aria-label="Previous photo" onClick={() => move(-1)}><ChevronLeft size={24} /></button>
          <button className="concert-viewer-arrow next" type="button" aria-label="Next photo" onClick={() => move(1)}><ChevronRight size={24} /></button>
        </div>
        <div className="concert-viewer-caption" aria-live="polite"><span>{photo.alt}</span><strong>{index + 1} / {photos.length}</strong></div>
        <div className="concert-viewer-thumbnails" aria-label="All concert photographs">
          {photos.map((item, i) => <button key={item.id} type="button" aria-label={`View photo ${i + 1}: ${item.alt}`} aria-current={i === index ? "true" : undefined} onClick={() => setIndex(i)}>
            <img src={item.thumbnail} width={item.width} height={item.height} alt="" loading="lazy" decoding="async" />
          </button>)}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function ConcertGallery() {
  return <section id="concert-gallery" className="concert-gallery-section border-b border-gold/10" aria-labelledby="concert-gallery-title">
    <div className="container mx-auto px-4 md:px-8">
      <div className="concert-gallery-layout">
        <div className="concert-gallery-copy">
          <div className="editorial-divider mb-5" />
          <p className="text-xs font-semibold tracking-[0.32em] uppercase text-gold mb-3">Concert Gallery</p>
          <h2 id="concert-gallery-title" className="text-4xl md:text-5xl font-display font-bold leading-tight">A night <span className="italic font-normal">to remember.</span></h2>
          <p className="text-muted-foreground mt-4 leading-relaxed">From the first note to the final bow. Relive the energy, voices and moments shared at Sing With Loud.</p>
        </div>
        <div className="concert-albums">{concertAlbums.map(album => <AlbumCard key={album.id} album={album} />)}</div>
      </div>
    </div>
  </section>;
}
