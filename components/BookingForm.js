'use client';
import {wa} from './data';
export default function BookingForm(){
function submit(e){
e.preventDefault();
const d=Object.fromEntries(new FormData(e.currentTarget));
const date=d.date.split('-').reverse().join('/');
window.location.href=wa(`Hello Dream Corner Event, I want to book a decoration.\n\nName: ${d.name}\nPhone: ${d.phone}\nEvent type: ${d.type}\nEvent date: ${date}\nVenue area: ${d.area}`);
}
const today=new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Dhaka'});
return <form onSubmit={submit} className="mt-6 grid gap-4 rounded-3xl bg-white p-5 shadow-xl sm:grid-cols-2 sm:p-8">
<label>Name<input name="name" required autoComplete="name" className="field"/></label>
<label>Phone number<input name="phone" type="tel" required pattern="(\+?88)?01[3-9][0-9]{8}" title="Enter a Bangladeshi mobile number, e.g. 01712345678" autoComplete="tel" className="field"/></label>
<label>Event type<select name="type" required defaultValue="" className="field"><option value="" disabled>Choose one</option>{['Birthday','Anniversary','Baby Shower / Welcome Baby','Corporate Event','Custom Party'].map(x=><option key={x}>{x}</option>)}</select></label>
<label>Event date<input name="date" type="date" required min={today} suppressHydrationWarning className="field"/></label>
<label className="sm:col-span-2">Venue area in Dhaka<input name="area" required placeholder="e.g. Dhanmondi, Mirpur, Uttara" className="field"/></label>
<button className="btn bg-wa text-white sm:col-span-2">Send details on WhatsApp</button>
</form>}
