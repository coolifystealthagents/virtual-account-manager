import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Cross-team Communication Support", "description": "The work includes implementation of communication platforms tailored for account teams, training on effective cross-team communication practices.", "alternates": {"canonical": "https://virtualaccountmanager.com/services/account-team-communication-tools"}, "openGraph": {"images": ["https://virtualaccountmanager.com/service-photos/account-team-communication-tools.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="account-team-communication-tools")!; return <Landing s={s}/>}
