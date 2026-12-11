import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Customer Engagement Tracking", "description": "The work includes dashboards displaying engagement metrics, regular reports on customer interaction trends.", "alternates": {"canonical": "https://virtualaccountmanager.com/services/customer-engagement-monitoring"}, "openGraph": {"images": ["https://virtualaccountmanager.com/service-photos/customer-engagement-monitoring.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="customer-engagement-monitoring")!; return <Landing s={s}/>}
