import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Customer Success Reporting", "description": "The work includes customized customer success report templates, scheduled generation and delivery of reports.", "alternates": {"canonical": "https://virtualaccountmanager.com/services/customer-success-report-generation"}, "openGraph": {"images": ["https://virtualaccountmanager.com/service-photos/customer-success-report-generation.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="customer-success-report-generation")!; return <Landing s={s}/>}
