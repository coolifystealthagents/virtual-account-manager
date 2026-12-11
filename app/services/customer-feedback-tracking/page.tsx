import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Customer Feedback Integration", "description": "The work includes systems to collect and organize customer feedback, analytics to identify trends and actionable insights.", "alternates": {"canonical": "https://virtualaccountmanager.com/services/customer-feedback-tracking"}, "openGraph": {"images": ["https://virtualaccountmanager.com/service-photos/customer-feedback-tracking.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="customer-feedback-tracking")!; return <Landing s={s}/>}
