import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Customer Follow-up Improvement", "description": "The work includes implementation of automated follow-up scheduling, creation of personalized follow-up templates.", "alternates": {"canonical": "https://virtualaccountmanager.com/services/customer-follow-up-automation"}, "openGraph": {"images": ["https://virtualaccountmanager.com/service-photos/customer-follow-up-automation.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="customer-follow-up-automation")!; return <Landing s={s}/>}
