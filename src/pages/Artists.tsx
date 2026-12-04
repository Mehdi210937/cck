import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { artists } from "@/data/artists";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { releases } from "@/data/releases";
import { DonBaaderProfile } from "@/components/DonBaaderProfile";

const Artists = () => {
  return (
    <div className="min-h-screen bg-background pb-16">
      <Header />

      <main className="container mx-auto px-4 py-8 mb-24">
        <Accordion type="single" collapsible className="w-full">
          {artists.map((artist, index) => (
            <AccordionItem key={artist.id} value={artist.id} className="border-b border-border/50">
              <AccordionTrigger className="py-8 hover:no-underline group">
                <div className="flex items-baseline gap-4">
                  <span className="text-xs text-muted-foreground font-mono tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-3xl md:text-4xl font-serif group-hover:text-accent transition-colors duration-300">
                    {artist.name}
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="py-6">
                  {artist.id === "3" ? <DonBaaderProfile artist={artist} /> : <>
                  {/* Desktop */}
                  <div className="hidden lg:grid lg:grid-cols-2 gap-8">
                    <div className="flex gap-8">
                      <div className="space-y-6 flex-shrink-0 max-w-xs">
                        {artist.bio && (
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {artist.bio}
                          </p>
                        )}
                        <div className="space-y-3">
                          {artist.soundcloud_embed_url && (
                            <a href={artist.soundcloud_embed_url.replace('https://w.soundcloud.com/player/?url=', '')} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-foreground/70 hover:text-accent transition-colors duration-300 link-reveal">
                              <span>SoundCloud</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                          {artist.other_url && (
                            <a href={artist.other_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-foreground/70 hover:text-accent transition-colors duration-300 link-reveal">
                              <span>Quopee</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                          {artist.instagram_url && (
                            <a href={artist.instagram_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-foreground/70 hover:text-accent transition-colors duration-300 link-reveal">
                              <span>Instagram</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                          {artist.resident_advisor_url && (
                            <a href={artist.resident_advisor_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-foreground/70 hover:text-accent transition-colors duration-300 link-reveal">
                              <span>Resident Advisor</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                          {artist.spotify_url && (
                            <a href={artist.spotify_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-foreground/70 hover:text-accent transition-colors duration-300 link-reveal">
                              <span>Spotify</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                          {artist.distrokid_url && (
                            <a href={artist.distrokid_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-foreground/70 hover:text-accent transition-colors duration-300 link-reveal">
                              <span>DistroKid</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </div>

                      {artist.photo_url && <div className="flex items-start">
                        <img src={artist.photo_url} alt={artist.name} className="w-[416px] h-[416px] object-cover border border-border/30 grayscale hover:grayscale-0 transition-all duration-700" />
                      </div>}
                    </div>

                    <div className="space-y-4">
                      {artist.soundcloud_embed_url && (
                        <iframe width="100%" height="200" scrolling="no" frameBorder="no" allow="autoplay" src={artist.soundcloud_embed_url} />
                      )}

                      {artist.spotify_url && (
                        <iframe
                          style={{ borderRadius: '0px' }}
                          src={`https://open.spotify.com/embed/artist/${artist.spotify_url.split('/artist/')[1]?.split('?')[0]}`}
                          width="100%"
                          height="200"
                          frameBorder="0"
                          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                          loading="lazy"
                        />
                      )}
                    </div>
                  </div>

                  {/* Mobile */}
                  <div className="lg:hidden space-y-6">
                    {artist.photo_url && <div className="w-full">
                      <img src={artist.photo_url} alt={artist.name} className="w-full aspect-square object-cover border border-border/30 grayscale hover:grayscale-0 transition-all duration-700" />
                    </div>}

                    {artist.bio && (
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {artist.bio}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-4">
                      {artist.soundcloud_embed_url && (
                        <a href={artist.soundcloud_embed_url.replace('https://w.soundcloud.com/player/?url=', '')} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-foreground/70 hover:text-accent transition-colors duration-300">
                          <span>SoundCloud</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {artist.other_url && (
                        <a href={artist.other_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-foreground/70 hover:text-accent transition-colors duration-300">
                          <span>Quopee</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {artist.instagram_url && (
                        <a href={artist.instagram_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-foreground/70 hover:text-accent transition-colors duration-300">
                          <span>Instagram</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {artist.resident_advisor_url && (
                        <a href={artist.resident_advisor_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-foreground/70 hover:text-accent transition-colors duration-300">
                          <span>Resident Advisor</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {artist.spotify_url && (
                        <a href={artist.spotify_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-foreground/70 hover:text-accent transition-colors duration-300">
                          <span>Spotify</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {artist.distrokid_url && (
                        <a href={artist.distrokid_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-foreground/70 hover:text-accent transition-colors duration-300">
                          <span>DistroKid</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>

                    <div className="space-y-4">
                      {artist.soundcloud_embed_url && (
                        <iframe width="100%" height="200" scrolling="no" frameBorder="no" allow="autoplay" src={artist.soundcloud_embed_url} />
                      )}

                      {artist.spotify_url && (
                        <iframe
                          style={{ borderRadius: '0px' }}
                          src={`https://open.spotify.com/embed/artist/${artist.spotify_url.split('/artist/')[1]?.split('?')[0]}`}
                          width="100%"
                          height="200"
                          frameBorder="0"
                          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                          loading="lazy"
                        />
                      )}
                    </div>
                  </div>
                  <div className="mt-8 border-t border-border/50 pt-6 space-y-3">
                    <h3 className="text-xl font-serif">Releases</h3>
                    {releases.filter((release) => release.artist_id === artist.id).map((release) => (
                      <Link key={release.id} to={`/releases?release=${release.id}`} className="flex items-center justify-between gap-4 text-sm hover:text-accent transition-colors">
                        <span>{release.title}{release.coming_soon ? " · Soon" : ""}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </Link>
                    ))}
                  </div>
                  </>}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </main>

      <Footer />
    </div>
  );
};

export default Artists;
