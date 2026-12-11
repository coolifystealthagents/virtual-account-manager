import {Landing} from '../ServiceCollection';
import data from '../service-catalog.json';
export const metadata = {"title": "Customer Success Workflow Templates", "description": "The work includes collection of customizable customer success workflow templates, instructions for adapting templates to specific business needs.", "alternates": {"canonical": "https://virtualaccountmanager.com/services/customer-success-workflow-templates"}, "openGraph": {"images": ["https://virtualaccountmanager.com/service-photos/customer-success-workflow-templates.webp"]}};
export default function Page(){const s=data.find(x=>x.slug==="customer-success-workflow-templates")!; return <Landing s={s}/>}
