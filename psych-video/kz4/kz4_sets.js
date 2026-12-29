// =================== KZ4: Kazakh tags/title ===================
const mk=(css,html='')=>{const d=document.createElement('div');d.style.cssText=css;d.innerHTML=html;document.body.insertBefore(d,$('sub'));return d};
Object.assign(TAG,{H:['ХМ','#ff7a45'],A:['АМИГДАЛА','#e2453c'],M:['МЕНЕДЖЕР','#2f6fd6'],U:['БОЛАШАҚТАҒЫ ХМ','#6b7a99']});
$('title').innerHTML=`<span class="l"><span class="s">НЕГЕ</span> <span class="s">ІСТІ</span> <span class="s r">ЕРТЕҢГЕ</span></span><span class="l"><span class="s">ҚАЛДЫРАСЫҢ?</span></span><span class="sm"><span class="s">(БҰЛ ЖАЛҚАУЛЫҚ ЕМЕС)</span></span><span class="sm" style="color:#fff;font-size:30px;margin-top:14px"><span class="s">ХМ. НЕГЕ?</span></span>`;
$('title').querySelectorAll('.l').forEach(e=>e.style.fontSize='96px');
window.__S={BED,CLS,PRK,HQ,MTN,TIT};
