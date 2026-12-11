import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Task Delegation for Account Teams", "description": "The work includes identification and categorization of account management tasks, assignment of tasks to appropriate team members or virtual support.", "alternates": {"canonical": "https://virtualaccountmanager.com/services/account-management-task-delegation"}, "openGraph": {"images": ["https://virtualaccountmanager.com/service-photos/account-management-task-delegation.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="account-management-task-delegation")!; return <Landing s={s}/>}
