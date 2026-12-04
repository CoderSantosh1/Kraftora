// Types for data/kraftora.json (kept next to the JSON in the data folder)
// Structure: KraftoraPackaging → sections → <Section> → variants → Kraftora<Section>1

/* ---------- shared ---------- */
export interface ImageRef {
  src: string;
  alt: string;
}

export interface LinkItem {
  id: string;
  label: string;
  href: string;
}

export interface Counter {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

/** Common heading used by most sections: "<titlePrefix> <titleHighlight>" */
export interface SectionHeadingData {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  text?: string;
}

/* ---------- sections ---------- */
export interface BrandData {
  name: string;
  siteTitle: string;
  description: string;
  logo: ImageRef;
  favicon: string;
}

export interface HeaderData {
  navItems: LinkItem[];
}

export interface BannerSlide {
  id: string;
  image: string;
  imagePosition: string;
  titleLine: string;
  titleHighlight: string;
  titleSuffix: string;
}

export interface BannerData {
  slideDuration: number;
  slides: BannerSlide[];
  marquee: string[];
}

export interface AboutFeature {
  id: string;
  title: string;
  image: string;
}

export interface AboutSectionData {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  collage: {
    mainImage: ImageRef;
    topImage: ImageRef;
    bottomImage: ImageRef;
    badgeText: string;
    badgeLogo: string;
    statCard: { value: number; suffix: string; label: string };
  };
  features: AboutFeature[];
  counters: Counter[];
}

export interface Product {
  id: string;
  title: string;
  text: string;
  image: string;
  hoverImage: string;
  tag: string;
}

export interface ProductsData extends SectionHeadingData {
  cta: { label: string; href: string };
  products: Product[];
}

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  text: string;
  image: string;
}

export interface ProcessData extends SectionHeadingData {
  steps: ProcessStep[];
}

export interface Pillar {
  id: string;
  icon: string;
  title: string;
  text: string;
  image: string;
}

export interface SustainabilityData extends SectionHeadingData {
  stats: Counter[];
  pillars: Pillar[];
  feature: { image: ImageRef; quote: string; author: string };
}

export interface CtaSectionData extends SectionHeadingData {
  image: string;
  button: { label: string; href: string };
}

export interface GalleryImage {
  id: string;
  photo: string;
  alt: string;
  width: number;
  height: number;
  /** Tailwind grid span classes, e.g. "sm:col-span-2 sm:row-span-2" */
  layout: string;
}

export interface GalleryData extends SectionHeadingData {
  images: GalleryImage[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  text: string;
  image: string;
  rating: number;
}

export interface TestimonialData extends SectionHeadingData {
  testimonials: TestimonialItem[];
}

export interface ContactInfo {
  id: string;
  label: string;
  value: string;
  /** tel: / mailto: link — makes the value clickable */
  href?: string;
}

export interface EnquiryForm {
  namePlaceholder: string;
  emailPlaceholder: string;
  phonePlaceholder: string;
  productPlaceholder: string;
  productOptions: string[];
  messagePlaceholder: string;
  submitLabel: string;
  successMessage: string;
}

export interface ContactPageData extends SectionHeadingData {
  info: ContactInfo[];
  enquiryForm: EnquiryForm;
}

export type SocialIcon = "facebook" | "instagram" | "linkedin";

export interface SocialLink {
  id: string;
  name: string;
  href: string;
  icon: SocialIcon;
}

export interface ContactLine {
  id: string;
  value: string;
  href?: string;
}

export interface FooterData {
  logo: string;
  brandName: string;
  about: string;
  socials: SocialLink[];
  quickLinksTitle: string;
  productsTitle: string;
  productsHref: string;
  contactTitle: string;
  contact: ContactLine[];
  copyright: string;
  poweredBy: { prefix: string; label: string; href: string };
  legalLinks: LinkItem[];
}

/* ---------- root ---------- */
type Variant<K extends string, T> = { variants: Record<K, T> };

export interface KraftoraSections {
  Brand: Variant<"KraftoraBrand1", BrandData>;
  Header: Variant<"KraftoraHeader1", HeaderData>;
  Banner: Variant<"KraftoraBanner1", BannerData>;
  AboutSection: Variant<"KraftoraAboutSection1", AboutSectionData>;
  Products: Variant<"KraftoraProducts1", ProductsData>;
  Process: Variant<"KraftoraProcess1", ProcessData>;
  Sustainability: Variant<"KraftoraSustainability1", SustainabilityData>;
  CtaSection: Variant<"KraftoraCtaSection1", CtaSectionData>;
  Gallery: Variant<"KraftoraGallery1", GalleryData>;
  Testimonial: Variant<"KraftoraTestimonial1", TestimonialData>;
  ContactPage: Variant<"KraftoraContactPage1", ContactPageData>;
  Footer: Variant<"KraftoraFooter1", FooterData>;
}

export interface KraftoraData {
  KraftoraPackaging: {
    templateComponents: string[];
    sections: KraftoraSections;
  };
}
