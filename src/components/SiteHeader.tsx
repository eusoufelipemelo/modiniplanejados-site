import { siteConfig, WA_LINK } from "@/site.config";
import { SiteNav } from "./SiteNav";

export function SiteHeader() {
  return <SiteNav links={siteConfig.nav} contactHref={WA_LINK} />;
}
