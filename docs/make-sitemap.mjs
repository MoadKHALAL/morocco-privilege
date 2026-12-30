import fs from 'node:fs';
const cols = [
  ['Airports  /fast-track-morocco/', ['/fast-track-marrakech/','/fast-track-casablanca/','/fast-track-agadir/','/fast-track-tangier/','/fast-track-fes/','/fast-track-rabat/','/fast-track-tetouan/']],
  ['Services and booking', ['/our-fasttrack-packages/','/book/  (new)','/excursion/fast-track-arrival-…/','/excursion/fast-track-departure-…/','/excursion/meet-assist-premium/','/excursion/vip-transfer-… (4)']],
  ['Excursions  /excursions/ (new)', ['…/hot-air-balloon-marrakech-…/','…/agafay-quad-…-gnawa-…/','…/agafay-buggy-…-gnawa-…/  (301)','…/agafay-quad-…-lunch-…/','…/agafay-buggy-…-lunch-…/','…/luxury-quad-marrakech/  (301)']],
  ['Trust and legal', ['/about-morocco-privilege/','/faq/','/contact/','/privacy-policy/','/terms-and-conditions/','/refund-returns/']],
];
const W=1130, cw=265, gap=20; let s='';
const box=(x,y,w,label,strong)=>`<rect x="${x}" y="${y}" width="${w}" height="34" rx="8" fill="${strong?'#352469':'#ffffff'}" stroke="#14838c"/><text x="${x+w/2}" y="${y+22}" text-anchor="middle" fill="${strong?'#fff':'#352469'}" font-size="${strong?13:12}">${label}</text>`;
s+=box(W/2-90,16,180,'/  Home',true)+`<path d="M${W/2} 50V76M${cw/2+5} 76H${5+3*(cw+gap)+cw/2}" stroke="#14838c" fill="none"/>`;
cols.forEach(([h,items],i)=>{const x=5+i*(cw+gap); s+=`<path d="M${x+cw/2} 76V96" stroke="#14838c"/>`+box(x,96,cw,h,true); items.forEach((t,j)=>s+=box(x+12,142+j*42,cw-12,t)); s+=`<path d="M${x+4} 130V${142+(items.length-1)*42+17}${items.map((_,j)=>`M${x+4} ${142+j*42+17}h8`).join('')}" stroke="#14838c" fill="none"/>`;});
s+=`<text x="5" y="462" font-size="12" fill="#352469">Also generated: /sitemap.xml, /robots.txt, /llms.txt, /pricing.md. Redirected: /shop/ and category archives to /excursions/; account pages to /contact/ (temporary).</text>`;
fs.writeFileSync(new URL('./sitemap.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 476" font-family="system-ui, sans-serif" role="img" aria-label="Sitemap of the new Morocco Privilege front end"><rect width="100%" height="100%" fill="#f6f5fa"/>${s}</svg>`);
