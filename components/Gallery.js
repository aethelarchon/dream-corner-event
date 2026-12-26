'use client';
import {useState} from 'react';
import Image from 'next/image';
import fairy from '../public/img/fairy.jpg';
import fifty from '../public/img/fifty.jpg';
import welcome from '../public/img/welcome.jpg';
import jungle from '../public/img/jungle.jpg';
import stage from '../public/img/stage.jpg';
// For Anniversary and Baby Shower: add your photo as "img" to replace the placeholder
const items=[
{cat:'Birthday',img:stage,alt:'Pink and purple first birthday stage'},
{cat:'Birthday',img:welcome,alt:'Butterfly welcome board with balloons'},
{cat:'Birthday',img:jungle,alt:'Jungle safari first birthday'},
{cat:'Birthday',img:fifty,alt:'Black and gold 50th birthday stage'},
{cat:'Anniversary',alt:'Anniversary photo coming soon'},
{cat:'Baby Shower',alt:'Baby shower photo coming soon'}];
export default function Gallery(){
const [f,setF]=useState('All');
return <>
<div className="my-6 flex flex-wrap gap-2">{['All','Birthday','Anniversary','Baby Shower'].map(c=>
<button key={c} onClick={()=>setF(c)} aria-pressed={f===c} className={`rounded-full border border-plum px-4 py-2 text-sm font-semibold ${f===c?'bg-plum text-white':''}`}>{c}</button>)}</div>
<div className="columns-1 gap-4 sm:columns-2 lg:columns-3">{items.filter(i=>f==='All'||i.cat===f).map(i=>
<figure key={i.alt} className="mb-4 break-inside-avoid overflow-hidden rounded-2xl bg-white">
{i.img?<Image src={i.img} alt={i.alt} sizes="(min-width:1024px) 33vw,(min-width:640px) 50vw,100vw" className="h-auto w-full"/>
:<div className="grid aspect-[4/3] place-items-center bg-rani/10 p-4 text-center font-semibold">{i.alt}</div>}
</figure>)}</div></>}
