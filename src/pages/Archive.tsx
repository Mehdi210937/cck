import { useState } from "react";
import { Play } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface ArchivedClip {
  videoId: string;
  title: string;
  artist: string;
  year: string;
}

const archivedClips: ArchivedClip[] = [
  {
    videoId: "tOcCIcOuul8",
    title: "by the window",
    artist: "residence de la gare",
    year: "2025",
  },
];

const ClipCard = ({ clip }: { clip: ArchivedClip }) => {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="border border-border/30 hover:border-accent/50 transition-colors duration-500">
      <div className="aspect-video relative overflow-hidden bg-card">
        {playing ? (
          <iframe
            src={`https://www.youtube.com/embed/${clip.videoId}?autoplay=1&rel=0`}
            title={`${clip.title} — ${clip.artist}`}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            onClick={() => setPlaying(true)}
            className="w-full h-full group relative block"
            aria-label={`Lire ${clip.title} de ${clip.artist}`}
          >
            <img
              src={`https://i.ytimg.com/vi/${clip.videoId}/maxresdefault.jpg`}
              alt={`${clip.title} — ${clip.artist}`}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-background/20 group-hover:bg-background/0 transition-colors duration-500">
              <span className="w-14 h-14 border border-foreground/40 flex items-center justify-center text-foreground/80 group-hover:border-accent group-hover:text-accent transition-colors duration-500">
                <Play size={18} />
              </span>
            </span>
          </button>
        )}
      </div>
      <div className="p-4 flex items-baseline justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl">{clip.title}</h2>
          <p className="text-xs text-muted-foreground tracking-wide">{clip.artist}</p>
        </div>
        <span className="text-xs text-muted-foreground font-mono tabular-nums">{clip.year}</span>
      </div>
    </div>
  );
};

const Archive = () => {
  return (
    <div className="min-h-screen bg-background pb-16">
      <Header />

      <main className="container mx-auto px-4 py-12 mb-24">
        <p className="label-editorial mb-4">Archive</p>
        <h1 className="text-4xl md:text-6xl font-serif italic text-foreground/60 mb-10">
          Anciens clips
        </h1>

        <div className="grid md:grid-cols-2 gap-6">
          {archivedClips.map((clip) => (
            <ClipCard key={clip.videoId} clip={clip} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Archive;
