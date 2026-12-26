export interface SiteConfig {
  demoMode: boolean;
  brandName: string;
  currency: 'INR';
  demoNotice: string;
}

export const siteConfig: SiteConfig = {
  demoMode: true,
  brandName: 'Durva Claude Kitchen',
  currency: 'INR',
  demoNotice: 'Concept preview · Sample menu',
};
