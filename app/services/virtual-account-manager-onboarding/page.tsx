import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Virtual Account Manager Onboarding", "description": "The work includes customized onboarding plan tailored to company needs, training sessions covering account management tools and processes.", "alternates": {"canonical": "https://virtualaccountmanager.com/services/virtual-account-manager-onboarding"}, "openGraph": {"images": ["https://virtualaccountmanager.com/service-photos/virtual-account-manager-onboarding.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="virtual-account-manager-onboarding")!; return <Landing s={s}/>}
