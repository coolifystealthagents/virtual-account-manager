import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Account Health Scoring", "description": "The work includes implementation of account health scoring framework, regular health score reports for each account.", "alternates": {"canonical": "https://virtualaccountmanager.com/services/account-health-score-tools"}, "openGraph": {"images": ["https://virtualaccountmanager.com/service-photos/account-health-score-tools.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="account-health-score-tools")!; return <Landing s={s}/>}
