import { spreadsheetToWebApp } from "./spreadsheet-to-web-app";
import { startupMvpBuildVsBuy } from "./startup-mvp-build-vs-buy";
import { eventCheckInQrCodes } from "./event-check-in-qr-codes";
import { websiteEnquiryCrmIntegration } from "./website-enquiry-crm-integration";
import { b2bEcommerceQuoteRequest } from "./b2b-ecommerce-quote-request";
import { ecommerceInventorySync } from "./ecommerce-inventory-sync";
import { websiteContentBrief } from "./website-content-brief";
import { softwareProjectHandover } from "./software-project-handover";
import { aiDocumentProcessingPilot } from "./ai-document-processing-pilot";
import { appointmentBookingWebsite } from "./appointment-booking-website";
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

import { mvpDevelopmentCostIndia } from "./mvp-development-cost-india";
import { mvpLaunchChecklist } from "./mvp-launch-checklist";
import { softwareDevelopmentProposalChecklist } from "./software-development-proposal-checklist";
import { customerPortalRequirements } from "./customer-portal-requirements";
import { adminDashboardRequirements } from "./admin-dashboard-requirements";
import { apiIntegrationRequirements } from "./api-integration-requirements";
import { eventTicketingPlatformCost } from "./event-ticketing-platform-cost";
import { websiteMigrationSeoChecklist } from "./website-migration-seo-checklist";
import { websiteMaintenanceCostIndia } from "./website-maintenance-cost-india";
import { bilingualWebsiteDevelopmentDubai } from "./bilingual-website-development-dubai";
import { ecommerceLaunchChecklist } from "./ecommerce-launch-checklist";
import { workflowAutomationExamples } from "./workflow-automation-examples";

export const articleContent: Record<ArticleSlug, ArticleContent> = {
  "spreadsheet-to-web-app": spreadsheetToWebApp,
  "startup-mvp-build-vs-buy": startupMvpBuildVsBuy,
  "event-check-in-qr-codes": eventCheckInQrCodes,
  "website-enquiry-crm-integration": websiteEnquiryCrmIntegration,
  "b2b-ecommerce-quote-request": b2bEcommerceQuoteRequest,
  "ecommerce-inventory-sync": ecommerceInventorySync,
  "website-content-brief": websiteContentBrief,
  "software-project-handover": softwareProjectHandover,
  "ai-document-processing-pilot": aiDocumentProcessingPilot,
  "appointment-booking-website": appointmentBookingWebsite,
  "mvp-development-cost-india": mvpDevelopmentCostIndia,
  "mvp-launch-checklist": mvpLaunchChecklist,
  "software-development-proposal-checklist": softwareDevelopmentProposalChecklist,
  "customer-portal-requirements": customerPortalRequirements,
  "admin-dashboard-requirements": adminDashboardRequirements,
  "api-integration-requirements": apiIntegrationRequirements,
  "event-ticketing-platform-cost": eventTicketingPlatformCost,
  "website-migration-seo-checklist": websiteMigrationSeoChecklist,
  "website-maintenance-cost-india": websiteMaintenanceCostIndia,
  "bilingual-website-development-dubai": bilingualWebsiteDevelopmentDubai,
  "ecommerce-launch-checklist": ecommerceLaunchChecklist,
  "workflow-automation-examples": workflowAutomationExamples,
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
