import { SEED_PROJECTS } from './projectSeedData.js';
import { heroShot } from './projectShots.js';
import { services } from './services.js';
import { CONTACT_EMAIL } from './contact.js';

export const SITE_URL = 'https://www.deneo.ai';
export const SITE_NAME = 'DENEO.AI';
const titles = {
  'subsecta-arts': 'Artist Community & Event App',
  xertos: 'Gym Management Software & Member App',
  'emma-beyond-borders': 'Travel Website & CMS',
  'ticketing-os': 'Event Ticketing Platform',
  collaborai: 'AI Agent Dashboard & iPhone App',
  boblet: 'AV Hire & Inventory App',
  'next-gen-beatbox': 'Online Competition Platform',
  msgains: 'Fitness & DJ Booking Website',
  'rugby-league-takeover': 'Fan Website & Admin Portal',
  'aftermath-events': 'Brisbane Event Website',
  'xert-fitness': 'Kingaroy Gym Website',
  'chookshed-studios': 'Photography Website & Client Portal',
  caniscan: 'QR Ticket Scanner for iPhone',
  'thalia-makeup': 'Melbourne Makeup Artist Website',
};
const pages = {
  '/av-hire-software': ['Custom AV Hire Software | Quotes, Stock & Dispatch','See how Dene connects hire quotes with warehouse scans and stock checks. Try a late change, explore Boblet and request a free 15-minute review.','WebPage'],
  '/gym-management-software': ['Custom Gym Management Software | Bookings & Apps','Explore XertOS and see how Dene connects bookings, member apps and gym displays. Try a class waitlist example and request a free 15-minute review.','WebPage'],
  '/privacy': ['Privacy notice | Website enquiries','How Deneo.AI handles enquiries, appointment requests, project information and website activity, and how to request access or a correction.','WebPage'],
  '/': ['Brisbane Web & App Developer | Custom Software', 'I’m Dene, a Brisbane developer building websites, apps, custom software, SMS and email automation and AI integrations for businesses across Australia.', 'WebPage'],
  '/about': ['About Dene | Brisbane Software Developer', 'Meet Dene Palmer, the Brisbane developer who created SubSecta and Aftermath Raves, and builds websites, apps and software for businesses.', 'AboutPage'],
  '/contact': ['Contact Dene | Brisbane Web & App Development', 'Talk directly to Dene about your website, mobile app or business software. Send a project brief or email me in Brisbane, Australia.', 'ContactPage'],
  '/systems': ['Web, App & Software Development Portfolio', 'Browse projects by Brisbane developer Dene, from gym management software and ticketing platforms to travel websites, client portals and native apps.', 'CollectionPage'],
};
export const paths = [...Object.keys(pages), ...services.map(s=>s.path), ...SEED_PROJECTS.map(p=>'/systems/'+p.slug)];
const org = { '@id': SITE_URL+'/#business' };
const person = { '@id': SITE_URL+'/about#dene' };
const site = { '@id': SITE_URL+'/#website' };
const city = { '@type':'City', name:'Brisbane', containedInPlace:{'@type':'State',name:'Queensland'} };
const crumb = (name, path, position) => ({ '@type':'ListItem', position, name, item:SITE_URL+path });

export function metadata(path, project = SEED_PROJECTS.find(p=>'/systems/'+p.slug === path)) {
  const service = services.find(s=>s.path === path);
  const [label,description,type] = pages[path] ?? (service
    ? [service.title,service.description,'WebPage']
    : project ? [[project.title,titles[project.slug]].filter(Boolean).join(' | '),project.shortDesc,'WebPage']
      : [path==='/client' ? 'Project update' : path==='/admin/desk' ? 'Command centre' : path.startsWith('/admin') ? 'Admin' : 'Page not found','Visit DENEO.AI to browse projects or contact Dene.',null]);
  const title = label+' — '+SITE_NAME;
  if (!type) return {title, description, robots:'noindex, follow'};
  const url = SITE_URL+path;
  const cover = heroShot(project?.slug ?? service?.projects[0] ?? ({'/av-hire-software':'boblet','/gym-management-software':'xertos'})[path]);
  const image = cover ? SITE_URL+'/shots/'+cover.name+'.webp' : SITE_URL+'/og.png?v=icon20261214';
  const page = {
    '@type':type, '@id':url+'#page', name:title, url, description, inLanguage:'en-AU',
    isPartOf:site, image, ...(path==='/about'?{mainEntity:person}:{}),
  };
  /** @type {Array<Record<string, unknown>>} */
  const graph = [
    { ...org,'@type':'Organization',name:SITE_NAME,url:SITE_URL+'/',email:CONTACT_EMAIL,
      logo:SITE_URL+'/icon-512.png?v=icon20261214',areaServed:{'@type':'Country',name:'Australia'},founder:person },
    { ...person,'@type':'Person',name:'Dene',url:SITE_URL+'/about',jobTitle:'Independent software developer',workLocation:city },
    { ...site,'@type':'WebSite',name:SITE_NAME,url:SITE_URL+'/',publisher:org,inLanguage:'en-AU' },
    page,
  ];
  if (path !== '/') {
    const crumbs = [crumb('Home','/',1)];
    if (project) crumbs.push(crumb('Projects','/systems',2));
    crumbs.push(crumb(project?.title ?? service?.name ?? (path === '/systems' ? 'Projects' : label.split(' | ')[0]), path, crumbs.length+1));
    graph.push({'@type':'BreadcrumbList',itemListElement:crumbs});
  }
  if (service) graph.push({'@type':'Service',name:service.name,serviceType:service.name,description,url,provider:org,areaServed:{'@type':'Country',name:'Australia'},mainEntityOfPage:{'@id':page['@id']}});
  if (project) graph.push({'@type':'CreativeWork',name:project.title,description,image,url,creator:person,
    genre:project.category,mainEntityOfPage:{'@id':page['@id']}});
  if (path==='/systems') graph.push({'@type':'ItemList',itemListElement:SEED_PROJECTS.map((p,i)=>({
    '@type':'ListItem',position:i+1,name:p.title,url:SITE_URL+'/systems/'+p.slug,
  }))});
  return {title,description,url,robots:'index, follow, max-image-preview:large',
    image,alt:cover?.caption ?? title,width:cover?1440:1200,height:cover?900:630,
    kind:project?'article':'website',schema:{'@context':'https://schema.org','@graph':graph}};
}

export function tags(m) {
  const common = {description:m.description,robots:m.robots};
  return {...common,...(m.url ? {
    'og:title':m.title,'og:description':m.description,'og:type':m.kind,'og:site_name':SITE_NAME,
    'og:locale':'en_AU','og:url':m.url,'og:image':m.image,'og:image:alt':m.alt,
    'og:image:width':m.width,'og:image:height':m.height,
    'twitter:card':'summary_large_image','twitter:title':m.title,'twitter:description':m.description,
    'twitter:image':m.image,'twitter:image:alt':m.alt,
  } : {})};
}
