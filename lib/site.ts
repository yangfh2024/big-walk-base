import siteData from "@/content/site.json";

type NavigationItem = { label: string; href: string };

type SiteConfig = {
  siteName: string;
  siteMark: string;
  siteUrl: string;
  gameName: string;
  locale: string;
  publisher: string;
  platform: string;
  updatedAt: string;
  updatedAtLabel: string;
  indexingEnabled: boolean;
  defaultTitle: string;
  defaultDescription: string;
  tagline: string;
  footerDescription: string;
  legalNotice: string;
  officialSiteUrl: string;
  officialSiteLabel: string;
  navigation: NavigationItem[];
  featuredPaths: string[];
  hero: {
    title: string;
    imagePath: string;
    primaryActionLabel: string;
    primaryActionHref: string;
    secondaryActionLabel: string;
    secondaryActionHref: string;
  };
};

export const siteConfig = siteData as SiteConfig;

if (!/^https:\/\/[a-z0-9.-]+$/i.test(siteConfig.siteUrl)) {
  throw new Error(`siteUrl has invalid value: ${siteConfig.siteUrl}`);
}

if (!siteConfig.navigation.length) {
  throw new Error("navigation must contain at least one item");
}

export const siteName = siteConfig.siteName;
export const siteUrl = siteConfig.siteUrl;
export const updatedAt = siteConfig.updatedAt;
export const updatedAtLabel = siteConfig.updatedAtLabel;
export const primaryNavigation = siteConfig.navigation;

export function getSectionPath(section: string) {
  return primaryNavigation.find((item) => item.label === section)?.href;
}
