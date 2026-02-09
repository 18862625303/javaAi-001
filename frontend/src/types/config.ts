// frontend/src/types/config.ts

// A generic interface for items that can be clicked
export interface ClickableItem {
  text: string;
  url: string;
  target?: '_blank' | '_self';
  color?: string;
  hoverColor?: string;
}

// Configuration for the CommonNavbar component
export interface NavbarConfig {
  logo: {
    url: string;
    alt?: string;
    width?: string;
    height?: string;
  };
  navLinks: ClickableItem[];
  backgroundColor?: string;
  activeColor?: string;
  isSticky?: boolean; // Controls if the navbar sticks to the top
}

// Configuration for the CommonBanner component
export interface BannerConfig {
  title: {
    text: string;
    color?: string;
    fontSize?: string;
    fontWeight?: string;
  };
  subtitle?: {
    text: string;
    color?: string;
    fontSize?: string;
  };
  backgroundImage?: string;
  backgroundColor?: string;
  height?: string; // e.g., '100vh', '500px'
  audio?: {
    url: string;
    autoplay?: boolean;
  };
  buttons?: ClickableItem[];
}

// Configuration for the CommonFooter component
export interface FooterConfig {
  backgroundColor?: string;
  textColor?: string;
  linkColor?: string;
  copyrightText: string;
  sections: {
    title: string;
    links: ClickableItem[];
  }[];
  socials?: {
    icon: string; // e.g., 'fab fa-github', or an SVG path
    url: string;
  }[];
  qrCodes?: {
    imageUrl: string;
    caption: string;
  }[];
}

// A union type for any possible component configuration
export type ComponentConfig = NavbarConfig | BannerConfig | FooterConfig;
