import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Scaling Account Teams", "description": "The work includes flexible virtual account management support to handle increased workload, streamlined processes for account planning and renewal management.", "alternates": {"canonical": "https://virtualaccountmanager.com/services/account-team-scaling-solutions"}, "openGraph": {"images": ["https://virtualaccountmanager.com/service-photos/account-team-scaling-solutions.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="account-team-scaling-solutions")!; return <Landing s={s}/>}
