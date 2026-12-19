'use strict';

/**
 * Single source of truth for brand facts used across every page.
 * Keep claims identical site-wide so structured data and copy never disagree.
 */
const site = {
  name: 'ElitePropX',
  url: 'https://elitepropx.com',
  legalName: 'ElitePropX',
  tagline: 'Pass your prop firm challenge for a flat $220',
  description:
    'ElitePropX is an independent prop firm challenge-passing service for Forex and Futures traders. Flat $220 per evaluation, retries covered, no profit split.',
  price: '$220',
  priceValue: '220',
  currency: 'USD',
  email: 'support@elitepropx.com',
  telegram: 'https://t.me/voraspas',
  telegramHandle: '@voraspas',
  founded: '2024',
  stats: {
    challengesPassed: '500+',
    successRate: '95%',
    firmsSupported: '20+',
    avgPassDays: '14',
  },
  // Brand citation registry — every off-site profile we own, in one place.
  // This array is published as Organization.sameAs, which is how Google and AI
  // answer engines tie scattered brand mentions to a single entity. Add a URL
  // only once the profile is live; a profile that 404s is a weaker signal than
  // no entry at all. Setup order and copy live in marketing/brand-citations.md.
  profiles: [
    'https://t.me/voraspas',
    'https://www.quora.com/profile/Jennifer-Kamsi-2',
    'https://www.youtube.com/channel/UC_AfsbjVJD1Al9gH_9R9WSg',
    // Verified 200 OK on 30 Oct 2026. Tumblr was deliberately left out: the
    // tracker still lists it as live, but tumblr.com/elitepropx returns 404.
    'https://dev.to/elitepropx',
    'https://elitepropx.substack.com/',
    'https://elitepropx.blogspot.com/',
    'https://elitepropx.hashnode.dev/',
    // Medium: live account @okekejenny54 (display name "Okeke Jenny"), bio + 10
    // published prop-firm posts linking to elitepropx.com. Verified 19 Dec 2026.
    'https://medium.com/@okekejenny54',
    // Gravatar: profile "ElitePropX" with bio, company and website link
    // (rel="me nofollow"). Verified 19 Dec 2026.
    'https://gravatar.com/okekejenny54',
    // StockTwits: live profile @elitepropx with bio + website link
    // (rel="noopener nofollow"). Created 19 Dec 2026.
    'https://stocktwits.com/elitepropx',
    // Pinterest business profile "ElitePropX" (@okekejenny54) with bio and
    // website link (rel="noopener noreferrer", no nofollow). Created 19 Dec 2026.
    'https://www.pinterest.com/okekejenny54/',
    // about.me profile "ElitePropX" (maxwelljohnson) with bio, occupation
    // and two links to elitepropx.com. Verified 19 Dec 2026.
    'https://about.me/maxwelljohnson',
    // Reddit u/GlumCall3382 — display name ElitePropX, bio, social link to
    // elitepropx.com. Verified 19 Dec 2026.
    'https://www.reddit.com/user/GlumCall3382/',
    // Forex Factory member "Elitepropx" (Commercial User) — Occupation, bio,
    // Website + Blog links to elitepropx.com (rel="nofollow noopener").
    'https://www.forexfactory.com/elitepropx',
    // Myfxbook member "chidozie" — profile bio, trading style and motto
    // mention elitepropx.com. Verified 19 Dec 2026.
    'https://www.myfxbook.com/members/chidozie',
    // Indie Hackers "Jenny Okeke (@elitepropx)" — bio links to elitepropx.com
    // and a Social Links section with website + support email.
    'https://www.indiehackers.com/elitepropx',
    // Flipboard profile "ElitePropX" (@elitepropx) with bio mentioning
    // elitepropx.com. Created 19 Dec 2026 (account still unverified).
    'https://flipboard.com/@elitepropx',
    // Peerlist "Jenny Okeke" (@elitepropx) — headline + website link to
    // elitepropx.com (rel="noreferrer nofollow ugc"). Verified 19 Dec 2026.
    'https://peerlist.io/elitepropx',
    // MQL5 profile "Okeke Jenny" (elitepropx) — company/position, About me
    // and Website contact link to elitepropx.com. Verified 19 Dec 2026.
    'https://www.mql5.com/en/users/elitepropx',
    // Linktree @elitepropx — 7 links pointing at the pages we are ranking
    // (FTMO challenge, FTMO cost, FundedNext, Apex, Topstep, MNQ point value,
    // best passing service review). Published 19 Dec 2026.
    'https://linktr.ee/elitepropx',
    // GitHub @Maxylinkss — profile bio + website link to elitepropx.com
    // (rel="nofollow me"); the elitepropx repo About also links the site.
    'https://github.com/Maxylinkss',
    // Hacker News @elitepropxcom — profile about carries the bio and the
    // elitepropx.com link. Created 19 Dec 2026.
    'https://news.ycombinator.com/user?id=elitepropxcom',
  ],
  themeColor: '#0b1220',
  ogImage: '/assets/img/og/default.svg',
  locale: 'en_US',
};

module.exports = site;
