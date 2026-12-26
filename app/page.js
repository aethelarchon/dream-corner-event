import Image from 'next/image';
import logo from '../public/img/logo.jpg';
import hero from '../public/img/fairy.jpg';
import Gallery from '../components/Gallery';
import BookingForm from '../components/BookingForm';
import {PHONE,wa,services,packages} from '../components/data';
const ext={target:'_blank',rel:'noopener noreferrer'};
export default function Page(){return <>
<header className="sticky top-0 z-40 border-b border-plum/10 bg-white/95 backdrop-blur">
<div className="wrap flex flex-wrap items-center justify-between gap-x-4 py-2">
<a href="#top" className="flex items-center gap-2 font-extrabold"><Image src={logo} alt="" className="h-11 w-auto"/><span className="hidden sm:inline">Dream Corner Event</span></a>
<nav className="order-3 flex w-full justify-between py-1 text-sm font-semibold md:order-none md:w-auto md:gap-6">{['Services','Packages','Gallery','Reviews','Contact'].map(n=><a key={n} href={'#'+n.toLowerCase()} className="py-1 hover:text-rani">{n}</a>)}</nav>
<a href={wa()} {...ext} className="btn bg-wa !px-4 !py-2 text-sm text-white">Book on WhatsApp</a>
</div></header>
<main id="top">
<section className="bg-plum text-white"><div className="wrap py-10 text-center md:py-16">
<h1 className="mx-auto max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">Your celebration, beautifully set</h1>
<p lang="bn" className="mt-3 text-xl font-semibold text-gold md:text-3xl">আপনার আনন্দের দিন সাজাবো যত্ন ও ভালোবাসায়</p>
<p className="mx-auto mt-4 max-w-xl text-white/85">Birthday, anniversary, baby shower and party decorations across Dhaka.</p>
<div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row"><a href="#packages" className="btn bg-gold text-plum">View Packages</a><a href={wa()} {...ext} className="btn bg-wa text-white">Instant WhatsApp Quote</a></div>
<Image src={hero} alt="Butterfly themed first birthday stage by Dream Corner Event" priority sizes="(min-width:1152px) 1112px,100vw" className="mt-8 h-auto w-full rounded-t-[2.5rem] rounded-b-xl border-4 border-gold"/>
</div></section>
<section id="services" className="wrap py-14"><h2 className="h2">Our services</h2>
<div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{services.map(([i,t,d])=><article key={t} className="rounded-b-2xl rounded-t-[5rem] border-2 border-rani/20 bg-white px-5 py-7 text-center"><div aria-hidden className="text-4xl">{i}</div><h3 className="mt-3 text-lg font-bold">{t}</h3><p className="mt-1 text-plum/75">{d}</p></article>)}</div></section>
<section id="packages" className="bg-rani/5 py-14"><div className="wrap"><h2 className="h2">Packages</h2><p className="mt-2">Final price depends on theme, size and venue.</p>
<div className="mt-6 grid gap-5 md:grid-cols-3">{packages.map(p=><article key={p.name} className={`flex flex-col rounded-3xl p-6 ${p.name==='Premium'?'bg-plum text-white':'bg-white'}`}><h3 className="text-2xl font-extrabold">{p.name}</h3><p className="font-semibold text-rani">{p.name==='Premium'?<span className="text-gold">{p.price}</span>:p.price}</p>
<ul className="my-5 flex-1 list-disc space-y-2 pl-5">{p.features.map(f=><li key={f}>{f}</li>)}</ul>
<a href={wa(`Hello Dream Corner Event, I want to book the ${p.name} package.`)} {...ext} className="btn bg-wa text-white">Book This Package</a></article>)}</div></div></section>
<section id="gallery" className="wrap py-14"><h2 className="h2">Our work</h2><Gallery/></section>
<section id="reviews" className="bg-gold/20 py-14"><div className="wrap text-center"><h2 className="h2">Loved by Dhaka families</h2>
<dl className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-4">{[['39K+','Facebook followers'],['98%','Recommend us (32+ reviews)'],['Always','Open'],['Dhaka','Division-wide service']].map(([n,l])=><div key={l}><dt className="text-3xl font-extrabold text-rani">{n}</dt><dd>{l}</dd></div>)}</dl></div></section>
<section id="contact" className="wrap max-w-3xl py-14"><h2 className="h2">Book your date</h2><p className="mt-2">Fill this in, then tap send in WhatsApp.</p><BookingForm/></section>
</main>
<footer className="bg-plum px-5 pb-28 pt-10 text-center text-white"><p className="text-xl font-extrabold">Dream Corner Event</p>
<address className="mt-3 not-italic">314 Dhaka University Market, Katabon, Dhaka 1000, Bangladesh</address>
<a href={'tel:'+PHONE} className="mt-2 inline-block font-semibold underline">{PHONE}</a>
<p className="mx-auto mt-4 w-fit rounded-full border border-gold px-4 py-2 text-sm">Facebook: 39K+ Followers | 98% Recommended</p>
<p className="mt-4 text-sm text-white/70">© {new Date().getFullYear()} Dream Corner Event. All rights reserved.</p></footer>
<a href={wa()} {...ext} aria-label="Chat on WhatsApp" className="fixed bottom-4 right-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-wa shadow-lg" style={{marginBottom:'env(safe-area-inset-bottom)'}}>
<svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="white" strokeWidth="1.8"><path d="M3 21l1.6-5A9 9 0 1 1 8 19.4z"/><path fill="white" stroke="none" d="M8.5 7.5c.5-.5 1.2-.3 1.4.2l.8 1.8-.8 1.1c.8 1.700 2 2.800 3.600 3.500l.9-1 1.900.9c.3 1.500-1 2.500-2.300 2.300-3.500-.6-6.300-3.700-6.400-6.300 0-1 .400-2 .900-2.500z"/></svg></a>
</>}
