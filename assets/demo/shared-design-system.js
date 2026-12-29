/******************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
/* global Reflect, Promise, SuppressedError, Symbol, Iterator */


function __decorate(decorators, target, key, desc) {
  var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
  if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
  else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
  return c > 3 && r && Object.defineProperty(target, key, r), r;
}

typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
  var e = new Error(message);
  return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
};

const breakpoints = {
    compact: '40rem',
    medium: '48rem',
    expanded: '56.25rem',
    wide: '68.75rem',
};

/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$1=globalThis,e$4=t$1.ShadowRoot&&(void 0===t$1.ShadyCSS||t$1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s$2=Symbol(),o$5=new WeakMap;let n$3 = class n{constructor(t,e,o){if(this._$cssResult$=true,o!==s$2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e;}get styleSheet(){let t=this.o;const s=this.t;if(e$4&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=o$5.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&o$5.set(s,t));}return t}toString(){return this.cssText}};const r$4=t=>new n$3("string"==typeof t?t:t+"",void 0,s$2),i$3=(t,...e)=>{const o=1===t.length?t[0]:e.reduce((e,s,o)=>e+(t=>{if(true===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[o+1],t[0]);return new n$3(o,t,s$2)},S$1=(s,o)=>{if(e$4)s.adoptedStyleSheets=o.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of o){const o=document.createElement("style"),n=t$1.litNonce;void 0!==n&&o.setAttribute("nonce",n),o.textContent=e.cssText,s.appendChild(o);}},c$2=e$4?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return r$4(e)})(t):t;

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:i$2,defineProperty:e$3,getOwnPropertyDescriptor:h$1,getOwnPropertyNames:r$3,getOwnPropertySymbols:o$4,getPrototypeOf:n$2}=Object,a$1=globalThis,c$1=a$1.trustedTypes,l$1=c$1?c$1.emptyScript:"",p$1=a$1.reactiveElementPolyfillSupport,d$1=(t,s)=>t,u$1={toAttribute(t,s){switch(s){case Boolean:t=t?l$1:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t);}return t},fromAttribute(t,s){let i=t;switch(s){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t);}catch(t){i=null;}}return i}},f$1=(t,s)=>!i$2(t,s),b$1={attribute:true,type:String,converter:u$1,reflect:false,useDefault:false,hasChanged:f$1};Symbol.metadata??=Symbol("metadata"),a$1.litPropertyMetadata??=new WeakMap;let y$1 = class y extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t);}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=b$1){if(s.state&&(s.attribute=false),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=true),this.elementProperties.set(t,s),!s.noAccessor){const i=Symbol(),h=this.getPropertyDescriptor(t,i,s);void 0!==h&&e$3(this.prototype,t,h);}}static getPropertyDescriptor(t,s,i){const{get:e,set:r}=h$1(this.prototype,t)??{get(){return this[s]},set(t){this[s]=t;}};return {get:e,set(s){const h=e?.call(this);r?.call(this,s),this.requestUpdate(t,h,i);},configurable:true,enumerable:true}}static getPropertyOptions(t){return this.elementProperties.get(t)??b$1}static _$Ei(){if(this.hasOwnProperty(d$1("elementProperties")))return;const t=n$2(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties);}static finalize(){if(this.hasOwnProperty(d$1("finalized")))return;if(this.finalized=true,this._$Ei(),this.hasOwnProperty(d$1("properties"))){const t=this.properties,s=[...r$3(t),...o$4(t)];for(const i of s)this.createProperty(i,t[i]);}const t=this[Symbol.metadata];if(null!==t){const s=litPropertyMetadata.get(t);if(void 0!==s)for(const[t,i]of s)this.elementProperties.set(t,i);}this._$Eh=new Map;for(const[t,s]of this.elementProperties){const i=this._$Eu(t,s);void 0!==i&&this._$Eh.set(i,t);}this.elementStyles=this.finalizeStyles(this.styles);}static finalizeStyles(s){const i=[];if(Array.isArray(s)){const e=new Set(s.flat(1/0).reverse());for(const s of e)i.unshift(c$2(s));}else void 0!==s&&i.push(c$2(s));return i}static _$Eu(t,s){const i=s.attribute;return  false===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=false,this.hasUpdated=false,this._$Em=null,this._$Ev();}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this));}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.();}removeController(t){this._$EO?.delete(t);}_$E_(){const t=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t);}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return S$1(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(true),this._$EO?.forEach(t=>t.hostConnected?.());}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.());}attributeChangedCallback(t,s,i){this._$AK(t,i);}_$ET(t,s){const i=this.constructor.elementProperties.get(t),e=this.constructor._$Eu(t,i);if(void 0!==e&&true===i.reflect){const h=(void 0!==i.converter?.toAttribute?i.converter:u$1).toAttribute(s,i.type);this._$Em=t,null==h?this.removeAttribute(e):this.setAttribute(e,h),this._$Em=null;}}_$AK(t,s){const i=this.constructor,e=i._$Eh.get(t);if(void 0!==e&&this._$Em!==e){const t=i.getPropertyOptions(e),h="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:u$1;this._$Em=e;const r=h.fromAttribute(s,t.type);this[e]=r??this._$Ej?.get(e)??r,this._$Em=null;}}requestUpdate(t,s,i,e=false,h){if(void 0!==t){const r=this.constructor;if(false===e&&(h=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??f$1)(h,s)||i.useDefault&&i.reflect&&h===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,s,i);} false===this.isUpdatePending&&(this._$ES=this._$EP());}C(t,s,{useDefault:i,reflect:e,wrapped:h},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??s??this[t]),true!==h||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(s=void 0),this._$AL.set(t,s)),true===e&&this._$Em!==t&&(this._$Eq??=new Set).add(t));}async _$EP(){this.isUpdatePending=true;try{await this._$ES;}catch(t){Promise.reject(t);}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,s]of this._$Ep)this[t]=s;this._$Ep=void 0;}const t=this.constructor.elementProperties;if(t.size>0)for(const[s,i]of t){const{wrapped:t}=i,e=this[s];true!==t||this._$AL.has(s)||void 0===e||this.C(s,void 0,i,e);}}let t=false;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(s)):this._$EM();}catch(s){throw t=false,this._$EM(),s}t&&this._$AE(s);}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=true,this.firstUpdated(t)),this.updated(t);}_$EM(){this._$AL=new Map,this.isUpdatePending=false;}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return  true}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM();}updated(t){}firstUpdated(t){}};y$1.elementStyles=[],y$1.shadowRootOptions={mode:"open"},y$1[d$1("elementProperties")]=new Map,y$1[d$1("finalized")]=new Map,p$1?.({ReactiveElement:y$1}),(a$1.reactiveElementVersions??=[]).push("2.1.2");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,i$1=t=>t,s$1=t.trustedTypes,e$2=s$1?s$1.createPolicy("lit-html",{createHTML:t=>t}):void 0,h="$lit$",o$3=`lit$${Math.random().toFixed(9).slice(2)}$`,n$1="?"+o$3,r$2=`<${n$1}>`,l=document,c=()=>l.createComment(""),a=t=>null===t||"object"!=typeof t&&"function"!=typeof t,u=Array.isArray,d=t=>u(t)||"function"==typeof t?.[Symbol.iterator],f="[ \t\n\f\r]",v=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_=/-->/g,m=/>/g,p=RegExp(`>|${f}(?:([^\\s"'>=/]+)(${f}*=${f}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),g=/'/g,$=/"/g,y=/^(?:script|style|textarea|title)$/i,x=t=>(i,...s)=>({_$litType$:t,strings:i,values:s}),b=x(1),w=x(2),E=Symbol.for("lit-noChange"),A=Symbol.for("lit-nothing"),C=new WeakMap,P=l.createTreeWalker(l,129);function V(t,i){if(!u(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==e$2?e$2.createHTML(i):i}const N=(t,i)=>{const s=t.length-1,e=[];let n,l=2===i?"<svg>":3===i?"<math>":"",c=v;for(let i=0;i<s;i++){const s=t[i];let a,u,d=-1,f=0;for(;f<s.length&&(c.lastIndex=f,u=c.exec(s),null!==u);)f=c.lastIndex,c===v?"!--"===u[1]?c=_:void 0!==u[1]?c=m:void 0!==u[2]?(y.test(u[2])&&(n=RegExp("</"+u[2],"g")),c=p):void 0!==u[3]&&(c=p):c===p?">"===u[0]?(c=n??v,d=-1):void 0===u[1]?d=-2:(d=c.lastIndex-u[2].length,a=u[1],c=void 0===u[3]?p:'"'===u[3]?$:g):c===$||c===g?c=p:c===_||c===m?c=v:(c=p,n=void 0);const x=c===p&&t[i+1].startsWith("/>")?" ":"";l+=c===v?s+r$2:d>=0?(e.push(a),s.slice(0,d)+h+s.slice(d)+o$3+x):s+o$3+(-2===d?i:x);}return [V(t,l+(t[s]||"<?>")+(2===i?"</svg>":3===i?"</math>":"")),e]};class S{constructor({strings:t,_$litType$:i},e){let r;this.parts=[];let l=0,a=0;const u=t.length-1,d=this.parts,[f,v]=N(t,i);if(this.el=S.createElement(f,e),P.currentNode=this.el.content,2===i||3===i){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes);}for(;null!==(r=P.nextNode())&&d.length<u;){if(1===r.nodeType){if(r.hasAttributes())for(const t of r.getAttributeNames())if(t.endsWith(h)){const i=v[a++],s=r.getAttribute(t).split(o$3),e=/([.?@])?(.*)/.exec(i);d.push({type:1,index:l,name:e[2],strings:s,ctor:"."===e[1]?I:"?"===e[1]?L:"@"===e[1]?z:H}),r.removeAttribute(t);}else t.startsWith(o$3)&&(d.push({type:6,index:l}),r.removeAttribute(t));if(y.test(r.tagName)){const t=r.textContent.split(o$3),i=t.length-1;if(i>0){r.textContent=s$1?s$1.emptyScript:"";for(let s=0;s<i;s++)r.append(t[s],c()),P.nextNode(),d.push({type:2,index:++l});r.append(t[i],c());}}}else if(8===r.nodeType)if(r.data===n$1)d.push({type:2,index:l});else {let t=-1;for(;-1!==(t=r.data.indexOf(o$3,t+1));)d.push({type:7,index:l}),t+=o$3.length-1;}l++;}}static createElement(t,i){const s=l.createElement("template");return s.innerHTML=t,s}}function M(t,i,s=t,e){if(i===E)return i;let h=void 0!==e?s._$Co?.[e]:s._$Cl;const o=a(i)?void 0:i._$litDirective$;return h?.constructor!==o&&(h?._$AO?.(false),void 0===o?h=void 0:(h=new o(t),h._$AT(t,s,e)),void 0!==e?(s._$Co??=[])[e]=h:s._$Cl=h),void 0!==h&&(i=M(t,h._$AS(t,i.values),h,e)),i}class R{constructor(t,i){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=i;}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:i},parts:s}=this._$AD,e=(t?.creationScope??l).importNode(i,true);P.currentNode=e;let h=P.nextNode(),o=0,n=0,r=s[0];for(;void 0!==r;){if(o===r.index){let i;2===r.type?i=new k(h,h.nextSibling,this,t):1===r.type?i=new r.ctor(h,r.name,r.strings,this,t):6===r.type&&(i=new Z(h,this,t)),this._$AV.push(i),r=s[++n];}o!==r?.index&&(h=P.nextNode(),o++);}return P.currentNode=l,e}p(t){let i=0;for(const s of this._$AV) void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,i),i+=s.strings.length-2):s._$AI(t[i])),i++;}}class k{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,i,s,e){this.type=2,this._$AH=A,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=s,this.options=e,this._$Cv=e?.isConnected??true;}get parentNode(){let t=this._$AA.parentNode;const i=this._$AM;return void 0!==i&&11===t?.nodeType&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=M(this,t,i),a(t)?t===A||null==t||""===t?(this._$AH!==A&&this._$AR(),this._$AH=A):t!==this._$AH&&t!==E&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):d(t)?this.k(t):this._(t);}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t));}_(t){this._$AH!==A&&a(this._$AH)?this._$AA.nextSibling.data=t:this.T(l.createTextNode(t)),this._$AH=t;}$(t){const{values:i,_$litType$:s}=t,e="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=S.createElement(V(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===e)this._$AH.p(i);else {const t=new R(e,this),s=t.u(this.options);t.p(i),this.T(s),this._$AH=t;}}_$AC(t){let i=C.get(t.strings);return void 0===i&&C.set(t.strings,i=new S(t)),i}k(t){u(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let s,e=0;for(const h of t)e===i.length?i.push(s=new k(this.O(c()),this.O(c()),this,this.options)):s=i[e],s._$AI(h),e++;e<i.length&&(this._$AR(s&&s._$AB.nextSibling,e),i.length=e);}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(false,true,s);t!==this._$AB;){const s=i$1(t).nextSibling;i$1(t).remove(),t=s;}}setConnected(t){ void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t));}}class H{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,i,s,e,h){this.type=1,this._$AH=A,this._$AN=void 0,this.element=t,this.name=i,this._$AM=e,this.options=h,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=A;}_$AI(t,i=this,s,e){const h=this.strings;let o=false;if(void 0===h)t=M(this,t,i,0),o=!a(t)||t!==this._$AH&&t!==E,o&&(this._$AH=t);else {const e=t;let n,r;for(t=h[0],n=0;n<h.length-1;n++)r=M(this,e[s+n],i,n),r===E&&(r=this._$AH[n]),o||=!a(r)||r!==this._$AH[n],r===A?t=A:t!==A&&(t+=(r??"")+h[n+1]),this._$AH[n]=r;}o&&!e&&this.j(t);}j(t){t===A?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"");}}class I extends H{constructor(){super(...arguments),this.type=3;}j(t){this.element[this.name]=t===A?void 0:t;}}class L extends H{constructor(){super(...arguments),this.type=4;}j(t){this.element.toggleAttribute(this.name,!!t&&t!==A);}}class z extends H{constructor(t,i,s,e,h){super(t,i,s,e,h),this.type=5;}_$AI(t,i=this){if((t=M(this,t,i,0)??A)===E)return;const s=this._$AH,e=t===A&&s!==A||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,h=t!==A&&(s===A||e);e&&this.element.removeEventListener(this.name,this,s),h&&this.element.addEventListener(this.name,this,t),this._$AH=t;}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t);}}class Z{constructor(t,i,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=i,this.options=s;}get _$AU(){return this._$AM._$AU}_$AI(t){M(this,t);}}const B=t.litHtmlPolyfillSupport;B?.(S,k),(t.litHtmlVersions??=[]).push("3.3.3");const D=(t,i,s)=>{const e=s?.renderBefore??i;let h=e._$litPart$;if(void 0===h){const t=s?.renderBefore??null;e._$litPart$=h=new k(i.insertBefore(c(),t),t,void 0,s??{});}return h._$AI(t),h};

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const s=globalThis;class i extends y$1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0;}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=D(r,this.renderRoot,this.renderOptions);}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(true);}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(false);}render(){return E}}i._$litElement$=true,i["finalized"]=true,s.litElementHydrateSupport?.({LitElement:i});const o$2=s.litElementPolyfillSupport;o$2?.({LitElement:i});(s.litElementVersions??=[]).push("4.2.2");

const responsiveBreakpoints = breakpoints;
const mediaCompact = r$4(`(max-width: ${breakpoints.compact})`);
const mediaMedium = r$4(`(max-width: ${breakpoints.medium})`);
const mediaExpanded = r$4(`(max-width: ${breakpoints.expanded})`);
const mediaWide = r$4(`(max-width: ${breakpoints.wide})`);
const hostStyles = i$3 `
  :host {
    box-sizing: border-box;
    color: var(--kanonis-color-text-primary);
    font-family: var(--kanonis-font-sans);
    line-height: var(--kanonis-line-height-normal);
    -webkit-font-smoothing: antialiased;
  }
  :host([hidden]) {
    display: none !important;
  }
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }
`;
const typographyStyles = i$3 `
  button,
  input,
  select,
  textarea {
    font: inherit;
  }
  .eyebrow {
    margin: 0;
    color: var(--kanonis-color-text-muted);
    font-size: var(--kanonis-font-size-xs);
    font-weight: var(--kanonis-font-weight-semibold);
    letter-spacing: var(--kanonis-letter-spacing-wide);
    line-height: var(--kanonis-line-height-tight);
    text-transform: uppercase;
  }
  .muted {
    color: var(--kanonis-color-text-muted);
  }
`;
const focusStyles = i$3 `
  :where(button, input, select, textarea, a, [tabindex]):focus-visible {
    outline: 2px solid color-mix(in srgb, var(--kanonis-color-focus) 82%, white);
    outline-offset: 3px;
  }
`;
const preferenceStyles = i$3 `
  @media (forced-colors: active) {
    :where(button, input, select, textarea, a, [tabindex]):focus-visible {
      outline: 2px solid Highlight;
      outline-offset: 3px;
    }
    :where(button, input, select, textarea) {
      forced-color-adjust: auto;
    }
  }
  :host-context([dir='rtl']) {
    direction: rtl;
  }
`;
const controlStyles = i$3 `
  .control {
    min-height: var(--kanonis-control-height-md);
    border: 1px solid var(--kanonis-color-border-default);
    border-radius: var(--kanonis-radius-md);
    background: var(--kanonis-color-bg-surface-subtle);
    color: var(--kanonis-color-text-primary);
    box-shadow: var(--kanonis-shadow-control);
    transition:
      background var(--kanonis-duration-fast) var(--kanonis-ease-standard),
      border-color var(--kanonis-duration-fast) var(--kanonis-ease-standard),
      box-shadow var(--kanonis-duration-fast) var(--kanonis-ease-standard);
  }
  .control:hover:not(:disabled) {
    border-color: var(--kanonis-color-border-strong);
    background: var(--kanonis-color-bg-elevated);
  }
  .control:focus-visible {
    border-color: var(--kanonis-color-focus);
    outline: 0;
    box-shadow:
      var(--kanonis-shadow-control),
      0 0 0 3px color-mix(in srgb, var(--kanonis-color-focus) 18%, transparent);
  }
  .control:disabled {
    cursor: not-allowed;
    opacity: var(--kanonis-opacity-disabled);
  }
`;
const formStyles = i$3 `
  .field {
    display: grid;
    gap: 0.375rem;
    min-width: 0;
  }
  .label {
    color: var(--kanonis-color-text-secondary);
    font-size: var(--kanonis-font-size-sm);
    font-weight: var(--kanonis-font-weight-semibold);
    letter-spacing: 0.01em;
  }
  .required {
    color: var(--kanonis-color-danger);
  }
  .help,
  .error {
    margin: 0;
    font-size: var(--kanonis-font-size-xs);
    line-height: var(--kanonis-line-height-normal);
  }
  .help {
    color: var(--kanonis-color-text-muted);
  }
  .error {
    color: var(--kanonis-color-danger);
  }
`;
const surfaceStyles = i$3 `
  .surface {
    background: var(--kanonis-gradient-surface, var(--kanonis-color-bg-surface));
    border: 1px solid var(--kanonis-color-border-default);
    border-top-color: var(--kanonis-color-border-highlight, var(--kanonis-color-border-default));
    border-radius: var(--kanonis-radius-lg);
    box-shadow: var(--kanonis-shadow-panel, var(--kanonis-shadow-sm));
  }
`;
const a11yStyles = i$3 `
  .visually-hidden {
    position: absolute !important;
    width: 1px !important;
    height: 1px !important;
    padding: 0 !important;
    margin: -1px !important;
    overflow: hidden !important;
    clip: rect(0, 0, 0, 0) !important;
    white-space: nowrap !important;
    border: 0 !important;
  }
`;
const spinnerStyles = i$3 `
  .spinner {
    display: inline-block;
    width: var(--kanonis-spinner-size, 1.5rem);
    height: var(--kanonis-spinner-size, 1.5rem);
    border: 2px solid var(--kanonis-spinner-track, var(--kanonis-color-border-default));
    border-top-color: var(--kanonis-spinner-color, var(--kanonis-color-accent-primary));
    border-right-color: var(--kanonis-spinner-gap, transparent);
    border-radius: 50%;
    animation: kanonis-spin var(--kanonis-duration-progress) linear infinite;
  }
  @keyframes kanonis-spin {
    to {
      transform: rotate(360deg);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .spinner {
      animation: none;
      border-right-color: var(--kanonis-spinner-color, var(--kanonis-color-accent-primary));
    }
  }
`;
const foundationStyles = [
    hostStyles,
    typographyStyles,
    focusStyles,
    preferenceStyles,
];
const controlFoundationStyles = [
    hostStyles,
    typographyStyles,
    focusStyles,
    preferenceStyles,
    controlStyles,
];
const formFoundationStyles = [
    hostStyles,
    typographyStyles,
    focusStyles,
    preferenceStyles,
    controlStyles,
    formStyles,
    a11yStyles,
];

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const o$1={attribute:true,type:String,converter:u$1,reflect:false,hasChanged:f$1},r$1=(t=o$1,e,r)=>{const{kind:n,metadata:i}=r;let s=globalThis.litPropertyMetadata.get(i);if(void 0===s&&globalThis.litPropertyMetadata.set(i,s=new Map),"setter"===n&&((t=Object.create(t)).wrapped=true),s.set(r.name,t),"accessor"===n){const{name:o}=r;return {set(r){const n=e.get.call(this);e.set.call(this,r),this.requestUpdate(o,n,t,true,r);},init(e){return void 0!==e&&this.C(o,void 0,t,e),e}}}if("setter"===n){const{name:o}=r;return function(r){const n=this[o];e.call(this,r),this.requestUpdate(o,n,t,true,r);}}throw Error("Unsupported decorator location: "+n)};function n(t){return (e,o)=>"object"==typeof o?r$1(t,e,o):((t,e,o)=>{const r=e.hasOwnProperty(o);return e.constructor.createProperty(o,t),r?Object.getOwnPropertyDescriptor(e,o):void 0})(t,e,o)}

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function r(r){return n({...r,state:true,attribute:false})}

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const e$1=(e,t,c)=>(c.configurable=true,c.enumerable=true,Reflect.decorate&&"object"!=typeof t&&Object.defineProperty(e,t,c),c);

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function e(e,r){return (n,s,i)=>{const o=t=>t.renderRoot?.querySelector(e)??null;return e$1(n,s,{get(){return o(this)}})}}

/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function o(o){return (e,n)=>{const{slot:r,selector:s}=o??{},c="slot"+(r?`[name=${r}]`:":not([name])");return e$1(e,n,{get(){const t=this.renderRoot?.querySelector(c),e=t?.assignedElements(o)??[];return void 0===s?e:e.filter(t=>t.matches(s))}})}}

class KanonisElement extends i {
    emit(name, detail) {
        const event = new CustomEvent(name, { detail, bubbles: true, composed: true });
        this.dispatchEvent(event);
        return event;
    }
}
function defineComponent(tag, element) {
    if (!customElements.get(tag))
        customElements.define(tag, element);
}
const deprecationWarnings = new Set();
function warnDeprecated(api, replacement, removalVersion) {
    const key = `${api}:${replacement}:${removalVersion}`;
    if (deprecationWarnings.has(key))
        return;
    deprecationWarnings.add(key);
    console.warn(`[Kanonis] ${api} is deprecated; use ${replacement}. Removal is planned for ${removalVersion}.`);
}

class KanonisButtonGroup extends KanonisElement {
    constructor() {
        super(...arguments);
        this.label = 'Actions';
    }
    static { this.styles = [
        controlFoundationStyles,
        i$3 `
      :host {
        display: inline-flex;
        align-items: stretch;
      }
      div {
        display: flex;
      }
      ::slotted(kanonis-button),
      ::slotted(kanonis-icon-button) {
        margin-inline-start: -1px;
      }
      ::slotted(:first-child) {
        margin-inline-start: 0;
      }
    `,
    ]; }
    render() {
        return b `<div role="group" aria-label=${this.label} part="group"><slot></slot></div>`;
    }
}
__decorate([
    n()
], KanonisButtonGroup.prototype, "label", void 0);

const activateForm = (host, internals, type) => {
    const form = internals.form ?? host.closest('form');
    if (type === 'submit')
        form?.requestSubmit();
    if (type === 'reset')
        form?.reset();
};

class KanonisIconButton extends KanonisElement {
    static { this.formAssociated = true; }
    static { this.styles = [
        controlFoundationStyles,
        i$3 `
      :host {
        display: inline-flex;
      }
      button {
        display: grid;
        place-items: center;
        width: var(--kanonis-control-height-md);
        height: var(--kanonis-control-height-md);
        padding: 0;
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-radius-md);
        background: var(--kanonis-gradient-surface, var(--kanonis-color-bg-surface));
        color: var(--kanonis-color-text-secondary);
        cursor: pointer;
        box-shadow: var(--kanonis-shadow-control);
        transition:
          background var(--kanonis-duration-fast) var(--kanonis-ease-standard),
          border-color var(--kanonis-duration-fast) var(--kanonis-ease-standard),
          color var(--kanonis-duration-fast) var(--kanonis-ease-standard),
          transform var(--kanonis-duration-fast) var(--kanonis-ease-standard);
      }
      button:hover:not(:disabled) {
        background: var(--kanonis-color-bg-hover);
        color: var(--kanonis-color-text-primary);
        border-color: var(--kanonis-color-border-strong);
        transform: translateY(-1px);
      }
      button:active:not(:disabled) {
        transform: translateY(1px);
      }
      button:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      :host([size='small']) button {
        width: var(--kanonis-control-height-sm);
        height: var(--kanonis-control-height-sm);
      }
      :host([size='large']) button {
        width: var(--kanonis-control-height-lg);
        height: var(--kanonis-control-height-lg);
      }
      ::slotted(*) {
        width: var(--kanonis-icon-md);
        height: var(--kanonis-icon-md);
      }
    `,
    ]; }
    constructor() {
        super();
        this.size = 'medium';
        this.disabled = false;
        this.label = '';
        this.type = 'button';
        this.internals = this.attachInternals();
    }
    formDisabledCallback(disabled) {
        this.disabled = disabled;
    }
    click() {
        this.shadowRoot?.querySelector('button')?.click();
    }
    render() {
        return b `<button
      part="button"
      type="button"
      ?disabled=${this.disabled}
      aria-label=${this.label || A}
      @click=${() => activateForm(this, this.internals, this.type)}
    >
      <slot></slot>
    </button>`;
    }
}
__decorate([
    n({ reflect: true })
], KanonisIconButton.prototype, "size", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisIconButton.prototype, "disabled", void 0);
__decorate([
    n()
], KanonisIconButton.prototype, "label", void 0);
__decorate([
    n()
], KanonisIconButton.prototype, "type", void 0);

class KanonisButton extends KanonisElement {
    static { this.formAssociated = true; }
    static { this.styles = [
        controlFoundationStyles,
        spinnerStyles,
        i$3 `
      :host {
        display: inline-flex;
        vertical-align: middle;
      }
      :host([full-width]) {
        display: flex;
        width: 100%;
      }
      :is(button, a) {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: var(--kanonis-space-2);
        width: 100%;
        min-height: var(--kanonis-control-height-md);
        padding: 0 var(--kanonis-space-4);
        border: 1px solid transparent;
        border-radius: var(--kanonis-radius-md);
        cursor: pointer;
        font-size: var(--kanonis-font-size-md);
        font-weight: var(--kanonis-font-weight-semibold);
        letter-spacing: -0.005em;
        white-space: nowrap;
        text-decoration: none;
        transition:
          background var(--kanonis-duration-fast) var(--kanonis-ease-standard),
          border-color var(--kanonis-duration-fast) var(--kanonis-ease-standard),
          box-shadow var(--kanonis-duration-fast) var(--kanonis-ease-standard),
          color var(--kanonis-duration-fast) var(--kanonis-ease-standard),
          transform var(--kanonis-duration-fast) var(--kanonis-ease-standard);
      }
      :is(button, a):hover:not(:disabled):not([aria-disabled='true']) {
        transform: translateY(-1px);
      }
      :is(button, a):active:not(:disabled):not([aria-disabled='true']) {
        transform: translateY(1px);
      }
      :host([size='small']) :is(button, a) {
        min-height: var(--kanonis-control-height-sm);
        padding-inline: var(--kanonis-space-3);
        font-size: var(--kanonis-font-size-sm);
      }
      :host([size='large']) :is(button, a) {
        min-height: var(--kanonis-control-height-lg);
        padding-inline: var(--kanonis-space-5);
        font-size: var(--kanonis-font-size-lg);
      }
      :host([variant='primary']) :is(button, a) {
        border-color: color-mix(in srgb, var(--kanonis-color-accent-hover) 68%, transparent);
        background: linear-gradient(
          180deg,
          color-mix(in srgb, var(--kanonis-color-accent-hover) 72%, var(--kanonis-color-accent-primary)),
          var(--kanonis-color-accent-primary)
        );
        color: var(--kanonis-color-text-inverse);
        box-shadow:
          inset 0 1px 0 var(--kanonis-color-highlight),
          var(--kanonis-shadow-accent);
      }
      :host([variant='primary']) :is(button, a):hover:not(:disabled):not([aria-disabled='true']) {
        background: linear-gradient(
          180deg,
          var(--kanonis-color-accent-hover),
          color-mix(in srgb, var(--kanonis-color-accent-primary) 88%, black)
        );
        box-shadow:
          inset 0 1px 0 var(--kanonis-color-highlight),
          0 10px 26px color-mix(in srgb, var(--kanonis-color-accent-primary) 26%, transparent);
      }
      :host([variant='secondary']) :is(button, a) {
        background: var(--kanonis-gradient-surface, var(--kanonis-color-bg-surface));
        border-color: var(--kanonis-color-border-default);
        color: var(--kanonis-color-text-primary);
        box-shadow: var(--kanonis-shadow-control);
      }
      :host([variant='secondary']) :is(button, a):hover:not(:disabled):not([aria-disabled='true']) {
        background: var(--kanonis-color-bg-hover);
        border-color: var(--kanonis-color-border-strong);
      }
      :host([variant='ghost']) :is(button, a) {
        background: transparent;
        color: var(--kanonis-color-text-secondary);
      }
      :host([variant='ghost']) :is(button, a):hover:not(:disabled):not([aria-disabled='true']) {
        background: var(--kanonis-color-bg-hover);
        color: var(--kanonis-color-text-primary);
      }
      :host([variant='danger']) :is(button, a) {
        border-color: color-mix(in srgb, var(--kanonis-color-danger) 70%, black);
        background: linear-gradient(
          180deg,
          color-mix(in srgb, var(--kanonis-color-danger) 88%, white),
          var(--kanonis-color-danger)
        );
        color: var(--kanonis-color-text-inverse);
        box-shadow: 0 8px 20px color-mix(in srgb, var(--kanonis-color-danger) 20%, transparent);
      }
      :is(button, a):is(:disabled, [aria-disabled='true']) {
        cursor: not-allowed;
        opacity: 0.5;
      }
      .spinner {
        --kanonis-spinner-size: 1em;
        --kanonis-spinner-track: currentColor;
        --kanonis-spinner-color: currentColor;
      }
      ::slotted([slot='prefix']),
      ::slotted([slot='suffix']) {
        width: var(--kanonis-icon-md);
        height: var(--kanonis-icon-md);
      }
    `,
    ]; }
    constructor() {
        super();
        this.variant = 'primary';
        this.size = 'medium';
        this.disabled = false;
        this.loading = false;
        this.fullWidth = false;
        this.type = 'button';
        this.href = '';
        this.target = '';
        this.rel = '';
        this.internals = this.attachInternals();
    }
    formDisabledCallback(disabled) {
        this.disabled = disabled;
    }
    click() {
        this.shadowRoot?.querySelector('button, a')?.click();
    }
    render() {
        const content = b `<span class="prefix" part="prefix"
        >${this.loading ? b `<span class="spinner" aria-hidden="true"></span>` : b `<slot name="prefix"></slot>`}</span
      ><span part="label"><slot></slot></span><slot name="suffix"></slot>`;
        if (this.href) {
            return b `<a
        part="button"
        href=${this.disabled || this.loading ? A : this.href}
        target=${this.target || A}
        rel=${this.rel || (this.target === '_blank' ? 'noopener noreferrer' : A)}
        aria-disabled=${this.disabled || this.loading ? 'true' : A}
        aria-busy=${this.loading ? 'true' : A}
        @click=${(event) => {
                if (this.disabled || this.loading)
                    event.preventDefault();
            }}
      >${content}</a>`;
        }
        return b `<button
      part="button"
      type="button"
      ?disabled=${this.disabled || this.loading}
      aria-busy=${this.loading ? 'true' : A}
      @click=${() => activateForm(this, this.internals, this.type)}
    >
      ${content}
    </button>`;
    }
}
__decorate([
    n({ reflect: true })
], KanonisButton.prototype, "variant", void 0);
__decorate([
    n({ reflect: true })
], KanonisButton.prototype, "size", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisButton.prototype, "disabled", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisButton.prototype, "loading", void 0);
__decorate([
    n({ type: Boolean, attribute: 'full-width', reflect: true })
], KanonisButton.prototype, "fullWidth", void 0);
__decorate([
    n()
], KanonisButton.prototype, "type", void 0);
__decorate([
    n()
], KanonisButton.prototype, "href", void 0);
__decorate([
    n()
], KanonisButton.prototype, "target", void 0);
__decorate([
    n()
], KanonisButton.prototype, "rel", void 0);

const paths = {
    plus: w `<path d="M12 5v14M5 12h14" />`,
    search: w `<circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" />`,
    refresh: w `<path d="M20 11a8 8 0 1 0-2 5.5M20 4v7h-7" />`,
    'chevron-left': w `<path d="m15 18-6-6 6-6" />`,
    'chevron-right': w `<path d="m9 18 6-6-6-6" />`,
    'chevron-down': w `<path d="m6 9 6 6 6-6" />`,
    home: w `<path d="m3 11 9-8 9 8v9a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z" />`,
    table: w `<rect x="3" y="4" width="18" height="16" rx="1" /><path
      d="M3 9h18M8 4v16M15 4v16"
    />`,
    calendar: w `<rect x="3" y="5" width="18" height="16" rx="2" /><path
      d="M16 3v4M8 3v4M3 10h18"
    />`,
    settings: w `<circle cx="12" cy="12" r="3" /><path
      d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"
    />`,
    upload: w `<path d="M12 16V3m0 0L7 8m5-5 5 5M4 15v5h16v-5" />`,
    user: w `<circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" />`,
    close: w `<path d="m6 6 12 12M18 6 6 18" />`,
    check: w `<path d="m5 12 4 4L19 6" />`,
    alert: w `<path d="M12 3 2.5 20h19ZM12 9v4m0 3h.01" />`,
    info: w `<circle cx="12" cy="12" r="9" /><path d="M12 11v6m0-10h.01" />`,
    menu: w `<path d="M4 7h16M4 12h16M4 17h16" />`,
    wallet: w `<path
    d="M3 6h16a2 2 0 0 1 2 2v10H5a2 2 0 0 1-2-2Zm0 0 3-3h12v3m-1 5h4v4h-4a2 2 0 1 1 0-4Z"
  />`,
    chart: w `<path d="M4 20V10m6 10V4m6 16v-7m4 7H2" />`,
    database: w `<ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7" />`,
    network: w `<circle cx="12" cy="5" r="2.5" /><circle cx="5" cy="18" r="2.5" /><circle cx="19" cy="18" r="2.5" /><path d="m10.8 7.2-4.6 8.6m7-8.6 4.6 8.6M7.5 18h9" />`,
    book: w `<path d="M4 4.5A3.5 3.5 0 0 1 7.5 4H12v16H7.5A3.5 3.5 0 0 0 4 23Zm16 0A3.5 3.5 0 0 0 16.5 4H12v16h4.5a3.5 3.5 0 0 1 3.5 3Z" />`,
    history: w `<path d="M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5M12 7v5l3 2" />`,
    code: w `<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-5 3 2-16" />`,
    globe: w `<circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.4 3 14.6 0 18M12 3c-3 3.4-3 14.6 0 18" />`,
    'sign-out': w `<path d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5m5-4 4-4-4-4m4 4H9" />`,
    edit: w `<path d="M4 20h4L19 9l-4-4L4 16v4Zm9-13 4 4M14 5l2-2 4 4-2 2" />`,
    trash: w `<path d="M4 7h16M9 7V4h6v3m3 0-1 14H7L6 7m4 4v6m4-6v6" />`,
    'arrow-right': w `<path d="M5 12h14m-5-5 5 5-5 5" />`,
};
class KanonisIcon extends KanonisElement {
    constructor() {
        super(...arguments);
        this.name = 'info';
        this.label = '';
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: inline-flex;
        width: 1em;
        height: 1em;
        vertical-align: -0.125em;
      }
      svg {
        width: 100%;
        height: 100%;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.8;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
    `,
    ]; }
    render() {
        return b `<svg
      viewBox="0 0 24 24"
      role=${this.label ? 'img' : 'presentation'}
      aria-label=${this.label || A}
      aria-hidden=${this.label ? A : 'true'}
      part="svg"
    >
      ${paths[this.name] ?? paths.info}
    </svg>`;
    }
}
__decorate([
    n()
], KanonisIcon.prototype, "name", void 0);
__decorate([
    n()
], KanonisIcon.prototype, "label", void 0);

defineComponent('kanonis-icon', KanonisIcon);

defineComponent('kanonis-button', KanonisButton);

defineComponent('kanonis-icon-button', KanonisIconButton);

defineComponent('kanonis-button-group', KanonisButtonGroup);

class KanonisDataTable extends KanonisElement {
    constructor() {
        super(...arguments);
        this.columns = [];
        this.rows = [];
        this.caption = '';
        this.label = 'Data table';
        this.description = '';
        this.emptyMessage = 'No results';
        this.rowKey = 'id';
        this.selectedKey = '';
        this.selectable = false;
        this.busy = false;
        this.focusableOverflow = true;
        this.loadingLabel = 'Loading data';
        this.announcementDelay = 750;
        this.page = 1;
        this.pageSize = 0;
        this.totalRows = 0;
        this.density = 'comfortable';
        this.sortKey = '';
        this.sortDirection = 'ascending';
        this.announcement = '';
    }
    static { this.styles = [
        foundationStyles,
        a11yStyles,
        spinnerStyles,
        i$3 `
      :host {
        display: block;
        min-width: 0;
      }
      .frame {
        position: relative;
        max-width: 100%;
        overflow: auto;
        border: 1px solid var(--kanonis-color-border-default);
        border-top-color: var(--kanonis-color-border-highlight);
        border-radius: var(--kanonis-radius-lg);
        background: var(--kanonis-gradient-surface, var(--kanonis-color-bg-surface));
        box-shadow: var(--kanonis-shadow-panel);
      }
      .frame:focus-visible {
        outline: 2px solid var(--kanonis-color-focus);
        outline-offset: 2px;
      }
      table {
        width: 100%;
        min-width: 38rem;
        border-collapse: collapse;
        font-size: var(--kanonis-font-size-md);
        font-variant-numeric: tabular-nums;
      }
      caption {
        padding: var(--kanonis-space-3);
        text-align: start;
        font-weight: var(--kanonis-font-weight-semibold);
      }
      .description {
        display: block;
        margin-top: var(--kanonis-space-1);
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-sm);
        font-weight: var(--kanonis-font-weight-regular);
      }
      th,
      td {
        padding: 0.8125rem var(--kanonis-space-4);
        border-bottom: 1px solid var(--kanonis-color-border-subtle);
        text-align: start;
        vertical-align: middle;
      }
      thead th {
        position: sticky;
        top: 0;
        z-index: 1;
        background: color-mix(in srgb, var(--kanonis-color-bg-elevated) 72%, var(--kanonis-color-bg-surface));
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-xs);
        font-weight: var(--kanonis-font-weight-semibold);
        letter-spacing: 0.085em;
        text-transform: uppercase;
      }
      tbody th {
        font-weight: var(--kanonis-font-weight-medium);
      }
      tbody tr:last-child > * {
        border-bottom: 0;
      }
      tbody tr {
        transition: background var(--kanonis-duration-fast);
      }
      tbody tr[data-interactive] {
        cursor: pointer;
      }
      tbody tr[data-interactive]:hover,
      tbody tr[data-selected] {
        background: color-mix(in srgb, var(--kanonis-color-bg-selected) 72%, transparent);
      }
      tbody tr[data-selected] > :first-child {
        box-shadow: inset 2px 0 var(--kanonis-color-accent-primary);
      }
      tbody tr[data-interactive]:focus-visible {
        outline: 2px solid var(--kanonis-color-focus);
        outline-offset: -2px;
      }
      .end {
        text-align: end;
      }
      .center {
        text-align: center;
      }
      .numeric {
        text-align: end;
        font-variant-numeric: tabular-nums;
      }
      .sort {
        display: inline-flex;
        align-items: center;
        gap: var(--kanonis-space-1);
        width: 100%;
        min-height: var(--kanonis-target-min-touch);
        padding: var(--kanonis-space-1) 0;
        border: 0;
        background: transparent;
        color: inherit;
        font: inherit;
        text-align: inherit;
        text-transform: inherit;
        letter-spacing: inherit;
        cursor: pointer;
      }
      .sort:disabled {
        cursor: wait;
      }
      .sort:focus-visible {
        outline-offset: 3px;
        border-radius: var(--kanonis-radius-sm);
      }
      .sort.end {
        justify-content: flex-end;
      }
      .sort.center {
        justify-content: center;
      }
      .indicator {
        font-size: 0.75rem;
      }
      .empty {
        padding: var(--kanonis-space-8);
        text-align: center;
        color: var(--kanonis-color-text-muted);
      }
      .busy {
        position: absolute;
        inset: 0;
        z-index: 2;
        display: grid;
        place-items: center;
        background: color-mix(in srgb, var(--kanonis-color-bg-surface) 82%, transparent);
        backdrop-filter: blur(2px);
      }
      .pagination {
        position: sticky;
        left: 0;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: flex-end;
        gap: var(--kanonis-space-2);
        min-width: 100%;
        padding: var(--kanonis-space-2) var(--kanonis-space-3);
        border-top: 1px solid var(--kanonis-color-border-subtle);
        background: var(--kanonis-color-bg-surface-subtle);
      }
      .range {
        margin-inline-end: auto;
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-sm);
      }
      .pagination button {
        min-width: var(--kanonis-target-min-touch);
        min-height: var(--kanonis-target-min-touch);
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-shape-control);
        background: var(--kanonis-color-bg-surface);
        color: var(--kanonis-color-text-primary);
        cursor: pointer;
      }
      .pagination button:disabled {
        cursor: not-allowed;
        opacity: var(--kanonis-opacity-disabled);
      }
      :host([density='compact']) th,
      :host([density='compact']) td {
        padding: var(--kanonis-space-2) var(--kanonis-space-3);
        font-size: var(--kanonis-font-size-sm);
      }
    `,
    ]; }
    disconnectedCallback() {
        super.disconnectedCallback();
        if (this.announcementTimer)
            globalThis.clearTimeout(this.announcementTimer);
    }
    willUpdate() {
        this.page = Math.min(this.pageCount(), Math.max(1, Math.floor(this.page) || 1));
    }
    updated(changed) {
        if (!changed.has('busy'))
            return;
        if (this.announcementTimer)
            globalThis.clearTimeout(this.announcementTimer);
        if (!this.busy) {
            if (changed.get('busy') === true)
                this.announcement = `${this.label} loaded`;
            return;
        }
        this.announcement = '';
        this.announcementTimer = globalThis.setTimeout(() => {
            if (this.busy)
                this.announcement = this.loadingLabel;
        }, this.announcementDelay);
    }
    announce(message) {
        this.announcement = '';
        globalThis.setTimeout(() => (this.announcement = message), 20);
    }
    sort(column) {
        if (!column.sortable || this.busy)
            return;
        const key = String(column.key);
        this.sortDirection =
            this.sortKey === key && this.sortDirection === 'ascending' ? 'descending' : 'ascending';
        this.sortKey = key;
        this.announce(`${column.label} sorted ${this.sortDirection}`);
        this.emit('kanonis-sort', { key, direction: this.sortDirection });
    }
    sortedRows() {
        const rows = this.rows.map((row, index) => ({ row, index }));
        if (!this.sortKey)
            return rows;
        const direction = this.sortDirection === 'ascending' ? 1 : -1;
        const key = this.sortKey;
        const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });
        return rows.sort((left, right) => {
            const a = left.row[key];
            const b = right.row[key];
            // Missing values stay last in either direction.
            if (a == null)
                return b == null ? 0 : 1;
            if (b == null)
                return -1;
            return ((typeof a === 'number' && typeof b === 'number'
                ? a - b
                : collator.compare(String(a), String(b))) * direction);
        });
    }
    select(row, index) {
        if (!this.selectable || this.busy)
            return;
        const key = String(row[this.rowKey] ?? index);
        this.selectedKey = key;
        this.emit('kanonis-row-select', { row, index, key });
    }
    rowKeydown(event, row, index) {
        if (!this.selectable || this.busy || event.target !== event.currentTarget)
            return;
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            this.select(row, index);
        }
    }
    rowClick(event, row, index) {
        const path = event.composedPath();
        const interactive = path
            .slice(0, path.indexOf(event.currentTarget))
            .some((target) => target instanceof Element &&
            target.matches('button, a, input, select, textarea, [role="button"], [role="link"], [contenteditable], [tabindex]'));
        if (!event.defaultPrevented && !interactive)
            this.select(row, index);
    }
    pageCount() {
        if (!(this.pageSize > 0))
            return 1;
        return Math.max(1, Math.ceil((this.totalRows || this.rows.length) / this.pageSize));
    }
    visibleRows(rows) {
        if (!(this.pageSize > 0) || this.totalRows > this.rows.length)
            return rows;
        const start = (Math.max(1, this.page) - 1) * this.pageSize;
        return rows.slice(start, start + this.pageSize);
    }
    changePage(page) {
        if (this.busy)
            return;
        const next = Math.min(this.pageCount(), Math.max(1, page));
        if (next === this.page)
            return;
        this.page = next;
        this.announce(`${this.label}, page ${next} of ${this.pageCount()}`);
        this.emit('kanonis-page-change', { page: next });
    }
    render() {
        const rows = this.visibleRows(this.sortedRows());
        const accessibleLabel = this.caption || this.label;
        const pageCount = this.pageCount();
        const total = this.totalRows || this.rows.length;
        const firstRow = rows.length ? (this.page - 1) * this.pageSize + 1 : 0;
        const lastRow = Math.min(total, firstRow + rows.length - 1);
        return b `<div
      class="frame"
      part="frame"
      tabindex=${this.focusableOverflow ? '0' : A}
      aria-label=${this.focusableOverflow ? `${accessibleLabel} scroll area` : A}
    >
      <table
        part="table"
        aria-label=${this.caption ? A : accessibleLabel}
        aria-describedby=${this.description ? 'table-description' : A}
        aria-busy=${String(this.busy)}
      >
        ${this.caption
            ? b `<caption>
                ${this.caption}<span id="table-description" class="description"
                  >${this.description}</span
                >
              </caption>`
            : this.description
                ? b `<caption class="visually-hidden" id="table-description">
                  ${this.description}
                </caption>`
                : A}
        <thead>
          <tr>
            ${this.columns.map((column) => b `<th scope="col" class=${column.numeric ? 'numeric' : (column.align ?? 'start')} style=${column.width ? `width:${column.width}` : A} aria-sort=${this.sortKey === String(column.key) ? this.sortDirection : column.sortable ? 'none' : A}>${column.sortable ? b `<button class="sort ${column.numeric ? 'end' : (column.align ?? 'start')}" type="button" ?disabled=${this.busy} @click=${() => this.sort(column)}>${column.label}<span class="indicator" aria-hidden="true">${this.sortKey === String(column.key) ? (this.sortDirection === 'ascending' ? '↑' : '↓') : '↕'}</span></button>` : column.label}</th>`)}
          </tr>
        </thead>
        <tbody>
          ${rows.length
            ? rows.map(({ row, index }) => b `<tr
                      data-interactive=${this.selectable ? true : A}
                      data-selected=${String(row[this.rowKey] ?? index) === this.selectedKey ? true : A}
                      tabindex=${this.selectable ? '0' : A}
                      @click=${(event) => this.rowClick(event, row, index)}
                      @keydown=${(event) => this.rowKeydown(event, row, index)}
                    >
                      ${this.columns.map((column) => {
                const value = row[String(column.key)], formatted = column.format?.(value, row) ?? value ?? '—';
                const className = column.numeric ? 'numeric' : (column.align ?? 'start');
                return column.rowHeader
                    ? b `<th scope="row" class=${className}>${formatted}</th>`
                    : b `<td class=${className}>${formatted}</td>`;
            })}
                    </tr>`)
            : b `<tr>
                  <td class="empty" colspan=${Math.max(1, this.columns.length)}>
                    ${this.emptyMessage}
                  </td>
                </tr>`}
        </tbody>
      </table>
      ${pageCount > 1
            ? b `<nav class="pagination" aria-label=${`${accessibleLabel} pagination`}>
              <span class="range">${firstRow}–${Math.max(0, lastRow)} of ${total} rows</span>
              <button
                type="button"
                aria-label="Previous page"
                ?disabled=${this.busy || this.page <= 1}
                @click=${() => this.changePage(this.page - 1)}
              >
                ‹
              </button>
              <span aria-current="page">Page ${this.page} of ${pageCount}</span>
              <button
                type="button"
                aria-label="Next page"
                ?disabled=${this.busy || this.page >= pageCount}
                @click=${() => this.changePage(this.page + 1)}
              >
                ›
              </button>
            </nav>`
            : A}
      ${this.busy
            ? b `<div class="busy" aria-hidden="true"><span class="spinner"></span></div>`
            : A}
      <span class="visually-hidden" role="status" aria-live="polite" aria-atomic="true"
        >${this.announcement}</span
      >
    </div>`;
    }
}
__decorate([
    n({ attribute: false })
], KanonisDataTable.prototype, "columns", void 0);
__decorate([
    n({ attribute: false })
], KanonisDataTable.prototype, "rows", void 0);
__decorate([
    n()
], KanonisDataTable.prototype, "caption", void 0);
__decorate([
    n()
], KanonisDataTable.prototype, "label", void 0);
__decorate([
    n()
], KanonisDataTable.prototype, "description", void 0);
__decorate([
    n()
], KanonisDataTable.prototype, "emptyMessage", void 0);
__decorate([
    n()
], KanonisDataTable.prototype, "rowKey", void 0);
__decorate([
    n()
], KanonisDataTable.prototype, "selectedKey", void 0);
__decorate([
    n({ type: Boolean })
], KanonisDataTable.prototype, "selectable", void 0);
__decorate([
    n({ type: Boolean })
], KanonisDataTable.prototype, "busy", void 0);
__decorate([
    n({ type: Boolean, attribute: 'focusable-overflow' })
], KanonisDataTable.prototype, "focusableOverflow", void 0);
__decorate([
    n({ attribute: 'loading-label' })
], KanonisDataTable.prototype, "loadingLabel", void 0);
__decorate([
    n({ type: Number, attribute: 'announcement-delay' })
], KanonisDataTable.prototype, "announcementDelay", void 0);
__decorate([
    n({ type: Number })
], KanonisDataTable.prototype, "page", void 0);
__decorate([
    n({ type: Number, attribute: 'page-size' })
], KanonisDataTable.prototype, "pageSize", void 0);
__decorate([
    n({ type: Number, attribute: 'total-rows' })
], KanonisDataTable.prototype, "totalRows", void 0);
__decorate([
    n({ reflect: true })
], KanonisDataTable.prototype, "density", void 0);
__decorate([
    n({ attribute: 'sort-key' })
], KanonisDataTable.prototype, "sortKey", void 0);
__decorate([
    n({ attribute: 'sort-direction' })
], KanonisDataTable.prototype, "sortDirection", void 0);
__decorate([
    r()
], KanonisDataTable.prototype, "announcement", void 0);

defineComponent('kanonis-data-table', KanonisDataTable);

class KanonisAvatar extends KanonisElement {
    constructor() {
        super(...arguments);
        this.name = '';
        this.src = '';
        this.size = 'medium';
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: inline-flex;
      }
      .avatar {
        display: grid;
        place-items: center;
        width: 2rem;
        height: 2rem;
        border: 1px solid color-mix(in srgb, var(--kanonis-color-accent-hover) 46%, transparent);
        border-radius: var(--kanonis-radius-md);
        overflow: hidden;
        background: var(--kanonis-gradient-accent);
        color: var(--kanonis-color-text-inverse);
        font-size: var(--kanonis-font-size-xs);
        font-weight: var(--kanonis-font-weight-semibold);
        text-transform: uppercase;
        box-shadow:
          inset 0 1px 0 var(--kanonis-color-highlight),
          0 5px 14px color-mix(in srgb, var(--kanonis-color-accent-primary) 16%, transparent);
      }
      :host([size='small']) .avatar {
        width: 1.5rem;
        height: 1.5rem;
      }
      :host([size='large']) .avatar {
        width: 2.75rem;
        height: 2.75rem;
        font-size: var(--kanonis-font-size-sm);
      }
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    `,
    ]; }
    initials() {
        return (this.name
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0] ?? '')
            .join('') || '?');
    }
    render() {
        return b `<span class="avatar" part="avatar" role="img" aria-label=${this.name || 'User'}
      >${this.src ? b `<img src=${this.src} alt="" />` : this.initials()}</span
    >`;
    }
}
__decorate([
    n()
], KanonisAvatar.prototype, "name", void 0);
__decorate([
    n()
], KanonisAvatar.prototype, "src", void 0);
__decorate([
    n({ reflect: true })
], KanonisAvatar.prototype, "size", void 0);

class KanonisBadge extends KanonisElement {
    constructor() {
        super(...arguments);
        this.tone = 'neutral';
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: inline-flex;
      }
      .badge {
        display: inline-flex;
        align-items: center;
        gap: var(--kanonis-space-1);
        min-height: 1.5rem;
        padding: 0 0.625rem;
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-radius-round);
        background: var(--kanonis-color-bg-hover);
        color: var(--kanonis-color-text-secondary);
        font-size: var(--kanonis-font-size-xs);
        font-weight: var(--kanonis-font-weight-semibold);
        letter-spacing: 0.01em;
        white-space: nowrap;
      }
      :host([tone='accent']) .badge,
      :host([tone='info']) .badge {
        background: var(--kanonis-color-info-soft);
        border-color: color-mix(in srgb, var(--kanonis-color-info) 30%, transparent);
        color: var(--kanonis-color-info);
      }
      :host([tone='success']) .badge {
        background: var(--kanonis-color-success-soft);
        border-color: color-mix(in srgb, var(--kanonis-color-success) 30%, transparent);
        color: var(--kanonis-color-success);
      }
      :host([tone='warning']) .badge {
        background: var(--kanonis-color-warning-soft);
        border-color: color-mix(in srgb, var(--kanonis-color-warning) 30%, transparent);
        color: var(--kanonis-color-warning);
      }
      :host([tone='danger']) .badge {
        background: var(--kanonis-color-danger-soft);
        border-color: color-mix(in srgb, var(--kanonis-color-danger) 30%, transparent);
        color: var(--kanonis-color-danger);
      }
    `,
    ]; }
    render() {
        return b `<span class="badge" part="badge"><slot></slot></span>`;
    }
}
__decorate([
    n({ reflect: true })
], KanonisBadge.prototype, "tone", void 0);

class KanonisCard extends KanonisElement {
    constructor() {
        super(...arguments);
        this.padding = 'normal';
        this.hasHeader = false;
        this.hasFooter = false;
    }
    static { this.styles = [
        foundationStyles,
        surfaceStyles,
        i$3 `
      :host {
        display: block;
      }
      .card {
        overflow: hidden;
      }
      .header,
      .body,
      .footer {
        padding: var(--kanonis-space-5);
      }
      .header {
        display: flex;
        justify-content: space-between;
        gap: var(--kanonis-space-4);
        border-bottom: 1px solid var(--kanonis-color-border-subtle);
        background: color-mix(in srgb, var(--kanonis-color-bg-elevated) 34%, transparent);
      }
      .footer {
        border-top: 1px solid var(--kanonis-color-border-subtle);
        background: color-mix(in srgb, var(--kanonis-color-bg-surface-subtle) 50%, transparent);
      }
      [hidden] {
        display: none;
      }
      :host([padding='none']) .body {
        padding: 0;
      }
      :host([padding='compact']) .body {
        padding: var(--kanonis-space-3);
      }
    `,
    ]; }
    syncSlots() {
        const hasAssignedContent = (name) => (this.shadowRoot
            ?.querySelector(`slot[name='${name}']`)
            ?.assignedNodes({ flatten: true }) ?? []).some((node) => node.nodeType === Node.ELEMENT_NODE || Boolean(node.textContent?.trim()));
        this.hasHeader = hasAssignedContent('header') || hasAssignedContent('actions');
        this.hasFooter = hasAssignedContent('footer');
    }
    render() {
        return b `<article class="card surface" part="card">
      <div class="header" part="header" ?hidden=${!this.hasHeader}>
        <slot name="header" @slotchange=${this.syncSlots}></slot
        ><slot name="actions" @slotchange=${this.syncSlots}></slot>
      </div>
      <div class="body" part="body"><slot></slot></div>
      <div class="footer" part="footer" ?hidden=${!this.hasFooter}>
        <slot name="footer" @slotchange=${this.syncSlots}></slot>
      </div>
    </article>`;
    }
}
__decorate([
    n({ reflect: true })
], KanonisCard.prototype, "padding", void 0);
__decorate([
    r()
], KanonisCard.prototype, "hasHeader", void 0);
__decorate([
    r()
], KanonisCard.prototype, "hasFooter", void 0);

class KanonisCodeBlock extends KanonisElement {
    constructor() {
        super(...arguments);
        this.label = '';
        this.language = '';
        this.wrap = false;
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host { display: block; min-width: 0; }
      figure { margin: 0; overflow: hidden; border: 1px solid var(--kanonis-color-border-default); border-radius: var(--kanonis-radius-lg); background: var(--kanonis-color-bg-inverse); color: var(--kanonis-color-text-inverse); }
      figcaption { display: flex; justify-content: space-between; gap: var(--kanonis-space-3); padding: var(--kanonis-space-2) var(--kanonis-space-4); border-bottom: 1px solid color-mix(in srgb, currentColor 16%, transparent); color: color-mix(in srgb, currentColor 72%, transparent); font-size: var(--kanonis-font-size-xs); }
      pre { max-width: 100%; margin: 0; padding: var(--kanonis-space-4); overflow: auto; font-family: var(--kanonis-font-mono); font-size: var(--kanonis-font-size-sm); line-height: var(--kanonis-line-height-normal); tab-size: 2; }
      :host([wrap]) pre { white-space: pre-wrap; overflow-wrap: anywhere; }
      pre:focus-visible { outline: 2px solid var(--kanonis-color-focus); outline-offset: -2px; }
    `,
    ]; }
    render() {
        const accessibleLabel = this.label || (this.language ? `${this.language} code` : 'Code');
        return b `<figure part="block">
      ${this.label || this.language ? b `<figcaption part="caption"><span>${this.label}</span><span>${this.language}</span></figcaption>` : A}
      <pre part="content" tabindex="0" aria-label=${accessibleLabel}><code><slot></slot></code></pre>
    </figure>`;
    }
}
__decorate([
    n()
], KanonisCodeBlock.prototype, "label", void 0);
__decorate([
    n()
], KanonisCodeBlock.prototype, "language", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisCodeBlock.prototype, "wrap", void 0);

class KanonisDescriptionList extends KanonisElement {
    constructor() {
        super(...arguments);
        this.items = [];
        this.columns = 2;
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host { display: block; }
      dl { display: grid; grid-template-columns: repeat(var(--kanonis-description-columns, 2), minmax(0, 1fr)); gap: var(--kanonis-space-4); margin: 0; }
      div { min-width: 0; padding: var(--kanonis-space-3); border: 1px solid var(--kanonis-color-border-subtle); border-radius: var(--kanonis-radius-md); background: var(--kanonis-color-bg-surface-subtle); }
      dt { color: var(--kanonis-color-text-muted); font-size: var(--kanonis-font-size-xs); font-weight: var(--kanonis-font-weight-semibold); letter-spacing: var(--kanonis-letter-spacing-wide); text-transform: uppercase; }
      dd { margin: var(--kanonis-space-1) 0 0; color: var(--kanonis-color-text-primary); font-weight: var(--kanonis-font-weight-medium); overflow-wrap: anywhere; }
      @media ${mediaCompact} { dl { grid-template-columns: 1fr; } }
    `,
    ]; }
    render() {
        return b `<dl part="list" style=${`--kanonis-description-columns:${Math.max(1, Math.min(this.columns, 4))}`}>
      ${this.items.map((item) => b `<div part="item"><dt part="term">${item.term}</dt><dd part="value">${item.value}</dd></div>`)}
    </dl>`;
    }
}
__decorate([
    n({ attribute: false })
], KanonisDescriptionList.prototype, "items", void 0);
__decorate([
    n({ type: Number, reflect: true })
], KanonisDescriptionList.prototype, "columns", void 0);

class KanonisMetric extends KanonisElement {
    constructor() {
        super(...arguments);
        this.label = '';
        this.value = '';
        this.detail = '';
        this.tone = 'neutral';
    }
    static { this.styles = [
        foundationStyles,
        surfaceStyles,
        i$3 `
      :host {
        display: block;
        min-width: 0;
      }
      .metric {
        position: relative;
        min-height: 7rem;
        padding: var(--kanonis-space-5);
        overflow: hidden;
      }
      .metric::before {
        content: '';
        position: absolute;
        inset: 0 var(--kanonis-space-4) auto;
        height: 2px;
        border-radius: 0 0 var(--kanonis-radius-round) var(--kanonis-radius-round);
        background: var(--kanonis-color-border-strong);
      }
      .metric::after {
        content: '';
        position: absolute;
        z-index: 0;
        top: -4.5rem;
        right: -4rem;
        width: 10rem;
        height: 10rem;
        border-radius: 50%;
        background: radial-gradient(
          circle,
          color-mix(in srgb, var(--metric-accent, var(--kanonis-color-border-strong)) 12%, transparent),
          transparent 68%
        );
        pointer-events: none;
      }
      :host([tone='accent']) .metric::before,
      :host([tone='info']) .metric::before {
        background: var(--kanonis-color-info);
      }
      :host([tone='success']) .metric::before {
        background: var(--kanonis-color-success);
      }
      :host([tone='warning']) .metric::before {
        background: var(--kanonis-color-warning);
      }
      :host([tone='danger']) .metric::before {
        background: var(--kanonis-color-danger);
      }
      :host([tone='accent']) .metric,
      :host([tone='info']) .metric {
        --metric-accent: var(--kanonis-color-info);
      }
      :host([tone='success']) .metric {
        --metric-accent: var(--kanonis-color-success);
      }
      :host([tone='warning']) .metric {
        --metric-accent: var(--kanonis-color-warning);
      }
      :host([tone='danger']) .metric {
        --metric-accent: var(--kanonis-color-danger);
      }
      .label,
      .value,
      .detail {
        position: relative;
        z-index: 1;
      }
      .label {
        display: block;
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-xs);
        font-weight: var(--kanonis-font-weight-semibold);
        letter-spacing: var(--kanonis-letter-spacing-wide);
        text-transform: uppercase;
      }
      .value {
        display: block;
        margin: 0.625rem 0 var(--kanonis-space-1);
        font-size: var(--kanonis-font-size-2xl);
        font-weight: var(--kanonis-font-weight-semibold);
        letter-spacing: var(--kanonis-letter-spacing-tight);
        line-height: var(--kanonis-line-height-tight);
        overflow-wrap: anywhere;
      }
      .detail {
        display: block;
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-xs);
      }
      :host([tone='success']) .value {
        color: var(--kanonis-color-success);
      }
      :host([tone='warning']) .value {
        color: var(--kanonis-color-warning);
      }
      :host([tone='danger']) .value {
        color: var(--kanonis-color-danger);
      }
      :host([tone='accent']) .value,
      :host([tone='info']) .value {
        color: var(--kanonis-color-info);
      }
    `,
    ]; }
    render() {
        return b `<article class="metric surface" part="metric">
      <span class="label" part="label">${this.label}</span
      ><strong class="value" part="value">${this.value || b `<slot></slot>`}</strong
      ><span class="detail" part="detail">${this.detail}<slot name="detail"></slot></span>
    </article>`;
    }
}
__decorate([
    n()
], KanonisMetric.prototype, "label", void 0);
__decorate([
    n()
], KanonisMetric.prototype, "value", void 0);
__decorate([
    n()
], KanonisMetric.prototype, "detail", void 0);
__decorate([
    n({ reflect: true })
], KanonisMetric.prototype, "tone", void 0);

class KanonisPanel extends KanonisElement {
    constructor() {
        super(...arguments);
        this.heading = '';
        this.eyebrow = '';
        this.description = '';
    }
    static { this.styles = [
        foundationStyles,
        surfaceStyles,
        i$3 `
      :host {
        display: block;
      }
      .panel {
        padding: var(--kanonis-space-5);
      }
      header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: var(--kanonis-space-4);
        padding-bottom: var(--kanonis-space-4);
        margin-bottom: var(--kanonis-space-4);
        border-bottom: 1px solid var(--kanonis-color-border-subtle);
      }
      h2 {
        margin: 0.375rem 0 0;
        font-size: var(--kanonis-font-size-xl);
        font-weight: var(--kanonis-font-weight-semibold);
        letter-spacing: var(--kanonis-letter-spacing-tight);
        line-height: var(--kanonis-line-height-tight);
      }
      .description {
        margin: var(--kanonis-space-1) 0 0;
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-sm);
      }
    `,
    ]; }
    render() {
        const hasHeader = this.heading ||
            this.eyebrow ||
            this.description ||
            this.querySelector('[slot=header]') ||
            this.querySelector('[slot=actions]');
        return b `<section class="panel surface" part="panel">
      ${hasHeader
            ? b `<header part="header">
              <div>
                <slot name="header"
                  >${this.eyebrow ? b `<p class="eyebrow">${this.eyebrow}</p>` : A}${this.heading ? b `<h2>${this.heading}</h2>` : A}${this.description ? b `<p class="description">${this.description}</p>` : A}</slot
                >
              </div>
              <slot name="actions"></slot>
            </header>`
            : A}
      <div part="body"><slot></slot></div>
    </section>`;
    }
}
__decorate([
    n()
], KanonisPanel.prototype, "heading", void 0);
__decorate([
    n()
], KanonisPanel.prototype, "eyebrow", void 0);
__decorate([
    n()
], KanonisPanel.prototype, "description", void 0);

class KanonisStatusBadge extends KanonisElement {
    constructor() {
        super(...arguments);
        this.tone = 'neutral';
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: inline-flex;
      }
      .status {
        display: inline-flex;
        align-items: center;
        gap: var(--kanonis-space-2);
        color: var(--kanonis-color-text-secondary);
        font-size: var(--kanonis-font-size-sm);
        font-weight: var(--kanonis-font-weight-medium);
        white-space: nowrap;
      }
      .dot {
        width: 0.4375rem;
        height: 0.4375rem;
        border-radius: 50%;
        background: var(--kanonis-color-text-muted);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--kanonis-color-text-muted) 12%, transparent);
      }
      :host([tone='success']) .dot {
        background: var(--kanonis-color-success);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--kanonis-color-success) 14%, transparent);
      }
      :host([tone='warning']) .dot {
        background: var(--kanonis-color-warning);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--kanonis-color-warning) 14%, transparent);
      }
      :host([tone='danger']) .dot {
        background: var(--kanonis-color-danger);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--kanonis-color-danger) 14%, transparent);
      }
      :host([tone='info']) .dot,
      :host([tone='accent']) .dot {
        background: var(--kanonis-color-info);
      }
    `,
    ]; }
    render() {
        return b `<span class="status" part="status"
      ><span class="dot" part="indicator" aria-hidden="true"></span><slot></slot
    ></span>`;
    }
}
__decorate([
    n({ reflect: true })
], KanonisStatusBadge.prototype, "tone", void 0);

defineComponent('kanonis-badge', KanonisBadge);

defineComponent('kanonis-status-badge', KanonisStatusBadge);

defineComponent('kanonis-avatar', KanonisAvatar);

defineComponent('kanonis-card', KanonisCard);

defineComponent('kanonis-code-block', KanonisCodeBlock);

defineComponent('kanonis-description-list', KanonisDescriptionList);

defineComponent('kanonis-panel', KanonisPanel);

defineComponent('kanonis-metric', KanonisMetric);

class KanonisActionBar extends KanonisElement {
    constructor() {
        super(...arguments);
        this.label = 'Actions';
        this.collapseAtCompact = false;
        this.hasOverflow = false;
        this.reflowQueued = false;
        this.autoOverflow = new Set();
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: flex;
        min-width: 0;
        align-items: center;
        gap: var(--kanonis-space-2);
      }
      .actions {
        display: flex;
        min-width: 0;
        align-items: center;
        gap: var(--kanonis-space-2);
        overflow: hidden;
      }
      details {
        position: relative;
        flex: 0 0 auto;
      }
      details:not([data-has-overflow]) {
        display: none;
      }
      summary {
        display: grid;
        min-width: var(--kanonis-control-height-md);
        min-height: var(--kanonis-control-height-md);
        place-items: center;
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-shape-control);
        background: var(--kanonis-color-bg-surface);
        cursor: pointer;
        list-style: none;
      }
      summary::-webkit-details-marker {
        display: none;
      }
      .overflow {
        position: absolute;
        z-index: var(--kanonis-z-dropdown);
        inset-block-start: calc(100% + var(--kanonis-space-1));
        inset-inline-end: 0;
        display: grid;
        min-width: 12rem;
        gap: var(--kanonis-space-1);
        padding: var(--kanonis-space-2);
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-shape-surface);
        background: var(--kanonis-color-bg-elevated);
        box-shadow: var(--kanonis-elevation-overlay);
      }
      ::slotted([slot='overflow']) {
        width: 100%;
      }
      @media ${mediaCompact} {
        :host([collapse-at-compact]) ::slotted([data-overflow]) {
          display: none;
        }
        :host([collapse-at-compact]) details {
          display: block;
        }
      }
    `,
    ]; }
    firstUpdated() {
        if (typeof ResizeObserver !== 'undefined') {
            this.observer = new ResizeObserver(() => this.reflow());
            this.observer.observe(this);
        }
        this.reflow();
    }
    disconnectedCallback() {
        this.observer?.disconnect();
        super.disconnectedCallback();
    }
    reflow() {
        if (this.reflowQueued)
            return;
        this.reflowQueued = true;
        globalThis.setTimeout(() => {
            this.reflowQueued = false;
            const compact = this.collapseAtCompact &&
                globalThis.matchMedia?.(`(max-width: ${responsiveBreakpoints.compact})`).matches;
            for (const child of this.autoOverflow) {
                child.slot = '';
                child.removeAttribute('data-auto-overflow');
            }
            this.autoOverflow.clear();
            for (const child of this.children) {
                if (child instanceof HTMLElement && child.hasAttribute('data-overflow')) {
                    const slot = compact ? 'overflow' : '';
                    if (child.slot !== slot)
                        child.slot = slot;
                }
            }
            const candidates = [...this.children]
                .filter((child) => child instanceof HTMLElement &&
                child.slot !== 'overflow' &&
                child.getAttribute('data-priority') !== 'primary')
                .reverse();
            while (this.actionContainer.scrollWidth > this.actionContainer.clientWidth &&
                candidates.length) {
                const child = candidates.shift();
                if (!child)
                    break;
                child.slot = 'overflow';
                child.setAttribute('data-auto-overflow', '');
                this.autoOverflow.add(child);
            }
            const hasOverflow = this.querySelector('[slot="overflow"]') !== null;
            if (this.hasOverflow !== hasOverflow)
                this.hasOverflow = hasOverflow;
        });
    }
    render() {
        return b `<div class="actions" role="toolbar" aria-label=${this.label}>
        <slot @slotchange=${this.reflow}></slot>
      </div>
      <details ?data-has-overflow=${this.hasOverflow}>
        <summary aria-label="More actions">•••</summary>
        <div class="overflow"><slot name="overflow" @slotchange=${this.reflow}></slot></div>
      </details>`;
    }
}
__decorate([
    n()
], KanonisActionBar.prototype, "label", void 0);
__decorate([
    n({ type: Boolean, reflect: true, attribute: 'collapse-at-compact' })
], KanonisActionBar.prototype, "collapseAtCompact", void 0);
__decorate([
    e('.actions')
], KanonisActionBar.prototype, "actionContainer", void 0);
__decorate([
    r()
], KanonisActionBar.prototype, "hasOverflow", void 0);

class KanonisBrandMark extends KanonisElement {
    constructor() {
        super(...arguments);
        this.name = 'Kanonis';
        this.symbolOnly = false;
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: inline-flex;
        align-items: center;
        gap: var(--kanonis-space-2);
        color: var(--kanonis-color-text-primary);
        font-weight: var(--kanonis-font-weight-semibold);
      }
      svg {
        width: var(--kanonis-brand-mark-size, 2rem);
        height: var(--kanonis-brand-mark-size, 2rem);
        color: var(--kanonis-color-accent-primary);
      }
    `,
    ]; }
    render() {
        return b `<svg
        viewBox="0 0 32 32"
        role=${this.symbolOnly ? 'img' : 'presentation'}
        aria-label=${this.symbolOnly ? this.name : A}
        aria-hidden=${this.symbolOnly ? A : 'true'}
      >
        <path fill="currentColor" d="M5 4h8v10l8-10h9L19 16l11 12h-10l-7-9v9H5z" />
      </svg>
      ${this.symbolOnly ? A : b `<span>${this.name}</span>`}`;
    }
}
__decorate([
    n()
], KanonisBrandMark.prototype, "name", void 0);
__decorate([
    n({ type: Boolean })
], KanonisBrandMark.prototype, "symbolOnly", void 0);

class KanonisChip extends KanonisElement {
    constructor() {
        super(...arguments);
        this.value = '';
        this.label = '';
        this.selected = false;
        this.dismissible = false;
        this.disabled = false;
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: inline-flex;
      }
      .chip {
        display: inline-flex;
        min-height: var(--kanonis-control-height-sm);
        align-items: center;
        gap: var(--kanonis-space-1);
        padding-inline: var(--kanonis-space-3);
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-radius-round);
        background: var(--kanonis-color-bg-surface-subtle);
        color: var(--kanonis-color-text-secondary);
      }
      button {
        border: 0;
        background: transparent;
        color: inherit;
        font: inherit;
        cursor: pointer;
      }
      .select {
        padding: 0;
      }
      .dismiss {
        min-width: var(--kanonis-target-min-touch);
        min-height: var(--kanonis-target-min-touch);
        padding: 0;
        border-radius: var(--kanonis-radius-round);
      }
      :host([selected]) .chip {
        border-color: var(--kanonis-color-accent-primary);
        background: var(--kanonis-color-accent-soft);
        color: var(--kanonis-color-text-primary);
      }
      :host([disabled]) {
        opacity: var(--kanonis-opacity-disabled);
      }
    `,
    ]; }
    select() {
        if (this.disabled)
            return;
        this.selected = !this.selected;
        this.emit('kanonis-change', {
            value: this.value,
            selected: this.selected,
        });
    }
    dismiss(event) {
        event.stopPropagation();
        if (!this.disabled)
            this.emit('kanonis-dismiss', { value: this.value, reason: 'button' });
    }
    render() {
        return b `<span class="chip">
      <button
        class="select"
        type="button"
        aria-pressed=${String(this.selected)}
        ?disabled=${this.disabled}
        @click=${this.select}
      >
        <slot>${this.label}</slot>
      </button>
      ${this.dismissible
            ? b `<button
              class="dismiss"
              type="button"
              aria-label=${`Remove ${this.label || this.value}`}
              ?disabled=${this.disabled}
              @click=${this.dismiss}
            >
              ×
            </button>`
            : A}
    </span>`;
    }
}
__decorate([
    n()
], KanonisChip.prototype, "value", void 0);
__decorate([
    n()
], KanonisChip.prototype, "label", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisChip.prototype, "selected", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisChip.prototype, "dismissible", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisChip.prototype, "disabled", void 0);

class KanonisIllustration extends KanonisElement {
    constructor() {
        super(...arguments);
        this.variant = 'empty';
        this.label = '';
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: inline-grid;
        width: var(--kanonis-illustration-size, 10rem);
        max-width: 100%;
        color: var(--kanonis-color-accent-primary);
      }
      svg {
        display: block;
        width: 100%;
        height: auto;
      }
      .soft {
        fill: var(--kanonis-color-accent-soft);
      }
      .line {
        fill: none;
        stroke: currentColor;
        stroke-linecap: round;
        stroke-linejoin: round;
        stroke-width: 5;
      }
    `,
    ]; }
    render() {
        const symbol = {
            empty: b `<path class="line" d="M42 48h76v62H42zM58 34h44l10 14H48zM62 75h36" />`,
            search: b `<circle class="line" cx="72" cy="68" r="30" /><path
          class="line"
          d="m94 90 25 25"
        />`,
            success: b `<circle class="line" cx="80" cy="80" r="48" /><path
          class="line"
          d="m55 80 17 17 35-39"
        />`,
            error: b `<circle class="line" cx="80" cy="80" r="48" /><path
          class="line"
          d="m61 61 38 38m0-38L61 99"
        />`,
        }[this.variant];
        return b `<svg
      viewBox="0 0 160 160"
      role=${this.label ? 'img' : 'presentation'}
      aria-label=${this.label || A}
      aria-hidden=${this.label ? A : 'true'}
    >
      <circle class="soft" cx="80" cy="80" r="70"></circle>
      ${symbol}
    </svg>`;
    }
}
__decorate([
    n()
], KanonisIllustration.prototype, "variant", void 0);
__decorate([
    n()
], KanonisIllustration.prototype, "label", void 0);

class KanonisInputGroup extends KanonisElement {
    constructor() {
        super(...arguments);
        this.label = 'Input group';
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: flex;
        min-width: 0;
        align-items: stretch;
      }
      .group {
        display: flex;
        width: 100%;
        min-width: 0;
        align-items: stretch;
        overflow: hidden;
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-shape-control);
        background: var(--kanonis-color-bg-surface-subtle);
        box-shadow: var(--kanonis-shadow-control);
      }
      .affix {
        display: flex;
        align-items: center;
        padding-inline: var(--kanonis-space-3);
        color: var(--kanonis-color-text-muted);
      }
      .prefix {
        border-inline-end: 1px solid var(--kanonis-color-border-subtle);
      }
      .suffix {
        border-inline-start: 1px solid var(--kanonis-color-border-subtle);
      }
      .control {
        min-width: 0;
        flex: 1 1 auto;
      }
      ::slotted(*) {
        height: 100%;
      }
    `,
    ]; }
    render() {
        return b `<div class="group" role="group" aria-label=${this.label}>
      <span class="affix prefix"><slot name="prefix"></slot></span>
      <span class="control"><slot></slot></span>
      <span class="affix suffix"><slot name="suffix"></slot></span>
    </div>`;
    }
}
__decorate([
    n()
], KanonisInputGroup.prototype, "label", void 0);

class KanonisLiveRegion extends KanonisElement {
    constructor() {
        super(...arguments);
        this.message = '';
        this.politeness = 'polite';
    }
    static { this.styles = [foundationStyles, a11yStyles]; }
    render() {
        return b `<span
      class="visually-hidden"
      role=${this.politeness === 'assertive' ? 'alert' : 'status'}
      aria-live=${this.politeness}
      aria-atomic="true"
      >${this.message}<slot></slot
    ></span>`;
    }
}
__decorate([
    n()
], KanonisLiveRegion.prototype, "message", void 0);
__decorate([
    n()
], KanonisLiveRegion.prototype, "politeness", void 0);

class KanonisReorderItem extends KanonisElement {
    constructor() {
        super(...arguments);
        this.value = '';
        this.label = '';
        this.dragging = false;
    }
    static { this.styles = [
        foundationStyles,
        surfaceStyles,
        i$3 `
      :host {
        display: block;
      }
      .item {
        display: flex;
        align-items: center;
        gap: var(--kanonis-space-2);
        padding: var(--kanonis-space-2) var(--kanonis-space-3);
      }
      .content {
        min-width: 0;
        flex: 1 1 auto;
      }
      .handle {
        color: var(--kanonis-color-text-muted);
        cursor: grab;
      }
      .moves {
        display: inline-flex;
        gap: var(--kanonis-space-1);
      }
      button {
        min-width: var(--kanonis-target-min-touch);
        min-height: var(--kanonis-target-min-touch);
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-shape-control);
        background: var(--kanonis-color-bg-surface);
        color: var(--kanonis-color-text-primary);
        cursor: pointer;
      }
      :host([dragging]) {
        opacity: 0.4;
      }
    `,
    ]; }
    connectedCallback() {
        super.connectedCallback();
        if (!this.hasAttribute('role'))
            this.setAttribute('role', 'listitem');
    }
    move(direction) {
        this.emit('kanonis-reorder-request', {
            value: this.value,
            direction,
        });
    }
    render() {
        return b `<article class="item surface">
      <span class="handle" aria-hidden="true">⠿</span>
      <div class="content"><slot>${this.label}</slot></div>
      <div class="moves" aria-label=${`Move ${this.label || this.value}`}>
        <button
          type="button"
          aria-label=${`Move ${this.label || this.value} earlier`}
          @click=${() => this.move(-1)}
        >
          ↑
        </button>
        <button
          type="button"
          aria-label=${`Move ${this.label || this.value} later`}
          @click=${() => this.move(1)}
        >
          ↓
        </button>
      </div>
    </article>`;
    }
}
__decorate([
    n({ reflect: true })
], KanonisReorderItem.prototype, "value", void 0);
__decorate([
    n()
], KanonisReorderItem.prototype, "label", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisReorderItem.prototype, "dragging", void 0);

const focusableSelector = [
    'a[href]',
    'button:not(:disabled)',
    'input:not(:disabled)',
    'select:not(:disabled)',
    'textarea:not(:disabled)',
    '[tabindex]:not([tabindex="-1"])',
    'kanonis-button:not([disabled])',
    'kanonis-icon-button:not([disabled])',
    'kanonis-input:not([disabled])',
    'kanonis-select:not([disabled])',
].join(',');
function getFocusableElements(root) {
    return [...root.querySelectorAll(focusableSelector)].filter((element) => !element.hidden &&
        element.getAttribute('aria-hidden') !== 'true' &&
        element.getAttribute('aria-disabled') !== 'true');
}
function captureFocus(document) {
    const active = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    return () => active?.focus({ preventScroll: true });
}
function announce(message, options = {}) {
    const document = options.document ?? globalThis.document;
    if (!document?.body)
        return;
    const id = options.assertive ? 'kanonis-assertive-announcer' : 'kanonis-polite-announcer';
    let region = document.getElementById(id);
    if (!region) {
        region = document.createElement('div');
        region.id = id;
        region.setAttribute('role', options.assertive ? 'alert' : 'status');
        region.setAttribute('aria-live', options.assertive ? 'assertive' : 'polite');
        region.setAttribute('aria-atomic', 'true');
        Object.assign(region.style, {
            position: 'fixed',
            width: '1px',
            height: '1px',
            overflow: 'hidden',
            clipPath: 'inset(50%)',
            whiteSpace: 'nowrap',
        });
        document.body.append(region);
    }
    region.textContent = '';
    globalThis.setTimeout(() => {
        if (region)
            region.textContent = message;
    }, 20);
    globalThis.setTimeout(() => {
        if (region?.textContent === message)
            region.textContent = '';
    }, options.clearAfter ?? 5000);
}

class KanonisReorderList extends KanonisElement {
    constructor() {
        super(...arguments);
        this.label = 'Reorder items';
        this.request = (event) => {
            event.stopPropagation();
            const from = this.items.findIndex((item) => item.value === event.detail.value);
            this.move(from, from + event.detail.direction);
        };
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: grid;
        gap: var(--kanonis-space-2);
      }
      .list {
        display: grid;
        gap: var(--kanonis-space-2);
      }
    `,
    ]; }
    firstUpdated() {
        this.addEventListener('kanonis-reorder-request', this.request);
        this.configure();
    }
    disconnectedCallback() {
        this.removeEventListener('kanonis-reorder-request', this.request);
        super.disconnectedCallback();
    }
    configure() {
        for (const item of this.items) {
            item.draggable = true;
            item.ondragstart = (event) => {
                this.dragged = item;
                item.dragging = true;
                event.dataTransfer?.setData('text/plain', item.value);
            };
            item.ondragend = () => {
                item.dragging = false;
                this.dragged = undefined;
            };
            item.ondragover = (event) => event.preventDefault();
            item.ondrop = (event) => {
                event.preventDefault();
                if (!this.dragged || this.dragged === item)
                    return;
                this.move(this.items.indexOf(this.dragged), this.items.indexOf(item));
            };
        }
    }
    move(fromIndex, toIndex) {
        if (fromIndex < 0 || toIndex < 0 || toIndex >= this.items.length || fromIndex === toIndex)
            return;
        const item = this.items[fromIndex];
        const target = this.items[toIndex];
        if (!item || !target)
            return;
        if (toIndex > fromIndex)
            target.after(item);
        else
            target.before(item);
        const values = this.items.map((entry) => entry.value);
        const detail = { value: item.value, fromIndex, toIndex, values };
        announce(`${item.label || item.value} moved to position ${toIndex + 1} of ${this.items.length}`, {
            document: this.ownerDocument,
        });
        item.shadowRoot?.querySelector('button')?.focus();
        this.emit('kanonis-reorder', detail);
        this.requestUpdate();
    }
    render() {
        return b `<div class="list" role="list" aria-label=${this.label}>
      <slot @slotchange=${this.configure}></slot>
    </div>`;
    }
}
__decorate([
    n()
], KanonisReorderList.prototype, "label", void 0);
__decorate([
    o({ selector: 'kanonis-reorder-item' })
], KanonisReorderList.prototype, "items", void 0);

class KanonisSegment extends KanonisElement {
    constructor() {
        super(...arguments);
        this.value = '';
        this.selected = false;
        this.disabled = false;
        this.label = '';
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: inline-flex;
      }
      button {
        min-height: var(--kanonis-control-height-md);
        padding: 0 var(--kanonis-space-4);
        border: 0;
        border-radius: var(--kanonis-shape-control);
        background: transparent;
        color: var(--kanonis-color-text-secondary);
        font: inherit;
        font-weight: var(--kanonis-font-weight-medium);
        cursor: pointer;
        transition:
          background var(--kanonis-motion-control),
          color var(--kanonis-motion-control),
          box-shadow var(--kanonis-motion-control);
      }
      button[aria-checked='true'] {
        background: var(--kanonis-color-bg-surface);
        color: var(--kanonis-color-text-primary);
        box-shadow: var(--kanonis-shadow-control);
      }
      button:hover:not(:disabled) {
        background: var(--kanonis-color-bg-hover);
      }
      button:disabled {
        cursor: not-allowed;
        opacity: var(--kanonis-opacity-disabled);
      }
    `,
    ]; }
    requestSelection() {
        if (!this.disabled)
            this.emit('kanonis-segment-request', {
                value: this.value || this.textContent?.trim() || '',
            });
    }
    render() {
        return b `<button
      type="button"
      role="radio"
      aria-checked=${String(this.selected)}
      tabindex=${this.selected ? 0 : -1}
      ?disabled=${this.disabled}
      @click=${this.requestSelection}
    >
      <slot>${this.label}</slot>
    </button>`;
    }
}
__decorate([
    n()
], KanonisSegment.prototype, "value", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisSegment.prototype, "selected", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisSegment.prototype, "disabled", void 0);
__decorate([
    n()
], KanonisSegment.prototype, "label", void 0);

class KanonisSegmentedControl extends KanonisElement {
    constructor() {
        super(...arguments);
        this.value = '';
        this.label = 'Options';
        this.selectRequested = (event) => {
            event.stopPropagation();
            this.select(event.detail.value);
        };
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: inline-flex;
        min-width: 0;
      }
      .group {
        display: inline-flex;
        max-width: 100%;
        gap: var(--kanonis-space-1);
        padding: var(--kanonis-space-1);
        overflow-x: auto;
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-shape-surface);
        background: var(--kanonis-color-bg-surface-subtle);
      }
    `,
    ]; }
    firstUpdated() {
        this.addEventListener('kanonis-segment-request', this.selectRequested);
        this.sync();
    }
    disconnectedCallback() {
        this.removeEventListener('kanonis-segment-request', this.selectRequested);
        super.disconnectedCallback();
    }
    sync() {
        const enabled = this.segments.filter((segment) => !segment.disabled);
        if (!this.value && enabled[0])
            this.value = enabled[0].value;
        for (const segment of this.segments)
            segment.selected = segment.value === this.value;
    }
    select(value, focus = false) {
        const segment = this.segments.find((item) => item.value === value && !item.disabled);
        if (!segment || value === this.value)
            return;
        this.value = value;
        this.sync();
        if (focus)
            segment.shadowRoot?.querySelector('button')?.focus();
        this.emit('kanonis-change', { value });
    }
    keydown(event) {
        const enabled = this.segments.filter((segment) => !segment.disabled);
        if (!enabled.length)
            return;
        const current = Math.max(0, enabled.findIndex((segment) => segment.value === this.value));
        let next;
        if (event.key === 'Home')
            next = 0;
        else if (event.key === 'End')
            next = enabled.length - 1;
        else if (event.key === 'ArrowRight' || event.key === 'ArrowDown')
            next = (current + 1) % enabled.length;
        else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp')
            next = (current - 1 + enabled.length) % enabled.length;
        else
            return;
        event.preventDefault();
        this.select(enabled[next]?.value ?? '', true);
    }
    render() {
        return b `<div
      class="group"
      role="radiogroup"
      aria-label=${this.label}
      @keydown=${this.keydown}
    >
      <slot @slotchange=${this.sync}></slot>
    </div>`;
    }
}
__decorate([
    n()
], KanonisSegmentedControl.prototype, "value", void 0);
__decorate([
    n()
], KanonisSegmentedControl.prototype, "label", void 0);
__decorate([
    o({ selector: 'kanonis-segment' })
], KanonisSegmentedControl.prototype, "segments", void 0);

class KanonisSplitButton extends KanonisElement {
    constructor() {
        super(...arguments);
        this.label = 'Run';
        this.menuLabel = 'Related actions';
        this.open = false;
        this.disabled = false;
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        position: relative;
        display: inline-flex;
      }
      .group {
        display: inline-flex;
      }
      button {
        min-height: var(--kanonis-control-height-md);
        border: 1px solid var(--kanonis-color-accent-primary);
        background: var(--kanonis-gradient-accent);
        color: var(--kanonis-color-text-inverse);
        font: inherit;
        font-weight: var(--kanonis-font-weight-semibold);
        cursor: pointer;
      }
      .primary {
        padding-inline: var(--kanonis-space-4);
        border-radius: var(--kanonis-shape-control) 0 0 var(--kanonis-shape-control);
      }
      .toggle {
        min-width: var(--kanonis-control-height-md);
        border-inline-start-color: var(--kanonis-color-highlight);
        border-radius: 0 var(--kanonis-shape-control) var(--kanonis-shape-control) 0;
      }
      :host-context([dir='rtl']) .primary {
        border-radius: 0 var(--kanonis-shape-control) var(--kanonis-shape-control) 0;
      }
      :host-context([dir='rtl']) .toggle {
        border-radius: var(--kanonis-shape-control) 0 0 var(--kanonis-shape-control);
      }
      button:disabled {
        cursor: not-allowed;
        opacity: var(--kanonis-opacity-disabled);
      }
      .menu {
        position: absolute;
        z-index: var(--kanonis-z-dropdown);
        inset-block-start: calc(100% + var(--kanonis-space-1));
        inset-inline-end: 0;
        min-width: 12rem;
        padding: var(--kanonis-space-2);
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-shape-surface);
        background: var(--kanonis-color-bg-elevated);
        box-shadow: var(--kanonis-elevation-overlay);
        color: var(--kanonis-color-text-primary);
      }
    `,
    ]; }
    primary() {
        if (!this.disabled)
            this.emit('kanonis-activate', undefined);
    }
    toggle() {
        if (this.disabled)
            return;
        this.open = !this.open;
        this.emit('kanonis-menu-toggle', { open: this.open });
    }
    keydown(event) {
        if (event.key === 'Escape' && this.open) {
            event.preventDefault();
            this.open = false;
            this.shadowRoot?.querySelector('.toggle')?.focus();
        }
    }
    render() {
        return b `<div class="group" role="group" aria-label=${this.label} @keydown=${this.keydown}>
        <button class="primary" type="button" ?disabled=${this.disabled} @click=${this.primary}>
          <slot>${this.label}</slot>
        </button>
        <button
          class="toggle"
          type="button"
          aria-label=${this.menuLabel}
          aria-haspopup="menu"
          aria-expanded=${String(this.open)}
          ?disabled=${this.disabled}
          @click=${this.toggle}
        >
          ▾
        </button>
      </div>
      ${this.open
            ? b `<div
              class="menu"
              role="menu"
              aria-label=${this.menuLabel}
              @click=${() => (this.open = false)}
            >
              <slot name="menu"></slot>
            </div>`
            : A}`;
    }
}
__decorate([
    n()
], KanonisSplitButton.prototype, "label", void 0);
__decorate([
    n({ attribute: 'menu-label' })
], KanonisSplitButton.prototype, "menuLabel", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisSplitButton.prototype, "open", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisSplitButton.prototype, "disabled", void 0);

defineComponent('kanonis-live-region', KanonisLiveRegion);

defineComponent('kanonis-segmented-control', KanonisSegmentedControl);

defineComponent('kanonis-segment', KanonisSegment);

defineComponent('kanonis-action-bar', KanonisActionBar);

defineComponent('kanonis-split-button', KanonisSplitButton);

defineComponent('kanonis-input-group', KanonisInputGroup);

defineComponent('kanonis-chip', KanonisChip);

defineComponent('kanonis-illustration', KanonisIllustration);

defineComponent('kanonis-brand-mark', KanonisBrandMark);

defineComponent('kanonis-reorder-list', KanonisReorderList);

defineComponent('kanonis-reorder-item', KanonisReorderItem);

const p1Surface = i$3 `
  :host {
    display: block;
    min-width: 0;
  }
  button,
  input,
  select {
    font: inherit;
  }
  button {
    min-height: var(--kanonis-control-height-sm);
    padding: 0 var(--kanonis-space-3);
    border: 1px solid var(--kanonis-color-border-default);
    border-radius: var(--kanonis-radius-md);
    background: var(--kanonis-color-bg-surface-subtle);
    color: var(--kanonis-color-text-primary);
    cursor: pointer;
  }
  button:hover {
    border-color: var(--kanonis-color-border-strong);
    background: var(--kanonis-color-bg-hover);
  }
  button:focus-visible,
  input:focus-visible,
  select:focus-visible {
    outline: 2px solid var(--kanonis-color-focus);
    outline-offset: 2px;
  }
  .surface {
    border: 1px solid var(--kanonis-color-border-default);
    border-radius: var(--kanonis-radius-lg);
    background: var(--kanonis-gradient-surface, var(--kanonis-color-bg-surface));
    box-shadow: var(--kanonis-shadow-panel);
  }
  .muted {
    color: var(--kanonis-color-text-muted);
    font-size: var(--kanonis-font-size-sm);
  }
`;

class KanonisBanner extends KanonisElement {
    constructor() {
        super(...arguments);
        this.heading = '';
        this.dismissible = false;
    }
    static { this.styles = [
        foundationStyles,
        p1Surface,
        i$3 `
      .banner {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: var(--kanonis-space-4);
        padding: var(--kanonis-space-3) var(--kanonis-space-4);
      }
      .copy {
        min-width: 0;
      }
      .close {
        flex: 0 0 auto;
        border: 0;
        background: transparent;
        font-size: 1.2rem;
      }
    `,
    ]; }
    close() {
        this.emit('kanonis-dismiss', undefined);
    }
    render() {
        return b `<aside class="banner surface" role="status">
      <div class="copy">
        ${this.heading ? b `<strong>${this.heading}</strong>` : A}
        <div><slot></slot></div>
      </div>
      ${this.dismissible ? b `<button class="close" type="button" aria-label="Dismiss" @click=${this.close}>×</button>` : A}
    </aside>`;
    }
}
__decorate([
    n()
], KanonisBanner.prototype, "heading", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisBanner.prototype, "dismissible", void 0);

const overlayStyles = i$3 `
  :host {
    position: fixed;
    z-index: var(--kanonis-z-overlay);
    inset: 0;
    display: grid;
    place-items: start center;
    padding: min(16vh, 8rem) var(--kanonis-space-4);
    pointer-events: none;
  }
  :host([open]) {
    pointer-events: auto;
  }
  .backdrop {
    position: absolute;
    inset: 0;
    background: var(--kanonis-color-overlay);
    opacity: 0;
    transition: opacity var(--kanonis-duration-normal) var(--kanonis-ease-standard);
  }
  :host([open]) .backdrop {
    opacity: 1;
  }
  .panel {
    position: relative;
    width: min(100%, 42rem);
    max-height: min(70dvh, 40rem);
    overflow: hidden;
    border: 1px solid var(--kanonis-color-border-default);
    border-radius: var(--kanonis-radius-xl);
    background: var(--kanonis-color-bg-elevated);
    box-shadow: var(--kanonis-shadow-lg);
    transform: translateY(-0.5rem) scale(0.98);
    opacity: 0;
    transition:
      transform var(--kanonis-duration-normal) var(--kanonis-ease-emphasized),
      opacity var(--kanonis-duration-fast) var(--kanonis-ease-standard);
  }
  :host([open]) .panel {
    transform: none;
    opacity: 1;
  }
  @media (prefers-reduced-motion: reduce) {
    .backdrop,
    .panel {
      transition: none;
    }
  }
`;
class KanonisCommandPalette extends KanonisElement {
    constructor() {
        super(...arguments);
        this.open = false;
        this.commands = [];
        this.placeholder = 'Search commands';
        this.closeLabel = 'Close command palette';
        this.query = '';
        this.activeIndex = 0;
    }
    static { this.styles = [
        foundationStyles,
        p1Surface,
        overlayStyles,
        i$3 `
      .search {
        display: flex;
        align-items: center;
        gap: var(--kanonis-space-3);
        padding: var(--kanonis-space-4);
        border-bottom: 1px solid var(--kanonis-color-border-subtle);
      }
      input {
        width: 100%;
        height: var(--kanonis-control-height-lg);
        padding: 0 var(--kanonis-space-3);
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-radius-md);
        background: var(--kanonis-color-bg-surface-subtle);
        color: var(--kanonis-color-text-primary);
      }
      ul {
        max-height: 28rem;
        overflow: auto;
        margin: 0;
        padding: var(--kanonis-space-2);
        list-style: none;
      }
      li {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--kanonis-space-3);
        padding: var(--kanonis-space-3);
        border-radius: var(--kanonis-radius-md);
        cursor: pointer;
      }
      li[data-active],
      li:hover {
        background: var(--kanonis-color-bg-selected);
      }
      .copy {
        min-width: 0;
      }
      .description {
        display: block;
        margin-top: 0.125rem;
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-sm);
      }
      kbd {
        flex: 0 0 auto;
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-xs);
      }
    `,
    ]; }
    filteredCommands() {
        const query = this.query.trim().toLocaleLowerCase();
        return this.commands.filter((command) => !query ||
            `${command.label} ${command.description ?? ''}`.toLocaleLowerCase().includes(query));
    }
    keydown(event) {
        const matches = this.filteredCommands();
        if (event.key === 'Escape') {
            event.preventDefault();
            this.open = false;
        }
        else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            if (matches.length)
                this.activeIndex =
                    (this.activeIndex + (event.key === 'ArrowDown' ? 1 : -1) + matches.length) %
                        matches.length;
        }
        else if (event.key === 'Enter' && matches[this.activeIndex]) {
            this.select(matches[this.activeIndex]);
        }
    }
    select(command) {
        this.emit('kanonis-command-select', { id: command.id });
        this.open = false;
    }
    render() {
        const matches = this.filteredCommands();
        return b `<button
        class="backdrop"
        aria-label=${this.closeLabel}
        @click=${() => (this.open = false)}
      ></button>
      <section class="panel" role="dialog" aria-label="Command palette" aria-modal="true">
        <div class="search">
          <input
            type="search"
            placeholder=${this.placeholder}
            .value=${this.query}
            @input=${(event) => {
            this.query = event.target.value;
            this.activeIndex = 0;
        }}
            @keydown=${this.keydown}
          />
        </div>
        <ul>
          ${matches.length
            ? matches.map((command, index) => b `<li
                      data-active=${index === this.activeIndex ? '' : A}
                      @click=${() => this.select(command)}
                    >
                      <span class="copy"
                        ><strong>${command.label}</strong
                        >${command.description ? b `<span class="description">${command.description}</span>` : A}</span
                      >${command.shortcut ? b `<kbd>${command.shortcut}</kbd>` : A}
                    </li>`)
            : b `<li class="muted">No matching commands</li>`}
        </ul>
      </section>`;
    }
}
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisCommandPalette.prototype, "open", void 0);
__decorate([
    n({ attribute: false })
], KanonisCommandPalette.prototype, "commands", void 0);
__decorate([
    n()
], KanonisCommandPalette.prototype, "placeholder", void 0);
__decorate([
    n()
], KanonisCommandPalette.prototype, "closeLabel", void 0);
__decorate([
    r()
], KanonisCommandPalette.prototype, "query", void 0);
__decorate([
    r()
], KanonisCommandPalette.prototype, "activeIndex", void 0);

class KanonisContextMenu extends KanonisElement {
    constructor() {
        super(...arguments);
        this.label = 'More actions';
        this.open = false;
    }
    static { this.styles = [
        foundationStyles,
        p1Surface,
        i$3 `
      .menu {
        position: relative;
        display: inline-block;
      }
      .panel {
        position: absolute;
        z-index: var(--kanonis-z-popover);
        top: calc(100% + 0.25rem);
        left: 0;
        min-width: 12rem;
        padding: var(--kanonis-space-1);
      }
      .panel ::slotted(*) {
        display: block;
        width: 100%;
        text-align: left;
      }
    `,
    ]; }
    render() {
        return b `<div class="menu">
      <button
        aria-haspopup="menu"
        aria-expanded=${this.open}
        @click=${() => (this.open = !this.open)}
      >
        ${this.label}</button
      >${this.open ? b `<div class="panel surface" role="menu"><slot></slot></div>` : A}
    </div>`;
    }
}
__decorate([
    n()
], KanonisContextMenu.prototype, "label", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisContextMenu.prototype, "open", void 0);

class KanonisDetailList extends KanonisElement {
    constructor() {
        super(...arguments);
        this.items = [];
    }
    static { this.styles = [
        foundationStyles,
        p1Surface,
        i$3 `
      dl {
        display: grid;
        grid-template-columns: minmax(8rem, 0.65fr) minmax(0, 1.35fr);
        margin: 0;
      }
      dt,
      dd {
        margin: 0;
        padding: var(--kanonis-space-3) var(--kanonis-space-4);
        border-bottom: 1px solid var(--kanonis-color-border-subtle);
      }
      dt {
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-sm);
      }
      dd {
        color: var(--kanonis-color-text-primary);
      }
      @media ${mediaCompact} {
        dl {
          grid-template-columns: 1fr;
        }
        dd {
          padding-top: 0;
        }
      }
    `,
    ]; }
    render() {
        return b `<dl class="surface">
      ${this.items.map((item) => b `<dt>${item.label}</dt>
            <dd>${item.value}</dd>`)}
    </dl>`;
    }
}
__decorate([
    n({ attribute: false })
], KanonisDetailList.prototype, "items", void 0);

class KanonisGlobalSearch extends KanonisElement {
    constructor() {
        super(...arguments);
        this.query = '';
        this.placeholder = 'Search everything';
        this.label = 'Global search';
    }
    static { this.styles = [
        foundationStyles,
        p1Surface,
        i$3 `
      .search {
        display: flex;
        align-items: center;
        gap: var(--kanonis-space-2);
      }
      input {
        width: 100%;
        min-width: 12rem;
        height: var(--kanonis-control-height-md);
        padding: 0 var(--kanonis-space-3);
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-radius-md);
        background: var(--kanonis-color-bg-surface-subtle);
        color: var(--kanonis-color-text-primary);
      }
      button {
        flex: 0 0 auto;
      }
    `,
    ]; }
    submit() {
        this.emit('kanonis-search-submit', { query: this.query });
    }
    render() {
        return b `<form
      class="search"
      aria-label=${this.label}
      @submit=${(event) => {
            event.preventDefault();
            this.submit();
        }}
    >
      <input
        type="search"
        .value=${this.query}
        placeholder=${this.placeholder}
        @input=${(event) => (this.query = event.target.value)}
      /><button type="submit">Search</button>
    </form>`;
    }
}
__decorate([
    n()
], KanonisGlobalSearch.prototype, "query", void 0);
__decorate([
    n()
], KanonisGlobalSearch.prototype, "placeholder", void 0);
__decorate([
    n()
], KanonisGlobalSearch.prototype, "label", void 0);

class KanonisNavigationGroup extends KanonisElement {
    constructor() {
        super(...arguments);
        this.label = 'Navigation';
        this.open = true;
    }
    static { this.styles = [
        foundationStyles,
        p1Surface,
        i$3 `
      details {
        overflow: clip;
      }
      summary {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--kanonis-space-2);
        padding: var(--kanonis-space-2) var(--kanonis-space-3);
        color: var(--kanonis-color-text-secondary);
        font-size: var(--kanonis-font-size-sm);
        font-weight: var(--kanonis-font-weight-semibold);
        cursor: pointer;
        list-style: none;
      }
      summary::-webkit-details-marker {
        display: none;
      }
      .content {
        display: grid;
        gap: 0.125rem;
        padding: 0 var(--kanonis-space-1) var(--kanonis-space-2);
      }
    `,
    ]; }
    render() {
        return b `<details
      .open=${this.open}
      @toggle=${(event) => (this.open = event.target.open)}
    >
      <summary>${this.label}<span aria-hidden="true">⌄</span></summary>
      <div class="content"><slot></slot></div>
    </details>`;
    }
}
__decorate([
    n()
], KanonisNavigationGroup.prototype, "label", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisNavigationGroup.prototype, "open", void 0);

class KanonisNotificationCenter extends KanonisElement {
    constructor() {
        super(...arguments);
        this.notifications = [];
        this.open = false;
        this.label = 'Notifications';
    }
    static { this.styles = [
        foundationStyles,
        p1Surface,
        i$3 `
      .center {
        position: relative;
        display: inline-block;
      }
      .badge {
        position: absolute;
        top: -0.35rem;
        right: -0.35rem;
        min-width: 1.15rem;
        padding: 0.1rem 0.3rem;
        border-radius: var(--kanonis-radius-round);
        background: var(--kanonis-color-danger);
        color: var(--kanonis-color-text-inverse);
        font-size: var(--kanonis-font-size-xs);
        text-align: center;
      }
      .panel {
        position: absolute;
        z-index: var(--kanonis-z-popover);
        top: calc(100% + 0.5rem);
        right: 0;
        width: min(24rem, calc(100vw - 2rem));
        max-height: 28rem;
        overflow: auto;
        padding: var(--kanonis-space-2);
      }
      .notification {
        padding: var(--kanonis-space-3);
        border-radius: var(--kanonis-radius-md);
      }
      .notification:not([data-read]) {
        background: var(--kanonis-color-bg-selected);
      }
    `,
    ]; }
    markRead(id) {
        this.emit('kanonis-notification-read', { id });
    }
    render() {
        const unread = this.notifications.filter((notification) => !notification.read).length;
        return b `<div class="center">
      <button
        aria-expanded=${this.open}
        aria-label=${this.label}
        @click=${() => (this.open = !this.open)}
      >
        🔔${unread ? b `<span class="badge">${unread}</span>` : A}</button
      >${this.open ? b `<section class="panel surface" aria-label=${this.label}>${this.notifications.length ? this.notifications.map((notification) => b `<article class="notification" ?data-read=${notification.read} @click=${() => this.markRead(notification.id)}><strong>${notification.title}</strong>${notification.time ? b `<span class="muted"> · ${notification.time}</span>` : A}${notification.body ? b `<p>${notification.body}</p>` : A}</article>`) : b `<p class="muted">No notifications</p>`}</section>` : A}
    </div>`;
    }
}
__decorate([
    n({ attribute: false })
], KanonisNotificationCenter.prototype, "notifications", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisNotificationCenter.prototype, "open", void 0);
__decorate([
    n()
], KanonisNotificationCenter.prototype, "label", void 0);

class KanonisQuickActions extends KanonisElement {
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--kanonis-space-2);
        min-width: 0;
      }
    `,
    ]; }
    render() {
        return b `<slot></slot>`;
    }
}

class KanonisRecordHeader extends KanonisElement {
    constructor() {
        super(...arguments);
        this.heading = '';
        this.description = '';
        this.status = '';
    }
    static { this.styles = [
        foundationStyles,
        p1Surface,
        i$3 `
      .header {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        gap: var(--kanonis-space-4);
        align-items: start;
        padding: var(--kanonis-space-5) var(--kanonis-space-6);
      }
      h1 {
        margin: 0;
        font-size: var(--kanonis-font-size-2xl);
        line-height: var(--kanonis-line-height-tight);
      }
      .meta {
        display: flex;
        flex-wrap: wrap;
        gap: var(--kanonis-space-2);
        margin-top: var(--kanonis-space-2);
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-sm);
      }
      .actions {
        display: flex;
        gap: var(--kanonis-space-2);
      }
      @media ${mediaCompact} {
        .header {
          grid-template-columns: 1fr;
          padding: var(--kanonis-space-4);
        }
      }
    `,
    ]; }
    render() {
        return b `<header class="header surface">
      <div>
        <h1>${this.heading}</h1>
        ${this.description ? b `<p class="muted">${this.description}</p>` : A}
        <div class="meta">
          ${this.status ? b `<span>${this.status}</span>` : A}<slot name="meta"></slot>
        </div>
      </div>
      <div class="actions"><slot name="actions"></slot></div>
    </header>`;
    }
}
__decorate([
    n()
], KanonisRecordHeader.prototype, "heading", void 0);
__decorate([
    n()
], KanonisRecordHeader.prototype, "description", void 0);
__decorate([
    n()
], KanonisRecordHeader.prototype, "status", void 0);

class KanonisTenantSwitcher extends KanonisElement {
    constructor() {
        super(...arguments);
        this.tenants = [];
        this.value = '';
        this.label = 'Workspace';
    }
    static { this.styles = [
        foundationStyles,
        p1Surface,
        i$3 `
      select {
        width: 100%;
        min-height: var(--kanonis-control-height-md);
        padding: 0 var(--kanonis-space-3);
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-radius-md);
        background: var(--kanonis-color-bg-surface-subtle);
        color: var(--kanonis-color-text-primary);
      }
    `,
    ]; }
    change(event) {
        this.value = event.target.value;
        this.emit('kanonis-tenant-change', { id: this.value });
    }
    render() {
        return b `<label class="surface" style="display:grid;gap:.25rem;padding:.5rem .75rem"
      ><span class="muted">${this.label}</span
      ><select aria-label=${this.label} .value=${this.value} @change=${this.change}>
        ${this.tenants.map((tenant) => b `<option value=${tenant.id}>${tenant.label}</option>`)}
      </select></label
    >`;
    }
}
__decorate([
    n({ attribute: false })
], KanonisTenantSwitcher.prototype, "tenants", void 0);
__decorate([
    n()
], KanonisTenantSwitcher.prototype, "value", void 0);
__decorate([
    n()
], KanonisTenantSwitcher.prototype, "label", void 0);

class KanonisUserMenu extends KanonisElement {
    constructor() {
        super(...arguments);
        this.name = 'User';
        this.label = 'Open user menu';
        this.open = false;
    }
    static { this.styles = [
        foundationStyles,
        p1Surface,
        i$3 `
      .menu {
        position: relative;
        display: inline-block;
      }
      .panel {
        position: absolute;
        z-index: var(--kanonis-z-popover);
        top: calc(100% + 0.5rem);
        right: 0;
        min-width: 12rem;
        padding: var(--kanonis-space-2);
      }
      .panel ::slotted(*) {
        display: block;
        width: 100%;
      }
    `,
    ]; }
    render() {
        return b `<div class="menu">
      <button
        aria-expanded=${this.open}
        aria-label=${this.label}
        @click=${() => (this.open = !this.open)}
      >
        ${this.name}</button
      >${this.open ? b `<div class="panel surface" role="menu"><slot></slot></div>` : A}
    </div>`;
    }
}
__decorate([
    n()
], KanonisUserMenu.prototype, "name", void 0);
__decorate([
    n()
], KanonisUserMenu.prototype, "label", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisUserMenu.prototype, "open", void 0);

class KanonisWorkspaceTabs extends KanonisElement {
    constructor() {
        super(...arguments);
        this.tabs = [];
        this.value = '';
    }
    static { this.styles = [
        foundationStyles,
        p1Surface,
        i$3 `
      nav {
        display: flex;
        min-width: 0;
        gap: var(--kanonis-space-1);
        overflow-x: auto;
        padding: var(--kanonis-space-1);
      }
      .tab {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        flex: 0 0 auto;
        padding: var(--kanonis-space-2) var(--kanonis-space-3);
        border: 1px solid transparent;
        border-radius: var(--kanonis-radius-md);
        background: transparent;
        color: var(--kanonis-color-text-muted);
        cursor: pointer;
      }
      .tab[aria-selected='true'] {
        border-color: var(--kanonis-color-border-default);
        background: var(--kanonis-color-bg-surface);
        color: var(--kanonis-color-text-primary);
        box-shadow: var(--kanonis-shadow-control);
      }
      .close {
        min-height: 1.25rem;
        padding: 0 0.25rem;
        border: 0;
        background: transparent;
      }
    `,
    ]; }
    select(id) {
        this.value = id;
        this.emit('kanonis-tab-change', { id });
    }
    close(id, event) {
        event.stopPropagation();
        this.emit('kanonis-tab-close', { id });
    }
    render() {
        return b `<nav class="surface" role="tablist" aria-label="Workspace tabs">
      ${this.tabs.map((tab) => b `<div class="tab" role="tab" tabindex="0" aria-selected=${tab.id === this.value} @click=${() => this.select(tab.id)}>${tab.label}${tab.closable ? b `<button class="close" type="button" aria-label=${`Close ${tab.label}`} @click=${(event) => this.close(tab.id, event)}>×</button>` : A}</div>`)}
    </nav>`;
    }
}
__decorate([
    n({ attribute: false })
], KanonisWorkspaceTabs.prototype, "tabs", void 0);
__decorate([
    n()
], KanonisWorkspaceTabs.prototype, "value", void 0);

defineComponent('kanonis-command-palette', KanonisCommandPalette);

defineComponent('kanonis-global-search', KanonisGlobalSearch);

defineComponent('kanonis-tenant-switcher', KanonisTenantSwitcher);

defineComponent('kanonis-user-menu', KanonisUserMenu);

defineComponent('kanonis-workspace-tabs', KanonisWorkspaceTabs);

defineComponent('kanonis-navigation-group', KanonisNavigationGroup);

defineComponent('kanonis-context-menu', KanonisContextMenu);

defineComponent('kanonis-quick-actions', KanonisQuickActions);

defineComponent('kanonis-record-header', KanonisRecordHeader);

defineComponent('kanonis-detail-list', KanonisDetailList);

defineComponent('kanonis-notification-center', KanonisNotificationCenter);

defineComponent('kanonis-banner', KanonisBanner);

const p2Base = i$3 `
  :host {
    display: block;
    min-width: 0;
  }
  .surface {
    min-width: 0;
    border: 1px solid var(--kanonis-color-border-default);
    border-radius: var(--kanonis-radius-lg);
    background: var(--kanonis-gradient-surface, var(--kanonis-color-bg-surface));
    box-shadow: var(--kanonis-shadow-panel);
  }
  button,
  input,
  textarea,
  select {
    font: inherit;
  }
  button {
    min-height: var(--kanonis-control-height-sm);
    padding: 0 var(--kanonis-space-3);
    border: 1px solid var(--kanonis-color-border-default);
    border-radius: var(--kanonis-radius-md);
    background: var(--kanonis-color-bg-surface-subtle);
    color: var(--kanonis-color-text-primary);
    cursor: pointer;
  }
  button:hover {
    border-color: var(--kanonis-color-border-strong);
    background: var(--kanonis-color-bg-hover);
  }
  button:focus-visible,
  input:focus-visible,
  textarea:focus-visible,
  select:focus-visible {
    outline: 2px solid var(--kanonis-color-focus);
    outline-offset: 2px;
  }
  .muted {
    color: var(--kanonis-color-text-muted);
    font-size: var(--kanonis-font-size-sm);
  }
`;

class KanonisActivityFeed extends KanonisElement {
    constructor() {
        super(...arguments);
        this.items = [];
    }
    static { this.styles = [
        foundationStyles,
        p2Base,
        i$3 `
      ul {
        display: grid;
        gap: var(--kanonis-space-2);
        margin: 0;
        padding: var(--kanonis-space-3);
        list-style: none;
      }
      li {
        padding: var(--kanonis-space-3);
        border-bottom: 1px solid var(--kanonis-color-border-subtle);
      }
      li:last-child {
        border-bottom: 0;
      }
      .time {
        margin-left: 0.5rem;
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-xs);
      }
      p {
        margin: 0.25rem 0 0;
        color: var(--kanonis-color-text-secondary);
      }
    `,
    ]; }
    render() {
        return b `<ul class="surface" aria-label="Activity">
      ${this.items.map((item) => b `<li>
            <strong>${item.actor}</strong
            >${item.time ? b `<span class="time">${item.time}</span>` : A}
            <p>${item.body}</p>
          </li>`)}
    </ul>`;
    }
}
__decorate([
    n({ attribute: false })
], KanonisActivityFeed.prototype, "items", void 0);

class KanonisApprovalFlow extends KanonisElement {
    constructor() {
        super(...arguments);
        this.status = 'draft';
        this.states = ['draft', 'pending', 'approved'];
    }
    static { this.styles = [
        foundationStyles,
        p2Base,
        i$3 `
      .flow {
        display: flex;
        align-items: center;
        gap: var(--kanonis-space-2);
        padding: var(--kanonis-space-4);
      }
      .state {
        display: flex;
        align-items: center;
        gap: 0.35rem;
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-sm);
      }
      .state[data-current] {
        color: var(--kanonis-color-text-primary);
        font-weight: var(--kanonis-font-weight-semibold);
      }
      .dot {
        width: 0.6rem;
        height: 0.6rem;
        border-radius: 50%;
        background: currentColor;
      }
      .connector {
        flex: 1;
        height: 1px;
        background: var(--kanonis-color-border-default);
      }
    `,
    ]; }
    render() {
        const current = this.status === 'rejected' ? 1 : this.states.indexOf(this.status);
        return b `<div class="flow surface" aria-label="Approval status">
      ${this.states.map((state, index) => b `<span class="state" ?data-current=${index === current}><span class="dot"></span>${state}</span>${index < this.states.length - 1 ? b `<span class="connector"></span>` : A}`)}${this.status === 'rejected' ? b `<span class="state" data-current><span class="dot"></span>rejected</span>` : A}
    </div>`;
    }
}
__decorate([
    n()
], KanonisApprovalFlow.prototype, "status", void 0);

class KanonisChangeSummary extends KanonisElement {
    constructor() {
        super(...arguments);
        this.changes = [];
    }
    static { this.styles = [
        foundationStyles,
        p2Base,
        i$3 `
      table {
        width: 100%;
        border-collapse: collapse;
      }
      th,
      td {
        padding: var(--kanonis-space-3) var(--kanonis-space-4);
        border-bottom: 1px solid var(--kanonis-color-border-subtle);
        text-align: left;
        vertical-align: top;
      }
      th {
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-xs);
        text-transform: uppercase;
        letter-spacing: 0.08em;
      }
      .before {
        color: var(--kanonis-color-danger);
      }
      .after {
        color: var(--kanonis-color-success);
      }
    `,
    ]; }
    render() {
        return b `<table class="surface" aria-label="Changes">
      <thead>
        <tr>
          <th>Field</th>
          <th>Before</th>
          <th>After</th>
        </tr>
      </thead>
      <tbody>
        ${this.changes.map((change) => b `<tr>
              <th scope="row">${change.field}</th>
              <td class="before">${change.before}</td>
              <td class="after">${change.after}</td>
            </tr>`)}
      </tbody>
    </table>`;
    }
}
__decorate([
    n({ attribute: false })
], KanonisChangeSummary.prototype, "changes", void 0);

class KanonisDatePicker extends KanonisElement {
    constructor() {
        super(...arguments);
        this.label = 'Date';
        this.value = '';
        this.min = '';
        this.max = '';
    }
    static { this.styles = [
        foundationStyles,
        p2Base,
        i$3 `
      label {
        display: grid;
        gap: 0.25rem;
        color: var(--kanonis-color-text-secondary);
        font-size: var(--kanonis-font-size-sm);
      }
      input {
        min-height: var(--kanonis-control-height-md);
        padding: 0 var(--kanonis-space-3);
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-radius-md);
        background: var(--kanonis-color-bg-surface-subtle);
        color: var(--kanonis-color-text-primary);
      }
    `,
    ]; }
    change(event) {
        this.value = event.target.value;
        this.emit('kanonis-change', { value: this.value });
    }
    render() {
        return b `<label
      >${this.label}<input
        type="date"
        .value=${this.value}
        min=${this.min || A}
        max=${this.max || A}
        @change=${this.change}
    /></label>`;
    }
}
__decorate([
    n()
], KanonisDatePicker.prototype, "label", void 0);
__decorate([
    n()
], KanonisDatePicker.prototype, "value", void 0);
__decorate([
    n()
], KanonisDatePicker.prototype, "min", void 0);
__decorate([
    n()
], KanonisDatePicker.prototype, "max", void 0);

class KanonisFieldArray extends KanonisElement {
    constructor() {
        super(...arguments);
        this.items = [];
        this.label = 'Items';
        this.addLabel = 'Add item';
    }
    static { this.styles = [
        foundationStyles,
        p2Base,
        i$3 `
      .array {
        display: grid;
        gap: var(--kanonis-space-3);
      }
      .row {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        gap: var(--kanonis-space-2);
        align-items: end;
        padding: var(--kanonis-space-3);
        border: 1px solid var(--kanonis-color-border-subtle);
        border-radius: var(--kanonis-radius-md);
      }
      label {
        display: grid;
        gap: 0.25rem;
        color: var(--kanonis-color-text-secondary);
        font-size: var(--kanonis-font-size-sm);
      }
      input {
        min-height: var(--kanonis-control-height-md);
        padding: 0 var(--kanonis-space-3);
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-radius-md);
        background: var(--kanonis-color-bg-surface-subtle);
        color: var(--kanonis-color-text-primary);
      }
      .footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: var(--kanonis-space-3);
      }
    `,
    ]; }
    add() {
        this.items = [...this.items, { id: `item-${Date.now()}`, label: '', value: '' }];
        this.emit('kanonis-items-change', this.items);
    }
    removeItem(id) {
        this.items = this.items.filter((item) => item.id !== id);
        this.emit('kanonis-items-change', this.items);
    }
    change(id, value) {
        this.items = this.items.map((item) => (item.id === id ? { ...item, value } : item));
        this.emit('kanonis-items-change', this.items);
    }
    render() {
        return b `<section class="array" aria-label=${this.label}>
      ${this.items.map((item) => b `<div class="row">
            <label
              >${item.label || 'Value'}<input
                .value=${item.value ?? ''}
                @input=${(event) => this.change(item.id, event.target.value)} /></label
            ><button
              type="button"
              aria-label="Remove item"
              @click=${() => this.removeItem(item.id)}
            >
              ×
            </button>
          </div>`)}
      <div class="footer">
        <span class="muted">${this.items.length} item${this.items.length === 1 ? '' : 's'}</span
        ><button type="button" @click=${this.add}>${this.addLabel}</button>
      </div>
    </section>`;
    }
}
__decorate([
    n({ attribute: false })
], KanonisFieldArray.prototype, "items", void 0);
__decorate([
    n()
], KanonisFieldArray.prototype, "label", void 0);
__decorate([
    n()
], KanonisFieldArray.prototype, "addLabel", void 0);

class KanonisDropZone extends KanonisElement {
    constructor() {
        super(...arguments);
        this.label = 'Choose or drop files';
        this.hint = '';
        this.accept = '';
        this.multiple = false;
        this.disabled = false;
        this.busy = false;
        this.maxFiles = 1;
        this.files = [];
        this.dragDepth = 0;
        this.dragging = false;
    }
    static { this.styles = [
        foundationStyles,
        spinnerStyles,
        i$3 `
      :host {
        display: block;
      }
      .zone {
        position: relative;
        display: grid;
        place-items: center;
        gap: var(--kanonis-space-2);
        min-height: 14rem;
        padding: var(--kanonis-space-8) var(--kanonis-space-5);
        border: 1px dashed
          color-mix(in srgb, var(--kanonis-color-info) 42%, var(--kanonis-color-border-default));
        border-radius: var(--kanonis-radius-xl);
        background:
          radial-gradient(
            circle at 50% 0,
            color-mix(in srgb, var(--kanonis-color-info-soft) 68%, transparent),
            transparent 58%
          ),
          var(--kanonis-color-bg-surface-subtle);
        color: var(--kanonis-color-text-secondary);
        text-align: center;
        box-shadow: inset 0 1px 0 var(--kanonis-color-border-highlight);
        cursor: pointer;
        transition:
          background var(--kanonis-duration-fast) var(--kanonis-ease-standard),
          border-color var(--kanonis-duration-fast) var(--kanonis-ease-standard),
          box-shadow var(--kanonis-duration-fast) var(--kanonis-ease-standard),
          transform var(--kanonis-duration-fast) var(--kanonis-ease-standard);
      }
      .zone:hover,
      .zone.dragging {
        border-color: var(--kanonis-color-info);
        background: var(--kanonis-color-info-soft);
        box-shadow: var(--kanonis-shadow-md);
        transform: translateY(-1px);
      }
      .zone:focus-within {
        outline: 2px solid color-mix(in srgb, var(--kanonis-color-focus) 82%, white);
        outline-offset: 3px;
      }
      .zone.disabled {
        cursor: not-allowed;
        opacity: 0.55;
        transform: none;
      }
      .zone.busy {
        cursor: wait;
        transform: none;
      }
      input {
        position: absolute;
        width: 1px;
        height: 1px;
        opacity: 0;
        pointer-events: none;
      }
      .icon {
        display: grid;
        place-items: center;
        width: 3rem;
        height: 3rem;
        border: 1px solid
          color-mix(in srgb, var(--kanonis-color-info) 18%, var(--kanonis-color-border-default));
        border-radius: var(--kanonis-radius-lg);
        background: var(--kanonis-color-bg-surface);
        color: var(--kanonis-color-info);
        box-shadow: var(--kanonis-shadow-control);
      }
      .icon ::slotted(*) {
        width: var(--kanonis-icon-lg);
        height: var(--kanonis-icon-lg);
      }
      strong {
        color: var(--kanonis-color-text-primary);
        font-size: var(--kanonis-font-size-lg);
      }
      small {
        max-width: 34rem;
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-sm);
      }
      .spinner {
        --kanonis-spinner-size: 1.5rem;
      }
    `,
    ]; }
    focus(options) {
        this.input?.focus(options);
    }
    open() {
        if (!this.disabled && !this.busy)
            this.input?.click();
    }
    accepts(file) {
        if (!this.accept.trim())
            return true;
        return this.accept.split(',').some((entry) => {
            const rule = entry.trim().toLowerCase();
            const type = file.type.toLowerCase();
            const name = file.name.toLowerCase();
            if (rule.startsWith('.'))
                return name.endsWith(rule);
            if (rule.endsWith('/*'))
                return type.startsWith(rule.slice(0, -1));
            return type === rule;
        });
    }
    select(incoming) {
        const accepted = incoming.filter((file) => this.accepts(file));
        const rejectedType = incoming.filter((file) => !this.accepts(file));
        const limit = this.multiple ? Math.max(1, this.maxFiles) : 1;
        const selected = accepted.slice(0, limit);
        const rejectedLimit = accepted.slice(limit);
        this.files = selected;
        if (selected.length)
            this.emit('kanonis-files', { files: selected });
        if (rejectedType.length)
            this.emit('kanonis-file-reject', { files: rejectedType, reason: 'type' });
        if (rejectedLimit.length)
            this.emit('kanonis-file-reject', { files: rejectedLimit, reason: 'limit' });
    }
    changed() {
        this.select([...(this.input.files ?? [])]);
    }
    dragEnter(event) {
        event.preventDefault();
        if (this.disabled || this.busy)
            return;
        this.dragDepth += 1;
        this.dragging = true;
    }
    dragOver(event) {
        event.preventDefault();
        if (event.dataTransfer)
            event.dataTransfer.dropEffect = this.disabled || this.busy ? 'none' : 'copy';
    }
    dragLeave(event) {
        event.preventDefault();
        this.dragDepth = Math.max(0, this.dragDepth - 1);
        if (!this.dragDepth)
            this.dragging = false;
    }
    drop(event) {
        event.preventDefault();
        this.dragDepth = 0;
        this.dragging = false;
        if (this.disabled || this.busy)
            return;
        this.select([...(event.dataTransfer?.files ?? [])]);
    }
    render() {
        const blocked = this.disabled || this.busy;
        return b `<label
      class="zone ${this.dragging ? 'dragging' : ''} ${this.disabled ? 'disabled' : ''} ${this.busy ? 'busy' : ''}"
      part="zone"
      aria-busy=${String(this.busy)}
      @dragenter=${this.dragEnter}
      @dragover=${this.dragOver}
      @dragleave=${this.dragLeave}
      @drop=${this.drop}
    >
      <input
        part="input"
        type="file"
        accept=${this.accept || A}
        ?multiple=${this.multiple}
        ?disabled=${blocked}
        @change=${this.changed}
      />
      <span class="icon" part="icon" aria-hidden="true">
        ${this.busy ? b `<span class="spinner"></span>` : b `<slot name="icon">⇧</slot>`}
      </span>
      <strong part="label">${this.label}</strong>
      ${this.hint ? b `<small part="hint">${this.hint}</small>` : A}
    </label>`;
    }
}
__decorate([
    e('input')
], KanonisDropZone.prototype, "input", void 0);
__decorate([
    n()
], KanonisDropZone.prototype, "label", void 0);
__decorate([
    n()
], KanonisDropZone.prototype, "hint", void 0);
__decorate([
    n()
], KanonisDropZone.prototype, "accept", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisDropZone.prototype, "multiple", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisDropZone.prototype, "disabled", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisDropZone.prototype, "busy", void 0);
__decorate([
    n({ type: Number, attribute: 'max-files' })
], KanonisDropZone.prototype, "maxFiles", void 0);
__decorate([
    n({ attribute: false })
], KanonisDropZone.prototype, "files", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisDropZone.prototype, "dragging", void 0);

class KanonisFileUpload extends KanonisDropZone {
}

class KanonisFormSection extends KanonisElement {
    constructor() {
        super(...arguments);
        this.heading = '';
        this.description = '';
        this.columns = 2;
    }
    static { this.styles = [
        foundationStyles,
        p2Base,
        i$3 `
      section {
        padding: var(--kanonis-space-5);
      }
      header {
        display: flex;
        justify-content: space-between;
        gap: var(--kanonis-space-3);
        margin-bottom: var(--kanonis-space-4);
      }
      h2 {
        margin: 0;
        font-size: var(--kanonis-font-size-lg);
      }
      .description {
        margin: 0.25rem 0 0;
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-sm);
      }
      .fields {
        display: grid;
        grid-template-columns: repeat(var(--columns, 2), minmax(0, 1fr));
        gap: var(--kanonis-space-4);
      }
      @media ${mediaCompact} {
        .fields {
          grid-template-columns: 1fr;
        }
      }
    `,
    ]; }
    updated() {
        this.style.setProperty('--columns', String(Math.max(1, Math.min(4, this.columns))));
    }
    render() {
        return b `<section class="surface">
      <header>
        <div>
          <h2>${this.heading}</h2>
          ${this.description ? b `<p class="description">${this.description}</p>` : A}
        </div>
        <slot name="actions"></slot>
      </header>
      <div class="fields"><slot></slot></div>
    </section>`;
    }
}
__decorate([
    n()
], KanonisFormSection.prototype, "heading", void 0);
__decorate([
    n()
], KanonisFormSection.prototype, "description", void 0);
__decorate([
    n({ type: Number })
], KanonisFormSection.prototype, "columns", void 0);

class KanonisProgress extends KanonisElement {
    constructor() {
        super(...arguments);
        this.label = '';
        this.max = 100;
        this.showValue = false;
        this.tone = 'accent';
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: block;
      }
      .header {
        display: flex;
        justify-content: space-between;
        gap: var(--kanonis-space-3);
        margin-bottom: var(--kanonis-space-2);
        color: var(--kanonis-color-text-secondary);
        font-size: var(--kanonis-font-size-sm);
      }
      .value {
        color: var(--kanonis-color-text-muted);
        font-variant-numeric: tabular-nums;
      }
      progress {
        display: block;
        width: 100%;
        height: 0.5rem;
        overflow: hidden;
        border: 0;
        border-radius: var(--kanonis-radius-round);
        appearance: none;
        background: var(--kanonis-color-bg-sunken);
      }
      progress::-webkit-progress-bar {
        border-radius: inherit;
        background: var(--kanonis-color-bg-sunken);
      }
      progress::-webkit-progress-value {
        border-radius: inherit;
        background: var(--progress-color, var(--kanonis-color-accent-primary));
        transition: width var(--kanonis-duration-normal) var(--kanonis-ease-standard);
      }
      progress::-moz-progress-bar {
        border-radius: inherit;
        background: var(--progress-color, var(--kanonis-color-accent-primary));
      }
      :host([tone='success']) progress {
        --progress-color: var(--kanonis-color-success);
      }
      :host([tone='warning']) progress {
        --progress-color: var(--kanonis-color-warning);
      }
      :host([tone='danger']) progress {
        --progress-color: var(--kanonis-color-danger);
      }
      progress:indeterminate {
        background: linear-gradient(
          90deg,
          var(--kanonis-color-bg-sunken) 0 25%,
          var(--progress-color, var(--kanonis-color-accent-primary)) 45% 55%,
          var(--kanonis-color-bg-sunken) 75% 100%
        );
        background-size: 220% 100%;
        animation: kanonis-progress var(--kanonis-duration-progress) linear infinite;
      }
      @keyframes kanonis-progress {
        to {
          background-position: -220% 0;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        progress:indeterminate {
          animation: none;
          background-position: 50% 0;
        }
      }
    `,
    ]; }
    percentage() {
        return Math.round((Math.max(0, Math.min(this.value ?? 0, this.max)) / Math.max(1, this.max)) * 100);
    }
    render() {
        const determinate = this.value !== undefined && Number.isFinite(this.value);
        return b `${this.label || this.showValue
            ? b `<div class="header">
              <span>${this.label}</span
              >${this.showValue && determinate ? b `<span class="value">${this.percentage()}%</span>` : A}
            </div>`
            : A}<progress
        part="progress"
        aria-label=${this.label || 'Progress'}
        max=${Math.max(1, this.max)}
        value=${determinate ? Math.max(0, Math.min(this.value, this.max)) : A}
      ></progress>`;
    }
}
__decorate([
    n()
], KanonisProgress.prototype, "label", void 0);
__decorate([
    n({ type: Number })
], KanonisProgress.prototype, "value", void 0);
__decorate([
    n({ type: Number })
], KanonisProgress.prototype, "max", void 0);
__decorate([
    n({ type: Boolean, attribute: 'show-value' })
], KanonisProgress.prototype, "showValue", void 0);
__decorate([
    n({ reflect: true })
], KanonisProgress.prototype, "tone", void 0);

class KanonisJobStatus extends KanonisProgress {
    constructor() {
        super(...arguments);
        this.status = 'Processing';
    }
    render() {
        return b `<div aria-label=${this.status}>
      <strong>${this.status}</strong>${super.render()}
    </div>`;
    }
}
__decorate([
    n()
], KanonisJobStatus.prototype, "status", void 0);

class KanonisStepper extends KanonisElement {
    constructor() {
        super(...arguments);
        this.steps = [];
        this.value = '';
    }
    static { this.styles = [
        foundationStyles,
        p2Base,
        i$3 `
      ol {
        display: flex;
        gap: var(--kanonis-space-2);
        margin: 0;
        padding: 0;
        list-style: none;
        overflow: auto;
      }
      li {
        display: flex;
        align-items: center;
        gap: var(--kanonis-space-2);
        min-width: max-content;
        color: var(--kanonis-color-text-muted);
      }
      li::after {
        content: '›';
        color: var(--kanonis-color-border-strong);
      }
      li:last-child::after {
        display: none;
      }
      button {
        border: 0;
        background: transparent;
        color: inherit;
      }
      li[data-active] {
        color: var(--kanonis-color-text-primary);
        font-weight: var(--kanonis-font-weight-semibold);
      }
      .number {
        display: grid;
        place-items: center;
        width: 1.75rem;
        height: 1.75rem;
        border: 1px solid currentColor;
        border-radius: 50%;
        font-size: var(--kanonis-font-size-sm);
      }
    `,
    ]; }
    select(id) {
        this.value = id;
        this.emit('kanonis-step-change', { id });
    }
    render() {
        return b `<nav aria-label="Progress">
      <ol>
        ${this.steps.map((step, index) => b `<li ?data-active=${step.id === this.value}>
              <button type="button" @click=${() => this.select(step.id)}>
                <span class="number">${index + 1}</span>${step.label}
              </button>
            </li>`)}
      </ol>
    </nav>`;
    }
}
__decorate([
    n({ attribute: false })
], KanonisStepper.prototype, "steps", void 0);
__decorate([
    n()
], KanonisStepper.prototype, "value", void 0);

class KanonisTaskList extends KanonisElement {
    constructor() {
        super(...arguments);
        this.tasks = [];
    }
    static { this.styles = [
        foundationStyles,
        p2Base,
        i$3 `
      ul {
        display: grid;
        gap: var(--kanonis-space-1);
        margin: 0;
        padding: var(--kanonis-space-2);
        list-style: none;
      }
      li {
        display: flex;
        gap: var(--kanonis-space-3);
        padding: var(--kanonis-space-3);
        border-radius: var(--kanonis-radius-md);
      }
      li:hover {
        background: var(--kanonis-color-bg-hover);
      }
      .copy {
        min-width: 0;
      }
      .detail {
        display: block;
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-sm);
      }
      li[data-completed] strong {
        text-decoration: line-through;
        color: var(--kanonis-color-text-muted);
      }
      input {
        accent-color: var(--kanonis-color-accent-primary);
      }
    `,
    ]; }
    toggle(id) {
        this.tasks = this.tasks.map((task) => task.id === id ? { ...task, completed: !task.completed } : task);
        this.emit('kanonis-task-change', this.tasks);
    }
    render() {
        return b `<ul class="surface" aria-label="Tasks">
      ${this.tasks.map((task) => b `<li ?data-completed=${task.completed}>
            <input
              type="checkbox"
              .checked=${task.completed ?? false}
              aria-label=${`Complete ${task.title}`}
              @change=${() => this.toggle(task.id)}
            /><span class="copy"
              ><strong>${task.title}</strong
              >${task.detail ? b `<span class="detail">${task.detail}</span>` : A}</span
            >
          </li>`)}
    </ul>`;
    }
}
__decorate([
    n({ attribute: false })
], KanonisTaskList.prototype, "tasks", void 0);

class KanonisTimePicker extends KanonisDatePicker {
    render() {
        return b `<label
      >${this.label}<input
        type="time"
        .value=${this.value}
        @change=${(event) => {
            this.value = event.target.value;
            this.emit('kanonis-change', { value: this.value });
        }}
    /></label>`;
    }
}

class KanonisTimeline extends KanonisElement {
    constructor() {
        super(...arguments);
        this.items = [];
    }
    static { this.styles = [
        foundationStyles,
        p2Base,
        i$3 `
      ol {
        margin: 0;
        padding: var(--kanonis-space-4);
        list-style: none;
      }
      li {
        position: relative;
        display: grid;
        grid-template-columns: 1rem minmax(0, 1fr);
        gap: var(--kanonis-space-3);
        padding-bottom: var(--kanonis-space-5);
      }
      li:last-child {
        padding-bottom: 0;
      }
      li::before {
        content: '';
        position: absolute;
        top: 0.7rem;
        bottom: -0.25rem;
        left: 0.28rem;
        width: 1px;
        background: var(--kanonis-color-border-default);
      }
      li:last-child::before {
        display: none;
      }
      .dot {
        position: relative;
        z-index: 1;
        width: 0.65rem;
        height: 0.65rem;
        margin-top: 0.3rem;
        border-radius: 50%;
        background: var(--kanonis-color-accent-primary);
        box-shadow: 0 0 0 3px var(--kanonis-color-bg-surface);
      }
      .time {
        margin-left: 0.5rem;
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-xs);
      }
      p {
        margin: 0.25rem 0 0;
        color: var(--kanonis-color-text-secondary);
        font-size: var(--kanonis-font-size-sm);
      }
    `,
    ]; }
    render() {
        return b `<ol class="surface">
      ${this.items.map((item) => b `<li>
            <span class="dot"></span>
            <div>
              <strong>${item.title}</strong
              >${item.time ? b `<span class="time">${item.time}</span>` : A}${item.body ? b `<p>${item.body}</p>` : A}
            </div>
          </li>`)}
    </ol>`;
    }
}
__decorate([
    n({ attribute: false })
], KanonisTimeline.prototype, "items", void 0);

defineComponent('kanonis-form-section', KanonisFormSection);

defineComponent('kanonis-field-array', KanonisFieldArray);

defineComponent('kanonis-date-picker', KanonisDatePicker);

defineComponent('kanonis-time-picker', KanonisTimePicker);

defineComponent('kanonis-file-upload', KanonisFileUpload);

defineComponent('kanonis-stepper', KanonisStepper);

defineComponent('kanonis-approval-flow', KanonisApprovalFlow);

defineComponent('kanonis-task-list', KanonisTaskList);

defineComponent('kanonis-timeline', KanonisTimeline);

defineComponent('kanonis-activity-feed', KanonisActivityFeed);

defineComponent('kanonis-job-status', KanonisJobStatus);

defineComponent('kanonis-change-summary', KanonisChangeSummary);

const p3Base = i$3 `
  :host {
    display: block;
    min-width: 0;
  }
  .surface {
    min-width: 0;
    border: 1px solid var(--kanonis-color-border-default);
    border-radius: var(--kanonis-radius-lg);
    background: var(--kanonis-gradient-surface, var(--kanonis-color-bg-surface));
    box-shadow: var(--kanonis-shadow-panel);
  }
  button,
  input,
  textarea,
  select {
    font: inherit;
  }
  button {
    min-height: var(--kanonis-control-height-sm);
    padding: 0 var(--kanonis-space-3);
    border: 1px solid var(--kanonis-color-border-default);
    border-radius: var(--kanonis-radius-md);
    background: var(--kanonis-color-bg-surface-subtle);
    color: var(--kanonis-color-text-primary);
    cursor: pointer;
  }
  button:hover {
    border-color: var(--kanonis-color-border-strong);
    background: var(--kanonis-color-bg-hover);
  }
  button:focus-visible,
  input:focus-visible,
  textarea:focus-visible,
  select:focus-visible {
    outline: 2px solid var(--kanonis-color-focus);
    outline-offset: 2px;
  }
  .muted {
    color: var(--kanonis-color-text-muted);
    font-size: var(--kanonis-font-size-sm);
  }
`;

class KanonisAuditLog extends KanonisElement {
    constructor() {
        super(...arguments);
        this.entries = [];
    }
    static { this.styles = [
        foundationStyles,
        p3Base,
        i$3 `
      table {
        width: 100%;
        border-collapse: collapse;
      }
      th,
      td {
        padding: var(--kanonis-space-3) var(--kanonis-space-4);
        border-bottom: 1px solid var(--kanonis-color-border-subtle);
        text-align: left;
        vertical-align: top;
      }
      th {
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-xs);
        text-transform: uppercase;
        letter-spacing: 0.08em;
      }
      td small {
        display: block;
        color: var(--kanonis-color-text-muted);
      }
    `,
    ]; }
    render() {
        return b `<table class="surface" aria-label="Audit log">
      <thead>
        <tr>
          <th>Actor</th>
          <th>Action</th>
          <th>Time</th>
        </tr>
      </thead>
      <tbody>
        ${this.entries.map((entry) => b `<tr>
              <td>
                <strong>${entry.actor}</strong
                >${entry.target ? b `<small>${entry.target}</small>` : A}
              </td>
              <td>
                ${entry.action}${entry.detail ? b `<small>${entry.detail}</small>` : A}
              </td>
              <td>${entry.time ?? '—'}</td>
            </tr>`)}
      </tbody>
    </table>`;
    }
}
__decorate([
    n({ attribute: false })
], KanonisAuditLog.prototype, "entries", void 0);

class KanonisCoachmark extends KanonisElement {
    constructor() {
        super(...arguments);
        this.heading = 'Tip';
        this.message = 'Here is something useful to know.';
    }
    static { this.styles = [
        foundationStyles,
        p3Base,
        i$3 `
      .mark {
        position: relative;
        padding: var(--kanonis-space-4);
      }
      .arrow {
        position: absolute;
        top: -0.4rem;
        left: 1.5rem;
        width: 0.8rem;
        height: 0.8rem;
        transform: rotate(45deg);
        border-top: 1px solid var(--kanonis-color-border-default);
        border-left: 1px solid var(--kanonis-color-border-default);
        background: var(--kanonis-color-bg-surface);
      }
      h2 {
        margin: 0 0 0.25rem;
        font-size: var(--kanonis-font-size-md);
      }
      p {
        margin: 0;
        color: var(--kanonis-color-text-secondary);
        font-size: var(--kanonis-font-size-sm);
      }
    `,
    ]; }
    render() {
        return b `<aside class="mark surface" role="note">
      <span class="arrow" aria-hidden="true"></span>
      <h2>${this.heading}</h2>
      <p>${this.message}</p>
      <slot></slot>
    </aside>`;
    }
}
__decorate([
    n()
], KanonisCoachmark.prototype, "heading", void 0);
__decorate([
    n()
], KanonisCoachmark.prototype, "message", void 0);

class KanonisCodeEditor extends KanonisElement {
    constructor() {
        super(...arguments);
        this.label = 'Code';
        this.value = '';
        this.language = 'text';
    }
    static { this.styles = [
        foundationStyles,
        p3Base,
        i$3 `
      label {
        display: grid;
        gap: 0.35rem;
      }
      textarea {
        width: 100%;
        min-height: 14rem;
        padding: var(--kanonis-space-4);
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-radius-md);
        background: var(--kanonis-color-bg-sunken);
        color: var(--kanonis-color-text-primary);
        font: var(--kanonis-font-size-sm)/1.6 var(--kanonis-font-mono);
        resize: vertical;
        tab-size: 2;
      }
      .footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: var(--kanonis-space-2);
      }
    `,
    ]; }
    input(event) {
        this.value = event.target.value;
        this.emit('kanonis-input', { value: this.value });
    }
    render() {
        return b `<label
      ><span>${this.label}</span
      ><textarea
        spellcheck="false"
        aria-label=${this.label}
        .value=${this.value}
        @input=${this.input}
      ></textarea
      ><span class="footer"
        ><span class="muted">${this.language}</span
        ><span class="muted">${this.value.length} characters</span></span
      ></label
    >`;
    }
}
__decorate([
    n()
], KanonisCodeEditor.prototype, "label", void 0);
__decorate([
    n()
], KanonisCodeEditor.prototype, "value", void 0);
__decorate([
    n()
], KanonisCodeEditor.prototype, "language", void 0);

class KanonisCompareView extends KanonisElement {
    constructor() {
        super(...arguments);
        this.leftLabel = 'Before';
        this.rightLabel = 'After';
    }
    static { this.styles = [
        foundationStyles,
        p3Base,
        i$3 `
      .compare {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        overflow: hidden;
      }
      .column {
        min-width: 0;
      }
      .heading {
        padding: var(--kanonis-space-3) var(--kanonis-space-4);
        border-bottom: 1px solid var(--kanonis-color-border-subtle);
        font-weight: var(--kanonis-font-weight-semibold);
      }
      .content {
        min-height: 4rem;
        padding: var(--kanonis-space-4);
        overflow: auto;
      }
      .column + .column {
        border-left: 1px solid var(--kanonis-color-border-default);
      }
      @media ${mediaCompact} {
        .compare {
          grid-template-columns: 1fr;
        }
        .column + .column {
          border-top: 1px solid var(--kanonis-color-border-default);
          border-left: 0;
        }
      }
    `,
    ]; }
    render() {
        return b `<section class="compare surface">
      <div class="column">
        <div class="heading">${this.leftLabel}</div>
        <div class="content"><slot name="left"></slot></div>
      </div>
      <div class="column">
        <div class="heading">${this.rightLabel}</div>
        <div class="content"><slot name="right"></slot></div>
      </div>
    </section>`;
    }
}
__decorate([
    n()
], KanonisCompareView.prototype, "leftLabel", void 0);
__decorate([
    n()
], KanonisCompareView.prototype, "rightLabel", void 0);

class KanonisDiffViewer extends KanonisElement {
    constructor() {
        super(...arguments);
        this.lines = [];
    }
    static { this.styles = [
        foundationStyles,
        p3Base,
        i$3 `
      pre {
        margin: 0;
        padding: var(--kanonis-space-4);
        overflow: auto;
        font-family: var(--kanonis-font-mono);
        font-size: var(--kanonis-font-size-sm);
        line-height: 1.7;
      }
      .line {
        display: block;
        padding: 0 var(--kanonis-space-2);
        white-space: pre;
      }
      .line[data-added] {
        background: var(--kanonis-color-success-soft);
        color: var(--kanonis-color-success);
      }
      .line[data-removed] {
        background: var(--kanonis-color-danger-soft);
        color: var(--kanonis-color-danger);
      }
    `,
    ]; }
    render() {
        return b `<pre class="surface" aria-label="Difference">
${this.lines.map((line) => b `<span class="line" ?data-added=${line.type === 'added'} ?data-removed=${line.type === 'removed'}>${line.type === 'added' ? '＋' : line.type === 'removed' ? '－' : ' '} ${line.text}</span>`)}</pre>`;
    }
}
__decorate([
    n({ attribute: false })
], KanonisDiffViewer.prototype, "lines", void 0);

class KanonisHelpPanel extends KanonisElement {
    constructor() {
        super(...arguments);
        this.heading = 'Need help?';
        this.description = 'Find answers and guidance for this workspace.';
    }
    static { this.styles = [
        foundationStyles,
        p3Base,
        i$3 `
      .panel {
        padding: var(--kanonis-space-5);
      }
      h2 {
        margin: 0 0 var(--kanonis-space-2);
        font-size: var(--kanonis-font-size-lg);
      }
      .body {
        color: var(--kanonis-color-text-secondary);
      }
      .links {
        display: flex;
        flex-wrap: wrap;
        gap: var(--kanonis-space-2);
        margin-top: var(--kanonis-space-4);
      }
    `,
    ]; }
    render() {
        return b `<aside class="panel surface">
      <h2>${this.heading}</h2>
      <p class="body">${this.description}</p>
      <div class="links"><slot name="links"></slot></div>
      <slot></slot>
    </aside>`;
    }
}
__decorate([
    n()
], KanonisHelpPanel.prototype, "heading", void 0);
__decorate([
    n()
], KanonisHelpPanel.prototype, "description", void 0);

class KanonisJsonEditor extends KanonisCodeEditor {
    constructor() {
        super(...arguments);
        this.invalidMessage = '';
    }
    render() {
        let invalid = this.invalidMessage;
        try {
            if (this.value.trim())
                JSON.parse(this.value);
        }
        catch {
            invalid = invalid || 'Invalid JSON';
        }
        return b `${super.render()}${invalid ? b `<p role="alert" style="color:var(--kanonis-color-danger);font-size:var(--kanonis-font-size-sm)">${invalid}</p>` : A}`;
    }
}
__decorate([
    n()
], KanonisJsonEditor.prototype, "invalidMessage", void 0);

class KanonisMaintenanceNotice extends KanonisElement {
    constructor() {
        super(...arguments);
        this.heading = 'Scheduled maintenance';
        this.message = 'Some features may be temporarily unavailable.';
        this.until = '';
    }
    static { this.styles = [
        foundationStyles,
        p3Base,
        i$3 `
      .notice {
        display: flex;
        align-items: flex-start;
        gap: var(--kanonis-space-3);
        padding: var(--kanonis-space-4);
        border-color: var(--kanonis-color-warning);
        background: var(--kanonis-color-warning-soft);
      }
      .icon {
        font-size: 1.25rem;
      }
      h2 {
        margin: 0;
        font-size: var(--kanonis-font-size-lg);
      }
      p {
        margin: 0.25rem 0 0;
        color: var(--kanonis-color-text-secondary);
      }
    `,
    ]; }
    render() {
        return b `<aside class="notice surface" role="status">
      <span class="icon" aria-hidden="true">⚠</span>
      <div>
        <h2>${this.heading}</h2>
        <p>
          ${this.message}${this.until ? b ` <strong>Expected ${this.until}.</strong>` : A}
        </p>
      </div>
    </aside>`;
    }
}
__decorate([
    n()
], KanonisMaintenanceNotice.prototype, "heading", void 0);
__decorate([
    n()
], KanonisMaintenanceNotice.prototype, "message", void 0);
__decorate([
    n()
], KanonisMaintenanceNotice.prototype, "until", void 0);

class KanonisPermissionMatrix extends KanonisElement {
    constructor() {
        super(...arguments);
        this.roles = [];
        this.permissions = [];
        this.value = {};
    }
    static { this.styles = [
        foundationStyles,
        p3Base,
        i$3 `
      .frame {
        overflow: auto;
      }
      table {
        width: 100%;
        min-width: 36rem;
        border-collapse: collapse;
      }
      th,
      td {
        padding: var(--kanonis-space-3);
        border-bottom: 1px solid var(--kanonis-color-border-subtle);
        text-align: center;
      }
      th:first-child,
      td:first-child {
        position: sticky;
        left: 0;
        text-align: left;
        background: var(--kanonis-color-bg-surface);
      }
      th {
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-xs);
      }
      input {
        accent-color: var(--kanonis-color-accent-primary);
      }
    `,
    ]; }
    toggle(role, permission, checked) {
        this.value = { ...this.value, [`${role}:${permission}`]: checked };
        this.emit('kanonis-permission-change', this.value);
    }
    render() {
        return b `<div class="frame surface">
      <table aria-label="Permissions">
        <thead>
          <tr>
            <th>Permission</th>
            ${this.roles.map((role) => b `<th>${role.label}</th>`)}
          </tr>
        </thead>
        <tbody>
          ${this.permissions.map((permission) => b `<tr>
                <th scope="row">${permission.label}</th>
                ${this.roles.map((role) => b `<td><input type="checkbox" aria-label=${`${role.label}: ${permission.label}`} .checked=${this.value[`${role.id}:${permission.id}`] ?? false} @change=${(event) => this.toggle(role.id, permission.id, event.target.checked)} /></td>`)}
              </tr>`)}
        </tbody>
      </table>
    </div>`;
    }
}
__decorate([
    n({ attribute: false })
], KanonisPermissionMatrix.prototype, "roles", void 0);
__decorate([
    n({ attribute: false })
], KanonisPermissionMatrix.prototype, "permissions", void 0);
__decorate([
    n({ attribute: false })
], KanonisPermissionMatrix.prototype, "value", void 0);

class KanonisRoleBadge extends KanonisElement {
    constructor() {
        super(...arguments);
        this.label = 'Member';
        this.tone = 'neutral';
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: inline-flex;
      }
      .badge {
        display: inline-flex;
        align-items: center;
        min-height: 1.5rem;
        padding: 0 0.55rem;
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-radius-round);
        background: var(--kanonis-color-bg-surface-subtle);
        color: var(--kanonis-color-text-secondary);
        font-size: var(--kanonis-font-size-xs);
        font-weight: var(--kanonis-font-weight-semibold);
      }
      :host([tone='admin']) .badge {
        background: var(--kanonis-color-accent-soft);
        color: var(--kanonis-color-accent-hover);
      }
      :host([tone='danger']) .badge {
        background: var(--kanonis-color-danger-soft);
        color: var(--kanonis-color-danger);
      }
    `,
    ]; }
    render() {
        return b `<span class="badge">${this.label}</span>`;
    }
}
__decorate([
    n()
], KanonisRoleBadge.prototype, "label", void 0);
__decorate([
    n({ reflect: true })
], KanonisRoleBadge.prototype, "tone", void 0);

class KanonisTour extends KanonisElement {
    constructor() {
        super(...arguments);
        this.open = false;
        this.steps = [];
        this.index = 0;
    }
    static { this.styles = [
        foundationStyles,
        p3Base,
        i$3 `
      .tour {
        padding: var(--kanonis-space-5);
      }
      h2 {
        margin: 0;
        font-size: var(--kanonis-font-size-xl);
      }
      p {
        color: var(--kanonis-color-text-secondary);
      }
      .footer {
        display: flex;
        justify-content: space-between;
        gap: var(--kanonis-space-2);
        margin-top: var(--kanonis-space-5);
      }
    `,
    ]; }
    move(delta) {
        this.index = Math.min(Math.max(0, this.index + delta), Math.max(0, this.steps.length - 1));
        this.emit('kanonis-tour-change', { index: this.index });
    }
    render() {
        const step = this.steps[this.index];
        return step
            ? b `<section class="tour surface" role="dialog" aria-label="Product tour">
          <span class="muted">Step ${this.index + 1} of ${this.steps.length}</span>
          <h2>${step.heading}</h2>
          <p>${step.body}</p>
          <div class="footer">
            <button type="button" @click=${() => (this.open = false)}>Skip</button
            ><span
              ><button type="button" ?disabled=${this.index === 0} @click=${() => this.move(-1)}>
                Back
              </button>
              <button
                type="button"
                @click=${() => (this.index === this.steps.length - 1 ? (this.open = false) : this.move(1))}
              >
                ${this.index === this.steps.length - 1 ? 'Finish' : 'Next'}
              </button></span
            >
          </div>
        </section>`
            : A;
    }
}
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisTour.prototype, "open", void 0);
__decorate([
    n({ attribute: false })
], KanonisTour.prototype, "steps", void 0);
__decorate([
    n({ type: Number })
], KanonisTour.prototype, "index", void 0);

defineComponent('kanonis-audit-log', KanonisAuditLog);

defineComponent('kanonis-permission-matrix', KanonisPermissionMatrix);

defineComponent('kanonis-role-badge', KanonisRoleBadge);

defineComponent('kanonis-diff-viewer', KanonisDiffViewer);

defineComponent('kanonis-code-editor', KanonisCodeEditor);

defineComponent('kanonis-json-editor', KanonisJsonEditor);

defineComponent('kanonis-maintenance-notice', KanonisMaintenanceNotice);

defineComponent('kanonis-help-panel', KanonisHelpPanel);

defineComponent('kanonis-tour', KanonisTour);

defineComponent('kanonis-coachmark', KanonisCoachmark);

defineComponent('kanonis-compare-view', KanonisCompareView);

const enterpriseSurface = i$3 `
  :host {
    display: block;
    min-width: 0;
  }
  .surface {
    display: flex;
    min-width: 0;
    align-items: center;
    gap: var(--kanonis-space-3);
    padding: var(--kanonis-space-3) var(--kanonis-space-4);
    border: 1px solid var(--kanonis-color-border-default);
    border-radius: var(--kanonis-radius-lg);
    background: var(--kanonis-gradient-surface, var(--kanonis-color-bg-surface));
    box-shadow: var(--kanonis-shadow-panel);
  }
  button,
  input,
  select {
    font: inherit;
  }
  button {
    min-height: var(--kanonis-control-height-sm);
    padding: 0 var(--kanonis-space-3);
    border: 1px solid var(--kanonis-color-border-default);
    border-radius: var(--kanonis-radius-md);
    background: var(--kanonis-color-bg-surface-subtle);
    color: var(--kanonis-color-text-primary);
    cursor: pointer;
  }
  button:hover {
    border-color: var(--kanonis-color-border-strong);
    background: var(--kanonis-color-bg-hover);
  }
  button:focus-visible,
  input:focus-visible,
  select:focus-visible {
    outline: 2px solid var(--kanonis-color-focus);
    outline-offset: 2px;
  }
  .muted {
    color: var(--kanonis-color-text-muted);
    font-size: var(--kanonis-font-size-sm);
  }
`;

class KanonisBulkActions extends KanonisElement {
    constructor() {
        super(...arguments);
        this.count = 0;
        this.selectedLabel = 'selected';
        this.clearLabel = 'Clear selection';
    }
    static { this.styles = [
        foundationStyles,
        enterpriseSurface,
        i$3 `
      .surface {
        justify-content: space-between;
        flex-wrap: wrap;
        background: var(--kanonis-color-bg-selected);
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: var(--kanonis-space-2);
      }
    `,
    ]; }
    render() {
        return b `<section class="surface" aria-live="polite">
      <strong>${this.count} ${this.selectedLabel}</strong>
      <div class="actions">
        <slot></slot
        ><button type="button" @click=${() => this.emit('kanonis-clear-selection', undefined)}>
          ${this.clearLabel}
        </button>
      </div>
    </section>`;
    }
}
__decorate([
    n({ type: Number })
], KanonisBulkActions.prototype, "count", void 0);
__decorate([
    n()
], KanonisBulkActions.prototype, "selectedLabel", void 0);
__decorate([
    n()
], KanonisBulkActions.prototype, "clearLabel", void 0);

class KanonisColumnManager extends KanonisElement {
    constructor() {
        super(...arguments);
        this.columns = [];
        this.label = 'Columns';
    }
    static { this.styles = [
        foundationStyles,
        enterpriseSurface,
        i$3 `
      .surface {
        display: grid;
        gap: var(--kanonis-space-2);
        align-items: stretch;
      }
      label {
        display: flex;
        align-items: center;
        gap: var(--kanonis-space-2);
        padding: var(--kanonis-space-2);
        border-radius: var(--kanonis-radius-sm);
        cursor: pointer;
      }
      label:hover {
        background: var(--kanonis-color-bg-hover);
      }
      input {
        accent-color: var(--kanonis-color-accent-primary);
      }
    `,
    ]; }
    toggle(key, visible) {
        this.columns = this.columns.map((column) => column.key === key ? { ...column, visible } : column);
        this.emit('kanonis-columns-change', this.columns);
    }
    render() {
        return b `<section class="surface" aria-label=${this.label}>
      ${this.columns.map((column) => b `<label><input type="checkbox" .checked=${column.visible !== false} @change=${(event) => this.toggle(column.key, event.target.checked)} />${column.label}</label>`)}
    </section>`;
    }
}
__decorate([
    n({ attribute: false })
], KanonisColumnManager.prototype, "columns", void 0);
__decorate([
    n()
], KanonisColumnManager.prototype, "label", void 0);

class KanonisCombobox extends KanonisElement {
    constructor() {
        super(...arguments);
        this.label = '';
        this.value = '';
        this.placeholder = 'Choose an option';
        this.options = [];
        this.disabled = false;
        this.open = false;
        this.activeIndex = -1;
    }
    static { this.styles = [
        foundationStyles,
        controlStyles,
        i$3 `
      :host {
        display: block;
        min-width: 0;
      }
      .field {
        display: grid;
        gap: var(--kanonis-space-1);
        position: relative;
      }
      .label {
        color: var(--kanonis-color-text-secondary);
        font-size: var(--kanonis-font-size-sm);
        font-weight: var(--kanonis-font-weight-semibold);
      }
      input {
        width: 100%;
        height: var(--kanonis-control-height-md);
        padding: 0 var(--kanonis-space-3);
      }
      [role='listbox'] {
        position: absolute;
        z-index: var(--kanonis-z-dropdown);
        inset: 100% 0 auto;
        max-height: 16rem;
        margin-top: var(--kanonis-space-1);
        overflow-y: auto;
        padding: var(--kanonis-space-1);
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-radius-md);
        background: var(--kanonis-color-bg-elevated);
        box-shadow: var(--kanonis-shadow-md);
      }
      [role='option'] {
        padding: var(--kanonis-space-2) var(--kanonis-space-3);
        border-radius: var(--kanonis-radius-sm);
        cursor: pointer;
      }
      [role='option']:hover,
      [role='option'][aria-selected='true'],
      [role='option'][data-active] {
        background: var(--kanonis-color-bg-selected);
      }
    `,
    ]; }
    filtered() {
        const query = this.value.trim().toLocaleLowerCase();
        return this.options.filter((option) => !query || option.label.toLocaleLowerCase().includes(query));
    }
    inputChanged(event) {
        this.value = event.target.value;
        this.open = true;
        this.activeIndex = this.filtered().length ? 0 : -1;
        this.emit('kanonis-combobox-input', { value: this.value });
    }
    keydown(event) {
        const options = this.filtered();
        if (event.key === 'Escape') {
            this.open = false;
            return;
        }
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            if (!options.length)
                return;
            const offset = event.key === 'ArrowDown' ? 1 : -1;
            this.activeIndex = (this.activeIndex + offset + options.length) % options.length;
            return;
        }
        if (event.key === 'Enter' && this.open && this.activeIndex >= 0) {
            event.preventDefault();
            const option = options[this.activeIndex];
            if (option)
                this.choose(option);
        }
    }
    choose(option) {
        if (option.disabled)
            return;
        this.value = option.label;
        this.open = false;
        this.emit('kanonis-change', { value: option.value });
    }
    render() {
        const options = this.filtered();
        return b `<label class="field"
      ><span class="label">${this.label}</span
      ><input
        role="combobox"
        aria-expanded=${this.open}
        aria-autocomplete="list"
        aria-activedescendant=${this.activeIndex >= 0 ? `combo-option-${this.activeIndex}` : A}
        .value=${this.value}
        placeholder=${this.placeholder}
        ?disabled=${this.disabled}
        @focus=${() => (this.open = true)}
        @input=${this.inputChanged}
        @keydown=${this.keydown}
      />${this.open ? b `<div role="listbox">${options.length ? options.map((option, index) => b `<div id=${`combo-option-${index}`} role="option" aria-selected=${option.label === this.value} ?data-active=${index === this.activeIndex} @mousedown=${(event) => event.preventDefault()} @click=${() => this.choose(option)}>${option.label}</div>`) : b `<span class="muted">No matches</span>`}</div>` : A}</label
    >`;
    }
}
__decorate([
    n()
], KanonisCombobox.prototype, "label", void 0);
__decorate([
    n()
], KanonisCombobox.prototype, "value", void 0);
__decorate([
    n()
], KanonisCombobox.prototype, "placeholder", void 0);
__decorate([
    n({ attribute: false })
], KanonisCombobox.prototype, "options", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisCombobox.prototype, "disabled", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisCombobox.prototype, "open", void 0);
__decorate([
    r()
], KanonisCombobox.prototype, "activeIndex", void 0);

/** Enterprise alias for the accessible, sortable data table foundation. */
class KanonisDataGrid extends KanonisDataTable {
}

class KanonisFilterBuilder extends KanonisElement {
    constructor() {
        super(...arguments);
        this.fields = [];
        this.rules = [];
        this.operators = [
            'contains',
            'equals',
            'starts with',
            'is empty',
        ];
        this.addLabel = 'Add filter';
        this.clearLabel = 'Clear filters';
    }
    static { this.styles = [foundationStyles, controlStyles, enterpriseSurface]; }
    emitChange() {
        this.emit('kanonis-filter-change', this.rules);
    }
    updateRule(index, patch) {
        this.rules = this.rules.map((rule, item) => (item === index ? { ...rule, ...patch } : rule));
        this.emitChange();
    }
    add() {
        const field = this.fields[0]?.key ?? '';
        this.rules = [...this.rules, { field, operator: this.operators[0] ?? 'contains', value: '' }];
        this.emitChange();
    }
    removeRule(index) {
        this.rules = this.rules.filter((_, item) => item !== index);
        this.emitChange();
    }
    clear() {
        this.rules = [];
        this.emitChange();
    }
    render() {
        return b `<section class="surface" aria-label="Filters">
      <div class="rules">
        ${this.rules.length
            ? this.rules.map((rule, index) => b `<div class="rule">
                    <select
                      aria-label="Filter field"
                      .value=${rule.field}
                      @change=${(event) => this.updateRule(index, { field: event.target.value })}
                    >
                      ${this.fields.map((field) => b `<option value=${field.key}>${field.label}</option>`)}
                    </select>
                    <select
                      aria-label="Filter operator"
                      .value=${rule.operator}
                      @change=${(event) => this.updateRule(index, { operator: event.target.value })}
                    >
                      ${this.operators.map((operator) => b `<option value=${operator}>${operator}</option>`)}
                    </select>
                    <input
                      aria-label="Filter value"
                      .value=${rule.value}
                      @input=${(event) => this.updateRule(index, { value: event.target.value })}
                    />
                    <button
                      type="button"
                      aria-label="Remove filter"
                      @click=${() => this.removeRule(index)}
                    >
                      ×
                    </button>
                  </div>`)
            : b `<span class="muted">No filters applied</span>`}
      </div>
      <button type="button" @click=${this.add}>${this.addLabel}</button>
      ${this.rules.length ? b `<button type="button" @click=${this.clear}>${this.clearLabel}</button>` : A}
    </section>`;
    }
}
__decorate([
    n({ attribute: false })
], KanonisFilterBuilder.prototype, "fields", void 0);
__decorate([
    n({ attribute: false })
], KanonisFilterBuilder.prototype, "rules", void 0);
__decorate([
    n({ attribute: false })
], KanonisFilterBuilder.prototype, "operators", void 0);
__decorate([
    n()
], KanonisFilterBuilder.prototype, "addLabel", void 0);
__decorate([
    n()
], KanonisFilterBuilder.prototype, "clearLabel", void 0);

class KanonisSavedView extends KanonisElement {
    constructor() {
        super(...arguments);
        this.views = [];
        this.current = '';
        this.saveLabel = 'Save view';
        this.deleteLabel = 'Delete view';
    }
    static { this.styles = [
        foundationStyles,
        enterpriseSurface,
        i$3 `
      .surface {
        flex-wrap: wrap;
      }
      select {
        min-height: var(--kanonis-control-height-sm);
        min-width: 12rem;
        padding: 0 var(--kanonis-space-3);
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-radius-md);
        background: var(--kanonis-color-bg-surface-subtle);
        color: var(--kanonis-color-text-primary);
      }
    `,
    ]; }
    select(event) {
        this.current = event.target.value;
        this.emit('kanonis-view-change', { id: this.current });
    }
    render() {
        return b `<section class="surface" aria-label="Saved views">
      <select .value=${this.current} @change=${this.select}>
        <option value="">Choose a view</option>
        ${this.views.map((view) => b `<option value=${view.id}>${view.label}</option>`)}
      </select>
      <button type="button" @click=${() => this.emit('kanonis-view-save', undefined)}>
        ${this.saveLabel}
      </button>
      ${this.current ? b `<button type="button" @click=${() => this.emit('kanonis-view-delete', { id: this.current })}>${this.deleteLabel}</button>` : A}
    </section>`;
    }
}
__decorate([
    n({ attribute: false })
], KanonisSavedView.prototype, "views", void 0);
__decorate([
    n()
], KanonisSavedView.prototype, "current", void 0);
__decorate([
    n()
], KanonisSavedView.prototype, "saveLabel", void 0);
__decorate([
    n()
], KanonisSavedView.prototype, "deleteLabel", void 0);

class KanonisValidationSummary extends KanonisElement {
    constructor() {
        super(...arguments);
        this.errors = [];
        this.heading = 'Please correct these errors';
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: block;
        padding: var(--kanonis-space-4);
        border: 1px solid var(--kanonis-color-danger);
        border-radius: var(--kanonis-radius-md);
        background: var(--kanonis-color-danger-soft);
        color: var(--kanonis-color-text-primary);
      }
      h2 {
        margin: 0 0 var(--kanonis-space-2);
        font-size: var(--kanonis-font-size-lg);
      }
      ul {
        margin: 0;
        padding-left: var(--kanonis-space-5);
      }
      a {
        color: inherit;
      }
    `,
    ]; }
    render() {
        return this.errors.length
            ? b `<section role="alert" aria-labelledby="validation-heading">
          <h2 id="validation-heading">${this.heading}</h2>
          <ul>
            ${this.errors.map((error) => b `<li><a href=${`#${error.id}`}>${error.message}</a></li>`)}
          </ul>
        </section>`
            : A;
    }
}
__decorate([
    n({ attribute: false })
], KanonisValidationSummary.prototype, "errors", void 0);
__decorate([
    n()
], KanonisValidationSummary.prototype, "heading", void 0);

class KanonisViewToolbar extends KanonisElement {
    constructor() {
        super(...arguments);
        this.query = '';
        this.placeholder = 'Search records';
        this.label = 'View toolbar';
    }
    static { this.styles = [
        foundationStyles,
        enterpriseSurface,
        i$3 `
      .surface {
        flex-wrap: wrap;
      }
      .query {
        min-width: 12rem;
        flex: 1 1 16rem;
      }
      input {
        width: 100%;
        min-height: var(--kanonis-control-height-sm);
        padding: 0 var(--kanonis-space-3);
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-radius-md);
        background: var(--kanonis-color-bg-surface-subtle);
        color: var(--kanonis-color-text-primary);
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--kanonis-space-2);
      }
    `,
    ]; }
    updateQuery(event) {
        this.query = event.target.value;
        this.emit('kanonis-query-change', { query: this.query });
    }
    render() {
        return b `<section class="surface" aria-label=${this.label}>
      <label class="query"
        ><span class="kanonis-visually-hidden">${this.placeholder}</span
        ><input
          type="search"
          .value=${this.query}
          placeholder=${this.placeholder}
          @input=${this.updateQuery}
      /></label>
      <div class="actions"><slot></slot><slot name="actions"></slot></div>
    </section>`;
    }
}
__decorate([
    n()
], KanonisViewToolbar.prototype, "query", void 0);
__decorate([
    n()
], KanonisViewToolbar.prototype, "placeholder", void 0);
__decorate([
    n()
], KanonisViewToolbar.prototype, "label", void 0);

defineComponent('kanonis-data-grid', KanonisDataGrid);

defineComponent('kanonis-filter-builder', KanonisFilterBuilder);

defineComponent('kanonis-view-toolbar', KanonisViewToolbar);

defineComponent('kanonis-column-manager', KanonisColumnManager);

defineComponent('kanonis-bulk-actions', KanonisBulkActions);

defineComponent('kanonis-saved-view', KanonisSavedView);

defineComponent('kanonis-combobox', KanonisCombobox);

defineComponent('kanonis-validation-summary', KanonisValidationSummary);

class KanonisAlert extends KanonisElement {
    constructor() {
        super(...arguments);
        this.tone = 'info';
        this.heading = '';
        this.dismissible = false;
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: block;
      }
      .alert {
        --alert-accent: var(--kanonis-color-info);
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) auto;
        gap: var(--kanonis-space-3);
        align-items: start;
        padding: 0.875rem var(--kanonis-space-4);
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-radius-lg);
        background:
          linear-gradient(
            90deg,
            color-mix(in srgb, var(--alert-accent) 8%, transparent),
            transparent 34%
          ),
          var(--kanonis-gradient-surface, var(--kanonis-color-bg-surface));
        color: var(--kanonis-color-text-secondary);
        font-size: var(--kanonis-font-size-md);
        box-shadow:
          inset 3px 0 var(--alert-accent),
          var(--kanonis-shadow-sm);
      }
      :host([tone='info']) .alert,
      :host([tone='accent']) .alert {
        --alert-accent: var(--kanonis-color-info);
        border-color: color-mix(in srgb, var(--kanonis-color-info) 24%, var(--kanonis-color-border-default));
      }
      :host([tone='success']) .alert {
        --alert-accent: var(--kanonis-color-success);
        border-color: color-mix(
          in srgb,
          var(--kanonis-color-success) 24%,
          var(--kanonis-color-border-default)
        );
      }
      :host([tone='warning']) .alert {
        --alert-accent: var(--kanonis-color-warning);
        border-color: color-mix(
          in srgb,
          var(--kanonis-color-warning) 24%,
          var(--kanonis-color-border-default)
        );
      }
      :host([tone='danger']) .alert {
        --alert-accent: var(--kanonis-color-danger);
        border-color: color-mix(
          in srgb,
          var(--kanonis-color-danger) 24%,
          var(--kanonis-color-border-default)
        );
      }
      .title {
        display: block;
        color: var(--kanonis-color-text-primary);
        font-weight: var(--kanonis-font-weight-semibold);
        letter-spacing: -0.01em;
      }
      .message {
        margin-top: var(--kanonis-space-1);
      }
      button {
        width: 1.75rem;
        height: 1.75rem;
        border: 0;
        border-radius: var(--kanonis-radius-sm);
        background: transparent;
        color: var(--kanonis-color-text-secondary);
        cursor: pointer;
      }
      button:hover {
        background: color-mix(in srgb, var(--kanonis-color-text-primary) 8%, transparent);
      }
    `,
    ]; }
    dismiss() {
        this.emit('kanonis-dismiss', {});
        this.remove();
    }
    render() {
        return b `<div
      class="alert"
      part="alert"
      role=${this.tone === 'danger' || this.tone === 'warning' ? 'alert' : 'status'}
    >
      <slot name="icon"></slot>
      <div>
        <span class="title">${this.heading}</span>
        <div class="message"><slot></slot></div>
      </div>
      ${this.dismissible ? b `<button type="button" aria-label="Dismiss" @click=${this.dismiss}>×</button>` : A}
    </div>`;
    }
}
__decorate([
    n({ reflect: true })
], KanonisAlert.prototype, "tone", void 0);
__decorate([
    n()
], KanonisAlert.prototype, "heading", void 0);
__decorate([
    n({ type: Boolean })
], KanonisAlert.prototype, "dismissible", void 0);

class KanonisEmptyState extends KanonisElement {
    constructor() {
        super(...arguments);
        this.heading = 'Nothing here yet';
        this.description = '';
    }
    static { this.styles = [
        foundationStyles,
        surfaceStyles,
        i$3 `
      :host {
        display: block;
      }
      .state {
        display: grid;
        place-items: center;
        gap: var(--kanonis-space-2);
        min-height: 12rem;
        padding: var(--kanonis-space-8);
        border-style: dashed;
        text-align: center;
      }
      .icon {
        display: grid;
        place-items: center;
        width: 3rem;
        height: 3rem;
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-radius-lg);
        background: var(--kanonis-gradient-elevated, var(--kanonis-color-bg-hover));
        color: var(--kanonis-color-accent-hover);
        box-shadow: var(--kanonis-shadow-control);
      }
      h2 {
        margin: var(--kanonis-space-2) 0 0;
        font-size: var(--kanonis-font-size-lg);
        letter-spacing: var(--kanonis-letter-spacing-tight);
      }
      p {
        max-width: 34rem;
        margin: 0;
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-sm);
      }
      .actions {
        margin-top: var(--kanonis-space-2);
      }
    `,
    ]; }
    render() {
        return b `<div class="state surface" part="state">
      <div class="icon" part="icon"><slot name="icon">◇</slot></div>
      <h2>${this.heading}</h2>
      ${this.description ? b `<p>${this.description}</p>` : A}
      <div class="actions"><slot name="actions"></slot></div>
    </div>`;
    }
}
__decorate([
    n()
], KanonisEmptyState.prototype, "heading", void 0);
__decorate([
    n()
], KanonisEmptyState.prototype, "description", void 0);

class KanonisLoadingState extends KanonisElement {
    constructor() {
        super(...arguments);
        this.label = 'Loading';
    }
    static { this.styles = [
        foundationStyles,
        surfaceStyles,
        spinnerStyles,
        i$3 `
      :host {
        display: block;
      }
      .state {
        display: grid;
        place-items: center;
        gap: var(--kanonis-space-3);
        min-height: 11rem;
        padding: var(--kanonis-space-8);
        text-align: center;
        color: var(--kanonis-color-text-muted);
      }
      .spinner {
        --kanonis-spinner-size: 1.75rem;
      }
    `,
    ]; }
    render() {
        return b `<div class="state surface" part="state" role="status" aria-live="polite">
      <span class="spinner" aria-hidden="true"></span><span>${this.label}</span>
    </div>`;
    }
}
__decorate([
    n()
], KanonisLoadingState.prototype, "label", void 0);

class KanonisSkeleton extends KanonisElement {
    constructor() {
        super(...arguments);
        this.shape = 'text';
        this.width = '100%';
        this.height = '1rem';
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: block;
        width: var(--skeleton-width, 100%);
      }
      .skeleton {
        display: block;
        width: 100%;
        height: var(--skeleton-height, 1rem);
        overflow: hidden;
        border-radius: var(--kanonis-radius-sm);
        background: linear-gradient(
          100deg,
          var(--kanonis-color-bg-sunken) 20%,
          var(--kanonis-color-bg-hover) 38%,
          var(--kanonis-color-bg-sunken) 56%
        );
        background-size: 220% 100%;
        animation: kanonis-skeleton var(--kanonis-duration-skeleton) var(--kanonis-ease-standard) infinite;
      }
      :host([shape='circle']) {
        width: var(--skeleton-width, 2.5rem);
      }
      :host([shape='circle']) .skeleton {
        height: var(--skeleton-height, var(--skeleton-width, 2.5rem));
        border-radius: 50%;
      }
      :host([shape='rectangle']) .skeleton {
        border-radius: var(--kanonis-radius-lg);
      }
      @keyframes kanonis-skeleton {
        to {
          background-position: -220% 0;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .skeleton {
          animation: none;
          background-position: 50% 0;
        }
      }
    `,
    ]; }
    updated() {
        this.style.setProperty('--skeleton-width', this.width);
        this.style.setProperty('--skeleton-height', this.height);
    }
    render() {
        return b `<span class="skeleton" part="skeleton" aria-hidden="true"></span>`;
    }
}
__decorate([
    n({ reflect: true })
], KanonisSkeleton.prototype, "shape", void 0);
__decorate([
    n()
], KanonisSkeleton.prototype, "width", void 0);
__decorate([
    n()
], KanonisSkeleton.prototype, "height", void 0);

class KanonisToastRegion extends KanonisElement {
    constructor() {
        super(...arguments);
        this.position = 'top-end';
        this.label = 'Notifications';
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        position: fixed;
        z-index: var(--kanonis-z-toast);
        top: var(--kanonis-space-4);
        right: var(--kanonis-space-4);
        display: grid;
        gap: var(--kanonis-space-3);
        max-height: calc(100dvh - 2 * var(--kanonis-space-4));
        overflow: auto;
        pointer-events: none;
      }
      ::slotted(kanonis-toast) {
        pointer-events: auto;
      }
      :host([position='top-start']) {
        right: auto;
        left: var(--kanonis-space-4);
      }
      :host([position='bottom-end']) {
        top: auto;
        bottom: var(--kanonis-space-4);
      }
      :host([position='bottom-start']) {
        top: auto;
        right: auto;
        bottom: var(--kanonis-space-4);
        left: var(--kanonis-space-4);
      }
      @media ${mediaCompact} {
        :host,
        :host([position]) {
          top: var(--kanonis-space-2);
          right: var(--kanonis-space-2);
          bottom: auto;
          left: var(--kanonis-space-2);
        }
      }
    `,
    ]; }
    render() {
        return b `<section part="region" aria-label=${this.label}><slot></slot></section>`;
    }
}
__decorate([
    n({ reflect: true })
], KanonisToastRegion.prototype, "position", void 0);
__decorate([
    n()
], KanonisToastRegion.prototype, "label", void 0);

class KanonisToast extends KanonisElement {
    constructor() {
        super(...arguments);
        this.open = true;
        this.tone = 'info';
        this.heading = '';
        this.duration = 5000;
        this.dismissible = true;
        this.closeLabel = 'Dismiss notification';
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: block;
      }
      :host(:not([open])) {
        display: none;
      }
      .toast {
        --toast-accent: var(--kanonis-color-info);
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        gap: var(--kanonis-space-3);
        width: min(24rem, calc(100vw - 2rem));
        padding: var(--kanonis-space-4);
        border: 1px solid var(--kanonis-color-border-default);
        border-left: 3px solid var(--toast-accent);
        border-radius: var(--kanonis-radius-lg);
        background: var(--kanonis-gradient-elevated, var(--kanonis-color-bg-elevated));
        color: var(--kanonis-color-text-secondary);
        box-shadow: var(--kanonis-shadow-lg);
      }
      :host([tone='success']) .toast {
        --toast-accent: var(--kanonis-color-success);
      }
      :host([tone='warning']) .toast {
        --toast-accent: var(--kanonis-color-warning);
      }
      :host([tone='danger']) .toast {
        --toast-accent: var(--kanonis-color-danger);
      }
      strong {
        display: block;
        margin-bottom: var(--kanonis-space-1);
        color: var(--kanonis-color-text-primary);
        font-size: var(--kanonis-font-size-md);
      }
      .message {
        font-size: var(--kanonis-font-size-sm);
      }
      .actions {
        margin-top: var(--kanonis-space-3);
      }
      button {
        display: grid;
        place-items: center;
        width: 1.75rem;
        height: 1.75rem;
        border: 0;
        border-radius: var(--kanonis-radius-sm);
        background: transparent;
        color: var(--kanonis-color-text-muted);
        cursor: pointer;
      }
      button:hover {
        background: var(--kanonis-color-bg-hover);
        color: var(--kanonis-color-text-primary);
      }
    `,
    ]; }
    disconnectedCallback() {
        this.clearTimer();
        super.disconnectedCallback();
    }
    close(reason = 'programmatic') {
        if (!this.open)
            return;
        this.open = false;
        this.clearTimer();
        this.emit('kanonis-toast-close', { reason });
    }
    clearTimer() {
        if (this.timer)
            clearTimeout(this.timer);
        this.timer = undefined;
    }
    schedule() {
        this.clearTimer();
        if (this.open && this.duration > 0)
            this.timer = setTimeout(() => this.close('timeout'), this.duration);
    }
    updated() {
        this.schedule();
    }
    render() {
        const urgent = this.tone === 'danger' || this.tone === 'warning';
        return b `<div
      class="toast"
      part="toast"
      role=${urgent ? 'alert' : 'status'}
      aria-live=${urgent ? 'assertive' : 'polite'}
      @mouseenter=${this.clearTimer}
      @mouseleave=${this.schedule}
    >
      <div>
        ${this.heading ? b `<strong>${this.heading}</strong>` : A}
        <div class="message"><slot></slot></div>
        <div class="actions"><slot name="actions"></slot></div>
      </div>
      ${this.dismissible
            ? b `<button
              type="button"
              aria-label=${this.closeLabel}
              @click=${() => this.close('dismiss')}
            >
              ×
            </button>`
            : A}
    </div>`;
    }
}
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisToast.prototype, "open", void 0);
__decorate([
    n({ reflect: true })
], KanonisToast.prototype, "tone", void 0);
__decorate([
    n()
], KanonisToast.prototype, "heading", void 0);
__decorate([
    n({ type: Number })
], KanonisToast.prototype, "duration", void 0);
__decorate([
    n({ type: Boolean })
], KanonisToast.prototype, "dismissible", void 0);
__decorate([
    n({ attribute: 'close-label' })
], KanonisToast.prototype, "closeLabel", void 0);

defineComponent('kanonis-alert', KanonisAlert);

defineComponent('kanonis-empty-state', KanonisEmptyState);

defineComponent('kanonis-loading-state', KanonisLoadingState);

defineComponent('kanonis-progress', KanonisProgress);

defineComponent('kanonis-skeleton', KanonisSkeleton);

defineComponent('kanonis-toast', KanonisToast);

defineComponent('kanonis-toast-region', KanonisToastRegion);

const fieldSpecificStyles = i$3 `
  :host {
    display: block;
    min-width: 0;
  }
  .control-wrap {
    position: relative;
    display: flex;
    align-items: center;
  }
  .control-wrap > input,
  .control-wrap > select {
    width: 100%;
  }
  input,
  select {
    height: var(--kanonis-control-height-md);
    padding: 0 var(--kanonis-space-3);
    font-size: var(--kanonis-font-size-md);
  }
  :host([size='small']) input,
  :host([size='small']) select {
    height: var(--kanonis-control-height-sm);
    font-size: var(--kanonis-font-size-sm);
  }
  :host([size='large']) input,
  :host([size='large']) select {
    height: var(--kanonis-control-height-lg);
    font-size: var(--kanonis-font-size-lg);
  }
  input::placeholder {
    color: var(--kanonis-color-text-muted);
  }
  .invalid {
    border-color: var(--kanonis-color-danger) !important;
  }
  .prefix,
  .suffix {
    position: absolute;
    display: inline-flex;
    color: var(--kanonis-color-text-muted);
    pointer-events: none;
  }
  .prefix {
    left: var(--kanonis-space-3);
  }
  .suffix {
    right: var(--kanonis-space-3);
  }
  .has-prefix {
    padding-left: calc(var(--kanonis-space-3) + var(--kanonis-icon-md) + var(--kanonis-space-2));
  }
  .has-suffix {
    padding-right: calc(var(--kanonis-space-3) + var(--kanonis-icon-md) + var(--kanonis-space-2));
  }
  ::slotted([slot='prefix']),
  ::slotted([slot='suffix']) {
    width: var(--kanonis-icon-md);
    height: var(--kanonis-icon-md);
  }
`;

class KanonisCheckbox extends KanonisElement {
    static { this.formAssociated = true; }
    static { this.styles = [
        formFoundationStyles,
        i$3 `
      :host {
        display: inline-flex;
      }
      .wrap {
        display: inline-grid;
        grid-template-columns: 1.125rem minmax(0, 1fr);
        gap: var(--kanonis-space-2);
        align-items: start;
        color: var(--kanonis-color-text-primary);
        font-size: var(--kanonis-font-size-md);
        cursor: pointer;
      }
      .box {
        display: grid;
        place-items: center;
        width: 1.125rem;
        height: 1.125rem;
        margin-top: 0.1rem;
        border: 1px solid var(--kanonis-color-border-strong);
        border-radius: var(--kanonis-radius-sm);
        background: var(--kanonis-color-bg-surface);
        color: var(--kanonis-color-text-inverse);
        transition:
          background var(--kanonis-duration-fast),
          border-color var(--kanonis-duration-fast);
      }
      input {
        position: absolute;
        opacity: 0;
        pointer-events: none;
      }
      .checked {
        background: var(--kanonis-color-accent-primary);
        border-color: var(--kanonis-color-accent-primary);
      }
      .mark {
        font-size: 0.75rem;
        line-height: 1;
      }
      .help {
        grid-column: 2;
      }
      .disabled {
        cursor: not-allowed;
        opacity: 0.5;
      }
    `,
    ]; }
    constructor() {
        super();
        this.name = '';
        this.value = 'on';
        this.checked = false;
        this.indeterminate = false;
        this.disabled = false;
        this.required = false;
        this.helpText = '';
        this.internals = this.attachInternals();
    }
    formDisabledCallback(disabled) {
        this.disabled = disabled;
    }
    formResetCallback() {
        this.checked = this.hasAttribute('checked');
        this.syncForm();
    }
    syncForm() {
        this.internals.setFormValue(this.checked && !this.disabled ? this.value : null);
        this.internals.setValidity(this.required && !this.checked ? { valueMissing: true } : {}, this.required && !this.checked ? 'Select this option' : '');
    }
    toggle() {
        this.checked = !this.checked;
        this.indeterminate = false;
        this.syncForm();
        this.emit('kanonis-change', { checked: this.checked, value: this.value });
    }
    keydown(event) {
        if (event.key === ' ') {
            event.preventDefault();
            this.toggle();
        }
    }
    updated() {
        this.syncForm();
    }
    render() {
        return b `<label
      class="wrap ${this.disabled ? 'disabled' : ''}"
      @click=${(event) => {
            event.preventDefault();
            if (!this.disabled)
                this.toggle();
        }}
      ><input
        type="checkbox"
        .checked=${this.checked}
        ?disabled=${this.disabled}
        tabindex="-1"
      /><span
        class="box ${this.checked || this.indeterminate ? 'checked' : ''}"
        part="control"
        role="checkbox"
        tabindex=${this.disabled ? -1 : 0}
        aria-labelledby="label"
        aria-checked=${this.indeterminate ? 'mixed' : String(this.checked)}
        aria-disabled=${String(this.disabled)}
        @keydown=${this.keydown}
        ><span class="mark" aria-hidden="true"
          >${this.indeterminate ? '−' : this.checked ? '✓' : ''}</span
        ></span
      ><span id="label" part="label"><slot></slot></span
      >${this.helpText ? b `<span class="help">${this.helpText}</span>` : A}</label
    >`;
    }
}
__decorate([
    n()
], KanonisCheckbox.prototype, "name", void 0);
__decorate([
    n()
], KanonisCheckbox.prototype, "value", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisCheckbox.prototype, "checked", void 0);
__decorate([
    n({ type: Boolean })
], KanonisCheckbox.prototype, "indeterminate", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisCheckbox.prototype, "disabled", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisCheckbox.prototype, "required", void 0);
__decorate([
    n()
], KanonisCheckbox.prototype, "helpText", void 0);

class KanonisFormField extends KanonisElement {
    constructor() {
        super(...arguments);
        this.label = '';
        this.helpText = '';
        this.error = '';
        this.required = false;
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: grid;
        gap: var(--kanonis-space-2);
      }
      .label {
        color: var(--kanonis-color-text-secondary);
        font-size: var(--kanonis-font-size-sm);
        font-weight: var(--kanonis-font-weight-semibold);
        cursor: default;
      }
      .help {
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-xs);
      }
      .error {
        color: var(--kanonis-color-danger);
        font-size: var(--kanonis-font-size-xs);
      }
    `,
    ]; }
    focusControl() {
        this.querySelector('kanonis-input,kanonis-select,kanonis-checkbox,input,select,textarea')?.focus();
    }
    render() {
        return b `<span class="label" part="label" @click=${this.focusControl}
        ><slot name="label">${this.label}</slot
        >${this.required ? b ` <span aria-hidden="true">*</span>` : A}</span
      ><slot></slot
      >${this.error ? b `<span class="error" part="error">${this.error}</span>` : this.helpText ? b `<span class="help" part="help">${this.helpText}</span>` : A}`;
    }
}
__decorate([
    n()
], KanonisFormField.prototype, "label", void 0);
__decorate([
    n()
], KanonisFormField.prototype, "helpText", void 0);
__decorate([
    n()
], KanonisFormField.prototype, "error", void 0);
__decorate([
    n({ type: Boolean })
], KanonisFormField.prototype, "required", void 0);

class KanonisInput extends KanonisElement {
    static { this.formAssociated = true; }
    static { this.styles = [formFoundationStyles, fieldSpecificStyles]; }
    constructor() {
        super();
        this.label = '';
        this.name = '';
        this.value = '';
        this.type = 'text';
        this.placeholder = '';
        this.autocomplete = '';
        this.disabled = false;
        this.required = false;
        this.readonly = false;
        this.helpText = '';
        this.error = '';
        this.size = 'medium';
        this.internals = this.attachInternals();
    }
    focus(options) {
        this.control?.focus(options);
    }
    formDisabledCallback(disabled) {
        this.disabled = disabled;
    }
    formResetCallback() {
        this.value = this.getAttribute('value') ?? '';
        this.syncForm();
    }
    checkValidity() {
        return this.control?.checkValidity() ?? true;
    }
    reportValidity() {
        return this.control?.reportValidity() ?? true;
    }
    syncForm() {
        this.internals.setFormValue(this.disabled ? null : this.value);
        if (this.control) {
            const validity = this.control.validity;
            this.internals.setValidity(validity, validity.valid ? '' : this.control.validationMessage, this.control);
        }
    }
    onInput(event) {
        this.value = event.target.value;
        this.syncForm();
        this.emit('kanonis-input', { value: this.value });
    }
    onChange() {
        this.syncForm();
        this.emit('kanonis-change', { value: this.value });
    }
    updated() {
        this.syncForm();
    }
    render() {
        const helpId = 'help', errorId = 'error', described = this.error ? errorId : this.helpText ? helpId : A;
        return b `<label class="field"
      ><span class="label" part="label"
        >${this.label}${this.required ? b ` <span class="required" aria-hidden="true">*</span>` : A}</span
      ><span class="control-wrap"
        ><span class="prefix"><slot name="prefix"></slot></span
        ><input
          part="control"
          class="control ${this.querySelector('[slot=prefix]') ? 'has-prefix' : ''} ${this.querySelector('[slot=suffix]') ? 'has-suffix' : ''} ${this.error ? 'invalid' : ''}"
          .value=${this.value}
          type=${this.type}
          name=${this.name}
          placeholder=${this.placeholder}
          autocomplete=${this.autocomplete || A}
          ?disabled=${this.disabled}
          ?required=${this.required}
          ?readonly=${this.readonly}
          minlength=${this.minlength ?? A}
          maxlength=${this.maxlength ?? A}
          aria-invalid=${this.error ? 'true' : 'false'}
          aria-describedby=${described}
          @input=${this.onInput}
          @change=${this.onChange} /><span class="suffix"><slot name="suffix"></slot></span></span
      >${this.error ? b `<p id=${errorId} class="error" part="error">${this.error}</p>` : this.helpText ? b `<p id=${helpId} class="help" part="help">${this.helpText}</p>` : A}</label
    >`;
    }
}
__decorate([
    e('input')
], KanonisInput.prototype, "control", void 0);
__decorate([
    n()
], KanonisInput.prototype, "label", void 0);
__decorate([
    n()
], KanonisInput.prototype, "name", void 0);
__decorate([
    n()
], KanonisInput.prototype, "value", void 0);
__decorate([
    n()
], KanonisInput.prototype, "type", void 0);
__decorate([
    n()
], KanonisInput.prototype, "placeholder", void 0);
__decorate([
    n()
], KanonisInput.prototype, "autocomplete", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisInput.prototype, "disabled", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisInput.prototype, "required", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisInput.prototype, "readonly", void 0);
__decorate([
    n({ type: Number })
], KanonisInput.prototype, "minlength", void 0);
__decorate([
    n({ type: Number })
], KanonisInput.prototype, "maxlength", void 0);
__decorate([
    n()
], KanonisInput.prototype, "helpText", void 0);
__decorate([
    n()
], KanonisInput.prototype, "error", void 0);
__decorate([
    n({ reflect: true })
], KanonisInput.prototype, "size", void 0);

class KanonisSearchInput extends KanonisInput {
    constructor() {
        super(...arguments);
        this.type = 'search';
        this.clearLabel = 'Clear search';
    }
    clear() {
        this.value = '';
        this.syncForm();
        this.emit('kanonis-input', { value: '' });
        this.emit('kanonis-change', { value: '' });
        this.focus();
    }
    render() {
        return b `<label class="field"
      ><span class="label" part="label">${this.label}</span
      ><span class="control-wrap"
        ><span class="prefix" aria-hidden="true"><slot name="prefix">⌕</slot></span
        ><input
          part="control"
          class="control has-prefix has-suffix ${this.error ? 'invalid' : ''}"
          .value=${this.value}
          type="search"
          name=${this.name}
          placeholder=${this.placeholder}
          ?disabled=${this.disabled}
          ?required=${this.required}
          aria-label=${this.label || this.placeholder}
          @input=${(event) => this.onSearchInput(event)}
          @change=${() => this.onSearchChange()}
        /><button
          class="clear"
          type="button"
          ?hidden=${!this.value}
          aria-label=${this.clearLabel}
          @click=${this.clear}
        >
          ×
        </button></span
      >${this.error ? b `<p class="error" part="error">${this.error}</p>` : this.helpText ? b `<p class="help" part="help">${this.helpText}</p>` : A}</label
    >`;
    }
    onSearchInput(event) {
        this.value = event.target.value;
        this.syncForm();
        this.emit('kanonis-input', { value: this.value });
    }
    onSearchChange() {
        this.syncForm();
        this.emit('kanonis-change', { value: this.value });
    }
    static { this.styles = [
        KanonisInput.styles,
        i$3 `
      .clear {
        position: absolute;
        right: var(--kanonis-space-2);
        display: grid;
        place-items: center;
        width: 1.75rem;
        height: 1.75rem;
        border: 0;
        border-radius: var(--kanonis-radius-sm);
        background: transparent;
        color: var(--kanonis-color-text-muted);
        cursor: pointer;
      }
      .clear:hover {
        background: var(--kanonis-color-bg-hover);
        color: var(--kanonis-color-text-primary);
      }
      .clear[hidden] {
        display: none;
      }
    `,
    ]; }
}
__decorate([
    n({ attribute: 'clear-label' })
], KanonisSearchInput.prototype, "clearLabel", void 0);

class KanonisSelect extends KanonisElement {
    static { this.formAssociated = true; }
    static { this.styles = [
        formFoundationStyles,
        fieldSpecificStyles,
        i$3 `
      select {
        appearance: none;
        padding-right: 2.25rem;
      }
      .chevron {
        position: absolute;
        right: var(--kanonis-space-3);
        pointer-events: none;
        color: var(--kanonis-color-text-muted);
      }
    `,
    ]; }
    constructor() {
        super();
        this.label = '';
        this.name = '';
        this.value = '';
        this.placeholder = '';
        this.options = [];
        this.disabled = false;
        this.required = false;
        this.helpText = '';
        this.error = '';
        this.size = 'medium';
        this.internals = this.attachInternals();
    }
    focus(options) {
        this.control?.focus(options);
    }
    formDisabledCallback(disabled) {
        this.disabled = disabled;
    }
    formResetCallback() {
        this.value = this.getAttribute('value') ?? '';
        this.syncForm();
    }
    updated() {
        this.syncForm();
    }
    syncForm() {
        this.internals.setFormValue(this.disabled ? null : this.value);
        if (this.control)
            this.internals.setValidity(this.control.validity, this.control.validationMessage, this.control);
    }
    changed(event) {
        this.value = event.target.value;
        this.syncForm();
        this.emit('kanonis-change', { value: this.value });
    }
    render() {
        return b `<label class="field"
      ><span class="label" part="label"
        >${this.label}${this.required ? b ` <span class="required">*</span>` : A}</span
      ><span class="control-wrap"
        ><select
          part="control"
          class="control ${this.error ? 'invalid' : ''}"
          .value=${this.value}
          name=${this.name}
          ?disabled=${this.disabled}
          ?required=${this.required}
          aria-invalid=${this.error ? 'true' : 'false'}
          @change=${this.changed}
        >
          ${this.placeholder ? b `<option value="" disabled>${this.placeholder}</option>` : A}${this.options.map((option) => b `<option value=${option.value} ?disabled=${option.disabled} ?selected=${option.value === this.value}>${option.label}</option>`)}</select
        ><span class="chevron" aria-hidden="true">⌄</span></span
      >${this.error ? b `<p class="error" part="error">${this.error}</p>` : this.helpText ? b `<p class="help" part="help">${this.helpText}</p>` : A}</label
    >`;
    }
}
__decorate([
    e('select')
], KanonisSelect.prototype, "control", void 0);
__decorate([
    n()
], KanonisSelect.prototype, "label", void 0);
__decorate([
    n()
], KanonisSelect.prototype, "name", void 0);
__decorate([
    n()
], KanonisSelect.prototype, "value", void 0);
__decorate([
    n()
], KanonisSelect.prototype, "placeholder", void 0);
__decorate([
    n({ attribute: false })
], KanonisSelect.prototype, "options", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisSelect.prototype, "disabled", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisSelect.prototype, "required", void 0);
__decorate([
    n()
], KanonisSelect.prototype, "helpText", void 0);
__decorate([
    n()
], KanonisSelect.prototype, "error", void 0);
__decorate([
    n({ reflect: true })
], KanonisSelect.prototype, "size", void 0);

const feedback = (error, helpText) => error
    ? b `<p id="error" class="error" part="error">${error}</p>`
    : helpText
        ? b `<p id="help" class="help" part="help">${helpText}</p>`
        : A;

class KanonisRadio extends KanonisElement {
    constructor() {
        super(...arguments);
        this.value = '';
        this.checked = false;
        this.disabled = false;
        this.activate = () => {
            if (!this.disabled)
                this.emit('kanonis-radio-activate', { value: this.value });
        };
        this.keydown = (event) => {
            if (event.key !== ' ' && event.key !== 'Enter')
                return;
            event.preventDefault();
            this.activate();
        };
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: inline-grid;
        grid-template-columns: 1.125rem minmax(0, 1fr);
        gap: var(--kanonis-space-2);
        align-items: center;
        color: var(--kanonis-color-text-primary);
        cursor: pointer;
      }
      :host(:focus-visible) {
        outline: 2px solid var(--kanonis-color-focus);
        outline-offset: 3px;
        border-radius: var(--kanonis-radius-sm);
      }
      .circle {
        display: grid;
        place-items: center;
        width: 1.125rem;
        height: 1.125rem;
        border: 1px solid var(--kanonis-color-border-strong);
        border-radius: 50%;
        background: var(--kanonis-color-bg-surface);
      }
      .dot {
        width: 0.5625rem;
        height: 0.5625rem;
        border-radius: 50%;
        background: transparent;
      }
      :host([checked]) .circle {
        border-color: var(--kanonis-color-accent-primary);
      }
      :host([checked]) .dot {
        background: var(--kanonis-color-accent-primary);
      }
      :host([disabled]) {
        cursor: not-allowed;
        opacity: 0.5;
      }
    `,
    ]; }
    connectedCallback() {
        super.connectedCallback();
        this.addEventListener('click', this.activate);
        this.addEventListener('keydown', this.keydown);
    }
    disconnectedCallback() {
        this.removeEventListener('click', this.activate);
        this.removeEventListener('keydown', this.keydown);
        super.disconnectedCallback();
    }
    updated() {
        this.setAttribute('role', 'radio');
        this.setAttribute('aria-checked', String(this.checked));
        this.setAttribute('aria-disabled', String(this.disabled));
    }
    render() {
        return b `<span class="circle" part="control"><span class="dot"></span></span
      ><span part="label"><slot></slot></span>`;
    }
}
__decorate([
    n()
], KanonisRadio.prototype, "value", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisRadio.prototype, "checked", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisRadio.prototype, "disabled", void 0);

class KanonisRadioGroup extends KanonisElement {
    static { this.formAssociated = true; }
    static { this.styles = [
        formFoundationStyles,
        i$3 `
      :host {
        display: block;
      }
      .options {
        display: grid;
        gap: var(--kanonis-space-3);
      }
      .invalid {
        padding: var(--kanonis-space-2);
        border: 1px solid var(--kanonis-color-danger);
        border-radius: var(--kanonis-radius-md);
      }
    `,
    ]; }
    constructor() {
        super();
        this.radios = [];
        this.label = '';
        this.name = '';
        this.value = '';
        this.required = false;
        this.disabled = false;
        this.helpText = '';
        this.error = '';
        this.internals = this.attachInternals();
    }
    formDisabledCallback(disabled) {
        this.disabled = disabled;
    }
    formResetCallback() {
        this.value = this.getAttribute('value') ?? '';
        this.sync();
    }
    syncRadios() {
        this.radios = [...this.assignedRadios];
        if (!this.value)
            this.value = this.radios.find((radio) => radio.checked)?.value ?? '';
        this.sync();
    }
    sync() {
        const enabled = this.radios.filter((radio) => !radio.disabled && !this.disabled);
        this.radios.forEach((radio) => {
            radio.checked = radio.value === this.value;
            radio.tabIndex =
                !this.disabled &&
                    !radio.disabled &&
                    (radio.checked || (!this.value && radio === enabled[0]))
                    ? 0
                    : -1;
        });
        this.internals.setFormValue(this.disabled || !this.value ? null : this.value);
        const invalid = this.required && !this.value;
        this.internals.setValidity(invalid ? { valueMissing: true } : {}, invalid ? 'Choose an option' : '');
    }
    select(value, focus = false) {
        const radio = this.radios.find((item) => item.value === value);
        if (!radio || radio.disabled || this.disabled || value === this.value)
            return;
        this.value = value;
        this.sync();
        this.emit('kanonis-change', { value });
        if (focus)
            radio.focus();
    }
    activated(event) {
        this.select(event.detail.value);
    }
    keydown(event) {
        if (!['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'].includes(event.key))
            return;
        const enabled = this.radios.filter((radio) => !radio.disabled);
        if (!enabled.length)
            return;
        event.preventDefault();
        const current = Math.max(0, enabled.findIndex((radio) => radio.value === this.value));
        const direction = event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 1 : -1;
        this.select(enabled[(current + direction + enabled.length) % enabled.length].value, true);
    }
    updated() {
        this.sync();
    }
    render() {
        return b `<div class="field">
      <span id="label" class="label" part="label"
        >${this.label}${this.required ? b ` <span class="required" aria-hidden="true">*</span>` : A}</span
      >
      <div
        class="options ${this.error ? 'invalid' : ''}"
        part="options"
        role="radiogroup"
        aria-labelledby="label"
        aria-invalid=${this.error ? 'true' : 'false'}
        aria-disabled=${String(this.disabled)}
        @kanonis-radio-activate=${this.activated}
        @keydown=${this.keydown}
      >
        <slot @slotchange=${this.syncRadios}></slot>
      </div>
      ${feedback(this.error, this.helpText)}
    </div>`;
    }
}
__decorate([
    o({ selector: 'kanonis-radio' })
], KanonisRadioGroup.prototype, "assignedRadios", void 0);
__decorate([
    r()
], KanonisRadioGroup.prototype, "radios", void 0);
__decorate([
    n()
], KanonisRadioGroup.prototype, "label", void 0);
__decorate([
    n()
], KanonisRadioGroup.prototype, "name", void 0);
__decorate([
    n()
], KanonisRadioGroup.prototype, "value", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisRadioGroup.prototype, "required", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisRadioGroup.prototype, "disabled", void 0);
__decorate([
    n()
], KanonisRadioGroup.prototype, "helpText", void 0);
__decorate([
    n()
], KanonisRadioGroup.prototype, "error", void 0);

class KanonisRange extends KanonisElement {
    static { this.formAssociated = true; }
    static { this.styles = [
        formFoundationStyles,
        i$3 `
      :host {
        display: block;
      }
      .heading {
        display: flex;
        justify-content: space-between;
        gap: var(--kanonis-space-3);
      }
      output {
        color: var(--kanonis-color-text-primary);
        font-variant-numeric: tabular-nums;
      }
      input {
        width: 100%;
        height: var(--kanonis-control-height-md);
        margin: 0;
        accent-color: var(--kanonis-color-accent-primary);
        cursor: pointer;
      }
      input:disabled {
        cursor: not-allowed;
        opacity: 0.5;
      }
    `,
    ]; }
    constructor() {
        super();
        this.label = '';
        this.name = '';
        this.value = '0';
        this.min = 0;
        this.max = 100;
        this.step = 1;
        this.disabled = false;
        this.showValue = false;
        this.helpText = '';
        this.internals = this.attachInternals();
    }
    focus(options) {
        this.control?.focus(options);
    }
    formDisabledCallback(disabled) {
        this.disabled = disabled;
    }
    formResetCallback() {
        this.value = this.getAttribute('value') ?? String(this.min);
        this.syncForm();
    }
    syncForm() {
        this.internals.setFormValue(this.disabled ? null : this.value);
    }
    input(event) {
        this.value = event.target.value;
        this.syncForm();
        this.emit('kanonis-input', { value: this.value });
    }
    change() {
        this.emit('kanonis-change', { value: this.value });
    }
    updated() {
        this.syncForm();
    }
    render() {
        return b `<label class="field">
      <span class="heading"
        ><span class="label" part="label">${this.label}</span
        >${this.showValue ? b `<output>${this.value}</output>` : A}</span
      >
      <input
        part="control"
        type="range"
        .value=${this.value}
        min=${this.min}
        max=${this.max}
        step=${this.step}
        ?disabled=${this.disabled}
        @input=${this.input}
        @change=${this.change}
      />
      ${this.helpText ? b `<p class="help">${this.helpText}</p>` : A}
    </label>`;
    }
}
__decorate([
    e('input')
], KanonisRange.prototype, "control", void 0);
__decorate([
    n()
], KanonisRange.prototype, "label", void 0);
__decorate([
    n()
], KanonisRange.prototype, "name", void 0);
__decorate([
    n()
], KanonisRange.prototype, "value", void 0);
__decorate([
    n({ type: Number })
], KanonisRange.prototype, "min", void 0);
__decorate([
    n({ type: Number })
], KanonisRange.prototype, "max", void 0);
__decorate([
    n({ type: Number })
], KanonisRange.prototype, "step", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisRange.prototype, "disabled", void 0);
__decorate([
    n({ type: Boolean, attribute: 'show-value' })
], KanonisRange.prototype, "showValue", void 0);
__decorate([
    n()
], KanonisRange.prototype, "helpText", void 0);

class KanonisSwitch extends KanonisElement {
    static { this.formAssociated = true; }
    static { this.styles = [
        formFoundationStyles,
        i$3 `
      :host {
        display: inline-flex;
      }
      label {
        display: inline-grid;
        grid-template-columns: auto minmax(0, 1fr);
        gap: var(--kanonis-space-3);
        align-items: center;
        color: var(--kanonis-color-text-primary);
        cursor: pointer;
      }
      input {
        position: absolute;
        width: 1px;
        height: 1px;
        opacity: 0;
      }
      .track {
        position: relative;
        width: 2.5rem;
        height: 1.375rem;
        border: 1px solid var(--kanonis-color-border-strong);
        border-radius: var(--kanonis-radius-round);
        background: var(--kanonis-color-bg-sunken);
        transition:
          background var(--kanonis-duration-fast) var(--kanonis-ease-standard),
          border-color var(--kanonis-duration-fast) var(--kanonis-ease-standard);
      }
      .thumb {
        position: absolute;
        top: 0.1875rem;
        left: 0.1875rem;
        width: 0.875rem;
        height: 0.875rem;
        border-radius: 50%;
        background: var(--kanonis-color-text-muted);
        box-shadow: var(--kanonis-shadow-sm);
        transition:
          transform var(--kanonis-duration-fast) var(--kanonis-ease-emphasized),
          background var(--kanonis-duration-fast) var(--kanonis-ease-standard);
      }
      input:checked + .track {
        border-color: var(--kanonis-color-accent-primary);
        background: var(--kanonis-color-accent-primary);
      }
      input:checked + .track .thumb {
        transform: translateX(1.125rem);
        background: var(--kanonis-color-text-inverse);
      }
      input:focus-visible + .track {
        outline: 2px solid var(--kanonis-color-focus);
        outline-offset: 3px;
      }
      .text {
        display: grid;
        gap: 0.125rem;
      }
      .help {
        margin: 0;
      }
      :host([disabled]) label {
        cursor: not-allowed;
        opacity: 0.5;
      }
    `,
    ]; }
    constructor() {
        super();
        this.name = '';
        this.value = 'on';
        this.checked = false;
        this.disabled = false;
        this.required = false;
        this.helpText = '';
        this.internals = this.attachInternals();
    }
    focus(options) {
        this.control?.focus(options);
    }
    formDisabledCallback(disabled) {
        this.disabled = disabled;
    }
    formResetCallback() {
        this.checked = this.hasAttribute('checked');
        this.syncForm();
    }
    syncForm() {
        this.internals.setFormValue(this.checked && !this.disabled ? this.value : null);
        const invalid = this.required && !this.checked;
        this.internals.setValidity(invalid ? { valueMissing: true } : {}, invalid ? 'Enable this option' : '');
    }
    changed(event) {
        this.checked = event.target.checked;
        this.syncForm();
        this.emit('kanonis-change', { checked: this.checked, value: this.value });
    }
    updated() {
        this.syncForm();
    }
    render() {
        return b `<label>
      <input
        type="checkbox"
        .checked=${this.checked}
        ?disabled=${this.disabled}
        ?required=${this.required}
        @change=${this.changed}
      />
      <span class="track" part="control" aria-hidden="true"><span class="thumb"></span></span>
      <span class="text"
        ><span part="label"><slot></slot></span
        >${this.helpText ? b `<span class="help">${this.helpText}</span>` : A}</span
      >
    </label>`;
    }
}
__decorate([
    e('input')
], KanonisSwitch.prototype, "control", void 0);
__decorate([
    n()
], KanonisSwitch.prototype, "name", void 0);
__decorate([
    n()
], KanonisSwitch.prototype, "value", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisSwitch.prototype, "checked", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisSwitch.prototype, "disabled", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisSwitch.prototype, "required", void 0);
__decorate([
    n()
], KanonisSwitch.prototype, "helpText", void 0);

class KanonisTextarea extends KanonisElement {
    static { this.formAssociated = true; }
    static { this.styles = [
        formFoundationStyles,
        i$3 `
      :host {
        display: block;
        min-width: 0;
      }
      textarea {
        width: 100%;
        min-height: 6rem;
        padding: var(--kanonis-space-3);
        resize: vertical;
      }
      textarea::placeholder {
        color: var(--kanonis-color-text-muted);
      }
      .invalid {
        border-color: var(--kanonis-color-danger);
      }
    `,
    ]; }
    constructor() {
        super();
        this.label = '';
        this.name = '';
        this.value = '';
        this.placeholder = '';
        this.rows = 4;
        this.disabled = false;
        this.required = false;
        this.readonly = false;
        this.helpText = '';
        this.error = '';
        this.internals = this.attachInternals();
    }
    focus(options) {
        this.control?.focus(options);
    }
    formDisabledCallback(disabled) {
        this.disabled = disabled;
    }
    formResetCallback() {
        this.value = this.getAttribute('value') ?? '';
        this.syncForm();
    }
    checkValidity() {
        return this.control?.checkValidity() ?? true;
    }
    reportValidity() {
        return this.control?.reportValidity() ?? true;
    }
    syncForm() {
        this.internals.setFormValue(this.disabled ? null : this.value);
        if (!this.control)
            return;
        this.internals.setValidity(this.control.validity, this.control.validity.valid ? '' : this.control.validationMessage, this.control);
    }
    input(event) {
        this.value = event.target.value;
        this.syncForm();
        this.emit('kanonis-input', { value: this.value });
    }
    change() {
        this.syncForm();
        this.emit('kanonis-change', { value: this.value });
    }
    updated() {
        this.syncForm();
    }
    render() {
        const described = this.error ? 'error' : this.helpText ? 'help' : A;
        return b `<label class="field">
      <span class="label" part="label"
        >${this.label}${this.required ? b ` <span class="required" aria-hidden="true">*</span>` : A}</span
      >
      <textarea
        class="control ${this.error ? 'invalid' : ''}"
        part="control"
        .value=${this.value}
        name=${this.name}
        placeholder=${this.placeholder}
        rows=${this.rows}
        minlength=${this.minlength ?? A}
        maxlength=${this.maxlength ?? A}
        ?disabled=${this.disabled}
        ?required=${this.required}
        ?readonly=${this.readonly}
        aria-invalid=${this.error ? 'true' : 'false'}
        aria-describedby=${described}
        @input=${this.input}
        @change=${this.change}
      ></textarea>
      ${feedback(this.error, this.helpText)}
    </label>`;
    }
}
__decorate([
    e('textarea')
], KanonisTextarea.prototype, "control", void 0);
__decorate([
    n()
], KanonisTextarea.prototype, "label", void 0);
__decorate([
    n()
], KanonisTextarea.prototype, "name", void 0);
__decorate([
    n()
], KanonisTextarea.prototype, "value", void 0);
__decorate([
    n()
], KanonisTextarea.prototype, "placeholder", void 0);
__decorate([
    n({ type: Number })
], KanonisTextarea.prototype, "rows", void 0);
__decorate([
    n({ type: Number })
], KanonisTextarea.prototype, "minlength", void 0);
__decorate([
    n({ type: Number })
], KanonisTextarea.prototype, "maxlength", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisTextarea.prototype, "disabled", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisTextarea.prototype, "required", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisTextarea.prototype, "readonly", void 0);
__decorate([
    n()
], KanonisTextarea.prototype, "helpText", void 0);
__decorate([
    n()
], KanonisTextarea.prototype, "error", void 0);

defineComponent('kanonis-input', KanonisInput);

defineComponent('kanonis-search-input', KanonisSearchInput);

defineComponent('kanonis-select', KanonisSelect);

defineComponent('kanonis-checkbox', KanonisCheckbox);

defineComponent('kanonis-form-field', KanonisFormField);

defineComponent('kanonis-textarea', KanonisTextarea);

defineComponent('kanonis-switch', KanonisSwitch);

defineComponent('kanonis-range', KanonisRange);

defineComponent('kanonis-radio-group', KanonisRadioGroup);

defineComponent('kanonis-radio', KanonisRadio);

class KanonisDisclosure extends KanonisElement {
    constructor() {
        super(...arguments);
        this.summary = '';
        this.open = false;
        this.disabled = false;
    }
    static { this.styles = [
        foundationStyles,
        surfaceStyles,
        i$3 `
      :host {
        display: block;
      }
      details {
        overflow: clip;
      }
      summary {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        gap: var(--kanonis-space-3);
        align-items: center;
        min-height: var(--kanonis-control-height-lg);
        padding: var(--kanonis-space-3) var(--kanonis-space-4);
        color: var(--kanonis-color-text-primary);
        font-size: var(--kanonis-font-size-md);
        font-weight: var(--kanonis-font-weight-semibold);
        cursor: pointer;
        list-style: none;
      }
      summary::-webkit-details-marker {
        display: none;
      }
      summary:hover {
        background: var(--kanonis-color-bg-hover);
      }
      .chevron {
        color: var(--kanonis-color-text-muted);
        transition: transform var(--kanonis-duration-fast) var(--kanonis-ease-standard);
      }
      details[open] .chevron {
        transform: rotate(180deg);
      }
      .content {
        padding: 0 var(--kanonis-space-4) var(--kanonis-space-4);
        border-top: 1px solid var(--kanonis-color-border-subtle);
        color: var(--kanonis-color-text-secondary);
      }
      :host([disabled]) {
        opacity: 0.55;
      }
      :host([disabled]) summary {
        cursor: not-allowed;
      }
    `,
    ]; }
    beforeToggle(event) {
        if (!this.disabled)
            return;
        event.preventDefault();
    }
    toggled(event) {
        if (this.disabled)
            return;
        const open = event.currentTarget.open;
        if (open === this.open)
            return;
        this.open = open;
        this.emit('kanonis-disclosure-change', { open: this.open });
    }
    render() {
        return b `<details
      class="surface"
      part="details"
      .open=${this.open}
      @click=${this.beforeToggle}
      @toggle=${this.toggled}
    >
      <summary part="summary" aria-disabled=${String(this.disabled)}>
        <span><slot name="summary">${this.summary}</slot></span
        ><span class="chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="content" part="content"><slot></slot></div>
    </details>`;
    }
}
__decorate([
    n()
], KanonisDisclosure.prototype, "summary", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisDisclosure.prototype, "open", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisDisclosure.prototype, "disabled", void 0);

class KanonisTab extends KanonisElement {
    constructor() {
        super(...arguments);
        this.value = '';
        this.label = '';
        this.disabled = false;
        this.active = false;
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: block;
      }
    `,
    ]; }
    updated() {
        this.setAttribute('role', 'tabpanel');
        this.setAttribute('aria-label', this.label);
        this.tabIndex = 0;
        this.toggleAttribute('hidden', !this.active);
    }
    render() {
        return b `<div part="panel"><slot></slot></div>`;
    }
}
__decorate([
    n()
], KanonisTab.prototype, "value", void 0);
__decorate([
    n()
], KanonisTab.prototype, "label", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisTab.prototype, "disabled", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisTab.prototype, "active", void 0);

let tabsId = 0;
class KanonisTabs extends KanonisElement {
    constructor() {
        super(...arguments);
        this.value = '';
        this.label = 'Sections';
        this.tabs = [];
        this.instanceId = `kanonis-tabs-${++tabsId}`;
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: block;
        min-width: 0;
      }
      .tablist {
        display: flex;
        gap: var(--kanonis-space-1);
        max-width: 100%;
        padding: var(--kanonis-space-1);
        overflow-x: auto;
        border: 1px solid var(--kanonis-color-border-subtle);
        border-radius: var(--kanonis-radius-md);
        background: var(--kanonis-color-bg-sunken);
        scrollbar-width: thin;
      }
      button {
        flex: 0 0 auto;
        min-height: var(--kanonis-control-height-sm);
        padding: 0 var(--kanonis-space-3);
        border: 1px solid transparent;
        border-radius: var(--kanonis-radius-sm);
        background: transparent;
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-sm);
        font-weight: var(--kanonis-font-weight-semibold);
        cursor: pointer;
      }
      button:hover:not(:disabled) {
        background: var(--kanonis-color-bg-hover);
        color: var(--kanonis-color-text-primary);
      }
      button[aria-selected='true'] {
        border-color: var(--kanonis-color-border-default);
        background: var(--kanonis-gradient-surface, var(--kanonis-color-bg-surface));
        color: var(--kanonis-color-text-primary);
        box-shadow: var(--kanonis-shadow-control);
      }
      button:disabled {
        cursor: not-allowed;
        opacity: 0.5;
      }
      .panels {
        margin-top: var(--kanonis-space-4);
      }
    `,
    ]; }
    syncTabs() {
        this.tabs = [...this.assignedTabs];
        const enabled = this.tabs.filter((tab) => !tab.disabled);
        if (!enabled.some((tab) => tab.value === this.value))
            this.value = enabled[0]?.value ?? '';
        this.syncTabState();
    }
    syncTabState() {
        this.tabs.forEach((tab) => {
            tab.active = tab.value === this.value;
        });
    }
    updated(changed) {
        if (changed.has('value'))
            this.syncTabState();
    }
    select(tab, focus = false) {
        if (tab.disabled || tab.value === this.value)
            return;
        this.value = tab.value;
        this.emit('kanonis-tab-change', { value: tab.value });
        if (focus)
            void this.updateComplete.then(() => this.shadowRoot
                ?.querySelector(`button[data-value="${CSS.escape(tab.value)}"]`)
                ?.focus());
    }
    keydown(event) {
        const enabled = this.tabs.filter((tab) => !tab.disabled);
        if (!enabled.length)
            return;
        const current = Math.max(0, enabled.findIndex((tab) => tab.value === this.value));
        let next;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown')
            next = (current + 1) % enabled.length;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowUp')
            next = (current - 1 + enabled.length) % enabled.length;
        if (event.key === 'Home')
            next = 0;
        if (event.key === 'End')
            next = enabled.length - 1;
        if (next === undefined)
            return;
        event.preventDefault();
        this.select(enabled[next], true);
    }
    render() {
        return b `<div
        class="tablist"
        part="tablist"
        role="tablist"
        aria-label=${this.label}
        @keydown=${this.keydown}
      >
        ${this.tabs.map((tab, index) => b `<button
              id=${`${this.instanceId}-tab-${index}`}
              part="tab"
              type="button"
              role="tab"
              data-value=${tab.value}
              aria-selected=${String(tab.value === this.value)}
              tabindex=${tab.value === this.value ? 0 : -1}
              ?disabled=${tab.disabled}
              @click=${() => this.select(tab)}
            >
              ${tab.label}
            </button>`)}
      </div>
      <div class="panels" part="panels"><slot @slotchange=${this.syncTabs}></slot></div>`;
    }
}
__decorate([
    n({ reflect: true })
], KanonisTabs.prototype, "value", void 0);
__decorate([
    n()
], KanonisTabs.prototype, "label", void 0);
__decorate([
    o({ selector: 'kanonis-tab' })
], KanonisTabs.prototype, "assignedTabs", void 0);
__decorate([
    r()
], KanonisTabs.prototype, "tabs", void 0);

class KanonisThemeToggle extends KanonisElement {
    constructor() {
        super(...arguments);
        this.theme = 'dark';
        this.lightLabel = 'Switch to light theme';
        this.darkLabel = 'Switch to dark theme';
        this.storageKey = '';
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: inline-flex;
      }
      button {
        display: grid;
        place-items: center;
        width: var(--kanonis-control-height-md);
        height: var(--kanonis-control-height-md);
        padding: 0;
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-radius-md);
        background: var(--kanonis-gradient-surface, var(--kanonis-color-bg-surface));
        color: var(--kanonis-color-text-secondary);
        box-shadow: var(--kanonis-shadow-control);
        cursor: pointer;
        transition:
          background var(--kanonis-duration-fast) var(--kanonis-ease-standard),
          border-color var(--kanonis-duration-fast) var(--kanonis-ease-standard),
          color var(--kanonis-duration-fast) var(--kanonis-ease-standard),
          transform var(--kanonis-duration-fast) var(--kanonis-ease-standard);
      }
      button:hover {
        border-color: var(--kanonis-color-border-strong);
        background: var(--kanonis-color-bg-hover);
        color: var(--kanonis-color-text-primary);
        transform: translateY(-1px);
      }
      button:active {
        transform: translateY(1px);
      }
      .glyph {
        width: var(--kanonis-icon-md);
        height: var(--kanonis-icon-md);
        font-size: 1.05rem;
        line-height: 0.9;
      }
    `,
    ]; }
    connectedCallback() {
        super.connectedCallback();
        if (!this.storageKey)
            return;
        try {
            const stored = localStorage.getItem(this.storageKey);
            if (stored === 'light' || stored === 'dark')
                this.theme = stored;
        }
        catch {
            // Storage can be unavailable in privacy-restricted browsing contexts.
        }
    }
    updated(changed) {
        if (!changed.has('theme') && !changed.has('storageKey'))
            return;
        this.ownerDocument.documentElement.dataset['kanonisTheme'] = this.theme;
        if (!this.storageKey)
            return;
        try {
            localStorage.setItem(this.storageKey, this.theme);
        }
        catch {
            // Theme switching remains functional when persistence is unavailable.
        }
    }
    toggle() {
        this.theme = this.theme === 'dark' ? 'light' : 'dark';
        this.emit('kanonis-theme-change', { theme: this.theme });
    }
    render() {
        const label = this.theme === 'dark' ? this.lightLabel : this.darkLabel;
        return b `<button
      part="button"
      type="button"
      aria-label=${label}
      title=${label}
      @click=${this.toggle}
    >
      <span class="glyph" aria-hidden="true">${this.theme === 'dark' ? '☀' : '☾'}</span>
    </button>`;
    }
}
__decorate([
    n({ reflect: true })
], KanonisThemeToggle.prototype, "theme", void 0);
__decorate([
    n({ attribute: 'light-label' })
], KanonisThemeToggle.prototype, "lightLabel", void 0);
__decorate([
    n({ attribute: 'dark-label' })
], KanonisThemeToggle.prototype, "darkLabel", void 0);
__decorate([
    n({ attribute: 'storage-key' })
], KanonisThemeToggle.prototype, "storageKey", void 0);

defineComponent('kanonis-theme-toggle', KanonisThemeToggle);

defineComponent('kanonis-tabs', KanonisTabs);

defineComponent('kanonis-tab', KanonisTab);

defineComponent('kanonis-disclosure', KanonisDisclosure);

class KanonisContainer extends KanonisElement {
    constructor() {
        super(...arguments);
        this.size = 'normal';
        this.flush = false;
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: block;
        width: min(
          calc(100% - 2 * var(--kanonis-space-5)),
          var(--container, var(--kanonis-container-normal))
        );
        margin-inline: auto;
      }
      @media ${mediaCompact} {
        :host {
          width: min(
            calc(100% - 2 * var(--kanonis-space-4)),
            var(--container, var(--kanonis-container-normal))
          );
        }
      }
      :host([size='narrow']) {
        --container: var(--kanonis-container-narrow);
      }
      :host([size='wide']) {
        --container: var(--kanonis-container-wide);
      }
      :host([flush]) {
        width: 100%;
      }
    `,
    ]; }
    render() {
        return b `<slot></slot>`;
    }
}
__decorate([
    n({ reflect: true })
], KanonisContainer.prototype, "size", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisContainer.prototype, "flush", void 0);

class KanonisDetailSidebar extends KanonisElement {
    constructor() {
        super(...arguments);
        this.open = false;
        this.modal = false;
        this.heading = 'Details';
        this.closeLabel = 'Close details';
        this.returnFocus = null;
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        position: fixed;
        z-index: var(--kanonis-z-modal);
        inset: 0;
        display: block;
        visibility: hidden;
        pointer-events: none;
        transition: visibility 0s linear var(--kanonis-duration-normal);
      }
      :host([open]) {
        visibility: visible;
        transition-delay: 0s;
      }
      :host([open][modal]) {
        pointer-events: auto;
      }
      .backdrop {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        padding: 0;
        border: 0;
        background: color-mix(in srgb, var(--kanonis-color-bg-sunken) 38%, transparent);
        opacity: 0;
        pointer-events: none;
        cursor: default;
        transition: opacity var(--kanonis-duration-normal) var(--kanonis-ease-standard);
      }
      :host([open][modal]) .backdrop {
        opacity: 1;
        pointer-events: auto;
      }
      aside {
        position: absolute;
        inset: 0 0 0 auto;
        display: grid;
        grid-template-rows: auto auto minmax(0, 1fr) auto;
        width: min(var(--kanonis-detail-sidebar-width, 30rem), 100%);
        border-left: 1px solid var(--kanonis-color-border-default);
        outline: 0;
        background: var(--kanonis-color-bg-surface);
        box-shadow: var(--kanonis-shadow-lg);
        color: var(--kanonis-color-text-primary);
        pointer-events: auto;
        transform: translateX(100%);
        transition: transform var(--kanonis-duration-normal) var(--kanonis-ease-standard);
      }
      :host([open]) aside {
        transform: translateX(0);
      }
      header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: var(--kanonis-space-4);
        padding: var(--kanonis-space-6);
        border-bottom: 1px solid var(--kanonis-color-border-subtle);
      }
      h2 {
        margin: 0;
        font-size: var(--kanonis-font-size-xl);
        line-height: var(--kanonis-line-height-tight);
      }
      .close {
        display: grid;
        place-items: center;
        flex: 0 0 auto;
        width: 2.25rem;
        height: 2.25rem;
        padding: 0;
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-radius-md);
        background: var(--kanonis-color-bg-surface-subtle);
        color: var(--kanonis-color-text-muted);
        font: inherit;
        font-size: 1.375rem;
        line-height: 1;
        cursor: pointer;
      }
      .close:hover {
        border-color: var(--kanonis-color-border-strong);
        background: var(--kanonis-color-bg-hover);
        color: var(--kanonis-color-text-primary);
      }
      .summary {
        padding: var(--kanonis-space-5) var(--kanonis-space-6);
        border-bottom: 1px solid var(--kanonis-color-border-subtle);
        background: var(--kanonis-color-bg-surface-subtle);
      }
      .content {
        min-height: 0;
        padding: var(--kanonis-space-5) var(--kanonis-space-6);
        overflow: auto;
        overscroll-behavior: contain;
        scrollbar-gutter: stable;
      }
      footer {
        padding: var(--kanonis-space-4) var(--kanonis-space-6);
        border-top: 1px solid var(--kanonis-color-border-subtle);
        background: var(--kanonis-color-bg-surface-subtle);
      }
      @media ${mediaCompact} {
        aside {
          width: 100%;
        }
        header,
        .summary,
        .content,
        footer {
          padding-inline: var(--kanonis-space-4);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        :host,
        .backdrop,
        aside {
          transition: none;
        }
      }
    `,
    ]; }
    updated(changed) {
        if (!changed.has('open'))
            return;
        if (this.open) {
            this.returnFocus =
                this.ownerDocument.activeElement instanceof HTMLElement
                    ? this.ownerDocument.activeElement
                    : null;
            this.panel.focus({ preventScroll: true });
        }
        else {
            this.returnFocus?.focus({ preventScroll: true });
            this.returnFocus = null;
        }
    }
    close() {
        this.emit('kanonis-close', undefined);
    }
    handleKeydown(event) {
        if (event.key === 'Escape') {
            event.preventDefault();
            this.close();
            return;
        }
        if (event.key !== 'Tab' || !this.modal)
            return;
        const selector = 'button:not(:disabled),a[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex="-1"]),kanonis-button:not([disabled]),kanonis-icon-button:not([disabled]),kanonis-input:not([disabled]),kanonis-select:not([disabled]),kanonis-checkbox:not([disabled])';
        const focusable = [
            ...this.shadowRoot.querySelectorAll('.close'),
            ...this.querySelectorAll(selector),
        ].filter((element) => !element.hidden && element.getAttribute('aria-hidden') !== 'true');
        if (!focusable.length) {
            event.preventDefault();
            this.panel.focus();
            return;
        }
        const active = this.shadowRoot?.activeElement instanceof HTMLElement
            ? this.shadowRoot.activeElement
            : this.ownerDocument.activeElement;
        const index = focusable.indexOf(active);
        if (index < 0 ||
            (event.shiftKey && index === 0) ||
            (!event.shiftKey && index === focusable.length - 1)) {
            event.preventDefault();
            (event.shiftKey ? focusable.at(-1) : focusable[0])?.focus();
        }
    }
    render() {
        return b `<div aria-hidden=${this.open ? 'false' : 'true'} @keydown=${this.handleKeydown}>
      <button
        class="backdrop"
        type="button"
        tabindex="-1"
        aria-label=${this.closeLabel}
        @click=${this.close}
      ></button>
      <aside
        part="panel"
        role=${this.modal ? 'dialog' : 'complementary'}
        aria-modal=${this.modal ? 'true' : A}
        aria-labelledby=${this.heading ? 'detail-sidebar-title' : A}
        aria-label=${this.heading ? A : 'Details'}
        tabindex="-1"
      >
        <header part="header">
          <h2 id="detail-sidebar-title" part="heading">${this.heading}</h2>
          <button
            class="close"
            part="close-button"
            type="button"
            aria-label=${this.closeLabel}
            @click=${this.close}
          >
            ×
          </button>
        </header>
        <section class="summary" part="summary"><slot name="summary"></slot></section>
        <section class="content" part="content"><slot></slot></section>
        <footer part="footer"><slot name="footer"></slot></footer>
      </aside>
    </div>`;
    }
}
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisDetailSidebar.prototype, "open", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisDetailSidebar.prototype, "modal", void 0);
__decorate([
    n()
], KanonisDetailSidebar.prototype, "heading", void 0);
__decorate([
    n({ attribute: 'close-label' })
], KanonisDetailSidebar.prototype, "closeLabel", void 0);
__decorate([
    e('aside')
], KanonisDetailSidebar.prototype, "panel", void 0);

const gaps = i$3 `
  :host([gap='0']) {
    --gap: var(--kanonis-space-0);
  }
  :host([gap='1']) {
    --gap: var(--kanonis-space-1);
  }
  :host([gap='2']) {
    --gap: var(--kanonis-space-2);
  }
  :host([gap='3']) {
    --gap: var(--kanonis-space-3);
  }
  :host([gap='4']) {
    --gap: var(--kanonis-space-4);
  }
  :host([gap='5']) {
    --gap: var(--kanonis-space-5);
  }
  :host([gap='6']) {
    --gap: var(--kanonis-space-6);
  }
  :host([gap='8']) {
    --gap: var(--kanonis-space-8);
  }
`;
const paneFoundation = i$3 `
  :host {
    box-sizing: border-box;
    min-width: 0;
    min-height: 0;
  }
`;

class KanonisGrid extends KanonisElement {
    constructor() {
        super(...arguments);
        this.columns = '3';
        this.mediumColumns = '2';
        this.compactColumns = '1';
        this.gap = '4';
        this.responsive = true;
    }
    static { this.styles = [
        foundationStyles,
        gaps,
        i$3 `
      :host {
        display: grid;
        grid-template-columns: repeat(var(--columns, 3), minmax(0, 1fr));
        gap: var(--gap, var(--kanonis-space-4));
      }
      :host([columns='1']) {
        --columns: 1;
      }
      :host([columns='2']) {
        --columns: 2;
      }
      :host([columns='3']) {
        --columns: 3;
      }
      :host([columns='4']) {
        --columns: 4;
      }
      :host([columns='6']) {
        --columns: 6;
      }
      @media ${mediaExpanded} {
        :host([responsive]) {
          grid-template-columns: repeat(var(--medium-columns, 2), minmax(0, 1fr));
        }
      }
      @media ${mediaCompact} {
        :host([responsive]) {
          grid-template-columns: repeat(var(--compact-columns, 1), minmax(0, 1fr));
        }
      }
    `,
    ]; }
    updated(changed) {
        if (changed.has('mediumColumns'))
            this.style.setProperty('--medium-columns', this.mediumColumns);
        if (changed.has('compactColumns'))
            this.style.setProperty('--compact-columns', this.compactColumns);
    }
    render() {
        return b `<slot></slot>`;
    }
}
__decorate([
    n({ reflect: true })
], KanonisGrid.prototype, "columns", void 0);
__decorate([
    n({ reflect: true, attribute: 'medium-columns' })
], KanonisGrid.prototype, "mediumColumns", void 0);
__decorate([
    n({ reflect: true, attribute: 'compact-columns' })
], KanonisGrid.prototype, "compactColumns", void 0);
__decorate([
    n({ reflect: true })
], KanonisGrid.prototype, "gap", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisGrid.prototype, "responsive", void 0);

class KanonisInline extends KanonisElement {
    constructor() {
        super(...arguments);
        this.gap = '3';
        this.align = 'center';
        this.justify = 'start';
        this.wrap = true;
        this.collapseAtCompact = false;
    }
    static { this.styles = [
        foundationStyles,
        gaps,
        i$3 `
      :host {
        display: flex;
        align-items: center;
        gap: var(--gap, var(--kanonis-space-3));
        flex-wrap: wrap;
      }
      :host([align='start']) {
        align-items: flex-start;
      }
      :host([align='end']) {
        align-items: flex-end;
      }
      :host([justify='start']) {
        justify-content: flex-start;
      }
      :host([justify='center']) {
        justify-content: center;
      }
      :host([justify='end']) {
        justify-content: flex-end;
      }
      :host([justify='between']) {
        justify-content: space-between;
      }
      :host([wrap='false']) {
        flex-wrap: nowrap;
      }
      @media ${mediaCompact} {
        :host([collapse-at-compact]) {
          align-items: stretch;
          flex-direction: column;
        }
      }
    `,
    ]; }
    render() {
        return b `<slot></slot>`;
    }
}
__decorate([
    n({ reflect: true })
], KanonisInline.prototype, "gap", void 0);
__decorate([
    n({ reflect: true })
], KanonisInline.prototype, "align", void 0);
__decorate([
    n({ reflect: true })
], KanonisInline.prototype, "justify", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisInline.prototype, "wrap", void 0);
__decorate([
    n({ type: Boolean, reflect: true, attribute: 'collapse-at-compact' })
], KanonisInline.prototype, "collapseAtCompact", void 0);

class KanonisInspectorPane extends KanonisElement {
    constructor() {
        super(...arguments);
        this.collapsed = false;
    }
    static { this.styles = [
        foundationStyles,
        paneFoundation,
        i$3 `
      :host {
        position: relative;
        z-index: var(--kanonis-z-pane);
        display: flex;
        flex: 0 0 var(--kanonis-pane-size, var(--kanonis-pane-inspector-width));
        flex-direction: column;
        overflow: hidden;
        border-left: 1px solid var(--kanonis-color-border-default);
        background: var(--kanonis-color-bg-surface);
        box-shadow: var(--kanonis-shadow-md);
      }
      :host([collapsed]) {
        display: none;
      }
      @media ${mediaExpanded} {
        :host {
          position: absolute;
          z-index: var(--kanonis-z-drawer);
          inset: 0 0 0 auto;
          width: min(var(--kanonis-pane-size, var(--kanonis-pane-inspector-width)), 100%);
          max-width: 100%;
          transform: translateX(0);
          transition:
            transform var(--kanonis-duration-normal) var(--kanonis-ease-standard),
            opacity var(--kanonis-duration-fast) var(--kanonis-ease-standard),
            visibility 0s linear 0s;
        }
        :host([collapsed]) {
          display: flex;
          visibility: hidden;
          opacity: 0;
          pointer-events: none;
          transform: translateX(100%);
          transition-delay: 0s, 0s, var(--kanonis-duration-normal);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        :host {
          transition: none;
        }
      }
    `,
    ]; }
    render() {
        return b `<slot></slot>`;
    }
}
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisInspectorPane.prototype, "collapsed", void 0);

class KanonisPageHeader extends KanonisElement {
    constructor() {
        super(...arguments);
        this.eyebrow = '';
        this.heading = '';
        this.description = '';
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: block;
      }
      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--kanonis-space-6);
        padding: var(--kanonis-space-2) 0 var(--kanonis-space-5);
      }
      .copy {
        min-width: 0;
      }
      h1 {
        margin: 0.375rem 0 0;
        font-size: clamp(var(--kanonis-font-size-2xl), 2.3vw, var(--kanonis-font-size-3xl));
        font-weight: var(--kanonis-font-weight-semibold);
        letter-spacing: var(--kanonis-letter-spacing-tight);
        line-height: var(--kanonis-line-height-tight);
      }
      p {
        max-width: 48rem;
        margin: 0.4375rem 0 0;
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-md);
      }
      .actions {
        flex: 0 0 auto;
      }
      @media ${mediaCompact} {
        .header {
          display: grid;
          align-items: start;
        }
        .actions {
          width: 100%;
        }
      }
    `,
    ]; }
    render() {
        return b `<header class="header" part="header">
      <div class="copy">
        ${this.eyebrow ? b `<p class="eyebrow">${this.eyebrow}</p>` : A}
        <h1 part="heading">${this.heading}</h1>
        ${this.description ? b `<p part="description">${this.description}</p>` : A}
      </div>
      <div class="actions" part="actions"><slot name="actions"></slot></div>
    </header>`;
    }
}
__decorate([
    n()
], KanonisPageHeader.prototype, "eyebrow", void 0);
__decorate([
    n()
], KanonisPageHeader.prototype, "heading", void 0);
__decorate([
    n()
], KanonisPageHeader.prototype, "description", void 0);

class KanonisPaneContent extends KanonisElement {
    constructor() {
        super(...arguments);
        this.scrollable = false;
    }
    static { this.styles = [
        foundationStyles,
        paneFoundation,
        i$3 `
      :host {
        display: block;
        flex: 1 1 auto;
        overflow: hidden;
      }
      :host([scrollable]) {
        overflow-x: hidden;
        overflow-y: auto;
        overscroll-behavior: contain;
        scrollbar-gutter: stable;
        scrollbar-width: thin;
        scrollbar-color: var(--kanonis-color-border-strong) transparent;
        -webkit-overflow-scrolling: touch;
        touch-action: pan-y pinch-zoom;
      }
      :host([scrollable])::-webkit-scrollbar {
        width: var(--kanonis-scrollbar-size);
        height: var(--kanonis-scrollbar-size);
      }
      :host([scrollable])::-webkit-scrollbar-thumb {
        border: 0.1875rem solid transparent;
        border-radius: var(--kanonis-radius-round);
        background: var(--kanonis-color-border-strong);
        background-clip: padding-box;
      }
    `,
    ]; }
    render() {
        return b `<slot></slot>`;
    }
}
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisPaneContent.prototype, "scrollable", void 0);

class KanonisPaneGroup extends KanonisElement {
    constructor() {
        super(...arguments);
        this.orientation = 'horizontal';
    }
    static { this.styles = [
        foundationStyles,
        paneFoundation,
        i$3 `
      :host {
        position: relative;
        display: flex;
        flex: 1 1 auto;
        width: 100%;
        height: 100%;
        overflow: hidden;
        isolation: isolate;
      }
      :host([orientation='vertical']) {
        flex-direction: column;
      }
      ::slotted(*) {
        min-width: 0;
        min-height: 0;
      }
    `,
    ]; }
    render() {
        return b `<slot></slot>`;
    }
}
__decorate([
    n({ reflect: true })
], KanonisPaneGroup.prototype, "orientation", void 0);

class KanonisPaneHeader extends KanonisElement {
    constructor() {
        super(...arguments);
        this.sticky = false;
    }
    static { this.styles = [
        foundationStyles,
        paneFoundation,
        i$3 `
      :host {
        position: relative;
        z-index: var(--kanonis-z-pane-header);
        display: block;
        flex: 0 0 auto;
        border-bottom: 1px solid var(--kanonis-color-border-subtle);
        background: var(--kanonis-color-bg-surface-subtle);
      }
      :host([sticky]) {
        position: sticky;
        top: 0;
      }
    `,
    ]; }
    render() {
        return b `<slot></slot>`;
    }
}
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisPaneHeader.prototype, "sticky", void 0);

/** A vertical composition of panes. Set split to 40/60, 60/40, 30/70, or 70/30. */
class KanonisPaneStack extends KanonisElement {
    constructor() {
        super(...arguments);
        this.split = '50/50';
    }
    static { this.styles = [
        foundationStyles,
        paneFoundation,
        i$3 `
      :host {
        display: grid;
        grid-template-rows: 1fr 1fr;
        width: 100%;
        height: 100%;
        min-width: 0;
        min-height: 0;
        overflow: hidden;
        transition: grid-template-rows var(--kanonis-duration-normal) var(--kanonis-ease-emphasized);
      }
      ::slotted(*) {
        min-width: 0;
        min-height: 0;
      }
      ::slotted(kanonis-pane:not(:last-child)) {
        border-bottom: 1px solid var(--kanonis-color-border-subtle);
      }
      :host([split='40/60']) {
        grid-template-rows: 40fr 60fr;
      }
      :host([split='60/40']) {
        grid-template-rows: 60fr 40fr;
      }
      :host([split='30/70']) {
        grid-template-rows: 30fr 70fr;
      }
      :host([split='70/30']) {
        grid-template-rows: 70fr 30fr;
      }
    `,
    ]; }
    render() {
        return b `<slot></slot>`;
    }
}
__decorate([
    n({ reflect: true })
], KanonisPaneStack.prototype, "split", void 0);

/** Framed horizontal canvas. It owns horizontal overflow; pane bodies own vertical overflow. */
class KanonisPaneWindow extends KanonisElement {
    constructor() {
        super(...arguments);
        this.focusableOverflow = true;
        this.changing = false;
    }
    static { this.styles = [
        foundationStyles,
        paneFoundation,
        i$3 `
      :host {
        --pane-min-width: 22.5rem;
        --pane-preferred-width: 30rem;
        --pane-max-width: 40rem;
        display: block;
        width: 100%;
        height: 100%;
        min-width: 0;
        min-height: 0;
        overflow-x: auto;
        overflow-y: hidden;
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-radius-lg);
        background: var(--kanonis-color-bg-surface);
        box-shadow: var(--kanonis-shadow-panel);
        scrollbar-width: thin;
        scrollbar-color: var(--kanonis-color-border-strong) transparent;
        overscroll-behavior-inline: contain;
      }
      :host::-webkit-scrollbar {
        height: var(--kanonis-scrollbar-size);
      }
      :host::-webkit-scrollbar-thumb {
        border: 0.1875rem solid transparent;
        border-radius: var(--kanonis-radius-round);
        background: var(--kanonis-color-border-strong);
        background-clip: padding-box;
      }
      :host(:focus-visible) {
        outline: 2px solid var(--kanonis-color-focus);
        outline-offset: 2px;
      }
      .track {
        position: relative;
        display: flex;
        width: max-content;
        min-width: 100%;
        height: 100%;
        min-height: 0;
        isolation: isolate;
      }
      .track::before {
        position: absolute;
        z-index: 3;
        inset: 0 0 auto;
        height: 1px;
        content: '';
        pointer-events: none;
        background: linear-gradient(
          90deg,
          transparent,
          color-mix(in srgb, var(--kanonis-color-border-highlight) 82%, transparent) 18%,
          color-mix(in srgb, var(--kanonis-color-accent-soft) 44%, transparent) 50%,
          transparent 82%
        );
        opacity: 0.85;
      }
      .track[data-changing]::after {
        position: absolute;
        z-index: 4;
        inset: 0;
        width: 18rem;
        content: '';
        pointer-events: none;
        background: linear-gradient(
          100deg,
          transparent,
          color-mix(in srgb, var(--kanonis-color-accent-soft) 12%, transparent),
          transparent
        );
        transform: translateX(-120%);
        animation: pane-window-sweep var(--kanonis-motion-pane) both;
      }
      ::slotted(kanonis-pane),
      ::slotted(kanonis-pane-stack) {
        flex: 1 1 var(--pane-preferred-width);
        width: clamp(
          var(--pane-min-width),
          var(--pane-preferred-width),
          var(--pane-max-width)
        ) !important;
        min-width: var(--pane-min-width);
        max-width: var(--pane-max-width);
        height: 100%;
        transition:
          flex-basis var(--kanonis-duration-normal) var(--kanonis-ease-emphasized),
          width var(--kanonis-duration-normal) var(--kanonis-ease-emphasized),
          opacity var(--kanonis-duration-fast) var(--kanonis-ease-standard),
          transform var(--kanonis-duration-normal) var(--kanonis-ease-emphasized);
      }
      ::slotted(kanonis-pane-stack) {
        display: grid;
      }
      @media ${mediaCompact} {
        :host {
          --pane-min-width: min(22.5rem, 86vw);
          --pane-preferred-width: min(30rem, 86vw);
        }
      }
      @keyframes pane-window-sweep {
        to {
          transform: translateX(calc(100vw + 18rem));
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .track[data-changing]::after {
          animation: none;
          display: none;
        }
      }
    `,
    ]; }
    disconnectedCallback() {
        if (this.transitionTimer)
            globalThis.clearTimeout(this.transitionTimer);
        super.disconnectedCallback();
    }
    handleSlotChange() {
        this.changing = true;
        if (this.transitionTimer)
            globalThis.clearTimeout(this.transitionTimer);
        this.transitionTimer = globalThis.setTimeout(() => (this.changing = false), 380);
    }
    updated() {
        this.tabIndex = this.focusableOverflow ? 0 : -1;
    }
    render() {
        return b `<div class="track" part="track" data-changing=${this.changing ? true : A}>
      <slot @slotchange=${this.handleSlotChange}></slot>
    </div>`;
    }
}
__decorate([
    n({ type: Boolean, attribute: 'focusable-overflow' })
], KanonisPaneWindow.prototype, "focusableOverflow", void 0);
__decorate([
    r()
], KanonisPaneWindow.prototype, "changing", void 0);

class KanonisPane extends KanonisElement {
    constructor() {
        super(...arguments);
        this.position = 'center';
        this.collapsed = false;
    }
    static { this.styles = [
        foundationStyles,
        paneFoundation,
        i$3 `
      :host {
        position: relative;
        display: flex;
        flex: 1 1 0;
        flex-direction: column;
        width: 100%;
        height: 100%;
        overflow: hidden;
        background: linear-gradient(
          180deg,
          color-mix(in srgb, var(--kanonis-color-bg-surface) 96%, var(--kanonis-color-accent-soft)),
          var(--kanonis-color-bg-canvas)
        );
        box-shadow: inset 0 1px 0 var(--kanonis-color-border-highlight);
        transition:
          flex-basis var(--kanonis-duration-normal) var(--kanonis-ease-emphasized),
          width var(--kanonis-duration-normal) var(--kanonis-ease-emphasized),
          opacity var(--kanonis-duration-fast) var(--kanonis-ease-standard);
      }
      :host([position='left']) {
        order: -20;
        flex: 0 0 var(--kanonis-pane-size, var(--kanonis-pane-sidebar-width));
        border-right: 1px solid var(--kanonis-color-border-subtle);
      }
      :host([position='right']) {
        order: 20;
        flex: 0 0 var(--kanonis-pane-size, var(--kanonis-pane-inspector-width));
        border-left: 1px solid var(--kanonis-color-border-subtle);
      }
      :host([position='top']) {
        order: -20;
        flex: 0 0 var(--kanonis-pane-size, auto);
        border-bottom: 1px solid var(--kanonis-color-border-subtle);
      }
      :host([position='bottom']) {
        order: 20;
        flex: 0 0 var(--kanonis-pane-size, auto);
        border-top: 1px solid var(--kanonis-color-border-subtle);
      }
      :host([position='left']),
      :host([position='right']) {
        width: auto;
        max-width: 100%;
      }
      :host([position='top']),
      :host([position='bottom']) {
        height: auto;
        max-height: 100%;
      }
      :host([collapsed]) {
        display: none;
      }
    `,
    ]; }
    render() {
        return b `<slot></slot>`;
    }
}
__decorate([
    n({ reflect: true })
], KanonisPane.prototype, "position", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisPane.prototype, "collapsed", void 0);

const scrollablePane = i$3 `
  :host {
    overflow-x: hidden;
    overflow-y: auto;
    overscroll-behavior: contain;
    scrollbar-gutter: stable;
    scrollbar-width: thin;
    scrollbar-color: var(--kanonis-color-border-strong) transparent;
    -webkit-overflow-scrolling: touch;
    touch-action: pan-y pinch-zoom;
  }
  :host::-webkit-scrollbar {
    width: var(--kanonis-scrollbar-size);
    height: var(--kanonis-scrollbar-size);
  }
  :host::-webkit-scrollbar-thumb {
    border: 0.1875rem solid transparent;
    border-radius: var(--kanonis-radius-round);
    background: var(--kanonis-color-border-strong);
    background-clip: padding-box;
  }
`;
class KanonisScrollablePane extends KanonisElement {
    static { this.styles = [
        foundationStyles,
        paneFoundation,
        scrollablePane,
        i$3 `
      :host {
        display: block;
        flex: 1 1 auto;
      }
    `,
    ]; }
    render() {
        return b `<slot></slot>`;
    }
}

class KanonisStack extends KanonisElement {
    constructor() {
        super(...arguments);
        this.gap = '4';
        this.align = 'stretch';
    }
    static { this.styles = [
        foundationStyles,
        gaps,
        i$3 `
      :host {
        display: flex;
        flex-direction: column;
        gap: var(--gap, var(--kanonis-space-4));
      }
      :host([align='start']) {
        align-items: flex-start;
      }
      :host([align='center']) {
        align-items: center;
      }
      :host([align='end']) {
        align-items: flex-end;
      }
      :host([align='stretch']) {
        align-items: stretch;
      }
    `,
    ]; }
    render() {
        return b `<slot></slot>`;
    }
}
__decorate([
    n({ reflect: true })
], KanonisStack.prototype, "gap", void 0);
__decorate([
    n({ reflect: true })
], KanonisStack.prototype, "align", void 0);

/** Header content that remains outside the pane window. */
class KanonisWorkspaceHeader extends KanonisElement {
    constructor() {
        super(...arguments);
        this.heading = '';
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: block;
        min-width: 0;
        padding: var(--kanonis-space-5) var(--workspace-pane-margin, var(--kanonis-space-6)) var(--kanonis-space-2);
      }
      .header {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        align-items: end;
        gap: var(--kanonis-space-5);
      }
      .copy,
      .meta {
        min-width: 0;
      }
      .meta {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: var(--kanonis-space-3);
        flex-wrap: wrap;
      }
      .breadcrumb {
        margin-bottom: var(--kanonis-space-2);
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-sm);
      }
      h1 {
        margin: 0;
        color: var(--kanonis-color-text-primary);
        font-size: clamp(var(--kanonis-font-size-xl), 1.8vw, var(--kanonis-font-size-2xl));
        font-weight: var(--kanonis-font-weight-semibold);
        letter-spacing: var(--kanonis-letter-spacing-tight);
        line-height: var(--kanonis-line-height-tight);
      }
      @media ${mediaCompact} {
        :host {
          padding-top: var(--kanonis-space-4);
        }
        .header {
          grid-template-columns: 1fr;
          align-items: start;
          gap: var(--kanonis-space-3);
        }
        .meta {
          justify-content: flex-start;
        }
      }
    `,
    ]; }
    render() {
        return b `<header class="header" part="header">
      <div class="copy">
        <div class="breadcrumb" part="breadcrumb"><slot name="breadcrumb"></slot></div>
        <h1 part="heading">${this.heading}<slot name="title"></slot></h1>
      </div>
      <div class="meta" part="meta"><slot name="status"></slot><slot name="actions"></slot></div>
    </header>`;
    }
}
__decorate([
    n()
], KanonisWorkspaceHeader.prototype, "heading", void 0);

/** A viewport-bound page frame with a header above a framed pane canvas. */
class KanonisWorkspace extends KanonisElement {
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        --workspace-pane-margin: clamp(var(--kanonis-space-4), 1.25vw, var(--kanonis-space-8));
        display: grid;
        grid-template-rows: auto minmax(0, 1fr);
        width: 100%;
        height: 100%;
        min-width: 0;
        min-height: 0;
        overflow: hidden;
      }
      .pane-area {
        min-width: 0;
        min-height: 0;
        padding: var(--workspace-pane-margin);
      }
      ::slotted([slot='header']) {
        min-width: 0;
      }
      ::slotted(kanonis-pane-window) {
        width: 100%;
        height: 100%;
      }
      @media ${mediaCompact} {
        :host {
          --workspace-pane-margin: var(--kanonis-space-4);
        }
      }
    `,
    ]; }
    render() {
        return b `<slot name="header"></slot>
      <div class="pane-area"><slot></slot></div>`;
    }
}

defineComponent('kanonis-workspace', KanonisWorkspace);

defineComponent('kanonis-workspace-header', KanonisWorkspaceHeader);

defineComponent('kanonis-pane-window', KanonisPaneWindow);

defineComponent('kanonis-pane-stack', KanonisPaneStack);

defineComponent('kanonis-stack', KanonisStack);

defineComponent('kanonis-inline', KanonisInline);

defineComponent('kanonis-grid', KanonisGrid);

defineComponent('kanonis-container', KanonisContainer);

defineComponent('kanonis-page-header', KanonisPageHeader);

defineComponent('kanonis-detail-sidebar', KanonisDetailSidebar);

defineComponent('kanonis-pane-group', KanonisPaneGroup);

defineComponent('kanonis-pane', KanonisPane);

defineComponent('kanonis-scrollable-pane', KanonisScrollablePane);

defineComponent('kanonis-pane-header', KanonisPaneHeader);

defineComponent('kanonis-pane-content', KanonisPaneContent);

defineComponent('kanonis-inspector-pane', KanonisInspectorPane);

class KanonisBreadcrumb extends KanonisElement {
    constructor() {
        super(...arguments);
        this.href = '';
        this.current = false;
        this.disabled = false;
        this.separator = '/';
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: inline-flex;
        align-items: center;
        gap: var(--kanonis-space-2);
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-sm);
      }
      a {
        color: var(--kanonis-color-text-secondary);
        text-decoration: none;
      }
      a:hover {
        color: var(--kanonis-color-accent-hover);
        text-decoration: underline;
      }
      .current {
        color: var(--kanonis-color-text-primary);
        font-weight: var(--kanonis-font-weight-medium);
      }
      .separator {
        color: var(--kanonis-color-border-strong);
        user-select: none;
      }
      :host([disabled]) {
        pointer-events: none;
        opacity: 0.5;
      }
    `,
    ]; }
    updated() {
        this.setAttribute('role', 'listitem');
    }
    render() {
        const content = this.current
            ? b `<span class="current" aria-current="page"><slot></slot></span>`
            : this.href
                ? b `<a href=${this.href} aria-disabled=${this.disabled ? 'true' : A}
            ><slot></slot
          ></a>`
                : b `<span><slot></slot></span>`;
        return b `${content}${this.current
            ? A
            : b `<span class="separator" aria-hidden="true">${this.separator}</span>`}`;
    }
}
__decorate([
    n()
], KanonisBreadcrumb.prototype, "href", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisBreadcrumb.prototype, "current", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisBreadcrumb.prototype, "disabled", void 0);
__decorate([
    n()
], KanonisBreadcrumb.prototype, "separator", void 0);

class KanonisBreadcrumbs extends KanonisElement {
    constructor() {
        super(...arguments);
        this.label = 'Breadcrumb';
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: block;
        min-width: 0;
      }
      nav {
        overflow-x: auto;
      }
      .list {
        display: flex;
        gap: var(--kanonis-space-2);
        align-items: center;
        width: max-content;
        min-width: 100%;
      }
    `,
    ]; }
    render() {
        return b `<nav part="navigation" aria-label=${this.label}>
      <div class="list" role="list"><slot></slot></div>
    </nav>`;
    }
}
__decorate([
    n()
], KanonisBreadcrumbs.prototype, "label", void 0);

class KanonisListItem extends KanonisElement {
    constructor() {
        super(...arguments);
        this.value = '';
        this.href = '';
        this.supportingText = '';
        this.selected = false;
        this.disabled = false;
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: block;
      }
      .item {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) auto;
        gap: var(--kanonis-space-3);
        align-items: center;
        width: 100%;
        min-height: var(--kanonis-control-height-lg);
        padding: var(--kanonis-space-2) var(--kanonis-space-3);
        border: 0;
        border-radius: var(--kanonis-radius-md);
        background: transparent;
        color: var(--kanonis-color-text-primary);
        font: inherit;
        text-align: left;
        text-decoration: none;
      }
      button.item,
      a.item {
        cursor: pointer;
      }
      button.item:hover,
      a.item:hover {
        background: var(--kanonis-color-bg-hover);
      }
      :host([selected]) .item {
        background: var(--kanonis-color-bg-selected);
      }
      .content {
        min-width: 0;
      }
      .primary {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .supporting {
        margin-top: 0.125rem;
        overflow: hidden;
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-sm);
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .leading,
      .trailing {
        display: inline-flex;
        color: var(--kanonis-color-text-muted);
      }
      :host([disabled]) {
        opacity: 0.5;
      }
    `,
    ]; }
    updated() {
        this.setAttribute('role', 'listitem');
    }
    activate(event) {
        if (this.disabled) {
            event.preventDefault();
            return;
        }
        this.emit('kanonis-list-activate', { value: this.value });
    }
    render() {
        const content = b `<span class="leading"><slot name="leading"></slot></span
      ><span class="content"
        ><span class="primary"><slot></slot></span>${this.supportingText
            ? b `<span class="supporting">${this.supportingText}</span>`
            : A}</span
      ><span class="trailing"><slot name="trailing"></slot></span>`;
        if (this.href)
            return b `<a
        class="item"
        part="item"
        href=${this.href}
        aria-current=${this.selected ? 'page' : A}
        aria-disabled=${this.disabled ? 'true' : A}
        @click=${this.activate}
        >${content}</a
      >`;
        if (this.value)
            return b `<button
        class="item"
        part="item"
        type="button"
        ?disabled=${this.disabled}
        aria-pressed=${String(this.selected)}
        @click=${this.activate}
      >
        ${content}
      </button>`;
        return b `<div class="item" part="item">${content}</div>`;
    }
}
__decorate([
    n()
], KanonisListItem.prototype, "value", void 0);
__decorate([
    n()
], KanonisListItem.prototype, "href", void 0);
__decorate([
    n({ attribute: 'supporting-text' })
], KanonisListItem.prototype, "supportingText", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisListItem.prototype, "selected", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisListItem.prototype, "disabled", void 0);

class KanonisList extends KanonisElement {
    constructor() {
        super(...arguments);
        this.label = 'List';
        this.divided = false;
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: grid;
        gap: var(--kanonis-space-1);
        padding: var(--kanonis-space-2);
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-radius-lg);
        background: var(--kanonis-gradient-surface, var(--kanonis-color-bg-surface));
        box-shadow: var(--kanonis-shadow-sm);
      }
      :host([divided]) ::slotted(kanonis-list-item:not(:last-child)) {
        border-bottom: 1px solid var(--kanonis-color-border-subtle);
      }
    `,
    ]; }
    render() {
        return b `<div part="list" role="list" aria-label=${this.label}><slot></slot></div>`;
    }
}
__decorate([
    n()
], KanonisList.prototype, "label", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisList.prototype, "divided", void 0);

class KanonisPagination extends KanonisElement {
    constructor() {
        super(...arguments);
        this.page = 1;
        this.pages = 1;
        this.siblingCount = 1;
        this.label = 'Pagination';
        this.previousLabel = 'Previous page';
        this.nextLabel = 'Next page';
        this.pageLabel = 'Page';
        this.disabled = false;
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: block;
      }
      nav {
        display: flex;
        flex-wrap: wrap;
        gap: var(--kanonis-space-1);
        align-items: center;
      }
      button {
        display: grid;
        place-items: center;
        min-width: var(--kanonis-control-height-sm);
        height: var(--kanonis-control-height-sm);
        padding: 0 var(--kanonis-space-2);
        border: 1px solid transparent;
        border-radius: var(--kanonis-radius-sm);
        background: transparent;
        color: var(--kanonis-color-text-secondary);
        font-size: var(--kanonis-font-size-sm);
        cursor: pointer;
      }
      button:hover:not(:disabled) {
        border-color: var(--kanonis-color-border-default);
        background: var(--kanonis-color-bg-hover);
        color: var(--kanonis-color-text-primary);
      }
      button[aria-current='page'] {
        border-color: color-mix(
          in srgb,
          var(--kanonis-color-accent-primary) 38%,
          var(--kanonis-color-border-default)
        );
        background: var(--kanonis-color-bg-selected);
        color: var(--kanonis-color-accent-hover);
        font-weight: var(--kanonis-font-weight-semibold);
      }
      button:disabled {
        cursor: not-allowed;
        opacity: 0.45;
      }
      .ellipsis {
        display: grid;
        place-items: center;
        width: var(--kanonis-control-height-sm);
        color: var(--kanonis-color-text-muted);
      }
    `,
    ]; }
    get tokens() {
        const total = Math.max(1, this.pages);
        if (total <= 7 + this.siblingCount * 2)
            return Array.from({ length: total }, (_, index) => index + 1);
        const start = Math.max(2, this.page - this.siblingCount);
        const end = Math.min(total - 1, this.page + this.siblingCount);
        return [
            1,
            ...(start > 2 ? ['ellipsis-start'] : []),
            ...Array.from({ length: end - start + 1 }, (_, index) => start + index),
            ...(end < total - 1 ? ['ellipsis-end'] : []),
            total,
        ];
    }
    select(page) {
        const next = Math.min(Math.max(1, page), Math.max(1, this.pages));
        if (this.disabled || next === this.page)
            return;
        this.page = next;
        this.emit('kanonis-page-change', { page: next });
    }
    render() {
        return b `<nav part="navigation" aria-label=${this.label}>
      <button
        type="button"
        part="previous"
        aria-label=${this.previousLabel}
        ?disabled=${this.disabled || this.page <= 1}
        @click=${() => this.select(this.page - 1)}
      >
        ‹
      </button>
      ${this.tokens.map((token) => typeof token === 'number'
            ? b `<button
              type="button"
              part="page"
              aria-label=${`${this.pageLabel} ${token}`}
              aria-current=${token === this.page ? 'page' : A}
              ?disabled=${this.disabled}
              @click=${() => this.select(token)}
            >
              ${token}
            </button>`
            : b `<span class="ellipsis" aria-hidden="true">…</span>`)}
      <button
        type="button"
        part="next"
        aria-label=${this.nextLabel}
        ?disabled=${this.disabled || this.page >= this.pages}
        @click=${() => this.select(this.page + 1)}
      >
        ›
      </button>
    </nav>`;
    }
}
__decorate([
    n({ type: Number, reflect: true })
], KanonisPagination.prototype, "page", void 0);
__decorate([
    n({ type: Number, reflect: true })
], KanonisPagination.prototype, "pages", void 0);
__decorate([
    n({ type: Number, attribute: 'sibling-count' })
], KanonisPagination.prototype, "siblingCount", void 0);
__decorate([
    n()
], KanonisPagination.prototype, "label", void 0);
__decorate([
    n({ attribute: 'previous-label' })
], KanonisPagination.prototype, "previousLabel", void 0);
__decorate([
    n({ attribute: 'next-label' })
], KanonisPagination.prototype, "nextLabel", void 0);
__decorate([
    n({ attribute: 'page-label' })
], KanonisPagination.prototype, "pageLabel", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisPagination.prototype, "disabled", void 0);

class KanonisAppShell extends KanonisElement {
    constructor() {
        super(...arguments);
        this.contentMode = 'scroll';
        this.sidebarCollapsed = false;
        this.collapseSidebarLabel = 'Collapse sidebar';
        this.expandSidebarLabel = 'Expand sidebar';
        this.hasHeader = false;
        this.hasSidebar = false;
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        position: relative;
        z-index: var(--kanonis-z-shell);
        display: grid;
        grid-template-columns: var(--kanonis-shell-sidebar-width) minmax(0, 1fr);
        width: 100%;
        height: 100dvh;
        min-width: 0;
        min-height: 0;
        overflow: hidden;
        background:
          radial-gradient(
            circle at 76% -12%,
            color-mix(in srgb, var(--kanonis-color-accent-soft) 36%, transparent),
            transparent 34rem
          ),
          var(--kanonis-color-bg-canvas);
      }
      .sidebar {
        z-index: var(--kanonis-z-navigation);
        min-width: 0;
        min-height: 0;
        height: 100%;
        overflow: hidden;
        transition:
          transform var(--kanonis-duration-normal) var(--kanonis-ease-emphasized),
          opacity var(--kanonis-duration-fast) var(--kanonis-ease-standard),
          visibility 0s linear 0s;
      }
      ::slotted([slot='sidebar']) {
        width: 100%;
        max-width: 100%;
        min-width: 0;
        min-height: 0;
      }
      :host([sidebar-collapsed]) {
        grid-template-columns: 0 minmax(0, 1fr);
      }
      :host([sidebar-collapsed]) .sidebar {
        visibility: hidden;
        opacity: 0;
        pointer-events: none;
        transform: translateX(-100%);
        transition-delay: 0s, 0s, var(--kanonis-duration-normal);
      }
      .workspace {
        display: grid;
        grid-template-rows: auto minmax(0, 1fr);
        min-width: 0;
        min-height: 0;
        overflow: hidden;
      }
      .header {
        position: relative;
        z-index: var(--kanonis-z-pane-header);
        min-width: 0;
        min-height: 4.5rem;
        border-bottom: 1px solid var(--kanonis-color-border-subtle);
        background: color-mix(in srgb, var(--kanonis-color-bg-surface-subtle) 86%, transparent);
        box-shadow: 0 1px 0 color-mix(in srgb, var(--kanonis-color-border-highlight) 48%, transparent);
        backdrop-filter: blur(22px) saturate(130%);
      }
      .header {
        display: flex;
        align-items: center;
      }
      .header slot {
        flex: 1;
        min-width: 0;
      }
      .sidebar-toggle {
        flex: 0 0 auto;
        display: inline-grid;
        place-items: center;
        min-width: var(--kanonis-target-min-touch);
        min-height: var(--kanonis-target-min-touch);
        margin-inline: var(--kanonis-space-3) 0;
        padding: var(--kanonis-space-2);
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-radius-md);
        background: var(--kanonis-color-bg-surface);
        color: var(--kanonis-color-text-primary);
        cursor: pointer;
      }
      .sidebar-toggle:hover {
        background: var(--kanonis-color-bg-hover);
      }
      .sidebar-toggle svg {
        width: 1.25rem;
        height: 1.25rem;
      }
      .header[hidden] {
        display: none;
      }
      .main {
        flex: 1 1 0;
        min-width: 0;
        min-height: 0;
        overflow-x: hidden;
        overflow-y: auto;
        overscroll-behavior: contain;
        scrollbar-gutter: stable;
        scrollbar-width: thin;
        scrollbar-color: var(--kanonis-color-border-strong) transparent;
        -webkit-overflow-scrolling: touch;
        padding: var(--kanonis-space-8);
      }
      .main::-webkit-scrollbar {
        width: var(--kanonis-scrollbar-size);
        height: var(--kanonis-scrollbar-size);
      }
      .main::-webkit-scrollbar-thumb {
        border: 0.1875rem solid transparent;
        border-radius: var(--kanonis-radius-round);
        background: var(--kanonis-color-border-strong);
        background-clip: padding-box;
      }
      .workspace-body {
        position: relative;
        display: flex;
        min-width: 0;
        min-height: 0;
        overflow: hidden;
      }
      slot[name='inspector'] {
        display: contents;
      }
      ::slotted([slot='inspector']) {
        flex: 0 0 auto;
        min-width: 0;
        min-height: 0;
        max-width: 100%;
      }
      :host([content-mode='pane']) .main {
        padding: 0;
        overflow: hidden;
        scrollbar-gutter: auto;
      }
      @media ${mediaMedium} {
        :host,
        :host([sidebar-collapsed]) {
          position: relative;
          grid-template-columns: minmax(0, 1fr);
        }
        .sidebar {
          position: absolute;
          z-index: var(--kanonis-z-navigation);
          inset: auto 0 0;
          height: auto;
        }
        :host([sidebar-collapsed]) .sidebar {
          transform: translateY(100%);
        }
        .header {
          min-height: 4rem;
        }
        .main {
          padding: var(--kanonis-space-4) var(--kanonis-space-3) calc(5rem + env(safe-area-inset-bottom));
        }
        :host([content-mode='pane']) .main {
          padding: 0 0 calc(5rem + env(safe-area-inset-bottom));
        }
        :host([sidebar-collapsed]) .main {
          padding-bottom: var(--kanonis-space-4);
        }
        :host([content-mode='pane'][sidebar-collapsed]) .main {
          padding: 0;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        *,
        *::before,
        *::after {
          transition: none !important;
        }
      }
    `,
    ]; }
    updated(changed) {
        if (changed.has('sidebarCollapsed') && this.sidebarCollapsed) {
            const sidebar = this.querySelector('[slot="sidebar"]');
            if (sidebar?.contains(this.ownerDocument.activeElement)) {
                this.shadowRoot?.querySelector('.sidebar-toggle')?.focus();
            }
        }
    }
    handleSidebarSlot(event) {
        this.hasSidebar = event.currentTarget.assignedElements().length > 0;
    }
    toggleSidebar() {
        this.sidebarCollapsed = !this.sidebarCollapsed;
        this.emit('kanonis-sidebar-toggle', { collapsed: this.sidebarCollapsed });
    }
    handleHeaderSlot(event) {
        this.hasHeader = event.currentTarget.assignedElements().length > 0;
    }
    render() {
        return b `<aside
        id="sidebar"
        class="sidebar"
        part="sidebar"
        ?inert=${this.sidebarCollapsed}
        aria-hidden=${this.sidebarCollapsed ? 'true' : A}
      >
        <slot name="sidebar" @slotchange=${this.handleSidebarSlot}></slot>
      </aside>
      <section class="workspace">
        <header class="header" part="header" ?hidden=${!this.hasHeader && !this.hasSidebar}>
          ${this.hasSidebar
            ? b `<button
                  class="sidebar-toggle"
                  part="sidebar-toggle"
                  type="button"
                  aria-label=${this.sidebarCollapsed ? this.expandSidebarLabel : this.collapseSidebarLabel}
                  title=${this.sidebarCollapsed ? this.expandSidebarLabel : this.collapseSidebarLabel}
                  aria-expanded=${String(!this.sidebarCollapsed)}
                  aria-controls="sidebar"
                  @click=${this.toggleSidebar}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.7"
                    aria-hidden="true"
                  >
                    <rect x="3" y="4" width="18" height="16" rx="2"></rect>
                    <path d="M9 4v16"></path>
                    <path d=${this.sidebarCollapsed ? 'm13 9 3 3-3 3' : 'm16 9-3 3 3 3'}></path>
                  </svg>
                </button>`
            : A}
          <slot name="header" @slotchange=${this.handleHeaderSlot}></slot>
        </header>
        <div class="workspace-body" part="workspace">
          <main class="main" part="main"><slot></slot></main>
          <slot name="inspector"></slot>
        </div>
      </section>`;
    }
}
__decorate([
    n({ attribute: 'content-mode', reflect: true })
], KanonisAppShell.prototype, "contentMode", void 0);
__decorate([
    n({ attribute: 'sidebar-collapsed', type: Boolean, reflect: true })
], KanonisAppShell.prototype, "sidebarCollapsed", void 0);
__decorate([
    n({ attribute: 'collapse-sidebar-label' })
], KanonisAppShell.prototype, "collapseSidebarLabel", void 0);
__decorate([
    n({ attribute: 'expand-sidebar-label' })
], KanonisAppShell.prototype, "expandSidebarLabel", void 0);
__decorate([
    r()
], KanonisAppShell.prototype, "hasHeader", void 0);
__decorate([
    r()
], KanonisAppShell.prototype, "hasSidebar", void 0);

class KanonisSidebarItem extends KanonisElement {
    constructor() {
        super(...arguments);
        this.value = '';
        this.href = '';
        this.active = false;
        this.disabled = false;
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: block;
      }
      .item {
        position: relative;
        display: flex;
        align-items: center;
        gap: 0.6875rem;
        width: 100%;
        min-height: 2.625rem;
        padding: 0 0.8125rem;
        border: 1px solid transparent;
        border-radius: var(--kanonis-radius-md);
        background: transparent;
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-md);
        font-weight: var(--kanonis-font-weight-medium);
        text-decoration: none;
        cursor: pointer;
        text-align: left;
        transition:
          background var(--kanonis-duration-fast) var(--kanonis-ease-standard),
          border-color var(--kanonis-duration-fast) var(--kanonis-ease-standard),
          color var(--kanonis-duration-fast) var(--kanonis-ease-standard),
          transform var(--kanonis-duration-fast) var(--kanonis-ease-standard);
      }
      .item::before {
        content: '';
        position: absolute;
        left: -1px;
        top: 0.5rem;
        bottom: 0.5rem;
        width: 2px;
        border-radius: 2px;
        background: transparent;
      }
      .item:hover {
        background: var(--kanonis-color-bg-hover);
        color: var(--kanonis-color-text-primary);
        transform: translateX(2px);
      }
      :host([active]) .item {
        background: linear-gradient(
          90deg,
          var(--kanonis-color-bg-selected),
          color-mix(in srgb, var(--kanonis-color-bg-selected) 58%, transparent)
        );
        border-color: color-mix(
          in srgb,
          var(--kanonis-color-accent-primary) 18%,
          var(--kanonis-color-border-default)
        );
        color: var(--kanonis-color-text-primary);
        box-shadow: inset 0 1px 0 var(--kanonis-color-border-highlight);
      }
      :host([active]) .item::before {
        background: var(--kanonis-color-accent-primary);
      }
      .icon {
        display: inline-flex;
        width: 1.125rem;
        height: 1.125rem;
        flex: 0 0 auto;
        color: var(--kanonis-color-text-muted);
      }
      :host([active]) .icon {
        color: var(--kanonis-color-accent-hover);
      }
      .label {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      @media ${mediaMedium} {
        .item {
          min-height: 3.25rem;
          flex-direction: column;
          justify-content: center;
          gap: var(--kanonis-space-1);
          padding: var(--kanonis-space-1);
          font-size: 0.625rem;
        }
        .item::before {
          inset: auto 0.75rem 0;
          height: 2px;
          width: auto;
        }
      }
    `,
    ]; }
    activate(event) {
        if (this.disabled) {
            event.preventDefault();
            return;
        }
        this.emit('kanonis-activate', { value: this.value });
    }
    render() {
        const content = b `<span class="icon"><slot name="icon"></slot></span
      ><span class="label"><slot></slot></span>`;
        return this.href
            ? b `<a
          class="item"
          part="item"
          href=${this.href}
          aria-current=${this.active ? 'page' : A}
          aria-disabled=${this.disabled ? 'true' : A}
          @click=${this.activate}
          >${content}</a
        >`
            : b `<button
          class="item"
          part="item"
          type="button"
          ?disabled=${this.disabled}
          aria-current=${this.active ? 'page' : A}
          @click=${this.activate}
        >
          ${content}
        </button>`;
    }
}
__decorate([
    n()
], KanonisSidebarItem.prototype, "value", void 0);
__decorate([
    n()
], KanonisSidebarItem.prototype, "href", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisSidebarItem.prototype, "active", void 0);
__decorate([
    n({ type: Boolean })
], KanonisSidebarItem.prototype, "disabled", void 0);

class KanonisSidebar extends KanonisElement {
    constructor() {
        super(...arguments);
        this.label = 'Primary navigation';
        this.collapsed = false;
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: flex;
        flex-direction: column;
        width: var(--kanonis-shell-sidebar-width);
        min-width: 0;
        min-height: 0;
        height: 100%;
        overflow: hidden;
        padding: 1.125rem;
        border-right: 1px solid var(--kanonis-color-border-subtle);
        background: linear-gradient(
          180deg,
          var(--kanonis-color-bg-surface-subtle),
          color-mix(in srgb, var(--kanonis-color-bg-sunken) 78%, var(--kanonis-color-bg-surface-subtle))
        );
        box-shadow: inset -1px 0 0
          color-mix(in srgb, var(--kanonis-color-border-highlight) 52%, transparent);
      }
      :host([collapsed]) {
        display: none;
      }
      .brand {
        padding: var(--kanonis-space-2) var(--kanonis-space-2) var(--kanonis-space-8);
      }
      nav {
        display: flex;
        min-height: 0;
        flex: 1 1 auto;
        flex-direction: column;
        gap: 0.1875rem;
        overflow-y: auto;
        overscroll-behavior: contain;
        scrollbar-gutter: stable;
        scrollbar-width: thin;
        scrollbar-color: var(--kanonis-color-border-strong) transparent;
      }
      nav::-webkit-scrollbar {
        width: var(--kanonis-scrollbar-size);
        height: var(--kanonis-scrollbar-size);
      }
      nav::-webkit-scrollbar-thumb {
        border: 0.1875rem solid transparent;
        border-radius: var(--kanonis-radius-round);
        background: var(--kanonis-color-border-strong);
        background-clip: padding-box;
      }
      .footer {
        flex: 0 0 auto;
        padding-top: var(--kanonis-space-4);
      }
      @media ${mediaMedium} {
        :host {
          width: auto;
          height: auto;
          padding: var(--kanonis-space-2) max(var(--kanonis-space-2), env(safe-area-inset-right))
            calc(var(--kanonis-space-2) + env(safe-area-inset-bottom))
            max(var(--kanonis-space-2), env(safe-area-inset-left));
          border-top: 1px solid var(--kanonis-color-border-default);
          border-right: 0;
          background: color-mix(in srgb, var(--kanonis-color-bg-surface-subtle) 94%, transparent);
          backdrop-filter: blur(16px);
        }
        .brand,
        .footer {
          display: none;
        }
        nav {
          display: flex;
          flex-direction: row;
          justify-content: space-around;
          gap: var(--kanonis-space-1);
          overflow-x: auto;
          overflow-y: hidden;
          overscroll-behavior-inline: contain;
          scrollbar-gutter: auto;
          scrollbar-width: none;
        }
        nav::-webkit-scrollbar {
          display: none;
        }
        ::slotted(kanonis-sidebar-item) {
          flex: 1;
          min-width: 0;
          max-width: 6rem;
        }
      }
    `,
    ]; }
    render() {
        return b `<div class="brand" part="brand"><slot name="brand"></slot></div>
      <nav part="navigation" aria-label=${this.label}><slot></slot></nav>
      <div class="footer" part="footer"><slot name="footer"></slot></div>`;
    }
}
__decorate([
    n()
], KanonisSidebar.prototype, "label", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisSidebar.prototype, "collapsed", void 0);

defineComponent('kanonis-app-shell', KanonisAppShell);

defineComponent('kanonis-sidebar', KanonisSidebar);

defineComponent('kanonis-sidebar-item', KanonisSidebarItem);

defineComponent('kanonis-breadcrumbs', KanonisBreadcrumbs);

defineComponent('kanonis-breadcrumb', KanonisBreadcrumb);

defineComponent('kanonis-pagination', KanonisPagination);

defineComponent('kanonis-list', KanonisList);

defineComponent('kanonis-list-item', KanonisListItem);

class KanonisDialog extends KanonisElement {
    constructor() {
        super(...arguments);
        this.open = false;
        this.heading = '';
        this.description = '';
        this.dismissible = true;
        this.closeLabel = 'Close';
        this.returnFocus = null;
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: contents;
      }
      dialog {
        width: min(calc(100vw - 2rem), var(--kanonis-dialog-width, 34rem));
        max-height: min(calc(100dvh - 2rem), 44rem);
        padding: 0;
        overflow: hidden;
        border: 1px solid var(--kanonis-color-border-default);
        border-top-color: var(--kanonis-color-border-highlight);
        border-radius: var(--kanonis-radius-xl);
        background: var(--kanonis-gradient-elevated, var(--kanonis-color-bg-elevated));
        color: var(--kanonis-color-text-primary);
        box-shadow: var(--kanonis-shadow-lg);
      }
      dialog::backdrop {
        background: var(--kanonis-color-overlay);
        backdrop-filter: blur(3px);
      }
      .frame {
        display: grid;
        grid-template-rows: auto minmax(0, 1fr) auto;
        max-height: inherit;
      }
      header {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        gap: var(--kanonis-space-4);
        align-items: start;
        padding: var(--kanonis-space-5) var(--kanonis-space-6);
        border-bottom: 1px solid var(--kanonis-color-border-subtle);
      }
      h2 {
        margin: 0;
        font-size: var(--kanonis-font-size-xl);
        letter-spacing: var(--kanonis-letter-spacing-tight);
      }
      .description {
        margin: var(--kanonis-space-1) 0 0;
        color: var(--kanonis-color-text-muted);
        font-size: var(--kanonis-font-size-sm);
      }
      .close {
        display: grid;
        place-items: center;
        width: var(--kanonis-control-height-sm);
        height: var(--kanonis-control-height-sm);
        border: 0;
        border-radius: var(--kanonis-radius-sm);
        background: transparent;
        color: var(--kanonis-color-text-muted);
        font-size: 1.25rem;
        cursor: pointer;
      }
      .close:hover {
        background: var(--kanonis-color-bg-hover);
        color: var(--kanonis-color-text-primary);
      }
      .body {
        min-height: 0;
        padding: var(--kanonis-space-6);
        overflow: auto;
        color: var(--kanonis-color-text-secondary);
      }
      footer {
        padding: var(--kanonis-space-4) var(--kanonis-space-6);
        border-top: 1px solid var(--kanonis-color-border-subtle);
      }
      ::slotted([slot='footer']) {
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        gap: var(--kanonis-space-2);
      }
      @media ${mediaCompact} {
        dialog {
          width: calc(100vw - 1rem);
          max-height: calc(100dvh - 1rem);
        }
        header,
        .body,
        footer {
          padding-left: var(--kanonis-space-4);
          padding-right: var(--kanonis-space-4);
        }
      }
    `,
    ]; }
    show() {
        this.open = true;
    }
    close(reason = 'programmatic') {
        if (!this.open && !this.dialog?.open)
            return;
        this.open = false;
        if (this.dialog?.open)
            this.dialog.close();
        this.emit('kanonis-close', { reason });
        this.returnFocus?.focus();
        this.returnFocus = null;
    }
    updated(changed) {
        if (!changed.has('open') || !this.dialog)
            return;
        if (this.open && !this.dialog.open) {
            this.returnFocus = this.ownerDocument.activeElement;
            if (typeof this.dialog.showModal === 'function')
                this.dialog.showModal();
            else
                this.dialog.setAttribute('open', '');
            queueMicrotask(() => {
                const initial = this.querySelector('[autofocus]');
                (initial ?? this.shadowRoot?.querySelector('.close,button,[tabindex]'))?.focus();
            });
        }
        else if (!this.open && this.dialog.open) {
            if (typeof this.dialog.close === 'function')
                this.dialog.close();
            else
                this.dialog.removeAttribute('open');
        }
    }
    cancel(event) {
        event.preventDefault();
        if (this.dismissible)
            this.close('escape');
    }
    backdrop(event) {
        if (event.target === event.currentTarget && this.dismissible)
            this.close('backdrop');
    }
    render() {
        return b `<dialog
      part="dialog"
      aria-labelledby="title"
      aria-describedby=${this.description ? 'description' : A}
      @cancel=${this.cancel}
      @click=${this.backdrop}
    >
      <div class="frame">
        <header part="header">
          <div>
            <h2 id="title"><slot name="heading">${this.heading}</slot></h2>
            ${this.description
            ? b `<p id="description" class="description">${this.description}</p>`
            : A}
          </div>
          ${this.dismissible
            ? b `<button
                  class="close"
                  part="close-button"
                  type="button"
                  aria-label=${this.closeLabel}
                  @click=${() => this.close('button')}
                >
                  ×
                </button>`
            : A}
        </header>
        <div class="body" part="body"><slot></slot></div>
        <footer part="footer"><slot name="footer"></slot></footer>
      </div>
    </dialog>`;
    }
}
__decorate([
    e('dialog')
], KanonisDialog.prototype, "dialog", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisDialog.prototype, "open", void 0);
__decorate([
    n()
], KanonisDialog.prototype, "heading", void 0);
__decorate([
    n()
], KanonisDialog.prototype, "description", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisDialog.prototype, "dismissible", void 0);
__decorate([
    n({ attribute: 'close-label' })
], KanonisDialog.prototype, "closeLabel", void 0);

class KanonisDrawer extends KanonisDialog {
    constructor() {
        super(...arguments);
        this.position = 'end';
    }
    static { this.styles = [
        KanonisDialog.styles,
        i$3 `
      dialog {
        width: min(92vw, var(--kanonis-drawer-width, 26rem));
        height: 100dvh;
        max-height: 100dvh;
        margin: 0 0 0 auto;
        border-radius: var(--kanonis-radius-xl) 0 0 var(--kanonis-radius-xl);
      }
      :host([position='start']) dialog {
        margin: 0 auto 0 0;
        border-radius: 0 var(--kanonis-radius-xl) var(--kanonis-radius-xl) 0;
      }
      .frame {
        height: 100%;
      }
      @media ${mediaCompact} {
        dialog {
          width: min(94vw, var(--kanonis-drawer-width, 26rem));
          height: 100dvh;
          max-height: 100dvh;
        }
      }
    `,
    ]; }
}
__decorate([
    n({ reflect: true })
], KanonisDrawer.prototype, "position", void 0);

class KanonisMenuItem extends KanonisElement {
    constructor() {
        super(...arguments);
        this.value = '';
        this.disabled = false;
        this.tone = 'default';
        this.select = () => {
            if (!this.disabled)
                this.emit('kanonis-menu-select', { value: this.value });
        };
        this.keydown = (event) => {
            if (event.key !== 'Enter' && event.key !== ' ')
                return;
            event.preventDefault();
            this.select();
        };
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: flex;
        align-items: center;
        gap: var(--kanonis-space-2);
        min-height: var(--kanonis-control-height-sm);
        padding: var(--kanonis-space-2) var(--kanonis-space-3);
        border-radius: var(--kanonis-radius-sm);
        color: var(--kanonis-color-text-secondary);
        font-size: var(--kanonis-font-size-md);
        cursor: pointer;
        user-select: none;
      }
      :host(:hover),
      :host(:focus-visible) {
        background: var(--kanonis-color-bg-hover);
        color: var(--kanonis-color-text-primary);
        outline: 0;
      }
      :host([tone='danger']) {
        color: var(--kanonis-color-danger);
      }
      :host([disabled]) {
        cursor: not-allowed;
        opacity: 0.5;
      }
      .icon {
        display: inline-flex;
        width: var(--kanonis-icon-md);
      }
    `,
    ]; }
    connectedCallback() {
        super.connectedCallback();
        this.addEventListener('click', this.select);
        this.addEventListener('keydown', this.keydown);
    }
    disconnectedCallback() {
        this.removeEventListener('click', this.select);
        this.removeEventListener('keydown', this.keydown);
        super.disconnectedCallback();
    }
    updated() {
        this.setAttribute('role', 'menuitem');
        this.setAttribute('aria-disabled', String(this.disabled));
        if (!this.hasAttribute('tabindex'))
            this.tabIndex = -1;
    }
    render() {
        return b `<span class="icon"><slot name="icon"></slot></span><slot></slot>`;
    }
}
__decorate([
    n()
], KanonisMenuItem.prototype, "value", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisMenuItem.prototype, "disabled", void 0);
__decorate([
    n({ reflect: true })
], KanonisMenuItem.prototype, "tone", void 0);

class KanonisMenu extends KanonisElement {
    constructor() {
        super(...arguments);
        this.open = false;
        this.label = 'Menu';
        this.placement = 'end';
        this.outside = (event) => {
            if (this.open && !event.composedPath().includes(this))
                this.setOpen(false);
        };
        this.selected = () => {
            this.setOpen(false);
        };
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        position: relative;
        display: inline-block;
      }
      .trigger {
        display: inline-flex;
        align-items: center;
        gap: var(--kanonis-space-2);
        min-height: var(--kanonis-control-height-md);
        padding: 0 var(--kanonis-space-3);
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-radius-md);
        background: var(--kanonis-gradient-surface, var(--kanonis-color-bg-surface));
        color: var(--kanonis-color-text-primary);
        box-shadow: var(--kanonis-shadow-control);
        cursor: pointer;
      }
      .trigger:hover {
        border-color: var(--kanonis-color-border-strong);
        background: var(--kanonis-color-bg-hover);
      }
      .surface {
        position: absolute;
        z-index: var(--kanonis-z-overlay);
        top: calc(100% + var(--kanonis-space-2));
        right: 0;
        display: grid;
        gap: var(--kanonis-space-1);
        min-width: var(--kanonis-menu-min-width, 12rem);
        padding: var(--kanonis-space-2);
        border: 1px solid var(--kanonis-color-border-default);
        border-top-color: var(--kanonis-color-border-highlight);
        border-radius: var(--kanonis-radius-lg);
        background: var(--kanonis-gradient-elevated, var(--kanonis-color-bg-elevated));
        box-shadow: var(--kanonis-shadow-lg);
      }
      :host([placement='start']) .surface {
        right: auto;
        left: 0;
      }
      .surface[hidden] {
        display: none;
      }
      .chevron {
        color: var(--kanonis-color-text-muted);
        transition: transform var(--kanonis-duration-fast) var(--kanonis-ease-standard);
      }
      :host([open]) .chevron {
        transform: rotate(180deg);
      }
    `,
    ]; }
    connectedCallback() {
        super.connectedCallback();
        this.ownerDocument.addEventListener('pointerdown', this.outside);
        this.addEventListener('kanonis-menu-select', this.selected);
    }
    disconnectedCallback() {
        this.ownerDocument.removeEventListener('pointerdown', this.outside);
        this.removeEventListener('kanonis-menu-select', this.selected);
        super.disconnectedCallback();
    }
    setOpen(open, focusItem = false) {
        if (this.open === open)
            return;
        this.open = open;
        this.emit('kanonis-menu-toggle', { open });
        if (open && focusItem)
            void this.updateComplete.then(() => this.items.find((item) => !item.disabled)?.focus());
        if (!open)
            this.trigger?.focus();
    }
    keydown(event) {
        const enabled = this.items.filter((item) => !item.disabled);
        if (event.key === 'Escape') {
            event.preventDefault();
            this.setOpen(false);
            return;
        }
        if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key) || !enabled.length)
            return;
        event.preventDefault();
        const current = enabled.indexOf(this.ownerDocument.activeElement);
        const index = event.key === 'Home'
            ? 0
            : event.key === 'End'
                ? enabled.length - 1
                : event.key === 'ArrowDown'
                    ? (current + 1) % enabled.length
                    : (current - 1 + enabled.length) % enabled.length;
        enabled[index]?.focus();
    }
    render() {
        return b `<button
        class="trigger"
        part="trigger"
        type="button"
        aria-haspopup="menu"
        aria-expanded=${String(this.open)}
        aria-label=${this.label}
        @click=${() => this.setOpen(!this.open, !this.open)}
        @keydown=${(event) => {
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                event.preventDefault();
                this.setOpen(true, true);
            }
        }}
      >
        <slot name="trigger">${this.label}</slot><span class="chevron" aria-hidden="true">⌄</span>
      </button>
      <div
        class="surface"
        part="menu"
        role="menu"
        aria-label=${this.label}
        ?hidden=${!this.open}
        @keydown=${this.keydown}
      >
        <slot></slot>
      </div>`;
    }
}
__decorate([
    e('.trigger')
], KanonisMenu.prototype, "trigger", void 0);
__decorate([
    o({ selector: 'kanonis-menu-item' })
], KanonisMenu.prototype, "items", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisMenu.prototype, "open", void 0);
__decorate([
    n()
], KanonisMenu.prototype, "label", void 0);
__decorate([
    n({ reflect: true })
], KanonisMenu.prototype, "placement", void 0);

class KanonisTooltip extends KanonisElement {
    constructor() {
        super(...arguments);
        this.content = '';
        this.open = false;
        this.placement = 'top';
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        position: relative;
        display: inline-flex;
      }
      .tooltip {
        position: absolute;
        z-index: var(--kanonis-z-toast);
        left: 50%;
        bottom: calc(100% + var(--kanonis-space-2));
        width: max-content;
        max-width: 18rem;
        padding: var(--kanonis-space-2) var(--kanonis-space-3);
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-radius-sm);
        background: var(--kanonis-color-bg-elevated);
        color: var(--kanonis-color-text-primary);
        box-shadow: var(--kanonis-shadow-md);
        font-size: var(--kanonis-font-size-xs);
        line-height: var(--kanonis-line-height-normal);
        opacity: 0;
        pointer-events: none;
        transform: translate(-50%, var(--kanonis-space-1));
        transition:
          opacity var(--kanonis-duration-fast) var(--kanonis-ease-standard),
          transform var(--kanonis-duration-fast) var(--kanonis-ease-standard);
      }
      :host(:hover) .tooltip,
      :host(:focus-within) .tooltip,
      :host([open]) .tooltip {
        opacity: 1;
        transform: translate(-50%, 0);
      }
      :host([placement='bottom']) .tooltip {
        top: calc(100% + var(--kanonis-space-2));
        bottom: auto;
      }
      :host([placement='start']) .tooltip {
        top: 50%;
        right: calc(100% + var(--kanonis-space-2));
        bottom: auto;
        left: auto;
        transform: translate(var(--kanonis-space-1), -50%);
      }
      :host([placement='end']) .tooltip {
        top: 50%;
        bottom: auto;
        left: calc(100% + var(--kanonis-space-2));
        transform: translate(calc(-1 * var(--kanonis-space-1)), -50%);
      }
      :host([placement='start']:hover) .tooltip,
      :host([placement='start']:focus-within) .tooltip,
      :host([placement='start'][open]) .tooltip,
      :host([placement='end']:hover) .tooltip,
      :host([placement='end']:focus-within) .tooltip,
      :host([placement='end'][open]) .tooltip {
        transform: translate(0, -50%);
      }
      @media (prefers-reduced-motion: reduce) {
        .tooltip {
          transition: none;
        }
      }
    `,
    ]; }
    render() {
        return b `<slot></slot
      ><span class="tooltip" part="tooltip" role="tooltip">${this.content}</span>`;
    }
}
__decorate([
    n()
], KanonisTooltip.prototype, "content", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisTooltip.prototype, "open", void 0);
__decorate([
    n({ reflect: true })
], KanonisTooltip.prototype, "placement", void 0);

defineComponent('kanonis-dialog', KanonisDialog);

defineComponent('kanonis-drawer', KanonisDrawer);

defineComponent('kanonis-menu', KanonisMenu);

defineComponent('kanonis-menu-item', KanonisMenuItem);

defineComponent('kanonis-tooltip', KanonisTooltip);

class KanonisFilterBar extends KanonisElement {
    constructor() {
        super(...arguments);
        this.columns = 4;
    }
    static { this.styles = [
        foundationStyles,
        surfaceStyles,
        i$3 `
      :host {
        display: block;
      }
      .bar {
        display: flex;
        align-items: flex-end;
        gap: var(--kanonis-space-4);
        padding: var(--kanonis-space-5);
        background: var(--kanonis-gradient-surface, var(--kanonis-color-bg-surface));
      }
      .fields {
        display: grid;
        grid-template-columns: repeat(var(--columns, 4), minmax(8rem, 1fr));
        gap: var(--kanonis-space-3);
        min-width: 0;
        flex: 1;
      }
      .actions {
        display: flex;
        gap: var(--kanonis-space-2);
        flex: 0 0 auto;
      }
      @media ${mediaExpanded} {
        .bar {
          display: grid;
        }
        .fields {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        .actions {
          justify-content: flex-end;
        }
      }
      @media ${mediaCompact} {
        .fields {
          grid-template-columns: 1fr;
        }
        .actions {
          display: grid;
          grid-template-columns: 1fr 1fr;
        }
      }
    `,
    ]; }
    updated() {
        this.style.setProperty('--columns', String(Math.max(1, Math.min(6, this.columns))));
    }
    render() {
        return b `<section class="bar surface" part="bar" aria-label="Filters">
      <div class="fields" part="fields"><slot></slot></div>
      <div class="actions" part="actions"><slot name="actions"></slot></div>
    </section>`;
    }
}
__decorate([
    n({ type: Number })
], KanonisFilterBar.prototype, "columns", void 0);

class KanonisKpiGrid extends KanonisElement {
    constructor() {
        super(...arguments);
        this.columns = 4;
    }
    static { this.styles = [
        foundationStyles,
        i$3 `
      :host {
        display: grid;
        grid-template-columns: repeat(var(--columns, 4), minmax(0, 1fr));
        gap: var(--kanonis-space-4);
      }
      @media ${mediaWide} {
        :host {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }
      }
      @media ${mediaMedium} {
        :host {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      @media ${mediaCompact} {
        :host {
          grid-template-columns: 1fr;
        }
      }
    `,
    ]; }
    updated() {
        this.style.setProperty('--columns', String(Math.max(1, Math.min(6, this.columns))));
    }
    render() {
        return b `<slot></slot>`;
    }
}
__decorate([
    n({ type: Number })
], KanonisKpiGrid.prototype, "columns", void 0);

defineComponent('kanonis-filter-bar', KanonisFilterBar);

defineComponent('kanonis-kpi-grid', KanonisKpiGrid);

class KanonisTreeItem extends KanonisElement {
    constructor() {
        super(...arguments);
        this.label = '';
        this.value = '';
        this.href = '';
        this.expanded = false;
        this.active = false;
        this.disabled = false;
        this.hasChildren = false;
    }
    static { this.styles = [foundationStyles, i$3 `
    :host { display: block; min-width: 0; }
    .row { display: flex; align-items: center; min-height: 2.5rem; border-radius: var(--kanonis-radius-md); }
    button, a { display: flex; align-items: center; gap: var(--kanonis-space-2); width: 100%; min-height: 2.5rem; padding: var(--kanonis-space-2) var(--kanonis-space-3); border: 0; border-radius: inherit; background: transparent; color: var(--kanonis-color-text-secondary); font: inherit; font-weight: var(--kanonis-font-weight-medium); text-align: start; text-decoration: none; cursor: pointer; }
    button:hover, a:hover { background: var(--kanonis-color-bg-hover); color: var(--kanonis-color-text-primary); }
    button:focus-visible, a:focus-visible { outline: 2px solid var(--kanonis-color-focus); outline-offset: 2px; }
    :host([active]) .row { background: var(--kanonis-color-accent-soft); }
    :host([active]) button, :host([active]) a { color: var(--kanonis-color-accent-primary); }
    :host([disabled]) { opacity: .55; pointer-events: none; }
    .indicator { display: inline-grid; width: 1rem; place-items: center; transition: transform var(--kanonis-duration-fast) var(--kanonis-ease-standard); }
    :host([expanded]) .indicator { transform: rotate(90deg); }
    .indicator.empty { visibility: hidden; }
    .children { display: grid; gap: var(--kanonis-space-1); margin-inline-start: var(--kanonis-space-5); padding-inline-start: var(--kanonis-space-2); border-inline-start: 1px solid var(--kanonis-color-border-subtle); }
    .children[hidden] { display: none; }
    ::slotted(a) { display: flex; min-height: 2.25rem; align-items: center; padding-inline: var(--kanonis-space-3); border-radius: var(--kanonis-radius-md); color: var(--kanonis-color-text-secondary); font-size: var(--kanonis-font-size-sm); text-decoration: none; }
    ::slotted(a:hover) { background: var(--kanonis-color-bg-hover); color: var(--kanonis-color-text-primary); }
    ::slotted(a.active) { background: var(--kanonis-color-accent-soft); color: var(--kanonis-color-accent-primary); }
  `]; }
    syncChildren(event) {
        this.hasChildren = event.currentTarget.assignedNodes({ flatten: true })
            .some((node) => node.nodeType === Node.ELEMENT_NODE || Boolean(node.textContent?.trim()));
    }
    activate(event) {
        if (this.disabled) {
            event.preventDefault();
            return;
        }
        if (this.hasChildren && !this.href)
            this.expanded = !this.expanded;
        this.emit('kanonis-tree-activate', { value: this.value });
    }
    keydown(event) {
        if (event.key === 'ArrowRight' && this.hasChildren && !this.expanded) {
            event.preventDefault();
            this.expanded = true;
        }
        if (event.key === 'ArrowLeft' && this.expanded) {
            event.preventDefault();
            this.expanded = false;
        }
    }
    render() {
        const content = b `<span class=${`indicator ${this.hasChildren ? '' : 'empty'}`} aria-hidden="true">›</span><slot name="icon"></slot><span>${this.label || b `<slot name="label"></slot>`}</span>`;
        return b `<div role="treeitem" aria-expanded=${this.hasChildren ? String(this.expanded) : undefined} aria-selected=${String(this.active)} part="item" @keydown=${this.keydown}>
      <div class="row" part="row">${this.href ? b `<a href=${this.href} @click=${this.activate}>${content}</a>` : b `<button type="button" ?disabled=${this.disabled} @click=${this.activate}>${content}</button>`}</div>
      <div class="children" role="group" part="children" ?hidden=${!this.expanded}><slot @slotchange=${this.syncChildren}></slot></div>
    </div>`;
    }
}
__decorate([
    n()
], KanonisTreeItem.prototype, "label", void 0);
__decorate([
    n()
], KanonisTreeItem.prototype, "value", void 0);
__decorate([
    n()
], KanonisTreeItem.prototype, "href", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisTreeItem.prototype, "expanded", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisTreeItem.prototype, "active", void 0);
__decorate([
    n({ type: Boolean, reflect: true })
], KanonisTreeItem.prototype, "disabled", void 0);
__decorate([
    r()
], KanonisTreeItem.prototype, "hasChildren", void 0);

class KanonisTree extends KanonisElement {
    constructor() {
        super(...arguments);
        this.label = 'Navigation tree';
    }
    static { this.styles = [foundationStyles, i$3 `
    :host { display: block; }
    [role='tree'] { display: grid; gap: var(--kanonis-space-1); }
  `]; }
    render() {
        return b `<div role="tree" aria-label=${this.label} part="tree"><slot></slot></div>`;
    }
}
__decorate([
    n()
], KanonisTree.prototype, "label", void 0);

defineComponent('kanonis-tree', KanonisTree);

defineComponent('kanonis-tree-item', KanonisTreeItem);

defineComponent('kanonis-drop-zone', KanonisDropZone);

export { KanonisActionBar, KanonisActivityFeed, KanonisAlert, KanonisAppShell, KanonisApprovalFlow, KanonisAuditLog, KanonisAvatar, KanonisBadge, KanonisBanner, KanonisBrandMark, KanonisBreadcrumb, KanonisBreadcrumbs, KanonisBulkActions, KanonisButton, KanonisButtonGroup, KanonisCard, KanonisChangeSummary, KanonisCheckbox, KanonisChip, KanonisCoachmark, KanonisCodeBlock, KanonisCodeEditor, KanonisColumnManager, KanonisCombobox, KanonisCommandPalette, KanonisCompareView, KanonisContainer, KanonisContextMenu, KanonisDataGrid, KanonisDataTable, KanonisDatePicker, KanonisDescriptionList, KanonisDetailList, KanonisDetailSidebar, KanonisDialog, KanonisDiffViewer, KanonisDisclosure, KanonisDrawer, KanonisDropZone, KanonisElement, KanonisEmptyState, KanonisFieldArray, KanonisFileUpload, KanonisFilterBar, KanonisFilterBuilder, KanonisFormField, KanonisFormSection, KanonisGlobalSearch, KanonisGrid, KanonisHelpPanel, KanonisIcon, KanonisIconButton, KanonisIllustration, KanonisInline, KanonisInput, KanonisInputGroup, KanonisInspectorPane, KanonisJobStatus, KanonisJsonEditor, KanonisKpiGrid, KanonisList, KanonisListItem, KanonisLiveRegion, KanonisLoadingState, KanonisMaintenanceNotice, KanonisMenu, KanonisMenuItem, KanonisMetric, KanonisNavigationGroup, KanonisNotificationCenter, KanonisPageHeader, KanonisPagination, KanonisPane, KanonisPaneContent, KanonisPaneGroup, KanonisPaneHeader, KanonisPaneStack, KanonisPaneWindow, KanonisPanel, KanonisPermissionMatrix, KanonisProgress, KanonisQuickActions, KanonisRadio, KanonisRadioGroup, KanonisRange, KanonisRecordHeader, KanonisReorderItem, KanonisReorderList, KanonisRoleBadge, KanonisSavedView, KanonisScrollablePane, KanonisSearchInput, KanonisSegment, KanonisSegmentedControl, KanonisSelect, KanonisSidebar, KanonisSidebarItem, KanonisSkeleton, KanonisSplitButton, KanonisStack, KanonisStatusBadge, KanonisStepper, KanonisSwitch, KanonisTab, KanonisTabs, KanonisTaskList, KanonisTenantSwitcher, KanonisTextarea, KanonisThemeToggle, KanonisTimePicker, KanonisTimeline, KanonisToast, KanonisToastRegion, KanonisTooltip, KanonisTour, KanonisTree, KanonisTreeItem, KanonisUserMenu, KanonisValidationSummary, KanonisViewToolbar, KanonisWorkspace, KanonisWorkspaceHeader, KanonisWorkspaceTabs, announce, captureFocus, defineComponent, getFocusableElements, warnDeprecated };
//# sourceMappingURL=design-system.js.map
