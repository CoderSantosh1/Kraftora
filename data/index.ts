// Typed access to data/kraftora.json — components import from "@/data".
import raw from "@/data/kraftora.json";
import type { KraftoraData } from "@/data/kraftora.types";

const data = raw as KraftoraData;
const s = data.KraftoraPackaging.sections;

export const brand = s.Brand.variants.KraftoraBrand1;
export const header = s.Header.variants.KraftoraHeader1;
export const banner = s.Banner.variants.KraftoraBanner1;
export const about = s.AboutSection.variants.KraftoraAboutSection1;
export const productsSection = s.Products.variants.KraftoraProducts1;
export const processSection = s.Process.variants.KraftoraProcess1;
export const sustainability = s.Sustainability.variants.KraftoraSustainability1;
export const cta = s.CtaSection.variants.KraftoraCtaSection1;
export const gallery = s.Gallery.variants.KraftoraGallery1;
export const testimonial = s.Testimonial.variants.KraftoraTestimonial1;
export const contact = s.ContactPage.variants.KraftoraContactPage1;
export const footer = s.Footer.variants.KraftoraFooter1;

export default data;
