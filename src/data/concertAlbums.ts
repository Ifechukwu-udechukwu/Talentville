// Curated from the original Sing With Loud 2.0 photographs supplied for EBA and Talentville.
const base = "/images/concerts/sing-with-loud-2";
export const concertPhotos = [
  {
    "id": "rehearsal",
    "alt": "The choir rehearsing together before the concert",
    "width": 1800,
    "height": 1201
  },
  {
    "id": "arrival",
    "alt": "Sing With Loud concert branding",
    "width": 1800,
    "height": 1200
  },
  {
    "id": "venue-corridor",
    "alt": "The lit event arrival corridor with performer portraits",
    "width": 1800,
    "height": 1201
  },
  {
    "id": "event-installation",
    "alt": "MTN event installation at the venue",
    "width": 1800,
    "height": 1201
  },
  {
    "id": "guest-arrival",
    "alt": "Guests posing by the Sing With Loud backdrop",
    "width": 1800,
    "height": 1201
  },
  {
    "id": "crowd-anticipation",
    "alt": "The stage and audience before the concert begins",
    "width": 1800,
    "height": 1201
  },
  {
    "id": "choir-wide",
    "alt": "The ensemble performing against a vivid illuminated stage",
    "width": 1800,
    "height": 1201
  },
  {
    "id": "red-stage",
    "alt": "Wide view of the choir performing in red",
    "width": 1800,
    "height": 1200
  },
  {
    "id": "red-chorus",
    "alt": "Choir members performing in red stage outfits",
    "width": 1800,
    "height": 1200
  },
  {
    "id": "red-spotlight",
    "alt": "Singer performing beneath warm stage lights",
    "width": 1800,
    "height": 1201
  },
  {
    "id": "solo",
    "alt": "A lead vocalist performing with the choir",
    "width": 1800,
    "height": 1201
  },
  {
    "id": "duet",
    "alt": "Two singers in green stage outfits",
    "width": 1800,
    "height": 1201
  },
  {
    "id": "green-voices",
    "alt": "Choir vocalists performing together against an illuminated backdrop",
    "width": 1800,
    "height": 1200
  },
  {
    "id": "choral-voices",
    "alt": "Vocalists performing together under vivid lights",
    "width": 1800,
    "height": 1200
  },
  {
    "id": "full-stage",
    "alt": "Wide concert stage with the choir and seated audience",
    "width": 1800,
    "height": 1200
  },
  {
    "id": "audience",
    "alt": "Audience members enjoying the performance",
    "width": 1800,
    "height": 1201
  },
  {
    "id": "audience-applause",
    "alt": "Audience members applauding and singing along",
    "width": 1800,
    "height": 1201
  },
  {
    "id": "audience-energy",
    "alt": "An audience member enjoying the music with raised arms",
    "width": 1800,
    "height": 1200
  },
  {
    "id": "live-moment",
    "alt": "Performers singing together near the audience",
    "width": 1800,
    "height": 1200
  },
  {
    "id": "confetti",
    "alt": "Confetti falling during the live performance",
    "width": 1800,
    "height": 1200
  },
  {
    "id": "stage-finale",
    "alt": "The ensemble performing during the finale under golden sparks",
    "width": 1800,
    "height": 1200
  },
  {
    "id": "ensemble",
    "alt": "Choir members holding hands together on stage",
    "width": 1800,
    "height": 1201
  },
  {
    "id": "closing-bow",
    "alt": "The choir taking a bow at the end of the concert",
    "width": 1800,
    "height": 1201
  },
  {
    "id": "festive-guests",
    "alt": "Guests sharing a festive moment with Santa",
    "width": 1800,
    "height": 1200
  },
  {
    "id": "behind-stage",
    "alt": "Candid moment with the team during rehearsal",
    "width": 1800,
    "height": 1201
  },
  {
    "id": "guest-group",
    "alt": "Guests and performers posing together after the show",
    "width": 1800,
    "height": 1201
  },
  {
    "id": "shared-moments",
    "alt": "Guests sharing a joyful moment at the concert",
    "width": 1800,
    "height": 1200
  },
  {
    "id": "embrace",
    "alt": "Two guests sharing an embrace after the performance",
    "width": 1800,
    "height": 1200
  },
  {
    "id": "venue-experience",
    "alt": "Guests at a branded event experience",
    "width": 1800,
    "height": 1200
  }
] .map(photo => ({ ...photo, src: `${base}/${photo.id}.webp`, thumbnail: `${base}/${photo.id}-thumb.webp` }));
export const concertAlbums = [{
  id: "sing-with-loud-2", title: "Sing With Loud 2.0", date: "22 December 2026",
  location: "The Podium, Lekki, Lagos", edition: "Edition 2",
  photos: [concertPhotos.find(photo => photo.id === "stage-finale")!, ...concertPhotos.filter(photo => photo.id !== "stage-finale")], cover: ["stage-finale", "red-chorus", "audience"],
}];
export const concertHeroSlides = ["stage-finale", "choir-wide", "ensemble", "red-stage", "full-stage"].map(id => ({
  desktop: `${base}/${id}.webp`, mobile: `${base}/${id}-mobile.webp`, wide: true,
}));
