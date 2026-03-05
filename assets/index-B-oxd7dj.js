(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const u of o)if(u.type==="childList")for(const g of u.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&a(g)}).observe(document,{childList:!0,subtree:!0});function r(o){const u={};return o.integrity&&(u.integrity=o.integrity),o.referrerPolicy&&(u.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?u.credentials="include":o.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function a(o){if(o.ep)return;o.ep=!0;const u=r(o);fetch(o.href,u)}})();/**
 * @license lucide v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K=(t,n,r=[])=>{const a=document.createElementNS("http://www.w3.org/2000/svg",t);return Object.keys(n).forEach(o=>{a.setAttribute(o,String(n[o]))}),r.length&&r.forEach(o=>{const u=K(...o);a.appendChild(u)}),a};var fe=([t,n,r])=>K(t,n,r);/**
 * @license lucide v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ve=t=>Array.from(t.attributes).reduce((n,r)=>(n[r.name]=r.value,n),{}),ye=t=>typeof t=="string"?t:!t||!t.class?"":t.class&&typeof t.class=="string"?t.class.split(" "):t.class&&Array.isArray(t.class)?t.class:"",we=t=>t.flatMap(ye).map(r=>r.trim()).filter(Boolean).filter((r,a,o)=>o.indexOf(r)===a).join(" "),be=t=>t.replace(/(\w)(\w*)(_|-|\s*)/g,(n,r,a)=>r.toUpperCase()+a.toLowerCase()),V=(t,{nameAttr:n,icons:r,attrs:a})=>{var w;const o=t.getAttribute(n);if(o==null)return;const u=be(o),g=r[u];if(!g)return console.warn(`${t.outerHTML} icon name was not found in the provided icons object.`);const v=ve(t),[L,E,A]=g,k={...E,"data-lucide":o,...a,...v},y=we(["lucide",`lucide-${o}`,v,a]);y&&Object.assign(k,{class:y});const U=fe([L,k,A]);return(w=t.parentNode)==null?void 0:w.replaceChild(U,t)};/**
 * @license lucide v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ee=["svg",f,[["path",{d:"M20 6 9 17l-5-5"}]]];/**
 * @license lucide v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ke=["svg",f,[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"7 10 12 15 17 10"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3"}]]];/**
 * @license lucide v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ie=["svg",f,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]]];/**
 * @license lucide v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Be=["svg",f,[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]];/**
 * @license lucide v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Se=["svg",f,[["rect",{width:"5",height:"5",x:"3",y:"3",rx:"1"}],["rect",{width:"5",height:"5",x:"16",y:"3",rx:"1"}],["rect",{width:"5",height:"5",x:"3",y:"16",rx:"1"}],["path",{d:"M21 16h-3a2 2 0 0 0-2 2v3"}],["path",{d:"M21 21v.01"}],["path",{d:"M12 7v3a2 2 0 0 1-2 2H7"}],["path",{d:"M3 12h.01"}],["path",{d:"M12 3h.01"}],["path",{d:"M12 16v.01"}],["path",{d:"M16 12h1"}],["path",{d:"M21 12v.01"}],["path",{d:"M12 21v-1"}]]];/**
 * @license lucide v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Le=["svg",f,[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]]];/**
 * @license lucide v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q=["svg",f,[["path",{d:"M3 6h18"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17"}]]];/**
 * @license lucide v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W=["svg",f,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];/**
 * @license lucide v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N=({icons:t={},nameAttr:n="data-lucide",attrs:r={}}={})=>{if(!Object.values(t).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof document>"u")throw new Error("`createIcons()` only works in a browser environment.");const a=document.querySelectorAll(`[${n}]`);if(Array.from(a).forEach(o=>V(o,{nameAttr:n,icons:t,attrs:r})),n==="data-lucide"){const o=document.querySelectorAll("[icon-name]");o.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(o).forEach(u=>V(u,{nameAttr:"icon-name",icons:t,attrs:r})))}};var Ae=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Ue(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var _={exports:{}};(function(t,n){(function(r,a){a(n)})(Ae,function(r){var a="scrollbars=0, resizable=1, menubar=0, left=100, top=100, width=550, height=440, toolbar=0, status=0";function o(e){return Object.keys(e).filter(function(i){return typeof e[i]<"u"&&e[i]!==""}).map(function(i){return"".concat(encodeURIComponent(i),"=").concat(encodeURIComponent(e[i]))}).join("&")}function u(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},i=e.fbAppId,s=e.url,l=e.redirectUri;if(!i)throw new Error("fbAppId is not defined");var d=o({app_id:i,display:"popup",redirect_uri:l,link:s});return"https://www.facebook.com/dialog/feed?".concat(d)}function g(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return window.open(u(e),"_blank",a)}function v(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},i=e.fbAppId,s=e.url,l=e.hashtag,d=e.redirectUri,m=e.quote;if(!i)throw new Error("fbAppId is not defined");var p=o({app_id:i,display:"popup",redirect_uri:d,href:s,hashtag:l,quote:m});return"https://www.facebook.com/dialog/share?".concat(p)}function L(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return window.open(v(e),"_blank",a)}function E(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},i=e.url;if(!i)throw new Error("url is not defined");var s=o({kid_directed_site:"0",sdk:"joey",u:i,display:"popup",ref:"plugin",src:"share_button"});return"https://www.facebook.com/sharer/sharer.php?".concat(s)}function A(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return window.open(E(e),"_blank",a)}function k(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},i=e.url,s=e.title,l=e.description,d=e.image,m=o({share_url:i,title:s,description:l,imageurl:d});return window.open("http://connect.mail.ru/share?".concat(m),"_blank",a)}function y(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},i=e.to,s=e.url,l=e.title,d=e.description,m=e.subject,p=o({subject:m,body:"".concat(l||"",`\r
`).concat(d||"",`\r
`).concat(s||"")});return"mailto:".concat(i||"","?").concat(p)}function U(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return window.location.assign(y(e))}function w(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},i=e.url,s=e.title,l=e.image,d=o({url:i,title:s,imageUrl:l});return"https://connect.ok.ru/offer?".concat(d)}function ee(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return window.open(w(e),"_blank",a)}function O(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},i=e.url,s=e.title,l=o({url:i,text:s});return"https://t.me/share/url?".concat(l)}function te(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return window.open(O(e),"_blank",a)}function q(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},i=e.title,s=e.url,l=e.hashtags,d=l===void 0?[]:l,m=o({text:i,url:s,hashtags:d.join(",")});return"https://twitter.com/intent/tweet?".concat(m)}function ne(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return window.open(q(e),"_blank",a)}function re(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},i=e.url,s=e.title,l=o({url:i,title:s});return window.open("https://www.reddit.com/submit?".concat(l),"_blank",a)}function oe(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},i=e.description,s=e.url,l=e.media,d=o({url:s,description:i,media:l});return window.open("https://pinterest.com/pin/create/button/?".concat(d),"_blank",a)}function ae(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},i=e.url,s=e.title,l=e.caption,d=e.tags,m=d===void 0?[]:d,p=e.posttype,pe=p===void 0?"link":p,he=o({canonicalUrl:i,title:s,caption:l,tags:m.join(","),posttype:pe});return window.open("https://www.tumblr.com/widgets/share/tool?".concat(he),"_blank",a)}function ie(){return!!window.navigator.userAgent.match(/Version\/[\d.]+.*Safari/)}function se(e){return ie()?window.open(e):window.location.assign(e)}function x(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},i=e.url,s=e.title;if(!i&&!s)throw new Error("url and title not specified");var l=o({text:[s,i].filter(function(d){return d}).join(" ")});return"viber://forward?".concat(l)}function le(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return se(x(e))}var I=80;function H(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},i=e.url,s=e.image,l=e.isVkParse,d=e.description,m=e.title;d&&d.length>I&&(d="".concat(d.substr(0,I),"...")),m&&m.length>I&&(m="".concat(m.substr(0,I),"..."));var p;return l?p=o({url:i}):p=o({url:i,title:m,description:d,image:s,noparse:!0}),"https://vk.com/share.php?".concat(p)}function ce(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return window.open(H(e),"_blank",a)}function F(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},i=e.phone,s=e.title,l=e.url,d=o({text:[s,l].filter(function(m){return m}).join(" "),phone:i});return"https://api.whatsapp.com/send?".concat(d)}function de(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return window.open(F(e),"_blank",a)}function ue(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},i=e.title,s=e.url,l=e.description,d=o({title:i,summary:l,url:s});return window.open("https://www.linkedin.com/shareArticle?mini=true&".concat(d),"_blank",a)}function me(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},i=e.fbAppId,s=e.url;if(!i)throw new Error("fbAppId is not defined");var l=o({app_id:i,link:s});return window.location.assign("fb-messenger://share?".concat(l))}function ge(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},i=e.title,s=e.url;if(!s)throw new Error("url is not defined");var l=encodeURIComponent("".concat(s));return i&&(l="".concat(encodeURIComponent("".concat(i," "))).concat(l)),window.open("https://line.me/R/msg/text/?".concat(l),"_blank",a)}r.email=U,r.fbButton=A,r.fbFeed=g,r.fbShare=L,r.getEmailUrl=y,r.getFbButtonUrl=E,r.getFbFeedUrl=u,r.getFbShareUrl=v,r.getOkUrl=w,r.getTelegramUrl=O,r.getTwUrl=q,r.getViberUrl=x,r.getVkUrl=H,r.getWhatsappUrl=F,r.line=ge,r.linkedin=ue,r.mail=k,r.messenger=me,r.ok=ee,r.pinterest=oe,r.reddit=re,r.telegram=te,r.tumblr=ae,r.tw=ne,r.viber=le,r.vk=ce,r.whatsapp=de})})(_,_.exports);var _e=_.exports;const Me=Ue(_e);N({icons:{Plus:Be,Share2:Le,Download:ke,QrCode:Se,X:W,Check:Ee,History:Ie,Trash2:Q}});const c={totalAmount:0,rounding:0,friends:[]},T=document.getElementById("input-screen"),B=document.getElementById("result-screen"),Ne=document.getElementById("history-screen"),G=document.getElementById("nav-home"),X=document.getElementById("nav-history"),R=document.getElementById("history-list"),P=document.getElementById("history-empty"),Te=document.getElementById("clear-history-btn"),Ce=document.getElementById("total-amount"),M=document.getElementById("friend-name"),je=document.getElementById("add-friend-btn"),D=document.getElementById("friends-list"),$=document.getElementById("live-breakdown"),Oe=document.getElementById("breakdown-items"),qe=document.getElementById("confirm-btn"),J=document.querySelectorAll(".rounding-btn");Ce.addEventListener("input",t=>{let n=t.target.value.replace(/\D/g,"");n===""?(c.totalAmount=0,t.target.value=""):(c.totalAmount=parseInt(n)||0,t.target.value=c.totalAmount.toLocaleString("vi-VN")),S()});J.forEach(t=>{t.addEventListener("click",()=>{J.forEach(n=>n.classList.remove("active")),t.classList.add("active"),c.rounding=parseInt(t.dataset.value),S()})});je.addEventListener("click",z);M.addEventListener("keypress",t=>{t.key==="Enter"&&z()});function z(){const t=M.value.trim();t&&!c.friends.includes(t)&&(c.friends.push(t),M.value="",S())}function xe(t){c.friends=c.friends.filter(n=>n!==t),S()}function b(){if(c.friends.length===0)return[];const t=c.totalAmount/c.friends.length;let n=c.friends.map(r=>({name:r,amount:t}));return c.rounding>0&&(n=n.map(r=>({...r,amount:Math.round(r.amount/c.rounding)*c.rounding}))),n}function h(t){return new Intl.NumberFormat("vi-VN").format(t)+" ₫"}function S(){D.innerHTML="",c.friends.forEach(n=>{const r=document.createElement("div");r.className="chip",r.innerHTML=`
      ${n}
      <span class="chip-remove" data-name="${n}">
        <i data-lucide="x" style="width:14px;height:14px;"></i>
      </span>
    `,D.appendChild(r)}),N({icons:{X:W}}),document.querySelectorAll(".chip-remove").forEach(n=>{n.addEventListener("click",()=>xe(n.dataset.name))});const t=b();t.length>0&&c.totalAmount>0?($.style.display="block",Oe.innerHTML=t.map(n=>`
      <div style="display:flex; justify-content:space-between; padding:0.5rem 0; border-bottom:1px solid #eee;">
        <span>${n.name}</span>
        <span style="font-weight:600;">${h(n.amount)}</span>
      </div>
    `).join("")):$.style.display="none"}qe.addEventListener("click",()=>{if(c.totalAmount<=0||c.friends.length===0){alert("Vui lòng nhập số tiền và ít nhất 1 người bạn.");return}Y(),He()});function He(){const t=b(),n={id:Date.now(),date:new Date().toLocaleDateString("vi-VN"),total:c.totalAmount,people:c.friends.length,shares:t},r=JSON.parse(localStorage.getItem("billshare_history")||"[]");r.unshift(n),localStorage.setItem("billshare_history",JSON.stringify(r))}function Y(){T.style.display="none",B.style.display="block";const t=b(),n=t.reduce((a,o)=>a+o.amount,0);document.getElementById("res-total").innerText=h(c.totalAmount),document.getElementById("res-people").innerText=c.friends.length,document.getElementById("res-avg").innerText=h(n/c.friends.length),document.getElementById("res-date").innerText=new Date().toLocaleDateString("vi-VN");const r=document.getElementById("result-table-body");r.innerHTML=t.map(a=>`
    <tr>
      <td>
        <div class="member-info">
          <div class="avatar">${a.name.charAt(0).toUpperCase()}</div>
          <span>${a.name}</span>
        </div>
      </td>
      <td style="font-weight:600;">${h(a.amount)}</td>
      <td><span class="badge" style="background: #FFF3E0; color: #E65100;">Chưa trả</span></td>
    </tr>
  `).join("")}document.getElementById("share-btn").addEventListener("click",()=>{const t=window.location.href;`${h(c.totalAmount)}${c.friends.length}`,Me.facebook({url:t})||alert("Liên kết đã được sao chép vào clipboard!"),navigator.clipboard.writeText(t)});document.getElementById("download-btn").addEventListener("click",()=>{const t=b();let n=`BillShare - Kết quả chia tiền
`;n+=`Ngày: ${new Date().toLocaleDateString("vi-VN")}
`,n+=`Tổng bill: ${h(c.totalAmount)}
`,n+=`Số người: ${c.friends.length}
`,n+=`--------------------------
`,t.forEach(u=>{n+=`${u.name}: ${h(u.amount)}
`}),n+=`--------------------------
`,n+="Cảm ơn bạn đã sử dụng BillShare!";const r=new Blob([n],{type:"text/plain"}),a=URL.createObjectURL(r),o=document.createElement("a");o.href=a,o.download=`BillShare_${new Date().toISOString().slice(0,10)}.txt`,o.click(),URL.revokeObjectURL(a)});document.getElementById("back-btn").addEventListener("click",()=>{B.style.display="none",T.style.display="block"});const Z=document.getElementById("qr-modal"),Fe=document.getElementById("qrcode-container"),Ve=document.getElementById("close-modal");document.getElementById("pay-qr-btn").addEventListener("click",()=>{const t=b()[0];if(!t)return;const n=t.amount,r=`BillShare - ${t.name}`,g=`https://img.vietqr.io/image/MB-0331000123456-compact.png?amount=${n}&addInfo=${encodeURIComponent(r)}`;Fe.innerHTML=`<img src="${g}" alt="VietQR">`,document.getElementById("qr-name").innerText="Người nhận: Nguyễn Văn A",document.getElementById("qr-amount").innerText=h(n),Z.classList.add("active")});Ve.addEventListener("click",()=>{Z.classList.remove("active")});G.addEventListener("click",t=>{t.preventDefault(),C("home")});X.addEventListener("click",t=>{t.preventDefault(),C("history"),j()});function C(t){T.style.display=t==="home"?"block":"none",B.style.display="none",Ne.style.display=t==="history"?"block":"none",G.classList.toggle("active",t==="home"),X.classList.toggle("active",t==="history")}function j(){const t=JSON.parse(localStorage.getItem("billshare_history")||"[]");if(t.length===0){R.innerHTML="",P.style.display="block";return}P.style.display="none",R.innerHTML=t.map(n=>`
    <div class="history-item" data-id="${n.id}">
      <div class="history-info">
        <h4>Hóa đơn ${n.date}</h4>
        <p>${h(n.total)} - ${n.people} người</p>
      </div>
      <div class="history-actions">
        <button class="delete-history-btn" data-id="${n.id}">
          <i data-lucide="trash-2" style="width:18px;height:18px;"></i>
        </button>
      </div>
    </div>
  `).join(""),N({icons:{Trash2:Q}}),document.querySelectorAll(".history-item").forEach(n=>{n.addEventListener("click",r=>{if(r.target.closest(".delete-history-btn"))return;const a=t.find(o=>o.id==n.dataset.id);Re(a)})}),document.querySelectorAll(".delete-history-btn").forEach(n=>{n.addEventListener("click",r=>{r.stopPropagation();const a=n.dataset.id,o=t.filter(u=>u.id!=a);localStorage.setItem("billshare_history",JSON.stringify(o)),j()})})}function Re(t){c.totalAmount=t.total,c.friends=t.shares.map(n=>n.name),Y(),C("none"),B.style.display="block"}Te.addEventListener("click",()=>{confirm("Bạn có chắc chắn muốn xóa tất cả lịch sử?")&&(localStorage.removeItem("billshare_history"),j())});
