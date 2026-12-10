import type { ArticleSlug } from "./catalog";
import type { ArticleContent } from "./types";
import { aiWebsiteDesign } from "./ai-website-design";
import { chooseWebsiteDevelopmentCompany } from "./choose-website-development-company";
import { customWebsiteVsWordPress } from "./custom-website-vs-wordpress";
import { eventTicketingRequirements } from "./event-ticketing-requirements";
import { modernWebsiteDesignConversion } from "./modern-website-design-conversion";
import { reactVsTraditionalWebDevelopment } from "./react-vs-traditional-web-development";
import { shopifyVsCustomEcommerce } from "./shopify-vs-custom-ecommerce";
import { webApplicationDevelopmentGuide } from "./web-application-development-guide";
import { websiteDesignForSmallBusiness } from "./website-design-for-small-business";
import { websiteDevelopmentCost } from "./website-development-cost";
import { websiteRedesign } from "./website-redesign";

export const articleContent: Record<ArticleSlug, ArticleContent> = {
  "website-development-cost": websiteDevelopmentCost,
  "custom-website-vs-wordpress": customWebsiteVsWordPress,
  "event-ticketing-requirements": eventTicketingRequirements,
  "choose-website-development-company": chooseWebsiteDevelopmentCompany,
  "shopify-vs-custom-ecommerce": shopifyVsCustomEcommerce,
  "website-design-for-small-business": websiteDesignForSmallBusiness,
  "modern-website-design-conversion": modernWebsiteDesignConversion,
  "web-application-development-guide": webApplicationDevelopmentGuide,
  "ai-website-design": aiWebsiteDesign,
  "react-vs-traditional-web-development": reactVsTraditionalWebDevelopment,
  "website-redesign": websiteRedesign,
};
