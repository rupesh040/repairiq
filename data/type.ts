export interface NavLink {
  name: string;
  href: string;
  active?: boolean;
}

export interface HeaderVariant {
  logo: string;
  logoAlt: string;
  links: NavLink[];
  button: string;
  buttonHref: string;
}

export interface HeaderSection {
  variants: {
    NexOilGasHeader1?: HeaderVariant;
    RepairIQHeader1?: HeaderVariant;
    [key: string]: HeaderVariant | undefined;
  };
}

export interface BannerVariant {
  badge: string;
  headingPart1: string;
  headingHighlight: string;
  headingPart2: string;
  headingPart3: string;
  descriptionPrefix: string;
  descriptionBrand: string;
  descriptionSuffix: string;
  fullDescription?: string;
  image: string;
  imageAlt: string;
}

export interface BannerSection {
  variants: {
    NexOilGasBanner1?: BannerVariant;
    RepairIQBanner1?: BannerVariant;
    [key: string]: BannerVariant | undefined;
  };
}

export interface AboutVariant {
  badge: string;
  headingLine1: string;
  headingHighlight: string;
  headingLine2: string;
  description: string;
  missionBadge: string;
  missionQuote: string;
  image1: string;
  image1Alt: string;
  image2: string;
  image2Alt: string;
  image3: string;
  image3Alt: string;
}

export interface AboutSection {
  variants: {
    NexOilGasAbout1?: AboutVariant;
    RepairIQAbout1?: AboutVariant;
    [key: string]: AboutVariant | undefined;
  };
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
}

export interface ServicesVariant {
  badge: string;
  headingPart1: string;
  headingHighlight: string;
  headingPart2: string;
  subtitle: string;
  defaultOpenId: string;
  items: ServiceItem[];
}

export interface ServicesSection {
  variants: {
    NexOilGasServices1?: ServicesVariant;
    RepairIQServices1?: ServicesVariant;
    [key: string]: ServicesVariant | undefined;
  };
}

export type WhyChooseUsIcon = "technician" | "stopwatch" | "shield";

export interface WhyChooseUsItem {
  id: string;
  title: string;
  icon: WhyChooseUsIcon;
  image: string;
  imageAlt: string;
}

export interface WhyChooseUsVariant {
  badge: string;
  headingLine1: string;
  headingHighlight: string;
  headingLine2Suffix: string;
  description: string;
  items: WhyChooseUsItem[];
}

export interface WhyChooseUsSection {
  variants: {
    NexOilGasWhyChooseUs1?: WhyChooseUsVariant;
    RepairIQWhyChooseUs1?: WhyChooseUsVariant;
    [key: string]: WhyChooseUsVariant | undefined;
  };
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  image: string;
  imageAlt: string;
}

export interface TestimonialsVariant {
  badge: string;
  headingPart1: string;
  headingHighlight: string;
  headingPart2: string;
  subtitle: string;
  items: TestimonialItem[];
}

export interface TestimonialsSection {
  variants: {
    NexOilGasTestimonials1?: TestimonialsVariant;
    RepairIQTestimonials1?: TestimonialsVariant;
    [key: string]: TestimonialsVariant | undefined;
  };
}

export interface ContactChannelItem {
  label: string;
  href: string;
}

export interface ContactInfoCard {
  id: string;
  icon: "phone" | "email" | "address";
  title: string;
  items: ContactChannelItem[];
}

export interface ContactFormConfig {
  headerTitle: string;
  nameLabel: string;
  phoneLabel: string;
  emailLabel: string;
  dateLabel: string;
  deviceTypeLabel: string;
  deviceTypes: string[];
  serviceTypeLabel: string;
  serviceTypes: string[];
  messageLabel: string;
  messagePlaceholder: string;
  submitAriaLabel: string;
  successMessage: string;
}

export interface ContactVariant {
  badge: string;
  headingLine1: string;
  headingLine2Prefix: string;
  headingHighlight: string;
  description: string;
  infoCards: ContactInfoCard[];
  form: ContactFormConfig;
}

export interface ContactSection {
  variants: {
    NexOilGasContact1?: ContactVariant;
    RepairIQContact1?: ContactVariant;
    [key: string]: ContactVariant | undefined;
  };
}

export interface FooterLinkItem {
  name: string;
  href: string;
}

export interface FooterSocialItem {
  name: string;
  icon: "facebook" | "instagram" | "linkedin" | "youtube";
  href: string;
}

export interface FooterContactRow {
  id: string;
  icon: "phone" | "email" | "address";
  items: ContactChannelItem[];
}

export interface FooterVariant {
  logo: string;
  logoAlt: string;
  description: string;
  quickLinksTitle: string;
  quickLinks: FooterLinkItem[];
  supportTitle: string;
  supportLinks: FooterLinkItem[];
  contactTitle: string;
  contactRows: FooterContactRow[];
  copyright: string;
  social: FooterSocialItem[];
}

export interface FooterSection {
  variants: {
    NexOilGasFooter1?: FooterVariant;
    RepairIQFooter1?: FooterVariant;
    [key: string]: FooterVariant | undefined;
  };
}

export interface SectionMap {
  Header: HeaderSection;
  Banner?: BannerSection;
  About?: AboutSection;
  Services?: ServicesSection;
  WhyChooseUs?: WhyChooseUsSection;
  Testimonials?: TestimonialsSection;
  Contact?: ContactSection;
  Footer?: FooterSection;
  [key: string]: unknown;
}

export interface SiteConfiguration {
  sections: SectionMap;
  [key: string]: unknown;
}

export interface ContentData {
  NexOilGas?: SiteConfiguration;
  RepairIQ?: SiteConfiguration;
  [key: string]: unknown;
}
