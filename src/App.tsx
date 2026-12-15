import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, ArrowUpRight, Globe2, Clock3, ShieldCheck, Headset, Menu, X, Plane, Ship, Truck, FileCheck2, PackageCheck, RotateCcw, Check, MapPin, Mail, Phone, Boxes, HeartPulse, Cpu, RadioTower, Factory, ShoppingBag, Cog, ChevronDown, Compass, BadgeCheck, CircleCheck, Send, Warehouse, Route as RouteIcon } from 'lucide-react';
import './styles.css';

gsap.registerPlugin(ScrollTrigger);

const COMPANY_EMAIL = 'Info@transyncglobaltechnologies.com';
const COMPANY_PHONE = '0335-5398777';

const slides = [
  { image: '/images/home-hero-ship.jpg', label: 'SEA FREIGHT & CUSTOMS CLEARANCE', title: <>End-to-end supply chain <em>excellence</em> worldwide.</>, body: 'IOR/EOR, customs brokerage, air freight and FCL & LCL sea freight — connecting your business to the world.', cta: 'Explore our services', icon: Ship },
  { image: '/images/home-hero-air.jpg', label: 'AIR FREIGHT & GLOBAL CONNECTIVITY', title: <>When timing matters, <em>we move fast.</em></>, body: 'Time-sensitive cargo gets a clear route, careful coordination and the attention it deserves.', cta: 'See how we work', icon: Plane },
  { image: '/images/home-hero-road.jpg', label: 'ROAD TRANSPORT & CROSS-BORDER', title: <>Every mile matters. <em>Every move counts.</em></>, body: 'From the first handover to the final destination, we keep your supply chain moving with confidence.', cta: 'Talk to our team', icon: Truck },
];

const serviceData = [
  { id: 'ior-eor', no: '01', title: 'IOR / EOR Solutions', category: 'Importer & Exporter of Record', image: '/images/service-ior-eor.jpg', Icon: FileCheck2, desc: 'Transync Global Technologies serves as a Global Importer and Exporter of Record, helping businesses import and export goods into markets where they may not have a legal entity. We support local compliance, duties and taxes, and the documentation required for cross-border operations.', bullets: ['Full customs compliance and documentation', 'Handling of duties, taxes and tariffs', 'Legal entity representation in 50+ countries', 'Smooth cross-border operations', 'Regulatory advisory and compliance support'] },
  { id: 'air-freight', no: '02', title: 'Air Freight Services', category: 'Fast & reliable air cargo', image: '/images/service-air-freight.jpg', Icon: Plane, desc: 'Our air freight services offer fast, reliable and cost-effective solutions for time-sensitive shipments across the globe. From small packages to charter cargo, we coordinate routes with airline partners to help shipments reach their destination on schedule.', bullets: ['Express and standard air freight options', 'Worldwide airline partner network', 'Cargo tracking and shipment visibility', 'Dangerous goods (DG) handling', 'Door-to-door delivery solutions'] },
  { id: 'sea-freight', no: '03', title: 'Sea Freight Services', category: 'FCL & LCL ocean freight', image: '/images/service-sea-freight.jpg', Icon: Ship, desc: 'We offer comprehensive sea freight services, including Full Container Load (FCL) and Less than Container Load (LCL) options. Our sea freight solutions include route planning, competitive rates and reliable schedules for a range of cargo requirements.', bullets: ['FCL and LCL options for different cargo types', 'Competitive ocean freight rates', 'Route planning and optimization', 'Reefer and specialized cargo handling', 'Port-to-port and door-to-door service'] },
  { id: 'customs-clearance', no: '04', title: 'Customs Clearance', category: 'Smooth & compliant clearance', image: '/images/service-customs.jpg', Icon: ShieldCheck, desc: 'Our customs clearance and brokerage services support the compliant movement of goods across international borders. We coordinate documentation, duties and compliance requirements to help reduce avoidable delays.', bullets: ['Import and export customs declarations', 'Tariff classification and HS code advisory', 'Duty and tax calculation and payment', 'Handling of restricted and controlled goods', 'Complete documentation management'] },
  { id: 'road-transport', no: '05', title: 'Road Transportation', category: 'Domestic & cross-border trucking', image: '/images/service-road-transport.jpg', Icon: Truck, desc: 'We provide safe and reliable road transportation for domestic and cross-border deliveries. From local distribution to long-haul routes, we coordinate transportation to suit cargo and delivery requirements.', bullets: ['Full Truck Load (FTL) and groupage (LTL)', 'Cross-border transportation to Afghanistan and CIS', 'Temperature-controlled transport options', 'Shipment tracking and coordination', 'Last-mile delivery solutions'] },
  { id: 'reverse-logistics', no: '06', title: 'Reverse Logistics', category: 'After-sales & returns management', image: '/images/service-reverse-logistics.jpg', Icon: RotateCcw, desc: 'Our reverse logistics services help businesses manage product returns, repairs and recycling. We coordinate after-sales flows to support customer satisfaction and manage the cost and impact of returns.', bullets: ['Product returns management and processing', 'Refurbishment and repair logistics', 'Warranty and after-sales support logistics', 'Environmentally compliant disposal', 'Cost-effective returns solutions'] },
];

const servicePages = [
  ...serviceData.map(item => ({ ...item, detailImage: `/images/detail-${item.id === 'ior-eor' ? 'ior-eor' : item.id === 'air-freight' ? 'air-freight' : item.id === 'sea-freight' ? 'sea-freight' : item.id === 'customs-clearance' ? 'customs' : item.id === 'road-transport' ? 'road-transport' : 'reverse-logistics'}.jpg` })),
  { id: 'warehousing', no: '07', title: 'Warehousing Solutions', category: 'Storage & inventory management', image: '/images/service-warehousing.jpg', detailImage: '/images/detail-warehousing.jpg', Icon: Warehouse, desc: 'Dedicated warehousing services help businesses manage inventory efficiently and keep products moving through the supply chain. Our service planning can include storage, inventory visibility and order handling based on your requirements.', bullets: ['Secure and managed storage facilities', 'Inventory management and stock monitoring', 'Pick-up, packing and order fulfillment', 'Labeling, packaging and repackaging', 'Short-term and long-term storage options', 'Inventory visibility and reporting'] },
  { id: 'distribution', no: '08', title: 'Distribution Solutions', category: 'Domestic & international delivery', image: '/images/service-distribution.jpg', detailImage: '/images/detail-distribution.jpg', Icon: Boxes, desc: 'Distribution solutions coordinate the movement of goods from storage to customers, retail locations or business partners. We help plan transportation, delivery and shipment updates around the needs of your operation.', bullets: ['Domestic and international distribution planning', 'Transportation and delivery management', 'Retail and wholesale distribution support', 'Last-mile delivery coordination', 'Shipment tracking and status updates', 'Distribution strategies tailored to business needs'] },
];

const serviceDetailIntros: Record<string, string> = {
  'ior-eor': 'For international transactions where the importer or exporter needs additional local support, IOR/EOR coordination can help clarify party responsibilities, documents and the practical steps required before goods move.',
  'air-freight': 'Air freight is a useful option when transit time is a priority or the cargo profile calls for a faster mode. We review shipment size, origin, destination and readiness before confirming available routing.',
  'sea-freight': 'Sea freight can suit planned cargo volumes and a range of shipment sizes. We help compare FCL and LCL planning, cargo readiness, sailing schedules and destination handoffs.',
  'customs-clearance': 'Clear shipment information helps brokers and importers prepare declarations and supporting paperwork. We coordinate the details early to help reduce avoidable document gaps.',
  'road-transport': 'Road transport links collection points, border handoffs and final delivery locations. Route feasibility and transit documents are checked for the shipment and current conditions.',
  'reverse-logistics': 'A reverse flow needs clear return reasons, product condition and next destination. We help businesses plan the movement of returned, repaired or recovered goods.',
  'warehousing': 'From receiving and storage to inventory monitoring and order preparation, warehousing support can be arranged around the space, handling and visibility your operation needs.',
  'distribution': 'Distribution connects stored goods with the next delivery point. We help align dispatch planning, delivery handoffs and shipment updates with your customer or business network.'
};

const industries = [
  { title: 'Healthcare', Icon: HeartPulse, copy: 'Careful coordination for medical, healthcare and pharmaceutical supply chains, where handling and timing matter.' },
  { title: 'Technology', Icon: Cpu, copy: 'Cross-border logistics support for electronics, IT equipment and technology businesses.' },
  { title: 'Telecom', Icon: RadioTower, copy: 'Reliable movement of network equipment and essential telecommunications infrastructure.' },
  { title: 'Manufacturing', Icon: Factory, copy: 'Freight and supply chain solutions for production inputs, components and finished goods.' },
  { title: 'Retail', Icon: ShoppingBag, copy: 'Practical shipping options for retail inventory, seasonal demand and replenishment cycles.' },
  { title: 'Industrial equipment', Icon: Cog, copy: 'Coordinated transport support for industrial machinery, specialist cargo and project shipments.' },
];

const markets = [
  { slug: 'pakistan', code: 'PK', name: 'Pakistan', image: '/images/market-pakistan.jpg', title: 'Freight & Logistics in Pakistan | Transync Global Technologies', description: 'Explore freight forwarding, customs clearance, air and sea freight, and supply chain support for shipments to and from Pakistan.', lead: 'A Karachi-based logistics partner for shipments moving between Pakistan and international markets.', intro: 'Transync Global Technologies is based in Karachi and supports businesses with freight forwarding, customs compliance, IOR/EOR coordination and transportation planning. We help customers organize the details of a shipment from origin to destination, then confirm suitable services and route availability for each enquiry.', focus: ['Karachi-based coordination for international shipments', 'Air and sea freight options selected around cargo and timing', 'Customs documentation and compliance coordination', 'Road transport planning for suitable regional movements'], checklist: ['Origin, destination and any inland delivery locations', 'Cargo description, dimensions and handling requirements', 'Commercial invoice, packing list and other available documents', 'Preferred shipping window and delivery expectations'] },
  { slug: 'usa', code: 'US', name: 'United States', image: '/images/market-usa.jpg', title: 'Freight Forwarding to & from the USA | Transync', description: 'Plan air and sea freight, customs documentation and IOR/EOR support for shipments involving the United States and Pakistan.', lead: 'Plan shipments between Pakistan and the United States with practical, mode-aware freight coordination.', intro: 'Transync helps businesses assess air and ocean freight options for cargo moving between Pakistan and the United States. The right plan depends on cargo dimensions, urgency, destination, delivery terms and current route availability. We coordinate the shipment details and help identify the documentation needed before dispatch.', focus: ['Air freight planning for urgent or higher-priority cargo', 'Sea freight options for planned and larger consignments', 'IOR/EOR and customs documentation coordination where applicable', 'Shipment visibility and delivery handoff planning'], checklist: ['US destination city and final delivery address', 'Cargo value, dimensions, weight and commodity description', 'Importer details and chosen delivery terms', 'Any product-specific permits or handling requirements to verify'] },
  { slug: 'uk', code: 'GB', name: 'United Kingdom', image: '/images/market-uk.jpg', title: 'Freight Forwarding to & from the UK | Transync', description: 'Coordinate air and sea freight, customs documents and cross-border logistics for shipments between Pakistan and the United Kingdom.', lead: 'A clearer freight plan for businesses moving goods between Pakistan and the United Kingdom.', intro: 'For UK-related shipments, Transync can help compare air and sea freight routes, coordinate shipment documentation and plan delivery handoffs. Requirements depend on the goods, route and parties involved, so we confirm current documentation and service availability against each shipment before it moves.', focus: ['Air and ocean freight coordination for UK-bound or outbound cargo', 'Customs documentation and shipment information checks', 'IOR/EOR support where the route and transaction require it', 'Delivery planning around the cargo and agreed terms'], checklist: ['UK collection or delivery postcode and shipment direction', 'Product description, value, weight and dimensions', 'Importer/exporter details and delivery terms', 'Any controlled-goods or special-handling questions to review'] },
  { slug: 'uae', code: 'AE', name: 'United Arab Emirates', image: '/images/market-uae.jpg', title: 'Freight & Logistics in the UAE | Transync Global Technologies', description: 'Explore air freight, sea freight and customs coordination for shipments between Pakistan and the United Arab Emirates.', lead: 'Connect Pakistan–UAE cargo movements with a plan built around route, timing and shipment requirements.', intro: 'Transync supports enquiries for shipments involving the UAE with air and sea freight planning, customs documentation coordination and transport handoff planning. Cargo routes and service options vary by origin, destination, shipment profile and current capacity; our team confirms the options when preparing a quote.', focus: ['Air and sea freight options for Pakistan–UAE movements', 'FCL and LCL planning for suitable ocean cargo', 'Customs documentation and importer/exporter details', 'Cross-border and onward delivery coordination when available'], checklist: ['Emirate and delivery location, in addition to port or airport', 'Cargo type, packing details and shipment size', 'Importer details and commercial documentation', 'Required delivery date and any onward transport needs'] },
  { slug: 'china', code: 'CN', name: 'China', image: '/images/market-china.jpg', title: 'Freight Forwarding to & from China | Transync', description: 'Plan supplier-origin freight, air and sea cargo, export documents and customs coordination for shipments involving China and Pakistan.', lead: 'Coordinate supplier collections and international freight planning for cargo involving China.', intro: 'China-related shipments often begin with supplier and pickup details. Transync helps customers bring origin information, cargo specifications, export documents and delivery requirements together before choosing an air or sea freight option. Route and service availability are confirmed for each request.', focus: ['Supplier pickup and origin coordination, subject to lane availability', 'Air freight for priority cargo and sea freight for planned volumes', 'FCL/LCL and cargo specification review', 'Export and destination customs documentation coordination'], checklist: ['Supplier address, pickup readiness and contact details', 'Commodity description, carton count and dimensions', 'Packing list, commercial invoice and export paperwork available', 'Destination, delivery terms and preferred arrival window'] },
  { slug: 'saudi-arabia', code: 'SA', name: 'Saudi Arabia', image: '/images/market-saudi-arabia.jpg', title: 'Freight & Logistics in Saudi Arabia | Transync', description: 'Coordinate freight forwarding, customs documentation and IOR/EOR enquiries for shipments between Pakistan and Saudi Arabia.', lead: 'Plan Pakistan–Saudi Arabia freight with attention to cargo, destination and documentation requirements.', intro: 'For shipments involving Saudi Arabia, Transync helps coordinate the freight plan and collect the information needed for a route-specific quote. The service choice and customs steps depend on commodity, shipment direction, importer details and current requirements, which should be checked before dispatch.', focus: ['Air and sea freight planning around cargo urgency and volume', 'Customs documentation and importer/exporter coordination', 'IOR/EOR enquiries where applicable to the transaction', 'Delivery handoff and onward transport planning'], checklist: ['Saudi destination city and delivery point', 'Clear commodity description, value, weight and dimensions', 'Importer details and relevant commercial documents', 'Product-specific approvals or handling conditions to verify'] },
  { slug: 'qatar', code: 'QA', name: 'Qatar', image: '/images/market-qatar.jpg', title: 'Freight Forwarding to Qatar | Transync Global Technologies', description: 'Plan air and sea freight, customs documents and delivery handoffs for shipments between Pakistan and Qatar.', lead: 'A route-aware freight plan for cargo moving between Pakistan and Qatar.', intro: 'Transync helps businesses prepare Qatar-related shipment enquiries with air and sea freight options, route details and document coordination. The best option depends on cargo size, urgency, destination and current carrier availability, so we review those details before confirming a plan.', focus: ['Air freight options for priority cargo and tighter schedules', 'Sea freight planning for suitable commercial shipments', 'Customs documentation and consignee coordination', 'Delivery handoff planning based on the final Qatar destination'], checklist: ['Qatar delivery city and final consignee details', 'Cargo type, dimensions, weight and declared value', 'Shipment direction and preferred shipping window', 'Available invoice, packing list and any product documents'] },
  { slug: 'oman', code: 'OM', name: 'Oman', image: '/images/market-oman.jpg', title: 'Freight & Logistics to Oman | Transync', description: 'Explore air, sea and suitable road freight planning for commercial shipments involving Pakistan and Oman.', lead: 'Coordinate cargo movements between Pakistan and Oman with route and handoff details checked up front.', intro: 'Oman enquiries can call for different combinations of air, ocean and inland transport. Transync helps bring together the shipment profile, origin, final delivery point and documentation so the team can assess suitable options and confirm availability for the requested lane.', focus: ['Air and ocean modes matched to shipment urgency and volume', 'FCL/LCL planning for eligible sea freight cargo', 'Customs documentation coordination for both shipment ends', 'Inland or cross-border handoffs when available for the route'], checklist: ['Origin and Omani delivery location, not only port or airport', 'Commodity, packing format, dimensions and weight', 'Consignee/importer details and delivery terms', 'Whether onward road movement or special handling is needed'] },
  { slug: 'bahrain', code: 'BH', name: 'Bahrain', image: '/images/market-bahrain.jpg', title: 'Freight Forwarding to Bahrain | Transync', description: 'Plan freight routes, shipment documents and delivery coordination for cargo involving Pakistan and Bahrain.', lead: 'Plan Bahrain-bound or outbound cargo around the actual delivery point and shipment profile.', intro: 'For Bahrain-related cargo, the destination handoff is an important part of the transport plan. Transync helps assess air or sea freight options and gather the shipment and consignee details needed to coordinate clearance and onward delivery arrangements, subject to route availability.', focus: ['Air freight planning for time-sensitive consignments', 'Sea freight choices for suitable cargo sizes and schedules', 'Consignee and customs document coordination', 'Final-delivery and handoff details for the destination'], checklist: ['Bahrain delivery address and receiving party contact', 'Cargo description, weight, dimensions and packing details', 'Required arrival window and shipment direction', 'Commercial documents and any product-specific requirements'] },
  { slug: 'kuwait', code: 'KW', name: 'Kuwait', image: '/images/market-kuwait.jpg', title: 'Freight Forwarding to Kuwait | Transync', description: 'Coordinate air and sea freight options, documentation and delivery planning for shipments to and from Kuwait.', lead: 'A shipment-specific approach for businesses moving cargo between Pakistan and Kuwait.', intro: 'Transync supports Kuwait freight enquiries by reviewing origin, destination, cargo details and timing before comparing available air and sea options. Documentation and import steps vary by goods and transaction, so they should be checked against the exact shipment before dispatch.', focus: ['Air freight choices for priority or compact cargo', 'Sea freight planning for larger or less time-sensitive loads', 'Customs paperwork and importer information checks', 'Delivery coordination based on the consignee’s location'], checklist: ['Kuwait destination and named importer or consignee', 'Full cargo description, dimensions, weight and value', 'Desired dispatch and delivery timing', 'Invoice, packing list and any special permits to verify'] },
  { slug: 'afghanistan', code: 'AF', name: 'Afghanistan', image: '/images/market-afghanistan.jpg', title: 'Freight & Road Transport to Afghanistan | Transync', description: 'Explore road transport, cross-border planning and freight documentation for shipments between Pakistan and Afghanistan.', lead: 'Cross-border shipment planning for Pakistan–Afghanistan cargo, subject to current route and border conditions.', intro: 'Transync’s Pakistan-based team can assess suitable road and freight options for cargo involving Afghanistan. Because cross-border movements depend on the exact corridor, border status, cargo and transit documents, route availability and requirements must be confirmed at the time of the enquiry.', focus: ['Road transport planning for suitable cross-border cargo', 'Transit and shipment-document coordination', 'Origin, border handoff and final-delivery planning', 'Air or sea legs combined with inland movement when suitable'], checklist: ['Collection point, intended crossing/corridor and delivery location', 'Commodity description, packing, weight and dimensions', 'Consignee/importer details and required transit paperwork', 'Preferred movement dates and any route constraints'] },
  { slug: 'kazakhstan', code: 'KZ', name: 'Kazakhstan', image: '/images/market-kazakhstan.jpg', title: 'Freight Forwarding to Kazakhstan | Transync', description: 'Plan multimodal cargo movements, inland handoffs and documentation for shipments involving Pakistan and Kazakhstan.', lead: 'Multimodal planning for cargo moving between Pakistan and Kazakhstan, a landlocked destination market.', intro: 'Shipments involving Kazakhstan require attention to inland movement and transit handoffs as well as the international freight leg. Transync helps assess cargo, origin, final delivery point and timing to compare suitable options; the route and transit requirements are confirmed for each consignment.', focus: ['Multimodal route assessment for a landlocked destination', 'Air options for priority cargo and sea-plus-inland options where suitable', 'Transit-document and handoff coordination', 'Delivery planning around the final inland destination'], checklist: ['Final city and delivery address in Kazakhstan', 'Cargo dimensions, weight, value and commodity description', 'Transit and consignee details available for the shipment', 'Target delivery window and tolerance for transit time'] },
  { slug: 'germany', code: 'DE', name: 'Germany', image: '/images/market-germany.jpg', title: 'Freight Forwarding to Germany | Transync', description: 'Coordinate air and sea freight, commercial documents and destination delivery for shipments between Pakistan and Germany.', lead: 'Organize Pakistan–Germany freight with a clear view of cargo, documents and final delivery.', intro: 'Transync helps businesses assess air or sea freight for Germany-related shipments and coordinate the information needed by the parties handling the cargo. Import and product requirements can depend on the goods and transaction; confirm the current documentation and destination arrangements before dispatch.', focus: ['Air freight for priority shipments and ocean options for planned cargo', 'Commercial document and cargo-data coordination', 'IOR/EOR enquiries where applicable to the transaction', 'Destination handoff and delivery planning'], checklist: ['German destination city and receiving party details', 'Precise product description, value, weight and dimensions', 'Importer details, delivery terms and commercial documents', 'Any EU or product-specific compliance questions to verify'] },
  { slug: 'singapore', code: 'SG', name: 'Singapore', image: '/images/market-singapore.jpg', title: 'Freight Forwarding to Singapore | Transync', description: 'Explore air and sea freight planning, documents and cargo handoffs for shipments involving Pakistan and Singapore.', lead: 'A practical freight plan for shipments connecting Pakistan with Singapore and onward destinations.', intro: 'For Singapore-related shipments, Transync helps compare air and ocean options based on urgency, cargo type and final destination. If cargo is moving onward beyond Singapore, include the onward location at the quotation stage so the route and handoffs can be assessed together.', focus: ['Air and ocean freight matched to cargo and timing', 'FCL/LCL planning where suitable for the shipment', 'Transit or onward-destination information coordination', 'Customs documents and consignee details checked before dispatch'], checklist: ['Confirm whether Singapore is the final destination or a transit point', 'Origin, consignee and any onward destination details', 'Cargo type, dimensions, weight and packing', 'Required dates and available commercial documents'] },
  { slug: 'canada', code: 'CA', name: 'Canada', image: '/images/market-canada.jpg', title: 'Freight Forwarding to Canada | Transync', description: 'Plan air and sea freight, customs documentation and inland delivery for shipments between Pakistan and Canada.', lead: 'Coordinate the international freight leg and destination handoff for cargo involving Canada.', intro: 'Canada’s distances can make the final delivery point as important as the port or airport. Transync helps compare air and sea freight possibilities and plan the shipment around cargo, timing and the destination city. Inland transport, customs and product requirements are confirmed for each quote.', focus: ['Air options for urgent cargo and ocean options for planned volumes', 'Destination-city and inland delivery planning', 'Customs and commercial documentation coordination', 'Cargo tracking and handoff visibility where available'], checklist: ['Canadian province, destination city and delivery postal code', 'Commodity details, weight, dimensions and shipment value', 'Importer information and preferred delivery terms', 'Desired delivery window and any product-specific documents'] },
  { slug: 'australia', code: 'AU', name: 'Australia', image: '/images/market-australia.jpg', title: 'Freight Forwarding to Australia | Transync', description: 'Coordinate air or sea freight, shipment documentation and destination delivery planning for cargo involving Australia.', lead: 'Plan Australia-bound or outbound cargo with distance, mode and destination details in view.', intro: 'For Australia-related shipments, the choice between air and sea freight depends on urgency, cargo profile and delivery location. Transync helps organize the shipment information and coordinate a route enquiry. Import documentation and any goods-specific conditions should be verified before cargo is accepted for dispatch.', focus: ['Air freight for urgent or compact cargo', 'Ocean freight planning for suitable commercial volumes', 'Importer, customs-document and destination coordination', 'Product-specific handling or entry requirements to verify'], checklist: ['Australian state, destination city and final delivery location', 'Exact goods description, packing, dimensions and weight', 'Importer details and commercial paperwork', 'Any product-specific approvals or handling requirements'] },
];

function Seo({ title, description, image = '/images/home-hero-ship.jpg', type = 'website', noindex = false, schema }: { title: string; description: string; image?: string; type?: string; noindex?: boolean; schema?: Record<string, unknown> | Record<string, unknown>[] }) {
  const { pathname } = useLocation();
  useEffect(() => {
    const siteUrl = 'https://transyncglobaltechnologies.com';
    const url = `${siteUrl}${pathname}`;
    const fullImage = image.startsWith('http') ? image : `${siteUrl}${image}`;
    document.title = title;
    const setMeta = (selector: string, attr: string, key: string, value: string) => {
      let node = document.querySelector<HTMLMetaElement>(selector);
      if (!node) { node = document.createElement('meta'); node.setAttribute(attr, key); document.head.appendChild(node); }
      node.setAttribute('content', value);
    };
    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[name="robots"]', 'name', 'robots', noindex ? 'noindex,nofollow' : 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1');
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:type"]', 'property', 'og:type', type);
    setMeta('meta[property="og:image"]', 'property', 'og:image', fullImage);
    setMeta('meta[property="og:url"]', 'property', 'og:url', url);
    setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'Transync Global Technologies');
    setMeta('meta[property="og:locale"]', 'property', 'og:locale', 'en_US');
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', fullImage);
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
    canonical.href = url;

    document.querySelectorAll('link[data-market-hreflang="true"]').forEach(node => node.remove());
    const marketMatch = pathname.match(/^\/markets\/([^/]+)\/?$/);
    if (marketMatch && markets.some(item => item.slug === marketMatch[1])) {
      markets.forEach(item => {
        const alternate = document.createElement('link');
        alternate.rel = 'alternate'; alternate.hreflang = `en-${item.code}`;
        alternate.href = `${siteUrl}/markets/${item.slug}`;
        alternate.dataset.marketHreflang = 'true'; document.head.appendChild(alternate);
      });
      const fallback = document.createElement('link');
      fallback.rel = 'alternate'; fallback.hreflang = 'x-default';
      fallback.href = `${siteUrl}/markets`;
      fallback.dataset.marketHreflang = 'true'; document.head.appendChild(fallback);
    }

    const orgId = `${siteUrl}/#organization`;
    const websiteId = `${siteUrl}/#website`;
    const graph: Record<string, unknown>[] = [
      {
        '@type': 'Organization',
        '@id': orgId,
        name: 'Transync Global Technologies',
        url: `${siteUrl}/`,
        logo: { '@type': 'ImageObject', url: `${siteUrl}/images/transync-logo.svg` },
        image: `${siteUrl}/images/home-hero-ship.jpg`,
        description: 'Freight forwarding, customs brokerage and supply chain solutions from Pakistan to the world.',
        email: COMPANY_EMAIL,
        telephone: '+92 335 5398777',
        address: { '@type': 'PostalAddress', streetAddress: 'Office No. 121, Business Avenue', addressLocality: 'Karachi', addressCountry: 'PK' },
        areaServed: 'Worldwide',
        contactPoint: [{ '@type': 'ContactPoint', telephone: '+92 335 5398777', email: COMPANY_EMAIL, contactType: 'customer service', areaServed: 'Worldwide', availableLanguage: ['en'] }]
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: `${siteUrl}/`,
        name: 'Transync Global Technologies',
        publisher: { '@id': orgId },
        inLanguage: 'en'
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: title,
        description,
        isPartOf: { '@id': websiteId },
        about: { '@id': orgId },
        inLanguage: 'en'
      }
    ];
    const pathParts = pathname.split('/').filter(Boolean);
    if (pathParts.length > 0) {
      const labels: Record<string, string> = { about: 'About Us', services: 'Services', industries: 'Industries', markets: 'Markets', contact: 'Contact', quote: 'Get a Quote' };
      const items = [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` }];
      let acc = '';
      pathParts.forEach((part, i) => {
        acc += '/' + part;
        const svc = servicePages.find(s => s.id === part);
        const mkt = markets.find(m => m.slug === part);
        const name = labels[part] || svc?.title || mkt?.name || part.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
        items.push({ '@type': 'ListItem', position: i + 2, name, item: `${siteUrl}${acc}` });
      });
      graph.push({ '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: items });
    }
    const extra = schema ? (Array.isArray(schema) ? schema : [schema]) : [];
    extra.forEach(item => graph.push(item));

    let script = document.querySelector<HTMLScriptElement>('#transync-seo-schema');
    if (!script) { script = document.createElement('script'); script.id = 'transync-seo-schema'; script.type = 'application/ld+json'; document.head.appendChild(script); }
    script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  }, [title, description, image, pathname, type, noindex, JSON.stringify(schema)]);
  return null;
}

function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); setServicesOpen(false); }, [pathname]);
  const links = [
    { to: '/', label: 'Home', end: true },
    { to: '/about', label: 'About' },
  ];
  const closeNav = () => { setOpen(false); setServicesOpen(false); };
  return <>
    <div className="top-banner"><div className="site-container top-banner-inner"><span><Globe2 size={14}/> Freight forwarding, customs clearance & supply chain solutions — connected from Pakistan to the world.</span><Link to="/quote">Plan your shipment <ArrowUpRight size={14}/></Link></div></div>
    <div className="topline"><div className="site-container top-inner"><div className="top-left"><MapPin size={13}/><span>Karachi, Pakistan</span><i/> <span>Globally connected. Locally supported.</span></div><div className="top-right"><a href={`mailto:${COMPANY_EMAIL}`}><Mail size={13}/> {COMPANY_EMAIL}</a></div></div></div>
    <a className="skip-link" href="#main-content">Skip to content</a><header className="site-header"><div className="site-container nav-wrap">
      <Link to="/" className="brand" aria-label="Transync Global Technologies home"><img decoding="async" src="/images/transync-logo.svg" alt="Transync Global Technologies - Globally Connected" width="235" height="70" /></Link>
      <button className="menu-toggle" onClick={() => setOpen(v => !v)} aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
      <nav className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">{links.map(link => <NavLink key={link.to} to={link.to} end={link.end} onClick={closeNav}>{link.label}</NavLink>)}<div className={`nav-dropdown ${servicesOpen ? 'is-open' : ''}`}><button className="nav-dropdown-trigger" type="button" aria-expanded={servicesOpen} aria-haspopup="true" onClick={() => setServicesOpen(value => !value)}>Service <ChevronDown size={14}/></button><div className="nav-dropdown-menu"><Link className="dropdown-all" to="/services" onClick={closeNav}>All Services <ArrowRight size={15}/></Link>{servicePages.map(({id,title,Icon})=><Link className="dropdown-item" to={`/services/${id}`} key={id} onClick={closeNav}><Icon size={16}/><span>{title}</span><ArrowUpRight size={13}/></Link>) }</div></div><NavLink className="main-nav-plain" to="/industries" onClick={closeNav}>Industry</NavLink><NavLink className="main-nav-plain" to="/markets" onClick={closeNav}>Markets</NavLink><NavLink className="main-nav-plain" to="/contact" onClick={closeNav}>Contact</NavLink><NavLink className="nav-contact" to="/quote" onClick={closeNav}>Get a Quote <ArrowUpRight size={16}/></NavLink></nav>
    </div></header>
  </>;
}

function PreFooterCTA() {
  return <section className="pre-footer-cta" aria-label="Get started with Transync">
    <div className="site-container pre-footer-inner">
      <div className="pre-footer-copy">
        <span className="eyebrow"><i/> LET'S WORK TOGETHER</span>
        <h2>Ready to move your cargo <em>with confidence?</em></h2>
        <p>From a single shipment to end-to-end supply chain support, our team is here to help you plan the right route.</p>
      </div>
      <div className="pre-footer-actions">
        <Link to="/quote" className="btn btn-primary">Get a Free Quote <ArrowUpRight size={18}/></Link>
        <a href={`mailto:${COMPANY_EMAIL}`} className="pre-footer-mail"><Mail size={16}/> {COMPANY_EMAIL}</a>
      </div>
    </div>
  </section>;
}

function SiteFooter() {
  const year = new Date().getFullYear();
  return <footer className="site-footer">
    <PreFooterCTA/>
    <div className="site-container footer-main">
      <div className="footer-about">
        <Link to="/" className="footer-logo" aria-label="Transync Global Technologies home"><img decoding="async" src="/images/transync-logo.svg" alt="Transync Global Technologies" width="210" height="64" /></Link>
        <p>Transync Global Technologies delivers freight forwarding, customs clearance, and end-to-end supply chain solutions — connecting businesses from Pakistan to the world.</p>
        <div className="footer-social-row">
          <span className="footer-tag"><Globe2 size={15}/> Globally Connected</span>
        </div>
      </div>

      <div className="footer-column">
        <span className="footer-heading">Company</span>
        <Link to="/about">About Us</Link>
        <Link to="/services">Our Services</Link>
        <Link to="/industries">Industries</Link>
        <Link to="/markets">Markets</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/quote">Get a Quote</Link>
      </div>

      <div className="footer-column">
        <span className="footer-heading">Services</span>
        <Link to="/services/ior-eor">IOR / EOR Solutions</Link>
        <Link to="/services/air-freight">Air Freight</Link>
        <Link to="/services/sea-freight">Sea Freight</Link>
        <Link to="/services/customs-clearance">Customs Clearance</Link>
        <Link to="/services/road-transport">Road Transportation</Link>
        <Link to="/services/warehousing">Warehousing</Link>
        <Link to="/services/distribution">Distribution</Link>
      </div>

      <div className="footer-column footer-contact">
        <span className="footer-heading">Get in Touch</span>
        <div className="footer-contact-item"><MapPin size={18}/><span>Office No. 121, Business Avenue,<br/>Karachi, Pakistan</span></div>
        <a className="footer-contact-item" href={`mailto:${COMPANY_EMAIL}`}><Mail size={18}/><span>{COMPANY_EMAIL}</span></a>
        <a className="footer-contact-item" href={`tel:+92${COMPANY_PHONE.replace(/\D/g, '').replace(/^0/, '')}`}><Phone size={18}/><span>{COMPANY_PHONE}</span></a>
        <div className="footer-contact-item"><Clock3 size={18}/><span>Mon – Fri: 9:00 AM – 6:00 PM<br/><small>Sat: 10:00 AM – 2:00 PM</small></span></div>
      </div>
    </div>

    <div className="footer-bottom-wrap">
      <div className="site-container footer-bottom">
        <span>© {year} Transync Global Technologies. All rights reserved.</span>
        <div className="footer-bottom-links">
          <Link to="/services">Services</Link>
          <Link to="/markets">Markets</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </div>
  </footer>;
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) { const id = window.setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120); return () => window.clearTimeout(id); }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);
  return null;
}

function RouteMotion() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.page-enter', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: .55, ease: 'power2.out', clearProps: 'all' });
      gsap.utils.toArray<HTMLElement>('.reveal').forEach(el => gsap.fromTo(el, { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .75, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
    });
    return () => ctx.revert();
  }, [pathname]);
  return null;
}

function HomeHero() {
  const [active, setActive] = useState(0);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const slide = slides[active];
  useEffect(() => {
    slides.forEach(item => { const preload = new Image(); preload.src = item.image; });
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setActive(index => (index + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, []);
  useLayoutEffect(() => {
    imageRefs.current.forEach((el, index) => {
      if (!el) return;
      if (index === active) gsap.fromTo(el, { autoAlpha: 0, scale: 1.045 }, { autoAlpha: 1, scale: 1, duration: 1.15, ease: 'power2.out' });
      else gsap.set(el, { autoAlpha: 0, scale: 1.03 });
    });
    gsap.fromTo('.hero-copy-animate', { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .65, stagger: .08, ease: 'power2.out', clearProps: 'transform' });
  }, [active]);
  const ActiveIcon = slide.icon;
  return <section className="home-hero" id="top"><div className="hero-photo-stack" aria-hidden="true">{slides.map((item, index) => <div ref={el => { imageRefs.current[index] = el; }} className="hero-photo" key={item.image} style={{ backgroundImage: `url(${item.image})` }}/>)}</div><div className="hero-overlay"/><div className="hero-grid-glow"/>
    <div className="site-container hero-layout"><div className="hero-copy-block"><div className="hero-kicker hero-copy-animate"><span className="hero-kicker-line"/>{slide.label}</div><h1 className="hero-heading hero-copy-animate" key={`title-${active}`}>{slide.title}</h1><p className="hero-description hero-copy-animate" key={`body-${active}`}>{slide.body}</p><div className="hero-actions hero-copy-animate"><Link to="/services" className="btn btn-primary">{slide.cta}<ArrowUpRight size={17}/></Link><Link to="/about" className="btn btn-ghost">Discover Transync <ArrowRight size={16}/></Link></div><div className="hero-trust-row hero-copy-animate"><div className="trust-avatar"><Globe2 size={17}/></div><div><strong>From Pakistan to the world</strong><span>One connected logistics partner</span></div><span className="hero-trust-divider"/><div className="hero-stat"><b>50<span>+</span></b><small>countries served</small></div></div></div>
      <div className="hero-side hero-copy-animate"><div className="hero-side-top"><span><ActiveIcon size={16}/> GLOBAL FREIGHT NETWORK</span><span>0{active + 1} <i>/ 03</i></span></div><div className="hero-route-card"><div className="route-card-icon"><RouteIcon size={18}/></div><div><small>BUILT AROUND YOUR ROUTE</small><strong>Smart moves. Clear communication.</strong></div><ArrowUpRight size={18}/></div><span className="hero-vertical-label">TRANSYNC GLOBAL TECHNOLOGIES</span></div>
    </div><div className="hero-bottom site-container"><div className="hero-scroll"><a href="#home-intro"><ArrowDown size={14}/> SCROLL TO EXPLORE</a><span/></div><div className="hero-controls"><div className="hero-dots" role="tablist" aria-label="Choose hero slide">{slides.map((item, index) => <button key={item.image} onClick={() => setActive(index)} className={active === index ? 'hero-dot active' : 'hero-dot'} aria-label={`Show ${item.label.toLowerCase()} slide`} aria-selected={active === index}><span>0{index + 1}</span></button>)}</div><button className="hero-next" onClick={() => setActive(index => (index + 1) % slides.length)} aria-label="Next hero slide"><ArrowRight size={17}/></button></div></div>
  </section>;
}

function HomePage() {
  const homeServices = [
    { no: '01', title: 'IOR / EOR Solutions', text: 'Global Importer and Exporter of Record support for compliant, smoother market entry.', image: '/images/ior.jpg', Icon: FileCheck2, label: 'Trade compliance' },
    { no: '02', title: 'Air Freight Services', text: 'Fast, reliable air freight coordination for time-sensitive shipments.', image: '/images/air.jpg', Icon: Plane, label: 'Time-sensitive cargo' },
    { no: '03', title: 'Sea Freight Services', text: 'FCL and LCL options with route planning for cargo of every scale.', image: '/images/sea.jpg', Icon: Ship, label: 'FCL · LCL' },
    { no: '04', title: 'Customs Clearance', text: 'Brokerage and documentation support for compliant cargo movement.', image: '/images/customs.jpg', Icon: ShieldCheck, label: 'Border to border' },
    { no: '05', title: 'Road Transportation', text: 'Domestic and cross-border road freight to keep deliveries connected.', image: '/images/road.jpg', Icon: Truck, label: 'On the move' },
    { no: '06', title: 'Reverse Logistics', text: 'Returns and reverse-flow support for a more complete supply chain.', image: '/images/reverse.jpg', Icon: RotateCcw, label: 'Returns support' },
  ];
  const whyItems = [
    ['01', 'Global Network', 'Strong global presence across major countries and trade routes.'],
    ['02', 'Expert Team', 'Experienced professionals committed to delivering excellence.'],
    ['03', 'End-to-End Solutions', 'Freight, brokerage and supply chain support under one roof.'],
    ['04', 'Regulatory Compliance', 'Local knowledge and international trade compliance.'],
    ['05', 'Secure Operations', 'Careful processes and coordination to protect cargo.'],
    ['06', 'Competitive Pricing', 'Cost-effective solutions without compromising on quality.'],
  ];
  const sectors = ['Healthcare', 'Technology', 'Telecom', 'Manufacturing', 'Retail', 'Industrial Equipment'];
  return <><Seo title="Transync Global Technologies | Freight & Logistics in Pakistan" description="Transync Global Technologies provides freight forwarding, customs clearance, air and sea freight, IOR/EOR, road transport and supply chain solutions from Pakistan to 50+ countries." image="/images/home-hero-ship.jpg"/><main id="main-content" className="page-enter homepage-original">
    <HomeHero/>
    <section className="home-original-proof"><div className="site-container home-proof-grid"><div className="home-proof-intro reveal"><span className="eyebrow"><i/> THE TRANSYNC DIFFERENCE</span><h2>Good logistics is<br/>a <em>great advantage.</em></h2></div><div className="home-proof-item reveal"><Globe2/><strong>Global Coverage</strong><span>Serving 50+ countries worldwide</span></div><div className="home-proof-item reveal"><Clock3/><strong>On-Time Delivery</strong><span>Reliable delivery you can trust</span></div><div className="home-proof-item reveal"><ShieldCheck/><strong>Customs Expertise</strong><span>Smooth, compliant clearance</span></div><div className="home-proof-item reveal"><Headset/><strong>24/7 Support</strong><span>Here when you need us</span></div></div></section>

    <section className="home-original-about section-pad" id="home-about"><div className="site-container home-about-grid"><div className="home-about-photo reveal"><img decoding="async" src="/images/home-about.jpg" alt="Transync logistics and supply chain operations" loading="lazy"/><div className="home-photo-badge"><span>BUILT AROUND</span><strong>Your business.</strong><i/><small>Efficiency · Excellence · Expertise</small></div><span className="home-photo-index">01 / ABOUT TRANSYNC</span></div><div className="home-about-copy reveal"><span className="eyebrow"><i/> WHO WE ARE</span><h2>Logistics that works <em>as hard as you do.</em></h2><p>Transync Global Technologies was founded with a vision to deliver comprehensive logistics and supply chain solutions to businesses worldwide. From freight forwarding and customs brokerage to specialized transportation and trade compliance, we help organizations move goods safely, efficiently and cost-effectively.</p><p>Our proficient team handles all kinds of consignments with care and in full compliance with national and international requirements.</p><Link className="inline-link" to="/about">More about Transync <ArrowRight size={16}/></Link><div className="home-signature"><span>T</span><div><strong>Globally connected</strong><small>Since day one, built on trust.</small></div></div></div></div></section>

    <section className="home-original-services section-pad" id="home-services"><div className="site-container"><div className="home-section-head reveal"><div><span className="eyebrow"><i/> WHAT WE DO</span><h2>One partner. <em>Every mile.</em></h2></div><div><p>End-to-end services tailored to your business needs — and the routes that get you there.</p><Link className="inline-link" to="/services">Explore all services <ArrowRight size={16}/></Link></div></div><div className="home-original-service-grid">{homeServices.map(({no,title,text,image,Icon,label})=><article className="home-original-service reveal" key={no}><Link to={`/services/${serviceData.find(s=>s.no===no)?.id || 'ior-eor'}`} className="home-service-image"><img decoding="async" src={image} alt={`${title} logistics`} loading="lazy"/><span className="home-service-no">{no}</span><span className="home-service-arrow"><ArrowUpRight size={18}/></span><span className="home-service-label"><Icon size={13}/>{label}</span></Link><div className="home-service-copy"><h3>{title}</h3><p>{text}</p></div></article>)}</div></div></section>

    <section className="home-original-why" id="home-why"><div className="site-container home-why-grid"><div className="home-why-main reveal"><span className="eyebrow eyebrow-light"><i/> WHY CHOOSE US</span><h2>Your trusted partner,<br/><em>wherever you go.</em></h2><p>We combine expertise, technology and a global network to deliver secure, efficient and cost-effective logistics solutions that keep your business moving.</p><Link className="btn btn-light" to="/contact">Let's move forward <ArrowUpRight size={17}/></Link><div className="home-why-stamp"><Globe2 size={22}/><span>CONNECTED<br/><strong>WORLDWIDE</strong></span></div></div><div className="home-why-list">{whyItems.map(([no,title,text])=><div className="home-why-item reveal" key={no}><span>{no}</span><div><h3>{title}</h3><p>{text}</p></div><Check size={16}/></div>)}</div></div></section>

    <section className="home-original-mission section-pad"><div className="site-container"><div className="home-mission-heading reveal"><span className="eyebrow"><i/> OUR NORTH STAR</span><h2>Purpose in every <em>shipment.</em></h2></div><div className="home-mission-grid"><article className="home-mission-card reveal"><div className="home-mission-icon"><PackageCheck size={20}/></div><span>OUR MISSION</span><h3>Make complex feel simple.</h3><p>To deliver highly customized freight forwarding and project-based supply chain solutions, thoughtfully designed around each client’s needs.</p><small>01 — MISSION</small></article><article className="home-mission-card home-mission-blue reveal"><div className="home-mission-icon"><Globe2 size={20}/></div><span>OUR VISION</span><h3>Connect every corner.</h3><p>To provide a comprehensive range of logistics services to and from Pakistan, and to landlocked nations including Afghanistan and CIS countries.</p><small>02 — VISION</small></article></div></div></section>

    <section className="home-original-industries section-pad" id="home-industries"><div className="site-container home-industries-grid"><div className="home-industries-heading reveal"><span className="eyebrow"><i/> INDUSTRIES WE SERVE</span><h2>Built for the way<br/><em>you do business.</em></h2><p>Specialized logistics solutions shaped around your industry’s unique demands.</p><Link className="inline-link" to="/industries">See industries we serve <ArrowRight size={16}/></Link></div><div className="home-sector-list reveal">{sectors.map((sector,i)=><Link className="home-sector-row" to={`/industries#${sector.toLowerCase().replace(/ /g,'-')}`} key={sector}><span>0{i+1}</span><strong>{sector}</strong><ArrowUpRight size={17}/></Link>)}</div></div></section>

    <section className="home-original-contact"><div className="site-container home-contact-panel"><div className="home-contact-copy reveal"><span className="eyebrow eyebrow-light"><i/> READY WHEN YOU ARE</span><h2>Let’s get your<br/><em>world moving.</em></h2><p>Tell us where you need to go. Our team will help find the right route, service and solution.</p><Link to="/contact" className="btn btn-light">Start a conversation <ArrowUpRight size={17}/></Link></div><div className="home-contact-details reveal"><Link to="/contact"><span><Mail size={17}/></span><div><small>EMAIL OUR TEAM</small><strong>{COMPANY_EMAIL}</strong></div><ArrowUpRight size={16}/></Link><Link to="/contact"><span><Phone size={17}/></span><div><small>CALL US</small><strong>{COMPANY_PHONE}</strong></div><ArrowUpRight size={16}/></Link><div className="home-contact-address"><MapPin size={16}/><span>Karachi, Pakistan<small>Connecting you to the world.</small></span></div><div className="home-contact-motto"><Globe2 size={31}/><span>Smart logistics.<br/><b>Human connection.</b></span></div></div></div></section>
  </main></>;
}

function PageHero({ label, title, text, image, variant = '' }: { label: string; title: ReactNode; text: string; image: string; variant?: string }) {
  return <section className={`inner-hero ${variant}`}><div className="inner-hero-image" style={{ backgroundImage: `url(${image})` }}/><div className="inner-hero-overlay"/><div className="site-container inner-hero-content"><div className="breadcrumb"><Link to="/">Home</Link><span>/</span><span>{label}</span></div><span className="eyebrow eyebrow-light"><i/> {label.toUpperCase()}</span><h1>{title}</h1><p>{text}</p></div></section>;
}

function AboutPage() {
  const credentials = [
    'Licensed and certified international freight forwarder',
    'End-to-end supply chain management under one roof',
    'Specialized IOR/EOR compliance for complex markets',
    'Experienced team with deep industry knowledge',
  ];
  const coreValues = [
    ['Excellence', 'We strive for high standards in every shipment, every process and every client interaction.'],
    ['Integrity', 'We work transparently and honestly to build trust with clients, partners and regulators.'],
    ['Innovation', 'We use modern technology and intelligent systems to support supply chain optimization.'],
    ['Client Focus', 'We tailor each solution to the client’s requirements and business goals.'],
  ];
  const reasons = [
    'Licensed and certified international freight forwarder',
    'Specialized in IOR/EOR compliance for complex markets',
    'End-to-end supply chain management under one roof',
    'Experienced team with deep industry knowledge',
    'Strong network across 50+ countries worldwide',
    'Aligned with national and international trade requirements',
    'Cargo tracking and shipment visibility support',
    'Competitive pricing without compromising on quality',
  ];
  return <><Seo title="About Transync Global Technologies | Logistics from Pakistan" description="Learn about Transync Global Technologies, our core values, mission, vision and international freight forwarding and supply chain expertise." image="/images/about-team.jpg"/><main id="main-content" className="page-enter"><PageHero label="About Us" title={<>Efficiency. Excellence.<br/><em>Expertise.</em></>} text="An international logistics partner connecting businesses to end-to-end supply chain solutions." image="/images/about-team.jpg"/>
    <section className="about-story section-pad"><div className="site-container story-layout"><div className="story-side reveal"><span className="eyebrow"><i/> WHO WE ARE</span><div className="story-photo"><img decoding="async" src="/images/about-story.jpg" alt="Transync logistics team planning a shipment" loading="lazy"/></div><p>Globally<br/>Connected</p></div><div className="story-content reveal"><span className="eyebrow"><i/> ABOUT TRANSYNC GLOBAL TECHNOLOGIES</span><h2>Built to connect<br/><em>business to the world.</em></h2><p className="lead">Transync Global Technologies was founded with the ambition to serve prestigious clients with end-to-end, advanced supply chain solutions.</p><p>We provide global freight forwarding, customs compliance, IOR and EOR solutions, and specialized transportation services across diverse industries. Our proficient team handles consignments in compliance with applicable national and international laws. From origin to destination, we work to move every shipment safely, efficiently and on schedule.</p><div className="about-stats"><div><strong>50<span>+</span></strong><small>Countries served</small></div><div><strong>End-to-end</strong><small>Supply chain support</small></div></div><ul className="credential-list">{credentials.map(item=><li key={item}><Check size={15}/>{item}</li>)}</ul><Link to="/services" className="inline-link">Explore our services <ArrowRight size={16}/></Link></div></div></section>
    <section className="values-section"><div className="site-container values-wrap"><div className="values-title reveal"><span className="eyebrow eyebrow-light"><i/> WHAT WE STAND FOR</span><h2>Our core <em>values.</em></h2><p>The principles that guide every decision and every shipment we handle.</p></div><div className="value-cards">{coreValues.map(([title,copy],i)=>{const icons=[BadgeCheck,ShieldCheck,Globe2,Headset];const I=icons[i];return <article className="value-card reveal" key={title}><span className="value-num">0{i+1}</span><I size={21}/><h3>{title}</h3><p>{copy}</p></article>})}</div></div></section>
    <section className="mission-section section-pad"><div className="site-container mission-heading reveal"><span className="eyebrow"><i/> MISSION & VISION</span><h2>Purpose with a <em>global outlook.</em></h2><div className="mission-cards"><article><span>01 / OUR MISSION</span><PackageCheck size={24}/><h3>Build lasting supply chain success.</h3><p>To become an ideal supply chain logistics provider by using innovation, intelligence and high-quality services to foster long-term success for businesses and society.</p></article><article><span>02 / OUR VISION</span><Globe2 size={24}/><h3>Connect customers and markets.</h3><p>To provide a comprehensive variety of logistics services tailored to individual customers, connecting Pakistan with neighboring landlocked nations including Afghanistan and CIS countries.</p></article></div></div></section>
    <section className="about-reasons section-pad"><div className="site-container reasons-layout"><div className="reasons-heading reveal"><span className="eyebrow"><i/> WHY CHOOSE TRANSYNC</span><h2>A partner you can<br/><em>move forward with.</em></h2><p>Our experience, service range and global network are built around making logistics more manageable for your business.</p></div><div className="reasons-grid">{reasons.map((item,i)=><div className="reason-item reveal" key={item}><span>0{i+1}</span><Check size={16}/><strong>{item}</strong></div>)}</div></div></section>
    <section className="bottom-cta"><div className="site-container bottom-cta-inner"><div><span className="eyebrow eyebrow-light"><i/> READY TO WORK WITH US?</span><h2>Let’s optimize your supply chain.</h2><p>Talk with our team about your logistics and transportation requirements.</p></div><div className="cta-button-stack"><Link to="/quote" className="btn btn-light">Get a quote <ArrowUpRight size={16}/></Link><Link to="/services" className="cta-secondary">Our services <ArrowRight size={15}/></Link></div></div></section>
  </main></>;
}

function ServicesPage() {
  const navigate = useNavigate();
  const warehousingBenefits = ['Secure and well-managed storage facilities', 'Inventory management and stock monitoring', 'Pick-up, packing and order fulfillment', 'Labeling, packaging and repackaging', 'Short-term and long-term storage', 'Inventory visibility and reporting'];
  const distributionBenefits = ['Domestic and international distribution', 'Transportation and delivery management', 'Retail and wholesale distribution support', 'Last-mile delivery solutions', 'Shipment tracking and status updates', 'Distribution strategies for your requirements'];
  const serviceBenefits = ['Improved supply chain efficiency', 'Reduced operational and storage costs', 'Safe and secure product handling', 'Timely and reliable deliveries', 'Scalable solutions for growing businesses', 'Dedicated service and operational visibility'];
  return <><Seo title="Logistics Services | Air, Sea Freight & Customs | Transync" description="Explore Transync's comprehensive logistics services: IOR/EOR, air and sea freight, customs clearance, road transportation, reverse logistics, warehousing and distribution." image="/images/services-port.jpg"/><main id="main-content" className="page-enter"><PageHero label="Our Services" title={<>Comprehensive<br/><em>logistics solutions.</em></>} text="A complete suite of services for businesses operating in today’s complex global marketplace." image="/images/services-port.jpg" variant="services-hero"/>
    <section className="service-intro section-pad"><div className="site-container service-intro-grid"><div className="reveal"><span className="eyebrow"><i/> OUR SERVICES</span><h2>Connected services.<br/><em>Clearer movement.</em></h2></div><div className="reveal"><p>We offer freight forwarding and supply chain services designed for a range of business needs. From record-holder compliance to transport and distribution, our team helps coordinate your shipment from origin to destination.</p><span className="service-note"><CircleCheck size={17}/> Tailored support for your cargo, route and market.</span></div></div>
      <div className="site-container services-list">{serviceData.map(({id,no,title,category,image,Icon,desc,bullets})=><article className="service-detail reveal" id={id} key={id}><div className="service-detail-image"><img decoding="async" src={image} alt={`${title} logistics service`} loading="lazy"/><span>{no} / 06</span></div><div className="service-detail-copy"><span className="eyebrow"><Icon size={15}/> {category}</span><h3><Link to={`/services/${id}`}>{title}</Link></h3><p>{desc}</p><Link className="service-detail-learn" to={`/services/${id}`}>Learn more about {title} <ArrowRight size={14}/></Link><ul className="service-feature-list">{bullets.map(item=><li key={item}><Check size={14}/>{item}</li>)}</ul><button className="inline-link link-button" onClick={()=>navigate(`/quote?service=${encodeURIComponent(title)}`)}>Get a quote <ArrowRight size={16}/></button></div></article>)}</div>
    </section>
    <section className="warehouse-section section-pad" id="warehousing-distribution"><div className="site-container warehouse-heading reveal"><span className="eyebrow"><i/> INVENTORY & DELIVERY</span><h2>Warehousing & <em>distribution services.</em></h2><p>Dedicated inventory and distribution support to help manage products efficiently and maintain smooth movement across your supply chain.</p></div><div className="site-container warehouse-grid"><article className="warehouse-card reveal"><div className="warehouse-photo"><img decoding="async" src="/images/service-warehousing.jpg" alt="Modern warehouse storage and inventory services" loading="lazy"/><span>01 / WAREHOUSING</span></div><div className="warehouse-copy"><Warehouse size={20}/><h3>Warehousing Solutions</h3><p>Managed storage and inventory services built around organized, timely order fulfillment.</p><Link className="service-detail-learn" to="/services/warehousing">Learn more about warehousing <ArrowRight size={14}/></Link><ul>{warehousingBenefits.map(item=><li key={item}><Check size={13}/>{item}</li>)}</ul><button className="inline-link link-button" onClick={()=>navigate('/quote?service=Warehousing%20Solutions')}>Get a quote <ArrowRight size={15}/></button></div></article><article className="warehouse-card reveal"><div className="warehouse-photo"><img decoding="async" src="/images/service-distribution.jpg" alt="Distribution trucks at a logistics delivery center" loading="lazy"/><span>02 / DISTRIBUTION</span></div><div className="warehouse-copy"><Boxes size={20}/><h3>Distribution Solutions</h3><p>Transportation and delivery coordination for domestic, international, retail and wholesale distribution needs.</p><Link className="service-detail-learn" to="/services/distribution">Learn more about distribution <ArrowRight size={14}/></Link><ul>{distributionBenefits.map(item=><li key={item}><Check size={13}/>{item}</li>)}</ul><button className="inline-link link-button" onClick={()=>navigate('/quote?service=Distribution%20Solutions')}>Get a quote <ArrowRight size={15}/></button></div></article></div></section>
    <section className="service-benefits"><div className="site-container service-benefit-layout"><div className="service-benefit-heading reveal"><span className="eyebrow eyebrow-light"><i/> WHY CHOOSE OUR SERVICES?</span><h2>Designed to support<br/><em>your supply chain.</em></h2><p>Our team brings coordination, care and operational visibility to each part of your logistics journey.</p></div><div className="service-benefit-list">{serviceBenefits.map((item,i)=><div className="service-benefit-row reveal" key={item}><span>0{i+1}</span><Check size={15}/><strong>{item}</strong></div>)}</div></div></section>
    <section className="service-bottom"><div className="site-container service-bottom-inner"><div><span className="eyebrow eyebrow-light"><i/> NEED A CUSTOM LOGISTICS SOLUTION?</span><h2>Let’s design the right<br/>solution for your business.</h2></div><Link to="/contact" className="btn btn-light">Contact us now <ArrowUpRight size={16}/></Link></div></section>
    <section className="services-contact-section" id="services-contact"><div className="site-container services-contact-layout"><div className="services-contact-heading reveal"><span className="eyebrow"><i/> CONTACT OUR TEAM</span><h2>Have a shipment<br/>to <em>move?</em></h2><p>Tell us what you need and our Karachi team will help you find the next step.</p><Link className="btn btn-primary" to="/quote">Request a quote <ArrowUpRight size={16}/></Link></div><div className="services-contact-cards"><a className="services-contact-card reveal" href={`mailto:${COMPANY_EMAIL}`}><span><Mail size={18}/></span><div><small>EMAIL</small><strong>{COMPANY_EMAIL}</strong></div><ArrowUpRight size={15}/></a><a className="services-contact-card reveal" href="tel:+923355398777"><span><Phone size={18}/></span><div><small>PHONE</small><strong>{COMPANY_PHONE}</strong></div><ArrowUpRight size={15}/></a><div className="services-contact-card reveal"><span><MapPin size={18}/></span><div><small>VISIT</small><strong>Office No. 121, Business Avenue<br/>Karachi, Pakistan</strong></div></div></div></div></section>
  </main></>;
}

function ServiceDetailPage() {
  const { slug = '' } = useParams();
  const service = servicePages.find(item => item.id === slug);
  if (!service) return <NotFoundPage/>;
  const related = servicePages.filter(item => item.id !== service.id).slice(0, 3);
  const serviceSchema = {
    '@type': 'Service',
    name: service.title,
    serviceType: service.category,
    description: service.desc,
    areaServed: 'Worldwide',
    provider: { '@id': 'https://transyncglobaltechnologies.com/#organization' },
    url: `https://transyncglobaltechnologies.com/services/${service.id}`,
    image: `https://transyncglobaltechnologies.com${service.detailImage}`
  };
  return <><Seo title={`${service.title} | Transync Global Technologies`} description={`${service.desc} Explore service details and request a tailored logistics quote from Transync Global Technologies.`} image={service.detailImage} schema={serviceSchema}/><main id="main-content" className="page-enter"><PageHero label={service.title} title={<>{service.title}<br/><em>Logistics, planned well.</em></>} text={service.desc} image={service.detailImage} variant="service-detail-hero"/>
    <section className="individual-service-content section-pad"><div className="site-container individual-service-grid"><div className="individual-service-copy reveal"><span className="eyebrow"><service.Icon size={15}/> {service.category}</span><h2>Support shaped around<br/><em>your shipment.</em></h2><p className="individual-service-lead">{serviceDetailIntros[service.id]}</p><p>Every enquiry is reviewed against origin, destination, cargo details, timing and current service availability. We’ll confirm the suitable scope and the documents or handoffs relevant to your route.</p><Link className="btn btn-primary" to={`/quote?service=${encodeURIComponent(service.title)}`}>Get a quote <ArrowUpRight size={16}/></Link></div><div className="individual-service-includes reveal"><span className="eyebrow"><i/> SERVICE SCOPE</span><h3>What we can coordinate</h3><ul>{service.bullets.map(item=><li key={item}><Check size={15}/>{item}</li>)}</ul></div></div></section>
    <section className="individual-service-process"><div className="site-container individual-process-grid"><div className="reveal"><span className="eyebrow eyebrow-light"><i/> HOW IT WORKS</span><h2>Clear steps from<br/>request to <em>movement.</em></h2><p>Our team starts with your shipment information, checks route and service availability, then coordinates next steps with you.</p></div><div className="individual-process-steps">{[['01','Share the shipment','Provide origin, destination, cargo and timing.'],['02','Confirm the plan','Review available service, documents and handling.'],['03','Coordinate the move','Align the handoffs and communication for the shipment.']].map(([number,title,copy])=><div className="individual-process-row reveal" key={number}><span>{number}</span><div><strong>{title}</strong><small>{copy}</small></div><ArrowUpRight size={15}/></div>)}</div></div></section>
    <section className="related-services section-pad"><div className="site-container"><div className="related-services-head reveal"><div><span className="eyebrow"><i/> RELATED SERVICES</span><h2>More ways to <em>keep moving.</em></h2></div><Link className="inline-link" to="/services">View all services <ArrowRight size={15}/></Link></div><div className="related-services-grid">{related.map(item=><Link className="related-service-card reveal" to={`/services/${item.id}`} key={item.id}><span>{item.no} / SERVICE</span><item.Icon size={21}/><h3>{item.title}</h3><p>{item.category}</p><ArrowUpRight className="related-arrow" size={16}/></Link>)}</div></div></section>
    <section className="service-bottom"><div className="site-container service-bottom-inner"><div><span className="eyebrow eyebrow-light"><i/> PLAN YOUR NEXT SHIPMENT</span><h2>Need {service.title.toLowerCase()} support?</h2></div><Link to={`/quote?service=${encodeURIComponent(service.title)}`} className="btn btn-light">Get a quote <ArrowUpRight size={16}/></Link></div></section>
  </main></>;
}

function IndustriesPage() {
  return <><Seo title="Industries We Serve | Transync Global Technologies" description="Transync supports healthcare, technology, telecom, manufacturing, retail and industrial equipment supply chains with global freight and logistics solutions." image="/images/industries.jpg"/><main id="main-content" className="page-enter"><PageHero label="Industries" title={<>Logistics shaped<br/>around <em>your world.</em></>} text="Different industries. Different demands. We tailor freight and supply chain support to the realities of your business." image="/images/industries.jpg" variant="industries-hero"/>
    <section className="industries-content section-pad"><div className="site-container industries-top"><div className="reveal"><span className="eyebrow"><i/> INDUSTRIES WE SERVE</span><h2>We know every<br/>sector moves <em>differently.</em></h2></div><p className="reveal">Cargo needs, documentation and delivery priorities vary from one industry to another. We listen first, then help coordinate a route and service approach that fits.</p></div><div className="site-container industry-grid">{industries.map(({title,Icon,copy},i)=><article id={title.toLowerCase().replace(/ /g,'-')} className="industry-card reveal" key={title}><span className="industry-num">0{i+1}</span><div className="industry-icon"><Icon size={22}/></div><h3>{title}</h3><p>{copy}</p><Link to={`/contact?industry=${encodeURIComponent(title)}`} aria-label={`Ask about logistics for ${title}`}><ArrowUpRight size={17}/></Link></article>)}</div></section>
    <section className="industries-callout"><div className="site-container callout-inner"><div className="callout-symbol"><Boxes size={25}/></div><div><span className="eyebrow eyebrow-light"><i/> A SOLUTION FOR YOUR SECTOR</span><h2>Have a specialized requirement?</h2><p>Tell us what you need to move and where it needs to go. We’ll start with the details that matter.</p></div><Link to="/contact" className="btn btn-light">Speak with our team <ArrowUpRight size={16}/></Link></div></section>
  </main></>;
}

function MarketsPage() {
  return <><Seo title="Global Markets | Freight & Logistics by Country | Transync" description="Explore Transync Global Technologies market pages for Pakistan, the United States, United Kingdom, UAE, China and Saudi Arabia." image="/images/markets-hub.jpg"/><main id="main-content" className="page-enter"><PageHero label="Our Markets" title={<>Local market context.<br/><em>Global connections.</em></>} text="Explore logistics information for key markets connected to Transync’s international freight and supply chain services." image="/images/markets-hub.jpg" variant="markets-hero"/>
    <section className="markets-intro section-pad"><div className="site-container markets-intro-grid"><div className="reveal"><span className="eyebrow"><i/> MARKET DIRECTORY</span><h2>Find your market.<br/><em>Plan your next move.</em></h2></div><div className="reveal"><p>Each country page outlines relevant freight options, planning points and the details to prepare before requesting a quote. Service availability, routing and import requirements are confirmed for the specific shipment.</p><div className="market-note"><ShieldCheck size={17}/><span>Country-specific information is a starting point, not customs or legal advice. Confirm current requirements before dispatch.</span></div></div></div>
      <div className="site-container markets-grid">{markets.map((market,index)=><Link to={`/markets/${market.slug}`} className="market-card reveal" key={market.slug}><div className="market-card-image"><img decoding="async" src={market.image} alt={`Freight logistics in ${market.name}`} loading="lazy"/><span>0{index+1} / MARKET</span><div><Globe2 size={17}/></div></div><div className="market-card-copy"><span>ENGLISH · {market.code}</span><h3>{market.name}</h3><p>{market.lead}</p><strong>View market guide <ArrowRight size={15}/></strong></div></Link>)}</div>
    </section>
    <section className="market-approach"><div className="site-container market-approach-grid"><div className="reveal"><span className="eyebrow eyebrow-light"><i/> HOW WE PLAN</span><h2>Every lane starts<br/>with <em>your shipment.</em></h2><p>We review the route, cargo profile, timing and documents before confirming an appropriate freight option.</p></div><div className="market-approach-steps">{[['01','Share the route','Origin, destination and any inland handoff.'],['02','Describe the cargo','Commodity, size, weight and handling needs.'],['03','Confirm the plan','Service availability, documents and next steps.']].map(([num,title,copy])=><div className="market-approach-step reveal" key={num}><span>{num}</span><div><strong>{title}</strong><small>{copy}</small></div><ArrowUpRight size={15}/></div>)}</div></div></section>
  </main></>;
}

function MarketCountryPage() {
  const { slug = '' } = useParams();
  const market = markets.find(item => item.slug === slug);
  if (!market) return <NotFoundPage/>;
  const otherMarkets = markets.filter(item => item.slug !== market.slug).slice(0,3);
  const serviceIcons = [Ship, Plane, FileCheck2, Truck];
  const marketSchema = {
    '@type': 'Service',
    name: `Freight forwarding and logistics for ${market.name}`,
    description: market.description,
    areaServed: market.name,
    provider: { '@id': 'https://transyncglobaltechnologies.com/#organization' },
    url: `https://transyncglobaltechnologies.com/markets/${market.slug}`,
    image: `https://transyncglobaltechnologies.com${market.image}`
  };
  return <><Seo title={market.title} description={market.description} image={market.image} schema={marketSchema}/><main id="main-content" className="page-enter"><PageHero label={market.name} title={<>Freight solutions for<br/><em>{market.name}.</em></>} text={market.lead} image={market.image} variant="market-country-hero"/>
    <section className="market-country-intro section-pad"><div className="site-container market-country-intro-grid"><div className="market-country-copy reveal"><span className="eyebrow"><i/> {market.name.toUpperCase()} MARKET GUIDE</span><h2>Plan shipments to and from <em>{market.name}.</em></h2><p className="market-lead">{market.lead}</p><p>{market.intro}</p><div className="market-availability"><ShieldCheck size={17}/><span>Routes, customs steps and service coverage are confirmed against each shipment enquiry.</span></div><Link className="btn btn-primary" to={`/quote?market=${encodeURIComponent(market.name)}`}>Get a quote for {market.name} <ArrowUpRight size={16}/></Link></div><div className="market-focus reveal"><span className="eyebrow"><i/> WHAT WE CAN COORDINATE</span><h3>Services to consider</h3>{market.focus.map((item,index)=>{const Icon=serviceIcons[index];return <div className="market-focus-row" key={item}><span><Icon size={16}/></span><p>{item}</p><Check size={14}/></div>})}</div></div></section>
    <section className="market-checklist"><div className="site-container market-checklist-grid"><div className="market-checklist-heading reveal"><span className="eyebrow eyebrow-light"><i/> BEFORE YOU SHIP</span><h2>Details that help<br/>build a <em>clear quote.</em></h2><p>Having these details ready can help the team assess the route and service options more efficiently.</p></div><div className="market-checklist-items">{market.checklist.map((item,index)=><div className="market-checklist-item reveal" key={item}><span>0{index+1}</span><Check size={15}/><p>{item}</p></div>)}</div></div></section>
    <section className="market-next section-pad"><div className="site-container market-next-grid"><div className="reveal"><span className="eyebrow"><i/> NEXT STEP</span><h2>Discuss your {market.name} shipment.</h2><p>Share the origin, destination and cargo details. We’ll confirm route availability and the relevant requirements for your enquiry.</p><Link className="btn btn-primary" to={`/quote?market=${encodeURIComponent(market.name)}`}>Request a quote <ArrowUpRight size={16}/></Link></div><div className="other-markets reveal"><span className="eyebrow"><i/> EXPLORE OTHER MARKETS</span>{otherMarkets.map(item=><Link to={`/markets/${item.slug}`} key={item.slug}><span>{item.code}</span><strong>{item.name}</strong><ArrowRight size={15}/></Link>)}<Link className="all-markets-link" to="/markets">View all markets <ArrowRight size={15}/></Link></div></div></section>
  </main></>;
}

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [query, setQuery] = useState('');
  const [industry, setIndustry] = useState('');
  useEffect(() => { const params = new URLSearchParams(window.location.search); const sector = params.get('industry') || ''; setIndustry(sector); setQuery(params.get('service') || (sector ? 'Other logistics enquiry' : '')); }, []);
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') || ''); const email = String(form.get('email') || ''); const service = String(form.get('service') || 'General enquiry'); const details = String(form.get('message') || '');
    const subject = encodeURIComponent(`Website enquiry: ${service}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nService: ${service}\n\nShipment details:\n${details}`);
    setSent(true);
    window.location.href = `mailto:${COMPANY_EMAIL}?subject=${subject}&body=${body}`;
  };
  return <><Seo title="Contact Transync Global Technologies | Karachi Office" description="Contact Transync Global Technologies in Karachi by email or phone, or send a message to discuss logistics support." image="/images/contact-support.jpg" schema={{ '@type': 'ContactPage', name: 'Contact Transync Global Technologies', url: 'https://transyncglobaltechnologies.com/contact' }}/><main id="main-content" className="page-enter"><PageHero label="Contact" title={<>Let’s get your<br/><em>world moving.</em></>} text="Share your logistics requirement with our team. We’ll help you take the next step." image="/images/contact-support.jpg" variant="contact-hero"/>
    <section className="contact-content section-pad"><div className="site-container contact-layout"><div className="contact-info reveal"><span className="eyebrow"><i/> GET IN TOUCH</span><h2>We’re here<br/>to <em>help.</em></h2><p>Reach out to our team and let us provide a customized logistics solution for your business.</p><div className="contact-lines"><a href={`mailto:${COMPANY_EMAIL}`}><span><Mail size={18}/></span><div><small>EMAIL ADDRESS</small><strong>{COMPANY_EMAIL}</strong></div><ArrowUpRight size={16}/></a><a href="tel:+923355398777"><span><Phone size={18}/></span><div><small>PHONE NUMBER</small><strong>{COMPANY_PHONE}</strong></div><ArrowUpRight size={16}/></a><div><span><MapPin size={18}/></span><div><small>OFFICE</small><strong>Office No. 121, Business Avenue<br/>Karachi, Pakistan</strong></div></div><div><span><Clock3 size={18}/></span><div><small>WORKING HOURS</small><strong>Mon–Fri: 9:00 AM–6:00 PM<br/>Sat: 10:00 AM–2:00 PM</strong></div></div></div></div>
      <form className="quote-form reveal" onSubmit={onSubmit}><div className="form-heading"><span className="eyebrow"><i/> SEND A MESSAGE</span><h3>Request a quote</h3><p>{industry ? `Tell us about your ${industry} logistics requirement.` : 'Tell us a little about what you need.'}</p></div><div className="form-row"><label>Your name<input name="name" type="text" placeholder="Full name" autoComplete="name" required/></label><label>Email address<input name="email" type="email" placeholder="you@company.com" autoComplete="email" required/></label></div><label>Service of interest<select name="service" value={query} onChange={event => setQuery(event.target.value)}><option value="">Select a service</option>{serviceData.map(s=><option key={s.id} value={s.title}>{s.title}</option>)}<option value="Warehousing Solutions">Warehousing Solutions</option><option value="Distribution Solutions">Distribution Solutions</option><option value="Other logistics enquiry">Other logistics enquiry</option></select></label><label>Shipment details<textarea name="message" rows={4} placeholder="Origin, destination, cargo type, timing or any questions..." required/></label><div className="form-submit-row"><button type="submit" className="btn btn-primary">Send your enquiry <Send size={16}/></button><small><ShieldCheck size={13}/> Your details are used to respond to this enquiry.</small></div>{sent && <p className="form-feedback" role="status">Your email app should open with the enquiry ready to send. If it doesn’t, email us directly at <a href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a>.</p>}</form></div></section>
  </main></>;
}

function QuotePage() {
  const [service, setService] = useState('');
  const [market, setMarket] = useState('');
  const [sent, setSent] = useState(false);
  useEffect(() => { const params = new URLSearchParams(window.location.search); setService(params.get('service') || ''); setMarket(params.get('market') || ''); }, []);
  const submitQuote = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const fields = ['name', 'company', 'email', 'phone', 'market', 'service', 'origin', 'destination', 'cargo', 'weight', 'readyDate', 'message'];
    const entries = fields.map(key => `${key}: ${String(form.get(key) || 'Not provided')}`).join('\n');
    const name = String(form.get('name') || '');
    const subject = encodeURIComponent(`Quote request from ${name}`);
    setSent(true);
    window.location.href = `mailto:${COMPANY_EMAIL}?subject=${subject}&body=${encodeURIComponent(entries)}`;
  };
  return <><Seo title="Get a Logistics Quote | Transync Global Technologies" description="Request a freight and logistics quote from Transync Global Technologies. Share your origin, destination, cargo type and service requirements." image="/images/quote-hero.jpg"/><main id="main-content" className="page-enter"><PageHero label="Get a Quote" title={<>Tell us what you’re<br/><em>moving.</em></>} text="Share a few shipment details and our team will help you plan the right logistics solution." image="/images/quote-hero.jpg" variant="quote-hero"/>
    <section className="quote-page-content section-pad"><div className="site-container quote-page-layout"><aside className="quote-aside reveal"><span className="eyebrow"><i/> REQUEST A QUOTE</span><h2>A clearer route<br/>starts with <em>details.</em></h2><p>Tell us about the cargo, route and timing. We’ll use your information to prepare a response tailored to your shipment.</p><div className="quote-steps"><div><span>01</span><div><strong>Share your route</strong><small>Origin, destination and timing</small></div></div><div><span>02</span><div><strong>Describe your cargo</strong><small>Service type, cargo and shipment size</small></div></div><div><span>03</span><div><strong>We’ll follow up</strong><small>Our team will contact you by email</small></div></div></div><div className="quote-direct"><span><Headset size={18}/></span><div><small>NEED HELP NOW?</small><a href={`tel:+92${COMPANY_PHONE.replace(/\D/g, '').replace(/^0/, '')}`}>{COMPANY_PHONE}</a><a href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a></div></div></aside>
      <form className="quote-form quote-request-form reveal" onSubmit={submitQuote}><input type="hidden" name="market" value={market}/><div className="form-heading"><span className="eyebrow"><i/> SHIPMENT DETAILS</span><h3>Get a quote</h3><p>{market ? `Quote request for a shipment involving ${market}. Fields marked required help us prepare an accurate response.` : 'Fields marked required help us prepare an accurate response.'}</p></div><div className="form-row"><label>Your name *<input name="name" type="text" placeholder="Full name" autoComplete="name" required/></label><label>Company<input name="company" type="text" placeholder="Company name" autoComplete="organization"/></label></div><div className="form-row"><label>Email address *<input name="email" type="email" placeholder="you@company.com" autoComplete="email" required/></label><label>Phone number<input name="phone" type="tel" placeholder="+92 ..." autoComplete="tel"/></label></div><label>Service required *<select name="service" value={service} onChange={event => setService(event.target.value)} required><option value="">Select a service</option>{serviceData.map(item=><option key={item.id} value={item.title}>{item.title}</option>)}<option value="Warehousing Solutions">Warehousing Solutions</option><option value="Distribution Solutions">Distribution Solutions</option><option value="Other logistics enquiry">Other logistics enquiry</option></select></label><div className="form-row"><label>Origin *<input name="origin" type="text" placeholder="City or port of origin" required/></label><label>Destination *<input name="destination" type="text" placeholder="City or port of destination" required/></label></div><div className="form-row"><label>Cargo type *<input name="cargo" type="text" placeholder="What are you shipping?" required/></label><label>Weight / volume<input name="weight" type="text" placeholder="e.g. 2 pallets / 500 kg"/></label></div><label>Ready date<input name="readyDate" type="date"/></label><label>Additional details<textarea name="message" rows={4} placeholder="Share any special handling needs, timing or questions..."/></label><div className="form-submit-row"><button type="submit" className="btn btn-primary">Send quote request <Send size={16}/></button><small><ShieldCheck size={13}/> Your details are used to respond to this request.</small></div>{sent && <p className="form-feedback" role="status">Your email app should open with the quote request ready to send. If it doesn’t, email <a href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a>.</p>}</form></div></section>
  </main></>;
}

function NotFoundPage() {
  return <main id="main-content" className="not-found page-enter"><Seo title="Page Not Found | Transync Global Technologies" description="The page you’re looking for could not be found. Return to Transync Global Technologies home."/><div className="site-container"><span className="eyebrow"><i/> 404 · PAGE NOT FOUND</span><h1>Looks like this route<br/><em>needs a reroute.</em></h1><p>The page may have moved. Let’s get you back to a useful destination.</p><Link to="/" className="btn btn-primary">Back to home <ArrowRight size={16}/></Link></div></main>;
}

function AppShell() {
  const { pathname } = useLocation();
  return <><ScrollToTop/><RouteMotion/><SiteHeader/><Routes><Route path="/" element={<HomePage/>}/><Route path="/about" element={<AboutPage/>}/><Route path="/services" element={<ServicesPage/>}/><Route path="/services/:slug" element={<ServiceDetailPage key={pathname}/>}/><Route path="/industries" element={<IndustriesPage/>}/><Route path="/markets" element={<MarketsPage/>}/><Route path="/markets/:slug" element={<MarketCountryPage key={pathname}/>}/><Route path="/contact" element={<ContactPage key={pathname}/>}/><Route path="/quote" element={<QuotePage key={pathname}/>}/><Route path="*" element={<NotFoundPage/>}/></Routes><SiteFooter/></>;
}

export default function App() {
  return <BrowserRouter><AppShell/></BrowserRouter>;
}
