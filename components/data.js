export const PHONE='+8801722499015';
export const wa=(t='Hello Dream Corner Event, I would like a decoration quote.')=>`https://wa.me/${PHONE.slice(1)}?text=${encodeURIComponent(t)}`;
export const services=[
['🎂','Birthday Decoration','Theme setups for kids and adults.'],
['🕯️','Anniversary Decoration','Romantic candlelight and floral setups.'],
['🎈','Baby Shower & Welcome Baby','Pastel balloon and backdrop designs.'],
['🎉','Corporate & Custom Parties','Office events and made-to-order ideas.']];
// Edit prices and features here
export const packages=[
{name:'Basic',price:'Call for price',features:['Balloon arch','Photography backdrop','Name and age cut-outs']},
{name:'Standard',price:'Call for price',features:['Larger balloon arch','Themed photography backdrop','LED neon sign','Cake table styling']},
{name:'Premium',price:'Call for price',features:['Full balloon arch installation','Floral stage','LED neon sign','Layered photography backdrop','Theme cut-outs and props']}];
