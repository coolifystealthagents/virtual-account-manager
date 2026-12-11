import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Virtual Account Manager Benefits", "description": "The work includes detailed overview of virtual account management benefits, comparison of virtual vs. full-time account management.", "alternates": {"canonical": "https://virtualaccountmanager.com/services/virtual-account-manager-advantages"}, "openGraph": {"images": ["https://virtualaccountmanager.com/service-photos/virtual-account-manager-advantages.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="virtual-account-manager-advantages")!; return <Landing s={s}/>}
