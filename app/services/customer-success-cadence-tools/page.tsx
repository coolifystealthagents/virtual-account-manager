import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Customer Success Operating Rhythm", "description": "The work includes implementation of structured customer success meeting cadences, regular follow-ups and progress tracking for customer success initiatives.", "alternates": {"canonical": "https://virtualaccountmanager.com/services/customer-success-cadence-tools"}, "openGraph": {"images": ["https://virtualaccountmanager.com/service-photos/customer-success-cadence-tools.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="customer-success-cadence-tools")!; return <Landing s={s}/>}
