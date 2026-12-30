import {
  Briefcase,
  Buildings,
  Car,
  ChartLineUp,
  CreditCard,
  FirstAidKit,
  GlobeHemisphereEast,
  Headset,
  Leaf,
  MapPin,
  Motorcycle,
  Newspaper,
  ShieldCheck,
  Sparkle,
  SteeringWheel,
  Users,
  Van,
  Wallet
} from "@phosphor-icons/react/dist/ssr";

export const pages = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/ride", label: "Ride" },
  { href: "/app", label: "Plan Journey" },
  { href: "/services", label: "Services" },
  { href: "/for-riders", label: "For Riders" },
  { href: "/for-drivers", label: "For Drivers" },
  { href: "/investors", label: "Investors" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
  { href: "/safety", label: "Safety", footerOnly: true },
  { href: "/business", label: "For Businesses", footerOnly: true },
  { href: "/sustainability", label: "Sustainability", footerOnly: true },
  { href: "/careers", label: "Careers", footerOnly: true },
  { href: "/support", label: "Help / Support", footerOnly: true },
  { href: "/privacy", label: "Privacy Policy", footerOnly: true },
  { href: "/terms", label: "Terms & Conditions", footerOnly: true },
  { href: "/operations", label: "Operations", footerOnly: true }
];

export const productHighlights = [
  { title: "Ride requests", description: "Request Economy, Comfort, XL or Moto using an indicative distance-based estimate." },
  { title: "Driver workflow", description: "Approved driver accounts can go online and move assigned requests through trip statuses." },
  { title: "Public transport", description: "Search sample Nairobi matatu routes; operator, fare and availability data are not live." },
  { title: "Prototype services", description: "Payments, live maps, GPS dispatch and app-store downloads are not connected." }
];

export const rideTypes = [
  {
    title: "Economy",
    description: "Affordable everyday rides.",
    meta: "1-4 riders",
    eta: "sample ETA",
    price: "sample fare",
    image: "/images/nairobi-sedan.webp",
    photoCredit: "jamies.x. co / Pexels",
    photoUrl: "https://www.pexels.com/photo/black-mercedez-benz-parked-on-a-lot-10430773/",
    icon: Car
  },
  {
    title: "Comfort",
    description: "More space and enhanced comfort.",
    meta: "1-4 riders",
    eta: "sample ETA",
    price: "sample fare",
    image: "/images/ride-transfer.webp",
    photoCredit: "Holiday Extras / Unsplash",
    photoUrl: "https://unsplash.com/photos/man-and-woman-in-car-during-daytime-rfNyIluHPlo",
    icon: Sparkle
  },
  {
    title: "XL",
    description: "A larger vehicle category for extra passenger and luggage space.",
    meta: "1-6 riders",
    eta: "sample ETA",
    price: "sample fare",
    image: "/images/xl-minivan.webp",
    photoCredit: "Seungmin Yoon / Unsplash",
    photoUrl: "https://unsplash.com/photos/white-minivan-parked-in-a-lot-on-a-sunny-day-fFcbQ_w8pWs",
    icon: Van
  },
  {
    title: "Moto",
    description: "Fast movement through busy city traffic.",
    meta: "1 rider",
    eta: "sample ETA",
    price: "sample fare",
    image: "/images/kampala-boda.webp",
    photoCredit: "MC G’Zay / Pexels",
    photoUrl: "https://www.pexels.com/photo/motorcyclist-in-nairobi-street-scene-with-unique-matatu-art-30661393/",
    icon: Motorcycle
  }
];

export const currentProtections = [
  { title: "Driver-role access", description: "Driver tools require a signed-in driver account and admin approval.", icon: ShieldCheck },
  { title: "Account-bound ride history", description: "Authenticated riders only see ride records linked to their account.", icon: Car },
  { title: "Checked trip transitions", description: "Driver trip updates are validated on the server before saving.", icon: MapPin },
  { title: "Operations review", description: "A configured admin identity can approve or reject driver applications.", icon: FirstAidKit },
  { title: "Local request records", description: "Contact and ride requests are saved locally; no email service is connected.", icon: CreditCard },
  { title: "Demo route labels", description: "Public transport entries are identified as sample data, not live availability.", icon: Headset }
];

export const driverBenefits = [
  { title: "Driver application", description: "Submit your city, vehicle type and driving experience from a driver account.", icon: SteeringWheel },
  { title: "Admin review", description: "Driver tools stay locked until an authorized operations account approves the application.", icon: ShieldCheck },
  { title: "Availability", description: "Approved drivers can set whether they are accepting requests.", icon: ChartLineUp },
  { title: "Trip status", description: "Accepted trips can be started and completed from the driver dashboard.", icon: Headset }
];

export const ecosystem = [
  { title: "Moova Ride", description: "Premium app-based rides.", status: "Prototype", icon: Car },
  { title: "Moova Moto", description: "Two-wheel urban mobility.", status: "Coming Soon", icon: Motorcycle },
  { title: "Moova Taxi", description: "Connected taxi operations.", status: "Coming Soon", icon: SteeringWheel },
  { title: "Moova TukTuk", description: "Local short-distance movement.", status: "Coming Soon", icon: Van },
  { title: "Moova Delivery", description: "Courier and last-mile movement.", status: "Coming Soon", icon: Buildings },
  { title: "Moova Pay", description: "Mobility payments and wallet.", status: "Future", icon: CreditCard },
  { title: "Moova EV", description: "Cleaner fleets and charging.", status: "Future", icon: Leaf },
  { title: "More", description: "A mobility ecosystem for Africa.", status: "Roadmap", icon: GlobeHemisphereEast }
];

export const platformGuide = [
  {
    title: "Ride requests and estimates",
    category: "Riders",
    description: "Choose a ride type and enter a distance to receive an indicative estimate. A request is saved with its current status.",
    image: "/images/nairobi-sedan.webp",
    alt: "A black sedan parked on a Nairobi street; illustrative vehicle, not a Moova fleet car",
    photoCredit: "jamies.x. co / Pexels",
    photoUrl: "https://www.pexels.com/photo/black-mercedez-benz-parked-on-a-lot-10430773/"
  },
  {
    title: "Driver request workflow",
    category: "Drivers",
    description: "After approval, a driver account can set availability, accept or decline requests, and update an accepted trip.",
    image: "/images/ride-transfer.webp",
    alt: "A driver and passenger travelling in a car; illustrative photography",
    photoCredit: "Holiday Extras / Unsplash",
    photoUrl: "https://unsplash.com/photos/man-and-woman-in-car-during-daytime-rfNyIluHPlo"
  },
  {
    title: "Nairobi route discovery",
    category: "Public transport",
    description: "The route planner uses illustrative sample listings only. It is not connected to operators or live vehicle information.",
    image: "/images/kenya-minibus.webp",
    alt: "A decorated Kenyan matatu in Nairobi",
    photoCredit: "MC G’Zay / Pexels",
    photoUrl: "https://www.pexels.com/photo/colorful-matatu-bus-with-football-art-in-nairobi-30661414/"
  }
];

export const faqs = [
  { question: "Is Moova Ride live?", answer: "No. This is a local prototype. Ride requests and driver status changes use the local database; live dispatch, maps and payments are not connected." },
  { question: "Are matatu routes live?", answer: "No. The route planner uses illustrative Nairobi samples and is not connected to transport operators." },
  { question: "Can I download a Moova app?", answer: "No app-store listing is available yet. The current experience is this website prototype." }
];

export const genericPageContent: Record<string, {
  title: string;
  eyebrow: string;
  description: string;
  points: string[];
  cta: string;
  icon: typeof Car;
}> = {
  about: {
    eyebrow: "About Moova",
    title: "A mobility technology company built for African movement.",
    description: "Moova Technologies Ltd. is prototyping a ride-hailing experience, with a small optional sample route planner. This website is not a live mobility service.",
    points: ["Ride request workflow", "Driver application and review", "Account-based dashboards", "Optional sample route discovery"],
    cta: "Explore Moova Ride",
    icon: Users
  },
  safety: {
    eyebrow: "Safety",
    title: "Know which safety controls are active.",
    description: "This prototype enforces account access, driver approval and server-side ride status transitions. Identity checks, emergency response, live location and payment integrations are not connected.",
    points: ["Driver tools require an approved driver account", "Ride history is limited to the signed-in rider", "Trip transitions are checked on the server", "Contact requests are stored locally"],
    cta: "View ride prototype",
    icon: ShieldCheck
  },
  "for-riders": {
    eyebrow: "For Riders",
    title: "Move through your city with less friction.",
    description: "Choose a prototype ride category, enter your destination and receive an indicative estimate based on the distance you enter.",
    points: ["Economy, Comfort, XL and Moto options", "Indicative distance-based fare", "Account-linked request history", "Sample Nairobi route discovery as an optional extra"],
    cta: "Request a prototype ride",
    icon: MapPin
  },
  "for-drivers": {
    eyebrow: "For Drivers",
    title: "Apply to use the driver prototype.",
    description: "A driver account can submit an application for admin review. If approved, the prototype provides availability and ride status controls; it does not provide earnings or payouts.",
    points: ["Driver application", "Admin review", "Availability controls", "Ride status updates"],
    cta: "Become a Driver",
    icon: SteeringWheel
  },
  business: {
    eyebrow: "For Businesses",
    title: "Corporate mobility, partnerships and future APIs.",
    description: "Business accounts and partner integrations are not available in this prototype. Use the contact form for a locally stored inquiry.",
    points: ["No corporate booking tools yet", "No public partner integrations", "Contact inquiries stored locally", "Future opportunities require review"],
    cta: "Contact Partnerships",
    icon: Briefcase
  },
  investors: {
    eyebrow: "Investors",
    title: "Building the future of mobility in Africa.",
    description: "Moova is positioned around technology, network effects, driver ecosystems, rider demand and sustainable African expansion.",
    points: ["Large mobility opportunity", "Data-driven operations", "Scalable rider-driver marketplace", "Sustainable mobility roadmap"],
    cta: "Investor Relations",
    icon: ChartLineUp
  },
  sustainability: {
    eyebrow: "Sustainability",
    title: "Moving Africa forward with cleaner, smarter mobility.",
    description: "Moova's roadmap looks toward electric mobility, better vehicle utilization, lower emissions and more efficient city movement.",
    points: ["Electric mobility roadmap", "Lower-emission trips", "Cleaner cities", "Smarter fleet utilization"],
    cta: "Our Commitment",
    icon: Leaf
  },
  careers: {
    eyebrow: "Careers",
    title: "Build what moves Africa.",
    description: "Moova has not published verified open roles through this prototype.",
    points: ["No open roles are listed", "No recruitment system is connected", "Contact inquiries are stored locally"],
    cta: "View Open Positions",
    icon: Users
  },
  support: {
    eyebrow: "Help / Support",
    title: "Support for riders, drivers and partners.",
    description: "This prototype has no staffed help desk or emergency-response service. The contact form stores a message locally for review.",
    points: ["Contact form stores a local message", "No emergency response service", "No live trip support", "Prototype account support only"],
    cta: "Contact Support",
    icon: Headset
  },
  privacy: {
    eyebrow: "Privacy Policy",
    title: "Privacy designed for trust.",
    description: "This prototype policy page outlines how Moova can present data collection, use, security and user rights before final legal review.",
    points: ["Transparent data use", "Security controls", "User rights", "Legal review placeholder"],
    cta: "Contact Privacy Team",
    icon: ShieldCheck
  },
  terms: {
    eyebrow: "Terms & Conditions",
    title: "Clear terms for a modern mobility platform.",
    description: "This prototype terms page structures rider, driver, payment, safety and platform-use terms for future legal completion.",
    points: ["Platform use", "Ride policies", "Payments", "Safety responsibilities"],
    cta: "Contact Legal",
    icon: Newspaper
  }
};
