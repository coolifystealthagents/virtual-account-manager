import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Account Management Workflow Optimization", "description": "The work includes assessment of current account management workflows, implementation of optimized workflow tools and processes.", "alternates": {"canonical": "https://virtualaccountmanager.com/services/account-management-workflow-tools"}, "openGraph": {"images": ["https://virtualaccountmanager.com/service-photos/account-management-workflow-tools.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="account-management-workflow-tools")!; return <Landing s={s}/>}
