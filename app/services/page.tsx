
import UnifiedServicesDirectory from './UnifiedServicesDirectory';
import {Catalog} from './ServiceCollection';
import Link from 'next/link';
import {site} from '@/lib/site';
import PageHero from '@/components/PageHero';
export const metadata={title:'Specialized support services',description:'Explore niche-specific remote support services for '+site.audience+'.',alternates:{canonical:'/services'}};
const icons=['◎','◇','◌','△','□','◫','↗'];
export default function Services(){return <><PageHero eyebrow="Virtual account management services" title="The support behind stronger customer relationships." copy="Choose focused support for account planning, renewals, meetings, customer requests, relationship records, and portfolio reviews." action="Talk through your workflow"/><UnifiedServicesDirectory/><section className="compact-cta"><div className="wrap"><h2>Not sure which service fits?</h2><p>We will help you identify the first repeatable workflow worth delegating.</p><Link className="cta cta-light" href="/contact-us">Book a free consultation →</Link></div></section><></></>}
function slug(s:string){return s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
