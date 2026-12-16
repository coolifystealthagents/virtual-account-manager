"use client";
import {usePathname} from "next/navigation";
import Script from "next/script";
export default function Reader17(){
 const path=(usePathname()||"").replace(/\/$/,"");
 return ["/services/customer-meeting-support", "/services/relationship-record-management", "/services/renewal-coordination", "/services/portfolio-review-support", "/services/customer-request-coordination", "/services/account-planning-support", "/services/expansion-signal-support"].includes(path)?<><link rel="stylesheet" href="/service-media/guide17.css"/><Script src="/service-media/reader17.js" strategy="afterInteractive" /></>:null;
}
