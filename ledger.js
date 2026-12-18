(()=>{"use strict";const W=Object.freeze({baseCurrency:"CNY",commonCurrencies:["EUR","CHF","HKD"],lastCurrency:"CNY"}),ae=Object.freeze(["\u9910\u996E","\u4EA4\u901A","\u4F4F\u5BBF","\u95E8\u7968","\u8D2D\u7269","\u5176\u4ED6"]),U=Object.freeze(["#D96C42","#217D91","#5C8E62","#8B6AA8","#C58B32","#4F72A2","#B85F76","#4E8F86","#9A6B4F","#68798E"]),Le=Object.freeze([["CNY","\u4EBA\u6C11\u5E01","Chinese Yuan","\xA5","\u4E2D\u56FD \u5927\u9646 \u4EBA\u6C11\u5E01 rmb yuan renminbi"],["HKD","\u6E2F\u5E01","Hong Kong Dollar","HK$","\u9999\u6E2F \u6E2F\u5143 hongkong"],["MOP","\u6FB3\u95E8\u5143","Macanese Pataca","MOP$","\u6FB3\u95E8 \u6FB3\u5E01 macau pataca"],["TWD","\u65B0\u53F0\u5E01","New Taiwan Dollar","NT$","\u53F0\u6E7E \u53F0\u5E01 taiwan"],["EUR","\u6B27\u5143","Euro","\u20AC","\u6B27\u76DF \u6B27\u6D32 eurozone europe"],["CHF","\u745E\u58EB\u6CD5\u90CE","Swiss Franc","CHF","\u745E\u58EB \u5217\u652F\u6566\u58EB\u767B switzerland liechtenstein"],["USD","\u7F8E\u5143","US Dollar","$","\u7F8E\u56FD \u7F8E\u91D1 united states america usa"],["GBP","\u82F1\u9551","British Pound","\xA3","\u82F1\u56FD \u8054\u5408\u738B\u56FD britain uk sterling"],["JPY","\u65E5\u5143","Japanese Yen","\xA5","\u65E5\u672C japan yen"],["KRW","\u97E9\u5143","South Korean Won","\u20A9","\u97E9\u56FD korea won"],["SGD","\u65B0\u52A0\u5761\u5143","Singapore Dollar","S$","\u65B0\u52A0\u5761 singapore \u65B0\u5E01"],["MYR","\u9A6C\u6765\u897F\u4E9A\u6797\u5409\u7279","Malaysian Ringgit","RM","\u9A6C\u6765\u897F\u4E9A malaysia \u9A6C\u5E01"],["THB","\u6CF0\u94E2","Thai Baht","\u0E3F","\u6CF0\u56FD thailand baht"],["IDR","\u5370\u5EA6\u5C3C\u897F\u4E9A\u76FE","Indonesian Rupiah","Rp","\u5370\u5EA6\u5C3C\u897F\u4E9A \u5370\u5C3C indonesia rupiah"],["PHP","\u83F2\u5F8B\u5BBE\u6BD4\u7D22","Philippine Peso","\u20B1","\u83F2\u5F8B\u5BBE philippines peso"],["VND","\u8D8A\u5357\u76FE","Vietnamese Dong","\u20AB","\u8D8A\u5357 vietnam dong"],["KHR","\u67EC\u57D4\u5BE8\u745E\u5C14","Cambodian Riel","\u17DB","\u67EC\u57D4\u5BE8 cambodia riel"],["LAK","\u8001\u631D\u57FA\u666E","Lao Kip","\u20AD","\u8001\u631D laos kip"],["MMK","\u7F05\u7538\u5143","Myanmar Kyat","K","\u7F05\u7538 myanmar burma kyat"],["BND","\u6587\u83B1\u5143","Brunei Dollar","B$","\u6587\u83B1 brunei"],["INR","\u5370\u5EA6\u5362\u6BD4","Indian Rupee","\u20B9","\u5370\u5EA6 india rupee"],["PKR","\u5DF4\u57FA\u65AF\u5766\u5362\u6BD4","Pakistani Rupee","\u20A8","\u5DF4\u57FA\u65AF\u5766 pakistan rupee"],["BDT","\u5B5F\u52A0\u62C9\u5854\u5361","Bangladeshi Taka","\u09F3","\u5B5F\u52A0\u62C9\u56FD bangladesh taka"],["LKR","\u65AF\u91CC\u5170\u5361\u5362\u6BD4","Sri Lankan Rupee","Rs","\u65AF\u91CC\u5170\u5361 sri lanka rupee"],["NPR","\u5C3C\u6CCA\u5C14\u5362\u6BD4","Nepalese Rupee","\u0930\u0942","\u5C3C\u6CCA\u5C14 nepal rupee"],["MVR","\u9A6C\u5C14\u4EE3\u592B\u62C9\u83F2\u4E9A","Maldivian Rufiyaa","Rf","\u9A6C\u5C14\u4EE3\u592B maldives rufiyaa"],["AED","\u963F\u8054\u914B\u8FEA\u62C9\u59C6","UAE Dirham","\u062F.\u0625","\u963F\u8054\u914B \u8FEA\u62DC dubai united arab emirates"],["SAR","\u6C99\u7279\u91CC\u4E9A\u5C14","Saudi Riyal","\uFDFC","\u6C99\u7279\u963F\u62C9\u4F2F saudi arabia riyal"],["QAR","\u5361\u5854\u5C14\u91CC\u4E9A\u5C14","Qatari Riyal","\uFDFC","\u5361\u5854\u5C14 qatar riyal"],["KWD","\u79D1\u5A01\u7279\u7B2C\u7EB3\u5C14","Kuwaiti Dinar","\u062F.\u0643","\u79D1\u5A01\u7279 kuwait dinar"],["BHD","\u5DF4\u6797\u7B2C\u7EB3\u5C14","Bahraini Dinar",".\u062F.\u0628","\u5DF4\u6797 bahrain dinar"],["OMR","\u963F\u66FC\u91CC\u4E9A\u5C14","Omani Rial","\uFDFC","\u963F\u66FC oman rial"],["JOD","\u7EA6\u65E6\u7B2C\u7EB3\u5C14","Jordanian Dinar","\u062F.\u0627","\u7EA6\u65E6 jordan dinar"],["ILS","\u4EE5\u8272\u5217\u65B0\u8C22\u514B\u5C14","Israeli New Shekel","\u20AA","\u4EE5\u8272\u5217 israel shekel"],["TRY","\u571F\u8033\u5176\u91CC\u62C9","Turkish Lira","\u20BA","\u571F\u8033\u5176 t\xFCrkiye turkey lira"],["GEL","\u683C\u9C81\u5409\u4E9A\u62C9\u91CC","Georgian Lari","\u20BE","\u683C\u9C81\u5409\u4E9A georgia lari"],["AMD","\u4E9A\u7F8E\u5C3C\u4E9A\u5FB7\u62C9\u59C6","Armenian Dram","\u058F","\u4E9A\u7F8E\u5C3C\u4E9A armenia dram"],["AZN","\u963F\u585E\u62DC\u7586\u9A6C\u7EB3\u7279","Azerbaijani Manat","\u20BC","\u963F\u585E\u62DC\u7586 azerbaijan manat"],["KZT","\u54C8\u8428\u514B\u65AF\u5766\u575A\u6208","Kazakhstani Tenge","\u20B8","\u54C8\u8428\u514B\u65AF\u5766 kazakhstan tenge"],["UZS","\u4E4C\u5179\u522B\u514B\u65AF\u5766\u82CF\u59C6","Uzbekistani Som","so\u02BBm","\u4E4C\u5179\u522B\u514B\u65AF\u5766 uzbekistan som"],["RUB","\u4FC4\u7F57\u65AF\u5362\u5E03","Russian Ruble","\u20BD","\u4FC4\u7F57\u65AF russian russia ruble"],["UAH","\u4E4C\u514B\u5170\u683C\u91CC\u592B\u7EB3","Ukrainian Hryvnia","\u20B4","\u4E4C\u514B\u5170 ukraine hryvnia"],["PLN","\u6CE2\u5170\u5179\u7F57\u63D0","Polish Zloty","z\u0142","\u6CE2\u5170 poland zloty"],["CZK","\u6377\u514B\u514B\u6717","Czech Koruna","K\u010D","\u6377\u514B czechia czech koruna"],["HUF","\u5308\u7259\u5229\u798F\u6797","Hungarian Forint","Ft","\u5308\u7259\u5229 hungary forint"],["RON","\u7F57\u9A6C\u5C3C\u4E9A\u5217\u4F0A","Romanian Leu","lei","\u7F57\u9A6C\u5C3C\u4E9A romania leu"],["BGN","\u4FDD\u52A0\u5229\u4E9A\u5217\u5F17","Bulgarian Lev","\u043B\u0432","\u4FDD\u52A0\u5229\u4E9A bulgaria lev"],["RSD","\u585E\u5C14\u7EF4\u4E9A\u7B2C\u7EB3\u5C14","Serbian Dinar","\u0434\u0438\u043D","\u585E\u5C14\u7EF4\u4E9A serbia dinar"],["SEK","\u745E\u5178\u514B\u6717","Swedish Krona","kr","\u745E\u5178 sweden krona"],["NOK","\u632A\u5A01\u514B\u6717","Norwegian Krone","kr","\u632A\u5A01 norway krone"],["DKK","\u4E39\u9EA6\u514B\u6717","Danish Krone","kr","\u4E39\u9EA6 denmark krone"],["ISK","\u51B0\u5C9B\u514B\u6717","Icelandic Krona","kr","\u51B0\u5C9B iceland krona"],["CAD","\u52A0\u62FF\u5927\u5143","Canadian Dollar","C$","\u52A0\u62FF\u5927 canada \u52A0\u5143"],["AUD","\u6FB3\u5927\u5229\u4E9A\u5143","Australian Dollar","A$","\u6FB3\u5927\u5229\u4E9A \u6FB3\u6D32 australia \u6FB3\u5143"],["NZD","\u65B0\u897F\u5170\u5143","New Zealand Dollar","NZ$","\u65B0\u897F\u5170 new zealand \u7EBD\u5E01"],["MXN","\u58A8\u897F\u54E5\u6BD4\u7D22","Mexican Peso","Mex$","\u58A8\u897F\u54E5 mexico peso"],["BRL","\u5DF4\u897F\u96F7\u4E9A\u5C14","Brazilian Real","R$","\u5DF4\u897F brazil real"],["ARS","\u963F\u6839\u5EF7\u6BD4\u7D22","Argentine Peso","AR$","\u963F\u6839\u5EF7 argentina peso"],["CLP","\u667A\u5229\u6BD4\u7D22","Chilean Peso","CLP$","\u667A\u5229 chile peso"],["COP","\u54E5\u4F26\u6BD4\u4E9A\u6BD4\u7D22","Colombian Peso","COL$","\u54E5\u4F26\u6BD4\u4E9A colombia peso"],["PEN","\u79D8\u9C81\u7D22\u5C14","Peruvian Sol","S/","\u79D8\u9C81 peru sol"],["UYU","\u4E4C\u62C9\u572D\u6BD4\u7D22","Uruguayan Peso","$U","\u4E4C\u62C9\u572D uruguay peso"],["BOB","\u73BB\u5229\u7EF4\u4E9A\u8BFA","Bolivian Boliviano","Bs","\u73BB\u5229\u7EF4\u4E9A bolivia boliviano"],["ZAR","\u5357\u975E\u5170\u7279","South African Rand","R","\u5357\u975E south africa rand"],["EGP","\u57C3\u53CA\u9551","Egyptian Pound","E\xA3","\u57C3\u53CA egypt pound"],["MAD","\u6469\u6D1B\u54E5\u8FEA\u62C9\u59C6","Moroccan Dirham","\u062F.\u0645.","\u6469\u6D1B\u54E5 morocco dirham"],["KES","\u80AF\u5C3C\u4E9A\u5148\u4EE4","Kenyan Shilling","KSh","\u80AF\u5C3C\u4E9A kenya shilling"],["TZS","\u5766\u6851\u5C3C\u4E9A\u5148\u4EE4","Tanzanian Shilling","TSh","\u5766\u6851\u5C3C\u4E9A tanzania shilling"],["NGN","\u5C3C\u65E5\u5229\u4E9A\u5948\u62C9","Nigerian Naira","\u20A6","\u5C3C\u65E5\u5229\u4E9A nigeria naira"],["GHS","\u52A0\u7EB3\u585E\u5730","Ghanaian Cedi","\u20B5","\u52A0\u7EB3 ghana cedi"],["ETB","\u57C3\u585E\u4FC4\u6BD4\u4E9A\u6BD4\u5C14","Ethiopian Birr","Br","\u57C3\u585E\u4FC4\u6BD4\u4E9A ethiopia birr"],["MUR","\u6BDB\u91CC\u6C42\u65AF\u5362\u6BD4","Mauritian Rupee","\u20A8","\u6BDB\u91CC\u6C42\u65AF mauritius rupee"],["FJD","\u6590\u6D4E\u5143","Fijian Dollar","FJ$","\u6590\u6D4E fiji"],["XPF","\u592A\u5E73\u6D0B\u6CD5\u90CE","CFP Franc","\u20A3","\u6CD5\u5C5E\u6CE2\u5229\u5C3C\u897F\u4E9A \u65B0\u5580\u91CC\u591A\u5C3C\u4E9A tahiti cfp"],["XCD","\u4E1C\u52A0\u52D2\u6BD4\u5143","East Caribbean Dollar","EC$","\u4E1C\u52A0\u52D2\u6BD4 caribbean"],["JMD","\u7259\u4E70\u52A0\u5143","Jamaican Dollar","J$","\u7259\u4E70\u52A0 jamaica"],["DOP","\u591A\u7C73\u5C3C\u52A0\u6BD4\u7D22","Dominican Peso","RD$","\u591A\u7C73\u5C3C\u52A0 dominican peso"],["CRC","\u54E5\u65AF\u8FBE\u9ECE\u52A0\u79D1\u6717","Costa Rican Colon","\u20A1","\u54E5\u65AF\u8FBE\u9ECE\u52A0 costa rica colon"],["PAB","\u5DF4\u62FF\u9A6C\u5DF4\u6CE2\u4E9A","Panamanian Balboa","B/.","\u5DF4\u62FF\u9A6C panama balboa"],["MNT","\u8499\u53E4\u56FE\u683C\u91CC\u514B","Mongolian Tugrik","\u20AE","\u8499\u53E4 mongolia tugrik"]].map(([e,t,r,n,a])=>({code:e,nameZh:t,nameEn:r,symbol:n,aliases:a})));function Pe(e){const t=new Map(e.map(r=>[r.code,r]));if(typeof Intl.supportedValuesOf!="function"||typeof Intl.DisplayNames!="function")return Object.freeze([...t.values()]);try{const r=new Intl.DisplayNames(["zh-CN"],{type:"currency"}),n=new Intl.DisplayNames(["en"],{type:"currency"});Intl.supportedValuesOf("currency").forEach(a=>{if(t.has(a))return;const s=new Intl.NumberFormat("en",{style:"currency",currency:a,currencyDisplay:"narrowSymbol"}).formatToParts(0).find(d=>d.type==="currency");t.set(a,{code:a,nameZh:r.of(a)||a,nameEn:n.of(a)||a,symbol:s?.value||a,aliases:""})})}catch{return Object.freeze([...t.values()])}return Object.freeze([...t.values()].sort((r,n)=>r.code.localeCompare(n.code)))}const se=Pe(Le),O=new Map(se.map(e=>[e.code,e])),qe=new Map(se.map(e=>[e.code,ie([e.code,e.nameZh,e.nameEn,e.symbol,e.aliases].join(" "))]));let c=null,T="",z=null,H="local",i=null,ye=!1,R="entry",E=null,S=null,x="common",Z="",_="",I=null,F=null,C=null,B=null,le=0,he=Promise.resolve();function ie(e){return String(e||"").normalize("NFKD").toLocaleLowerCase().replace(/[\s._/-]+/g,"")}function u(e=""){return String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function m(e=""){return u(e).replace(/`/g,"&#96;")}function $(e){return JSON.parse(JSON.stringify(e))}function Q(e){return globalThis.crypto&&typeof globalThis.crypto.randomUUID=="function"?`${e}-${globalThis.crypto.randomUUID()}`:`${e}-${Date.now()}-${Math.random().toString(36).slice(2,10)}`}function X(e){const t=Array.from(String(e||"").trim());if(!t.length)return"?";const r=t.findIndex(a=>/\p{Script=Han}/u.test(a));if(r>=0){const a=t[r];if(["\u5C0F","\u963F","\u8001"].includes(a)){const s=t.slice(r+1).find(d=>/\p{Script=Han}/u.test(d));if(s)return s}return a}const n=t.find(a=>/[A-Za-z]/.test(a));return n?n.toUpperCase():t[0].toUpperCase()}function oe(e){const t=new Set(e.map(r=>r.color.toUpperCase()));return U.find(r=>!t.has(r.toUpperCase()))||U[e.length%U.length]}function ee(e){return/^#[0-9a-f]{6}$/i.test(String(e||""))}function de(e){const t=String(e??"").trim().replace(/,/g,"");if(!/^(?:\d+|\d*\.\d{1,2})$/.test(t))return null;const[r="0",n=""]=t.split("."),a=Number(r)*100+Number(n.padEnd(2,"0"));return Number.isSafeInteger(a)?a:null}function ve(e){return Number.isSafeInteger(e)?(e/100).toFixed(2):""}function k(e,t){const r=Number(e||0)/100;try{return new Intl.NumberFormat("zh-CN",{style:"currency",currency:t,minimumFractionDigits:2,maximumFractionDigits:2}).format(r)}catch{return`${t} ${r.toFixed(2)}`}}function Oe(){return{version:1,settings:$(W),travelers:[],bills:[],updatedAt:new Date().toISOString()}}function ce(e){const t=Oe();if(!e||typeof e!="object")return t;const r=Array.isArray(e.travelers)?e.travelers:[],n=new Set,a=r.flatMap((g,v)=>{const b=String(g?.name||"").trim().slice(0,30);let w=String(g?.id||"").trim();if(!b)return[];(!w||n.has(w))&&(w=Q("person")),n.add(w);const q=ee(g?.color)?g.color.toUpperCase():U[v%U.length];return[{id:w,name:b,initial:X(b),color:q}]}),s=new Set(a.map(g=>g.id)),d=String(e.settings?.baseCurrency||W.baseCurrency).toUpperCase(),l=O.has(d)?d:W.baseCurrency,o=[...new Set((Array.isArray(e.settings?.commonCurrencies)?e.settings.commonCurrencies:W.commonCurrencies).map(g=>String(g).toUpperCase()).filter(g=>O.has(g)&&g!==l))],f=new Set([l,...o]),p=String(e.settings?.lastCurrency||l).toUpperCase(),y=f.has(p)?p:l,h=(Array.isArray(e.bills)?e.bills:[]).flatMap(g=>{const v=Number(g?.originalAmountCents),b=Number(g?.baseAmountCents),w=String(g?.currency||l).toUpperCase(),q=String(g?.payerId||""),Y=[...new Set(Array.isArray(g?.participantIds)?g.participantIds.map(String):[])].filter(be=>s.has(be));if(!Number.isSafeInteger(v)||v<=0)return[];if(!Number.isSafeInteger(b)||b<=0)return[];if(!O.has(w)||!s.has(q)||!Y.length)return[];const ne=ae.includes(g?.category)?g.category:"\u5176\u4ED6";return[{id:String(g.id||Q("bill")),originalAmountCents:v,baseAmountCents:b,currency:w,category:ne,note:typeof g.note=="string"?g.note.trim().slice(0,160):"",orderedAt:typeof g.orderedAt=="string"?g.orderedAt:"",payerId:q,participantIds:Y,createdAt:typeof g.createdAt=="string"?g.createdAt:new Date().toISOString(),updatedAt:typeof g.updatedAt=="string"?g.updatedAt:new Date().toISOString()}]});return{version:1,settings:{baseCurrency:l,commonCurrencies:o,lastCurrency:y},travelers:a,bills:h,updatedAt:typeof e.updatedAt=="string"?e.updatedAt:t.updatedAt}}function Ce(e,t={}){const r=globalThis.TravelRuntimeStorage;if(r?.createAdapter)return r.createAdapter({...t,mode:"local",tripId:e,collections:["settings","travelers","bills"]});const n=t.storageKey||`travel-plan:runtime:v1:${encodeURIComponent(String(e||"default-trip"))}`;let a=null,s=t.storage;if(!s)try{s=globalThis.localStorage||null}catch{s=null}function d(){if(!s)return a?$(a):null;try{const o=s.getItem(n);if(!o)return a?$(a):null;const f=JSON.parse(o);return a=f&&typeof f=="object"?f:null,a?$(a):null}catch(o){return console.warn("TravelLedger could not read localStorage; using memory for this tab.",o),s=null,a?$(a):null}}function l(o){const p={...d()||{},version:1,settings:$(o.settings),travelers:$(o.travelers),bills:$(o.bills),updatedAt:o.updatedAt};if(a=p,s)try{s.setItem(n,JSON.stringify(p))}catch(y){console.warn("TravelLedger could not write localStorage; using memory for this tab.",y),s=null}return Object.assign(o,$(p)),$(p)}return{mode:"local",tripId:e,storageKey:n,async load(){return d()},async save(o){return l(o)}}}function Se(e,t={}){const r=globalThis.TravelRuntimeStorage;if(r?.createAdapter)return r.createAdapter({...t,mode:"d1",tripId:e,collections:["settings","travelers","bills"]});let n=null;const a=["bills","travelers"],s=String(t.apiBase||"/api/trip").trim();if(!/^\/(?!\/)/.test(s)||s.includes("\\")||/[?#]/.test(s))throw new Error("D1 apiBase must be a same-origin absolute path");const l=`${s.replace(/\/+$/,"")||"/"}/${encodeURIComponent(e)}?collections=bills%2Ctravelers`;return{mode:"d1",async load(){const o=await fetch(l,{cache:"no-store"});if(!o.ok)throw new Error(`API ${o.status}`);return n=await o.json(),n},async save(o){const f=[];for(const y of a){const h=new Map((n?.[y]||[]).map(v=>[v.id,v])),g=new Map((o[y]||[]).map(v=>[v.id,v]));h.forEach((v,b)=>{g.has(b)||f.push({op:"delete",collection:y,id:b})}),g.forEach((v,b)=>{JSON.stringify(h.get(b))!==JSON.stringify(v)&&f.push({op:"upsert",collection:y,id:b,value:v})})}const p=await fetch(l,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({changes:f})});if(!p.ok)throw new Error(`API ${p.status}`);n=await p.json(),Object.assign(o,n)}}}async function Fe(e,t){if(t.config&&typeof t.config=="object")return t.config;if(globalThis.TRAVEL_PLAN_CONFIG&&typeof globalThis.TRAVEL_PLAN_CONFIG=="object")return globalThis.TRAVEL_PLAN_CONFIG;if(t.configUrl===!1)return{};const r=t.configUrl||e.dataset.tripConfigUrl||"trip-data.json";try{const n=await fetch(r,{cache:"no-store"});if(n.ok){const a=await n.json();return a?.config&&typeof a.config=="object"?a.config:a}}catch{}return{}}function je(e,t,r){const n=t.persistence&&typeof t.persistence=="object"?t.persistence:{},a=r?.persistence&&typeof r.persistence=="object"?r.persistence:{},s=t.persistenceMode||n.mode||e.dataset.ledgerPersistence||a.mode,d=Array.isArray(n.sharedCollections)?n.sharedCollections:Array.isArray(a.sharedCollections)?a.sharedCollections:[],o=String(s||"").trim().toLowerCase()==="d1"&&d.includes("ledger")?"d1":"local",f={...a.d1&&typeof a.d1=="object"?a.d1:{},...n.d1&&typeof n.d1=="object"?n.d1:{},...t.d1&&typeof t.d1=="object"?t.d1:{}};a.apiBase&&(f.apiBase=a.apiBase),n.apiBase&&(f.apiBase=n.apiBase);const p={...a.local&&typeof a.local=="object"?a.local:{},...n.local&&typeof n.local=="object"?n.local:{}};return t.storage&&(p.storage=t.storage),t.storageKey&&(p.storageKey=t.storageKey),{mode:o,d1Options:f,localOptions:p}}async function Ke(e,t){const r=t.tripId||e.dataset.tripId||document.documentElement.dataset.tripId||document.body?.dataset.tripId;if(r)return String(r);if(globalThis.TRAVEL_PLAN_DATA?.metadata?.tripId)return String(globalThis.TRAVEL_PLAN_DATA.metadata.tripId);try{const a=t.travelDataUrl||e.dataset.travelDataUrl||"trip-data.json",s=await fetch(a,{cache:"no-store"});if(s.ok){const d=await s.json();if(d?.metadata?.tripId)return String(d.metadata.tripId)}}catch{}return location.pathname.replace(/[^a-z0-9\u3400-\u9fff]+/gi,"-").replace(/^-|-$/g,"")||"default-trip"}function M(e){return i.travelers.find(t=>t.id===e)}function D(e){return O.get(e)||{code:e,nameZh:e,nameEn:e,symbol:e}}function ue(e=""){return[...new Set([i.settings.baseCurrency,...i.settings.commonCurrencies,e].filter(t=>O.has(t)))]}function $e(e){const t=e.participantIds.filter(a=>M(a));if(!t.length)return new Map;const r=Math.floor(e.baseAmountCents/t.length);let n=e.baseAmountCents-r*t.length;return new Map(t.map(a=>{const s=r+(n>0?1:0);return n-=n>0?1:0,[a,s]}))}function Ue(){const e=i.travelers.map(l=>({traveler:l,paidCents:0,owedCents:0,netCents:0,billIds:[]})),t=new Map(e.map(l=>[l.traveler.id,l]));i.bills.forEach(l=>{const o=t.get(l.payerId);o&&(o.paidCents+=l.baseAmountCents,o.billIds.push(l.id)),$e(l).forEach((f,p)=>{const y=t.get(p);y&&(y.owedCents+=f,y.billIds.includes(l.id)||y.billIds.push(l.id))})}),e.forEach(l=>{l.netCents=l.paidCents-l.owedCents});const r=e.filter(l=>l.netCents<0).map(l=>({id:l.traveler.id,amount:-l.netCents})).sort((l,o)=>o.amount-l.amount||l.id.localeCompare(o.id)),n=e.filter(l=>l.netCents>0).map(l=>({id:l.traveler.id,amount:l.netCents})).sort((l,o)=>o.amount-l.amount||l.id.localeCompare(o.id)),a=new Map,s=(l,o)=>{const f=l.findIndex(b=>b>0);if(f<0)return[];const p=`${l.join(",")}|${o.join(",")}`;if(a.has(p))return a.get(p);const y=Math.max(l.filter(b=>b>0).length,o.filter(b=>b>0).length);let h=null;const g=new Set;for(let b=0;b<o.length;b+=1){const w=o[b];if(w<=0||g.has(w))continue;g.add(w);const q=Math.min(l[f],w),Y=l.slice(),ne=o.slice();Y[f]-=q,ne[b]-=q;const be=s(Y,ne),Me=[{debtorIndex:f,creditorIndex:b,amountCents:q},...be];if((!h||Me.length<h.length)&&(h=Me),h.length===y)break}const v=h||[];return a.set(p,v),v},d=s(r.map(l=>l.amount),n.map(l=>l.amount)).map(l=>({fromId:r[l.debtorIndex].id,toId:n[l.creditorIndex].id,amountCents:l.amountCents}));return{totalCents:i.bills.reduce((l,o)=>l+o.baseAmountCents,0),members:e,transfers:d}}function L(e,t="normal"){return e?`<span class="ledger-avatar ledger-avatar-${m(t)}" style="--ledger-avatar-color:${m(e.color)}" aria-hidden="true">${u(e.initial)}</span>`:""}function Ae(e,t,r,n){return`
      <label class="ledger-person-choice">
        <input class="ledger-person-input" type="${t}" name="${m(r)}" value="${m(e.id)}" ${n?"checked":""}>
        <span class="ledger-person-visual">
          ${L(e)}
          <span class="ledger-person-check" aria-hidden="true">\u2713</span>
        </span>
        <span class="ledger-person-name">${u(e.name)}</span>
      </label>`}function ze(e){return ue(e).map(t=>{const r=D(t);return`<button class="ledger-currency-option" type="button" data-ledger-action="choose-bill-currency" data-ledger-code="${m(t)}" ${t===e?'aria-current="true"':""}><b>${u(t)}</b><span>${u(r.nameZh)}</span></button>`}).join("")}function He(){const e=i.bills.find(o=>o.id===E)||null,t=e?null:I,r=e?.currency||t?.currency||i.settings.lastCurrency,n=i.settings.baseCurrency,a=r!==n,s=new Set(e?.participantIds||t?.participantIds||i.travelers.map(o=>o.id)),d=e?.payerId||t?.payerId||"",l=e?.category||t?.category||"\u9910\u996E";return`
      <section class="ledger-entry-card" aria-labelledby="ledger-bill-form-title">
        <div class="ledger-section-heading">
          <div>
            <p class="ledger-section-kicker">${e?"\u7F16\u8F91\u8D26\u5355":"\u8BB0\u4E00\u7B14"}</p>
            <h2 id="ledger-bill-form-title">${e?"\u4FEE\u6539\u8FD9\u7B14\u8D26":"\u8BB0\u5F55\u672C\u6B21\u82B1\u8D39"}</h2>
          </div>
          ${e?'<button class="ledger-text-button" type="button" data-ledger-action="cancel-edit">\u53D6\u6D88\u7F16\u8F91</button>':""}
        </div>
        ${i.travelers.length?`
          <form class="ledger-bill-form" data-ledger-form="bill" novalidate>
            <div class="ledger-amount-block">
              <label class="ledger-field ledger-field-currency">
                <span class="ledger-field-label">\u5E01\u79CD</span>
                <input type="hidden" name="currency" data-ledger-field="currency" value="${m(r)}">
                <details class="ledger-currency-dropdown">
                  <summary><span data-ledger-currency-display>${u(r)} \xB7 ${u(D(r).nameZh)}</span><span aria-hidden="true">\u2304</span></summary>
                  <div class="ledger-currency-menu">${ze(r)}</div>
                </details>
              </label>
              <label class="ledger-field ledger-field-amount">
                <span class="ledger-field-label">\u91D1\u989D</span>
                <input class="ledger-amount-input" name="originalAmount" data-ledger-field="original-amount" type="text" inputmode="decimal" autocomplete="off" placeholder="0.00" value="${m(e?ve(e.originalAmountCents):t?.originalAmount||"")}" required>
              </label>
            </div>
            <label class="ledger-field ledger-converted-field" data-ledger-converted-field ${a?"":"hidden"}>
              <span class="ledger-field-label">\u6298\u5408${u(D(n).nameZh)}</span>
              <span class="ledger-converted-input-wrap">
                <span class="ledger-converted-code">${u(n)}</span>
                <input class="ledger-input" name="baseAmount" data-ledger-field="base-amount" type="text" inputmode="decimal" autocomplete="off" placeholder="\u624B\u52A8\u586B\u5199\u6362\u7B97\u540E\u7684\u603B\u91D1\u989D" value="${m(e&&a?ve(e.baseAmountCents):t?.baseAmount||"")}" ${a?"required":""}>
              </span>
              <small class="ledger-field-help">\u6309\u4ED8\u6B3E\u5F53\u65F6\u91C7\u7528\u7684\u6C47\u7387\u624B\u52A8\u586B\u5199</small>
            </label>

            <fieldset class="ledger-fieldset">
              <legend class="ledger-field-label">\u5206\u7C7B</legend>
              <div class="ledger-category-grid">
                ${ae.map(o=>`
                  <label class="ledger-category-choice">
                    <input class="ledger-category-input" type="radio" name="category" value="${m(o)}" ${o===l?"checked":""}>
                    <span>${u(o)}</span>
                  </label>`).join("")}
              </div>
            </fieldset>

            <label class="ledger-field ledger-note-field">
              <span class="ledger-field-label">\u5907\u6CE8 <small>\u9009\u586B</small></span>
              <input class="ledger-input" type="text" name="note" maxlength="160" autocomplete="off" placeholder="\u4F8B\u5982\uFF1A\u7C73\u5170\u5927\u6559\u5802\u95E8\u7968" value="${m(e?.note||t?.note||"")}">
            </label>

            <label class="ledger-field ledger-date-field">
              <span class="ledger-field-label">\u4E0B\u5355\u65F6\u95F4 <small>\u9009\u586B</small></span>
              <input class="ledger-input" type="datetime-local" name="orderedAt" value="${m(e?.orderedAt||t?.orderedAt||"")}">
            </label>

            <fieldset class="ledger-fieldset">
              <legend class="ledger-field-label">\u4E70\u5355\u4EBA <small>\u5355\u9009</small></legend>
              <div class="ledger-person-grid">
                ${i.travelers.map(o=>Ae(o,"radio","payerId",d===o.id)).join("")}
              </div>
            </fieldset>

            <fieldset class="ledger-fieldset">
              <div class="ledger-fieldset-heading">
                <legend class="ledger-field-label">\u53C2\u4E0E\u5206\u8D26\u4EBA <small>\u591A\u9009</small></legend>
                <button class="ledger-text-button" type="button" data-ledger-action="select-all-participants">\u5168\u9009</button>
              </div>
              <div class="ledger-person-grid">
                ${i.travelers.map(o=>Ae(o,"checkbox","participantIds",s.has(o.id))).join("")}
              </div>
              <p class="ledger-split-summary" data-ledger-split-summary></p>
            </fieldset>

            <p class="ledger-form-error" data-ledger-form-error role="alert"></p>
            <button class="ledger-primary-button" type="submit">${e?"\u4FDD\u5B58\u4FEE\u6539":"\u4FDD\u5B58\u8D26\u5355"}</button>
          </form>`:`
          <div class="ledger-onboarding">
            <p>\u5148\u6DFB\u52A0\u672C\u6B21\u540C\u884C\u4EBA\uFF0C\u518D\u5F00\u59CB\u8BB0\u8D26\u3002</p>
            <button class="ledger-primary-button" type="button" data-ledger-action="open-members">\u6DFB\u52A0\u540C\u884C\u4EBA</button>
          </div>`}
      </section>`}function xe(e){if(!e)return"\u672A\u586B\u5199\u65F6\u95F4";const t=new Date(e);return Number.isNaN(t.getTime())?e.replace("T"," "):new Intl.DateTimeFormat("zh-CN",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1}).format(t)}function we(e,t={}){const r=t.editing??C===e.id,n=t.value??e.note??"";return r?`
      <form class="ledger-bill-note-form" data-ledger-form="bill-note" data-ledger-id="${m(e.id)}">
        <span>\u5907\u6CE8\uFF1A</span>
        <input name="note" maxlength="160" autocomplete="off" value="${m(n)}" placeholder="\u6682\u65E0">
        <button type="submit" aria-label="\u4FDD\u5B58\u5907\u6CE8">\u2713</button>
        <button type="button" data-ledger-action="cancel-note-edit" aria-label="\u53D6\u6D88\u4FEE\u6539\u5907\u6CE8">\xD7</button>
      </form>`:`
      <button class="ledger-bill-note-trigger" type="button" data-ledger-action="edit-bill-note" data-ledger-id="${m(e.id)}" aria-label="\u7F16\u8F91\u5907\u6CE8\uFF1A${m(e.note||"\u6682\u65E0")}">
        <span>\u5907\u6CE8\uFF1A</span><span>${u(e.note||"\u6682\u65E0")}</span>
      </button>`}function Ze(e){return[...c?.querySelectorAll("[data-ledger-bill-id]")||[]].find(t=>t.dataset.ledgerBillId===e)||null}function G(e,t,r){const n=i.bills.find(o=>o.id===e),s=Ze(e)?.querySelector(".ledger-bill-note-trigger, .ledger-bill-note-form");if(!n||!s)return null;const d=document.createElement("template");d.innerHTML=we(n,{editing:t,value:r}).trim();const l=d.content.firstElementChild;return s.replaceWith(l),l}function ge(){return C&&c?.querySelector('[data-ledger-form="bill-note"]')||null}function Ie(e){const t=e?.querySelector('input[name="note"]');t?.focus({preventScroll:!0}),t?.select()}async function V(){if(B)return B;const e=ge();return e?Ne(e):(C=null,!0)}async function _e(e){const t=++le,r=i.bills.find(a=>a.id===e);if(!r)return;if(E===e){const a=c.querySelector('[data-ledger-form="bill"] input[name="note"]');a?.scrollIntoView({behavior:"smooth",block:"center"}),a?.focus({preventScroll:!0}),a?.select();return}if(C===e){Ie(ge());return}if(!await V()||t!==le)return;C=e;const n=G(e,!0,r.note||"");Ie(n)}function me(){le+=1;const e=C;C=null,e&&G(e,!1)}function Ge(e){const t=ge();if(!t||t.contains(e.target))return;if(e.target.closest?.("[data-ledger-action]")?.dataset.ledgerAction==="delete-bill"){me();return}const n=e.target.closest?.('[data-ledger-action="edit-bill-note"]');n&&c?.contains(n)||V()}function Ve(e){const t=M(e.payerId),r=e.participantIds.map(M).filter(Boolean),n=i.settings.baseCurrency;return`
      <article class="ledger-bill-row" data-ledger-bill-id="${m(e.id)}">
        <div class="ledger-bill-main">
          <div class="ledger-bill-title-row">
            <span class="ledger-category-mark" data-ledger-category="${m(e.category)}" aria-hidden="true"></span>
            <div>
              <h3>${u(e.category)}</h3>
              ${we(e)}
              ${e.orderedAt?`<p class="ledger-bill-date">${u(xe(e.orderedAt))}</p>`:""}
            </div>
          </div>
          <div class="ledger-bill-amount">
            <strong>${u(k(e.originalAmountCents,e.currency))}</strong>
            ${e.currency!==n?`<span>\u6298\u5408 ${u(k(e.baseAmountCents,n))}</span>`:""}
          </div>
        </div>
        <div class="ledger-bill-people">
          <div class="ledger-bill-payer">
            <span>\u4E70\u5355</span>
            ${L(t,"small")}
            <b>${u(t?.name||"")}</b>
          </div>
          <div class="ledger-bill-participants" aria-label="\u53C2\u4E0E\u5206\u8D26\uFF1A${m(r.map(a=>a.name).join("\u3001"))}">
            <span>\u5206\u8D26</span>
            <span class="ledger-avatar-stack">${r.map(a=>L(a,"tiny")).join("")}</span>
            <b>${r.length} \u4EBA</b>
          </div>
        </div>
        <div class="ledger-row-actions">
          <button class="ledger-text-button" type="button" data-ledger-action="edit-bill" data-ledger-id="${m(e.id)}">\u7F16\u8F91\u8D26\u5355</button>
          <button class="ledger-text-button ledger-danger-button" type="button" data-ledger-action="delete-bill" data-ledger-id="${m(e.id)}">\u5220\u9664</button>
        </div>
      </article>`}function Je(){const e=i.settings.baseCurrency,t=i.bills.reduce((n,a)=>n+a.baseAmountCents,0),r=[...i.bills].sort((n,a)=>{const s=n.orderedAt||n.createdAt;return(a.orderedAt||a.createdAt).localeCompare(s)});return`
      <section class="ledger-list-section" aria-labelledby="ledger-list-title">
        <div class="ledger-section-heading ledger-list-heading">
          <div>
            <p class="ledger-section-kicker">\u8D26\u5355\u660E\u7EC6</p>
            <h2 id="ledger-list-title">${r.length?`${r.length} \u7B14\u8D26\u5355`:"\u8FD8\u6CA1\u6709\u8D26\u5355"}</h2>
          </div>
          <div class="ledger-list-total">
            <span>\u603B\u652F\u51FA</span>
            <strong>${u(k(t,e))}</strong>
          </div>
        </div>
        ${r.length?`<div class="ledger-bill-list">${r.map(Ve).join("")}</div>`:'<div class="ledger-empty-state"><p>\u8BB0\u4E0B\u7B2C\u4E00\u7B14\u82B1\u8D39\u540E\uFF0C\u8D26\u5355\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002</p></div>'}
      </section>`}function Ye(){return`
      <section class="ledger-tab-panel" data-ledger-panel="entry" role="tabpanel" aria-labelledby="ledger-entry-tab" ${R==="entry"?"":"hidden"}>
        <section class="ledger-members-strip" aria-label="\u672C\u6B21\u540C\u884C\u4EBA">
          <div class="ledger-members-strip-heading">
            <div><strong>\u540C\u884C\u4EBA</strong><span>${i.travelers.length} \u4EBA</span></div>
            <button class="ledger-text-button" type="button" data-ledger-action="open-members">\u7BA1\u7406</button>
          </div>
          <div class="ledger-members-inline">
            ${i.travelers.map(e=>`<div class="ledger-person-static">${L(e)}<span>${u(e.name)}</span></div>`).join("")}
            <button class="ledger-add-person" type="button" data-ledger-action="open-members" aria-label="\u6DFB\u52A0\u540C\u884C\u4EBA"><span aria-hidden="true">\uFF0B</span><small>\u6DFB\u52A0</small></button>
          </div>
        </section>
        ${He()}
        ${Je()}
      </section>`}function We(e){return e.billIds.length?e.billIds.map(t=>{const r=i.bills.find(a=>a.id===t);if(!r)return"";const n=$e(r).get(e.traveler.id)||0;return`
        <div class="ledger-member-bill">
          <span>${u(r.category)}${r.payerId===e.traveler.id?" \xB7 \u4E70\u5355":""}</span>
          <span>${n?`\u5206\u644A ${u(k(n,i.settings.baseCurrency))}`:"\u672A\u53C2\u4E0E\u5206\u644A"}</span>
        </div>`}).join(""):'<p class="ledger-member-empty">\u6682\u65E0\u76F8\u5173\u8D26\u5355</p>'}function Qe(){const e=Ue(),t=i.settings.baseCurrency;return`
      <section class="ledger-tab-panel" data-ledger-panel="stats" role="tabpanel" aria-labelledby="ledger-stats-tab" ${R==="stats"?"":"hidden"}>
        <section class="ledger-stats-overview" aria-labelledby="ledger-stats-title">
          <p class="ledger-section-kicker">\u8D26\u5355\u7ED3\u7B97</p>
          <h2 id="ledger-stats-title">${u(k(e.totalCents,t))}</h2>
          <span>${i.bills.length} \u7B14\u8D26\u5355 \xB7 \u4EE5 ${u(t)} \u7ED3\u7B97</span>
        </section>

        <section class="ledger-settlement-section" aria-labelledby="ledger-settlement-title">
          <div class="ledger-section-heading">
            <div>
              <p class="ledger-section-kicker">\u7ED3\u7B97\u65B9\u6848</p>
              <h2 id="ledger-settlement-title">\u8C01\u9700\u8981\u8F6C\u7ED9\u8C01</h2>
            </div>
            <span class="ledger-soft-count">${e.transfers.length} \u7B14\u8F6C\u8D26</span>
          </div>
          ${e.transfers.length?`
            <div class="ledger-transfer-list">
              ${e.transfers.map(r=>{const n=M(r.fromId),a=M(r.toId);return`
                  <div class="ledger-transfer-row">
                    <div class="ledger-transfer-person">
                      ${L(n)}
                      <span><strong>${u(n?.name||"")}</strong><small>\u8F6C\u7ED9 ${u(a?.name||"")}</small></span>
                    </div>
                    <strong class="ledger-transfer-amount">${u(k(r.amountCents,t))}</strong>
                  </div>`}).join("")}
            </div>`:`
            <div class="ledger-empty-state"><p>${i.bills.length?"\u5927\u5BB6\u5DF2\u7ECF\u7ED3\u6E05\uFF0C\u65E0\u9700\u8F6C\u8D26\u3002":"\u6DFB\u52A0\u8D26\u5355\u540E\uFF0C\u8FD9\u91CC\u4F1A\u81EA\u52A8\u751F\u6210\u7ED3\u7B97\u5355\u3002"}</p></div>`}
        </section>

        <section class="ledger-member-stats-section" aria-labelledby="ledger-member-stats-title">
          <div class="ledger-section-heading">
            <div>
              <p class="ledger-section-kicker">\u6210\u5458\u6D88\u8D39\u660E\u7EC6</p>
              <h2 id="ledger-member-stats-title">\u6BCF\u4E2A\u4EBA\u7684\u6536\u652F</h2>
            </div>
          </div>
          ${e.members.length?`
            <div class="ledger-member-stats-list">
              ${e.members.map(r=>`
                <details class="ledger-member-stat" open>
                  <summary class="ledger-member-stat-summary">
                    <span class="ledger-member-identity">${L(r.traveler)}<strong>${u(r.traveler.name)}</strong></span>
                    <span class="ledger-member-chevron" aria-hidden="true">\u203A</span>
                  </summary>
                  <div class="ledger-member-stat-body">
                    <dl class="ledger-member-metrics">
                      <div><dt>\u5B9E\u9645\u652F\u4ED8</dt><dd>${u(k(r.paidCents,t))}</dd></div>
                      <div><dt>\u4E2A\u4EBA\u5E94\u5206\u644A</dt><dd>${u(k(r.owedCents,t))}</dd></div>
                      <div><dt>\u7ED3\u7B97\u7ED3\u679C</dt><dd class="${r.netCents>0?"ledger-positive":r.netCents<0?"ledger-negative":"ledger-neutral"}">${r.netCents>0?"\u5E94\u6536 ":r.netCents<0?"\u5E94\u4ED8 ":"\u5DF2\u7ED3\u6E05 "}${r.netCents===0?"":u(k(Math.abs(r.netCents),t))}</dd></div>
                    </dl>
                    <div class="ledger-member-bills">${We(r)}</div>
                  </div>
                </details>`).join("")}
            </div>`:'<div class="ledger-empty-state"><p>\u6DFB\u52A0\u540C\u884C\u4EBA\u540E\uFF0C\u8FD9\u91CC\u4F1A\u663E\u793A\u6BCF\u4E2A\u4EBA\u7684\u6536\u652F\u3002</p></div>'}
        </section>
      </section>`}function Xe(e){return F===e.id?`
        <form class="ledger-member-edit-row ledger-member-edit-row-is-open" data-ledger-form="member-edit" data-ledger-id="${m(e.id)}">
          ${L(e)}
          <label class="ledger-visually-hidden" for="ledger-name-${m(e.id)}">\u6210\u5458\u59D3\u540D</label>
          <input class="ledger-input" id="ledger-name-${m(e.id)}" name="name" maxlength="30" value="${m(e.name)}" required>
          <label class="ledger-color-picker" title="\u4FEE\u6539\u5934\u50CF\u989C\u8272">
            <span class="ledger-visually-hidden">\u5934\u50CF\u989C\u8272</span>
            <input type="color" name="color" value="${m(e.color)}">
          </label>
          <button class="ledger-text-button" type="submit">\u5B8C\u6210</button>
          <button class="ledger-icon-button ledger-danger-button" type="button" data-ledger-action="delete-member" data-ledger-id="${m(e.id)}" aria-label="\u5220\u9664 ${m(e.name)}">\u5220\u9664</button>
        </form>`:`
      <div class="ledger-member-edit-row ledger-member-edit-row-static">
        ${L(e)}
        <strong>${u(e.name)}</strong>
        <span class="ledger-member-edit-actions">
          <button class="ledger-text-button" type="button" data-ledger-action="edit-member" data-ledger-id="${m(e.id)}">\u7F16\u8F91</button>
          <button class="ledger-icon-button ledger-danger-button" type="button" data-ledger-action="delete-member" data-ledger-id="${m(e.id)}" aria-label="\u5220\u9664 ${m(e.name)}">\u5220\u9664</button>
        </span>
      </div>`}function et(){const e=oe(i.travelers);return`
      <dialog class="ledger-dialog ledger-members-dialog" data-ledger-dialog="members" aria-labelledby="ledger-members-dialog-title">
        <div class="ledger-dialog-header">
          <div>
            <p class="ledger-section-kicker">\u540C\u884C\u4EBA</p>
            <h2 id="ledger-members-dialog-title">\u7BA1\u7406\u672C\u6B21\u6210\u5458</h2>
          </div>
          <button class="ledger-dialog-close" type="button" data-ledger-action="close-dialog" aria-label="\u5173\u95ED">\xD7</button>
        </div>
        <div class="ledger-dialog-body">
          ${i.travelers.length?`
            <div class="ledger-member-edit-list">
              ${i.travelers.map(Xe).join("")}
            </div>`:'<p class="ledger-dialog-empty">\u8FD8\u6CA1\u6709\u540C\u884C\u4EBA\u3002</p>'}
          <form class="ledger-add-member-form" data-ledger-form="member-add">
            <div class="ledger-add-member-preview" data-ledger-member-preview style="--ledger-avatar-color:${m(e)}">?</div>
            <label class="ledger-field ledger-add-member-name">
              <span class="ledger-field-label">\u6DFB\u52A0\u6210\u5458</span>
              <input class="ledger-input" name="name" maxlength="30" placeholder="\u8F93\u5165\u59D3\u540D" autocomplete="off" required>
            </label>
            <label class="ledger-color-picker" title="\u9009\u62E9\u5934\u50CF\u989C\u8272">
              <span class="ledger-visually-hidden">\u5934\u50CF\u989C\u8272</span>
              <input type="color" name="color" value="${m(e)}">
            </label>
            <button class="ledger-secondary-button" type="submit">\u6DFB\u52A0</button>
          </form>
          <p class="ledger-dialog-note">\u5934\u50CF\u6587\u5B57\u4F1A\u4ECE\u59D3\u540D\u81EA\u52A8\u63D0\u53D6\uFF1B\u989C\u8272\u53EF\u4EE5\u968F\u65F6\u4FEE\u6539\u3002</p>
        </div>
      </dialog>`}function tt(e){const t=D(e);return`
      <span class="ledger-currency-chip">
        <b>${u(e)}</b>
        <span>${u(t.nameZh)}</span>
        <button type="button" data-ledger-action="remove-common-currency" data-ledger-code="${m(e)}" aria-label="\u79FB\u9664 ${m(t.nameZh)}">\xD7</button>
      </span>`}function rt(){const e=D(i.settings.baseCurrency),t=i.bills.length>0;return`
      <dialog class="ledger-dialog ledger-settings-dialog" data-ledger-dialog="settings" aria-labelledby="ledger-settings-dialog-title">
        <div class="ledger-dialog-header">
          <div>
            <p class="ledger-section-kicker">\u8BB0\u8D26\u8BBE\u7F6E</p>
            <h2 id="ledger-settings-dialog-title">\u8D27\u5E01</h2>
          </div>
          <button class="ledger-dialog-close" type="button" data-ledger-action="close-dialog" aria-label="\u5173\u95ED">\xD7</button>
        </div>
        <div class="ledger-dialog-body">
          <section class="ledger-setting-group">
            <div class="ledger-setting-heading">
              <div><h3>\u8BB0\u8D26\u672C\u4F4D\u5E01</h3><p>\u7EDF\u8BA1\u4E0E\u6700\u7EC8\u7ED3\u7B97\u90FD\u4F7F\u7528\u8FD9\u4E2A\u5E01\u79CD</p></div>
            </div>
            <button class="ledger-currency-select-button" type="button" data-ledger-action="pick-base-currency" ${t?"disabled":""}>
              <span class="ledger-currency-symbol">${u(e.symbol)}</span>
              <span><strong>${u(e.code)} \xB7 ${u(e.nameZh)}</strong><small>${u(e.nameEn)}</small></span>
              <span aria-hidden="true">\u203A</span>
            </button>
            ${t?'<p class="ledger-setting-note">\u5DF2\u6709\u8D26\u5355\u540E\uFF0C\u672C\u4F4D\u5E01\u4F1A\u9501\u5B9A\uFF0C\u907F\u514D\u5386\u53F2\u6362\u7B97\u91D1\u989D\u5931\u771F\u3002</p>':""}
          </section>
          <section class="ledger-setting-group">
            <div class="ledger-setting-heading">
              <div><h3>\u5E38\u7528\u5916\u5E01</h3><p>\u53EA\u5728\u8BB0\u8D26\u65F6\u663E\u793A\u4F60\u9009\u4E2D\u7684\u5E01\u79CD</p></div>
              <button class="ledger-text-button" type="button" data-ledger-action="pick-common-currency">\u6DFB\u52A0\u8D27\u5E01</button>
            </div>
            ${i.settings.commonCurrencies.length?`<div class="ledger-currency-chips">${i.settings.commonCurrencies.map(tt).join("")}</div>`:'<p class="ledger-dialog-empty">\u5C1A\u672A\u6DFB\u52A0\u5E38\u7528\u5916\u5E01\u3002</p>'}
          </section>
        </div>
      </dialog>`}function nt(){const e=ie(Z);return e?se.filter(t=>qe.get(t.code).includes(e)).slice(0,24):[]}function at(e){const t=e.code===i.settings.baseCurrency,r=x==="base"?t:i.settings.commonCurrencies.includes(e.code),n=x==="common"&&t;return`
      <button class="ledger-currency-result ${r?"ledger-is-selected":""}" type="button" data-ledger-action="choose-currency" data-ledger-code="${m(e.code)}" ${n?"disabled":""}>
        <span class="ledger-currency-symbol">${u(e.symbol)}</span>
        <span class="ledger-currency-result-name"><strong>${u(e.code)} \xB7 ${u(e.nameZh)}</strong><small>${u(e.nameEn)}</small></span>
        <span class="ledger-currency-result-state">${n?"\u672C\u4F4D\u5E01":r?"\u5DF2\u9009\u62E9":"\u9009\u62E9"}</span>
      </button>`}function pe(){const e=nt();return ie(Z)?e.length?e.map(at).join(""):'<div class="ledger-currency-empty"><p>\u6CA1\u6709\u627E\u5230\u76F8\u5173\u8D27\u5E01</p><small>\u53EF\u4EE5\u5C1D\u8BD5\u4E2D\u6587\u540D\u3001\u82F1\u6587\u540D\u3001\u4EE3\u7801\u3001\u7B26\u53F7\u6216\u56FD\u5BB6\u4E0E\u5730\u533A\u3002</small></div>':'<div class="ledger-currency-empty"><p>\u8F93\u5165\u8D27\u5E01\u540D\u79F0\u5F00\u59CB\u67E5\u627E</p><small>\u4F8B\u5982\uFF1A\u6E2F\u5E01\u3001Hong Kong \u6216 HKD</small></div>'}function st(){return`
      <dialog class="ledger-dialog ledger-currency-dialog" data-ledger-dialog="currency" aria-labelledby="ledger-currency-dialog-title">
        <div class="ledger-dialog-header">
          <div>
            <p class="ledger-section-kicker">\u4E16\u754C\u8D27\u5E01</p>
            <h2 id="ledger-currency-dialog-title">${x==="base"?"\u9009\u62E9\u672C\u4F4D\u5E01":"\u6DFB\u52A0\u5E38\u7528\u5916\u5E01"}</h2>
          </div>
          <button class="ledger-dialog-close" type="button" data-ledger-action="back-to-settings" aria-label="\u8FD4\u56DE\u8BBE\u7F6E">\xD7</button>
        </div>
        <div class="ledger-dialog-body">
          <label class="ledger-currency-search">
            <span class="ledger-visually-hidden">\u641C\u7D22\u8D27\u5E01</span>
            <span aria-hidden="true">\u2315</span>
            <input class="ledger-input" type="search" data-ledger-currency-search placeholder="\u641C\u7D22\u6E2F\u5E01\u3001Hong Kong\u3001HKD\u2026" value="${m(Z)}" autocomplete="off">
          </label>
          <p class="ledger-search-help">\u652F\u6301\u4E2D\u6587\u540D\u3001\u82F1\u6587\u540D\u3001\u4EE3\u7801\u3001\u7B26\u53F7\u548C\u56FD\u5BB6\u6216\u5730\u533A</p>
          <div class="ledger-currency-results" data-ledger-currency-results>${pe()}</div>
        </div>
      </dialog>`}function j(){if(!(!c||!i)&&(c.innerHTML=`
      <div class="ledger-app" data-ledger-trip-id="${m(T)}">
        <header class="ledger-page-header">
          <h1>\u65C5\u884C\u8BB0\u8D26</h1>
          <div class="ledger-header-actions">
            <button class="ledger-icon-button" type="button" data-ledger-action="open-settings" aria-label="\u8BB0\u8D26\u8BBE\u7F6E">\u8BBE\u7F6E</button>
          </div>
        </header>
        <nav class="ledger-tabs" role="tablist" aria-label="\u8BB0\u8D26\u9875\u9762">
          <button id="ledger-entry-tab" class="ledger-tab ${R==="entry"?"ledger-is-active":""}" type="button" role="tab" aria-selected="${R==="entry"}" data-ledger-action="set-tab" data-ledger-tab="entry">\u8BB0\u8D26</button>
          <button id="ledger-stats-tab" class="ledger-tab ${R==="stats"?"ledger-is-active":""}" type="button" role="tab" aria-selected="${R==="stats"}" data-ledger-action="set-tab" data-ledger-tab="stats">\u8D26\u5355\u7ED3\u7B97</button>
        </nav>
        <div class="ledger-live" role="status" aria-live="polite">${u(_)}</div>
        ${Ye()}
        ${Qe()}
        ${et()}
        ${rt()}
        ${st()}
      </div>`,J(),it(),S)){const e=c.querySelector(`[data-ledger-dialog="${S}"]`);if(e&&(typeof e.showModal=="function"?e.showModal():e.setAttribute("open",""),S==="currency")){const t=e.querySelector("[data-ledger-currency-search]");t&&(t.focus({preventScroll:!0}),t.setSelectionRange(t.value.length,t.value.length))}}}function N(e){_=e;const t=c?.querySelector(".ledger-live");t&&(t.textContent=e)}function K(e,t){const r=e.querySelector("[data-ledger-form-error]");r&&(r.textContent=t);const n=c?.querySelector(".ledger-live");n&&(n.textContent=t)}function De(e){const t=he.then(e,e);return he=t.catch(()=>{}),t}async function P(e,t={}){return De(async()=>{const r=$(i);e(r),r.version=1,r.updatedAt=new Date().toISOString();try{return await Promise.resolve(z.save(r,{tripId:T})),i=ce(r),typeof t.afterSuccess=="function"&&t.afterSuccess(),_=t.message||"",j(),c.dispatchEvent(new CustomEvent("travel-ledger:changed",{bubbles:!0,detail:{tripId:T,reason:t.reason||"update",data:$(i)}})),!0}catch(n){return console.error("TravelLedger could not save data",n),N(H==="d1"?"\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u4F60\u7684\u4E91\u7AEF\u6570\u636E\u5E93\u914D\u7F6E\u540E\u91CD\u8BD5\u3002":"\u672C\u5730\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u5B58\u50A8\u7A7A\u95F4\u6216\u9690\u79C1\u8BBE\u7F6E\u540E\u91CD\u8BD5\u3002"),!1}})}function A(){if(!c||E)return;const e=c.querySelector('[data-ledger-form="bill"]');if(!e)return;const t=new FormData(e);I={currency:String(t.get("currency")||i.settings.lastCurrency),originalAmount:String(t.get("originalAmount")||""),baseAmount:String(t.get("baseAmount")||""),category:String(t.get("category")||"\u9910\u996E"),note:String(t.get("note")||"").trim().slice(0,160),orderedAt:String(t.get("orderedAt")||""),payerId:String(t.get("payerId")||""),participantIds:t.getAll("participantIds").map(String)}}function J(){if(!c||!i)return;const e=c.querySelector('[data-ledger-form="bill"]'),t=e?.querySelector("[data-ledger-split-summary]");if(!e||!t)return;const r=[...e.querySelectorAll('input[name="participantIds"]:checked')];if(!r.length){t.textContent="\u8BF7\u9009\u62E9\u81F3\u5C11\u4E00\u4F4D\u5206\u8D26\u4EBA";return}const a=(e.elements.currency?.value||i.settings.baseCurrency)===i.settings.baseCurrency?e.elements.originalAmount:e.elements.baseAmount,s=de(a?.value);if(!s||s<=0){t.textContent=`\u5DF2\u9009 ${r.length} \u4EBA \xB7 \u6309\u4EBA\u6570\u5E73\u5206`;return}const d=Math.floor(s/r.length);t.textContent=`\u5DF2\u9009 ${r.length} \u4EBA \xB7 \u6BCF\u4EBA\u7EA6 ${k(d,i.settings.baseCurrency)}`}function Re(e){const t=e.closest("form");if(!t)return;const r=t.querySelector("[data-ledger-converted-field]"),n=t.querySelector('[data-ledger-field="base-amount"]'),a=e.value!==i.settings.baseCurrency;r&&(r.hidden=!a),n&&(n.required=a,a||(n.value="")),A(),J()}function lt(e){const t=e.querySelector("[data-ledger-member-preview]");if(!t)return;const r=e.elements.name?.value||"",n=e.elements.color?.value||oe(i.travelers);t.textContent=r.trim()?X(r):"?",ee(n)&&t.style.setProperty("--ledger-avatar-color",n)}function it(){c.querySelectorAll("dialog[data-ledger-dialog]").forEach(e=>{e.addEventListener("close",()=>{e.dataset.ledgerDialog==="members"&&(F=null),S===e.dataset.ledgerDialog&&(S=null)}),e.addEventListener("cancel",()=>{S=null}),e.addEventListener("click",t=>{t.target===e&&fe(e)})})}function te(e,{focusSearch:t=!1}={}){if(!c)return;const r=c.querySelector(`[data-ledger-dialog="${e}"]`);if(!r)return;const n=c.querySelector("dialog[open]");n&&n!==r&&(S=null,typeof n.close=="function"?n.close():n.removeAttribute("open")),S=e,r.open||(typeof r.showModal=="function"?r.showModal():r.setAttribute("open",""));const a=t?r.querySelector("[data-ledger-currency-search]"):r.querySelector("input:not([type=color]), button");requestAnimationFrame(()=>a?.focus({preventScroll:!0}))}function fe(e=c?.querySelector("dialog[open]")){if(!e){S=null;return}e.dataset.ledgerDialog==="members"&&(F=null),S=null,typeof e.close=="function"?e.close():e.removeAttribute("open")}function Ee(e){x=e,Z="";const t=c.querySelector('[data-ledger-dialog="currency"]');if(!t)return;const r=t.querySelector("#ledger-currency-dialog-title"),n=t.querySelector("[data-ledger-currency-search]"),a=t.querySelector("[data-ledger-currency-results]");r&&(r.textContent=e==="base"?"\u9009\u62E9\u672C\u4F4D\u5E01":"\u6DFB\u52A0\u5E38\u7528\u5916\u5E01"),n&&(n.value=""),a&&(a.innerHTML=pe()),te("currency",{focusSearch:!0})}function ot(e){const t=e.closest('[data-ledger-form="bill"]'),r=e.dataset.ledgerCode||"";if(!t||!ue(r).includes(r))return;const n=t.querySelector('[data-ledger-field="currency"]'),a=t.querySelector("[data-ledger-currency-display]"),s=e.closest("details");n&&(n.value=r),a&&(a.textContent=`${r} \xB7 ${D(r).nameZh}`),s?.removeAttribute("open"),n&&Re(n)}function ke(e,t=""){const r=e.trim().toLocaleLowerCase();return i.travelers.some(n=>n.id!==t&&n.name.trim().toLocaleLowerCase()===r)}async function dt(e){const t=new FormData(e),r=String(t.get("currency")||"").toUpperCase(),n=de(t.get("originalAmount")),s=r!==i.settings.baseCurrency?de(t.get("baseAmount")):n,d=String(t.get("category")||""),l=String(t.get("payerId")||""),o=[...new Set(t.getAll("participantIds").map(String))].filter(h=>M(h));if(!ue(r).includes(r)){K(e,"\u8BF7\u9009\u62E9\u672C\u6B21\u65C5\u7A0B\u4F7F\u7528\u7684\u5E01\u79CD\u3002");return}if(!n||n<=0){K(e,"\u8BF7\u8F93\u5165\u6B63\u786E\u7684\u8D26\u5355\u91D1\u989D\uFF0C\u6700\u591A\u4FDD\u7559\u4E24\u4F4D\u5C0F\u6570\u3002"),e.elements.originalAmount?.focus();return}if(!s||s<=0){K(e,`\u8BF7\u586B\u5199\u6298\u5408${D(i.settings.baseCurrency).nameZh}\u7684\u91D1\u989D\u3002`),e.elements.baseAmount?.focus();return}if(!ae.includes(d)){K(e,"\u8BF7\u9009\u62E9\u8D26\u5355\u5206\u7C7B\u3002");return}if(!M(l)){K(e,"\u8BF7\u9009\u62E9\u4E00\u4F4D\u4E70\u5355\u4EBA\u3002");return}if(!o.length){K(e,"\u8BF7\u9009\u62E9\u81F3\u5C11\u4E00\u4F4D\u53C2\u4E0E\u5206\u8D26\u7684\u4EBA\u3002");return}const f=new Date().toISOString(),p={originalAmountCents:n,baseAmountCents:s,currency:r,category:d,note:String(t.get("note")||"").trim().slice(0,160),orderedAt:String(t.get("orderedAt")||""),payerId:l,participantIds:o,updatedAt:f},y=i.bills.find(h=>h.id===E);await P(h=>{if(y){const g=h.bills.findIndex(v=>v.id===y.id);g>=0&&(h.bills[g]={...h.bills[g],...p})}else h.bills.push({id:Q("bill"),...p,createdAt:f}),h.settings.lastCurrency=r},{reason:y?"bill-updated":"bill-added",message:y?"\u8D26\u5355\u5DF2\u66F4\u65B0":"\u8D26\u5355\u5DF2\u4FDD\u5B58",afterSuccess(){E=null,I=null}})}async function ct(e){const t=String(new FormData(e).get("name")||"").trim(),r=String(new FormData(e).get("color")||"").toUpperCase();if(!t){e.elements.name?.focus(),N("\u8BF7\u8F93\u5165\u540C\u884C\u4EBA\u7684\u59D3\u540D\u3002");return}if(ke(t)){e.elements.name?.focus(),N("\u8FD9\u4F4D\u540C\u884C\u4EBA\u5DF2\u7ECF\u6DFB\u52A0\u8FC7\u4E86\u3002");return}const n=Q("person"),a={id:n,name:t.slice(0,30),initial:X(t),color:ee(r)?r:oe(i.travelers)};A(),I&&(I.participantIds=[...new Set([...I.participantIds,n])]),S="members",await P(s=>s.travelers.push(a),{reason:"member-added",message:`${a.name}\u5DF2\u52A0\u5165\u540C\u884C\u4EBA`})}async function Ne(e){const t=e.dataset.ledgerId||"",r=i.bills.find(s=>s.id===t);if(!r)return!1;const n=String(new FormData(e).get("note")||"").trim().slice(0,160);if(n===(r.note||""))return C===t&&(C=null),G(t,!1),!0;if(B)return B;e.classList.add("ledger-is-saving");for(const s of e.elements)s.disabled=!0;const a=De(async()=>{try{const s=i.bills.find(p=>p.id===t);if(!s)return!1;if(n===(s.note||""))return C===t&&(C=null),G(t,!1),!0;const d=new Date().toISOString(),l=$(i),o=l.bills.find(p=>p.id===t);if(!o)return!1;o.note=n,o.updatedAt=d,l.version=1,l.updatedAt=d,await Promise.resolve(z.save(l,{tripId:T})),i=ce(l),C===t&&(C=null);const f=E===t?c.querySelector('[data-ledger-form="bill"] input[name="note"]'):null;return f&&(f.value=n),G(t,!1),N(n?"\u5907\u6CE8\u5DF2\u66F4\u65B0":"\u5907\u6CE8\u5DF2\u6E05\u7A7A"),c.dispatchEvent(new CustomEvent("travel-ledger:changed",{bubbles:!0,detail:{tripId:T,reason:"bill-note-updated",data:$(i)}})),!0}catch(s){console.error("TravelLedger could not save note",s),e.classList.remove("ledger-is-saving");for(const d of e.elements)d.disabled=!1;return N(H==="d1"?"\u5907\u6CE8\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u4F60\u7684\u4E91\u7AEF\u6570\u636E\u5E93\u914D\u7F6E\u540E\u91CD\u8BD5\u3002":"\u5907\u6CE8\u672C\u5730\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u5B58\u50A8\u7A7A\u95F4\u6216\u9690\u79C1\u8BBE\u7F6E\u540E\u91CD\u8BD5\u3002"),!1}});return B=a,a.then(()=>{B===a&&(B=null)},()=>{B===a&&(B=null)}),a}async function ut(e){const t=e.dataset.ledgerId||"",r=new FormData(e),n=String(r.get("name")||"").trim(),a=String(r.get("color")||"").toUpperCase();if(!n){e.elements.name?.focus(),N("\u59D3\u540D\u4E0D\u80FD\u4E3A\u7A7A\u3002");return}if(ke(n,t)){e.elements.name?.focus(),N("\u5DF2\u6709\u540C\u540D\u7684\u540C\u884C\u4EBA\uFF0C\u8BF7\u6362\u4E00\u4E2A\u79F0\u547C\u3002");return}A(),S="members",await P(s=>{const d=s.travelers.find(l=>l.id===t);d&&(d.name=n.slice(0,30),d.initial=X(n),ee(a)&&(d.color=a))},{reason:"member-updated",message:"\u540C\u884C\u4EBA\u4FE1\u606F\u5DF2\u66F4\u65B0",afterSuccess(){F=null}})}function Te(e){return new Promise(t=>{const r=document.createElement("dialog");r.className="ledger-confirm-dialog",r.setAttribute("aria-modal","true"),r.setAttribute("aria-label","\u786E\u8BA4\u5220\u9664"),r.innerHTML=`<div class="ledger-confirm-card">
        <p>${u(e)}</p>
        <div class="ledger-confirm-actions">
          <button type="button" data-ledger-confirm="cancel">\u53D6\u6D88</button>
          <button type="button" class="ledger-confirm-danger" data-ledger-confirm="confirm">\u786E\u8BA4\u5220\u9664</button>
        </div>
      </div>`;let n=!1;const a=s=>{n||(n=!0,r.open&&typeof r.close=="function"&&r.close(),r.remove(),t(s))};r.addEventListener("cancel",s=>{s.preventDefault(),a(!1)}),r.addEventListener("click",s=>{const d=s.target.closest("[data-ledger-confirm]");d?a(d.dataset.ledgerConfirm==="confirm"):s.target===r&&a(!1)}),document.body.append(r),typeof r.showModal=="function"?r.showModal():r.setAttribute("open",""),requestAnimationFrame(()=>r.querySelector('[data-ledger-confirm="cancel"]')?.focus())})}async function gt(e){const t=M(e);if(!t)return;if(i.bills.some(n=>n.payerId===e||n.participantIds.includes(e))){N(`${t.name}\u5DF2\u6709\u76F8\u5173\u8D26\u5355\uFF0C\u9700\u5148\u5904\u7406\u8FD9\u4E9B\u8D26\u5355\u540E\u624D\u80FD\u5220\u9664\u3002`);return}await Te(`\u5220\u9664\u540C\u884C\u4EBA\u201C${t.name}\u201D\uFF1F`)&&(A(),I&&(I.participantIds=I.participantIds.filter(n=>n!==e),I.payerId===e&&(I.payerId="")),F=null,S="members",await P(n=>{n.travelers=n.travelers.filter(a=>a.id!==e)},{reason:"member-deleted",message:`${t.name}\u5DF2\u79FB\u9664`}))}async function mt(e){!i.bills.find(r=>r.id===e)||!await Te("\u5220\u9664\u8FD9\u7B14\u8D26\u5355\uFF1F")||(C===e&&(C=null),await P(r=>{r.bills=r.bills.filter(n=>n.id!==e)},{reason:"bill-deleted",message:"\u8D26\u5355\u5DF2\u5220\u9664"}))}async function pt(e){i.settings.commonCurrencies.includes(e)&&(A(),S="settings",await P(t=>{t.settings.commonCurrencies=t.settings.commonCurrencies.filter(r=>r!==e),t.settings.lastCurrency===e&&(t.settings.lastCurrency=t.settings.baseCurrency)},{reason:"currency-removed",message:`${D(e).nameZh}\u5DF2\u79FB\u9664`}))}async function ft(e){if(!O.has(e))return;if(A(),x==="base"){if(i.bills.length){N("\u5DF2\u6709\u8D26\u5355\uFF0C\u672C\u4F4D\u5E01\u4E0D\u80FD\u518D\u4FEE\u6539\u3002");return}S="settings",await P(r=>{r.settings.baseCurrency=e,r.settings.commonCurrencies=r.settings.commonCurrencies.filter(n=>n!==e),r.settings.lastCurrency=e},{reason:"base-currency-changed",message:`\u672C\u4F4D\u5E01\u5DF2\u8BBE\u4E3A${D(e).nameZh}`});return}const t=i.settings.commonCurrencies.includes(e);S="currency",await P(r=>{r.settings.commonCurrencies=t?r.settings.commonCurrencies.filter(n=>n!==e):[...r.settings.commonCurrencies,e],t&&r.settings.lastCurrency===e&&(r.settings.lastCurrency=r.settings.baseCurrency)},{reason:t?"currency-removed":"currency-added",message:t?`${D(e).nameZh}\u5DF2\u79FB\u9664`:`${D(e).nameZh}\u5DF2\u52A0\u5165\u5E38\u7528\u5916\u5E01`})}function bt(e){if(i.bills.some(t=>t.id===e)){if(E&&E!==e){N("\u8BF7\u5148\u4FDD\u5B58\u6216\u53D6\u6D88\u6B63\u5728\u7F16\u8F91\u7684\u8D26\u5355\u3002"),c.querySelector('[data-ledger-form="bill"] [data-ledger-field="original-amount"]')?.focus({preventScroll:!0});return}A(),E=e,R="entry",_="",j(),requestAnimationFrame(()=>{c.querySelector(".ledger-entry-card")?.scrollIntoView({behavior:"smooth",block:"start"}),c.querySelector('[data-ledger-field="original-amount"]')?.focus({preventScroll:!0})})}}function yt(e){const t=e.dataset.ledgerAction;if(t){if(t==="set-tab")A(),re(e.dataset.ledgerTab);else if(t==="open-members")A(),te("members");else if(t==="open-settings")A(),te("settings");else if(t==="edit-member")A(),F=e.dataset.ledgerId||null,S="members",j(),requestAnimationFrame(()=>c.querySelector('[data-ledger-form="member-edit"] input[name="name"]')?.focus());else if(t==="close-dialog")fe(e.closest("dialog"));else if(t==="back-to-settings")fe(e.closest("dialog")),te("settings");else if(t==="pick-base-currency")Ee("base");else if(t==="pick-common-currency")Ee("common");else if(t==="choose-bill-currency")ot(e);else if(t==="choose-currency")ft(e.dataset.ledgerCode||"");else if(t==="remove-common-currency")pt(e.dataset.ledgerCode||"");else if(t==="delete-member")gt(e.dataset.ledgerId||"");else if(t==="edit-bill")bt(e.dataset.ledgerId||"");else if(t==="delete-bill")mt(e.dataset.ledgerId||"");else if(t==="edit-bill-note")_e(e.dataset.ledgerId||"");else if(t==="cancel-note-edit")me();else if(t==="cancel-edit")E=null,j();else if(t==="select-all-participants"){const n=[...e.closest("form").querySelectorAll('input[name="participantIds"]')],a=n.some(s=>!s.checked);n.forEach(s=>{s.checked=a}),A(),J()}}}async function ht(e){const t=e.target.closest("[data-ledger-action]");if(!t||!c.contains(t))return;e.preventDefault();const r=t.dataset.ledgerAction,n=t.closest('[data-ledger-form="bill-note"]');C&&!n&&r!=="edit-bill-note"&&r!=="cancel-note-edit"&&!await V()||yt(t)}function vt(e){if(e.target.matches("[data-ledger-currency-search]")){Z=e.target.value;const r=c.querySelector("[data-ledger-currency-results]");r&&(r.innerHTML=pe());return}const t=e.target.closest('[data-ledger-form="member-add"]');t&&lt(t),e.target.closest('[data-ledger-form="bill"]')&&(A(),J())}function Ct(e){e.target.matches('[data-ledger-field="currency"]')&&Re(e.target),e.target.closest('[data-ledger-form="bill"]')&&(A(),J())}async function St(e){const t=e.target.closest("form[data-ledger-form]");if(!(!t||!c.contains(t))){if(e.preventDefault(),t.dataset.ledgerForm==="bill-note"){await Ne(t);return}C&&!await V()||(t.dataset.ledgerForm==="bill"&&await dt(t),t.dataset.ledgerForm==="member-add"&&await ct(t),t.dataset.ledgerForm==="member-edit"&&await ut(t))}}function $t(e){if(e.key==="Escape"&&e.target.closest('[data-ledger-form="bill-note"]')){e.preventDefault(),me();return}if(!e.target.matches('[role="tab"]')||!["ArrowLeft","ArrowRight"].includes(e.key))return;e.preventDefault();const t=e.target.dataset.ledgerTab==="entry"?"stats":"entry";re(t),requestAnimationFrame(()=>c.querySelector(`[data-ledger-tab="${t}"]`)?.focus())}function re(e,t={}){const r=e==="stats"?"stats":"entry";if(C&&!t.skipNoteFlush){V().then(a=>{a&&re(r,{...t,skipNoteFlush:!0})});return}const n=R!==r;n&&A(),R=r,i&&(n||t.forceRender)&&j(),t.updateHash!==!1&&n&&window.dispatchEvent(new CustomEvent("travel-ledger:navigate",{detail:{tab:r}}))}async function At(e={}){const t=typeof e.root=="string"?document.querySelector(e.root):e.root||document.querySelector("#ledger-root");if(!t)return null;if(ye&&t===c)return $(i);c=t,c.setAttribute("aria-busy","true");const[r,n]=await Promise.all([Ke(c,e),Fe(c,e)]);T=r;const a=je(c,e,n);z=e.repository||e.adapter||(a.mode==="d1"?Se(T,a.d1Options):Ce(T,a.localOptions)),H=e.repository||e.adapter?String(z.mode||"custom"):a.mode;let s=null;try{s=await Promise.resolve(z.load({tripId:T}))}catch(d){console.error("TravelLedger could not load data",d),_=H==="d1"?"\u5171\u4EAB\u8D26\u672C\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u8BF7\u68C0\u67E5\u4F60\u7684 Cloudflare D1 \u914D\u7F6E\u3002":"\u672C\u5730\u8D26\u672C\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u5DF2\u6253\u5F00\u4E00\u4EFD\u7A7A\u8D26\u672C\u3002"}return i=ce(s),R=location.hash==="#ledger-stats"?"stats":"entry",c.addEventListener("click",ht),c.addEventListener("input",vt),c.addEventListener("change",Ct),c.addEventListener("submit",St),c.addEventListener("keydown",$t),document.addEventListener("pointerdown",Ge),ye=!0,j(),c.removeAttribute("aria-busy"),$(i)}const Be={init:At,setActiveTab:re,createLocalStorageAdapter:Ce,createD1Adapter:Se,getPersistenceMode(){return H},getSnapshot(){return i?$(i):null}};typeof module=="object"&&module.exports&&(module.exports=Be),!(typeof window>"u"||typeof document>"u")&&(window.TravelLedger=Be)})();
