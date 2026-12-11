import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Virtual Account Manager Integration", "description": "The work includes assessment of existing software and integration needs, recommendations for compatible virtual account management tools.", "alternates": {"canonical": "https://virtualaccountmanager.com/services/virtual-account-manager-software-integration"}, "openGraph": {"images": ["https://virtualaccountmanager.com/service-photos/virtual-account-manager-software-integration.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="virtual-account-manager-software-integration")!; return <Landing s={s}/>}
