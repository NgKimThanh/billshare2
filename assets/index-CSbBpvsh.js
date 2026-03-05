(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const u of r)if(u.type==="childList")for(const g of u.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&i(g)}).observe(document,{childList:!0,subtree:!0});function n(r){const u={};return r.integrity&&(u.integrity=r.integrity),r.referrerPolicy&&(u.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?u.credentials="include":r.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function i(r){if(r.ep)return;r.ep=!0;const u=n(r);fetch(r.href,u)}})();/**
 * @license lucide v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V=(t,a,n=[])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",t);return Object.keys(a).forEach(r=>{i.setAttribute(r,String(a[r]))}),n.length&&n.forEach(r=>{const u=V(...r);i.appendChild(u)}),i};var le=([t,a,n])=>V(t,a,n);/**
 * @license lucide v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ce=t=>Array.from(t.attributes).reduce((a,n)=>(a[n.name]=n.value,a),{}),ue=t=>typeof t=="string"?t:!t||!t.class?"":t.class&&typeof t.class=="string"?t.class.split(" "):t.class&&Array.isArray(t.class)?t.class:"",de=t=>t.flatMap(ue).map(n=>n.trim()).filter(Boolean).filter((n,i,r)=>r.indexOf(n)===i).join(" "),me=t=>t.replace(/(\w)(\w*)(_|-|\s*)/g,(a,n,i)=>n.toUpperCase()+i.toLowerCase()),F=(t,{nameAttr:a,icons:n,attrs:i})=>{var b;const r=t.getAttribute(a);if(r==null)return;const u=me(r),g=n[u];if(!g)return console.warn(`${t.outerHTML} icon name was not found in the provided icons object.`);const v=ce(t),[B,y,U]=g,E={...y,"data-lucide":r,...i,...v},w=de(["lucide",`lucide-${r}`,v,i]);w&&Object.assign(E,{class:w});const L=le([B,E,U]);return(b=t.parentNode)==null?void 0:b.replaceChild(L,t)};/**
 * @license lucide v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ge=["svg",h,[["path",{d:"M20 6 9 17l-5-5"}]]];/**
 * @license lucide v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pe=["svg",h,[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"7 10 12 15 17 10"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3"}]]];/**
 * @license lucide v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fe=["svg",h,[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]];/**
 * @license lucide v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const he=["svg",h,[["rect",{width:"5",height:"5",x:"3",y:"3",rx:"1"}],["rect",{width:"5",height:"5",x:"16",y:"3",rx:"1"}],["rect",{width:"5",height:"5",x:"3",y:"16",rx:"1"}],["path",{d:"M21 16h-3a2 2 0 0 0-2 2v3"}],["path",{d:"M21 21v.01"}],["path",{d:"M12 7v3a2 2 0 0 1-2 2H7"}],["path",{d:"M3 12h.01"}],["path",{d:"M12 3h.01"}],["path",{d:"M12 16v.01"}],["path",{d:"M16 12h1"}],["path",{d:"M21 12v.01"}],["path",{d:"M12 21v-1"}]]];/**
 * @license lucide v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ve=["svg",h,[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]]];/**
 * @license lucide v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x=["svg",h,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];/**
 * @license lucide v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P=({icons:t={},nameAttr:a="data-lucide",attrs:n={}}={})=>{if(!Object.values(t).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof document>"u")throw new Error("`createIcons()` only works in a browser environment.");const i=document.querySelectorAll(`[${a}]`);if(Array.from(i).forEach(r=>F(r,{nameAttr:a,icons:t,attrs:n})),a==="data-lucide"){const r=document.querySelectorAll("[icon-name]");r.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(r).forEach(u=>F(u,{nameAttr:"icon-name",icons:t,attrs:n})))}};var we=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function be(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var S={exports:{}};(function(t,a){(function(n,i){i(a)})(we,function(n){var i="scrollbars=0, resizable=1, menubar=0, left=100, top=100, width=550, height=440, toolbar=0, status=0";function r(e){return Object.keys(e).filter(function(o){return typeof e[o]<"u"&&e[o]!==""}).map(function(o){return"".concat(encodeURIComponent(o),"=").concat(encodeURIComponent(e[o]))}).join("&")}function u(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},o=e.fbAppId,s=e.url,l=e.redirectUri;if(!o)throw new Error("fbAppId is not defined");var c=r({app_id:o,display:"popup",redirect_uri:l,link:s});return"https://www.facebook.com/dialog/feed?".concat(c)}function g(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return window.open(u(e),"_blank",i)}function v(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},o=e.fbAppId,s=e.url,l=e.hashtag,c=e.redirectUri,m=e.quote;if(!o)throw new Error("fbAppId is not defined");var p=r({app_id:o,display:"popup",redirect_uri:c,href:s,hashtag:l,quote:m});return"https://www.facebook.com/dialog/share?".concat(p)}function B(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return window.open(v(e),"_blank",i)}function y(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},o=e.url;if(!o)throw new Error("url is not defined");var s=r({kid_directed_site:"0",sdk:"joey",u:o,display:"popup",ref:"plugin",src:"share_button"});return"https://www.facebook.com/sharer/sharer.php?".concat(s)}function U(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return window.open(y(e),"_blank",i)}function E(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},o=e.url,s=e.title,l=e.description,c=e.image,m=r({share_url:o,title:s,description:l,imageurl:c});return window.open("http://connect.mail.ru/share?".concat(m),"_blank",i)}function w(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},o=e.to,s=e.url,l=e.title,c=e.description,m=e.subject,p=r({subject:m,body:"".concat(l||"",`\r
`).concat(c||"",`\r
`).concat(s||"")});return"mailto:".concat(o||"","?").concat(p)}function L(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return window.location.assign(w(e))}function b(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},o=e.url,s=e.title,l=e.image,c=r({url:o,title:s,imageUrl:l});return"https://connect.ok.ru/offer?".concat(c)}function W(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return window.open(b(e),"_blank",i)}function M(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},o=e.url,s=e.title,l=r({url:o,text:s});return"https://t.me/share/url?".concat(l)}function $(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return window.open(M(e),"_blank",i)}function N(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},o=e.title,s=e.url,l=e.hashtags,c=l===void 0?[]:l,m=r({text:o,url:s,hashtags:c.join(",")});return"https://twitter.com/intent/tweet?".concat(m)}function G(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return window.open(N(e),"_blank",i)}function X(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},o=e.url,s=e.title,l=r({url:o,title:s});return window.open("https://www.reddit.com/submit?".concat(l),"_blank",i)}function z(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},o=e.description,s=e.url,l=e.media,c=r({url:s,description:o,media:l});return window.open("https://pinterest.com/pin/create/button/?".concat(c),"_blank",i)}function J(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},o=e.url,s=e.title,l=e.caption,c=e.tags,m=c===void 0?[]:c,p=e.posttype,ie=p===void 0?"link":p,se=r({canonicalUrl:o,title:s,caption:l,tags:m.join(","),posttype:ie});return window.open("https://www.tumblr.com/widgets/share/tool?".concat(se),"_blank",i)}function Y(){return!!window.navigator.userAgent.match(/Version\/[\d.]+.*Safari/)}function Z(e){return Y()?window.open(e):window.location.assign(e)}function C(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},o=e.url,s=e.title;if(!o&&!s)throw new Error("url and title not specified");var l=r({text:[s,o].filter(function(c){return c}).join(" ")});return"viber://forward?".concat(l)}function ee(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return Z(C(e))}var k=80;function T(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},o=e.url,s=e.image,l=e.isVkParse,c=e.description,m=e.title;c&&c.length>k&&(c="".concat(c.substr(0,k),"...")),m&&m.length>k&&(m="".concat(m.substr(0,k),"..."));var p;return l?p=r({url:o}):p=r({url:o,title:m,description:c,image:s,noparse:!0}),"https://vk.com/share.php?".concat(p)}function te(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return window.open(T(e),"_blank",i)}function j(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},o=e.phone,s=e.title,l=e.url,c=r({text:[s,l].filter(function(m){return m}).join(" "),phone:o});return"https://api.whatsapp.com/send?".concat(c)}function ne(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return window.open(j(e),"_blank",i)}function re(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},o=e.title,s=e.url,l=e.description,c=r({title:o,summary:l,url:s});return window.open("https://www.linkedin.com/shareArticle?mini=true&".concat(c),"_blank",i)}function ae(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},o=e.fbAppId,s=e.url;if(!o)throw new Error("fbAppId is not defined");var l=r({app_id:o,link:s});return window.location.assign("fb-messenger://share?".concat(l))}function oe(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},o=e.title,s=e.url;if(!s)throw new Error("url is not defined");var l=encodeURIComponent("".concat(s));return o&&(l="".concat(encodeURIComponent("".concat(o," "))).concat(l)),window.open("https://line.me/R/msg/text/?".concat(l),"_blank",i)}n.email=L,n.fbButton=U,n.fbFeed=g,n.fbShare=B,n.getEmailUrl=w,n.getFbButtonUrl=y,n.getFbFeedUrl=u,n.getFbShareUrl=v,n.getOkUrl=b,n.getTelegramUrl=M,n.getTwUrl=N,n.getViberUrl=C,n.getVkUrl=T,n.getWhatsappUrl=j,n.line=oe,n.linkedin=re,n.mail=E,n.messenger=ae,n.ok=W,n.pinterest=z,n.reddit=X,n.telegram=$,n.tumblr=J,n.tw=G,n.viber=ee,n.vk=te,n.whatsapp=ne})})(S,S.exports);var ye=S.exports;const Ee=be(ye);P({icons:{Plus:fe,Share2:ve,Download:pe,QrCode:he,X:x,Check:ge}});const d={totalAmount:0,rounding:0,friends:[]},H=document.getElementById("input-screen"),D=document.getElementById("result-screen"),ke=document.getElementById("total-amount"),_=document.getElementById("friend-name"),Ie=document.getElementById("add-friend-btn"),q=document.getElementById("friends-list"),O=document.getElementById("live-breakdown"),Ae=document.getElementById("breakdown-items"),Be=document.getElementById("confirm-btn"),R=document.querySelectorAll(".rounding-btn");ke.addEventListener("input",t=>{d.totalAmount=parseFloat(t.target.value)||0,A()});R.forEach(t=>{t.addEventListener("click",()=>{R.forEach(a=>a.classList.remove("active")),t.classList.add("active"),d.rounding=parseInt(t.dataset.value),A()})});Ie.addEventListener("click",K);_.addEventListener("keypress",t=>{t.key==="Enter"&&K()});function K(){const t=_.value.trim();t&&!d.friends.includes(t)&&(d.friends.push(t),_.value="",A())}function Ue(t){d.friends=d.friends.filter(a=>a!==t),A()}function I(){if(d.friends.length===0)return[];const t=d.totalAmount/d.friends.length;let a=d.friends.map(n=>({name:n,amount:t}));return d.rounding>0&&(a=a.map(n=>({...n,amount:Math.ceil(n.amount/d.rounding)*d.rounding}))),a}function f(t){return new Intl.NumberFormat("vi-VN",{style:"currency",currency:"VND"}).format(t)}function A(){q.innerHTML="",d.friends.forEach(a=>{const n=document.createElement("div");n.className="chip",n.innerHTML=`
      ${a}
      <span class="chip-remove" data-name="${a}">
        <i data-lucide="x" style="width:14px;height:14px;"></i>
      </span>
    `,q.appendChild(n)}),P({icons:{X:x}}),document.querySelectorAll(".chip-remove").forEach(a=>{a.addEventListener("click",()=>Ue(a.dataset.name))});const t=I();t.length>0&&d.totalAmount>0?(O.style.display="block",Ae.innerHTML=t.map(a=>`
      <div style="display:flex; justify-content:space-between; padding:0.5rem 0; border-bottom:1px solid #eee;">
        <span>${a.name}</span>
        <span style="font-weight:600;">${f(a.amount)}</span>
      </div>
    `).join("")):O.style.display="none"}Be.addEventListener("click",()=>{if(d.totalAmount<=0||d.friends.length===0){alert("Vui lòng nhập số tiền và ít nhất 1 người bạn.");return}Le()});function Le(){H.style.display="none",D.style.display="block";const t=I(),a=t.reduce((i,r)=>i+r.amount,0);document.getElementById("res-total").innerText=f(d.totalAmount),document.getElementById("res-people").innerText=d.friends.length,document.getElementById("res-avg").innerText=f(a/d.friends.length),document.getElementById("res-date").innerText=new Date().toLocaleDateString("vi-VN");const n=document.getElementById("result-table-body");n.innerHTML=t.map(i=>`
    <tr>
      <td>
        <div class="member-info">
          <div class="avatar">${i.name.charAt(0).toUpperCase()}</div>
          <span>${i.name}</span>
        </div>
      </td>
      <td style="font-weight:600;">${f(i.amount)}</td>
      <td><span class="badge" style="background: #FFF3E0; color: #E65100;">Chưa trả</span></td>
    </tr>
  `).join("")}document.getElementById("share-btn").addEventListener("click",()=>{const t=window.location.href;`${f(d.totalAmount)}${d.friends.length}`,Ee.facebook({url:t})||alert("Liên kết đã được sao chép vào clipboard!"),navigator.clipboard.writeText(t)});document.getElementById("download-btn").addEventListener("click",()=>{const t=I();let a=`BillShare - Kết quả chia tiền
`;a+=`Ngày: ${new Date().toLocaleDateString("vi-VN")}
`,a+=`Tổng bill: ${f(d.totalAmount)}
`,a+=`Số người: ${d.friends.length}
`,a+=`--------------------------
`,t.forEach(u=>{a+=`${u.name}: ${f(u.amount)}
`}),a+=`--------------------------
`,a+="Cảm ơn bạn đã sử dụng BillShare!";const n=new Blob([a],{type:"text/plain"}),i=URL.createObjectURL(n),r=document.createElement("a");r.href=i,r.download=`BillShare_${new Date().toISOString().slice(0,10)}.txt`,r.click(),URL.revokeObjectURL(i)});document.getElementById("back-btn").addEventListener("click",()=>{D.style.display="none",H.style.display="block"});const Q=document.getElementById("qr-modal"),Se=document.getElementById("qrcode-container"),_e=document.getElementById("close-modal");document.getElementById("pay-qr-btn").addEventListener("click",()=>{const t=I()[0];if(!t)return;const a=t.amount,n=`BillShare - ${t.name}`,g=`https://img.vietqr.io/image/MB-0331000123456-compact.png?amount=${a}&addInfo=${encodeURIComponent(n)}`;Se.innerHTML=`<img src="${g}" alt="VietQR">`,document.getElementById("qr-name").innerText="Người nhận: Nguyễn Văn A",document.getElementById("qr-amount").innerText=f(a),Q.classList.add("active")});_e.addEventListener("click",()=>{Q.classList.remove("active")});
