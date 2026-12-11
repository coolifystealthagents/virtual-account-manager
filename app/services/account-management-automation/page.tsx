import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Account Management Task Automation", "description": "The work includes identification of repetitive account management tasks suitable for automation, overview of automation tools and software integrations.", "alternates": {"canonical": "https://virtualaccountmanager.com/services/account-management-automation"}, "openGraph": {"images": ["https://virtualaccountmanager.com/service-photos/account-management-automation.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="account-management-automation")!; return <Landing s={s}/>}
