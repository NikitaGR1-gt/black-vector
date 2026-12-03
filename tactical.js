/* Procedural art, no network dependencies. Quad strips remain compatible with software renderer. */
function drawOperator(v,o,ally,time){
 const a=o.yaw,co=Math.cos(a),si=Math.sin(a),cloth=ally?[.29,.34,.24]:[.39,.35,.29],armor=[.19,.21,.19],skin=[.55,.43,.33],boot=[.12,.13,.12];
 function point(x,y,z){return [o.x+x*co+z*si,y,o.z-x*si+z*co]}
 function oval(x,y,z,rx,ry,rz,c){const n=10,m=6;function p(i,j){let u=i*Math.PI*2/n,t=-Math.PI/2+j*Math.PI/m;return point(x+rx*Math.cos(t)*Math.cos(u),y+ry*Math.sin(t),z+rz*Math.cos(t)*Math.sin(u))}for(let j=0;j<m;j++)for(let i=0;i<n;i++){let q=[p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1)],l=.73+.25*Math.sin((i+.5)*Math.PI*2/n+.7)+.13*j/m;for(let k of [0,1,2,0,2,3])v.push(...q[k],...c.map(t=>Math.min(1,t*l)))}}
 function box(x,y,z,w,h,d,c){cube(v,...point(x,y,z),w,h,d,c,a)}
 let stride=Math.sin(time*5+(o.phase||0))*.035;
 for(let k of [-1,1]){oval(k*.12,.49,k*stride,.105,.29,.12,cloth);oval(k*.12,.22,-k*stride,.085,.22,.095,cloth);oval(k*.12,.07,.055-k*stride,.105,.075,.17,boot);oval(k*.12,.35,.08,.09,.10,.06,armor)}
 oval(0,.76,0,.23,.16,.15,cloth);oval(0,1.01,0,.25,.30,.15,cloth);oval(0,1.05,.065,.23,.23,.14,armor);
 for(let k of [-1,0,1])box(k*.125,.94,.19,.105,.16,.07,[.27,.28,.22]);
 oval(0,1.31,0,.075,.09,.075,skin);oval(0,1.45,0,.115,.145,.11,skin);oval(0,1.52,-.012,.15,.13,.145,armor);oval(0,1.46,.087,.115,.038,.045,[.08,.10,.10]);
 for(let k of [-1,1]){oval(k*.255,1.12,.025,.10,.14,.10,cloth);oval(k*.29,.99,.11,.075,.14,.09,cloth);oval(k*.20,1.01,.25,.085,.07,.13,cloth);oval(k*.14,1.03,.36,.06,.06,.08,boot)}
 box(.10,1.04,.36,.10,.11,.37,boot);box(.10,1.06,.59,.035,.035,.18,armor);box(.10,1.12,.36,.055,.055,.10,armor);
 }
function decorateWorld(v){
 for(let z=1;z<H-1;z++)for(let x=1;x<W-1;x++){
 if(floor(x,z)){if((x+z)%5===0){cube(v,x+.5,.006,z+.5,.91,.009,.018,[.16,.17,.16]);cube(v,x+.5,.007,z+.5,.018,.009,.91,[.18,.19,.18])}continue}
 for(let [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]])if(floor(x+dx,z+dz)){
 let xx=x+.5+dx*.502,zz=z+.5+dz*.502;
 for(let y of [.48,1.18,1.88])cube(v,xx,y,zz,dx?.012:.97,.018,dz?.012:.97,[.27,.28,.26]);
 if((x*7+z*3)%4===0){cube(v,xx,1.55,zz,dx?.025:.45,.28,dz?.025:.45,[.22,.24,.23]);cube(v,xx+dx*.015,1.55,zz+dz*.015,dx?.012:.34,.15,dz?.012:.34,[.52,.48,.31])}
 }
 }
}
function drawWeapon(n){
 const long=n===2?18:n===3?68:35,wide=n===1?19:12;
 document.getElementById('weaponArt').innerHTML=`<svg viewBox="0 0 300 260" preserveAspectRatio="xMidYMax meet"><defs><linearGradient id="metal"><stop stop-color="#101417"/><stop offset=".35" stop-color="#666b6b"/><stop offset=".52" stop-color="#353a3b"/><stop offset="1" stop-color="#111516"/></linearGradient><linearGradient id="cloth"><stop stop-color="#77765c"/><stop offset="1" stop-color="#292d25"/></linearGradient></defs><path d="M0 260 Q35 205 80 181 L120 201 95 260Z M300 260 Q270 204 210 180 L172 205 195 260Z" fill="url(#cloth)" stroke="#272b25" stroke-width="3"/><path d="M65 190 Q80 164 106 162 L130 184 109 210 79 210Z M235 190 Q220 160 192 163 L167 185 190 211 221 211Z" fill="#292d2b" stroke="#55594f" stroke-width="2"/><path d="M${150-wide/2} ${long} L${150+wide/2} ${long} 166 115 134 115Z" fill="url(#metal)" stroke="#15191a" stroke-width="2"/><path d="M133 70 L167 70 187 164 113 164Z" fill="url(#metal)" stroke="#15191a" stroke-width="3"/><path d="M113 159 L187 159 202 229 98 229Z" fill="url(#metal)" stroke="#121617" stroke-width="3"/><path d="M138 70 L138 53 162 53 162 70 M143 53 L143 47 157 47 157 53" stroke="#292d2e" stroke-width="4" fill="none"/>${Array.from({length:7},(_,i)=>'<path d="M'+(131-i*2)+' '+(85+i*10)+' H'+(169+i*2)+'" stroke="#141819" stroke-width="4"/>').join('')}<path d="M126 171 L174 171 179 211 121 211Z" fill="#252a2b" stroke="#777c79"/><path d="M135 175 H165 V184 H135Z" fill="#101415"/><circle cx="119" cy="184" r="3" fill="#92958b"/><circle cx="181" cy="184" r="3" fill="#92958b"/><path d="M108 229 H192 L180 260 H120Z" fill="#171b1c"/><path d="M115 233 H185" stroke="#747873" stroke-width="2"/></svg>`;
}
