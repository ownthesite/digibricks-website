export interface AwardRecord {
  id: string;
  ceremony: string;
  awardYear: number;
  announcedDate: string;
  ceremonyDate: string;
  category: string;
  filmTitle: string;
  filmSlug: string;
  filmPoster: string;
  recipientsCited: string;
  recipientClarification: string;
  summary: string;
  ceremonyImage: string;
  ceremonyImageAlt: string;
  galleryImages: { src: string; alt: string; caption: string }[];
  sources: { label: string; url: string }[];
}

export const AWARDS: AwardRecord[] = [
  {
    id: "kerala-state-53",
    ceremony: "53rd Kerala State Film Awards",
    awardYear: 2022,
    announcedDate: "July 21, 2023",
    ceremonyDate: "September 14, 2023",
    category: "Best Visual Effects",
    filmTitle: "Vazhakku",
    filmSlug: "vazhakku",
    filmPoster: "/images/movies/2022/vazhakku.webp",
    recipientsCited: "Sumesh Gopal & Anish Dayanandan (cited in press as Aneesh T. / Anish D.)",
    recipientClarification:
      "Official DigiBricks 2026 Brochure (p. 5) and official award ceremony photography verify Anish Dayanandan and Sumesh Gopal receiving the 2022 Kerala State Film Award for Vazhakku on stage alongside Chief Minister Pinarayi Vijayan; early press wire announcements cited Anish D. / Aneesh T.",
    summary:
      "Second Kerala State Film Award honour earned by DigiBricks within two years, recognizing grounded, atmospheric visual effects seamlessly supporting Sanal Kumar Sasidharan's Malayalam drama Vazhakku.",
    ceremonyImage: "/images/awards/2022-vazhakku-anish-sumesh-trophies.webp",
    ceremonyImageAlt:
      "Sumesh Gopal and Anish Dayanandan holding twin golden trophies from the 53rd Kerala State Film Awards for Vazhakku",
    galleryImages: [
      {
        src: "/images/awards/2022-vazhakku-stage-cm.webp",
        alt: "Kerala Chief Minister Pinarayi Vijayan presenting the 2022 State Film Award for Best Visual Effects on stage",
        caption: "Stage presentation — Kerala State Film Awards 2022",
      },
      {
        src: "/images/awards/2022-vazhakku-twin-trophies.webp",
        alt: "Twin Kerala State Film Award statues awarded for Best Visual Effects in Vazhakku",
        caption: "Twin state recognition statuettes",
      },
    ],
    sources: [
      {
        label: "Cinema Express — 53rd Kerala State Film Awards Winners",
        url: "https://www.cinemaexpress.com/malayalam/news/2023/Jul/21/53rd-kerala-state-film-awards-announced-heres-the-full-list-of-winners-45841.html",
      },
      {
        label: "Times of India — Kerala VFX Studio Feature",
        url: "https://timesofindia.indiatimes.com/entertainment/malayalam/movies/news/kerala-vfx-studio-excited-about-their-work-in-malayalam-tamil-and-hindi/amp_articleshow/105874141.cms",
      },
    ],
  },
  {
    id: "kerala-state-51",
    ceremony: "51st Kerala State Film Awards",
    awardYear: 2020,
    announcedDate: "October 16, 2021",
    ceremonyDate: "2021 Awards Ceremony",
    category: "Best Visual Effects",
    filmTitle: "Love",
    filmSlug: "love",
    filmPoster: "/images/movies/2020/love.webp",
    recipientsCited:
      "Anish Dayanandan & Sumesh Gopal (Digi Bricks Entertainments Pvt. Ltd.) alongside co-recipient Sarjas Muhammed",
    recipientClarification:
      "The 51st Kerala State Film Awards stage citation and LED backdrop directly credit Anish Dayanandan and Sumesh Gopal of Digi Bricks Entertainments Pvt. Ltd. for Love alongside co-credited supervisor Sarjas Muhammed (per state release records). Official brochure (p. 4) notes this as DigiBricks' first Kerala State Film Award in Malayalam cinema history.",
    summary:
      "Milestone recognition for Khalid Rahman's locked-room psychological thriller Love — marking DigiBricks' first Kerala State Film Award for Best Visual Effects through invisible clean-plate, split-frame, and architectural storytelling.",
    ceremonyImage: "/images/awards/2020-love-anish-sumesh-trophies.webp",
    ceremonyImageAlt:
      "Anish Dayanandan and Sumesh Gopal holding their 51st Kerala State Film Award trophies for Love",
    galleryImages: [
      {
        src: "/images/awards/2020-love-anish-stage-cm.webp",
        alt: "Chief Minister Pinarayi Vijayan presenting the 2020 State Film Award certificate and trophy to Anish Dayanandan for Love",
        caption: "Anish Dayanandan on stage (Love — Best Visual Effects)",
      },
      {
        src: "/images/awards/2020-love-sumesh-stage-cm.webp",
        alt: "Chief Minister Pinarayi Vijayan presenting the 2020 State Film Award trophy to Sumesh Gopal",
        caption: "Sumesh Gopal receiving the 2020 State Film Award",
      },
      {
        src: "/images/awards/2020-love-team-celebration.webp",
        alt: "Members of the DigiBricks VFX team celebrating with trophies and certificates after the 2020 Kerala State Film Awards",
        caption: "Team DigiBricks celebrating the landmark 2020 honour",
      },
    ],
    sources: [
      {
        label: "The Hindu — 51st Kerala State Film Awards Report",
        url: "https://www.thehindu.com/entertainment/movies/51st-kerala-state-film-awards-winners-list/article37025120.ece",
      },
      {
        label: "DigiBricks Official YouTube — Love VFX Working Reel",
        url: "https://www.youtube.com/watch?v=9x7c7pF9p_0",
      },
    ],
  },
];
