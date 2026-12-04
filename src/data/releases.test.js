import { describe, expect, test } from "bun:test";
import { releases, sortReleasesByNewest } from "./releases";
import { artists } from "./artists";

describe("release announcements", () => {
  test("Pablo Hassan's supplied album belongs to his profile", () => {
    const release = releases.find((item) => item.spotify_url === "https://open.spotify.com/album/0HqekYUh8fVR9P7mfl4WS2");
    expect(release?.artist_name).toBe("Pablo Hassan");
    expect(artists.find((artist) => artist.id === release?.artist_id)?.name).toBe("Pablo Hassan");
  });
  test("the supplied track belongs to meurs un autre jour", () => {
    const release = releases.find((item) => item.spotify_url === "https://open.spotify.com/track/3YYNKI3nDWCujbdxRj6bmS");
    expect(release?.artist_name).toBe("meurs un autre jour");
    expect(artists.find((artist) => artist.id === release?.artist_id)?.name).toBe("meurs un autre jour");
  });
  test("Don Baader's supplied release is 21 Story with its listening links", () => {
    const release = releases.find((item) => item.artist_id === "3");
    expect(release?.title).toBe("21 Story");
    expect(release?.release_date).toBe("4 Dec 2026");
    expect(release?.coming_soon).toBeUndefined();
    expect(release?.distrokid_url).toBe("https://distrokid.com/hyperfollow/donbaader/21-story");
    expect(release?.spotify_url).toBe("https://open.spotify.com/intl-fr/album/26m8yhGkm3czyw2TKspqDa");
    expect(release?.soundcloud_url).toBe("https://soundcloud.com/donbaader");
  });
  test("Pablo Hassan's player uses his current SoundCloud account", () => {
    expect(artists.find((artist) => artist.name === "Pablo Hassan")?.soundcloud_embed_url).toBe("https://w.soundcloud.com/player/?url=https://soundcloud.com/pablohassan");
  });
});

describe("Don Baader profile", () => {
  test("his bio is the crew membership line, with no Quopee wording", () => {
    const artist = artists.find((item) => item.id === "3");
    expect(artist?.bio).toBe("Membre actif du CCK");
    expect(artist?.bio?.toLowerCase()).not.toContain("quopee");
  });
  test("his profile carries the DistroKid and Quopee links", () => {
    const artist = artists.find((item) => item.id === "3");
    expect(artist?.distrokid_url).toBe("https://distrokid.com/hyperfollow/donbaader/21-story");
    expect(artist?.other_url).toBe("https://quopee.lovable.app");
  });
  test("his profile plays his supplied SoundCloud account", () => {
    const artist = artists.find((item) => item.id === "3");
    expect(artist?.soundcloud_embed_url).toBe("https://w.soundcloud.com/player/?url=https://soundcloud.com/donbaader");
  });
});

describe("release chronology", () => {
  test("dated releases sort newest first, irrespective of catalogue input order", () => {
    const sorted = sortReleasesByNewest([...releases].reverse());
    expect(sorted.map((release) => release.id)).toEqual([
      "don-baader-21-story",
      "meurs-un-autre-jour-echappee",
      "pablo-hassan-ghettoshit-vol-1",
      "4",
    ]);
  });
  test("undated announcements appear after dated releases", () => {
    const sorted = sortReleasesByNewest([
      { id: "undated", title: "Announcement", artist_id: "3", artist_name: "Don Baader", coming_soon: true },
      { id: "dated", title: "Dated", artist_id: "3", artist_name: "Don Baader", release_date: "4 Dec 2026" },
    ]);
    expect(sorted.map((release) => release.id)).toEqual(["dated", "undated"]);
  });
});