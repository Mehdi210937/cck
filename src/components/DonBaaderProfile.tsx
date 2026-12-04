import type { Artist } from "@/data/artists";
import { releases } from "@/data/releases";
import { ExternalLink } from "lucide-react";

export function DonBaaderProfile({ artist }: { artist: Artist }) {
  const release = releases.find((item) => item.artist_id === artist.id && item.spotify_url);
  const albumId = release?.spotify_url?.match(/\/album\/([A-Za-z0-9]+)/)?.[1];

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="min-w-0 space-y-6">
        {artist.photo_url && (
          <img src={artist.photo_url} alt={artist.name} className="w-full max-w-[416px] aspect-square object-cover border border-border/30 grayscale hover:grayscale-0 transition-all duration-700" />
        )}
        {artist.bio && <p className="text-sm text-muted-foreground leading-relaxed">{artist.bio}</p>}
        {artist.distrokid_url && (
          <a href={artist.distrokid_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-foreground/70 hover:text-accent transition-colors duration-300">
            DistroKid <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>
      <div className="min-w-0 space-y-4">
        {albumId && (
          <iframe title={`Écouter ${release?.title} sur Spotify`} src={`https://open.spotify.com/embed/album/${albumId}`} width="100%" height="152" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" />
        )}
        {artist.soundcloud_embed_url && (
          <iframe title={`Écouter ${artist.name} sur SoundCloud`} src={artist.soundcloud_embed_url} width="100%" height="166" scrolling="no" frameBorder="0" allow="autoplay" loading="lazy" />
        )}
      </div>
    </div>
  );
}