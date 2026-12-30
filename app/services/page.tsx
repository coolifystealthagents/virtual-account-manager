import ServiceOverview from "./ServiceOverview";
import {site} from "@/lib/site";

export const metadata={title:'Specialized support services',description:'Explore niche-specific remote support services for '+site.audience+'.',alternates:{canonical:'/services'}};

export default function ServicesPage() {
  return <><span hidden data-typography-page="services" /><ServiceOverview/></>;
}
