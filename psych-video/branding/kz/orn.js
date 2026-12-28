// қошқар мүйіз motif, centered at 0,0, ~120 wide
const ORN=(x,y,s,c,o)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" opacity="${o}">
<path d="M0 30 C0 0 -10 -18 -30 -18 C-52 -18 -60 4 -48 16 C-38 26 -24 18 -28 6"/>
<path d="M0 30 C0 0 10 -18 30 -18 C52 -18 60 4 48 16 C38 26 24 18 28 6"/>
<path d="M0 30 V-6"/><circle cx="0" cy="-16" r="5" fill="${c}" stroke="none"/></g>`;
const BAND=(x0,x1,y,s,c,o)=>{let r='';const st=120*s;for(let x=x0;x<=x1;x+=st)r+=ORN(x,y,s,c,o);return r};
