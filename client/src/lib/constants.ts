import churchExterior1 from "@assets/1000033330_1752708146124.jpg";
import churchExterior2 from "@assets/1000033335_1752708146132.jpg";
import churchInterior1 from "@assets/1000033346_1752708146132.jpg";
import churchInterior2 from "@assets/1000033348_1752708146132.jpg";

export const FUNDRAISING_GOAL = 120000;
export const CURRENT_RAISED = 0;
export const TRANSACTION_SECURITY = 0;
export const RENOVATION_FUNDS = 0;

export const DONATION_TIERS = [
  {
    amount: 10,
    title: "Foundation Support",
    description: "Every gift matters - help with basic maintenance and community outreach needs.",
    featured: false
  },
  {
    amount: 100,
    title: "Name a Seat",
    description: "Create a personal legacy in the prayer sanctuary with a dedicated seat nameplate.",
    featured: false
  },
  {
    amount: 1000,
    title: "Name a Pew",
    description: "Dedicate a pew for communal gatherings and healing in the main sanctuary.",
    featured: true
  },
  {
    amount: 10000,
    title: "Official Partnership",
    description: "Partner with us in guiding the mission forward as a founding board member.",
    featured: false
  }
];

export const GALLERY_ITEMS = [
  {
    src: churchExterior1,
    alt: "Historic First Methodist Church exterior with columns",
    caption: "Historic Sacred Space"
  },
  {
    src: churchExterior2,
    alt: "Church exterior with historical marker",
    caption: "Community Heritage"
  },
  {
    src: churchInterior1,
    alt: "Church sanctuary interior with wooden pews",
    caption: "Sacred Sanctuary"
  },
  {
    src: churchInterior2,
    alt: "Church sanctuary with stained glass windows and balcony",
    caption: "Prayer & Worship Space"
  }
];
