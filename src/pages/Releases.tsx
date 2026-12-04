import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { releases } from "@/data/releases";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ReleaseArtwork } from "@/components/ReleaseArtwork";

const spotifyEmbedUrl = (url: string) => {
  const match = url.match(/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(album|track|playlist|episode|show)\/([A-Za-z0-9]+)/);
  return match ? `https://open.spotify.com/embed/${match[1]}/${match[2]}` : null;
};

const soundcloudEmbedUrl = (url: string) => `https://w.soundcloud.com/player/?url=${encodeURIComponent(url)}`;

const Releases = () => {
  const [searchParams] = useSearchParams();
  const [openDialogId, setOpenDialogId] = useState<string | null>(null);

  useEffect(() => {
    const releaseId = searchParams.get('release');
    if (releaseId) {
      setOpenDialogId(releaseId);
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-background pb-16">
      <Header />

      <main className="container mx-auto px-4 py-8 mb-24">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[2px]">
          {releases.map((release) => {
            const spotifyPlayer = release.spotify_url ? spotifyEmbedUrl(release.spotify_url) : null;
            const soundcloudPlayer = release.soundcloud_url ? soundcloudEmbedUrl(release.soundcloud_url) : null;
            return (
            <Dialog
              key={release.id}
              open={openDialogId === release.id}
              onOpenChange={(open) => setOpenDialogId(open ? release.id : null)}
            >
              <Card className="overflow-hidden border-border/30 hover:border-accent/50 transition-all duration-500 relative bg-card group">
                {release.coming_soon && (
                  <Badge className="absolute top-3 left-3 z-10 bg-accent text-accent-foreground text-[10px] tracking-[0.15em] uppercase">
                     SOON
                  </Badge>
                )}
                <div className="aspect-square relative overflow-hidden">
                  <ReleaseArtwork release={release} className="transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className="p-4">
                  <h3 className="font-serif text-base mb-1 break-words">{release.title}</h3>
                  <p className="text-xs text-muted-foreground mb-3 tracking-wide">{release.artist_name}</p>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm" className="w-full text-[10px] tracking-[0.15em] uppercase border-border/50 hover:border-accent hover:text-accent">
                      En savoir plus
                    </Button>
                  </DialogTrigger>
                </div>
              </Card>

              <DialogContent className="max-w-2xl bg-card border-border/50 max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-3xl font-serif">{release.title}</DialogTitle>
                  <DialogDescription className="text-sm tracking-wide text-muted-foreground">
                    {release.artist_name}
                    {release.release_date && ` \u2014 ${release.release_date}`}
                    {release.coming_soon && " \u2014 Soon"}
                  </DialogDescription>
                </DialogHeader>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="aspect-square">
                    <ReleaseArtwork release={release} />
                  </div>
                  <div className="space-y-4">
                     {release.description && <p className="text-sm text-foreground/80 leading-relaxed">
                      {release.description}
                     </p>}
                    {!soundcloudPlayer && release.soundcloud_url && (
                      <Button variant="outline" className="w-full text-[10px] tracking-[0.15em] uppercase border-border/50 hover:border-accent hover:text-accent" asChild>
                        <a href={release.soundcloud_url} target="_blank" rel="noopener noreferrer">
                          SoundCloud
                        </a>
                      </Button>
                    )}
                    {!spotifyPlayer && release.spotify_url && (
                      <Button variant="outline" className="w-full text-[10px] tracking-[0.15em] uppercase border-border/50 hover:border-accent hover:text-accent" asChild>
                        <a href={release.spotify_url} target="_blank" rel="noopener noreferrer">
                          Spotify
                        </a>
                      </Button>
                    )}
                    {release.bandcamp_url && (
                      <Button variant="outline" className="w-full text-[10px] tracking-[0.15em] uppercase border-border/50 hover:border-accent hover:text-accent" asChild>
                        <a href={release.bandcamp_url} target="_blank" rel="noopener noreferrer">
                          Bandcamp
                        </a>
                      </Button>
                    )}
                    {release.distrokid_url && (
                      <Button variant="outline" className="w-full text-[10px] tracking-[0.15em] uppercase border-border/50 hover:border-accent hover:text-accent" asChild>
                        <a href={release.distrokid_url} target="_blank" rel="noopener noreferrer">
                          DistroKid
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
                {(spotifyPlayer || soundcloudPlayer) && (
                  <div className="space-y-4">
                    {spotifyPlayer && (
                      <iframe
                        title={`Écouter ${release.title} sur Spotify`}
                        src={spotifyPlayer}
                        width="100%"
                        height="152"
                        frameBorder="0"
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                        loading="lazy"
                      />
                    )}
                    {soundcloudPlayer && (
                      <iframe
                        title={`Écouter ${release.artist_name} sur SoundCloud`}
                        src={soundcloudPlayer}
                        width="100%"
                        height="166"
                        scrolling="no"
                        frameBorder="no"
                        allow="autoplay"
                        loading="lazy"
                      />
                    )}
                  </div>
                )}
              </DialogContent>
            </Dialog>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Releases;
