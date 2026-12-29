var $p=Object.defineProperty;var Up=Object.defineProperties;var qp=Object.getOwnPropertyDescriptors;var Sc=Object.getOwnPropertySymbols;var Wp=Object.prototype.hasOwnProperty;var Gp=Object.prototype.propertyIsEnumerable;var Rc=(e,t,n)=>t in e?$p(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var k$2=(e,t)=>{for(var n in t||={})Wp.call(t,n)&&Rc(e,n,t[n]);if(Sc)for(var n of Sc(t))Gp.call(t,n)&&Rc(e,n,t[n]);return e};var V$1=(e,t)=>Up(e,qp(t));function w$1(e){return typeof e==`function`}function Ac(e){return e&&w$1(e.schedule)}function Oc(e){return e[e.length-1]}function Cr$2(e){return w$1(Oc(e))?e.pop():void 0}function We$1(e){return Ac(Oc(e))?e.pop():void 0}function WI(e,t,n,r){var o=arguments.length,i=o<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)i=Reflect.decorate(e,t,n,r);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(i=(o<3?s(i):o>3?s(t,n,i):s(t,n))||i);return o>3&&i&&Object.defineProperty(t,n,i),i}function Pc(e,t,n,r){function o(i){return i instanceof n?i:new n(function(s){s(i)})}return new(n||(n=Promise))(function(i,s){function a(u){try{l(r.next(u))}catch(d){s(d)}}function c(u){try{l(r.throw(u))}catch(d){s(d)}}function l(u){u.done?i(u.value):o(u.value).then(a,c)}l((r=r.apply(e,t||[])).next())})}function kc(e){var t=typeof Symbol==`function`&&Symbol.iterator,n=t&&e[t],r=0;if(n)return n.call(e);if(e&&typeof e.length==`number`)return{next:function(){return e&&r>=e.length&&(e=void 0),{value:e&&e[r++],done:!e}}};throw new TypeError(t?`Object is not iterable.`:`Symbol.iterator is not defined.`)}function lt$2(e){return this instanceof lt$2?(this.v=e,this):new lt$2(e)}function Lc(e,t,n){if(!Symbol.asyncIterator)throw new TypeError(`Symbol.asyncIterator is not defined.`);var r=n.apply(e,t||[]),o,i=[];return o=Object.create((typeof AsyncIterator==`function`?AsyncIterator:Object).prototype),a(`next`),a(`throw`),a(`return`,s),o[Symbol.asyncIterator]=function(){return this},o;function s(f){return function(h){return Promise.resolve(h).then(f,d)}}function a(f,h){r[f]&&(o[f]=function(m){return new Promise(function(T,D){i.push([f,m,T,D])>1||c(f,m)})},h&&(o[f]=h(o[f])))}function c(f,h){try{l(r[f](h))}catch(m){p(i[0][3],m)}}function l(f){f.value instanceof lt$2?Promise.resolve(f.value.v).then(u,d):p(i[0][2],f)}function u(f){c(`next`,f)}function d(f){c(`throw`,f)}function p(f,h){f(h),i.shift(),i.length&&c(i[0][0],i[0][1])}}function Fc(e){if(!Symbol.asyncIterator)throw new TypeError(`Symbol.asyncIterator is not defined.`);var t=e[Symbol.asyncIterator],n;return t?t.call(e):(e=typeof kc==`function`?kc(e):e[Symbol.iterator](),n={},r(`next`),r(`throw`),r(`return`),n[Symbol.asyncIterator]=function(){return this},n);function r(i){n[i]=e[i]&&function(s){return new Promise(function(a,c){s=e[i](s),o(a,c,s.done,s.value)})}}function o(i,s,a,c){Promise.resolve(c).then(function(l){i({value:l,done:a})},s)}}var Mr$2=(e=>e&&typeof e.length==`number`&&typeof e!=`function`);function _r$2(e){return w$1(e?.then)}function Gt$1(e){let n=e(r=>{Error.call(r),r.stack=new Error().stack});return n.prototype=Object.create(Error.prototype),n.prototype.constructor=n,n}var Nr$1=Gt$1(e=>function(n){e(this),this.message=n?`${n.length} errors occurred during unsubscription:
${n.map((r,o)=>`${o+1}) ${r.toString()}`).join(`
  `)}`:``,this.name=`UnsubscriptionError`,this.errors=n});function ut$2(e,t){if(e){let n=e.indexOf(t);0<=n&&e.splice(n,1)}}var W$2=class e{constructor(t){this.initialTeardown=t,this.closed=!1,this._parentage=null,this._finalizers=null}unsubscribe(){let t;if(!this.closed){this.closed=!0;let{_parentage:n}=this;if(n)if(this._parentage=null,Array.isArray(n))for(let i of n)i.remove(this);else n.remove(this);let{initialTeardown:r}=this;if(w$1(r))try{r()}catch(i){t=i instanceof Nr$1?i.errors:[i]}let{_finalizers:o}=this;if(o){this._finalizers=null;for(let i of o)try{jc(i)}catch(s){t=t??[],s instanceof Nr$1?t=[...t,...s.errors]:t.push(s)}}if(t)throw new Nr$1(t)}}add(t){var n;if(t&&t!==this)if(this.closed)jc(t);else{if(t instanceof e){if(t.closed||t._hasParent(this))return;t._addParent(this)}(this._finalizers=(n=this._finalizers)!==null&&n!==void 0?n:[]).push(t)}}_hasParent(t){let{_parentage:n}=this;return n===t||Array.isArray(n)&&n.includes(t)}_addParent(t){let{_parentage:n}=this;this._parentage=Array.isArray(n)?(n.push(t),n):n?[n,t]:t}_removeParent(t){let{_parentage:n}=this;n===t?this._parentage=null:Array.isArray(n)&&ut$2(n,t)}remove(t){let{_finalizers:n}=this;n&&ut$2(n,t),t instanceof e&&t._removeParent(this)}};W$2.EMPTY=(()=>{let e=new W$2;return e.closed=!0,e})();var _i$2=W$2.EMPTY;function xr$1(e){return e instanceof W$2||e&&`closed`in e&&w$1(e.remove)&&w$1(e.add)&&w$1(e.unsubscribe)}function jc(e){w$1(e)?e():e.unsubscribe()}var ye$1={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1};var zt$2={setTimeout(e,t,...n){let{delegate:r}=zt$2;return r?.setTimeout?r.setTimeout(e,t,...n):setTimeout(e,t,...n)},clearTimeout(e){let{delegate:t}=zt$2;return(t?.clearTimeout||clearTimeout)(e)},delegate:void 0};function Sr$2(e){zt$2.setTimeout(()=>{let{onUnhandledError:t}=ye$1;if(t)t(e);else throw e})}function Nn(){}var Vc=Ni$1(`C`,void 0,void 0);function Hc(e){return Ni$1(`E`,void 0,e)}function Bc(e){return Ni$1(`N`,e,void 0)}function Ni$1(e,t,n){return{kind:e,value:t,error:n}}var dt$1=null;function Qt$2(e){if(ye$1.useDeprecatedSynchronousErrorHandling){let t=!dt$1;if(t&&(dt$1={errorThrown:!1,error:null}),e(),t){let{errorThrown:n,error:r}=dt$1;if(dt$1=null,n)throw r}}else e()}function $c(e){ye$1.useDeprecatedSynchronousErrorHandling&&dt$1&&(dt$1.errorThrown=!0,dt$1.error=e)}var ft$2=class extends W$2{constructor(t){super(),this.isStopped=!1,t?(this.destination=t,xr$1(t)&&t.add(this)):this.destination=Zp}static create(t,n,r){return new Oe$2(t,n,r)}next(t){this.isStopped?Si$2(Bc(t),this):this._next(t)}error(t){this.isStopped?Si$2(Hc(t),this):(this.isStopped=!0,this._error(t))}complete(){this.isStopped?Si$2(Vc,this):(this.isStopped=!0,this._complete())}unsubscribe(){this.closed||(this.isStopped=!0,super.unsubscribe(),this.destination=null)}_next(t){this.destination.next(t)}_error(t){try{this.destination.error(t)}finally{this.unsubscribe()}}_complete(){try{this.destination.complete()}finally{this.unsubscribe()}}};var zp=Function.prototype.bind;function xi$2(e,t){return zp.call(e,t)}var Ri$1=class{constructor(t){this.partialObserver=t}next(t){let{partialObserver:n}=this;if(n.next)try{n.next(t)}catch(r){Rr$2(r)}}error(t){let{partialObserver:n}=this;if(n.error)try{n.error(t)}catch(r){Rr$2(r)}else Rr$2(t)}complete(){let{partialObserver:t}=this;if(t.complete)try{t.complete()}catch(n){Rr$2(n)}}};var Oe$2=class extends ft$2{constructor(t,n,r){super();let o;if(w$1(t)||!t)o={next:t??void 0,error:n??void 0,complete:r??void 0};else{let i;this&&ye$1.useDeprecatedNextContext?(i=Object.create(t),i.unsubscribe=()=>this.unsubscribe(),o={next:t.next&&xi$2(t.next,i),error:t.error&&xi$2(t.error,i),complete:t.complete&&xi$2(t.complete,i)}):o=t}this.destination=new Ri$1(o)}};function Rr$2(e){ye$1.useDeprecatedSynchronousErrorHandling?$c(e):Sr$2(e)}function Qp(e){throw e}function Si$2(e,t){let{onStoppedNotification:n}=ye$1;n&&zt$2.setTimeout(()=>n(e,t))}var Zp={closed:!0,next:Nn,error:Qp,complete:Nn};var Zt$1=typeof Symbol==`function`&&Symbol.observable||`@@observable`;function ve(e){return e}function Yp(...e){return Ai$1(e)}function Ai$1(e){return e.length===0?ve:e.length===1?e[0]:function(n){return e.reduce((r,o)=>o(r),n)}}var M=class e{constructor(t){t&&(this._subscribe=t)}lift(t){let n=new e;return n.source=this,n.operator=t,n}subscribe(t,n,r){let o=Kp(t)?t:new Oe$2(t,n,r);return Qt$2(()=>{let{operator:i,source:s}=this;o.add(i?i.call(o,s):s?this._subscribe(o):this._trySubscribe(o))}),o}_trySubscribe(t){try{return this._subscribe(t)}catch(n){t.error(n)}}forEach(t,n){return n=Uc(n),new n((r,o)=>{let i=new Oe$2({next:s=>{try{t(s)}catch(a){o(a),i.unsubscribe()}},error:o,complete:r});this.subscribe(i)})}_subscribe(t){var n;return(n=this.source)===null||n===void 0?void 0:n.subscribe(t)}[Zt$1](){return this}pipe(...t){return Ai$1(t)(this)}toPromise(t){return t=Uc(t),new t((n,r)=>{let o;this.subscribe(i=>o=i,i=>r(i),()=>n(o))})}};M.create=e=>new M(e);function Uc(e){var t;return(t=e??ye$1.Promise)!==null&&t!==void 0?t:Promise}function Jp(e){return e&&w$1(e.next)&&w$1(e.error)&&w$1(e.complete)}function Kp(e){return e&&e instanceof ft$2||Jp(e)&&xr$1(e)}function Ar$2(e){return w$1(e[Zt$1])}function Or$1(e){return Symbol.asyncIterator&&w$1(e?.[Symbol.asyncIterator])}function kr$1(e){return new TypeError(`You provided ${e!==null&&typeof e==`object`?`an invalid object`:`'${e}'`} where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.`)}function Xp(){return typeof Symbol!=`function`||!Symbol.iterator?`@@iterator`:Symbol.iterator}var Pr$1=Xp();function Lr$1(e){return w$1(e?.[Pr$1])}function Fr$1(e){return Lc(this,arguments,function*(){let n=e.getReader();try{for(;;){let{value:r,done:o}=yield lt$2(n.read());if(o)return yield lt$2(void 0);yield yield lt$2(r)}}finally{n.releaseLock()}})}function jr$1(e){return w$1(e?.getReader)}function P(e){if(e instanceof M)return e;if(e!=null){if(Ar$2(e))return eh(e);if(Mr$2(e))return th(e);if(_r$2(e))return nh(e);if(Or$1(e))return qc(e);if(Lr$1(e))return rh(e);if(jr$1(e))return oh(e)}throw kr$1(e)}function eh(e){return new M(t=>{let n=e[Zt$1]();if(w$1(n.subscribe))return n.subscribe(t);throw new TypeError(`Provided object does not correctly implement Symbol.observable`)})}function th(e){return new M(t=>{for(let n=0;n<e.length&&!t.closed;n++)t.next(e[n]);t.complete()})}function nh(e){return new M(t=>{e.then(n=>{t.closed||(t.next(n),t.complete())},n=>t.error(n)).then(null,Sr$2)})}function rh(e){return new M(t=>{for(let n of e)if(t.next(n),t.closed)return;t.complete()})}function qc(e){return new M(t=>{ih(e,t).catch(n=>t.error(n))})}function oh(e){return qc(Fr$1(e))}function ih(e,t){var n,r,o,i;return Pc(this,void 0,void 0,function*(){try{for(n=Fc(e);r=yield n.next(),!r.done;){let s=r.value;if(t.next(s),t.closed)return}}catch(s){o={error:s}}finally{try{r&&!r.done&&(i=n.return)&&(yield i.call(n))}finally{if(o)throw o.error}}t.complete()})}function re$2(e,t,n,r=0,o=!1){let i=t.schedule(function(){n(),o?e.add(this.schedule(null,r)):this.unsubscribe()},r);if(e.add(i),!o)return i}function sh(e){return w$1(e?.lift)}function N$2(e){return t=>{if(sh(t))return t.lift(function(n){try{return e(n,this)}catch(r){this.error(r)}});throw new TypeError(`Unable to lift unknown Observable type`)}}function S$1(e,t,n,r,o){return new Oi$1(e,t,n,r,o)}var Oi$1=class extends ft$2{constructor(t,n,r,o,i,s){super(t),this.onFinalize=i,this.shouldUnsubscribe=s,this._next=n?function(a){try{n(a)}catch(c){t.error(c)}}:super._next,this._error=o?function(a){try{o(a)}catch(c){t.error(c)}finally{this.unsubscribe()}}:super._error,this._complete=r?function(){try{r()}catch(a){t.error(a)}finally{this.unsubscribe()}}:super._complete}unsubscribe(){var t;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){let{closed:n}=this;super.unsubscribe(),!n&&((t=this.onFinalize)===null||t===void 0||t.call(this))}}};function Vr$1(e,t=0){return N$2((n,r)=>{n.subscribe(S$1(r,o=>re$2(r,e,()=>r.next(o),t),()=>re$2(r,e,()=>r.complete(),t),o=>re$2(r,e,()=>r.error(o),t)))})}function Hr$1(e,t=0){return N$2((n,r)=>{r.add(e.schedule(()=>n.subscribe(r),t))})}function Wc(e,t){return P(e).pipe(Hr$1(t),Vr$1(t))}function Gc(e,t){return P(e).pipe(Hr$1(t),Vr$1(t))}function zc(e,t){return new M(n=>{let r=0;return t.schedule(function(){r===e.length?n.complete():(n.next(e[r++]),n.closed||this.schedule())})})}function Qc(e,t){return new M(n=>{let r;return re$2(n,t,()=>{r=e[Pr$1](),re$2(n,t,()=>{let o,i;try{({value:o,done:i}=r.next())}catch(s){n.error(s);return}i?n.complete():n.next(o)},0,!0)}),()=>w$1(r?.return)&&r.return()})}function Br$1(e,t){if(!e)throw new Error(`Iterable cannot be null`);return new M(n=>{re$2(n,t,()=>{let r=e[Symbol.asyncIterator]();re$2(n,t,()=>{r.next().then(o=>{o.done?n.complete():n.next(o.value)})},0,!0)})})}function Zc(e,t){return Br$1(Fr$1(e),t)}function Yc(e,t){if(e!=null){if(Ar$2(e))return Wc(e,t);if(Mr$2(e))return zc(e,t);if(_r$2(e))return Gc(e,t);if(Or$1(e))return Br$1(e,t);if(Lr$1(e))return Qc(e,t);if(jr$1(e))return Zc(e,t)}throw kr$1(e)}function Ge$1(e,t){return t?Yc(e,t):P(e)}function ki$2(...e){return Ge$1(e,We$1(e))}function X$2(e,t){return N$2((n,r)=>{let o=0;n.subscribe(S$1(r,i=>{r.next(e.call(t,i,o++))}))})}var{isArray:ah}=Array,{getPrototypeOf:ch,prototype:lh,keys:uh}=Object;function $r$1(e){if(e.length===1){let t=e[0];if(ah(t))return{args:t,keys:null};if(dh(t)){let n=uh(t);return{args:n.map(r=>t[r]),keys:n}}}return{args:e,keys:null}}function dh(e){return e&&typeof e==`object`&&ch(e)===lh}var{isArray:fh}=Array;function ph(e,t){return fh(t)?e(...t):e(t)}function Ur$1(e){return X$2(t=>ph(e,t))}function qr$1(e,t){return e.reduce((n,r,o)=>(n[r]=t[o],n),{})}function hh(...e){let t=Cr$2(e),{args:n,keys:r}=$r$1(e),o=new M(i=>{let{length:s}=n;if(!s){i.complete();return}let a=new Array(s),c=s,l=s;for(let u=0;u<s;u++){let d=!1;P(n[u]).subscribe(S$1(i,p=>{d||(d=!0,l--),a[u]=p},()=>c--,void 0,()=>{(!c||!d)&&(l||i.next(r?qr$1(r,a):a),i.complete())}))}});return t?o.pipe(Ur$1(t)):o}function Pi$1(e){return N$2((t,n)=>{let r=null,o=!1,i;r=t.subscribe(S$1(n,void 0,void 0,s=>{i=P(e(s,Pi$1(e)(t))),r?(r.unsubscribe(),r=null,i.subscribe(n)):o=!0})),o&&(r.unsubscribe(),r=null,i.subscribe(n))})}var Wr$1=class extends W$2{constructor(t,n){super()}schedule(t,n=0){return this}};var xn={setInterval(e,t,...n){let{delegate:r}=xn;return r?.setInterval?r.setInterval(e,t,...n):setInterval(e,t,...n)},clearInterval(e){let{delegate:t}=xn;return(t?.clearInterval||clearInterval)(e)},delegate:void 0};var Gr$1=class extends Wr$1{constructor(t,n){super(t,n),this.scheduler=t,this.work=n,this.pending=!1}schedule(t,n=0){var r;if(this.closed)return this;this.state=t;let o=this.id,i=this.scheduler;return o!=null&&(this.id=this.recycleAsyncId(i,o,n)),this.pending=!0,this.delay=n,this.id=(r=this.id)!==null&&r!==void 0?r:this.requestAsyncId(i,this.id,n),this}requestAsyncId(t,n,r=0){return xn.setInterval(t.flush.bind(t,this),r)}recycleAsyncId(t,n,r=0){if(r!=null&&this.delay===r&&this.pending===!1)return n;n!=null&&xn.clearInterval(n)}execute(t,n){if(this.closed)return new Error(`executing a cancelled action`);this.pending=!1;let r=this._execute(t,n);if(r)return r;this.pending===!1&&this.id!=null&&(this.id=this.recycleAsyncId(this.scheduler,this.id,null))}_execute(t,n){let r=!1,o;try{this.work(t)}catch(i){r=!0,o=i||new Error(`Scheduled action threw falsy error`)}if(r)return this.unsubscribe(),o}unsubscribe(){if(!this.closed){let{id:t,scheduler:n}=this,{actions:r}=n;this.work=this.state=this.scheduler=null,this.pending=!1,ut$2(r,this),t!=null&&(this.id=this.recycleAsyncId(n,t,null)),this.delay=null,super.unsubscribe()}}};var Sn={now(){return(Sn.delegate||Date).now()},delegate:void 0};var Li$1=(()=>{class e{constructor(n,r=e.now){this.schedulerActionCtor=n,this.now=r}schedule(n,r=0,o){return new this.schedulerActionCtor(this,n).schedule(o,r)}}return e.now=Sn.now,e})();var zr$1=class extends Li$1{constructor(t,n=Li$1.now){super(t,n),this.actions=[],this._active=!1}flush(t){let{actions:n}=this;if(this._active){n.push(t);return}let r;this._active=!0;do if(r=t.execute(t.state,t.delay))break;while(t=n.shift());if(this._active=!1,r){for(;t=n.shift();)t.unsubscribe();throw r}}};var Jc=new zr$1(Gr$1);function gh(e,t=Jc){return N$2((n,r)=>{let o=null,i=null,s=null,a=()=>{if(o){o.unsubscribe(),o=null;let l=i;i=null,r.next(l)}};function c(){let l=s+e,u=t.now();if(u<l){o=this.schedule(void 0,l-u),r.add(o);return}a()}n.subscribe(S$1(r,l=>{i=l,s=t.now(),o||(o=t.schedule(c,e),r.add(o))},()=>{a(),r.complete()},void 0,()=>{i=o=null}))})}function Qr$1(e){return N$2((t,n)=>{try{t.subscribe(n)}finally{n.add(e)}})}function Fi$1(e,t){return N$2((n,r)=>{let o=null,i=0,s=!1,a=()=>s&&!o&&r.complete();n.subscribe(S$1(r,c=>{o?.unsubscribe();let l=0,u=i++;P(e(c,u)).subscribe(o=S$1(r,d=>r.next(t?t(c,d,u,l++):d),()=>{o=null,a()}))},()=>{s=!0,a()}))})}function Kc(e,t,n){let r=w$1(e)||t||n?{next:e,error:t,complete:n}:e;return r?N$2((o,i)=>{var s;(s=r.subscribe)===null||s===void 0||s.call(r);let a=!0;o.subscribe(S$1(i,c=>{var l;(l=r.next)===null||l===void 0||l.call(r,c),i.next(c)},()=>{var c;a=!1,(c=r.complete)===null||c===void 0||c.call(r),i.complete()},c=>{var l;a=!1,(l=r.error)===null||l===void 0||l.call(r,c),i.error(c)},()=>{var c,l;a&&((c=r.unsubscribe)===null||c===void 0||c.call(r)),(l=r.finalize)===null||l===void 0||l.call(r)}))}):ve}var Xc=Gt$1(e=>function(){e(this),this.name=`ObjectUnsubscribedError`,this.message=`object unsubscribed`});var Y$2=class extends M{constructor(){super(),this.closed=!1,this.currentObservers=null,this.observers=[],this.isStopped=!1,this.hasError=!1,this.thrownError=null}lift(t){let n=new Zr$1(this,this);return n.operator=t,n}_throwIfClosed(){if(this.closed)throw new Xc}next(t){Qt$2(()=>{if(this._throwIfClosed(),!this.isStopped){this.currentObservers||(this.currentObservers=Array.from(this.observers));for(let n of this.currentObservers)n.next(t)}})}error(t){Qt$2(()=>{if(this._throwIfClosed(),!this.isStopped){this.hasError=this.isStopped=!0,this.thrownError=t;let{observers:n}=this;for(;n.length;)n.shift().error(t)}})}complete(){Qt$2(()=>{if(this._throwIfClosed(),!this.isStopped){this.isStopped=!0;let{observers:t}=this;for(;t.length;)t.shift().complete()}})}unsubscribe(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null}get observed(){var t;return((t=this.observers)===null||t===void 0?void 0:t.length)>0}_trySubscribe(t){return this._throwIfClosed(),super._trySubscribe(t)}_subscribe(t){return this._throwIfClosed(),this._checkFinalizedStatuses(t),this._innerSubscribe(t)}_innerSubscribe(t){let{hasError:n,isStopped:r,observers:o}=this;return n||r?_i$2:(this.currentObservers=null,o.push(t),new W$2(()=>{this.currentObservers=null,ut$2(o,t)}))}_checkFinalizedStatuses(t){let{hasError:n,thrownError:r,isStopped:o}=this;n?t.error(r):o&&t.complete()}asObservable(){let t=new M;return t.source=this,t}};Y$2.create=(e,t)=>new Zr$1(e,t);var Zr$1=class extends Y$2{constructor(t,n){super(),this.destination=t,this.source=n}next(t){var n,r;(r=(n=this.destination)===null||n===void 0?void 0:n.next)===null||r===void 0||r.call(n,t)}error(t){var n,r;(r=(n=this.destination)===null||n===void 0?void 0:n.error)===null||r===void 0||r.call(n,t)}complete(){var t,n;(n=(t=this.destination)===null||t===void 0?void 0:t.complete)===null||n===void 0||n.call(t)}_subscribe(t){var n,r;return(r=(n=this.source)===null||n===void 0?void 0:n.subscribe(t))!==null&&r!==void 0?r:_i$2}};var Rn=class extends Y$2{constructor(t){super(),this._value=t}get value(){return this.getValue()}_subscribe(t){let n=super._subscribe(t);return!n.closed&&t.next(this._value),n}getValue(){let{hasError:t,thrownError:n,_value:r}=this;if(t)throw n;return this._throwIfClosed(),r}next(t){super.next(this._value=t)}};var pt$1=class extends Y$2{constructor(t=Infinity,n=Infinity,r=Sn){super(),this._bufferSize=t,this._windowTime=n,this._timestampProvider=r,this._buffer=[],this._infiniteTimeWindow=!0,this._infiniteTimeWindow=n===Infinity,this._bufferSize=Math.max(1,t),this._windowTime=Math.max(1,n)}next(t){let{isStopped:n,_buffer:r,_infiniteTimeWindow:o,_timestampProvider:i,_windowTime:s}=this;n||(r.push(t),!o&&r.push(i.now()+s)),this._trimBuffer(),super.next(t)}_subscribe(t){this._throwIfClosed(),this._trimBuffer();let n=this._innerSubscribe(t),{_infiniteTimeWindow:r,_buffer:o}=this,i=o.slice();for(let s=0;s<i.length&&!t.closed;s+=r?1:2)t.next(i[s]);return this._checkFinalizedStatuses(t),n}_trimBuffer(){let{_bufferSize:t,_timestampProvider:n,_buffer:r,_infiniteTimeWindow:o}=this,i=(o?1:2)*t;if(t<Infinity&&i<r.length&&r.splice(0,r.length-i),!o){let s=n.now(),a=0;for(let c=1;c<r.length&&r[c]<=s;c+=2)a=c;a&&r.splice(0,a+1)}}};var An=new M(e=>e.complete());function mh(e,t){let n=w$1(e)?e:()=>e,r=o=>o.error(n());return new M(t?o=>t.schedule(r,0,o):r)}function yh(e){return!!e&&(e instanceof M||w$1(e.lift)&&w$1(e.subscribe))}var On=Gt$1(e=>function(){e(this),this.name=`EmptyError`,this.message=`no elements in sequence`});function vh(...e){let t=We$1(e),n=Cr$2(e),{args:r,keys:o}=$r$1(e);if(r.length===0)return Ge$1([],t);let i=new M(Eh(r,t,o?s=>qr$1(o,s):ve));return n?i.pipe(Ur$1(n)):i}function Eh(e,t,n=ve){return r=>{el(t,()=>{let{length:o}=e,i=new Array(o),s=o,a=o;for(let c=0;c<o;c++)el(t,()=>{let l=Ge$1(e[c],t),u=!1;l.subscribe(S$1(r,d=>{i[c]=d,u||(u=!0,a--),a||r.next(n(i.slice()))},()=>{--s||r.complete()}))},r)},r)}}function el(e,t,n){e?re$2(n,e,t):t()}function tl(e,t,n,r,o,i,s,a){let c=[],l=0,u=0,d=!1,p=()=>{d&&!c.length&&!l&&t.complete()},f=m=>l<r?h(m):c.push(m),h=m=>{i&&t.next(m),l++;let T=!1;P(n(m,u++)).subscribe(S$1(t,D=>{o?.(D),i?f(D):t.next(D)},()=>{T=!0},void 0,()=>{if(T)try{for(l--;c.length&&l<r;){let D=c.shift();s?re$2(t,s,()=>h(D)):h(D)}p()}catch(D){t.error(D)}}))};return e.subscribe(S$1(t,f,()=>{d=!0,p()})),()=>{a?.()}}function ht$2(e,t,n=Infinity){return w$1(t)?ht$2((r,o)=>X$2((i,s)=>t(r,i,o,s))(P(e(r,o))),n):(typeof t==`number`&&(n=t),N$2((r,o)=>tl(r,o,e,n)))}function nl(e=Infinity){return ht$2(ve,e)}function rl(){return nl(1)}function Yr$1(...e){return rl()(Ge$1(e,We$1(e)))}function Ih(e){return new M(t=>{P(e()).subscribe(t)})}function Yt$2(e,t){return N$2((n,r)=>{let o=0;n.subscribe(S$1(r,i=>e.call(t,i,o++)&&r.next(i)))})}function ji$1(e,t){return w$1(t)?ht$2(e,t,1):ht$2(e,1)}function ol(e){return N$2((t,n)=>{let r=!1;t.subscribe(S$1(n,o=>{r=!0,n.next(o)},()=>{r||n.next(e),n.complete()}))})}function Vi$1(e){return e<=0?()=>An:N$2((t,n)=>{let r=0;t.subscribe(S$1(n,o=>{++r<=e&&(n.next(o),e<=r&&n.complete())}))})}function il(e=Dh){return N$2((t,n)=>{let r=!1;t.subscribe(S$1(n,o=>{r=!0,n.next(o)},()=>r?n.complete():n.error(e())))})}function Dh(){return new On}function bh(e,t){let n=arguments.length>=2;return r=>r.pipe(e?Yt$2((o,i)=>e(o,i,r)):ve,Vi$1(1),n?ol(t):il(()=>new On))}function wh(e){return e<=0?()=>An:N$2((t,n)=>{let r=[];t.subscribe(S$1(n,o=>{r.push(o),e<r.length&&r.shift()},()=>{for(let o of r)n.next(o);n.complete()},void 0,()=>{r=null}))})}function sl(e={}){let{connector:t=()=>new Y$2,resetOnError:n=!0,resetOnComplete:r=!0,resetOnRefCountZero:o=!0}=e;return i=>{let s,a,c,l=0,u=!1,d=!1,p=()=>{a?.unsubscribe(),a=void 0},f=()=>{p(),s=c=void 0,u=d=!1},h=()=>{let m=s;f(),m?.unsubscribe()};return N$2((m,T)=>{l++,!d&&!u&&p();let D=c=c??t();T.add(()=>{l--,l===0&&!d&&!u&&(a=Hi$1(h,o))}),D.subscribe(T),!s&&l>0&&(s=new Oe$2({next:U=>D.next(U),error:U=>{d=!0,p(),a=Hi$1(f,n,U),D.error(U)},complete:()=>{u=!0,p(),a=Hi$1(f,r),D.complete()}}),P(m).subscribe(s))})(i)}}function Hi$1(e,t,...n){if(t===!0){e();return}if(t===!1)return;let r=new Oe$2({next:()=>{r.unsubscribe(),e()}});return P(t(...n)).subscribe(r)}function Bi$1(e,t,n){let r,o=!1;return e&&typeof e==`object`?{bufferSize:r=Infinity,windowTime:t=Infinity,refCount:o=!1,scheduler:n}=e:r=e??Infinity,sl({connector:()=>new pt$1(r,t,n),resetOnError:!0,resetOnComplete:!1,resetOnRefCountZero:o})}function al(...e){let t=We$1(e);return N$2((n,r)=>{(t?Yr$1(e,n,t):Yr$1(e,n)).subscribe(r)})}function Th(e){return N$2((t,n)=>{P(e).subscribe(S$1(n,()=>n.complete(),Nn)),!n.closed&&t.subscribe(n)})}var ee$1=null;var Jr$1=!1;var gt$2=1;var Ch=null;var B$2=Symbol(`SIGNAL`);function y$1(e){let t=ee$1;return ee$1=e,t}function Kr$1(){return ee$1}var ze$1={version:0,lastCleanEpoch:0,dirty:!1,producers:void 0,producersTail:void 0,consumers:void 0,consumersTail:void 0,recomputing:!1,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,kind:`unknown`,producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function vt$2(e){if(Jr$1)throw new Error(``);if(ee$1===null)return;ee$1.consumerOnSignalRead(e);let t=ee$1.producersTail;if(t!==void 0&&t.producer===e)return;let n,r=ee$1.recomputing;if(r&&(n=t!==void 0?t.nextProducer:ee$1.producers,n!==void 0&&n.producer===e)){ee$1.producersTail=n,n.lastReadVersion=e.version,n.knownValidAtEpoch=gt$2;return}let o=e.consumersTail;if(o!==void 0&&o.consumer===ee$1&&(!r||o.knownValidAtEpoch===gt$2))return;let i=Kt$1(ee$1),s={producer:e,consumer:ee$1,nextProducer:n,prevConsumer:void 0,knownValidAtEpoch:gt$2,lastReadVersion:e.version,nextConsumer:void 0};ee$1.producersTail=s,t!==void 0?t.nextProducer=s:ee$1.producers=s,i&&dl(e,s)}function cl(){gt$2++}function Et$1(e){if(!(Kt$1(e)&&!e.dirty)&&!(!e.dirty&&e.lastCleanEpoch===gt$2)){if(!e.producerMustRecompute(e)&&!kn(e)){Jt$1(e);return}e.producerRecomputeValue(e),Jt$1(e)}}function $i$2(e){if(e.consumers===void 0)return;let t=Jr$1;Jr$1=!0;try{for(let n=e.consumers;n!==void 0;n=n.nextConsumer){let r=n.consumer;r.dirty||Mh(r)}}finally{Jr$1=t}}function Ui$1(){return ee$1?.consumerAllowSignalWrites!==!1}function Mh(e){e.dirty=!0,$i$2(e),e.consumerMarkedDirty?.(e)}function Jt$1(e){e.dirty=!1,e.lastCleanEpoch=gt$2}function Qe$2(e){return e&&ll(e),y$1(e)}function ll(e){if(e.producersTail?.knownValidAtEpoch===gt$2){let t=e.producers;for(;t!==void 0;)t.knownValidAtEpoch=null,t=t.nextProducer}e.producersTail=void 0,e.recomputing=!0}function It$2(e,t){y$1(t),e&&ul(e)}function ul(e){e.recomputing=!1;let t=e.producersTail,n=t!==void 0?t.nextProducer:e.producers;if(n!==void 0){if(Kt$1(e))do n=qi$1(n);while(n!==void 0);t!==void 0?t.nextProducer=void 0:e.producers=void 0}}function kn(e){for(let t=e.producers;t!==void 0;t=t.nextProducer){let n=t.producer,r=t.lastReadVersion;if(r!==n.version||(Et$1(n),r!==n.version))return!0}return!1}function Dt$2(e){if(Kt$1(e)){let t=e.producers;for(;t!==void 0;)t=qi$1(t)}e.producers=void 0,e.producersTail=void 0,e.consumers=void 0,e.consumersTail=void 0}function dl(e,t){let n=e.consumersTail,r=Kt$1(e);if(n!==void 0?(t.nextConsumer=n.nextConsumer,n.nextConsumer=t):(t.nextConsumer=void 0,e.consumers=t),t.prevConsumer=n,e.consumersTail=t,!r)for(let o=e.producers;o!==void 0;o=o.nextProducer)dl(o.producer,o)}function qi$1(e){let t=e.producer,n=e.nextProducer,r=e.nextConsumer,o=e.prevConsumer;if(e.nextConsumer=void 0,e.prevConsumer=void 0,r!==void 0?r.prevConsumer=o:t.consumersTail=o,o!==void 0)o.nextConsumer=r;else if(t.consumers=r,!Kt$1(t)){let i=t.producers;for(;i!==void 0;)i=qi$1(i)}return n}function Kt$1(e){return e.consumerIsAlwaysLive||e.consumers!==void 0}function Pn(e){Ch?.(e)}function Ln(e,t){return Object.is(e,t)}function Fn(e,t){let n=Object.create(_h);n.computation=e,t!==void 0&&(n.equal=t);let r=()=>{if(Et$1(n),vt$2(n),n.value===be)throw n.error;return n.value};return r[B$2]=n,Pn(n),r}var mt$2=Symbol(`UNSET`);var yt$2=Symbol(`COMPUTING`);var be=Symbol(`ERRORED`);var _h=V$1(k$2({},ze$1),{value:mt$2,dirty:!0,error:null,equal:Ln,kind:`computed`,producerMustRecompute(e){return e.value===mt$2||e.value===yt$2},producerRecomputeValue(e){if(e.value===yt$2)throw new Error(``);let t=e.value;e.value=yt$2;let n=Qe$2(e),r,o=!1;try{r=e.computation(),y$1(null),o=t!==mt$2&&t!==be&&r!==be&&e.equal(t,r)}catch(i){r=be,e.error=i}finally{It$2(e,n)}if(o){e.value=t;return}e.value=r,e.version++}});function Nh(){throw new Error}var fl=Nh;function pl(e){fl(e)}function Wi$1(e){fl=e}var xh=null;function Gi$1(e,t){let n=Object.create(eo$2);n.value=e,t!==void 0&&(n.equal=t);let r=()=>hl(n);return r[B$2]=n,Pn(n),[r,s=>bt$1(n,s),s=>Xr$1(n,s)]}function hl(e){return vt$2(e),e.value}function bt$1(e,t){Ui$1()||pl(e),e.equal(e.value,t)||(e.value=t,Sh(e))}function Xr$1(e,t){Ui$1()||pl(e),bt$1(e,t(e.value))}var eo$2=V$1(k$2({},ze$1),{equal:Ln,value:void 0,kind:`signal`});function Sh(e){e.version++,cl(),$i$2(e),xh?.(e)}var zi$2=V$1(k$2({},ze$1),{consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,dirty:!0,kind:`effect`});function Qi$1(e){if(e.dirty=!1,e.version>0&&!kn(e))return;e.version++;let t=Qe$2(e);try{e.cleanup(),e.fn()}finally{It$2(e,t)}}var Zi$1;function to$2(){return Zi$1}function we$1(e){let t=Zi$1;return Zi$1=e,t}var gl=Symbol(`NotFound`);function Xt$1(e){return e===gl||e?.name===`ɵNotFound`}function Yi$1(e,t,n){let r=Object.create(Rh);r.source=e,r.computation=t,n!=null&&(r.equal=n);let i=()=>{if(Et$1(r),vt$2(r),r.value===be)throw r.error;return r.value};return i[B$2]=r,Pn(r),i}function Ji$1(e,t){Et$1(e),bt$1(e,t),Jt$1(e)}function ml(e,t){if(Et$1(e),e.value===be)throw e.error;Xr$1(e,t),Jt$1(e)}var Rh=V$1(k$2({},ze$1),{value:mt$2,dirty:!0,error:null,equal:Ln,kind:`linkedSignal`,producerMustRecompute(e){return e.value===mt$2||e.value===yt$2},producerRecomputeValue(e){if(e.value===yt$2)throw new Error(``);let t=e.value;e.value=yt$2;let n=Qe$2(e),r,o=!1;try{let i=e.source(),s=t!==mt$2&&t!==be,a=s?{source:e.sourceValue,value:t}:void 0;r=e.computation(i,a),e.sourceValue=i,y$1(null),o=s&&r!==be&&e.equal(t,r)}catch(i){r=be,e.error=i}finally{It$2(e,n)}if(o){e.value=t;return}e.value=r,e.version++}});function yl(e){let t=y$1(null);try{return e()}finally{y$1(t)}}var co$2=`https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss`;var E$1=class extends Error{code;constructor(t,n){super(nn$1(t,n)),this.code=t}};function Ah(e){return`NG0${Math.abs(e)}`}function nn$1(e,t){return`${Ah(e)}${t?`: `+t:``}`}function R(e){for(let t in e)if(e[t]===R)return t;throw Error(``)}function wl(e,t){for(let n in t)Object.hasOwn(t,n)&&!Object.hasOwn(e,n)&&(e[n]=t[n])}function Wn$1(e){if(typeof e==`string`)return e;if(Array.isArray(e))return`[${e.map(Wn$1).join(`, `)}]`;if(e==null)return``+e;let t=e.overriddenName||e.name;if(t)return`${t}`;let n=e.toString();if(n==null)return``+n;let r=n.indexOf(`
`);return r>=0?n.slice(0,r):n}function ds$1(e,t){return e?t?`${e} ${t}`:e:t||``}var Oh=R({__forward_ref__:R});function lo$2(e){return e.__forward_ref__=lo$2,e}function z$1(e){return fs$1(e)?e():e}function fs$1(e){return typeof e==`function`&&Object.hasOwn(e,Oh)&&e.__forward_ref__===lo$2}function O$2(e){return{token:e.token,providedIn:e.providedIn||null,factory:e.factory,value:void 0}}function ps$1(e){return{providers:e.providers||[],imports:e.imports||[]}}function Gn$1(e){return Ph(e,uo$2)}function kh(e){return Gn$1(e)!==null}function Ph(e,t){return Object.hasOwn(e,t)&&e[t]||null}function Lh(e){return(e?.[uo$2]??null)||null}function Xi$1(e){return e&&Object.hasOwn(e,ro$2)?e[ro$2]:null}var uo$2=R({ɵprov:R});var ro$2=R({ɵinj:R});var _=class{_desc;ngMetadataName=`InjectionToken`;ɵprov;constructor(t,n){this._desc=t,this.ɵprov=void 0,typeof n==`number`?this.__NG_ELEMENT_ID__=n:n!==void 0&&(this.ɵprov=O$2({token:this,providedIn:n.providedIn||`root`,factory:n.factory}))}get multi(){return this}toString(){return`InjectionToken ${this._desc}`}};function hs$1(e){return e&&!!e.ɵproviders}var zn$1=R({ɵcmp:R});var Qn$1=R({ɵdir:R});var gs$1=R({ɵpipe:R});var ms$1=R({ɵmod:R});var Hn$1=R({ɵfac:R});var _t$1=R({__NG_ELEMENT_ID__:R});var vl=R({__NG_ENV_ID__:R});function Tl(e){return fo$2(e,`@NgModule`),e[ms$1]||null}function Je$2(e){return fo$2(e,`@Component`),e[zn$1]||null}function ys$1(e){return fo$2(e,`@Directive`),e[Qn$1]||null}function Cl(e){return fo$2(e,`@Pipe`),e[gs$1]||null}function fo$2(e,t){if(e==null)throw new E$1(-919,!1)}function rn$1(e){return typeof e==`string`?e:e==null?``:String(e)}var Ml=R({ngErrorCode:R});var Fh=R({ngErrorMessage:R});var jh=R({ngTokenPath:R});function vs$1(e,t){return _l(``,-200,t)}function po$2(e,t){throw new E$1(-201,!1)}function _l(e,t,n){let r=new E$1(t,e);return r[Ml]=t,r[Fh]=e,n&&(r[jh]=n),r}function Vh(e){return e[Ml]}var es$1;function Nl(){return es$1}function te$2(e){let t=es$1;return es$1=e,t}function Es$1(e,t,n){let r=Gn$1(e);if(r&&r.providedIn==`root`)return r.value===void 0?r.value=r.factory():r.value;if(n&8)return null;if(t!==void 0)return t;po$2(e,``)}var Ke$1=globalThis;var wt={};var Bh=`__NG_DI_FLAG__`;var ts=class{injector;constructor(t){this.injector=t}retrieve(t,n){let r=Tt$2(n)||0;try{return this.injector.get(t,r&8?null:wt,r)}catch(o){if(Xt$1(o))return o;throw o}}};function $h(e,t=0){let n=to$2();if(n===void 0)throw new E$1(-203,!1);if(n===null)return Es$1(e,void 0,t);{let r=Uh(t),o=n.retrieve(e,r);if(Xt$1(o)){if(r.optional)return null;throw o}return o}}function Q$2(e,t=0){return(Nl()||$h)(z$1(e),t)}function g$1(e,t){return Q$2(e,Tt$2(t))}function Tt$2(e){return typeof e>`u`||typeof e==`number`?e:0|(e.optional&&8)|(e.host&&1)|(e.self&&2)|(e.skipSelf&&4)}function Uh(e){return{optional:!!(e&8),host:!!(e&1),self:!!(e&2),skipSelf:!!(e&4)}}function ns(e){let t=[];for(let n=0;n<e.length;n++){let r=z$1(e[n]);if(Array.isArray(r)){if(r.length===0)throw new E$1(900,!1);let o,i=0;for(let s=0;s<r.length;s++){let a=r[s],c=qh(a);typeof c==`number`?c===-1?o=a.token:i|=c:o=a}t.push(Q$2(o,i))}else t.push(Q$2(r))}return t}function qh(e){return e[Bh]}function Ye$1(e,t){return Object.hasOwn(e,Hn$1)?e[Hn$1]:null}function xl(e,t,n){if(e.length!==t.length)return!1;for(let r=0;r<e.length;r++){let o=e[r],i=t[r];if(n&&(o=n(o),i=n(i)),i!==o)return!1}return!0}function Sl(e){return e.flat(Number.POSITIVE_INFINITY)}function ho$2(e,t){e.forEach(n=>Array.isArray(n)?ho$2(n,t):t(n))}function Is$1(e,t,n){t>=e.length?e.push(n):e.splice(t,0,n)}function Zn$1(e,t){return t>=e.length-1?e.pop():e.splice(t,1)[0]}function Rl(e,t,n,r){let o=e.length;if(o==t)e.push(n,r);else if(o===1)e.push(r,e[0]),e[0]=n;else{for(o--,e.push(e[o-1],e[o]);o>t;)e[o]=e[o-2],o--;e[t]=n,e[t+1]=r}}function Al(e,t,n){let r=on$1(e,t);return r>=0?e[r|1]=n:(r=~r,Rl(e,r,t,n)),r}function go$2(e,t){let n=on$1(e,t);if(n>=0)return e[n|1]}function on$1(e,t){return Wh(e,t,1)}function Wh(e,t,n){let r=0,o=e.length>>n;for(;o!==r;){let i=r+(o-r>>1),s=e[i<<n];if(t===s)return i<<n;s>t?o=i:r=i+1}return~(o<<n)}var Xe$2={};var oe$2=[];var Yn$1=new _(``);var Jn$1=new _(``,-1);var Ds$1=new _(``);var tn$1=class{get(t,n=wt){if(n===wt){let o=_l(``,-201);throw o.name=`ɵNotFound`,o}return n}};function sn$1(e){return{ɵproviders:e}}function Ol(...e){return{ɵproviders:bs$1(!0,e),ɵfromNgModule:!0}}function bs$1(e,...t){let n=[],r=new Set,o,i=s=>{n.push(s)};return ho$2(t,s=>{let a=s;oo$2(a,i,[],r)&&(o||=[],o.push(a))}),o!==void 0&&kl(o,i),n}function kl(e,t){for(let n=0;n<e.length;n++){let{ngModule:r,providers:o}=e[n];ws$1(o,i=>{t(i,r)})}}function oo$2(e,t,n,r){if(e=z$1(e),!e)return!1;let o=null,i=Xi$1(e),s=!i&&Je$2(e);if(!i&&!s){let c=e.ngModule;if(i=Xi$1(c),i)o=c;else return!1}else{if(s&&!s.standalone)return!1;o=e}let a=r.has(o);if(s){if(a)return!1;if(r.add(o),s.dependencies){let c=typeof s.dependencies==`function`?s.dependencies():s.dependencies;for(let l of c)oo$2(l,t,n,r)}}else if(i){if(i.imports!=null&&!a){r.add(o);let l;ho$2(i.imports,u=>{oo$2(u,t,n,r)&&(l||=[],l.push(u))}),l!==void 0&&kl(l,t)}if(!a){let l=Ye$1(o)||(()=>new o);t({provide:o,useFactory:l,deps:oe$2},o),t({provide:Ds$1,useValue:o,multi:!0},o),t({provide:Yn$1,useValue:()=>Q$2(o),multi:!0},o)}let c=i.providers;if(c!=null&&!a){let l=e;ws$1(c,u=>{t(u,l)})}}else return!1;return o!==e&&e.providers!==void 0}function ws$1(e,t){for(let n of e)hs$1(n)&&(n=n.ɵproviders),Array.isArray(n)?ws$1(n,t):t(n)}var Gh=R({provide:String,useValue:R});function Pl(e){return e!==null&&typeof e==`object`&&Gh in e}function zh(e){return!!(e&&e.useExisting)}function Qh(e){return!!(e&&e.useFactory)}function Ct$1(e){return typeof e==`function`}function Ll(e){return!!e.useClass}var Ts$1=new _(``);var no$1={};var El={};var Ki$2;function Kn$1(){return Ki$2===void 0&&(Ki$2=new tn$1),Ki$2}var ne$2=class{};var Mt$2=class extends ne$2{parent;source;scopes;records=new Map;_ngOnDestroyHooks=new Set;_onDestroyHooks=[];get destroyed(){return this._destroyed}_destroyed=!1;injectorDefTypes;constructor(t,n,r,o){super(),this.parent=n,this.source=r,this.scopes=o,os$1(t,s=>this.processProvider(s)),this.records.set(Jn$1,en$1(void 0,this)),o.has(`environment`)&&this.records.set(ne$2,en$1(void 0,this));let i=this.records.get(Ts$1);i!=null&&typeof i.value==`string`&&this.scopes.add(i.value),this.injectorDefTypes=new Set(this.get(Ds$1,oe$2,{self:!0}))}retrieve(t,n){let r=Tt$2(n)||0;try{return this.get(t,wt,r)}catch(o){if(Xt$1(o))return o;throw o}}destroy(){jn(this),this._destroyed=!0;let t=y$1(null);try{for(let r of this._ngOnDestroyHooks)r.ngOnDestroy();let n=this._onDestroyHooks;this._onDestroyHooks=[];for(let r of n)r()}finally{this.records.clear(),this._ngOnDestroyHooks.clear(),this.injectorDefTypes.clear(),y$1(t)}}onDestroy(t){return jn(this),this._onDestroyHooks.push(t),()=>this.removeOnDestroy(t)}runInContext(t){jn(this);let n=we$1(this),r=te$2(void 0);try{return t()}finally{we$1(n),te$2(r)}}get(t,n=wt,r){if(jn(this),Object.hasOwn(t,vl))return t[vl](this);let o=Tt$2(r),s=we$1(this),a=te$2(void 0);try{if(!(o&4)){let l=this.records.get(t);if(l===void 0){let u=Xh(t)&&Gn$1(t);u&&this.injectableDefInScope(u)?l=en$1(rs(t),no$1):l=null,this.records.set(t,l)}if(l!=null)return this.hydrate(t,l,o)}let c=o&2?Kn$1():this.parent;return n=o&8&&n===wt?null:n,c.get(t,n)}catch(c){let l=Vh(c);throw l===-200||l===-201?new E$1(l,null):c}finally{te$2(a),we$1(s)}}resolveInjectorInitializers(){let t=y$1(null),n=we$1(this),r=te$2(void 0);try{let i=this.get(Yn$1,oe$2,{self:!0});for(let s of i)s()}finally{we$1(n),te$2(r),y$1(t)}}toString(){return`R3Injector[...]`}processProvider(t){t=z$1(t);let n=Ct$1(t)?t:z$1(t&&t.provide),r=Yh(t);if(!Ct$1(t)&&t.multi===!0){let o=this.records.get(n);o||(o=en$1(void 0,no$1,!0),o.factory=()=>ns(o.multi),this.records.set(n,o)),n=t,o.multi.push(t)}this.records.set(n,r)}hydrate(t,n,r){let o=y$1(null);try{if(n.value===El)throw vs$1(``);return n.value===no$1&&(n.value=El,n.value=n.factory(void 0,r)),typeof n.value==`object`&&n.value&&Kh(n.value)&&this._ngOnDestroyHooks.add(n.value),n.value}finally{y$1(o)}}injectableDefInScope(t){if(!t.providedIn)return!1;let n=z$1(t.providedIn);return typeof n==`string`?n===`any`||this.scopes.has(n):this.injectorDefTypes.has(n)}removeOnDestroy(t){let n=this._onDestroyHooks.indexOf(t);n!==-1&&this._onDestroyHooks.splice(n,1)}};function rs(e){let t=Gn$1(e),n=t!==null?t.factory:Ye$1(e);if(n!==null)return n;if(e instanceof _)throw new E$1(-204,!1);if(e instanceof Function)return Zh(e);throw new E$1(-204,!1)}function Zh(e){if(e.length>0)throw new E$1(-204,!1);let n=Lh(e);return n!==null?()=>n.factory(e):()=>new e}function Yh(e){if(Pl(e))return en$1(void 0,e.useValue);return en$1(Cs$1(e),no$1)}function Cs$1(e,t,n){let r;if(Ct$1(e)){let o=z$1(e);return Ye$1(o)||rs(o)}else if(Pl(e))r=()=>z$1(e.useValue);else if(Qh(e))r=()=>e.useFactory(...ns(e.deps||[]));else if(zh(e))r=(o,i)=>Q$2(z$1(e.useExisting),i!==void 0&&i&8?8:void 0);else{let o=z$1(e&&(e.useClass||e.provide));if(Jh(e))r=()=>new o(...ns(e.deps));else return Ye$1(o)||rs(o)}return r}function jn(e){if(e.destroyed)throw new E$1(-205,!1)}function en$1(e,t,n=!1){return{factory:e,value:t,multi:n?[]:void 0}}function Jh(e){return!!e.deps}function Kh(e){return e!==null&&typeof e==`object`&&typeof e.ngOnDestroy==`function`}function Xh(e){return typeof e==`function`||typeof e==`object`&&e.ngMetadataName===`InjectionToken`}function os$1(e,t){for(let n of e)Array.isArray(n)?os$1(n,t):n&&hs$1(n)?os$1(n.ɵproviders,t):t(n)}function an$1(e,t){let n;e instanceof Mt$2?(jn(e),n=e):n=new ts(e);let o=we$1(n),i=te$2(void 0);try{return t()}finally{we$1(o),te$2(i)}}function Fl(){return Nl()!==void 0||to$2()!=null}var Ee$1=0;var v=1;var I$1=2;var $$1=3;var de$1=4;var ie$1=5;var cn$1=6;var ln$1=7;var j$2=8;var Te=9;var Ie$1=10;var L=11;var un$1=12;var Ms$1=13;var et$1=14;var se$2=15;var tt$1=16;var Nt$2=17;var Ce$1=18;var Me=19;var _s$1=20;var Pe$2=21;var mo$2=22;var Le$1=23;var ae$2=24;var xt$2=25;var _e=26;var H=27;var jl=1;var Ns$1=6;var St$1=7;var Xn$1=8;var Rt$1=9;var F=10;function He$2(e){return Array.isArray(e)&&typeof e[jl]==`object`}function fe(e){return Array.isArray(e)&&e[jl]===!0}function xs$1(e){return(e.flags&4)!==0}function Be$1(e){return e.componentOffset>-1}function yo$2(e){return(e.flags&1)===1}function Ne$2(e){return!!e.template}function dn$1(e){return(e[I$1]&512)!==0}function At$1(e){return(e[I$1]&256)===256}var G$1=(function(e){return e[e.NONE=0]=`NONE`,e[e.HTML=1]=`HTML`,e[e.STYLE=2]=`STYLE`,e[e.SCRIPT=3]=`SCRIPT`,e[e.URL=4]=`URL`,e[e.RESOURCE_URL=5]=`RESOURCE_URL`,e[e.ATTRIBUTE_NO_BINDING=6]=`ATTRIBUTE_NO_BINDING`,e})(G$1||{});var Vn$1;var Bn=`svg`;var vo$2=`math`;var Vl=``;var Il=`*`;var is=()=>Object.create(null);function eg(){return Vn$1||(Vn$1=is(),Ze$2(G$1.HTML,void 0,[[`iframe`,[`srcdoc`]],[`*`,[`innerHTML`,`outerHTML`]]]),Ze$2(G$1.STYLE,void 0,[[`*`,[`style`]]]),Ze$2(G$1.URL,void 0,[[`*`,[`formAction`]],[`area`,[`href`]],[`a`,[`href`,`xlink:href`]],[`form`,[`action`]],[`img`,[`src`]],[`video`,[`src`]]]),Ze$2(G$1.URL,vo$2,[[`*`,[`href`,`xlink:href`]]]),Ze$2(G$1.RESOURCE_URL,void 0,[[`base`,[`href`]],[`embed`,[`src`]],[`frame`,[`src`]],[`iframe`,[`src`]],[`link`,[`href`]],[`object`,[`codebase`,`data`]]]),Ze$2(G$1.URL,Bn,[[`a`,[`href`,`xlink:href`]]]),Ze$2(G$1.ATTRIBUTE_NO_BINDING,Bn,[[`animate`,[`attributeName`,`values`,`to`,`from`]],[`set`,[`to`,`attributeName`]],[`animateMotion`,[`attributeName`]],[`animateTransform`,[`attributeName`]]]),Ze$2(G$1.ATTRIBUTE_NO_BINDING,void 0,[[`unknown`,[`attributeName`,`values`,`to`,`from`,`sandbox`,`allow`,`allowFullscreen`,`referrerPolicy`,`csp`,`fetchPriority`,`credentialless`]],[`iframe`,[`sandbox`,`allow`,`allowFullscreen`,`referrerPolicy`,`csp`,`fetchPriority`,`credentialless`]]]),Vn$1)}function Ze$2(e,t,n){let r=t??Vl;for(let[o,i]of n){let s=o.toLowerCase();for(let a of i){let c=a.toLowerCase(),l=Vn$1[c]??=is(),u=l[r]??=is();u[s]=e}}}function Hl(e,t,n){let o=eg()[t.toLowerCase()];if(!o)return G$1.NONE;let i=e.toLowerCase(),s;if(n){let a=o[n];a&&(s=a[i]??a[Il])}if(s===void 0){let a=o[Vl];a&&(s=a[i]??a[Il])}return s??G$1.NONE}function Z$1(e){for(;Array.isArray(e);)e=e[Ee$1];return e}function Ss$1(e,t){return Z$1(t[e])}function pe$2(e,t){return Z$1(t[e.index])}function Eo$2(e,t){return e.data[t]}function Rs(e,t){return e[t]}function As$1(e,t,n,r){n>=e.data.length&&(e.data[n]=null,e.blueprint[n]=null),t[n]=r}function he$1(e,t){let n=t[e];return He$2(n)?n:n[Ee$1]}function Bl(e){return(e[I$1]&4)===4}function Io$2(e){return(e[I$1]&128)===128}function $l(e){return fe(e[$$1])}function xe$1(e,t){return t==null?null:e[t]}function Os$1(e){e[Nt$2]=0}function ks$1(e){e[I$1]&1024||(e[I$1]|=1024,Io$2(e)&&Ot$2(e))}function Ul(e,t){for(;e>0;)t=t[et$1],e--;return t}function er$2(e){return!!(e[I$1]&9216||e[ae$2]?.dirty)}function Do$2(e){e[Ie$1].changeDetectionScheduler?.notify(8),e[I$1]&64&&(e[I$1]|=1024),er$2(e)&&Ot$2(e)}function Ot$2(e){e[Ie$1].changeDetectionScheduler?.notify(0);let t=Fe$2(e);for(;t!==null&&!(t[I$1]&8192||(t[I$1]|=8192,!Io$2(t)));)t=Fe$2(t)}function bo$2(e,t){if(At$1(e))throw new E$1(911,!1);e[Pe$2]===null&&(e[Pe$2]=[]),e[Pe$2].push(t)}function ql(e,t){if(e[Pe$2]===null)return;let n=e[Pe$2].indexOf(t);n!==-1&&e[Pe$2].splice(n,1)}function Fe$2(e){let t=e[$$1];return fe(t)?t[$$1]:t}function Ps$1(e){return e[ln$1]??=[]}function Ls$1(e){return e.cleanup??=[]}function Wl(e,t,n,r){let o=Ps$1(t);o.push(n),e.firstCreatePass&&Ls$1(e).push(r,o.length-1)}var C$2={lFrame:au$1(null),bindingsEnabled:!0,skipHydrationRootTNode:null};var ss$1=!1;function Gl(){return C$2.lFrame.elementDepthCount}function zl(){C$2.lFrame.elementDepthCount++}function Fs$1(){C$2.lFrame.elementDepthCount--}function Ql(){return C$2.bindingsEnabled}function Zl(){return C$2.skipHydrationRootTNode!==null}function js$1(e){return C$2.skipHydrationRootTNode===e}function Vs$1(){C$2.skipHydrationRootTNode=null}function b(){return C$2.lFrame.lView}function q$1(){return C$2.lFrame.tView}function Yl(e){return C$2.lFrame.contextLView=e,e[j$2]}function Jl(e){return C$2.lFrame.contextLView=null,e}function K$1(){let e=Hs$1();for(;e!==null&&e.type===64;)e=e.parent;return e}function Hs$1(){return C$2.lFrame.currentTNode}function Kl(){let e=C$2.lFrame,t=e.currentTNode;return e.isParent?t:t.parent}function fn(e,t){let n=C$2.lFrame;n.currentTNode=e,n.isParent=t}function Bs$1(){return C$2.lFrame.isParent}function Xl(){C$2.lFrame.isParent=!1}function $s$1(){return ss$1}function $n(e){let t=ss$1;return ss$1=e,t}function tr$2(){let e=C$2.lFrame,t=e.bindingRootIndex;return t===-1&&(t=e.bindingRootIndex=e.tView.bindingStartIndex),t}function eu(){return C$2.lFrame.bindingIndex}function tu$1(e){return C$2.lFrame.bindingIndex=e}function kt$2(){return C$2.lFrame.bindingIndex++}function Us$1(e){let t=C$2.lFrame,n=t.bindingIndex;return t.bindingIndex=t.bindingIndex+e,n}function nu$1(){return C$2.lFrame.inI18n}function ru$1(e,t){let n=C$2.lFrame;n.bindingIndex=n.bindingRootIndex=e,wo$2(t)}function ou$1(){return C$2.lFrame.currentDirectiveIndex}function wo$2(e){C$2.lFrame.currentDirectiveIndex=e}function iu$1(e){let t=C$2.lFrame.currentDirectiveIndex;return t===-1?null:e[t]}function To$2(){return C$2.lFrame.currentQueryIndex}function nr$2(e){C$2.lFrame.currentQueryIndex=e}function tg(e){let t=e[v];return t.type===2?t.declTNode:t.type===1?e[ie$1]:null}function qs$1(e,t,n){if(n&4){let o=t,i=e;for(;o=o.parent,o===null&&!(n&1);)if(o=tg(i),o===null||(i=i[et$1],o.type&10))break;if(o===null)return!1;t=o,e=i}let r=C$2.lFrame=su$1();return r.currentTNode=t,r.lView=e,!0}function Co$2(e){let t=su$1(),n=e[v];C$2.lFrame=t,t.currentTNode=n.firstChild,t.lView=e,t.tView=n,t.contextLView=e,t.bindingIndex=n.bindingStartIndex,t.inI18n=!1}function su$1(){let e=C$2.lFrame,t=e===null?null:e.child;return t===null?au$1(e):t}function au$1(e){let t={currentTNode:null,isParent:!0,lView:null,tView:null,selectedIndex:-1,contextLView:null,elementDepthCount:0,currentNamespace:null,currentDirectiveIndex:-1,bindingRootIndex:-1,bindingIndex:-1,currentQueryIndex:0,parent:e,child:null,inI18n:!1};return e!==null&&(e.child=t),t}function cu$1(){let e=C$2.lFrame;return C$2.lFrame=e.parent,e.currentTNode=null,e.lView=null,e}var Ws$1=cu$1;function Mo$2(){let e=cu$1();e.isParent=!0,e.tView=null,e.selectedIndex=-1,e.contextLView=null,e.elementDepthCount=0,e.currentDirectiveIndex=-1,e.currentNamespace=null,e.bindingRootIndex=-1,e.bindingIndex=-1,e.currentQueryIndex=0}function lu$1(e){return(C$2.lFrame.contextLView=Ul(e,C$2.lFrame.contextLView))[j$2]}function Se$1(){return C$2.lFrame.selectedIndex}function nt$2(e){C$2.lFrame.selectedIndex=e}function rr$2(){let e=C$2.lFrame;return Eo$2(e.tView,e.selectedIndex)}function Gs$1(){return C$2.lFrame.currentNamespace}var uu$1=!0;function _o$2(){return uu$1}function No$2(e){uu$1=e}function as$1(e,t=null,n=null,r){let o=zs$1(e,t,n,r);return o.resolveInjectorInitializers(),o}function zs$1(e,t=null,n=null,r,o=new Set){return new Mt$2([n||oe$2,Ol(e)],t||Kn$1(),null,o)}var le$1=class e{static THROW_IF_NOT_FOUND=wt;static NULL=new tn$1;static create(t,n){if(Array.isArray(t))return as$1({name:``},n,t,``);{let r=t.name??``;return as$1({name:r},t.parent,t.providers,r)}}static ɵprov=O$2({token:e,providedIn:`any`,factory:()=>Q$2(Jn$1)});static __NG_ELEMENT_ID__=-1};var rt$2=new _(``);var J$1=class{static __NG_ELEMENT_ID__=ng;static __NG_ENV_ID__=t=>t};var io$2=class extends J$1{_lView;constructor(t){super(),this._lView=t}get destroyed(){return At$1(this._lView)}onDestroy(t){let n=this._lView;return bo$2(n,t),()=>ql(n,t)}};function ng(){return new io$2(b())}var du$1=!1;var fu=new _(``);var Pt$2=(()=>{class e{taskId=0;pendingTasks=new Set;destroyed=!1;pendingTask=new Rn(!1);debugTaskTracker=g$1(fu,{optional:!0});get hasPendingTasks(){return this.destroyed?!1:this.pendingTask.value}get hasPendingTasksObservable(){return this.destroyed?new M(n=>{n.next(!1),n.complete()}):this.pendingTask}add(){!this.hasPendingTasks&&!this.destroyed&&this.pendingTask.next(!0);let n=this.taskId++;return this.pendingTasks.add(n),this.debugTaskTracker?.add(n),n}has(n){return this.pendingTasks.has(n)}remove(n){this.pendingTasks.delete(n),this.debugTaskTracker?.remove(n),this.pendingTasks.size===0&&this.hasPendingTasks&&this.pendingTask.next(!1)}ngOnDestroy(){this.pendingTasks.clear(),this.hasPendingTasks&&this.pendingTask.next(!1),this.destroyed=!0,this.pendingTask.unsubscribe()}static ɵprov=O$2({token:e,providedIn:`root`,factory:()=>new e})}return e})();var cs$1=class extends Y$2{__isAsync;destroyRef=void 0;pendingTasks=void 0;constructor(t=!1){super(),this.__isAsync=t,Fl()&&(this.destroyRef=g$1(J$1,{optional:!0})??void 0,this.pendingTasks=g$1(Pt$2,{optional:!0})??void 0)}emit(t){let n=y$1(null);try{super.next(t)}finally{y$1(n)}}subscribe(t,n,r){let o=t,i=n||(()=>null),s=r;if(t&&typeof t==`object`){let c=t;o=c.next?.bind(c),i=c.error?.bind(c),s=c.complete?.bind(c)}this.__isAsync&&(i=this.wrapInTimeout(i),o&&(o=this.wrapInTimeout(o)),s&&(s=this.wrapInTimeout(s)));let a=super.subscribe({next:o,error:i,complete:s});return t instanceof W$2&&t.add(a),a}wrapInTimeout(t){return n=>{let r=this.pendingTasks?.add();setTimeout(()=>{try{t(n)}finally{r!==void 0&&this.pendingTasks?.remove(r)}})}}};var ke$1=cs$1;function so$2(...e){}function Qs$1(e){let t,n;function r(){e=so$2;try{n!==void 0&&typeof cancelAnimationFrame==`function`&&cancelAnimationFrame(n),t!==void 0&&clearTimeout(t)}catch{}}return t=setTimeout(()=>{e(),r()}),typeof requestAnimationFrame==`function`&&(n=requestAnimationFrame(()=>{e(),r()})),()=>r()}function pu(e){return queueMicrotask(()=>e()),()=>{e=so$2}}var Zs$1=`isAngularZone`;var Un=Zs$1+`_ID`;var rg=0;var ue$1=class e{hasPendingMacrotasks=!1;hasPendingMicrotasks=!1;isStable=!0;onUnstable=new ke$1(!1);onMicrotaskEmpty=new ke$1(!1);onStable=new ke$1(!1);onError=new ke$1(!1);constructor(t){let{enableLongStackTrace:n=!1,shouldCoalesceEventChangeDetection:r=!1,shouldCoalesceRunChangeDetection:o=!1,scheduleInRootZone:i=du$1}=t;if(typeof Zone>`u`)throw new E$1(908,!1);Zone.assertZonePatched();let s=this;s._nesting=0,s._outer=s._inner=Zone.current,Zone.TaskTrackingZoneSpec&&(s._inner=s._inner.fork(new Zone.TaskTrackingZoneSpec)),n&&Zone.longStackTraceZoneSpec&&(s._inner=s._inner.fork(Zone.longStackTraceZoneSpec)),s.shouldCoalesceEventChangeDetection=!o&&r,s.shouldCoalesceRunChangeDetection=o,s.callbackScheduled=!1,s.scheduleInRootZone=i,sg(s)}static isInAngularZone(){return typeof Zone<`u`&&Zone.current.get(Zs$1)===!0}static assertInAngularZone(){if(!e.isInAngularZone())throw new E$1(909,!1)}static assertNotInAngularZone(){if(e.isInAngularZone())throw new E$1(909,!1)}run(t,n,r){return this._inner.run(t,n,r)}runTask(t,n,r,o){let i=this._inner,s=i.scheduleEventTask(`NgZoneEvent: `+o,t,og,so$2,so$2);try{return i.runTask(s,n,r)}finally{i.cancelTask(s)}}runGuarded(t,n,r){return this._inner.runGuarded(t,n,r)}runOutsideAngular(t){return this._outer.run(t)}};var og={};function Ys$1(e){if(e._nesting==0&&!e.hasPendingMicrotasks&&!e.isStable)try{e._nesting++,e.onMicrotaskEmpty.emit(null)}finally{if(e._nesting--,!e.hasPendingMicrotasks)try{e.runOutsideAngular(()=>e.onStable.emit(null))}finally{e.isStable=!0}}}function ig(e){if(e.isCheckStableRunning||e.callbackScheduled)return;e.callbackScheduled=!0;function t(){Qs$1(()=>{e.callbackScheduled=!1,ls$1(e),e.isCheckStableRunning=!0,Ys$1(e),e.isCheckStableRunning=!1})}e.scheduleInRootZone?Zone.root.run(()=>{t()}):e._outer.run(()=>{t()}),ls$1(e)}function sg(e){let t=()=>{ig(e)},n=rg++;e._inner=e._inner.fork({name:`angular`,properties:{[Zs$1]:!0,[Un]:n,[Un+n]:!0},onInvokeTask:(r,o,i,s,a,c)=>{if(ag(c))return r.invokeTask(i,s,a,c);try{return Dl(e),r.invokeTask(i,s,a,c)}finally{(e.shouldCoalesceEventChangeDetection&&s.type===`eventTask`||e.shouldCoalesceRunChangeDetection)&&t(),bl(e)}},onInvoke:(r,o,i,s,a,c,l)=>{try{return Dl(e),r.invoke(i,s,a,c,l)}finally{e.shouldCoalesceRunChangeDetection&&!e.callbackScheduled&&!cg(c)&&t(),bl(e)}},onHasTask:(r,o,i,s)=>{r.hasTask(i,s),o===i&&(s.change==`microTask`?(e._hasPendingMicrotasks=s.microTask,ls$1(e),Ys$1(e)):s.change==`macroTask`&&(e.hasPendingMacrotasks=s.macroTask))},onHandleError:(r,o,i,s)=>(r.handleError(i,s),e.runOutsideAngular(()=>e.onError.emit(s)),!1)})}function ls$1(e){e._hasPendingMicrotasks||(e.shouldCoalesceEventChangeDetection||e.shouldCoalesceRunChangeDetection)&&e.callbackScheduled===!0?e.hasPendingMicrotasks=!0:e.hasPendingMicrotasks=!1}function Dl(e){e._nesting++,e.isStable&&(e.isStable=!1,e.onUnstable.emit(null))}function bl(e){e._nesting--,Ys$1(e)}var qn$1=class{hasPendingMicrotasks=!1;hasPendingMacrotasks=!1;isStable=!0;onUnstable=new ke$1;onMicrotaskEmpty=new ke$1;onStable=new ke$1;onError=new ke$1;run(t,n,r){return t.apply(n,r)}runGuarded(t,n,r){return t.apply(n,r)}runOutsideAngular(t){return t()}runTask(t,n,r,o){return t.apply(n,r)}};function ag(e){return hu(e,`__ignore_ng_zone__`)}function cg(e){return hu(e,`__scheduler_tick__`)}function hu(e,t){return!Array.isArray(e)||e.length!==1?!1:e[0]?.data?.[t]===!0}var je$2=class{_console=console;handleError(t){this._console.error(`ERROR`,t)}};var Lt$2=new _(``,{factory:()=>{let e=g$1(ue$1),t=g$1(ne$2),n;return r=>{e.runOutsideAngular(()=>{t.destroyed&&!n?setTimeout(()=>{throw r}):(n??=t.get(je$2),n.handleError(r))})}}});var gu={provide:Yn$1,useValue:()=>{g$1(je$2,{optional:!0})},multi:!0};function Ft$2(e,t){let[n,r,o]=Gi$1(e,t?.equal),i=n;i[B$2];return i.set=r,i.update=o,i.asReadonly=xo$2.bind(i),i}function xo$2(){let e=this[B$2];if(e.readonlyFn===void 0){let t=()=>this();t[B$2]=e,e.readonlyFn=t}return e.readonlyFn}var mu=new _(``,{factory:()=>lg});var lg=`ng`;var yu=new _(``);var ug=new _(``,{providedIn:`platform`,factory:()=>`unknown`});var vu=new _(``,{factory:()=>g$1(rt$2).body?.querySelector(`[ngCspNonce]`)?.getAttribute(`ngCspNonce`)||null});var or$2=(()=>{class e{view;node;constructor(n,r){this.view=n,this.node=r}static __NG_ELEMENT_ID__=dg}return e})();function dg(){return new or$2(b(),K$1())}var Ve$1=class{};var ir$2=new _(``,{factory:()=>!0});var Js$1=new _(``);var So$2=(()=>{class e{static ɵprov=O$2({token:e,providedIn:`root`,factory:()=>new us$1})}return e})();var us$1=class{dirtyEffectCount=0;queues=new Map;add(t){this.enqueue(t),this.schedule(t)}schedule(t){t.dirty&&this.dirtyEffectCount++}remove(t){let n=t.zone,r=this.queues.get(n);r.has(t)&&(r.delete(t),t.dirty&&this.dirtyEffectCount--)}enqueue(t){let n=t.zone;this.queues.has(n)||this.queues.set(n,new Set);let r=this.queues.get(n);r.has(t)||r.add(t)}flush(){for(;this.dirtyEffectCount>0;){let t=!1;for(let[n,r]of this.queues)n===null?t||=this.flushQueue(r):t||=n.run(()=>this.flushQueue(r));t||(this.dirtyEffectCount=0)}}flushQueue(t){let n=!1;for(let r of t)r.dirty&&(this.dirtyEffectCount--,n=!0,r.run());return n}};var ao$2=class{[B$2];constructor(t){this[B$2]=t}destroy(){this[B$2].destroy()}};function Ro$2(e,t){let n=t?.injector??g$1(le$1),r=t?.manualCleanup!==!0?n.get(J$1):null,o,i=n.get(or$2,null,{optional:!0}),s=n.get(Ve$1);return i!==null?(o=hg(i.view,s,e),r instanceof io$2&&r._lView===i.view&&(r=null)):o=gg(e,n.get(So$2),s),o.injector=n,r!==null&&(o.onDestroyFns=[r.onDestroy(()=>o.destroy())]),new ao$2(o)}var Eu=V$1(k$2({},zi$2),{cleanupFns:void 0,zone:null,onDestroyFns:null,run(){let e=$n(!1);try{Qi$1(this)}finally{$n(e)}},cleanup(){if(!this.cleanupFns?.length)return;let e=y$1(null);try{for(;this.cleanupFns.length;)this.cleanupFns.pop()()}finally{this.cleanupFns=[],y$1(e)}}});var fg=V$1(k$2({},Eu),{consumerMarkedDirty(){this.scheduler.schedule(this),this.notifier.notify(12)},destroy(){if(Dt$2(this),this.onDestroyFns!==null)for(let e of this.onDestroyFns)e();this.cleanup(),this.scheduler.remove(this)}});var pg=V$1(k$2({},Eu),{consumerMarkedDirty(){this.view[I$1]|=8192,Ot$2(this.view),this.notifier.notify(13)},destroy(){if(Dt$2(this),this.onDestroyFns!==null)for(let e of this.onDestroyFns)e();this.cleanup(),this.view[Le$1]?.delete(this)}});function hg(e,t,n){let r=Object.create(pg);return r.view=e,r.zone=typeof Zone<`u`?Zone.current:null,r.notifier=t,r.fn=Iu(r,n),e[Le$1]??=new Set,e[Le$1].add(r),r.consumerMarkedDirty(r),r}function gg(e,t,n){let r=Object.create(fg);return r.fn=Iu(r,e),r.scheduler=t,r.notifier=n,r.zone=typeof Zone<`u`?Zone.current:null,r.scheduler.add(r),r.notifier.notify(12),r}function Iu(e,t){return()=>{t(n=>(e.cleanupFns??=[]).push(n))}}var pn=(()=>{class e{internalPendingTasks=g$1(Pt$2);scheduler=g$1(Ve$1);errorHandler=g$1(Lt$2);add(){let n=this.internalPendingTasks.add();return()=>{this.internalPendingTasks.has(n)&&(this.scheduler.notify(11),this.internalPendingTasks.remove(n))}}run(n){let r=this.add();try{n().catch(this.errorHandler).finally(r)}catch(o){this.errorHandler(o),r()}}static ɵprov=O$2({token:e,providedIn:`root`,factory:()=>new e})}return e})();function Er$1(e){return{toString:e}.toString()}var x=(function(e){return e[e.TemplateCreateStart=0]=`TemplateCreateStart`,e[e.TemplateCreateEnd=1]=`TemplateCreateEnd`,e[e.TemplateUpdateStart=2]=`TemplateUpdateStart`,e[e.TemplateUpdateEnd=3]=`TemplateUpdateEnd`,e[e.LifecycleHookStart=4]=`LifecycleHookStart`,e[e.LifecycleHookEnd=5]=`LifecycleHookEnd`,e[e.OutputStart=6]=`OutputStart`,e[e.OutputEnd=7]=`OutputEnd`,e[e.BootstrapApplicationStart=8]=`BootstrapApplicationStart`,e[e.BootstrapApplicationEnd=9]=`BootstrapApplicationEnd`,e[e.BootstrapComponentStart=10]=`BootstrapComponentStart`,e[e.BootstrapComponentEnd=11]=`BootstrapComponentEnd`,e[e.ChangeDetectionStart=12]=`ChangeDetectionStart`,e[e.ChangeDetectionEnd=13]=`ChangeDetectionEnd`,e[e.ChangeDetectionSyncStart=14]=`ChangeDetectionSyncStart`,e[e.ChangeDetectionSyncEnd=15]=`ChangeDetectionSyncEnd`,e[e.AfterRenderHooksStart=16]=`AfterRenderHooksStart`,e[e.AfterRenderHooksEnd=17]=`AfterRenderHooksEnd`,e[e.ComponentStart=18]=`ComponentStart`,e[e.ComponentEnd=19]=`ComponentEnd`,e[e.DeferBlockStateStart=20]=`DeferBlockStateStart`,e[e.DeferBlockStateEnd=21]=`DeferBlockStateEnd`,e[e.DynamicComponentStart=22]=`DynamicComponentStart`,e[e.DynamicComponentEnd=23]=`DynamicComponentEnd`,e[e.HostBindingsUpdateStart=24]=`HostBindingsUpdateStart`,e[e.HostBindingsUpdateEnd=25]=`HostBindingsUpdateEnd`,e})(x||{});var Vo$2=class{previousValue;currentValue;firstChange;constructor(t,n,r){this.previousValue=t,this.currentValue=n,this.firstChange=r}isFirstChange(){return this.firstChange}};function td(e,t,n,r){t!==null?t.applyValueToInputSignal(t,r):e[n]=r}var nd=null;var Ng=(()=>{nd=Du;let e=()=>Du;return e.ngInherit=!0,e})();function xg(){return nd}function Du(e){return e.type.prototype.ngOnChanges&&(e.setInput=Rg),Sg}function Sg(){let e=rd(this),t=e?.current;if(t){let n=e.previous;if(n===Xe$2)e.previous=t;else for(let r in t)n[r]=t[r];e.current=null,this.ngOnChanges(t)}}function Rg(e,t,n,r,o){let i=this.declaredInputs[r],s=rd(e)||Ag(e,{previous:Xe$2,current:null}),a=s.current||(s.current={}),c=s.previous,l=c[i];a[i]=new Vo$2(l&&l.currentValue,n,c===Xe$2),td(e,t,o,n)}var la$1=`__ngSimpleChanges__`;function rd(e){return Object.hasOwn(e,la$1)&&e[la$1]||null}function Ag(e,t){return e[la$1]=t}var bu=[];var A$2=function(e,t=null,n){for(let r=0;r<bu.length;r++){let o=bu[r];o(e,t,n)}};function Og(e,t,n){let{ngOnChanges:r,ngOnInit:o,ngDoCheck:i}=t.type.prototype;if(r){let s=xg()(t);(n.preOrderHooks??=[]).push(e,s),(n.preOrderCheckHooks??=[]).push(e,s)}o&&(n.preOrderHooks??=[]).push(0-e,o),i&&((n.preOrderHooks??=[]).push(e,i),(n.preOrderCheckHooks??=[]).push(e,i))}function kg(e,t){for(let n=t.directiveStart,r=t.directiveEnd;n<r;n++){let{ngAfterContentInit:s,ngAfterContentChecked:a,ngAfterViewInit:c,ngAfterViewChecked:l,ngOnDestroy:u}=e.data[n].type.prototype;s&&(e.contentHooks??=[]).push(-n,s),a&&((e.contentHooks??=[]).push(n,a),(e.contentCheckHooks??=[]).push(n,a)),c&&(e.viewHooks??=[]).push(-n,c),l&&((e.viewHooks??=[]).push(n,l),(e.viewCheckHooks??=[]).push(n,l)),u!=null&&(e.destroyHooks??=[]).push(n,u)}}function ko$2(e,t,n){od(e,t,3,n)}function Po$2(e,t,n,r){(e[I$1]&3)===n&&od(e,t,n,r)}function Ks$1(e,t){let n=e[I$1];(n&3)===t&&(n&=16383,n+=1,e[I$1]=n)}function od(e,t,n,r){let o=r!==void 0?e[Nt$2]&65535:0,i=r??-1,s=t.length-1,a=0;for(let c=o;c<s;c++)if(typeof t[c+1]==`number`){if(a=t[c],r!=null&&a>=r)break}else t[c]<0&&(e[Nt$2]+=65536),(a<i||i==-1)&&(Pg(e,n,t,c),e[Nt$2]=(e[Nt$2]&4294901760)+c+2),c++}function wu(e,t){A$2(x.LifecycleHookStart,e,t);let n=y$1(null);try{t.call(e)}finally{y$1(n),A$2(x.LifecycleHookEnd,e,t)}}function Pg(e,t,n,r){let o=n[r]<0,i=n[r+1],a=e[o?-n[r]:n[r]];o?e[I$1]>>14<e[Nt$2]>>16&&(e[I$1]&3)===t&&(e[I$1]+=16384,wu(a,i)):wu(a,i)}var gn=-1;var Vt$1=class{factory;name;injectImpl;resolving=!1;canSeeViewProviders;multi;componentProviders;index;providerFactory;constructor(t,n,r,o){this.factory=t,this.name=o,this.canSeeViewProviders=n,this.injectImpl=r}};function Lg(e){return(e.flags&8)!==0}function Fg(e){return(e.flags&16)!==0}function jg(e,t,n){let r=0;for(;r<n.length;){let o=n[r];if(typeof o==`number`){if(o!==0)break;r++;let i=n[r++],s=n[r++],a=n[r++];e.setAttribute(t,s,a,i)}else{let i=o,s=n[++r];Vg(i)?e.setProperty(t,i,s):e.setAttribute(t,i,s),r++}}return r}function id(e){return e===3||e===4||e===6}function Vg(e){return e.charCodeAt(0)===64}function mn(e,t){if(!(t===null||t.length===0))if(e===null||e.length===0)e=t.slice();else{let n=-1;for(let r=0;r<t.length;r++){let o=t[r];typeof o==`number`?n=o:n===0||(n===-1||n===2?Tu(e,n,o,null,t[++r]):Tu(e,n,o,null,null))}}return e}function Tu(e,t,n,r,o){let i=0,s=e.length;if(t===-1)s=-1;else for(;i<e.length;){let a=e[i++];if(typeof a==`number`){if(a===t){s=-1;break}else if(a>t){s=i-1;break}}}for(;i<e.length;){let a=e[i];if(typeof a==`number`)break;if(a===n){o!==null&&(e[i+1]=o);return}i++,o!==null&&i++}s!==-1&&(e.splice(s,0,t),i=s+1),e.splice(i++,0,n),o!==null&&e.splice(i++,0,o)}function sd(e){return e!==gn}function Ho$2(e){return e&32767}function Hg(e){return e>>16}function Bo$2(e,t){let n=Hg(e),r=t;for(;n>0;)r=r[et$1],n--;return r}var ua$1=!0;function $o$2(e){let t=ua$1;return ua$1=e,t}var ad=255;var cd=5;var $g=0;var Re$1={};function Ug(e,t,n){let r;typeof n==`string`?r=n.charCodeAt(0)||0:Object.hasOwn(n,_t$1)&&(r=n[_t$1]),r??=n[_t$1]=$g++;let o=r&ad,i=1<<o;t.data[e+(o>>cd)]|=i}function Uo$2(e,t){let n=ld(e,t);if(n!==-1)return n;let r=t[v];r.firstCreatePass&&(e.injectorIndex=t.length,Xs$1(r.data,e),Xs$1(t,null),Xs$1(r.blueprint,null));let o=Va$1(e,t),i=e.injectorIndex;if(sd(o)){let s=Ho$2(o),a=Bo$2(o,t),c=a[v].data;for(let l=0;l<8;l++)t[i+l]=a[s+l]|c[s+l]}return t[i+8]=o,i}function Xs$1(e,t){e.push(0,0,0,0,0,0,0,0,t)}function ld(e,t){return e.injectorIndex===-1||e.parent&&e.parent.injectorIndex===e.injectorIndex||t[e.injectorIndex+8]===null?-1:e.injectorIndex}function Va$1(e,t){if(e.parent&&e.parent.injectorIndex!==-1)return e.parent.injectorIndex;let n=0,r=null,o=t;for(;o!==null;){if(r=hd(o),r===null)return gn;if(n++,o=o[et$1],r.injectorIndex!==-1)return r.injectorIndex|n<<16}return gn}function da$1(e,t,n){Ug(e,t,n)}function qg(e,t){if(t===`class`)return e.classes;if(t===`style`)return e.styles;let n=e.attrs;if(n){let r=n.length,o=0;for(;o<r;){let i=n[o];if(id(i))break;if(i===0)o=o+2;else if(typeof i==`number`)for(o++;o<r&&typeof n[o]==`string`;)o++;else{if(i===t)return n[o+1];o=o+2}}}return null}function ud(e,t,n){if(n&8||e!==void 0)return e;po$2(t,`NodeInjector`)}function dd(e,t,n,r){if(n&8&&r===void 0&&(r=null),(n&3)===0){let o=e[Te],i=te$2(void 0);try{return o?o.get(t,r,n&8):Es$1(t,r,n&8)}finally{te$2(i)}}return ud(r,t,n)}function fd(e,t,n,r=0,o){if(e!==null){if(t[I$1]&2048&&!(r&2)){let s=Qg(e,t,n,r,Re$1);if(s!==Re$1)return s}let i=pd(e,t,n,r,Re$1);if(i!==Re$1)return i}return dd(t,n,r,o)}function pd(e,t,n,r,o){let i=Gg(n);if(typeof i==`function`){if(!qs$1(t,e,r))return r&1?ud(o,n,r):dd(t,n,r,o);try{let s;if(s=i(r),s==null&&!(r&8))po$2(n);else return s}finally{Ws$1()}}else if(typeof i==`number`){let s=null,a=ld(e,t),c=gn,l=r&1?t[se$2][ie$1]:null;for((a===-1||r&4)&&(c=a===-1?Va$1(e,t):t[a+8],c===gn||!Mu(r,!1)?a=-1:(s=t[v],a=Ho$2(c),t=Bo$2(c,t)));a!==-1;){let u=t[v];if(Cu(i,a,u.data)){let d=Wg(a,t,n,s,r,l);if(d!==Re$1)return d}c=t[a+8],c!==gn&&Mu(r,t[v].data[a+8]===l)&&Cu(i,a,t)?(s=u,a=Ho$2(c),t=Bo$2(c,t)):a=-1}}return o}function Wg(e,t,n,r,o,i){let s=t[v],a=s.data[e+8],u=Lo$2(a,s,n,r==null?Be$1(a)&&ua$1:r!=s&&(a.type&3)!==0,o&1&&i===a);return u!==null?ur$2(t,s,u,a,o):Re$1}function Lo$2(e,t,n,r,o){let i=e.providerIndexes,s=t.data,a=i&1048575,c=e.directiveStart,l=e.directiveEnd,u=i>>20,d=r?a:a+u,p=o?a+u:l;for(let f=d;f<p;f++){let h=s[f];if(f<c&&n===h||f>=c&&h.type===n)return f}if(o){let f=s[c];if(f&&Ne$2(f)&&f.type===n)return c}return null}function ur$2(e,t,n,r,o){let i=e[n],s=t.data;if(i instanceof Vt$1){let a=i;if(a.resolving)throw vs$1(``);let c=$o$2(a.canSeeViewProviders);a.resolving=!0;s[n].type||s[n];let d=a.injectImpl?te$2(a.injectImpl):null;qs$1(e,r,0);try{i=e[n]=a.factory(void 0,o,s,e,r),t.firstCreatePass&&n>=r.directiveStart&&Og(n,s[n],t)}finally{d!==null&&te$2(d),$o$2(c),a.resolving=!1,Ws$1()}}return i}function Gg(e){if(typeof e==`string`)return e.charCodeAt(0)||0;let t=Object.hasOwn(e,_t$1)?e[_t$1]:void 0;return typeof t==`number`?t>=0?t&ad:zg:t}function Cu(e,t,n){let r=1<<e;return!!(n[t+(e>>cd)]&r)}function Mu(e,t){return!(e&2)&&!(e&1&&t)}var ot$2=class{_tNode;_lView;constructor(t,n){this._tNode=t,this._lView=n}get(t,n,r){return fd(this._tNode,this._lView,t,Tt$2(r),n)}};function zg(){return new ot$2(K$1(),b())}function Ha$1(e){return Er$1(()=>{let t=e.prototype.constructor,n=t[Hn$1]||fa$1(t),r=Object.prototype,o=Object.getPrototypeOf(e.prototype).constructor;for(;o&&o!==r;){let i=o[Hn$1]||fa$1(o);if(i&&i!==n)return i;o=Object.getPrototypeOf(o)}return i=>new i})}function fa$1(e){return fs$1(e)?()=>{let t=fa$1(z$1(e));return t&&t()}:Ye$1(e)}function Qg(e,t,n,r,o){let i=e,s=t;for(;i!==null&&s!==null&&s[I$1]&2048&&!dn$1(s);){let a=pd(i,s,n,r|2,Re$1);if(a!==Re$1)return a;let c=i.parent;if(!c){let l=s[_s$1];if(l){let u=l.get(n,Re$1,r&-5);if(u!==Re$1)return u}c=hd(s),s=s[et$1]}i=c}return o}function hd(e){let t=e[v],n=t.type;return n===2?t.declTNode:n===1?e[ie$1]:null}function gd(e){return qg(K$1(),e)}function st$2(e){return{token:e.token,providedIn:e.autoProvided===!1?null:`root`,factory:e.factory,value:void 0}}function Zg(){return bn(K$1(),b())}function bn(e,t){return new Ir$2(pe$2(e,t))}var Ir$2=(()=>{class e{nativeElement;constructor(n){this.nativeElement=n}static __NG_ELEMENT_ID__=Zg}return e})();function md(e){return e instanceof Ir$2?e.nativeElement:e}function Yg(){return this._results[Symbol.iterator]()}var qo$2=class{_emitDistinctChangesOnly;dirty=!0;_onDirty=void 0;_results=[];_changesDetected=!1;_changes=void 0;length=0;first=void 0;last=void 0;get changes(){return this._changes??=new Y$2}constructor(t=!1){this._emitDistinctChangesOnly=t}get(t){return this._results[t]}map(t){return this._results.map(t)}filter(t){return this._results.filter(t)}find(t){return this._results.find(t)}reduce(t,n){return this._results.reduce(t,n)}forEach(t){this._results.forEach(t)}some(t){return this._results.some(t)}toArray(){return this._results.slice()}toString(){return this._results.toString()}reset(t,n){this.dirty=!1;let r=Sl(t);(this._changesDetected=!xl(this._results,r,n))&&(this._results=r,this.length=r.length,this.last=r[this.length-1],this.first=r[0])}notifyOnChanges(){this._changes!==void 0&&(this._changesDetected||!this._emitDistinctChangesOnly)&&this._changes.next(this)}onDirty(t){this._onDirty=t}setDirty(){this.dirty=!0,this._onDirty?.()}destroy(){this._changes!==void 0&&(this._changes.complete(),this._changes.unsubscribe())}[Symbol.iterator]=Yg};function yd(e){return(e.flags&128)===128}var Ba$1=(function(e){return e[e.OnPush=0]=`OnPush`,e[e.Eager=1]=`Eager`,e[e.Default=1]=`Default`,e})(Ba$1||{});var vd=new Map;var Jg=0;function Kg(){return Jg++}function Xg(e){vd.set(e[Me],e)}function pa$1(e){vd.delete(e[Me])}var _u=`__ngContext__`;function yn(e,t){He$2(t)?(e[_u]=t[Me],Xg(t)):e[_u]=t}function Ed(e){return Dd(e[un$1])}function Id(e){return Dd(e[de$1])}function Dd(e){for(;e!==null&&!fe(e);)e=e[de$1];return e}var ha$1;function em(e){ha$1=e}function bd(){if(ha$1!==void 0)return ha$1;if(typeof document<`u`)return document;throw new E$1(210,!1)}var wd=`r`;var Td=`di`;var Cd=!1;var Md=new _(``,{factory:()=>Cd});var Nu=new WeakMap;function tm(e,t){if(e==null||typeof e!=`object`)return;let n=Nu.get(e);n||(n=new WeakSet,Nu.set(e,n)),n.add(t)}function $a$1(e){return(e.flags&32)===32}var om=()=>null;function _d(e,t,n=!1){return om(e,t,n)}function Nd(e,t){let n=e.contentQueries;if(n!==null){let r=y$1(null);try{for(let o=0;o<n.length;o+=2){let i=n[o],s=n[o+1];if(s!==-1){let a=e.data[s];nr$2(i),a.contentQueries(2,t[s],s)}}}finally{y$1(r)}}}function ga$1(e,t,n){nr$2(0);let r=y$1(null);try{t(e,n)}finally{y$1(r)}}function xd(e,t,n){if(xs$1(t)){let r=y$1(null);try{let o=t.directiveStart,i=t.directiveEnd;for(let s=o;s<i;s++){let a=e.data[s];if(a.contentQueries){let c=n[s];a.contentQueries(1,c,s)}}}finally{y$1(r)}}}var Ht$2=(function(e){return e[e.Emulated=0]=`Emulated`,e[e.None=2]=`None`,e[e.ShadowDom=3]=`ShadowDom`,e[e.ExperimentalIsolatedShadowDom=4]=`ExperimentalIsolatedShadowDom`,e})(Ht$2||{});var im={"http://www.w3.org/2000/svg":Bn,"http://www.w3.org/1998/Math/MathML":vo$2};var Ao$2;function sm(){if(Ao$2===void 0&&(Ao$2=null,Ke$1.trustedTypes))try{Ao$2=Ke$1.trustedTypes.createPolicy(`angular#unsafe-bypass`,{createHTML:e=>e,createScript:e=>e,createScriptURL:e=>e})}catch{}return Ao$2}function xu(e){return sm()?.createScriptURL(e)||e}var Wo$2=class{changingThisBreaksApplicationSecurity;constructor(t){this.changingThisBreaksApplicationSecurity=t}toString(){return`SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity} (see ${co$2})`}};function dr$2(e){return e instanceof Wo$2?e.changingThisBreaksApplicationSecurity:e}function Ua$1(e,t){let n=Sd(e);if(n!=null&&n!==t){if(n===`ResourceURL`&&t===`URL`)return!0;throw new Error(`Required a safe ${t}, got a ${n} (see ${co$2})`)}return n===t}function Sd(e){return e instanceof Wo$2&&e.getTypeName()||null}var am=/^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;function Rd(e){return e=String(e),e.match(am)?e:`unsafe:`+e}function cm(e,t){return e.createText(t)}function lm(e,t,n){e.setValue(t,n)}function Ad(e,t,n){return e.createElement(t,n)}function jt$1(e,t,n,r,o){e.insertBefore(t,n,r,o)}function Od(e,t,n){e.appendChild(t,n)}function Su(e,t,n,r,o){r!==null?jt$1(e,t,n,r,o):Od(e,t,n)}function kd(e,t,n,r){e.removeChild(null,t,n,r)}function um(e,t,n){e.setAttribute(t,`style`,n)}function dm(e,t,n){n===``?e.removeAttribute(t,`class`):e.setAttribute(t,`class`,n)}function Pd(e,t,n){let{mergedAttrs:r,classes:o,styles:i}=n;r!==null&&jg(e,t,r),o!==null&&dm(e,t,o),i!==null&&um(e,t,i)}function fm(e,t=!0){if(e[0]!=`:`)return[null,e];let n=e.indexOf(`:`,1);if(n===-1){if(t)throw new Error(`Unsupported format "${e}" expecting ":namespace:name"`);return[null,e]}return[e.slice(1,n),e.slice(n+1)]}function Ld(e){let t=jd();return t?t.sanitize(G$1.URL,e)||``:Ua$1(e,`URL`)?dr$2(e):Rd(rn$1(e))}function Fd(e){let t=jd();if(t)return xu(t.sanitize(G$1.RESOURCE_URL,e)||``);if(Ua$1(e,`ResourceURL`))return xu(dr$2(e));throw new E$1(904,!1)}function pm(e,t){switch(gm(e,t)){case G$1.RESOURCE_URL:return Fd;case G$1.URL:return Ld;default:return null}}function hm(e,t,n){return pm(t,n)?.(e)??e}function jd(){let e=b();return e&&e[Ie$1].sanitizer}function gm(e,t){let[n,r]=mm(e);return Hl(r,t,n)}function mm(e){e=e.toLowerCase();let t=fm(e,!1);if(t[0])return t;let r=Se$1()===-1?null:rr$2(),o=r?.namespace;if(e===`#host`&&r?.type===2){let i=pe$2(r,b());if(i.tagName&&(e=i.tagName.toLowerCase()),o==null){let s=i.namespaceURI;o=s&&im[s]}}return[o,e]}function ym(e){return e instanceof Function?e():e}function vm(e,t,n){let r=e.length;for(;;){let o=e.indexOf(t,n);if(o===-1)return o;if(o===0||e.charCodeAt(o-1)<=32){let i=t.length;if(o+i===r||e.charCodeAt(o+i)<=32)return o}n=o+1}}var Vd=`ng-template`;function Em(e,t,n,r){let o=0;if(r){for(;o<t.length&&typeof t[o]==`string`;o+=2)if(t[o]===`class`&&vm(t[o+1].toLowerCase(),n,0)!==-1)return!0}else if(qa$1(e))return!1;if(o=t.indexOf(1,o),o>-1){let i;for(;++o<t.length&&typeof(i=t[o])==`string`;)if(i.toLowerCase()===n)return!0}return!1}function qa$1(e){return e.type===4&&e.value!==Vd}function Im(e,t,n){return t===(e.type===4&&!n?Vd:e.value)}function Dm(e,t,n){let r=4,o=e.attrs,i=o!==null?Tm(o):0,s=!1;for(let a=0;a<t.length;a++){let c=t[a];if(typeof c==`number`){if(!s&&!De$2(r)&&!De$2(c))return!1;if(s&&De$2(c))continue;s=!1,r=c|r&1;continue}if(!s)if(r&4){if(r=2|r&1,c!==``&&!Im(e,c,n)||c===``&&t.length===1){if(De$2(r))return!1;s=!0}}else if(r&8){if(o===null||!Em(e,o,c,n)){if(De$2(r))return!1;s=!0}}else{let l=t[++a],u=bm(c,o,qa$1(e),n);if(u===-1){if(De$2(r))return!1;s=!0;continue}if(l!==``){let d;if(u>i?d=``:d=o[u+1].toLowerCase(),r&2&&l!==d){if(De$2(r))return!1;s=!0}}}}return De$2(r)||s}function De$2(e){return(e&1)===0}function bm(e,t,n,r){if(t===null)return-1;let o=0;if(r||!n){let i=!1;for(;o<t.length;){let s=t[o];if(s===e)return o;if(s===3||s===6)i=!0;else if(s===1||s===2){let a=t[++o];for(;typeof a==`string`;)a=t[++o];continue}else{if(s===4)break;if(s===0){o+=4;continue}}o+=i?1:2}return-1}else return Cm(t,e)}function wm(e,t,n=!1){for(let r=0;r<t.length;r++)if(Dm(e,t[r],n))return!0;return!1}function Tm(e){for(let t=0;t<e.length;t++){let n=e[t];if(id(n))return t}return e.length}function Cm(e,t){let n=e.indexOf(4);if(n>-1)for(n++;n<e.length;){let r=e[n];if(typeof r==`number`)return-1;if(r===t)return n;n++}return-1}function Ru(e,t){return e?`:not(`+t.trim()+`)`:t}function Mm(e){let t=e[0],n=1,r=2,o=``,i=!1;for(;n<e.length;){let s=e[n];if(typeof s==`string`)if(r&2){let a=e[++n];o+=`[`+s+(a.length>0?`="`+a+`"`:``)+`]`}else r&8?o+=`.`+s:r&4&&(o+=` `+s);else o!==``&&!De$2(s)&&(t+=Ru(i,o),o=``),r=s,i=i||!De$2(r);n++}return o!==``&&(t+=Ru(i,o)),t}function _m(e){return e.map(Mm).join(`,`)}function Nm(e){let t=[],n=[],r=1,o=2;for(;r<e.length;){let i=e[r];if(typeof i==`string`)o===2?i!==``&&t.push(i,e[++r]):o===8&&n.push(i);else{if(!De$2(o))break;o=i}r++}return n.length&&t.push(1,...n),t}var ge$1={};var Go$2=(function(e){return e[e.Important=1]=`Important`,e[e.DashCase=2]=`DashCase`,e})(Go$2||{});var xm;function Wa$1(e,t){return xm(e,t)}var vn=new Set;typeof document<`u`&&document?.documentElement?.getAnimations;var ma$1=new WeakMap;function Hd(e){return e?e[et$1]??e:null}var ar$2=new WeakSet;function Sm(e,t,n){let r=ma$1.get(e);if(!r||r.length===0)return;let o=t.parentNode,i=t.previousSibling,s=Hd(n);for(let a=r.length-1;a>=0;a--){let{el:c,declarationView:l}=r[a],u=c.parentNode;c===t?(r.splice(a,1),ar$2.add(c),c.dispatchEvent(new CustomEvent(`animationend`,{detail:{cancel:!0}}))):i&&c===i?(r.splice(a,1),c.dispatchEvent(new CustomEvent(`animationend`,{detail:{cancel:!0}})),c.parentNode?.removeChild(c)):u&&o&&u!==o&&(s===null||l===null||s===l)&&(r.splice(a,1),c.dispatchEvent(new CustomEvent(`animationend`,{detail:{cancel:!0}})),c.parentNode?.removeChild(c))}}function Rm(e,t,n){let r=Hd(n),o=ma$1.get(e);o?o.some(i=>i.el===t)||o.push({el:t,declarationView:r}):ma$1.set(e,[{el:t,declarationView:r}])}var oi$1=(function(e){return e[e.CHANGE_DETECTION=0]=`CHANGE_DETECTION`,e[e.AFTER_NEXT_RENDER=1]=`AFTER_NEXT_RENDER`,e})(oi$1||{});var $t$1=new _(``);var Au=new Set;function at$2(e){Au.has(e)||(Au.add(e),performance?.mark?.(`mark_feature_usage`,{detail:{feature:e}}))}var Ga$1=(()=>{class e{impl=null;execute(){this.impl?.execute()}static ɵprov=O$2({token:e,providedIn:`root`,factory:()=>new e})}return e})();var Bd=[0,1,2,3];var $d=(()=>{class e{ngZone=g$1(ue$1);scheduler=g$1(Ve$1);errorHandler=g$1(je$2,{optional:!0});sequences=new Set;deferredRegistrations=new Set;executing=!1;constructor(){g$1($t$1,{optional:!0})}execute(){let n=this.sequences.size>0;n&&A$2(x.AfterRenderHooksStart),this.executing=!0;for(let r of Bd)for(let o of this.sequences)if(!(o.erroredOrDestroyed||!o.hooks[r]))try{o.pipelinedValue=this.ngZone.runOutsideAngular(()=>this.maybeTrace(()=>{let i=o.hooks[r];return i(o.pipelinedValue)},o.snapshot))}catch(i){o.erroredOrDestroyed=!0,this.errorHandler?.handleError(i)}this.executing=!1;for(let r of this.sequences)r.afterRun(),r.once&&(this.sequences.delete(r),r.destroy());for(let r of this.deferredRegistrations)this.sequences.add(r);this.deferredRegistrations.size>0&&this.scheduler.notify(7),this.deferredRegistrations.clear(),n&&A$2(x.AfterRenderHooksEnd)}register(n){let{view:r}=n;r!==void 0?((r[xt$2]??=[]).push(n),Ot$2(r),r[I$1]|=8192):this.executing?this.deferredRegistrations.add(n):this.addSequence(n)}addSequence(n){this.sequences.add(n),this.scheduler.notify(7)}unregister(n){this.executing&&this.sequences.has(n)?(n.erroredOrDestroyed=!0,n.pipelinedValue=void 0,n.once=!0):(this.sequences.delete(n),this.deferredRegistrations.delete(n))}maybeTrace(n,r){return r?r.run(oi$1.AFTER_NEXT_RENDER,n):n()}static ɵprov=O$2({token:e,providedIn:`root`,factory:()=>new e})}return e})();var zo$2=class{impl;hooks;view;once;snapshot;erroredOrDestroyed=!1;pipelinedValue=void 0;unregisterOnDestroy;constructor(t,n,r,o,i,s=null){this.impl=t,this.hooks=n,this.view=r,this.once=o,this.snapshot=s,this.unregisterOnDestroy=i?.onDestroy(()=>this.destroy())}afterRun(){this.erroredOrDestroyed=!1,this.pipelinedValue=void 0,this.snapshot?.dispose(),this.snapshot=null}destroy(){this.impl.unregister(this),this.unregisterOnDestroy?.();let t=this.view?.[xt$2];t&&(this.view[xt$2]=t.filter(n=>n!==this))}};function Am(e,t){let n=t?.injector??g$1(le$1);return at$2(`NgAfterNextRender`),km(e,n,t,!0)}function Om(e){return e instanceof Function?[void 0,void 0,e,void 0]:[e.earlyRead,e.write,e.mixedReadWrite,e.read]}function km(e,t,n,r){let o=t.get(Ga$1);o.impl??=t.get($d);let i=t.get($t$1,null,{optional:!0}),s=n?.manualCleanup!==!0?t.get(J$1):null,a=t.get(or$2,null,{optional:!0}),c=new zo$2(o.impl,Om(e),a?.view,r,s,i?.snapshot(null));return o.impl.register(c),c}var za$1=new _(``,{factory:()=>{let e=g$1(ne$2),t=new Set;return e.onDestroy(()=>t.clear()),{queue:t,isScheduled:!1,scheduler:null,injector:e}}});function Ud(e,t,n){let r=e.get(za$1);if(Array.isArray(t))for(let o of t)r.queue.add(o),n?.detachedLeaveAnimationFns?.push(o);else r.queue.add(t),n?.detachedLeaveAnimationFns?.push(t);r.scheduler&&r.scheduler(e)}function Pm(e,t){let n=e.get(za$1);if(Array.isArray(t))for(let r of t)n.queue.delete(r);else n.queue.delete(t)}function Lm(e,t){let n=e.get(za$1);if(t.detachedLeaveAnimationFns){for(let r of t.detachedLeaveAnimationFns)n.queue.delete(r);t.detachedLeaveAnimationFns=void 0}}function Fm(e,t){for(let[n,r]of t)Ud(e,r.animateFns)}function Ou(e,t,n,r){let o=e?.[_e]?.enter;t!==null&&o&&o.has(n.index)&&Fm(r,o)}function ku(e,t,n,r){try{n.get(Jn$1)}catch{return r(!1)}let o=e?.[_e];o?.enter?.has(t.index)&&Pm(n,o.enter.get(t.index).animateFns);let i=jm(e,t,o);if(i.size===0){let s=!1;if(e){let a=[];ii$1(e,t,a),s=a.length>0}if(!s)return r(!1)}e&&vn.add(e[Me]),Ud(n,()=>Vm(e,t,o||void 0,i,r),o||void 0)}function jm(e,t,n){let r=new Map,o=n?.leave;if(o&&o.has(t.index)&&r.set(t.index,o.get(t.index)),e&&o)for(let[i,s]of o){if(r.has(i))continue;let c=e[v].data[i].parent;for(;c;){if(c===t){r.set(i,s);break}c=c.parent}}return r}function Vm(e,t,n,r,o){let i=[];if(n&&n.leave)for(let[s]of r){if(!n.leave.has(s))continue;let a=n.leave.get(s);for(let c of a.animateFns){let{promise:l}=c();i.push(l)}n.detachedLeaveAnimationFns=void 0}if(e&&ii$1(e,t,i),i.length>0){let s=n||e?.[_e];if(s){let a=s.running;a&&i.push(a),s.running=Promise.allSettled(i),Bm(e,s.running,o)}else Promise.allSettled(i).then(()=>{e&&vn.delete(e[Me]),o(!0)})}else e&&vn.delete(e[Me]),o(!1)}function ii$1(e,t,n){if(t.type&12){let o=e[t.index];if(fe(o))for(let i=F;i<o.length;i++){let s=o[i];s[v].type===2&&Hm(s,n)}}let r=t.child;for(;r;)ii$1(e,r,n),r=r.next}function Hm(e,t){let n=e[_e];if(n&&n.leave)for(let o of n.leave.values())for(let i of o.animateFns){let{promise:s}=i();t.push(s)}let r=e[v].firstChild;for(;r;)ii$1(e,r,t),r=r.next}function Bm(e,t,n){t.then(()=>{e[_e]?.running===t&&(e[_e].running=void 0,vn.delete(e[Me])),n(!0)})}function hn$1(e,t,n,r,o,i,s,a){if(o!=null){let c,l=!1;fe(o)?c=o:He$2(o)&&(l=!0,o=o[Ee$1]);let u=Z$1(o);e===0&&r!==null?(Ou(a,r,i,n),s==null?Od(t,r,u):jt$1(t,r,u,s||null,!0)):e===1&&r!==null?(Ou(a,r,i,n),jt$1(t,r,u,s||null,!0),Sm(i,u,a)):e===2?(a?.[_e]?.leave?.has(i.index)&&Rm(i,u,a),ar$2.delete(u),ku(a,i,n,d=>{if(ar$2.has(u)){ar$2.delete(u);return}kd(t,u,l,d)})):e===3&&(ar$2.delete(u),ku(a,i,n,()=>{t.destroyNode(u)})),c!=null&&ey(t,e,n,c,i,r,s)}}function $m(e,t){qd(e,t),t[Ee$1]=null,t[ie$1]=null}function Um(e,t,n,r,o,i){r[Ee$1]=o,r[ie$1]=t,ai$1(e,r,n,1,o,i)}function qd(e,t){t[Ie$1].changeDetectionScheduler?.notify(9),ai$1(e,t,t[L],2,null,null)}function qm(e){let t=e[un$1];if(!t)return ea$1(e[v],e);for(;t;){let n=null;if(He$2(t))n=t[un$1];else{let r=t[F];r&&(n=r)}if(!n){for(;t&&!t[de$1]&&t!==e;)He$2(t)&&ea$1(t[v],t),t=t[$$1];t===null&&(t=e),He$2(t)&&ea$1(t[v],t),n=t&&t[de$1]}t=n}}function Qa$1(e,t){let n=e[Rt$1],r=n.indexOf(t);n.splice(r,1)}function si$1(e,t){if(At$1(t))return;let n=t[L];n.destroyNode&&ai$1(e,t,n,3,null,null),qm(t)}function ea$1(e,t){if(At$1(t))return;let n=y$1(null);try{t[I$1]&=-129,t[I$1]|=256,t[ae$2]&&Dt$2(t[ae$2]),Gm(e,t),Wm(e,t),t[v].type===1&&t[L].destroy();let r=t[tt$1];if(r!==null&&fe(t[$$1])){r!==t[$$1]&&Qa$1(r,t);let o=t[Ce$1];o!==null&&o.detachView(e)}pa$1(t)}finally{y$1(n)}}function Wm(e,t){let n=e.cleanup,r=t[ln$1];if(n!==null)for(let s=0;s<n.length-1;s+=2)if(typeof n[s]==`string`){let a=n[s+3];a>=0?r[a]():r[-a].unsubscribe(),s+=2}else{let a=r[n[s+1]];n[s].call(a)}r!==null&&(t[ln$1]=null);let o=t[Pe$2];if(o!==null){t[Pe$2]=null;for(let s=0;s<o.length;s++){let a=o[s];a()}}let i=t[Le$1];if(i!==null){t[Le$1]=null;for(let s of i)s.destroy()}}function Gm(e,t){let n;if(e!=null&&(n=e.destroyHooks)!=null)for(let r=0;r<n.length;r+=2){let o=t[n[r]];if(!(o instanceof Vt$1)){let i=n[r+1];if(Array.isArray(i))for(let s=0;s<i.length;s+=2){let a=o[i[s]],c=i[s+1];A$2(x.LifecycleHookStart,a,c);try{c.call(a)}finally{A$2(x.LifecycleHookEnd,a,c)}}else{A$2(x.LifecycleHookStart,o,i);try{i.call(o)}finally{A$2(x.LifecycleHookEnd,o,i)}}}}}function zm(e,t,n){if(t===null)throw new E$1(510,!1);return Qm(e,t.parent,n)}function Qm(e,t,n){let r=t;for(;r!==null&&r.type&168;)t=r,r=t.parent;if(r===null)return n[Ee$1];if(Be$1(r)){let{encapsulation:o}=e.data[r.directiveStart+r.componentOffset];if(o===Ht$2.None||o===Ht$2.Emulated)return null}return pe$2(r,n)}function Zm(e,t,n){return Jm(e,t,n)}function Ym(e,t,n){return e.type&40?pe$2(e,n):null}var Jm=Ym;var Pu;function Za$1(e,t,n,r){let o=zm(e,r,t),i=t[L],a=Zm(r.parent||t[ie$1],r,t);if(o!=null)if(Array.isArray(n))for(let c=0;c<n.length;c++)Su(i,o,n[c],a,!1);else Su(i,o,n,a,!1);Pu!==void 0&&Pu(i,r,t,n,o)}function cr$2(e,t){if(t!==null){let n=t.type;if(n&3)return pe$2(t,e);if(n&4)return ya$1(-1,e[t.index]);if(n&8){let r=t.child;if(r!==null)return cr$2(e,r);{let o=e[t.index];return fe(o)?ya$1(-1,o):Z$1(o)}}else{if(n&128)return cr$2(e,t.next);if(n&32)return Wa$1(t,e)()||Z$1(e[t.index]);{let r=Wd(e,t);if(r!==null){if(Array.isArray(r))return r[0];return cr$2(Fe$2(e[se$2]),r)}else return cr$2(e,t.next)}}}return null}function Wd(e,t){if(t!==null){let r=e[se$2][ie$1],o=t.projection;return r.projection[o]}return null}function ya$1(e,t){let n=F+e+1;if(n<t.length){let r=t[n],o=r[v].firstChild;if(o!==null)return cr$2(r,o)}return t[St$1]}function Ya$1(e,t,n,r,o,i,s){for(;n!=null;){let a=r[Te];if(n.type===128){n=n.next;continue}let c=r[n.index],l=n.type;if(s&&t===0&&(c&&yn(Z$1(c),r),n.flags|=2),!$a$1(n))if(l&8)Ya$1(e,t,n.child,r,o,i,!1),hn$1(t,e,a,o,c,n,i,r);else if(l&32){let u=Wa$1(n,r),d;for(;d=u();)hn$1(t,e,a,o,d,n,i,r);hn$1(t,e,a,o,c,n,i,r)}else l&16?Xm(e,t,r,n,o,i):hn$1(t,e,a,o,c,n,i,r);n=s?n.projectionNext:n.next}}function ai$1(e,t,n,r,o,i){e.type===3?Km(n,r,t,o,i):Ya$1(n,r,e.firstChild,t,o,i,!1)}function Km(e,t,n,r,o){let s=n[v].firstChild,a=s.next,c=Z$1(n[s.index]),l=Z$1(n[a.index]),u=a.index+1,d=n[u];if(t===1||t===0)r!==null&&(d&&d.hasChildNodes()?jt$1(e,r,d,o,!0):(jt$1(e,r,c,o,!0),jt$1(e,r,l,o,!0)));else if(t===2){if(d||(d=document.createDocumentFragment(),n[u]=d),c&&c.parentNode===d)return;let p=c;for(;p!==null;){let f=p.nextSibling;if(d.appendChild(p),p===l)break;p=f}}}function Xm(e,t,n,r,o,i){let s=n[se$2],c=s[ie$1].projection[r.projection];if(Array.isArray(c))for(let l=0;l<c.length;l++){let u=c[l];hn$1(t,e,n[Te],o,u,r,i,n)}else{let l=c,u=s[$$1];yd(r)&&(l.flags|=128),Ya$1(e,t,l,u,o,i,!0)}}function ey(e,t,n,r,o,i,s){let a=r[St$1];if(a!==Z$1(r)&&hn$1(t,e,n,i,a,o,s),(r[I$1]&4)===0)for(let l=F;l<r.length;l++){let u=r[l];ai$1(u[v],u,e,t,i,a)}}function ty(e,t,n,r,o){if(t)o?e.addClass(n,r):e.removeClass(n,r);else{let i=r.indexOf(`-`)===-1?void 0:Go$2.DashCase;o==null?e.removeStyle(n,r,i):(typeof o==`string`&&o.endsWith(`!important`)&&(o=o.slice(0,-10),i|=Go$2.Important),e.setStyle(n,r,o,i))}}function Ja(e,t,n,r,o,i,s,a,c,l,u){let d=H+r,p=d+o,f=ny(d,p),h=typeof l==`function`?l():l;return f[v]={type:e,blueprint:f,template:n,queries:null,viewQuery:a,declTNode:t,data:f.slice().fill(null,d),bindingStartIndex:d,expandoStartIndex:p,hostBindingOpCodes:null,firstCreatePass:!0,firstUpdatePass:!0,staticViewQueries:!1,staticContentQueries:!1,preOrderHooks:null,preOrderCheckHooks:null,contentHooks:null,contentCheckHooks:null,viewHooks:null,viewCheckHooks:null,destroyHooks:null,cleanup:null,contentQueries:null,components:null,directiveRegistry:typeof i==`function`?i():i,pipeRegistry:typeof s==`function`?s():s,firstChild:null,schemas:c,consts:h,incompleteFirstPass:!1,ssrId:u}}function ny(e,t){let n=[];for(let r=0;r<t;r++)n.push(r<e?null:ge$1);return n}function ry(e){let t=e.tView;return t===null||t.incompleteFirstPass?e.tView=Ja(1,null,e.template,e.decls,e.vars,e.directiveDefs,e.pipeDefs,e.viewQuery,e.schemas,e.consts,e.id):t}function Ka$1(e,t,n,r,o,i,s,a,c,l,u){let d=t.blueprint.slice();return d[Ee$1]=o,d[I$1]=r|1228,(l!==null||e&&e[I$1]&2048)&&(d[I$1]|=2048),Os$1(d),d[$$1]=d[et$1]=e,d[j$2]=n,d[Ie$1]=s||e&&e[Ie$1],d[L]=a||e&&e[L],d[Te]=c||e&&e[Te]||null,d[ie$1]=i,d[Me]=Kg(),d[cn$1]=u,d[_s$1]=l,d[se$2]=t.type==2?e[se$2]:d,d}function oy(e,t,n){let r=pe$2(t,e),o=ry(n),i=e[Ie$1].rendererFactory,s=Xa$1(e,Ka$1(e,o,null,Gd(n),r,t,null,i.createRenderer(r,n),null,null,null));return e[t.index]=s}function Gd(e){let t=16;return e.signals?t=4096:e.onPush&&(t=64),t}function zd(e,t,n,r){if(n===0)return-1;let o=t.length;for(let i=0;i<n;i++)t.push(r),e.blueprint.push(r),e.data.push(null);return o}function Xa$1(e,t){return e[un$1]?e[Ms$1][de$1]=t:e[un$1]=t,e[Ms$1]=t,t}function iy(e=1){Qd(q$1(),b(),Se$1()+e,!1)}function Qd(e,t,n,r){if(!r)if((t[I$1]&3)===3){let i=e.preOrderCheckHooks;i!==null&&ko$2(t,i,n)}else{let i=e.preOrderHooks;i!==null&&Po$2(t,i,0,n)}nt$2(n)}var ci$2=(function(e){return e[e.None=0]=`None`,e[e.SignalBased=1]=`SignalBased`,e[e.HasDecoratorInputTransform=2]=`HasDecoratorInputTransform`,e})(ci$2||{});function va$1(e,t,n,r){let o=y$1(null);try{let[i,s,a]=e.inputs[n],c=null;(s&ci$2.SignalBased)!==0&&(c=t[i][B$2]),c!==null&&c.transformFn!==void 0?r=c.transformFn(r):a!==null&&(r=a.call(t,r)),e.setInput!==null?e.setInput(t,c,r,n,i):td(t,c,i,r)}finally{y$1(o)}}function Zd(e,t,n,r,o){let i=Se$1(),s=r&2;try{nt$2(-1),s&&t.length>H&&Qd(e,t,H,!1);A$2(s?x.TemplateUpdateStart:x.TemplateCreateStart,o,n),n(r,o)}finally{nt$2(i);A$2(s?x.TemplateUpdateEnd:x.TemplateCreateEnd,o,n)}}function Yd(e,t,n){fy(e,t,n),(n.flags&64)===64&&py(e,t,n)}function ec(e,t,n=pe$2){let r=t.localNames;if(r!==null){let o=t.index+1;for(let i=0;i<r.length;i+=2){let s=r[i+1],a=s===-1?n(t,e):e[s];e[o++]=a}}}function sy(e,t,n,r){let i=r.get(Md,Cd)||n===Ht$2.ShadowDom||n===Ht$2.ExperimentalIsolatedShadowDom;return e.selectRootElement(t,i)}function ly(e){return e===`class`?`className`:e===`for`?`htmlFor`:e===`formaction`?`formAction`:e===`innerHtml`?`innerHTML`:e===`readonly`?`readOnly`:e===`tabindex`?`tabIndex`:e}function uy(e,t,n,r,o,i){let s=t[v];if(tc(e,s,t,n,r)){Be$1(e)&&dy(t,e.index);return}e.type&3&&(n=ly(n)),Jd(e,t,n,r,o,i)}function Jd(e,t,n,r,o,i){if(e.type&3){let s=pe$2(e,t);r=i!=null?i(r,e.value||``,n):r,o.setProperty(s,n,r)}else e.type&12}function dy(e,t){let n=he$1(t,e);n[I$1]&16||(n[I$1]|=64)}function fy(e,t,n){let r=n.directiveStart,o=n.directiveEnd;Be$1(n)&&oy(t,n,e.data[r+n.componentOffset]),e.firstCreatePass||Uo$2(n,t);let i=n.initialInputs;for(let s=r;s<o;s++){let a=e.data[s],c=ur$2(t,e,s,n);if(yn(c,t),i!==null&&vy(t,s-r,c,a,n,i),Ne$2(a)){let l=he$1(n.index,t);l[j$2]=ur$2(t,e,s,n)}}}function py(e,t,n){let r=n.directiveStart,o=n.directiveEnd,i=n.index,s=ou$1();try{nt$2(i);for(let a=r;a<o;a++){let c=e.data[a],l=t[a];wo$2(a),(c.hostBindings!==null||c.hostVars!==0||c.hostAttrs!==null)&&hy(c,l)}}finally{nt$2(-1),wo$2(s)}}function hy(e,t){e.hostBindings!==null&&e.hostBindings(1,t)}function gy(e,t){let n=e.directiveRegistry,r=null;if(n)for(let o=0;o<n.length;o++){let i=n[o];wm(t,i.selectors,!1)&&(r??=[],Ne$2(i)?r.unshift(i):r.push(i))}return r}function my(e,t,n,r,o,i){let s=pe$2(e,t);yy(t[L],s,i,e.value,n,r,o)}function yy(e,t,n,r,o,i,s){if(i==null)s?.(i,r||``,o),e.removeAttribute(t,o,n);else{let a=s==null?rn$1(i):s(i,r||``,o);e.setAttribute(t,o,a,n)}}function vy(e,t,n,r,o,i){let s=i[t];if(s!==null)for(let a=0;a<s.length;a+=2){let c=s[a],l=s[a+1];va$1(r,n,c,l)}}function Kd(e,t,n,r,o){let i=H+n,s=t[v],a=o(s,t,e,r,n);t[i]=a,fn(e,!0);let c=e.type===2;return c?(Pd(t[L],a,e),(Gl()===0||yo$2(e))&&yn(a,t),zl()):yn(a,t),_o$2()&&(!c||!$a$1(e))&&Za$1(s,t,a,e),e}function Xd(e){let t=e;return Bs$1()?Xl():(t=t.parent,fn(t,!1)),t}function Ey(e,t){let n=e[Te];if(!n)return;let r;try{r=n.get(Lt$2,null)}catch{r=null}r?.(t)}function tc(e,t,n,r,o){let i=e.inputs?.[r],s=e.hostDirectiveInputs?.[r],a=!1;if(s)for(let c=0;c<s.length;c+=2){let l=s[c],u=s[c+1],d=t.data[l];va$1(d,n[l],u,o),a=!0}if(i)for(let c of i){let l=n[c],u=t.data[c];va$1(u,l,r,o),a=!0}return a}function Iy(e,t){let n=he$1(t,e),r=n[v];Dy(r,n);let o=n[Ee$1];o!==null&&n[cn$1]===null&&(n[cn$1]=_d(o,n[Te])),A$2(x.ComponentStart);try{nc(r,n,n[j$2])}finally{A$2(x.ComponentEnd,n[j$2])}}function Dy(e,t){for(let n=t.length;n<e.blueprint.length;n++)t.push(e.blueprint[n])}function nc(e,t,n){Co$2(t);try{let r=e.viewQuery;r!==null&&ga$1(1,r,n);let o=e.template;o!==null&&Zd(e,t,o,1,n),e.firstCreatePass&&(e.firstCreatePass=!1),t[Ce$1]?.finishViewCreation(e),e.staticContentQueries&&Nd(e,t),e.staticViewQueries&&ga$1(2,e.viewQuery,n);let i=e.components;i!==null&&by(t,i)}catch(r){throw e.firstCreatePass&&(e.incompleteFirstPass=!0,e.firstCreatePass=!1),r}finally{t[I$1]&=-5,Mo$2()}}function by(e,t){for(let n=0;n<t.length;n++)Iy(e,t[n])}function li$2(e,t,n,r){let o=y$1(null);try{let i=t.tView,c=Ka$1(e,i,n,e[I$1]&4096?4096:16,null,t,null,null,r?.injector??null,r?.embeddedViewInjector??null,r?.dehydratedView??null);c[tt$1]=e[t.index];let u=e[Ce$1];return u!==null&&(c[Ce$1]=u.createEmbeddedView(i)),nc(i,c,n),c}finally{y$1(o)}}function fr$2(e,t){return!t||t.firstChild===null||yd(e)}function pr$2(e,t,n,r,o=!1){if(e.type===3){let i=e.firstChild,s=i.next,a=Z$1(t[i.index]),c=Z$1(t[s.index]),l=a;for(;l!==null&&(r.push(l),l!==c);)l=l.nextSibling;return r}for(;n!==null;){if(n.type===128){n=o?n.projectionNext:n.next;continue}let i=t[n.index];if(i!==null)if(fe(i)){let a=i[St$1];a!==i[Ee$1]&&r.push(Z$1(i)),i[I$1]&4||ef(i,r),r.push(a)}else r.push(Z$1(i));let s=n.type;if(s&8)pr$2(e,t,n.child,r);else if(s&32){let a=Wa$1(n,t),c;for(;c=a();)r.push(c)}else if(s&16){let a=Wd(t,n);if(Array.isArray(a))r.push(...a);else{let c=Fe$2(t[se$2]);pr$2(c[v],c,a,r,!0)}}n=o?n.projectionNext:n.next}return r}function ef(e,t){for(let n=F;n<e.length;n++){let r=e[n],o=r[v].firstChild;o!==null&&pr$2(r[v],r,o,t)}}function tf(e){if(e[xt$2]!==null){for(let t of e[xt$2])t.impl.addSequence(t);e[xt$2].length=0}}var nf=[];function wy(e){return e[ae$2]??Ty(e)}function Ty(e){let t=nf.pop()??Object.create(My);return t.lView=e,t}function Cy(e){e.lView[ae$2]!==e&&(e.lView=null,nf.push(e))}var My=V$1(k$2({},ze$1),{consumerIsAlwaysLive:!0,kind:`template`,consumerMarkedDirty:e=>{Ot$2(e.lView)},consumerOnSignalRead(){this.lView[ae$2]=this}});function _y(e){let t=e[ae$2]??Object.create(Ny);return t.lView=e,t}var Ny=V$1(k$2({},ze$1),{consumerIsAlwaysLive:!0,kind:`template`,consumerMarkedDirty:e=>{let t=Fe$2(e.lView);for(;t&&!rf(t[v]);)t=Fe$2(t);t&&ks$1(t)},consumerOnSignalRead(){this.lView[ae$2]=this}});function rf(e){return e.type!==2}function of(e){if(e[Le$1]===null)return;let t=!0;for(;t;){let n=!1;for(let r of e[Le$1])if(r.dirty&&(n=!0,r.zone===null||Zone.current===r.zone?r.run():r.zone.run(()=>r.run()),e[Le$1]===null))return;t=n&&!!(e[I$1]&8192)}}var xy=100;function sf(e,t=0){let r=e[Ie$1].rendererFactory;r.begin?.();try{Sy(e,t)}finally{r.end?.()}}function Sy(e,t){let n=$s$1();try{$n(!0),Ea$1(e,t);let r=0;for(;er$2(e);){if(r===xy)throw new E$1(103,!1);r++,Ea$1(e,1)}}finally{$n(n)}}function Ry(e,t,n,r){if(At$1(t))return;let o=t[I$1];Co$2(t);let a=!0,c=null,l=null;rf(e)?(l=wy(t),c=Qe$2(l)):Kr$1()===null?(a=!1,l=_y(t),c=Qe$2(l)):t[ae$2]&&(Dt$2(t[ae$2]),t[ae$2]=null);try{Os$1(t),tu$1(e.bindingStartIndex),n!==null&&Zd(e,t,n,2,r);let u=(o&3)===3;if(u){let f=e.preOrderCheckHooks;f!==null&&ko$2(t,f,null)}else{let f=e.preOrderHooks;f!==null&&Po$2(t,f,0,null),Ks$1(t,0)}if(Ay(t),of(t),af(t,0),e.contentQueries!==null&&Nd(e,t),true)if(u){let f=e.contentCheckHooks;f!==null&&ko$2(t,f)}else{let f=e.contentHooks;f!==null&&Po$2(t,f,1),Ks$1(t,1)}ky(e,t);let d=e.components;d!==null&&lf(t,d,0);let p=e.viewQuery;if(p!==null&&ga$1(2,p,r),true)if(u){let f=e.viewCheckHooks;f!==null&&ko$2(t,f)}else{let f=e.viewHooks;f!==null&&Po$2(t,f,2),Ks$1(t,2)}if(e.firstUpdatePass===!0&&(e.firstUpdatePass=!1),t[mo$2]){for(let f of t[mo$2])f();t[mo$2]=null}tf(t),t[I$1]&=-73}catch(u){throw Ot$2(t),u}finally{l!==null&&(It$2(l,c),a&&Cy(l)),Mo$2()}}function af(e,t){for(let n=Ed(e);n!==null;n=Id(n))for(let r=F;r<n.length;r++){let o=n[r];cf(o,t)}}function Ay(e){for(let t=Ed(e);t!==null;t=Id(t)){if(!(t[I$1]&2))continue;let n=t[Rt$1];for(let r=0;r<n.length;r++){let o=n[r];ks$1(o)}}}function Oy(e,t,n){A$2(x.ComponentStart);let r=he$1(t,e);try{cf(r,n)}finally{A$2(x.ComponentEnd,r[j$2])}}function cf(e,t){Io$2(e)&&Ea$1(e,t)}function Ea$1(e,t){let r=e[v],o=e[I$1],i=e[ae$2],s=!!(t===0&&o&16);if(s||=!!(o&64&&t===0),s||=!!(o&1024),s||=!!(i?.dirty&&kn(i)),s||=!1,i&&(i.dirty=!1),e[I$1]&=-9217,s)Ry(r,e,r.template,e[j$2]);else if(o&8192){let a=y$1(null);try{of(e),af(e,1);let c=r.components;c!==null&&lf(e,c,1),tf(e)}finally{y$1(a)}}}function lf(e,t,n){for(let r=0;r<t.length;r++)Oy(e,t[r],n)}function ky(e,t){let n=e.hostBindingOpCodes;if(n!==null)try{for(let r=0;r<n.length;r++){let o=n[r];if(o<0)nt$2(~o);else{let i=o,s=n[++r],a=n[++r];ru$1(s,i);let c=t[i];A$2(x.HostBindingsUpdateStart,c);try{a(2,c)}finally{A$2(x.HostBindingsUpdateEnd,c)}}}}finally{nt$2(-1)}}function rc(e,t){let n=$s$1()?64:1088;for(e[Ie$1].changeDetectionScheduler?.notify(t);e;){e[I$1]|=n;let r=Fe$2(e);if(dn$1(e)&&!r)return e;e=r}return null}function uf(e,t,n,r){return[e,!0,0,t,null,r,null,n,null,null]}function df(e,t){let n=F+t;if(n<e.length)return e[n]}function ui$2(e,t,n,r=!0){let o=t[v];if(Py(o,t,e,n),r){let s=ya$1(n,e),a=t[L],c=a.parentNode(e[St$1]);c!==null&&Um(o,e[ie$1],a,t,c,s)}let i=t[cn$1];i!==null&&i.firstChild!==null&&(i.firstChild=null)}function ff(e,t){let n=hr$2(e,t);return n!==void 0&&si$1(n[v],n),n}function hr$2(e,t){if(e.length<=F)return;let n=F+t,r=e[n];if(r){let o=r[tt$1];o!==null&&o!==e&&Qa$1(o,r),t>0&&(e[n-1][de$1]=r[de$1]);let i=Zn$1(e,F+t);$m(r[v],r);let s=i[Ce$1];s!==null&&s.detachView(i[v]),r[$$1]=null,r[de$1]=null,r[I$1]&=-129}return r}function Py(e,t,n,r){let o=F+r,i=n.length;r>0&&(n[o-1][de$1]=t),r<i-F?(t[de$1]=n[o],Is$1(n,F+r,t)):(n.push(t),t[de$1]=null),t[$$1]=n;let s=t[tt$1];s!==null&&n!==s&&pf(s,t);let a=t[Ce$1];a!==null&&a.insertView(e),Do$2(t),t[I$1]|=128}function pf(e,t){let n=e[Rt$1],r=t[$$1];if(He$2(r))e[I$1]|=2;else{let o=r[$$1][se$2];t[se$2]!==o&&(e[I$1]|=2)}n===null?e[Rt$1]=[t]:n.push(t)}var it$2=class{_lView;_cdRefInjectingView;_appRef=null;_attachedToViewContainer=!1;exhaustive;get rootNodes(){let t=this._lView,n=t[v];return pr$2(n,t,n.firstChild,[])}constructor(t,n){this._lView=t,this._cdRefInjectingView=n}get context(){return this._lView[j$2]}set context(t){this._lView[j$2]=t}get destroyed(){return At$1(this._lView)}destroy(){if(this._appRef)this._appRef.detachView(this);else if(this._attachedToViewContainer){let t=this._lView[$$1];if(fe(t)){let n=t[Xn$1],r=n?n.indexOf(this):-1;r>-1&&(hr$2(t,r),Zn$1(n,r))}this._attachedToViewContainer=!1}si$1(this._lView[v],this._lView)}onDestroy(t){bo$2(this._lView,t)}markForCheck(){rc(this._cdRefInjectingView||this._lView,4)}detach(){this._lView[I$1]&=-129}reattach(){Do$2(this._lView),this._lView[I$1]|=128}detectChanges(){this._lView[I$1]|=1024,sf(this._lView)}checkNoChanges(){}attachToViewContainerRef(){if(this._appRef)throw new E$1(902,!1);this._attachedToViewContainer=!0}detachFromAppRef(){this._appRef=null;let t=dn$1(this._lView),n=this._lView[tt$1];n!==null&&!t&&Qa$1(n,this._lView),qd(this._lView[v],this._lView)}attachToAppRef(t){if(this._attachedToViewContainer)throw new E$1(902,!1);this._appRef=t;let n=dn$1(this._lView),r=this._lView[tt$1];r!==null&&!n&&pf(r,this._lView),Do$2(this._lView)}};var gr$2=(()=>{class e{_declarationLView;_declarationTContainer;elementRef;static __NG_ELEMENT_ID__=Ly;constructor(n,r,o){this._declarationLView=n,this._declarationTContainer=r,this.elementRef=o}get ssrId(){return this._declarationTContainer.tView?.ssrId||null}createEmbeddedView(n,r){return this.createEmbeddedViewImpl(n,r)}createEmbeddedViewImpl(n,r,o){return new it$2(li$2(this._declarationLView,this._declarationTContainer,n,{embeddedViewInjector:r,dehydratedView:o}))}}return e})();function Ly(){return oc(K$1(),b())}function oc(e,t){return e.type&4?new gr$2(t,e,bn(e,t)):null}function di$1(e,t,n,r,o){let i=e.data[t];if(i===null)i=Fy(e,t,n,r,o),nu$1()&&(i.flags|=32);else if(i.type&64){i.type=n,i.value=r,i.attrs=o;let s=Kl();i.injectorIndex=s===null?-1:s.injectorIndex}return fn(i,!0),i}function Fy(e,t,n,r,o){let i=Hs$1(),s=Bs$1(),a=s?i:i&&i.parent,c=e.data[t]=Vy(e,a,n,t,r,o);return jy(e,c,i,s),c}function jy(e,t,n,r){e.firstChild===null&&(e.firstChild=t),n!==null&&(r?n.child==null&&t.parent!==null&&(n.child=t):n.next===null&&(n.next=t,t.prev=n))}function Vy(e,t,n,r,o,i){let s=t?t.injectorIndex:-1,a=0;return Zl()&&(a|=128),{type:n,index:r,insertBeforeIndex:null,injectorIndex:s,directiveStart:-1,directiveEnd:-1,directiveStylingLast:-1,componentOffset:-1,controlDirectiveIndex:-1,customControlIndex:-1,propertyBindings:null,flags:a,providerIndexes:0,value:o,namespace:Gs$1(),attrs:i,mergedAttrs:null,localNames:null,initialInputs:null,inputs:null,hostDirectiveInputs:null,outputs:null,hostDirectiveOutputs:null,directiveToIndex:null,tView:null,next:null,prev:null,projectionNext:null,child:null,parent:t,projection:null,styles:null,stylesWithoutHost:null,residualStyles:void 0,classes:null,classesWithoutHost:null,residualClasses:void 0,classBindings:0,styleBindings:0}}function Hy(e){let t=e[Ns$1]??[],r=e[$$1][L],o=[];for(let i of t)i.data[Td]!==void 0?o.push(i):By(i,r);e[Ns$1]=o}function By(e,t){let n=0,r=e.firstChild;if(r){let o=e.data[wd];for(;n<o;){let i=r.nextSibling;kd(t,r,!1),r=i,n++}}}var $y=()=>null;var Uy=()=>null;function Ia$1(e,t){return $y(e,t)}function hf(e,t,n){return Uy(e,t,n)}var gf=class{};var mr$2=class{};var Da$1=class{destroyNode=null;static __NG_ELEMENT_ID__=()=>qy()};function qy(){let e=b(),n=he$1(K$1().index,e);return(He$2(n)?n:e)[L]}var mf=(()=>{class e{static ɵprov=O$2({token:e,providedIn:`root`,factory:()=>null})}return e})();function yf(e){return e.debugInfo?.className||e.type.name||null}var Fo$2={};var Qo$2=class{injector;parentInjector;constructor(t,n){this.injector=t,this.parentInjector=n}get(t,n,r){let o=this.injector.get(t,Fo$2,r);return o!==Fo$2||n===Fo$2?o:this.parentInjector.get(t,n,r)}};function vf(e,t,n){return e[t]=n}function Ae(e,t,n){if(n===ge$1)return!1;let r=e[t];return Object.is(r,n)?!1:(e[t]=n,!0)}function Ef(e,t,n,r){let o=Ae(e,t,n);return Ae(e,t+1,r)||o}function jo$2(e,t,n){return function r(o){let i=r.__ngNativeEl__;i!==void 0&&tm(o,i);rc(Be$1(e)?he$1(e.index,t):t,5);let a=t[j$2],c=Lu(t,a,n,o),l=r.__ngNextListenerFn__;for(;l;)c=Lu(t,a,l,o)&&c,l=l.__ngNextListenerFn__;return c}}function Lu(e,t,n,r){let o=y$1(null);try{return A$2(x.OutputStart,t,n),n(r)!==!1}catch(i){return Ey(e,i),!1}finally{A$2(x.OutputEnd,t,n),y$1(o)}}function If(e,t,n,r,o,i,s,a){let c=yo$2(e),l=!1,u=null;if(!r&&c&&(u=Gy(t,n,i,e.index)),u!==null){let d=u.__ngLastListenerFn__||u;d.__ngNextListenerFn__=s,u.__ngLastListenerFn__=s,l=!0}else{let d=pe$2(e,n),p=r?r(d):d;r||(a.__ngNativeEl__=d);let f=o.listen(p,i,a);if(!Wy(i))Df(r?m=>r(Z$1(m[e.index])):e.index,t,n,i,a,f,!1)}return l}function Wy(e){return e.startsWith(`animation`)||e.startsWith(`transition`)}function Gy(e,t,n,r){let o=e.cleanup;if(o!=null)for(let i=0;i<o.length-1;i+=2){let s=o[i];if(s===n&&o[i+1]===r){let a=t[ln$1],c=o[i+2];return a&&a.length>c?a[c]:null}typeof s==`string`&&(i+=2)}return null}function Df(e,t,n,r,o,i,s){let a=t.firstCreatePass?Ls$1(t):null,c=Ps$1(n),l=c.length;c.push(o,i),a&&a.push(r,e,l,(l+1)*(s?-1:1))}function Fu(e,t,n,r,o,i){let s=t[n],a=t[v],d=s[a.data[n].outputs[r]].subscribe(i);Df(e.index,a,t,o,i,d,!0)}var ba$1=Symbol(`BINDING`);var bf=new _(``);function Zo$2(e,t,n){let r=n?e.styles:null,o=n?e.classes:null,i=0;if(t!==null)for(let s=0;s<t.length;s++){let a=t[s];if(typeof a==`number`)i=a;else if(i==1)o=ds$1(o,a);else if(i==2){let c=a,l=t[++s];r=ds$1(r,c+`: `+l+`;`)}}n?e.styles=r:e.stylesWithoutHost=r,n?e.classes=o:e.classesWithoutHost=o}function Dr$2(e,t=0){let n=b();if(n===null)return Q$2(e,t);return fd(K$1(),n,z$1(e),t)}function zy(){throw new Error(`invalid`)}function Qy(e,t,n,r,o){let i=r===null?null:{"":-1},s=o(e,n);if(s!==null){let a=s,c=null,l=null;for(let u of s)if(u.resolveHostDirectives!==null){[a,c,l]=u.resolveHostDirectives(s);break}Jy(e,t,n,a,i,c,l)}i!==null&&r!==null&&Zy(n,r,i)}function Zy(e,t,n){let r=e.localNames=[];for(let o=0;o<t.length;o+=2){let i=n[t[o+1]];if(i==null)throw new E$1(-301,!1);r.push(t[o],i)}}function Yy(e,t,n){t.componentOffset=n,(e.components??=[]).push(t.index)}function Jy(e,t,n,r,o,i,s){let a=r.length,c=null;for(let p=0;p<a;p++){let f=r[p];c===null&&Ne$2(f)&&(c=f,Yy(e,n,p)),da$1(Uo$2(n,t),e,f.type)}rv(n,e.data.length,a),c?.viewProvidersResolver&&c.viewProvidersResolver(c);for(let p=0;p<a;p++){let f=r[p];f.providersResolver&&f.providersResolver(f)}let l=!1,u=!1,d=zd(e,t,a,null);a>0&&(n.directiveToIndex=new Map);for(let p=0;p<a;p++){let f=r[p];if(n.mergedAttrs=mn(n.mergedAttrs,f.hostAttrs),Xy(e,n,t,d,f),nv(d,f,o),s!==null&&s.has(f)){let[m,T]=s.get(f);n.directiveToIndex.set(f.type,[d,m+n.directiveStart,T+n.directiveStart])}else(i===null||!i.has(f))&&n.directiveToIndex.set(f.type,d);f.contentQueries!==null&&(n.flags|=4),(f.hostBindings!==null||f.hostAttrs!==null||f.hostVars!==0)&&(n.flags|=64);let h=f.type.prototype;!l&&(h.ngOnChanges||h.ngOnInit||h.ngDoCheck)&&((e.preOrderHooks??=[]).push(n.index),l=!0),!u&&(h.ngOnChanges||h.ngDoCheck)&&((e.preOrderCheckHooks??=[]).push(n.index),u=!0),d++}Ky(e,n,i)}function Ky(e,t,n){for(let r=t.directiveStart;r<t.directiveEnd;r++){let o=e.data[r];if(n===null||!n.has(o))ju(0,t,o,r),ju(1,t,o,r),Hu(t,r,!1);else{let i=n.get(o);Vu(0,t,i,r),Vu(1,t,i,r),Hu(t,r,!0)}}}function ju(e,t,n,r){let o=e===0?n.inputs:n.outputs;for(let i in o)if(Object.hasOwn(o,i)){let s;e===0?s=t.inputs??={}:s=t.outputs??={},s[i]??=[],s[i].push(r),wf(t,i)}}function Vu(e,t,n,r){let o=e===0?n.inputs:n.outputs;for(let i in o)if(Object.hasOwn(o,i)){let s=o[i],a;e===0?a=t.hostDirectiveInputs??={}:a=t.hostDirectiveOutputs??={},a[s]??=[],a[s].push(r,i),wf(t,s)}}function wf(e,t){t===`class`?e.flags|=8:t===`style`&&(e.flags|=16)}function Hu(e,t,n){let{attrs:r,inputs:o,hostDirectiveInputs:i}=e;if(r===null||!n&&o===null||n&&i===null||qa$1(e)){e.initialInputs??=[],e.initialInputs.push(null);return}let s=null,a=0;for(;a<r.length;){let c=r[a];if(c===0){a+=4;continue}else if(c===5){a+=2;continue}else if(typeof c==`number`)break;if(!n&&Object.hasOwn(o,c)){let l=o[c];for(let u of l)if(u===t){s??=[],s.push(c,r[a+1]);break}}else if(n&&Object.hasOwn(i,c)){let l=i[c];for(let u=0;u<l.length;u+=2)if(l[u]===t){s??=[],s.push(l[u+1],r[a+1]);break}}a+=2}e.initialInputs??=[],e.initialInputs.push(s)}function Xy(e,t,n,r,o){e.data[r]=o;let s=new Vt$1(o.factory||(o.factory=Ye$1(o.type,!0)),Ne$2(o),Dr$2,null);e.blueprint[r]=s,n[r]=s,ev(e,t,r,zd(e,n,o.hostVars,ge$1),o)}function ev(e,t,n,r,o){let i=o.hostBindings;if(i){let s=e.hostBindingOpCodes;s===null&&(s=e.hostBindingOpCodes=[]);let a=~t.index;tv(s)!=a&&s.push(a),s.push(n,r,i)}}function tv(e){let t=e.length;for(;t>0;){let n=e[--t];if(typeof n==`number`&&n<0)return n}return 0}function nv(e,t,n){if(n){if(t.exportAs)for(let r=0;r<t.exportAs.length;r++)n[t.exportAs[r]]=e;Ne$2(t)&&(n[``]=e)}}function rv(e,t,n){e.flags|=1,e.directiveStart=t,e.directiveEnd=t+n,e.providerIndexes=t}function Tf(e,t,n,r,o,i,s,a){let c=t[v],l=c.consts,d=di$1(c,e,n,r,xe$1(l,s));return i&&Qy(c,t,d,xe$1(l,a),o),d.mergedAttrs=mn(d.mergedAttrs,d.attrs),d.attrs!==null&&Zo$2(d,d.attrs,!1),d.mergedAttrs!==null&&Zo$2(d,d.mergedAttrs,!0),c.queries!==null&&c.queries.elementStart(c,d),d}function Cf(e,t){kg(e,t),xs$1(t)&&e.queries.elementEnd(t)}function ov(e,t,n,r,o,i){let s=t.consts,c=di$1(t,e,n,r,xe$1(s,o));if(c.mergedAttrs=mn(c.mergedAttrs,c.attrs),i!=null){let l=xe$1(s,i);c.localNames=[];for(let u=0;u<l.length;u+=2)c.localNames.push(l[u],-1)}return c.attrs!==null&&Zo$2(c,c.attrs,!1),c.mergedAttrs!==null&&Zo$2(c,c.mergedAttrs,!0),t.queries!==null&&t.queries.elementStart(t,c),c}var Mf=typeof ShadowRoot<`u`;var iv=typeof Document<`u`;function sv(e){return Object.keys(e).map(t=>{let[n,r,o]=e[t],i={propName:n,templateName:t,isSignal:(r&ci$2.SignalBased)!==0};return o&&(i.transform=o),i})}function av(e){return Object.keys(e).map(t=>({propName:e[t],templateName:t}))}function cv(e,t,n){let r=t instanceof ne$2?t:t?.injector;return r&&e.getStandaloneInjector!==null&&(r=e.getStandaloneInjector(r)||r),r?new Qo$2(n,r):n}function lv(e){let t=e.get(mr$2,null);if(t===null)throw new E$1(407,!1);return{rendererFactory:t,sanitizer:e.get(mf,null),changeDetectionScheduler:e.get(Ve$1,null),ngReflect:!1,tracingService:e.get($t$1,null,{optional:!0})}}function uv(e,t,n){let r=_f(e);return Ad(t,r,r===`svg`?Bn:r===`math`?vo$2:n)}function dv(e){if((e&&`localName`in e&&typeof e.localName==`string`?e.localName:e?.tagName)?.toLowerCase()===`script`)throw new E$1(905,!1)}function _f(e){return(e.selectors[0][0]||`div`).toLowerCase()}var En=class{componentDef;ngModule;selector;componentType;ngContentSelectors;isBoundToModule;cachedInputs=null;cachedOutputs=null;get inputs(){return this.cachedInputs??=sv(this.componentDef.inputs),this.cachedInputs}get outputs(){return this.cachedOutputs??=av(this.componentDef.outputs),this.cachedOutputs}constructor(t,n){this.componentDef=t,this.ngModule=n,this.componentType=t.type,this.selector=_m(t.selectors),this.ngContentSelectors=t.ngContentSelectors??[],this.isBoundToModule=!!n}create(t,n,r,o,i,s,a){A$2(x.DynamicComponentStart);let c=y$1(null);try{let l=this.componentDef,u=cv(l,o||this.ngModule,t),d=lv(u),p=d.tracingService;return p&&p.componentCreate?p.componentCreate(yf(l),()=>this.createComponentRef(d,u,n,r,i,s,a)):this.createComponentRef(d,u,n,r,i,s,a)}finally{y$1(c)}}createComponentRef(t,n,r,o,i,s,a){let c=this.componentDef,l=fv(o,c,s,i),u=t.rendererFactory.createRenderer(null,c),d=o?sy(u,o,c.encapsulation,n):uv(c,u,a??null);dv(d);let p=n.get(bf,null),f=pv(d,()=>n.get(rt$2,null)??bd());p&&p.addHost(f);let h=s?.some(Bu)||i?.some(D=>typeof D!=`function`&&D.bindings.some(Bu)),m=Ka$1(null,l,null,512|Gd(c),null,null,t,u,n,null,_d(d,n,!0));p&&Mf&&f instanceof ShadowRoot&&bo$2(m,()=>{p.removeHost(f)}),m[H]=d,Co$2(m);let T=null;try{let D=Tf(H,m,2,`#host`,()=>l.directiveRegistry,!0,0);Pd(u,d,D),yn(d,m),Yd(l,m,D),xd(l,D,m),Cf(l,D),r!==void 0&&gv(D,this.ngContentSelectors,r),T=he$1(D.index,m),m[j$2]=T[j$2],nc(l,m,null)}catch(D){throw T!==null&&pa$1(T),pa$1(m),D}finally{A$2(x.DynamicComponentEnd),Mo$2()}return new Yo$2(this.componentType,m,!!h)}};function fv(e,t,n,r){let o=e?[`ng-version`,`22.1.4`]:Nm(t.selectors[0]),i=null,s=null,a=0;if(n)for(let u of n)a+=u[ba$1].requiredVars,u.create&&(u.targetIdx=0,(i??=[]).push(u)),u.update&&(u.targetIdx=0,(s??=[]).push(u));if(r)for(let u=0;u<r.length;u++){let d=r[u];if(typeof d!=`function`)for(let p of d.bindings){a+=p[ba$1].requiredVars;let f=u+1;p.create&&(p.targetIdx=f,(i??=[]).push(p)),p.update&&(p.targetIdx=f,(s??=[]).push(p))}}let c=[t];if(r)for(let u of r){let p=ys$1(typeof u==`function`?u:u.type);c.push(p)}return Ja(0,null,hv(i,s),1,a,c,null,null,null,[o],null)}function pv(e,t){let n=e.getRootNode?.();return iv&&n instanceof Document?n.head:n&&Mf&&n instanceof ShadowRoot?n:t().head}function hv(e,t){return!e&&!t?null:n=>{if(n&1&&e)for(let r of e)r.create();if(n&2&&t)for(let r of t)r.update()}}function Bu(e){let t=e[ba$1].kind;return t===`input`||t===`twoWay`}var Yo$2=class extends gf{_rootLView;_hasInputBindings;instance;hostView;changeDetectorRef;componentType;location;previousInputValues=null;_tNode;constructor(t,n,r){super(),this._rootLView=n,this._hasInputBindings=r,this._tNode=Eo$2(n[v],H),this.location=bn(this._tNode,n),this.instance=he$1(this._tNode.index,n)[j$2],this.hostView=this.changeDetectorRef=new it$2(n,void 0),this.componentType=t}setInput(t,n){this._hasInputBindings;let r=this._tNode;if(this.previousInputValues??=new Map,this.previousInputValues.has(t)&&Object.is(this.previousInputValues.get(t),n))return;let o=this._rootLView;tc(r,o[v],o,t,n);this.previousInputValues.set(t,n);rc(he$1(r.index,o),1)}get injector(){return new ot$2(this._tNode,this._rootLView)}destroy(){this.hostView.destroy()}onDestroy(t){this.hostView.onDestroy(t)}};function gv(e,t,n){let r=e.projection=[];for(let o=0;o<t.length;o++){let i=n[o];r.push(i!=null&&i.length?Array.from(i):null)}}var fi$2=(()=>{class e{static __NG_ELEMENT_ID__=mv}return e})();function mv(){return Nf(K$1(),b())}var wa$1=class e extends fi$2{_lContainer;_hostTNode;_hostLView;constructor(t,n,r){super(),this._lContainer=t,this._hostTNode=n,this._hostLView=r}get element(){return bn(this._hostTNode,this._hostLView)}get injector(){return new ot$2(this._hostTNode,this._hostLView)}get parentInjector(){let t=Va$1(this._hostTNode,this._hostLView);if(sd(t)){let n=Bo$2(t,this._hostLView),r=Ho$2(t),o=n[v].data[r+8];return new ot$2(o,n)}else return new ot$2(null,this._hostLView)}clear(){for(;this.length>0;)this.remove(this.length-1)}get(t){let n=$u(this._lContainer);return n!==null&&n[t]||null}get length(){return this._lContainer.length-F}createEmbeddedView(t,n,r){let o,i;typeof r==`number`?o=r:r!=null&&(o=r.index,i=r.injector);let s=Ia$1(this._lContainer,t.ssrId),a=t.createEmbeddedViewImpl(n||{},i,s);return this.insertImpl(a,o,fr$2(this._hostTNode,s)),a}createComponent(t,n,r,o,i,s,a){let c,l=n||{};c=l.index,r=l.injector,o=l.projectableNodes,i=l.environmentInjector||l.ngModuleRef,s=l.directives,a=l.bindings;let u=new En(Je$2(t)),d=r||this.parentInjector;if(!i&&u.ngModule==null){let D=this.parentInjector.get(ne$2,null);D&&(i=D)}let p=Je$2(u.componentType??{}),f=Ia$1(this._lContainer,p?.id??null),h=f?.firstChild??null,m=u.create(d,o,h,i,s,a,this._getHostElementNamespace());return this.insertImpl(m.hostView,c,fr$2(this._hostTNode,f)),m}_getHostElementNamespace(){if(this._hostTNode.type&2){let t=this._hostTNode.parent??this._hostLView[ie$1];return t!==null&&t.type&2&&typeof t.value==`string`&&t.value.toLowerCase()===`foreignobject`?null:t?.namespace??null}return this._hostTNode.namespace}insert(t,n){return this.insertImpl(t,n,!0)}insertImpl(t,n,r){let o=t._lView;if($l(o)){let a=this.indexOf(t);if(a!==-1)this.detach(a);else{let c=o[$$1],l=new e(c,c[ie$1],c[$$1]);l.detach(l.indexOf(t))}}let i=this._adjustIndex(n),s=this._lContainer;return ui$2(s,o,i,r),t.attachToViewContainerRef(),Is$1(ta$1(s),i,t),t}move(t,n){return this.insert(t,n)}indexOf(t){let n=$u(this._lContainer);return n!==null?n.indexOf(t):-1}remove(t){let n=this._adjustIndex(t,-1),r=hr$2(this._lContainer,n);r&&(Zn$1(ta$1(this._lContainer),n),si$1(r[v],r))}detach(t){let n=this._adjustIndex(t,-1),r=hr$2(this._lContainer,n);return r&&Zn$1(ta$1(this._lContainer),n)!=null?new it$2(r):null}_adjustIndex(t,n=0){return t??this.length+n}};function $u(e){return e[Xn$1]}function ta$1(e){return e[Xn$1]||(e[Xn$1]=[])}function Nf(e,t){let n,r=t[e.index];return fe(r)?n=r:(n=uf(r,t,null,e),t[e.index]=n,Xa$1(t,n)),vv(n,t,e,r),new wa$1(n,e,t)}function yv(e,t){let n=e[L],r=n.createComment(``),o=pe$2(t,e);return jt$1(n,n.parentNode(o),r,n.nextSibling(o),!1),r}var vv=Dv;var Ev=()=>!1;function Iv(e,t,n){return Ev(e,t,n)}function Dv(e,t,n,r){if(e[St$1])return;let o;n.type&8?o=Z$1(r):o=yv(t,n),e[St$1]=o}var Ta$1=class e{queryList;matches=null;constructor(t){this.queryList=t}clone(){return new e(this.queryList)}setDirty(){this.queryList.setDirty()}};var Ca$1=class e{queries;constructor(t=[]){this.queries=t}createEmbeddedView(t){let n=t.queries;if(n!==null){let r=t.contentQueries!==null?t.contentQueries[0]:n.length,o=[];for(let i=0;i<r;i++){let s=n.getByIndex(i),a=this.queries[s.indexInDeclarationView];o.push(a.clone())}return new e(o)}return null}insertView(t){this.dirtyQueriesWithMatches(t)}detachView(t){this.dirtyQueriesWithMatches(t)}finishViewCreation(t){this.dirtyQueriesWithMatches(t)}dirtyQueriesWithMatches(t){for(let n=0;n<this.queries.length;n++)sc(t,n).matches!==null&&this.queries[n].setDirty()}};var Ma$1=class{flags;read;predicate;constructor(t,n,r=null){this.flags=n,this.read=r,typeof t==`string`?this.predicate=_v(t):this.predicate=t}};var _a$1=class e{queries;constructor(t=[]){this.queries=t}elementStart(t,n){for(let r=0;r<this.queries.length;r++)this.queries[r].elementStart(t,n)}elementEnd(t){for(let n=0;n<this.queries.length;n++)this.queries[n].elementEnd(t)}embeddedTView(t){let n=null;for(let r=0;r<this.length;r++){let o=n!==null?n.length:0,i=this.getByIndex(r).embeddedTView(t,o);i&&(i.indexInDeclarationView=r,n!==null?n.push(i):n=[i])}return n!==null?new e(n):null}template(t,n){for(let r=0;r<this.queries.length;r++)this.queries[r].template(t,n)}getByIndex(t){return this.queries[t]}get length(){return this.queries.length}track(t){this.queries.push(t)}};var Na$1=class e{metadata;matches=null;indexInDeclarationView=-1;crossesNgTemplate=!1;_declarationNodeIndex;_appliesToNextNode=!0;constructor(t,n=-1){this.metadata=t,this._declarationNodeIndex=n}elementStart(t,n){this.isApplyingToNode(n)&&this.matchTNode(t,n)}elementEnd(t){this._declarationNodeIndex===t.index&&(this._appliesToNextNode=!1)}template(t,n){this.elementStart(t,n)}embeddedTView(t,n){return this.isApplyingToNode(t)?(this.crossesNgTemplate=!0,this.addMatch(-t.index,n),new e(this.metadata)):null}isApplyingToNode(t){if(this._appliesToNextNode&&(this.metadata.flags&1)!==1){let n=this._declarationNodeIndex,r=t.parent;for(;r!==null&&r.type&8&&r.index!==n;)r=r.parent;return n===(r!==null?r.index:-1)}return this._appliesToNextNode}matchTNode(t,n){let r=this.metadata.predicate;if(Array.isArray(r))for(let o=0;o<r.length;o++){let i=r[o];this.matchTNodeWithReadOption(t,n,bv(n,i)),this.matchTNodeWithReadOption(t,n,Lo$2(n,t,i,!1,!1))}else r===gr$2?n.type&4&&this.matchTNodeWithReadOption(t,n,-1):this.matchTNodeWithReadOption(t,n,Lo$2(n,t,r,!1,!1))}matchTNodeWithReadOption(t,n,r){if(r!==null){let o=this.metadata.read;if(o!==null)if(o===Ir$2||o===fi$2||o===gr$2&&n.type&4)this.addMatch(n.index,-2);else{let i=Lo$2(n,t,o,!1,!1);i!==null&&this.addMatch(n.index,i)}else this.addMatch(n.index,r)}}addMatch(t,n){this.matches===null?this.matches=[t,n]:this.matches.push(t,n)}};function bv(e,t){let n=e.localNames;if(n!==null){for(let r=0;r<n.length;r+=2)if(n[r]===t)return n[r+1]}return null}function wv(e,t){return e.type&11?bn(e,t):e.type&4?oc(e,t):null}function Tv(e,t,n,r){return n===-1?wv(t,e):n===-2?Cv(e,t,r):ur$2(e,e[v],n,t)}function Cv(e,t,n){if(n===Ir$2)return bn(t,e);if(n===gr$2)return oc(t,e);if(n===fi$2)return Nf(t,e)}function xf(e,t,n,r){let o=t[Ce$1].queries[r];if(o.matches===null){let i=e.data,s=n.matches,a=[];for(let c=0;s!==null&&c<s.length;c+=2){let l=s[c];if(l<0)a.push(null);else{let u=i[l];a.push(Tv(t,u,s[c+1],n.metadata.read))}}o.matches=a}return o.matches}function xa$1(e,t,n,r){let o=e.queries.getByIndex(n),i=o.matches;if(i!==null){let s=xf(e,t,o,n);for(let a=0;a<i.length;a+=2){let c=i[a];if(c>0)r.push(s[a/2]);else{let l=i[a+1],u=t[-c];for(let d=F;d<u.length;d++){let p=u[d];p[tt$1]===p[$$1]&&xa$1(p[v],p,l,r)}if(u[Rt$1]!==null){let d=u[Rt$1];for(let p=0;p<d.length;p++){let f=d[p];xa$1(f[v],f,l,r)}}}}}return r}function ic(e,t){return e[Ce$1].queries[t].queryList}function Mv(e,t,n){let r=new qo$2((n&4)===4);return Wl(e,t,r,r.destroy),(t[Ce$1]??=new Ca$1).queries.push(new Ta$1(r))-1}function Sf(e,t,n){let r=q$1();return r.firstCreatePass&&(Nv(r,new Ma$1(e,t,n),-1),(t&2)===2&&(r.staticViewQueries=!0)),Mv(r,b(),t)}function _v(e){return e.split(`,`).map(t=>t.trim())}function Nv(e,t,n){e.queries===null&&(e.queries=new _a$1),e.queries.track(new Na$1(t,n))}function sc(e,t){return e.queries.getByIndex(t)}function Rf(e,t){let n=e[v],r=sc(n,t);return r.crossesNgTemplate?xa$1(n,e,t,[]):xf(n,e,r,t)}function Af(e,t,n){let r,o=Fn(()=>{r._dirtyCounter();let i=Sv(r,e);if(t&&i===void 0)throw new E$1(-951,!1);return i});return r=o[B$2],r._dirtyCounter=Ft$2(0),r._flatValue=void 0,o}function Of(e){return Af(!0,!1,e)}function kf(e){return Af(!0,!0,e)}function xv(e,t){let n=e[B$2];n._lView=b(),n._queryIndex=t,n._queryList=ic(n._lView,t),n._queryList.onDirty(()=>n._dirtyCounter.update(r=>r+1))}function Sv(e,t){let n=e._lView,r=e._queryIndex;if(n===void 0||r===void 0||n[I$1]&4)return t?void 0:oe$2;let o=ic(n,r),i=Rf(n,r);return o.reset(i,md),t?o.first:o._changesDetected||e._flatValue===void 0?e._flatValue=o.toArray():e._flatValue}function ac(e){return!!e&&typeof e.then==`function`}function Pf(e){return!!e&&typeof e.subscribe==`function`}var In=class{};var Lf=class{};var Jo$2=class extends In{ngModuleType;_parent;_bootstrapComponents=[];_r3Injector;instance;destroyCbs=[];constructor(t,n,r,o=!0){super(),this.ngModuleType=t,this._parent=n;let i=Tl(t);this._bootstrapComponents=ym(i.bootstrap),this._r3Injector=zs$1(t,n,[{provide:In,useValue:this},...r],Wn$1(t),new Set([`environment`])),o&&this.resolveInjectorInitializers()}resolveInjectorInitializers(){this._r3Injector.resolveInjectorInitializers(),this.instance=this._r3Injector.get(this.ngModuleType)}get injector(){return this._r3Injector}destroy(){let t=this._r3Injector;!t.destroyed&&t.destroy(),this.destroyCbs.forEach(n=>n()),this.destroyCbs=null}onDestroy(t){this.destroyCbs.push(t)}};var Ko$2=class extends Lf{moduleType;constructor(t){super(),this.moduleType=t}create(t){return new Jo$2(this.moduleType,t,[])}};var yr$2=class extends In{injector;instance=null;constructor(t){super();let n=new Mt$2([...t.providers,{provide:In,useValue:this}],t.parent||Kn$1(),t.debugName,new Set([`environment`]));this.injector=n,t.runEnvironmentInitializers&&n.resolveInjectorInitializers()}destroy(){this.injector.destroy()}onDestroy(t){this.injector.onDestroy(t)}};function Ff(e,t,n=null){return new yr$2({providers:e,parent:t,debugName:n,runEnvironmentInitializers:!0}).injector}var Rv=(()=>{class e{_injector;cachedInjectors=new Map;constructor(n){this._injector=n}getOrCreateStandaloneInjector(n){if(!n.standalone)return null;if(!this.cachedInjectors.has(n)){let r=bs$1(!1,n.type),o=r.length>0?Ff([r],this._injector,``):null;this.cachedInjectors.set(n,o)}return this.cachedInjectors.get(n)}ngOnDestroy(){try{for(let n of this.cachedInjectors.values())n!==null&&n.destroy()}finally{this.cachedInjectors.clear()}}static ɵprov=O$2({token:e,providedIn:`environment`,factory:()=>new e(Q$2(ne$2))})}return e})();function Av(e){return Er$1(()=>{let t=Vf(e),n=V$1(k$2({},t),{decls:e.decls,vars:e.vars,template:e.template,consts:e.consts||null,ngContentSelectors:e.ngContentSelectors,onPush:e.changeDetection!==Ba$1.Eager,directiveDefs:null,pipeDefs:null,dependencies:t.standalone&&e.dependencies||null,getStandaloneInjector:t.standalone?o=>o.get(Rv).getOrCreateStandaloneInjector(n):null,getExternalStyles:null,signals:e.signals??!1,data:e.data||{},encapsulation:e.encapsulation||Ht$2.Emulated,styles:e.styles||oe$2,_:null,schemas:e.schemas||null,tView:null,id:``});t.standalone&&at$2(`NgStandalone`),Hf(n);let r=e.dependencies;return n.directiveDefs=Uu(r,Ov),n.pipeDefs=Uu(r,Cl),n.id=jv(n),n})}function Ov(e){return Je$2(e)||ys$1(e)}function jf(e){return Er$1(()=>({type:e.type,bootstrap:e.bootstrap||oe$2,declarations:e.declarations||oe$2,imports:e.imports||oe$2,exports:e.exports||oe$2,transitiveCompileScopes:null,schemas:e.schemas||null,id:e.id||null}))}function kv(e,t){if(e==null)return Xe$2;let n={};for(let r in e)if(Object.hasOwn(e,r)){let o=e[r],i,s,a,c;Array.isArray(o)?(a=o[0],i=o[1],s=o[2]??i,c=o[3]||null):(i=o,s=o,a=ci$2.None,c=null),n[i]=[r,a,c],t[i]=s}return n}function Pv(e){if(e==null)return Xe$2;let t={};for(let n in e)Object.hasOwn(e,n)&&(t[e[n]]=n);return t}function Lv(e){return Er$1(()=>{let t=Vf(e);return Hf(t),t})}function Fv(e){return{type:e.type,name:e.name,factory:null,pure:e.pure!==!1,standalone:e.standalone??!0,onDestroy:e.type.prototype.ngOnDestroy||null}}function Vf(e){let t={};return{type:e.type,providersResolver:null,viewProvidersResolver:null,factory:null,hostBindings:e.hostBindings||null,hostVars:e.hostVars||0,hostAttrs:e.hostAttrs||null,contentQueries:e.contentQueries||null,declaredInputs:t,inputConfig:e.inputs||Xe$2,exportAs:e.exportAs||null,standalone:e.standalone??!0,signals:e.signals===!0,selectors:e.selectors||oe$2,viewQuery:e.viewQuery||null,features:e.features||null,setInput:null,resolveHostDirectives:null,hostDirectives:null,controlDef:null,signalFormsInputPresence:null,inputs:kv(e.inputs,t),outputs:Pv(e.outputs),debugInfo:null}}function Hf(e){e.features?.forEach(t=>t(e))}function Uu(e,t){return e?()=>{let n=typeof e==`function`?e():e,r=[];for(let o of n){let i=t(o);i!==null&&r.push(i)}return r}:null}function jv(e){let t=0,n=typeof e.consts==`function`?``:e.consts,r=[e.selectors,e.ngContentSelectors,e.hostVars,e.hostAttrs,n,e.vars,e.decls,e.encapsulation,e.standalone,e.signals,e.exportAs,JSON.stringify(e.inputs),JSON.stringify(e.outputs),Object.getOwnPropertyNames(e.type.prototype),!!e.contentQueries,!!e.viewQuery];for(let i of r.join(`|`))t=Math.imul(31,t)+i.charCodeAt(0)<<0;return t+=2147483648,`c`+t}var cc=new _(``);function Vv(e){return sn$1([{provide:cc,multi:!0,useValue:e}])}var lc=(()=>{class e{resolve;reject;initialized=!1;done=!1;donePromise=new Promise((n,r)=>{this.resolve=n,this.reject=r});appInits=g$1(cc,{optional:!0})??[];injector=g$1(le$1);constructor(){}runInitializers(){if(this.initialized)return;let n=[];for(let o of this.appInits){let i=an$1(this.injector,o);if(ac(i))n.push(i);else if(Pf(i)){let s=new Promise((a,c)=>{i.subscribe({complete:a,error:c})});n.push(s)}}let r=()=>{this.done=!0,this.resolve()};Promise.all(n).then(()=>{r()}).catch(o=>{this.reject(o)}),n.length===0&&r(),this.initialized=!0}static ɵfac=function(r){return new(r||e)};static ɵprov=st$2({token:e,factory:e.ɵfac})}return e})();function Hv(e){return Object.getPrototypeOf(e.prototype).constructor}function Bf(e){let t=Hv(e.type),n=!0,r=[e];for(;t&&t!==Function.prototype&&t!==Object.prototype;){let o,i=Object.hasOwn(t,zn$1)?t[zn$1]:void 0,s=Object.hasOwn(t,Qn$1)?t[Qn$1]:void 0;if(Ne$2(e))o=i??s;else{if(i)throw new E$1(903,!1);o=s}if(o){if(n){r.push(o);let c=e;c.inputs=na$1(e.inputs),c.declaredInputs=na$1(e.declaredInputs),c.outputs=na$1(e.outputs);let l=o.hostBindings;l&&Wv(e,l);let u=o.viewQuery,d=o.contentQueries;if(u&&Uv(e,u),d&&qv(e,d),Bv(e,o),wl(e.outputs,o.outputs),Ne$2(o)&&o.data.animation){let p=e.data;p.animation=(p.animation||[]).concat(o.data.animation)}}let a=o.features;if(a)for(let c=0;c<a.length;c++){let l=a[c];l&&l.ngInherit&&l(e),l===Bf&&(n=!1)}}t=Object.getPrototypeOf(t)}$v(r)}function Bv(e,t){for(let n in t.inputs){if(!Object.hasOwn(t.inputs,n)||Object.hasOwn(e.inputs,n))continue;let r=t.inputs[n];r!==void 0&&(e.inputs[n]=r,e.declaredInputs[n]=t.declaredInputs[n])}}function $v(e){let t=0,n=null;for(let r=e.length-1;r>=0;r--){let o=e[r];o.hostVars=t+=o.hostVars,o.hostAttrs=mn(o.hostAttrs,n=mn(n,o.hostAttrs))}}function na$1(e){return e===Xe$2?{}:e===oe$2?[]:e}function Uv(e,t){let n=e.viewQuery;n?e.viewQuery=(r,o)=>{t(r,o),n(r,o)}:e.viewQuery=t}function qv(e,t){let n=e.contentQueries;n?e.contentQueries=(r,o,i)=>{t(r,o,i),n(r,o,i)}:e.contentQueries=t}function Wv(e,t){let n=e.hostBindings;n?e.hostBindings=(r,o)=>{t(r,o),n(r,o)}:e.hostBindings=t}function Gv(e,t,n,r,o,i,s,a){if(n.firstCreatePass){e.mergedAttrs=mn(e.mergedAttrs,e.attrs);let u=e.tView=Ja(2,e,o,i,s,n.directiveRegistry,n.pipeRegistry,null,n.schemas,n.consts,null);n.queries!==null&&(n.queries.template(n,e),u.queries=n.queries.embeddedTView(e))}a&&(e.flags|=a),fn(e,!1);let c=zv(n,t,e,r);_o$2()&&Za$1(n,t,c,e),yn(c,t);let l=uf(c,t,c,e);t[r+H]=l,Xa$1(t,l),Iv(l,e,t)}function Xo$2(e,t,n,r,o,i,s,a,c,l,u){let d=n+H,p;if(t.firstCreatePass){if(p=di$1(t,d,4,s||null,a||null),l!=null){let f=xe$1(t.consts,l);p.localNames=[];for(let h=0;h<f.length;h+=2)p.localNames.push(f[h],-1)}}else p=t.data[d];return Gv(p,e,t,n,r,o,i,c),l!=null&&ec(e,p,u),p}var zv=Qv;function Qv(e,t,n,r){return No$2(!0),t[L].createComment(``)}var Zv=(()=>{class e{log(n){console.log(n)}warn(n){console.warn(n)}static ɵfac=function(r){return new(r||e)};static ɵprov=O$2({token:e,factory:e.ɵfac,providedIn:`platform`})}return e})();var $f=new _(``);var Uf=new _(``);function qf(){Wi$1(()=>{throw new E$1(600,``)})}var Yv=10;var pi$2=(()=>{class e{_runningTick=!1;_destroyed=!1;_destroyListeners=[];_views=[];internalErrorHandler=g$1(Lt$2);afterRenderManager=g$1(Ga$1);zonelessEnabled=g$1(ir$2);rootEffectScheduler=g$1(So$2);dirtyFlags=0;tracingSnapshot=null;allTestViews=new Set;autoDetectTestViews=new Set;includeAllTestViews=!1;afterTick=new Y$2;get allViews(){return[...(this.includeAllTestViews?this.allTestViews:this.autoDetectTestViews).keys(),...this._views]}get destroyed(){return this._destroyed}componentTypes=[];components=[];internalPendingTask=g$1(Pt$2);get isStable(){return this.internalPendingTask.hasPendingTasksObservable.pipe(X$2(n=>!n))}constructor(){g$1($t$1,{optional:!0})}whenStable(){let n;return new Promise(r=>{n=this.isStable.subscribe({next:o=>{o&&r()}})}).finally(()=>{n.unsubscribe()})}_injector=g$1(ne$2);_rendererFactory=null;get injector(){return this._injector}bootstrap(n,r){return this.bootstrapImpl(n,r)}bootstrapImpl(n,r,o=le$1.NULL){return this._injector.get(ue$1).run(()=>{if(A$2(x.BootstrapComponentStart),!this._injector.get(lc).done)throw new E$1(405,``);let a=Je$2(n),c=this._injector.get(In),l=new En(a,c);this.componentTypes.push(n);let{hostElement:u,directives:d,bindings:p}=Jv(r),f=u||l.selector,h=l.create(o,[],f,c.injector,d,p),m=h.location.nativeElement,T=h.injector.get($f,null);return T?.registerApplication(m),h.onDestroy(()=>{this.detachView(h.hostView),lr$2(this.components,h),T?.unregisterApplication(m)}),this._loadComponent(h),A$2(x.BootstrapComponentEnd,h),h})}tick(){this.zonelessEnabled||(this.dirtyFlags|=1),this._tick()}_tick(){A$2(x.ChangeDetectionStart),this.tracingSnapshot!==null?this.tracingSnapshot.run(oi$1.CHANGE_DETECTION,this.tickImpl):this.tickImpl()}tickImpl=()=>{if(this._runningTick)throw A$2(x.ChangeDetectionEnd),new E$1(101,!1);let n=y$1(null);try{this._runningTick=!0,this.synchronize()}finally{this._runningTick=!1,this.tracingSnapshot?.dispose(),this.tracingSnapshot=null,y$1(n),this.afterTick.next(),A$2(x.ChangeDetectionEnd)}};synchronize(){this._rendererFactory===null&&!this._injector.destroyed&&(this._rendererFactory=this._injector.get(mr$2,null,{optional:!0}));let n=0;for(;this.dirtyFlags!==0&&n++<Yv;){A$2(x.ChangeDetectionSyncStart);try{this.synchronizeOnce()}finally{A$2(x.ChangeDetectionSyncEnd)}}}synchronizeOnce(){this.dirtyFlags&16&&(this.dirtyFlags&=-17,this.rootEffectScheduler.flush());let n=!1;if(this.dirtyFlags&7){let r=!!(this.dirtyFlags&1);this.dirtyFlags&=-8,this.dirtyFlags|=8;for(let{_lView:o}of this.allViews){if(!r&&!er$2(o))continue;sf(o,r&&!this.zonelessEnabled?0:1),n=!0}if(this.dirtyFlags&=-5,this.syncDirtyFlagsWithViews(),this.dirtyFlags&23)return}n||(this._rendererFactory?.begin?.(),this._rendererFactory?.end?.()),this.dirtyFlags&8&&(this.dirtyFlags&=-9,this.afterRenderManager.execute()),this.syncDirtyFlagsWithViews()}syncDirtyFlagsWithViews(){if(this.allViews.some(({_lView:n})=>er$2(n))){this.dirtyFlags|=2;return}else this.dirtyFlags&=-8}attachView(n){let r=n;this._views.push(r),r.attachToAppRef(this)}detachView(n){let r=n;lr$2(this._views,r),r.detachFromAppRef()}_loadComponent(n){this.attachView(n.hostView);try{this.tick()}catch(o){this.internalErrorHandler(o)}this.components.push(n),this._injector.get(Uf,[]).forEach(o=>o(n))}ngOnDestroy(){if(!this._destroyed)try{this._destroyListeners.forEach(n=>n()),this._views.slice().forEach(n=>n.destroy())}finally{this._destroyed=!0,this._views=[],this._destroyListeners=[]}}onDestroy(n){return this._destroyListeners.push(n),()=>lr$2(this._destroyListeners,n)}destroy(){if(this._destroyed)throw new E$1(406,!1);let n=this._injector;n.destroy&&!n.destroyed&&n.destroy()}get viewCount(){return this._views.length}static ɵfac=function(r){return new(r||e)};static ɵprov=st$2({token:e,factory:e.ɵfac})}return e})();function Jv(e){return e===void 0||typeof e==`string`||e instanceof Element?{hostElement:e}:e}function lr$2(e,t){let n=e.indexOf(t);n>-1&&e.splice(n,1)}function Wf(e,t,n,r){let o=b();if(Ae(o,kt$2(),t)){q$1();my(rr$2(),o,e,t,n,r)}return Wf}var Sa$1=class{destroy(t){}updateValue(t,n){}swap(t,n){let r=Math.min(t,n),o=Math.max(t,n),i=this.detach(o);if(o-r>1){let s=this.detach(r);this.attach(r,i),this.attach(o,s)}else this.attach(r,i)}move(t,n){this.attach(n,this.detach(t))}};function ra$1(e,t,n,r,o){return e===n&&Object.is(t,r)?1:Object.is(o(e,t),o(n,r))?-1:0}function Kv(e,t,n,r){let o,i,s=0,a=e.length-1;if(Array.isArray(t)){y$1(r);let l=t.length-1;for(y$1(null);s<=a&&s<=l;){let u=e.at(s),d=t[s],p=ra$1(s,u,s,d,n);if(p!==0){p<0&&e.updateValue(s,d),s++;continue}let f=e.at(a),h=t[l],m=ra$1(a,f,l,h,n);if(m!==0){m<0&&e.updateValue(a,h),a--,l--;continue}let T=n(s,u),D=n(a,f),U=n(s,d);if(Object.is(U,D)){let $e=n(l,h);Object.is($e,T)?(e.swap(s,a),e.updateValue(a,h),l--,a--):e.move(a,s),e.updateValue(s,d),s++;continue}if(o??=new ei$1,i??=Wu(e,s,a,n),Ra$1(e,o,s,U))e.updateValue(s,d),s++,a++;else if(i.has(U))o.set(T,e.detach(s)),a--;else{let $e=e.create(s,t[s]);e.attach(s,$e),s++,a++}}for(;s<=l;)qu(e,o,n,s,t[s]),s++}else if(t!=null){y$1(r);let l=t[Symbol.iterator]();y$1(null);let u=l.next();for(;!u.done&&s<=a;){let d=e.at(s),p=u.value,f=ra$1(s,d,s,p,n);if(f!==0)f<0&&e.updateValue(s,p),s++,u=l.next();else{o??=new ei$1,i??=Wu(e,s,a,n);let h=n(s,p);if(Ra$1(e,o,s,h))e.updateValue(s,p),s++,a++,u=l.next();else if(!i.has(h))e.attach(s,e.create(s,p)),s++,a++,u=l.next();else{let m=n(s,d);o.set(m,e.detach(s)),a--}}}for(;!u.done;)qu(e,o,n,e.length,u.value),u=l.next()}for(;s<=a;)e.destroy(e.detach(a--));o?.forEach(l=>{e.destroy(l)})}function Ra$1(e,t,n,r){return t!==void 0&&t.has(r)?(e.attach(n,t.get(r)),t.delete(r),!0):!1}function qu(e,t,n,r,o){if(Ra$1(e,t,r,n(r,o)))e.updateValue(r,o);else{let i=e.create(r,o);e.attach(r,i)}}function Wu(e,t,n,r){let o=new Set;for(let i=t;i<=n;i++)o.add(r(i,e.at(i)));return o}var ei$1=class{kvMap=new Map;_vMap=void 0;has(t){return this.kvMap.has(t)}delete(t){if(!this.has(t))return!1;let n=this.kvMap.get(t);return this._vMap!==void 0&&this._vMap.has(n)?(this.kvMap.set(t,this._vMap.get(n)),this._vMap.delete(n)):this.kvMap.delete(t),!0}get(t){return this.kvMap.get(t)}set(t,n){if(this.kvMap.has(t)){let r=this.kvMap.get(t);this._vMap===void 0&&(this._vMap=new Map);let o=this._vMap;for(;o.has(r);)r=o.get(r);o.set(r,n)}else this.kvMap.set(t,n)}forEach(t){for(let[n,r]of this.kvMap)if(t(r,n),this._vMap!==void 0){let o=this._vMap;for(;o.has(r);)r=o.get(r),t(r,n)}}};function Xv(e,t,n,r,o,i,s,a){at$2(`NgControlFlow`);let c=b(),l=q$1();return Xo$2(c,l,e,t,n,r,o,xe$1(l.consts,i),256,s,a),uc}function uc(e,t,n,r,o,i,s,a){at$2(`NgControlFlow`);let c=b(),l=q$1();return Xo$2(c,l,e,t,n,r,o,xe$1(l.consts,i),512,s,a),uc}function eE(e,t){at$2(`NgControlFlow`);let n=b(),r=kt$2(),o=n[r]!==ge$1?n[r]:-1,i=o!==-1?ti$1(n,H+o):void 0,s=0;if(Ae(n,r,e)){let a=y$1(null);try{if(i!==void 0&&ff(i,s),e!==-1){let c=H+e,l=ti$1(n,c),u=Pa$1(n[v],c),d=hf(l,u,n);ui$2(l,li$2(n,u,t,{dehydratedView:d}),s,fr$2(u,d))}}finally{y$1(a)}}else if(i!==void 0){let a=df(i,s);a!==void 0&&(a[j$2]=t)}}var Aa$1=class{lContainer;$implicit;$index;constructor(t,n,r){this.lContainer=t,this.$implicit=n,this.$index=r}get $count(){return this.lContainer.length-F}};function tE(e,t){return t}var Oa$1=class{hasEmptyBlock;trackByFn;liveCollection;constructor(t,n,r){this.hasEmptyBlock=t,this.trackByFn=n,this.liveCollection=r}};function nE(e,t,n,r,o,i,s,a,c,l,u,d,p){at$2(`NgControlFlow`);let f=b(),h=q$1(),m=c!==void 0,T=b(),U=new Oa$1(m,a?s.bind(T[se$2][j$2]):s);T[H+e]=U,Xo$2(f,h,e+1,t,n,r,o,xe$1(h.consts,i),256),m&&Xo$2(f,h,e+2,c,l,u,d,xe$1(h.consts,p),512)}var ka$1=class extends Sa$1{lContainer;hostLView;templateTNode;operationsCounter=void 0;needsIndexUpdate=!1;constructor(t,n,r){super(),this.lContainer=t,this.hostLView=n,this.templateTNode=r}get length(){return this.lContainer.length-F}at(t){return this.getLView(t)[j$2].$implicit}attach(t,n){let r=n[cn$1];this.needsIndexUpdate||=t!==this.length,ui$2(this.lContainer,n,t,fr$2(this.templateTNode,r)),oE(this.lContainer,t)}detach(t){return this.needsIndexUpdate||=t!==this.length-1,iE(this.lContainer,t),sE(this.lContainer,t)}create(t,n){let r=Ia$1(this.lContainer,this.templateTNode.tView.ssrId);return li$2(this.hostLView,this.templateTNode,new Aa$1(this.lContainer,n,t),{dehydratedView:r})}destroy(t){si$1(t[v],t)}updateValue(t,n){this.getLView(t)[j$2].$implicit=n}reset(){this.needsIndexUpdate=!1}updateIndexes(){if(this.needsIndexUpdate)for(let t=0;t<this.length;t++)this.getLView(t)[j$2].$index=t}getLView(t){return aE(this.lContainer,t)}};function rE(e){let t=y$1(null),n=Se$1();try{let r=b(),o=r[v],i=r[n],s=n+1,a=ti$1(r,s);if(i.liveCollection===void 0)i.liveCollection=new ka$1(a,r,Pa$1(o,s));else i.liveCollection.reset();let c=i.liveCollection;if(Kv(c,e,i.trackByFn,t),c.updateIndexes(),i.hasEmptyBlock){let l=kt$2(),u=c.length===0;if(Ae(r,l,u)){let d=n+2,p=ti$1(r,d);if(u){let f=Pa$1(o,d),h=hf(p,f,r);ui$2(p,li$2(r,f,void 0,{dehydratedView:h}),0,fr$2(f,h))}else o.firstUpdatePass&&Hy(p),ff(p,0)}}}finally{y$1(t)}}function ti$1(e,t){return e[t]}function oE(e,t){if(e.length<=F)return;let r=e[F+t],o=r?r[_e]:void 0;if(r&&o&&o.detachedLeaveAnimationFns&&o.detachedLeaveAnimationFns.length>0){let i=r[Te];Lm(i,o),vn.delete(r[Me]),o.detachedLeaveAnimationFns=void 0}}function iE(e,t){if(e.length<=F)return;let r=e[F+t],o=r?r[_e]:void 0;o&&o.leave&&o.leave.size>0&&(o.detachedLeaveAnimationFns=[])}function sE(e,t){return hr$2(e,t)}function aE(e,t){return df(e,t)}function Pa$1(e,t){return Eo$2(e,t)}function Gf(e,t,n){let r=b();if(Ae(r,kt$2(),t)){q$1();uy(rr$2(),r,e,t,r[L],n)}return Gf}function Gu(e,t,n,r,o){tc(t,e,n,o?`class`:`style`,r)}function ni$1(e,t,n,r){let o=b(),i=o[v],s=e+H,a=i.firstCreatePass?Tf(s,o,2,t,gy,Ql(),n,r):i.data[s];if(Be$1(a)){let c=o[Ie$1].tracingService;if(c&&c.componentCreate){let l=i.data[a.directiveStart+a.componentOffset];return c.componentCreate(yf(l),()=>(zu(e,t,o,a,r),ni$1))}}return zu(e,t,o,a,r),ni$1}function zu(e,t,n,r,o){if(Kd(r,n,e,t,Zf),yo$2(r)){let i=n[v];Yd(i,n,r),xd(i,r,n)}o!=null&&ec(n,r)}function dc(){let e=q$1(),n=Xd(K$1());return e.firstCreatePass&&Cf(e,n),js$1(n)&&Vs$1(),Fs$1(),n.classesWithoutHost!=null&&Lg(n)&&Gu(e,n,b(),n.classesWithoutHost,!0),n.stylesWithoutHost!=null&&Fg(n)&&Gu(e,n,b(),n.stylesWithoutHost,!1),dc}function zf(e,t,n,r){return ni$1(e,t,n,r),dc(),zf}function fc(e,t,n,r){let o=b(),i=o[v],s=e+H,a=i.firstCreatePass?ov(s,i,2,t,n,r):i.data[s];return Kd(a,o,e,t,Zf),r!=null&&ec(o,a),fc}function pc(){return js$1(Xd(K$1()))&&Vs$1(),Fs$1(),pc}function Qf(e,t,n,r){return fc(e,t,n,r),pc(),Qf}var Zf=(e,t,n,r,o)=>(No$2(!0),Ad(t[L],r,Gs$1()));function cE(){return b()}function Yf(e,t,n){let r=b();if(Ae(r,kt$2(),t)){q$1();Jd(rr$2(),r,e,t,r[L],n)}return Yf}var sr$2=void 0;function lE(e){let t=Math.floor(Math.abs(e)),n=e.toString().replace(/^[^.]*\.?/,``).length;return t===1&&n===0?1:5}var uE=[`en`,[[`a`,`p`],[`AM`,`PM`]],[[`AM`,`PM`]],[[`S`,`M`,`T`,`W`,`T`,`F`,`S`],[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`],[`Sunday`,`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`],[`Su`,`Mo`,`Tu`,`We`,`Th`,`Fr`,`Sa`]],sr$2,[[`J`,`F`,`M`,`A`,`M`,`J`,`J`,`A`,`S`,`O`,`N`,`D`],[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`]],sr$2,[[`B`,`A`],[`BC`,`AD`],[`Before Christ`,`Anno Domini`]],0,[6,0],[`M/d/yy`,`MMM d, y`,`MMMM d, y`,`EEEE, MMMM d, y`],[`h:mm a`,`h:mm:ss a`,`h:mm:ss a z`,`h:mm:ss a zzzz`],[`{1}, {0}`,sr$2,sr$2,sr$2],[`.`,`,`,`;`,`%`,`+`,`-`,`E`,`×`,`‰`,`∞`,`NaN`,`:`],[`#,##0.###`,`#,##0%`,`¤#,##0.00`,`#E0`],`USD`,`$`,`US Dollar`,{},`ltr`,lE];var oa$1=Object.create(null);function dE(e){let t=pE(e),n=Qu(t);if(n)return n;let r=t.split(`-`)[0];if(n=Qu(r),n)return n;if(r===`en`)return uE;throw new E$1(701,!1)}function Qu(e){if(!(e in oa$1)){let t=Ke$1.ng&&Ke$1.ng.common&&Ke$1.ng.common.locales&&Ke$1.ng.common.locales[e];return t!==void 0&&(oa$1[e]=t),t}return oa$1[e]}var fE={LocaleId:0,DayPeriodsFormat:1,DayPeriodsStandalone:2,DaysFormat:3,DaysStandalone:4,MonthsFormat:5,MonthsStandalone:6,Eras:7,FirstDayOfWeek:8,WeekendRange:9,DateFormat:10,TimeFormat:11,DateTimeFormat:12,NumberSymbols:13,NumberFormats:14,CurrencyCode:15,CurrencySymbol:16,CurrencyName:17,Currencies:18,Directionality:19,PluralCase:20,ExtraData:21};function pE(e){return e.toLowerCase().replace(/_/g,`-`)}var br$2=`en-US`;function Jf(e){typeof e==`string`&&e.toLowerCase().replace(/_/g,`-`)}function Kf(e,t,n){let r=b(),o=q$1(),i=K$1();return gE(o,r,r[L],i,e,t,n),Kf}function Xf(e,t,n){let r=b(),o=q$1(),i=K$1();return(i.type&3||n)&&If(i,o,r,n,r[L],e,t,jo$2(i,r,t)),Xf}function gE(e,t,n,r,o,i,s){let a=!0,c=null;if((r.type&3||s)&&(c??=jo$2(r,t,i),If(r,e,t,s,n,o,i,c)&&(a=!1)),a){let l=r.outputs?.[o],u=r.hostDirectiveOutputs?.[o];if(u&&u.length)for(let d=0;d<u.length;d+=2){let p=u[d],f=u[d+1];c??=jo$2(r,t,i),Fu(r,t,p,f,o,c)}if(l&&l.length)for(let d of l)c??=jo$2(r,t,i),Fu(r,t,d,o,o,c)}}function mE(e=1){return lu$1(e)}function ep(e,t,n){return Sf(e,t,n),ep}function yE(e){let t=b(),n=q$1(),r=To$2();nr$2(r+1);let o=sc(n,r);if(e.dirty&&Bl(t)===((o.metadata.flags&2)===2)){if(o.matches===null)e.reset([]);else{let i=Rf(t,r);e.reset(i,md),e.notifyOnChanges()}return!0}return!1}function vE(){return ic(b(),To$2())}function tp(e,t,n,r){return xv(e,Sf(t,n,r)),tp}function EE(e=1){nr$2(To$2()+e)}function Oo$2(e,t){return e<<17|t<<2}function Bt$2(e){return e>>17&32767}function IE(e){return(e&2)==2}function DE(e,t){return e&131071|t<<17}function La$1(e){return e|2}function Dn(e){return(e&131068)>>2}function ia$1(e,t){return e&-131069|t<<2}function bE(e){return(e&1)===1}function Fa$1(e){return e|1}function wE(e,t,n,r,o,i){let s=i?t.classBindings:t.styleBindings,a=Bt$2(s),c=Dn(s);e[r]=n;let l=!1,u;if(Array.isArray(n)){let d=n;u=d[1],(u===null||on$1(d,u)>0)&&(l=!0)}else u=n;if(o)if(c!==0){let p=Bt$2(e[a+1]);e[r+1]=Oo$2(p,a),p!==0&&(e[p+1]=ia$1(e[p+1],r)),e[a+1]=DE(e[a+1],r)}else e[r+1]=Oo$2(a,0),a!==0&&(e[a+1]=ia$1(e[a+1],r)),a=r;else e[r+1]=Oo$2(c,0),a===0?a=r:e[c+1]=ia$1(e[c+1],r),c=r;l&&(e[r+1]=La$1(e[r+1])),Zu(e,u,r,!0),Zu(e,u,r,!1),TE(t,u,e,r,i),s=Oo$2(a,c),i?t.classBindings=s:t.styleBindings=s}function TE(e,t,n,r,o){let i=o?e.residualClasses:e.residualStyles;i!=null&&typeof t==`string`&&on$1(i,t)>=0&&(n[r+1]=Fa$1(n[r+1]))}function Zu(e,t,n,r){let o=e[n+1],i=t===null,s=r?Bt$2(o):Dn(o),a=!1;for(;s!==0&&(a===!1||i);){let c=e[s],l=e[s+1];CE(c,t)&&(a=!0,e[s+1]=r?Fa$1(l):La$1(l)),s=r?Bt$2(l):Dn(l)}a&&(e[n+1]=r?La$1(o):Fa$1(o))}function CE(e,t){return e===null||t==null||(Array.isArray(e)?e[1]:e)===t?!0:Array.isArray(e)&&typeof t==`string`?on$1(e,t)>=0:!1}function np(e,t,n){return op(e,t,n,!1),np}function rp(e,t){return op(e,t,null,!0),rp}function op(e,t,n,r){let o=b(),i=q$1(),s=Us$1(2);if(i.firstUpdatePass&&_E(i,e,s,r),t!==ge$1&&Ae(o,s,t)){let a=i.data[Se$1()];AE(i,a,o,o[L],e,o[s+1]=OE(t,n),r,s)}}function ME(e,t){return t>=e.expandoStartIndex}function _E(e,t,n,r){let o=e.data;if(o[n+1]===null){let i=o[Se$1()],s=ME(e,n);kE(i,r)&&t===null&&!s&&(t=!1),t=NE(o,i,t,r),wE(o,i,t,n,s,r)}}function NE(e,t,n,r){let o=iu$1(e),i=r?t.residualClasses:t.residualStyles;if(o===null)(r?t.classBindings:t.styleBindings)===0&&(n=sa$1(null,e,t,n,r),n=vr$2(n,t.attrs,r),i=null);else{let s=t.directiveStylingLast;if(s===-1||e[s]!==o)if(n=sa$1(o,e,t,n,r),i===null){let c=xE(e,t,r);c!==void 0&&Array.isArray(c)&&(c=sa$1(null,e,t,c[1],r),c=vr$2(c,t.attrs,r),SE(e,t,r,c))}else i=RE(e,t,r)}return i!==void 0&&(r?t.residualClasses=i:t.residualStyles=i),n}function xE(e,t,n){let r=n?t.classBindings:t.styleBindings;if(Dn(r)!==0)return e[Bt$2(r)]}function SE(e,t,n,r){let o=n?t.classBindings:t.styleBindings;e[Bt$2(o)]=r}function RE(e,t,n){let r,o=t.directiveEnd;for(let i=1+t.directiveStylingLast;i<o;i++){let s=e[i].hostAttrs;r=vr$2(r,s,n)}return vr$2(r,t.attrs,n)}function sa$1(e,t,n,r,o){let i=null,s=n.directiveEnd,a=n.directiveStylingLast;for(a===-1?a=n.directiveStart:a++;a<s&&(i=t[a],r=vr$2(r,i.hostAttrs,o),i!==e);)a++;return e!==null&&(n.directiveStylingLast=a),r}function vr$2(e,t,n){let r=n?1:2,o=-1;if(t!==null)for(let i=0;i<t.length;i++){let s=t[i];typeof s==`number`?o=s:o===r&&(Array.isArray(e)||(e=e===void 0?[]:[``,e]),Al(e,s,n?!0:t[++i]))}return e===void 0?null:e}function AE(e,t,n,r,o,i,s,a){if(!(t.type&3))return;let c=e.data,l=c[a+1];if(!ri$1(bE(l)?Yu(c,t,n,o,Dn(l),s):void 0)){ri$1(i)||IE(l)&&(i=Yu(c,null,n,o,a,s));ty(r,s,Ss$1(Se$1(),n),o,i)}}function Yu(e,t,n,r,o,i){let s=t===null,a;for(;o>0;){let c=e[o],l=Array.isArray(c),u=l?c[1]:c,d=u===null,p=n[o+1];p===ge$1&&(p=d?oe$2:void 0);let f=d?go$2(p,r):u===r?p:void 0;if(l&&!ri$1(f)&&(f=go$2(c,r)),ri$1(f)&&(a=f,s))return a;let h=e[o+1];o=s?Bt$2(h):Dn(h)}if(t!==null){let c=i?t.residualClasses:t.residualStyles;c!=null&&(a=go$2(c,r))}return a}function ri$1(e){return e!==void 0}function OE(e,t){return e==null||e===``||(typeof t==`string`?e=dr$2(e)+t:typeof e==`object`&&(e=Wn$1(dr$2(e)))),e}function kE(e,t){return(e.flags&(t?8:16))!==0}function PE(e,t=``){let n=b(),r=q$1(),o=e+H,i=r.firstCreatePass?di$1(r,o,1,t,null):r.data[o],s=LE(r,n,i,t);n[o]=s,_o$2()&&Za$1(r,n,s,i),fn(i,!1)}var LE=(e,t,n,r)=>(No$2(!0),cm(t[L],r));function ip(e,t,n,r=``){return Ae(e,kt$2(),n)?t+rn$1(n)+r:ge$1}function FE(e,t,n,r,o,i=``){let a=Ef(e,eu(),n,o);return Us$1(2),a?t+rn$1(n)+r+rn$1(o)+i:ge$1}function sp(e){return hc(``,e),sp}function hc(e,t,n){let r=b(),o=ip(r,e,t,n);return o!==ge$1&&cp(r,Se$1(),o),hc}function ap(e,t,n,r,o){let i=b(),s=FE(i,e,t,n,r,o);return s!==ge$1&&cp(i,Se$1(),s),ap}function cp(e,t,n){let r=Ss$1(t,e);lm(e[L],r,n)}function jE(e,t,n=``){return ip(b(),e,t,n)}function Ju(e,t,n){let r=q$1();r.firstCreatePass&&lp(t,r.data,r.blueprint,Ne$2(e),n)}function lp(e,t,n,r,o){if(e=z$1(e),Array.isArray(e))for(let i=0;i<e.length;i++)lp(e[i],t,n,r,o);else{let i=q$1(),s=b(),a=K$1(),c=Ct$1(e)?e:z$1(e.provide),l=Cs$1(e),u=a.providerIndexes&1048575,d=a.directiveStart,p=a.providerIndexes>>20;if(Ct$1(e)||!e.multi){let f=new Vt$1(l,o,Dr$2,null),h=ca$1(c,t,o?u:u+p,d);h===-1?(da$1(Uo$2(a,s),i,c),aa$1(i,e,t.length),t.push(c),a.directiveStart++,a.directiveEnd++,o&&(a.providerIndexes+=1048576),n.push(f),s.push(f)):(n[h]=f,s[h]=f)}else{let f=ca$1(c,t,u+p,d),h=ca$1(c,t,u,u+p),m=f>=0&&n[f],T=h>=0&&n[h];if(o&&!T||!o&&!m){da$1(Uo$2(a,s),i,c);let D=BE(o?HE:VE,n.length,o,r,l,e);!o&&T&&(n[h].providerFactory=D),aa$1(i,e,t.length,0),t.push(c),a.directiveStart++,a.directiveEnd++,o&&(a.providerIndexes+=1048576),n.push(D),s.push(D)}else{let D=up(n[o?h:f],l,!o&&r);aa$1(i,e,f>-1?f:h,D)}!o&&r&&T&&n[h].componentProviders++}}}function aa$1(e,t,n,r){let o=Ct$1(t),i=Ll(t);if(o||i){let c=(i?z$1(t.useClass):t).prototype.ngOnDestroy;if(c){let l=e.destroyHooks||(e.destroyHooks=[]);if(!o&&t.multi){let u=l.indexOf(n);u===-1?l.push(n,[r,c]):l[u+1].push(r,c)}else l.push(n,c)}}}function up(e,t,n){return n&&e.componentProviders++,e.multi.push(t)-1}function ca$1(e,t,n,r){for(let o=n;o<r;o++)if(t[o]===e)return o;return-1}function VE(e,t,n,r,o){return ja$1(this.multi,[])}function HE(e,t,n,r,o){let i=this.multi,s;if(this.providerFactory){let a=this.providerFactory.componentProviders,c=ur$2(r,r[v],this.providerFactory.index,o);s=c.slice(0,a),ja$1(i,s);for(let l=a;l<c.length;l++)s.push(c[l])}else s=[],ja$1(i,s);return s}function ja$1(e,t){for(let n=0;n<e.length;n++){let r=e[n];t.push(r())}return t}function BE(e,t,n,r,o,i){let s=new Vt$1(e,n,Dr$2,null);return s.multi=[],s.index=t,s.componentProviders=0,up(s,o,r&&!n),s}function $E(e,t){return n=>{n.providersResolver=(r,o)=>Ju(r,o?o(e):e,!1),t&&(n.viewProvidersResolver=(r,o)=>Ju(r,o?o(t):t,!0))}}function UE(e,t,n){return fp(b(),tr$2(),e,t,n)}function qE(e,t,n,r){return pp(b(),tr$2(),e,t,n,r)}function dp(e,t){let n=e[t];return n===ge$1?void 0:n}function fp(e,t,n,r,o,i){let s=t+n;return Ae(e,s,o)?vf(e,s+1,i?r.call(i,o):r(o)):dp(e,s+1)}function pp(e,t,n,r,o,i,s){let a=t+n;return Ef(e,a,o,i)?vf(e,a+2,s?r.call(s,o,i):r(o,i)):dp(e,a+2)}function WE(e,t){let n=q$1(),r,o=e+H;n.firstCreatePass?(r=GE(t,n.pipeRegistry),n.data[o]=r,r.onDestroy&&(n.destroyHooks??=[]).push(o,r.onDestroy)):r=n.data[o];let i=r.factory||(r.factory=Ye$1(r.type,!0)),a=te$2(Dr$2);try{let c=$o$2(!1),l=i();return $o$2(c),As$1(n,b(),o,l),l}finally{te$2(a)}}function GE(e,t){if(t)for(let n=t.length-1;n>=0;n--){let r=t[n];if(e===r.name)return r}}function zE(e,t,n){let r=e+H,o=b(),i=Rs(o,r);return hp(o,r)?fp(o,tr$2(),t,i.transform,n,i):i.transform(n)}function QE(e,t,n,r){let o=e+H,i=b(),s=Rs(i,o);return hp(i,o)?pp(i,tr$2(),t,s.transform,n,r,s):s.transform(n,r)}function hp(e,t){return e[v].data[t].pure}var gp=(()=>{class e{applicationErrorHandler=g$1(Lt$2);appRef=g$1(pi$2);taskService=g$1(Pt$2);ngZone=g$1(ue$1);zonelessEnabled=g$1(ir$2);tracing=g$1($t$1,{optional:!0});zoneIsDefined=typeof Zone<`u`&&!!Zone.root.run;schedulerTickApplyArgs=[{data:{__scheduler_tick__:!0}}];subscriptions=new W$2;angularZoneId=this.zoneIsDefined?this.ngZone._inner?.get(Un):null;scheduleInRootZone=!this.zonelessEnabled&&this.zoneIsDefined&&(g$1(Js$1,{optional:!0})??!1);cancelScheduledCallback=null;useMicrotaskScheduler=!1;runningTick=!1;pendingRenderTaskId=null;constructor(){this.subscriptions.add(this.appRef.afterTick.subscribe(()=>{let n=this.taskService.add();if(!this.runningTick&&(this.cleanup(),!this.zonelessEnabled||this.appRef.includeAllTestViews)){this.taskService.remove(n);return}this.switchToMicrotaskScheduler(),this.taskService.remove(n)})),this.subscriptions.add(this.ngZone.onUnstable.subscribe(()=>{this.runningTick||this.cleanup()}))}switchToMicrotaskScheduler(){this.ngZone.runOutsideAngular(()=>{let n=this.taskService.add();this.useMicrotaskScheduler=!0,queueMicrotask(()=>{this.useMicrotaskScheduler=!1,this.taskService.remove(n)})})}notify(n){if(!this.zonelessEnabled&&n===5)return;switch(n){case 0:case 2:this.appRef.dirtyFlags|=2;break;case 3:case 4:case 5:case 1:this.appRef.dirtyFlags|=4;break;case 6:this.appRef.dirtyFlags|=2;break;case 12:this.appRef.dirtyFlags|=16;break;case 13:this.appRef.dirtyFlags|=2;break;case 11:break;default:this.appRef.dirtyFlags|=8}if(this.appRef.tracingSnapshot=this.tracing?.snapshot(this.appRef.tracingSnapshot)??null,!this.shouldScheduleTick())return;let r=this.useMicrotaskScheduler?pu:Qs$1;this.pendingRenderTaskId=this.taskService.add(),this.scheduleInRootZone?this.cancelScheduledCallback=Zone.root.run(()=>r(()=>this.tick())):this.cancelScheduledCallback=this.ngZone.runOutsideAngular(()=>r(()=>this.tick()))}shouldScheduleTick(){return!(this.appRef.destroyed||this.pendingRenderTaskId!==null||this.runningTick||this.appRef._runningTick||!this.zonelessEnabled&&this.zoneIsDefined&&Zone.current.get(Un+this.angularZoneId))}tick(){if(this.runningTick||this.appRef.destroyed)return;if(this.appRef.dirtyFlags===0){this.cleanup();return}!this.zonelessEnabled&&this.appRef.dirtyFlags&7&&(this.appRef.dirtyFlags|=1);let n=this.taskService.add();try{this.ngZone.run(()=>{this.runningTick=!0,this.appRef._tick()},void 0,this.schedulerTickApplyArgs)}catch(r){this.applicationErrorHandler(r)}finally{this.taskService.remove(n),this.cleanup()}}ngOnDestroy(){this.subscriptions.unsubscribe(),this.cleanup()}cleanup(){if(this.runningTick=!1,this.cancelScheduledCallback?.(),this.cancelScheduledCallback=null,this.pendingRenderTaskId!==null){let n=this.pendingRenderTaskId;this.pendingRenderTaskId=null,this.taskService.remove(n)}}static ɵfac=function(r){return new(r||e)};static ɵprov=st$2({token:e,factory:e.ɵfac})}return e})();function ZE(){return at$2(`NgZoneless`),sn$1([...gc(),[]])}function gc(){return[{provide:Ve$1,useExisting:gp},{provide:ue$1,useClass:qn$1},{provide:ir$2,useValue:!0}]}var YE=(()=>{class e{compileModuleSync(n){return new Ko$2(n)}compileModuleAsync(n){return Promise.resolve(this.compileModuleSync(n))}clearCache(){}clearCacheFor(n){}getModuleId(n){}static ɵfac=function(r){return new(r||e)};static ɵprov=st$2({token:e,factory:e.ɵfac})}return e})();function JE(){return typeof $localize<`u`&&$localize.locale||br$2}var mc=new _(``,{factory:()=>g$1(mc,{optional:!0,skipSelf:!0})||JE()});var hi$1=class{destroyed=!1;listeners=null;errorHandler=g$1(je$2,{optional:!0});isEmitting=!1;hasNullListeners=!1;destroyRef=g$1(J$1);constructor(){this.destroyRef.onDestroy(()=>{this.destroyed=!0,this.listeners=null})}subscribe(t){if(this.destroyed)throw new E$1(953,!1);return(this.listeners??=[]).push(t),{unsubscribe:()=>{let n=this.listeners?this.listeners.indexOf(t):-1;n>-1&&(this.isEmitting?(this.hasNullListeners=!0,this.listeners[n]=null):this.listeners.splice(n,1))}}}emit(t){if(this.destroyed){console.warn(nn$1(953,!1));return}if(this.listeners===null)return;this.isEmitting=!0;let n=y$1(null);try{for(let r of this.listeners)try{r!==null&&r(t)}catch(o){this.errorHandler?.handleError(o)}}finally{this.hasNullListeners&&(this.hasNullListeners=!1,this.listeners&&KE(this.listeners)),y$1(n),this.isEmitting=!1}}};function KE(e){let t=e.length-1;for(;t>-1;)e[t]===null&&e.splice(t,1),t--}function yc(e,t){return Fn(e,t?.equal)}function ct$2(e){return yl(e)}(class e extends Error{_brand;constructor(t){super(t)}static IDLE=new e(`IDLE`);static LOADING=new e(`LOADING`)});var XE=e=>e;function eI(e,t){if(typeof e==`function`)return yp(Yi$1(e,XE,t?.equal),t?.debugName,t?.set);else return yp(Yi$1(e.source,e.computation,e.equal),e.debugName,e.set)}function yp(e,t,n){let r=e[B$2],o=e;if(n!==void 0){let i=s=>Ji$1(r,s);o.set=s=>n(s,i),o.update=s=>n(s(ct$2(e)),i)}else o.set=i=>Ji$1(r,i),o.update=i=>ml(r,i);return o.asReadonly=xo$2.bind(e),o}var Dp=Symbol(`InputSignalNode#UNSET`);var tI=V$1(k$2({},eo$2),{transformFn:void 0,applyValueToInputSignal(e,t){bt$1(e,t)}});function bp(e,t){let n=Object.create(tI);n.value=e,n.transformFn=t?.transform;function r(){if(vt$2(n),n.value===Dp)throw new E$1(-950,null);return n.value}return r[B$2]=n,r}var vp=class{attributeName;constructor(t){this.attributeName=t}__NG_ELEMENT_ID__=()=>gd(this.attributeName);toString(){return`HostAttributeToken ${this.attributeName}`}};function iP(e){return nI(e)?e.default:e}function nI(e){return e&&typeof e==`object`&&`default`in e}function sP(e){return new hi$1}function Ep(e,t){return bp(e,t)}function rI(e){return bp(Dp,e)}var aP=(Ep.required=rI,Ep);function Ip(e,t){return Of(t)}function oI(e,t){return kf(t)}var cP=(Ip.required=oI,Ip);var uP=(()=>{class e{static __NG_ELEMENT_ID__=sI}return e})();function sI(e){return aI(K$1(),b(),(e&16)===16)}function aI(e,t,n){if(Be$1(e)&&!n){let r=he$1(e.index,t);return new it$2(r,r)}else if(e.type&175){let r=t[se$2];return new it$2(r,t)}return null}var vc=new _(``);var cI=new _(``);function wr$2(e){return!e.moduleRef}function lI(e){let t=wr$2(e)?e.r3Injector:e.moduleRef.injector,n=t.get(ue$1);return n.run(()=>{wr$2(e)?e.r3Injector.resolveInjectorInitializers():e.moduleRef.resolveInjectorInitializers();let r=t.get(Lt$2),o;if(n.runOutsideAngular(()=>{o=n.onError.subscribe({next:r})}),wr$2(e)){let i=()=>t.destroy(),s=e.platformInjector.get(vc);s.add(i),t.onDestroy(()=>{o.unsubscribe(),s.delete(i)})}else{let i=()=>e.moduleRef.destroy(),s=e.platformInjector.get(vc);s.add(i),e.moduleRef.onDestroy(()=>{lr$2(e.allPlatformModules,e.moduleRef),o.unsubscribe(),s.delete(i)})}return dI(r,n,()=>{let i=t.get(Pt$2),s=i.add(),a=t.get(lc);return a.runInitializers(),a.donePromise.then(()=>{if(Jf(t.get(mc,br$2)||br$2),!t.get(cI,!0))return wr$2(e)?t.get(pi$2):(e.allPlatformModules.push(e.moduleRef),e.moduleRef);if(wr$2(e)){let u=t.get(pi$2);return e.rootComponent!==void 0&&u.bootstrap(e.rootComponent),u}else return uI?.(e.moduleRef,e.allPlatformModules),e.moduleRef}).finally(()=>{i.remove(s)})})})}var uI;function dI(e,t,n){try{let r=n();return ac(r)?r.catch(o=>{throw t.runOutsideAngular(()=>e(o)),o}):r}catch(r){throw t.runOutsideAngular(()=>e(r)),r}}var gi$2=null;function fI(e=[],t){return le$1.create({name:t,providers:[{provide:Ts$1,useValue:`platform`},{provide:vc,useValue:new Set([()=>gi$2=null])},...e]})}function pI(e=[]){if(gi$2)return gi$2;let t=fI(e);return gi$2=t,qf(),hI(t),t}function hI(e){let t=e.get(yu,null);an$1(e,()=>{t?.forEach(n=>n())})}function dP(e){let{rootComponent:t,appProviders:n,platformProviders:r,platformRef:o}=e;A$2(x.BootstrapApplicationStart);try{let i=o?.injector??pI(r);return lI({r3Injector:new yr$2({providers:[gc(),gu,...n||[]],parent:i,debugName:``,runEnvironmentInitializers:!1}).injector,platformInjector:i,rootComponent:t})}catch(i){return Promise.reject(i)}finally{A$2(x.BootstrapApplicationEnd)}}function fP(e){return typeof e==`boolean`?e:e!=null&&e!==`false`}function pP(e){let t=Je$2(e);if(!t)return null;let n=new En(t);return{get selector(){return n.selector},get type(){return n.componentType},get inputs(){return n.inputs},get outputs(){return n.outputs},get ngContentSelectors(){return n.ngContentSelectors},get isStandalone(){return t.standalone},get isSignal(){return t.signals}}}function wp(e,t){t=encodeURIComponent(t);for(let n of e.split(`;`)){let r=n.indexOf(`=`),[o,i]=r==-1?[n,``]:[n.slice(0,r),n.slice(r+1)];if(o.trim()!==t)continue;let s=i;try{s=decodeURIComponent(i)}catch{}return s.length>1&&s[0]===`"`&&s[s.length-1]===`"`&&(s=s.slice(1,-1)),s}return null}var Cp=null;function Ec(){return Cp}function IP(e){Cp??=e}var Tp=class{};var Ic=(()=>{class e{historyGo(n){throw new Error(``)}static ɵfac=function(r){return new(r||e)};static ɵprov=O$2({token:e,factory:()=>g$1(gI),providedIn:`platform`})}return e})();var gI=(()=>{class e extends Ic{_location;_history;_doc=g$1(rt$2);constructor(){super(),this._location=window.location,this._history=window.history}getBaseHrefFromDOM(){return Ec().getBaseHref(this._doc)}onPopState(n){let r=Ec().getGlobalEventTarget(this._doc,`window`);return r.addEventListener(`popstate`,n,!1),()=>r.removeEventListener(`popstate`,n)}onHashChange(n){let r=Ec().getGlobalEventTarget(this._doc,`window`);return r.addEventListener(`hashchange`,n,!1),()=>r.removeEventListener(`hashchange`,n)}get href(){return this._location.href}get protocol(){return this._location.protocol}get hostname(){return this._location.hostname}get port(){return this._location.port}get pathname(){return this._location.pathname}get search(){return this._location.search}get hash(){return this._location.hash}set pathname(n){this._location.pathname=n}pushState(n,r,o){this._history.pushState(n,r,o)}replaceState(n,r,o){this._history.replaceState(n,r,o)}forward(){this._history.forward()}back(){this._history.back()}historyGo(n=0){this._history.go(n)}getState(){return this._history.state}static ɵfac=function(r){return new(r||e)};static ɵprov=O$2({token:e,factory:()=>new e,providedIn:`platform`})}return e})();var ce$2=class e{headers;normalizedNames=new Map;lazyInit;lazyUpdate=null;constructor(t){t?typeof t==`string`?this.lazyInit=()=>{this.headers=new Map,t.split(`
`).forEach(n=>{let r=n.indexOf(`:`);if(r>0){let o=n.slice(0,r),i=n.slice(r+1).trim();this.addHeaderEntry(o,i)}})}:typeof Headers<`u`&&t instanceof Headers?(this.headers=new Map,t.forEach((n,r)=>{this.addHeaderEntry(r,n)})):this.lazyInit=()=>{this.headers=new Map,Object.entries(t).forEach(([n,r])=>{this.setHeaderEntries(n,r)})}:this.headers=new Map}has(t){return this.init(),this.headers.has(t.toLowerCase())}get(t){this.init();let n=this.headers.get(t.toLowerCase());return n&&n.length>0?n[0]:null}keys(){return this.init(),Array.from(this.normalizedNames.values())}getAll(t){return this.init(),this.headers.get(t.toLowerCase())||null}append(t,n){return this.clone({name:t,value:n,op:`a`})}set(t,n){return this.clone({name:t,value:n,op:`s`})}delete(t,n){return this.clone({name:t,value:n,op:`d`})}maybeSetNormalizedName(t,n){this.normalizedNames.has(n)||this.normalizedNames.set(n,t)}init(){this.lazyInit&&(this.lazyInit instanceof e?this.copyFrom(this.lazyInit):this.lazyInit(),this.lazyInit=null,this.lazyUpdate&&(this.lazyUpdate.forEach(t=>this.applyUpdate(t)),this.lazyUpdate=null))}copyFrom(t){t.init();for(let[n,r]of t.headers.entries())this.headers.set(n,r),this.normalizedNames.set(n,t.normalizedNames.get(n))}clone(t){let n=new e;return n.lazyInit=this.lazyInit&&this.lazyInit instanceof e?this.lazyInit:this,n.lazyUpdate=(this.lazyUpdate||[]).concat([t]),n}applyUpdate(t){let n=t.name.toLowerCase();switch(t.op){case`a`:case`s`:let r=t.value;if(typeof r==`string`&&(r=[r]),r.length===0)return;this.maybeSetNormalizedName(t.name,n);let o=t.op===`a`?(this.headers.get(n)||[]).slice():[];o.push(...r),this.headers.set(n,o);break;case`d`:let i=t.value;if(i===void 0)this.headers.delete(n),this.normalizedNames.delete(n);else{let s=Array.isArray(i)?i:[i],a=this.headers.get(n);if(!a)return;a=a.filter(c=>s.indexOf(c)===-1),a.length===0?(this.headers.delete(n),this.normalizedNames.delete(n)):this.headers.set(n,a)}break}}addHeaderEntry(t,n){let r=t.toLowerCase();this.maybeSetNormalizedName(t,r),this.headers.has(r)?this.headers.get(r).push(n):this.headers.set(r,[n])}setHeaderEntries(t,n){let r=(Array.isArray(n)?n:[n]).map(i=>i.toString()),o=t.toLowerCase();this.headers.set(o,r),this.maybeSetNormalizedName(t,o)}forEach(t){this.init(),Array.from(this.normalizedNames.keys()).forEach(n=>t(this.normalizedNames.get(n),this.headers.get(n)))}};var vi$2=class{map=new Map;set(t,n){return this.map.set(t,n),this}get(t){return this.map.has(t)||this.map.set(t,t.defaultValue()),this.map.get(t)}delete(t){return this.map.delete(t),this}has(t){return this.map.has(t)}keys(){return this.map.keys()}};var Ei$1=class{encodeKey(t){return Mp(t)}encodeValue(t){return Mp(t)}decodeKey(t){return decodeURIComponent(t)}decodeValue(t){return decodeURIComponent(t)}};function mI(e,t){let n=new Map;return e.length>0&&e.replace(/^\?/,``).split(`&`).forEach(o=>{let i=o.indexOf(`=`),[s,a]=i==-1?[t.decodeKey(o),``]:[t.decodeKey(o.slice(0,i)),t.decodeValue(o.slice(i+1))],c=n.get(s)||[];c.push(a),n.set(s,c)}),n}var yI=/%(\d[a-f0-9])/gi;var vI={40:`@`,"3A":`:`,24:`$`,"2C":`,`,"3B":`;`,"3D":`=`,"3F":`?`,"2F":`/`};function Mp(e){return encodeURIComponent(e).replace(yI,(t,n)=>vI[n]??t)}function yi$2(e){return`${e}`}var me$2=class e{map;encoder;updates=null;cloneFrom=null;constructor(t={}){if(this.encoder=t.encoder||new Ei$1,t.fromString){if(t.fromObject)throw new E$1(2805,!1);this.map=mI(t.fromString,this.encoder)}else t.fromObject?(this.map=new Map,Object.keys(t.fromObject).forEach(n=>{let r=t.fromObject[n],o=Array.isArray(r)?r.map(yi$2):[yi$2(r)];this.map.set(n,o)})):this.map=null}has(t){return this.init(),this.map.has(t)}get(t){this.init();let n=this.map.get(t);return n?n[0]:null}getAll(t){return this.init(),this.map.get(t)||null}keys(){return this.init(),Array.from(this.map.keys())}append(t,n){return this.clone({param:t,value:n,op:`a`})}appendAll(t){let n=[];return Object.keys(t).forEach(r=>{let o=t[r];Array.isArray(o)?o.forEach(i=>{n.push({param:r,value:i,op:`a`})}):n.push({param:r,value:o,op:`a`})}),this.clone(n)}set(t,n){return this.clone({param:t,value:n,op:`s`})}delete(t,n){return this.clone({param:t,value:n,op:`d`})}toString(){return this.init(),this.keys().map(t=>{let n=this.encoder.encodeKey(t);return this.map.get(t).map(r=>n+`=`+this.encoder.encodeValue(r)).join(`&`)}).filter(t=>t!==``).join(`&`)}clone(t){let n=new e({encoder:this.encoder});return n.cloneFrom=this.cloneFrom||this,n.updates=(this.updates||[]).concat(t),n}init(){if(this.map===null&&(this.map=new Map),this.cloneFrom!==null){this.cloneFrom.init();for(let[t,n]of this.cloneFrom.map.entries())this.map.set(t,n);this.updates.forEach(t=>{switch(t.op){case`a`:case`s`:let n=t.op===`a`?(this.map.get(t.param)||[]).slice():[];n.push(yi$2(t.value)),this.map.set(t.param,n);break;case`d`:if(t.value!==void 0){let r=(this.map.get(t.param)||[]).slice(),o=r.indexOf(yi$2(t.value));o!==-1&&r.splice(o,1),r.length>0?this.map.set(t.param,r):this.map.delete(t.param)}else{this.map.delete(t.param);break}}}),this.cloneFrom=this.updates=null}}};function EI(e){switch(e){case`DELETE`:case`GET`:case`HEAD`:case`OPTIONS`:case`JSONP`:return!1;default:return!0}}function _p(e){return typeof ArrayBuffer<`u`&&e instanceof ArrayBuffer}function Np(e){return typeof Blob<`u`&&e instanceof Blob}function xp(e){return typeof FormData<`u`&&e instanceof FormData}function II(e){return typeof URLSearchParams<`u`&&e instanceof URLSearchParams}var Dc=`Content-Type`;var Sp=`Accept`;var Op=`text/plain`;var kp=`application/json`;var DI=`${kp}, ${Op}, */*`;var wn=class e{url;body=null;headers;context;reportProgress=!1;reportUploadProgress=!1;reportDownloadProgress=!1;withCredentials=!1;credentials;keepalive=!1;cache;priority;mode;redirect;referrer;integrity;referrerPolicy;responseType=`json`;method;params;urlWithParams;transferCache;timeout;constructor(t,n,r,o){this.url=n,this.method=t.toUpperCase();let i;if(EI(this.method)||o?(this.body=r!==void 0?r:null,i=o):i=r,i){if(this.reportProgress=!!i.reportProgress,this.reportUploadProgress=!!i.reportUploadProgress,this.reportDownloadProgress=!!i.reportDownloadProgress,this.withCredentials=!!i.withCredentials,this.keepalive=!!i.keepalive,i.responseType&&(this.responseType=i.responseType),i.headers&&(this.headers=i.headers),i.context&&(this.context=i.context),i.params&&(this.params=i.params),i.priority&&(this.priority=i.priority),i.cache&&(this.cache=i.cache),i.credentials&&(this.credentials=i.credentials),typeof i.timeout==`number`){if(i.timeout<1||!Number.isInteger(i.timeout))throw new E$1(2822,``);this.timeout=i.timeout}i.mode&&(this.mode=i.mode),i.redirect&&(this.redirect=i.redirect),i.integrity&&(this.integrity=i.integrity),i.referrer!==void 0&&(this.referrer=i.referrer),i.referrerPolicy&&(this.referrerPolicy=i.referrerPolicy),this.transferCache=i.transferCache}if(this.headers??=new ce$2,this.context??=new vi$2,!this.params)this.params=new me$2,this.urlWithParams=n;else{let s=this.params.toString();if(s.length===0)this.urlWithParams=n;else{let a=n,c=``,l=n.indexOf(`#`);l!==-1&&(c=n.substring(l),a=n.substring(0,l));let u=a.indexOf(`?`),d=u===-1?`?`:u<a.length-1?`&`:``;this.urlWithParams=a+d+s+c}}}serializeBody(){return this.body===null?null:typeof this.body==`string`||_p(this.body)||Np(this.body)||xp(this.body)||II(this.body)?this.body:this.body instanceof me$2?this.body.toString():typeof this.body==`object`||typeof this.body==`boolean`||Array.isArray(this.body)?JSON.stringify(this.body):this.body.toString()}detectContentTypeHeader(){return this.body===null||xp(this.body)?null:Np(this.body)?this.body.type||null:_p(this.body)?null:typeof this.body==`string`?Op:this.body instanceof me$2?`application/x-www-form-urlencoded;charset=UTF-8`:typeof this.body==`object`||typeof this.body==`number`||typeof this.body==`boolean`?kp:null}clone(t={}){let n=t.method||this.method,r=t.url||this.url,o=t.responseType||this.responseType,i=t.keepalive??this.keepalive,s=t.priority||this.priority,a=t.cache||this.cache,c=t.mode||this.mode,l=t.redirect||this.redirect,u=t.credentials||this.credentials,d=t.referrer??this.referrer,p=t.integrity||this.integrity,f=t.referrerPolicy||this.referrerPolicy,h=t.transferCache??this.transferCache,m=t.timeout??this.timeout,T=t.body!==void 0?t.body:this.body,D=t.withCredentials??this.withCredentials,U=t.reportProgress??this.reportProgress,$e=t.reportUploadProgress??this.reportUploadProgress,Cn=t.reportDownloadProgress??this.reportDownloadProgress,Ue=t.headers||this.headers,Mn=t.params||this.params,_n=t.context??this.context;return t.setHeaders!==void 0&&(Ue=Object.keys(t.setHeaders).reduce((Wt,qe)=>Wt.set(qe,t.setHeaders[qe]),Ue)),t.setParams&&(Mn=Object.keys(t.setParams).reduce((Wt,qe)=>Wt.set(qe,t.setParams[qe]),Mn)),new e(n,r,T,{params:Mn,headers:Ue,context:_n,reportProgress:U,reportUploadProgress:$e,reportDownloadProgress:Cn,responseType:o,withCredentials:D,transferCache:h,keepalive:i,cache:a,priority:s,timeout:m,mode:c,redirect:l,credentials:u,referrer:d,integrity:p,referrerPolicy:f})}};var qt$2=(function(e){return e[e.Sent=0]=`Sent`,e[e.UploadProgress=1]=`UploadProgress`,e[e.ResponseHeader=2]=`ResponseHeader`,e[e.DownloadProgress=3]=`DownloadProgress`,e[e.Response=4]=`Response`,e[e.User=5]=`User`,e})(qt$2||{});var Tn=class{headers;status;statusText;url;ok;type;redirected;responseType;constructor(t,n=200,r=`OK`){this.headers=t.headers||new ce$2,this.status=t.status!==void 0?t.status:n,this.statusText=t.statusText||r,this.url=t.url||null,this.redirected=t.redirected,this.responseType=t.responseType,this.ok=this.status>=200&&this.status<300}};var Ii$1=class e extends Tn{constructor(t={}){super(t)}type=qt$2.ResponseHeader;clone(t={}){return new e({headers:t.headers||this.headers,status:t.status!==void 0?t.status:this.status,statusText:t.statusText||this.statusText,url:t.url||this.url||void 0})}};var Tr$2=class e extends Tn{body;constructor(t={}){super(t),this.body=t.body!==void 0?t.body:null}type=qt$2.Response;clone(t={}){return new e({body:t.body!==void 0?t.body:this.body,headers:t.headers||this.headers,status:t.status!==void 0?t.status:this.status,statusText:t.statusText||this.statusText,url:t.url||this.url||void 0,redirected:t.redirected??this.redirected,responseType:t.responseType??this.responseType})}};var Ut$1=class extends Tn{name=`HttpErrorResponse`;message;error;ok=!1;constructor(t){super(t,0,`Unknown Error`),this.status>=200&&this.status<300?this.message=`Http failure during parsing for ${t.url||`(unknown url)`}`:this.message=`Http failure response for ${t.url||`(unknown url)`}: ${t.status} ${t.statusText}`,this.error=t.error||null}};var bI=200;var wI=/^\)\]\}',?\n/;var Pp=new _(``,{factory:()=>null});var Di$1=(()=>{class e{fetchImpl=g$1(wc,{optional:!0})?.fetch??((...n)=>globalThis.fetch(...n));ngZone=g$1(ue$1);destroyRef=g$1(J$1);maxResponseSize=g$1(Pp);handle(n){return new M(r=>{let o=new AbortController,i=!1,s={next:c=>{c.type===qt$2.Response&&(i=!0),r.next(c)},error:c=>{i=!0,r.error(c)},complete:()=>{i=!0,r.complete()}};this.doRequest(n,o.signal,s).then(Tc,c=>s.error(new Ut$1({error:c})));let a;return n.timeout&&(a=this.ngZone.runOutsideAngular(()=>setTimeout(()=>{o.signal.aborted||o.abort(new DOMException(`signal timed out`,`TimeoutError`))},n.timeout))),()=>{a!==void 0&&clearTimeout(a),!i&&!o.signal.aborted&&o.abort()}})}async doRequest(n,r,o){let i=this.createRequestInit(n),s;try{let T=this.ngZone.runOutsideAngular(()=>this.fetchImpl(n.urlWithParams,k$2({signal:r},i)));TI(T),o.next({type:qt$2.Sent}),s=await T}catch(T){o.error(new Ut$1({error:T,status:T.status??0,statusText:T.statusText,url:n.urlWithParams,headers:T.headers}));return}let a=new ce$2(s.headers),c=s.statusText,l=s.url||n.urlWithParams,u=s.status,d=null,p=n.reportProgress||n.reportDownloadProgress;if(p&&o.next(new Ii$1({headers:a,status:u,statusText:c,url:l})),s.body){let T=s.headers.get(Dc)??``,D=s.headers.get(`content-length`),U=D!==null?Number(D):NaN;this.maxResponseSize!==null&&Number.isFinite(U)&&U>this.maxResponseSize&&(await s.body.cancel(),Rp(this.maxResponseSize));let $e=[],Cn=s.body.getReader(),Ue=0,Mn,_n,Wt=typeof Zone<`u`&&Zone.current,qe=!1;if(await this.ngZone.runOutsideAngular(async()=>{for(;;){if(this.destroyRef.destroyed){await Cn.cancel(),qe=!0;break}let{done:Ci,value:Mi}=await Cn.read();if(Ci)break;if($e.push(Mi),Ue+=Mi.length,this.maxResponseSize!==null&&Ue>this.maxResponseSize&&(await Cn.cancel(),Rp(this.maxResponseSize)),p){_n=n.responseType===`text`?(_n??``)+(Mn??=Ap(T)).decode(Mi,{stream:!0}):void 0;let xc=()=>o.next({type:qt$2.DownloadProgress,total:Number.isFinite(U)?U:void 0,loaded:Ue,partialText:_n});Wt?Wt.run(xc):xc()}}}),qe){o.complete();return}let Bp=this.concatChunks($e,Ue);try{d=this.parseBody(n,Bp,T,u)}catch(Ci){o.error(new Ut$1({error:Ci,headers:new ce$2(s.headers),status:s.status,statusText:s.statusText,url:s.url||n.urlWithParams}));return}}u===0&&(u=d?bI:0);let f=u>=200&&u<300,h=s.redirected,m=s.type;f?(o.next(new Tr$2({body:d,headers:a,status:u,statusText:c,url:l,redirected:h,responseType:m})),o.complete()):o.error(new Ut$1({error:d,headers:a,status:u,statusText:c,url:l,redirected:h,responseType:m}))}parseBody(n,r,o,i){switch(n.responseType){case`json`:let s=new TextDecoder().decode(r).replace(wI,``);if(s===``)return null;try{return JSON.parse(s)}catch(a){if(i<200||i>=300)return s;throw a}case`text`:return Ap(o).decode(r);case`blob`:return new Blob([r],{type:o});case`arraybuffer`:return r.buffer}}createRequestInit(n){if(n.reportUploadProgress)throw new E$1(2824,!1);let r={},o;if(o=n.credentials,n.withCredentials&&(o=`include`),n.headers.forEach((i,s)=>r[i]=s.join(`,`)),n.headers.has(Sp)||(r[Sp]=DI),!n.headers.has(Dc)){let i=n.detectContentTypeHeader();i!==null&&(r[Dc]=i)}return{body:n.serializeBody(),method:n.method,headers:r,credentials:o,keepalive:n.keepalive,cache:n.cache,priority:n.priority,mode:n.mode,redirect:n.redirect,referrer:n.referrer,integrity:n.integrity,referrerPolicy:n.referrerPolicy}}concatChunks(n,r){let o=new Uint8Array(r),i=0;for(let s of n)o.set(s,i),i+=s.length;return o}static ɵfac=function(r){return new(r||e)};static ɵprov=st$2({token:e,factory:e.ɵfac})}return e})();var wc=class{};function Tc(){}function TI(e){e.then(Tc,Tc)}function Rp(e){throw new E$1(-2825,!1)}var CI=/charset=\s*["']?([^;"'\s]+)["']?/i;function Ap(e){let t=e.match(CI);if(t!==null)try{return new TextDecoder(t[1])}catch{}return new TextDecoder}var MI=new _(``,{factory:()=>!0});var _I=`XSRF-TOKEN`;var NI=new _(``,{factory:()=>_I});var xI=`X-XSRF-TOKEN`;var SI=new _(``,{factory:()=>xI});var RI=(()=>{class e{cookieName=g$1(NI);doc=g$1(rt$2);lastCookieString=``;lastToken=null;parseCount=0;getToken(){let n=this.doc.cookie||``;return n!==this.lastCookieString&&(this.parseCount++,this.lastToken=wp(n,this.cookieName),this.lastCookieString=n),this.lastToken}static ɵfac=function(r){return new(r||e)};static ɵprov=st$2({token:e,factory:e.ɵfac})}return e})();var Lp=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵprov=O$2({token:e,factory:function(r){let o=null;return r?o=new(r||e):o=Q$2(RI),o},providedIn:`root`})}return e})();function Fp(e,t){if(!g$1(MI)||e.method===`GET`||e.method===`HEAD`)return t(e);try{let o=g$1(Ic).href,{origin:i}=new URL(o),{origin:s}=new URL(e.url,i);if(i!==s)return t(e)}catch{return t(e)}let n=g$1(Lp).getToken(),r=g$1(SI);return n!=null&&!e.headers.has(r)&&(e=e.clone({headers:e.headers.set(r,n)})),t(e)}function AI(e,t){return t(e)}function OI(e,t,n){return(r,o)=>an$1(n,()=>t(r,i=>e(i,o)))}var Cc=new _(``,{factory:()=>[Fp]});var jp=new _(``);var Vp=new _(``,{factory:()=>!0});var Mc=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵprov=O$2({token:e,factory:function(r){let o=null;return r?o=new(r||e):o=Q$2(Di$1),o},providedIn:`root`})}return e})();var bi$2=(()=>{class e{backend;injector;chain=null;pendingTasks=g$1(pn);contributeToStability=g$1(Vp);constructor(n,r){this.backend=n,this.injector=r}handle(n){if(this.chain===null){let o=this.injector.get(wi$2,null,{skipSelf:!0}),i=o!==null&&this.backend===o,s=this.injector.get(jp,[],i?{self:!0}:void 0),a=Array.from(new Set([...this.injector.get(Cc),...s]));this.chain=a.reduceRight((c,l)=>OI(c,l,this.injector),AI)}let r=this.chain;if(this.contributeToStability){let o=this.pendingTasks.add();return ct$2(()=>r(n,i=>this.backend.handle(i))).pipe(Qr$1(o))}else return ct$2(()=>r(n,o=>this.backend.handle(o)))}static ɵfac=function(r){return new(r||e)(Q$2(Mc),Q$2(ne$2))};static ɵprov=O$2({token:e,factory:e.ɵfac,providedIn:`root`})}return e})();var wi$2=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵprov=O$2({token:e,factory:function(r){let o=null;return r?o=new(r||e):o=Q$2(bi$2),o},providedIn:`root`})}return e})();function bc(e,t){return k$2({body:t},e)}var Ti$1=(()=>{class e{handler;constructor(n){this.handler=n}request(n,r,o={}){let i;if(n instanceof wn)i=n;else{let c;o.headers instanceof ce$2?c=o.headers:c=new ce$2(o.headers);let l;o.params&&(o.params instanceof me$2?l=o.params:l=new me$2({fromObject:o.params})),i=new wn(n,r,o.body!==void 0?o.body:null,{headers:c,context:o.context,params:l,reportProgress:o.reportProgress,reportUploadProgress:o.reportUploadProgress,reportDownloadProgress:o.reportDownloadProgress,responseType:o.responseType||`json`,withCredentials:o.withCredentials,transferCache:o.transferCache,keepalive:o.keepalive,priority:o.priority,cache:o.cache,mode:o.mode,redirect:o.redirect,credentials:o.credentials,referrer:o.referrer,referrerPolicy:o.referrerPolicy,integrity:o.integrity,timeout:o.timeout})}let s=ki$2(i).pipe(ji$1(c=>this.handler.handle(c)));if(n instanceof wn||o.observe===`events`)return s;let a=s.pipe(Yt$2(c=>c instanceof Tr$2));switch(o.observe||`body`){case`body`:switch(i.responseType){case`arraybuffer`:return a.pipe(X$2(c=>{if(c.body!==null&&!(c.body instanceof ArrayBuffer))throw new E$1(2806,!1);return c.body}));case`blob`:return a.pipe(X$2(c=>{if(c.body!==null&&!(c.body instanceof Blob))throw new E$1(2807,!1);return c.body}));case`text`:return a.pipe(X$2(c=>{if(c.body!==null&&typeof c.body!=`string`)throw new E$1(2808,!1);return c.body}));default:return a.pipe(X$2(c=>c.body))}case`response`:return a;default:throw new E$1(2809,!1)}}delete(n,r={}){return this.request(`DELETE`,n,r)}get(n,r={}){return this.request(`GET`,n,r)}head(n,r={}){return this.request(`HEAD`,n,r)}jsonp(n,r){return this.request(`JSONP`,n,{params:new me$2().append(r,`JSONP_CALLBACK`),observe:`body`,responseType:`json`})}options(n,r={}){return this.request(`OPTIONS`,n,r)}patch(n,r,o={}){return this.request(`PATCH`,n,bc(o,r))}post(n,r,o={}){return this.request(`POST`,n,bc(o,r))}put(n,r,o={}){return this.request(`PUT`,n,bc(o,r))}static ɵfac=function(r){return new(r||e)(Q$2(wi$2))};static ɵprov=O$2({token:e,factory:e.ɵfac,providedIn:`root`})}return e})();var _c=(function(e){return e[e.Interceptors=0]=`Interceptors`,e[e.LegacyInterceptors=1]=`LegacyInterceptors`,e[e.CustomXsrfConfiguration=2]=`CustomXsrfConfiguration`,e[e.NoXsrfProtection=3]=`NoXsrfProtection`,e[e.JsonpSupport=4]=`JsonpSupport`,e[e.RequestsMadeViaParent=5]=`RequestsMadeViaParent`,e[e.Fetch=6]=`Fetch`,e[e.Xhr=7]=`Xhr`,e})(_c||{});function kI(e,t){return{ɵkind:e,ɵproviders:t}}function PI(...e){let t=[Ti$1,Di$1,bi$2,{provide:wi$2,useExisting:bi$2},{provide:Mc,useFactory:()=>g$1(Di$1)},{provide:Cc,useValue:Fp,multi:!0}];for(let n of e)t.push(...n.ɵproviders);return sn$1(t)}function LI(e){return kI(_c.Interceptors,e.map(t=>({provide:Cc,useValue:t,multi:!0})))}var Hp=(()=>{class e{http=g$1(Ti$1);system(n){return this.http.get(`${this.base(n)}/v1/mdm-systems/${n}`)}overview(n){return this.http.get(`${this.base(n)}/v1/overview`)}openApi(n){return this.http.get(`${this.base(n)}/v1/openapi.json`)}objectTypes(n){return this.http.get(`${this.base(n)}/v1/object-types`)}objectType(n,r){return this.http.get(`${this.base(n)}/v1/object-types/${r}`)}records(n,r,o=50,i={},s=1){let a=new me$2().set(`pageSize`,o).set(`pageNumber`,s);return Object.entries(i).forEach(([c,l])=>a=a.set(c,l)),this.http.get(`${this.base(n)}/v1/${r}`,{params:a})}record(n,r,o){return this.http.get(`${this.base(n)}/v1/${r}/${o}`)}search(n,r,o=`keyword`,i,s=1){let a=new me$2().set(`q`,r).set(`mode`,o).set(`pageSize`,100).set(`pageNumber`,s);return i&&(a=a.set(`objectType`,i)),this.http.get(`${this.base(n)}/v1/search`,{params:a})}create(n,r,o){return this.http.post(`${this.base(n)}/v1/${r}`,o)}update(n,r,o,i){return this.http.put(`${this.base(n)}/v1/${r}/${o.id}`,i,{headers:new ce$2({"If-Match":`"${o.version}"`})})}delete(n,r,o){return this.http.delete(`${this.base(n)}/v1/${r}/${o.id}`,{headers:new ce$2({"If-Match":`"${o.version}"`})})}topology(n){return this.http.get(`${this.base(n)}/v1/mdm-systems/${n}/topology`)}recordGraph(n,r,o,i){return this.http.get(`${this.base(n)}/v1/${r}/${o}/relationship-graph`,{params:{depth:i}})}relationships(n,r,o){return this.http.get(`${this.base(n)}/v1/${r}/${o}/relationships`)}relationshipDefinitions(n){return this.http.get(`${this.base(n)}/v1/relationship-definitions`)}createRelationship(n,r,o,i,s){return this.http.post(`${this.base(n)}/v1/${r}/${o}/relationships`,{relationship:i.predicate,target:{mdmSystem:i.target.mdmSystem,objectType:i.target.rootObject,objectId:s.id}})}removeRelationship(n,r){return this.http.delete(`${this.base(n)}/v1/relationships/${r.id}`,{headers:new ce$2({"If-Match":`"${r.currentVersion}"`})})}versions(n,r,o){return this.http.get(`${this.base(n)}/v1/${r}/${o}/versions`)}compare(n,r,o,i,s){return this.http.get(`${this.base(n)}/v1/${r}/${o}/version-comparisons`,{params:{fromVersion:i,toVersion:s}})}mim(n){return this.http.get(`${this.base(n)}/v1/mim`)}ontology(n,r=`text/turtle`){return this.http.get(`${this.base(n)}/v1/ontology`,{headers:{Accept:r},responseType:`text`})}audit(n,r=1){return this.http.get(`${this.base(n)}/v1/audit-entries`,{params:{pageSize:100,pageNumber:r}})}schema(n){return n.schema}static ɵfac=function(r){return new(r||e)};static ɵprov=O$2({token:e,factory:e.ɵfac})}return e})();function Nc(e){return window.__ONTARCHON_CONFIG__?.nodeApiUrl?.replace(/\/$/,``)??`/api`}var d0=(()=>{class e extends Hp{currentSystemRequest=this.http.get(`${Nc(``)}/v1/mdm-systems/current`).pipe(Bi$1({bufferSize:1,refCount:!0}));base(n){return Nc(n)}currentSystem(){return this.currentSystemRequest}systems(){return this.currentSystem().pipe(X$2(n=>[V$1(k$2({},n),{baseUrl:this.base(n.id)})]))}landscapeTopology(){return this.http.get(`${this.base(``)}/v1/topologies`)}definitions(n){return this.http.get(`${this.base(n)}/v1/definitions`)}static ɵfac=(()=>{let n;return function(o){return(n||(n=Ha$1(e)))(o||e)}})();static ɵprov=O$2({token:e,factory:e.ɵfac,providedIn:`root`})}return e})();function b0(e,t){let n=t?.injector??g$1(le$1),r=new pt$1(1),o=Ro$2(()=>{let i;try{i=e()}catch(s){ct$2(()=>r.error(s));return}ct$2(()=>r.next(i))},{injector:n,manualCleanup:!0});return n.get(J$1).onDestroy(()=>{o.destroy(),r.complete()}),r.asObservable()}function w0(e,t){let r=!t?.manualCleanup?t?.injector?.get(J$1)??g$1(J$1):null,o=FI(t?.equal),i;t?.requireSync?i=Ft$2({kind:0},{equal:o}):i=Ft$2({kind:1,value:t?.initialValue},{equal:o});let s,a=e.subscribe({next:c=>i.set({kind:1,value:c}),error:c=>{i.set({kind:2,error:c}),s?.()},complete:()=>{s?.()}});if(t?.requireSync&&i().kind===0)throw new E$1(601,!1);return s=r?.onDestroy(a.unsubscribe.bind(a)),yc(()=>{let c=i();switch(c.kind){case 1:return c.value;case 2:throw c.error;case 0:throw new E$1(601,!1)}},{equal:t?.equal})}function FI(e=Object.is){return(t,n)=>t.kind===1&&n.kind===1&&e(t.value,n.value)}function Mt$1(t,n){return t?n?t.endsWith(`/`)?n.startsWith(`/`)?t+n.slice(1):t+n:n.startsWith(`/`)?t+n:`${t}/${n}`:t:n}function ai(t){let n=t.search(/#|\?|$/);return t[n-1]===`/`?t.slice(0,n-1)+t.slice(n):t}function K(t){return t&&t[0]!==`?`?`?${t}`:t}var te$1=(()=>{class t{historyGo(e){throw new Error(``)}static ɵfac=function(r){return new(r||t)};static ɵprov=O$2({token:t,factory:()=>g$1(ci$1),providedIn:`root`})}return t})();var Hn=new _(``);var ci$1=(()=>{class t extends te$1{_platformLocation;_baseHref;_removeListenerFns=[];constructor(e,r){super(),this._platformLocation=e,this._baseHref=r??this._platformLocation.getBaseHrefFromDOM()??g$1(rt$2).location?.origin??``}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(e){this._removeListenerFns.push(this._platformLocation.onPopState(e),this._platformLocation.onHashChange(e))}getBaseHref(){return this._baseHref}prepareExternalUrl(e){return Mt$1(this._baseHref,e)}path(e=!1){let r=this._platformLocation.pathname+K(this._platformLocation.search),i=this._platformLocation.hash;return i&&e?`${r}${i}`:r}pushState(e,r,i,o){let s=this.prepareExternalUrl(i+K(o));this._platformLocation.pushState(e,r,s)}replaceState(e,r,i,o){let s=this.prepareExternalUrl(i+K(o));this._platformLocation.replaceState(e,r,s)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(e=0){this._platformLocation.historyGo?.(e)}static ɵfac=function(r){return new(r||t)(Q$2(Ic),Q$2(Hn,8))};static ɵprov=O$2({token:t,factory:t.ɵfac,providedIn:`root`})}return t})();var De$1=(()=>{class t{_subject=new Y$2;_basePath;_locationStrategy;_urlChangeListeners=[];_urlChangeSubscription=null;constructor(e){this._locationStrategy=e;let r=this._locationStrategy.getBaseHref();this._basePath=Uo$1(ai(ui$1(r))),this._locationStrategy.onPopState(i=>{this._subject.next({url:this.path(!0),pop:!0,state:i.state,type:i.type})})}ngOnDestroy(){this._urlChangeSubscription?.unsubscribe(),this._urlChangeListeners=[]}path(e=!1){return this.normalize(this._locationStrategy.path(e))}getState(){return this._locationStrategy.getState()}isCurrentPathEqualTo(e,r=``){return this.path()==this.normalize(e+K(r))}normalize(e){return t.stripTrailingSlash(Po$1(this._basePath,ui$1(e)))}prepareExternalUrl(e){return e&&e[0]!==`/`&&(e=`/`+e),this._locationStrategy.prepareExternalUrl(e)}go(e,r=``,i=null){this._locationStrategy.pushState(i,``,e,r),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+K(r)),i)}replaceState(e,r=``,i=null){this._locationStrategy.replaceState(i,``,e,r),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+K(r)),i)}forward(){this._locationStrategy.forward()}back(){this._locationStrategy.back()}historyGo(e=0){this._locationStrategy.historyGo?.(e)}onUrlChange(e){return this._urlChangeListeners.push(e),this._urlChangeSubscription??=this.subscribe(r=>{this._notifyUrlChangeListeners(r.url,r.state)}),()=>{let r=this._urlChangeListeners.indexOf(e);this._urlChangeListeners.splice(r,1),this._urlChangeListeners.length===0&&(this._urlChangeSubscription?.unsubscribe(),this._urlChangeSubscription=null)}}_notifyUrlChangeListeners(e=``,r){this._urlChangeListeners.forEach(i=>i(e,r))}subscribe(e,r,i){return this._subject.subscribe({next:e,error:r??void 0,complete:i??void 0})}static normalizeQueryParams=K;static joinWithSlash=Mt$1;static stripTrailingSlash=ai;static ɵfac=function(r){return new(r||t)(Q$2(te$1))};static ɵprov=O$2({token:t,factory:()=>Lo$1(),providedIn:`root`})}return t})();function Lo$1(){return new De$1(Q$2(te$1))}function Po$1(t,n){if(!t||!n.startsWith(t))return n;let e=n.substring(t.length);return e===``||[`/`,`;`,`?`,`#`].includes(e[0])?e:n}function ui$1(t){return t.replace(/\/index\.html$/,``)}function Uo$1(t){if(new RegExp(`^(https?:)?//`).test(t)){let[,e]=t.split(/\/\/[^\/]+/);return e}return t}var qn=(()=>{class t extends te$1{_platformLocation;_baseHref=``;_removeListenerFns=[];constructor(e,r){super(),this._platformLocation=e,r!=null&&(this._baseHref=r)}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(e){this._removeListenerFns.push(this._platformLocation.onPopState(e),this._platformLocation.onHashChange(e))}getBaseHref(){return this._baseHref}path(e=!1){let r=this._platformLocation.hash??`#`;return r.length>0?r.substring(1):r}prepareExternalUrl(e){let r=Mt$1(this._baseHref,e);return r.length>0?`#`+r:r}pushState(e,r,i,o){let s=this.prepareExternalUrl(i+K(o))||this._platformLocation.pathname;this._platformLocation.pushState(e,r,s)}replaceState(e,r,i,o){let s=this.prepareExternalUrl(i+K(o))||this._platformLocation.pathname;this._platformLocation.replaceState(e,r,s)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(e=0){this._platformLocation.historyGo?.(e)}static ɵfac=function(r){return new(r||t)(Q$2(Ic),Q$2(Hn,8))};static ɵprov=O$2({token:t,factory:t.ɵfac})}return t})();var O$1=(function(t){return t[t.Format=0]=`Format`,t[t.Standalone=1]=`Standalone`,t})(O$1||{});var C$1=(function(t){return t[t.Narrow=0]=`Narrow`,t[t.Abbreviated=1]=`Abbreviated`,t[t.Wide=2]=`Wide`,t[t.Short=3]=`Short`,t})(C$1||{});var k$1=(function(t){return t[t.Short=0]=`Short`,t[t.Medium=1]=`Medium`,t[t.Long=2]=`Long`,t[t.Full=3]=`Full`,t})(k$1||{});var se$1={Decimal:0,Group:1,List:2,PercentSign:3,PlusSign:4,MinusSign:5,Exponential:6,SuperscriptingExponent:7,PerMille:8,Infinity:9,NaN:10,TimeSeparator:11,CurrencyDecimal:12,CurrencyGroup:13};function fi$1(t){return dE(t)[fE.LocaleId]}function gi$1(t,n,e){let r=dE(t);return W$1(W$1([r[fE.DayPeriodsFormat],r[fE.DayPeriodsStandalone]],n),e)}function pi$1(t,n,e){let r=dE(t);return W$1(W$1([r[fE.DaysFormat],r[fE.DaysStandalone]],n),e)}function mi$1(t,n,e){let r=dE(t);return W$1(W$1([r[fE.MonthsFormat],r[fE.MonthsStandalone]],n),e)}function vi$1(t,n){let r=dE(t)[fE.Eras];return W$1(r,n)}function Ze$1(t,n){return W$1(dE(t)[fE.DateFormat],n)}function Ke(t,n){return W$1(dE(t)[fE.TimeFormat],n)}function Xe$1(t,n){let r=dE(t)[fE.DateTimeFormat];return W$1(r,n)}function Qe$1(t,n){let e=dE(t),r=e[fE.NumberSymbols][n];if(typeof r>`u`){if(n===se$1.CurrencyDecimal)return e[fE.NumberSymbols][se$1.Decimal];if(n===se$1.CurrencyGroup)return e[fE.NumberSymbols][se$1.Group]}return r}function Di(t){if(!t[fE.ExtraData])throw new E$1(2303,!1)}function yi$1(t){let n=dE(t);return Di(n),(n[fE.ExtraData][2]||[]).map(r=>typeof r==`string`?zn(r):[zn(r[0]),zn(r[1])])}function Si$1(t,n,e){let r=dE(t);Di(r);return W$1(W$1([r[fE.ExtraData][0],r[fE.ExtraData][1]],n)||[],e)||[]}function W$1(t,n){for(let e=n;e>-1;e--)if(typeof t[e]<`u`)return t[e];throw new E$1(2304,!1)}function zn(t){let[n,e]=t.split(`:`);return{hours:+n,minutes:+e}}var xo$1=/^(\d{4,})-?(\d\d)-?(\d\d)(?:T(\d\d)(?::?(\d\d)(?::?(\d\d)(?:\.(\d+))?)?)?(Z|([+-])(\d\d):?(\d\d))?)?$/;var It$1=Object.create(null);var ko$1=/((?:[^BEGHLMOSWYZabcdhmswyz']+)|(?:'(?:[^']|'')*')|(?:G{1,5}|y{1,4}|Y{1,4}|M{1,5}|L{1,5}|w{1,2}|W{1}|d{1,2}|E{1,6}|c{1,6}|a{1,5}|b{1,5}|B{1,5}|h{1,2}|H{1,2}|m{1,2}|s{1,2}|S{1,3}|z{1,4}|Z{1,5}|O{1,4}))([\s\S]*)/;var Bo$1=256;function Ci$1(t,n,e,r){let i=Zo$1(t);jo$1(n),n=oe$1(e,n)||n;let s=[],u;for(;n;)if(u=ko$1.exec(n),u){s=s.concat(u.slice(1));let l=s.pop();if(!l)break;n=l}else{s.push(n);break}let a=i.getTimezoneOffset();r&&(a=Ei(r,a),i=Yo$1(i,r));let c=``;return s.forEach(l=>{let g=qo$1(l);c+=g?g(i,e,a):l===`''`?`'`:l.replace(/(^'|'$)/g,``).replace(/''/g,`'`)}),c}function jo$1(t){if(t.length>Bo$1)throw new E$1(2300,!1)}function Lt$1(t,n,e){let r=new Date(0);return r.setFullYear(t,n,e),r.setHours(0,0,0),r}function oe$1(t,n){let e=fi$1(t);if(It$1[e]??=Object.create(null),It$1[e][n])return It$1[e][n];let r=``;switch(n){case`shortDate`:r=Ze$1(t,k$1.Short);break;case`mediumDate`:r=Ze$1(t,k$1.Medium);break;case`longDate`:r=Ze$1(t,k$1.Long);break;case`fullDate`:r=Ze$1(t,k$1.Full);break;case`shortTime`:r=Ke(t,k$1.Short);break;case`mediumTime`:r=Ke(t,k$1.Medium);break;case`longTime`:r=Ke(t,k$1.Long);break;case`fullTime`:r=Ke(t,k$1.Full);break;case`short`:let i=oe$1(t,`shortTime`),o=oe$1(t,`shortDate`);r=Tt$1(Xe$1(t,k$1.Short),[i,o]);break;case`medium`:let s=oe$1(t,`mediumTime`),u=oe$1(t,`mediumDate`);r=Tt$1(Xe$1(t,k$1.Medium),[s,u]);break;case`long`:let a=oe$1(t,`longTime`),c=oe$1(t,`longDate`);r=Tt$1(Xe$1(t,k$1.Long),[a,c]);break;case`full`:let l=oe$1(t,`fullTime`),g=oe$1(t,`fullDate`);r=Tt$1(Xe$1(t,k$1.Full),[l,g]);break}return r&&(It$1[e][n]=r),r}function Tt$1(t,n){return n&&(t=t.replace(/\{([^}]+)}/g,function(e,r){return Object.hasOwn(n,r)?n[r]:e})),t}function X$1(t,n,e=`-`,r,i){let o=``;(t<0||i&&t<=0)&&(i?t=-t+1:(t=-t,o=e));let s=String(t);for(;s.length<n;)s=`0`+s;return r&&(s=s.slice(s.length-n)),o+s}function $o$1(t,n){return X$1(t,3).substring(0,n)}function A$1(t,n,e=0,r=!1,i=!1){return function(o,s){let u=Ho$1(t,o);if((e>0||u>-e)&&(u+=e),t===3)u===0&&e===-12&&(u=12);else if(t===6)return $o$1(u,n);let a=Qe$1(s,se$1.MinusSign);return X$1(u,n,a,r,i)}}function Ho$1(t,n){switch(t){case 0:return n.getFullYear();case 1:return n.getMonth();case 2:return n.getDate();case 3:return n.getHours();case 4:return n.getMinutes();case 5:return n.getSeconds();case 6:return n.getMilliseconds();case 7:return n.getDay();default:throw new E$1(2301,!1)}}function w(t,n,e=O$1.Format,r=!1){return function(i,o){return zo$1(i,o,t,n,e,r)}}function zo$1(t,n,e,r,i,o){switch(e){case 2:return mi$1(n,i,r)[t.getMonth()];case 1:return pi$1(n,i,r)[t.getDay()];case 0:let s=t.getHours(),u=t.getMinutes();if(o){let c=yi$1(n),l=Si$1(n,i,r),g=c.findIndex(h=>{if(Array.isArray(h)){let[S,T]=h,J=s>=S.hours&&u>=S.minutes,le=s<T.hours||s===T.hours&&u<T.minutes;if(S.hours<T.hours){if(J&&le)return!0}else if(J||le)return!0}else if(h.hours===s&&h.minutes===u)return!0;return!1});if(g!==-1)return l[g]}return gi$1(n,i,r)[s<12?0:1];case 3:return vi$1(n,r)[t.getFullYear()<=0?0:1];default:throw new E$1(2302,!1)}}function Ft$1(t){return function(n,e,r){let i=-1*r,o=Qe$1(e,se$1.MinusSign),s=i>0?Math.floor(i/60):Math.ceil(i/60);switch(t){case 0:return(i>=0?`+`:``)+X$1(s,2,o)+X$1(Math.abs(i%60),2,o);case 1:return`GMT`+(i>=0?`+`:``)+X$1(s,1,o);case 2:return`GMT`+(i>=0?`+`:``)+X$1(s,2,o)+`:`+X$1(Math.abs(i%60),2,o);case 3:return r===0?`Z`:(i>=0?`+`:``)+X$1(s,2,o)+`:`+X$1(Math.abs(i%60),2,o);default:throw new E$1(2310,!1)}}}var Vo$1=0;var Nt$1=4;function Go$1(t){let n=Lt$1(t,Vo$1,1).getDay();return Lt$1(t,0,1+(n<=Nt$1?Nt$1:Nt$1+7)-n)}function wi$1(t){let n=t.getDay(),e=n===0?-3:Nt$1-n;return Lt$1(t.getFullYear(),t.getMonth(),t.getDate()+e)}function Vn(t,n=!1){return function(e,r){let i;if(n){let o=new Date(e.getFullYear(),e.getMonth(),1).getDay()-1,s=e.getDate();i=1+Math.floor((s+o)/7)}else{let o=wi$1(e),s=Go$1(o.getFullYear()),u=o.getTime()-s.getTime();i=1+Math.round(u/6048e5)}return X$1(i,t,Qe$1(r,se$1.MinusSign))}}function Ot$1(t,n=!1){return function(e,r){return X$1(wi$1(e).getFullYear(),t,Qe$1(r,se$1.MinusSign),n)}}var Gn=Object.create(null);function qo$1(t){if(Gn[t])return Gn[t];let n;switch(t){case`G`:case`GG`:case`GGG`:n=w(3,C$1.Abbreviated);break;case`GGGG`:n=w(3,C$1.Wide);break;case`GGGGG`:n=w(3,C$1.Narrow);break;case`y`:n=A$1(0,1,0,!1,!0);break;case`yy`:n=A$1(0,2,0,!0,!0);break;case`yyy`:n=A$1(0,3,0,!1,!0);break;case`yyyy`:n=A$1(0,4,0,!1,!0);break;case`Y`:n=Ot$1(1);break;case`YY`:n=Ot$1(2,!0);break;case`YYY`:n=Ot$1(3);break;case`YYYY`:n=Ot$1(4);break;case`M`:case`L`:n=A$1(1,1,1);break;case`MM`:case`LL`:n=A$1(1,2,1);break;case`MMM`:n=w(2,C$1.Abbreviated);break;case`MMMM`:n=w(2,C$1.Wide);break;case`MMMMM`:n=w(2,C$1.Narrow);break;case`LLL`:n=w(2,C$1.Abbreviated,O$1.Standalone);break;case`LLLL`:n=w(2,C$1.Wide,O$1.Standalone);break;case`LLLLL`:n=w(2,C$1.Narrow,O$1.Standalone);break;case`w`:n=Vn(1);break;case`ww`:n=Vn(2);break;case`W`:n=Vn(1,!0);break;case`d`:n=A$1(2,1);break;case`dd`:n=A$1(2,2);break;case`c`:case`cc`:n=A$1(7,1);break;case`ccc`:n=w(1,C$1.Abbreviated,O$1.Standalone);break;case`cccc`:n=w(1,C$1.Wide,O$1.Standalone);break;case`ccccc`:n=w(1,C$1.Narrow,O$1.Standalone);break;case`cccccc`:n=w(1,C$1.Short,O$1.Standalone);break;case`E`:case`EE`:case`EEE`:n=w(1,C$1.Abbreviated);break;case`EEEE`:n=w(1,C$1.Wide);break;case`EEEEE`:n=w(1,C$1.Narrow);break;case`EEEEEE`:n=w(1,C$1.Short);break;case`a`:case`aa`:case`aaa`:n=w(0,C$1.Abbreviated);break;case`aaaa`:n=w(0,C$1.Wide);break;case`aaaaa`:n=w(0,C$1.Narrow);break;case`b`:case`bb`:case`bbb`:n=w(0,C$1.Abbreviated,O$1.Standalone,!0);break;case`bbbb`:n=w(0,C$1.Wide,O$1.Standalone,!0);break;case`bbbbb`:n=w(0,C$1.Narrow,O$1.Standalone,!0);break;case`B`:case`BB`:case`BBB`:n=w(0,C$1.Abbreviated,O$1.Format,!0);break;case`BBBB`:n=w(0,C$1.Wide,O$1.Format,!0);break;case`BBBBB`:n=w(0,C$1.Narrow,O$1.Format,!0);break;case`h`:n=A$1(3,1,-12);break;case`hh`:n=A$1(3,2,-12);break;case`H`:n=A$1(3,1);break;case`HH`:n=A$1(3,2);break;case`m`:n=A$1(4,1);break;case`mm`:n=A$1(4,2);break;case`s`:n=A$1(5,1);break;case`ss`:n=A$1(5,2);break;case`S`:n=A$1(6,1);break;case`SS`:n=A$1(6,2);break;case`SSS`:n=A$1(6,3);break;case`Z`:case`ZZ`:case`ZZZ`:n=Ft$1(0);break;case`ZZZZZ`:n=Ft$1(3);break;case`O`:case`OO`:case`OOO`:case`z`:case`zz`:case`zzz`:n=Ft$1(1);break;case`OOOO`:case`ZZZZ`:case`zzzz`:n=Ft$1(2);break;default:return null}return Gn[t]=n,n}function Ei(t,n){t=t.replace(/:/g,``);let e=Date.parse(`Jan 01, 1970 00:00:00 `+t)/6e4;return isNaN(e)?n:e}function Wo$1(t,n){return t=new Date(t.getTime()),t.setMinutes(t.getMinutes()+n),t}function Yo$1(t,n,e){let i=t.getTimezoneOffset();return Wo$1(t,-1*(Ei(n,i)-i))}function Zo$1(t){if(li$1(t))return t;if(typeof t==`number`&&!isNaN(t))return new Date(t);if(typeof t==`string`){if(t=t.trim(),/^(\d{4}(-\d{1,2}(-\d{1,2})?)?)$/.test(t)){let[i,o=1,s=1]=t.split(`-`).map(u=>+u);return Lt$1(i,o-1,s)}let e=parseFloat(t);if(!isNaN(t-e))return new Date(e);let r;if(r=t.match(xo$1))return Ko$1(r)}let n=new Date(t);if(!li$1(n))throw new E$1(2311,!1);return n}function Ko$1(t){let n=new Date(0),e=0,r=0,i=t[8]?n.setUTCFullYear:n.setFullYear,o=t[8]?n.setUTCHours:n.setHours;t[9]&&(e=Number(t[9]+t[10]),r=Number(t[9]+t[11])),i.call(n,Number(t[1]),Number(t[2])-1,Number(t[3]));let s=Number(t[4]||0)-e,u=Number(t[5]||0)-r,a=Number(t[6]||0),c=Math.floor(parseFloat(`0.`+(t[7]||0))*1e3);return o.call(n,s,u,a,c),n}function li$1(t){return t instanceof Date&&!isNaN(t.valueOf())}function Xo$1(t,n){return new E$1(2100,!1)}var Qo$1=`mediumDate`;var Ri=new _(``);var bi$1=new _(``);var Jo$1=(()=>{class t{locale;defaultTimezone;defaultOptions;constructor(e,r,i){this.locale=e,this.defaultTimezone=r,this.defaultOptions=i}transform(e,r,i,o){if(e==null||e===``||e!==e)return null;try{let s=r??this.defaultOptions?.dateFormat??Qo$1,u=i??this.defaultOptions?.timezone??this.defaultTimezone??void 0;return Ci$1(e,s,o||this.locale,u)}catch(s){throw Xo$1(t,s.message)}}static ɵfac=function(r){return new(r||t)(Dr$2(mc,16),Dr$2(Ri,24),Dr$2(bi$1,24))};static ɵpipe=Fv({name:`date`,type:t,pure:!0})}return t})();var es=(()=>{class t{transform(e){return JSON.stringify(e,null,2)}static ɵfac=function(r){return new(r||t)};static ɵpipe=Fv({name:`json`,type:t,pure:!1})}return t})();var Ai=`browser`;var Je$1=class{_doc;constructor(n){this._doc=n}manager};var Pt$1=(()=>{class t extends Je$1{constructor(e){super(e)}supports(e){return!0}addEventListener(e,r,i,o){return e.addEventListener(r,i,o),()=>this.removeEventListener(e,r,i,o)}removeEventListener(e,r,i,o){return e.removeEventListener(r,i,o)}static ɵfac=function(r){return new(r||t)(Q$2(rt$2))};static ɵprov=O$2({token:t,factory:t.ɵfac})}return t})();var kt$1=new _(``);var Kn=(()=>{class t{_zone;_plugins;_eventNameToPlugin=new Map;constructor(e,r){this._zone=r,e.forEach(s=>{s.manager=this});let i=e.filter(s=>!(s instanceof Pt$1));this._plugins=i.slice().reverse();let o=e.find(s=>s instanceof Pt$1);o&&this._plugins.push(o)}addEventListener(e,r,i,o){return this._findPluginFor(r).addEventListener(e,r,i,o)}getZone(){return this._zone}_findPluginFor(e){let r=this._eventNameToPlugin.get(e);if(r)return r;if(r=this._plugins.find(o=>o.supports(e)),!r)throw new E$1(-5101,!1);return this._eventNameToPlugin.set(e,r),r}static ɵfac=function(r){return new(r||t)(Q$2(kt$1),Q$2(ue$1))};static ɵprov=O$2({token:t,factory:t.ɵfac})}return t})();var Wn=`ng-app-id`;function _i$1(t){for(let n of t)n.remove()}function Mi(t,n){let e=n.createElement(`style`);return e.textContent=t,e}function os(t,n,e,r){let i=t.head?.querySelectorAll(`style[${Wn}="${n}"],link[${Wn}="${n}"]`);if(!i||i.length===0)return!1;for(let o of i)o.removeAttribute(Wn),o instanceof HTMLLinkElement?r.set(o.href.slice(o.href.lastIndexOf(`/`)+1),{usage:0,elements:[o]}):o.textContent&&e.set(o.textContent,{usage:0,elements:[o]});return!0}function Zn(t,n){let e=n.createElement(`link`);return e.setAttribute(`rel`,`stylesheet`),e.setAttribute(`href`,t),e}var Xn=(()=>{class t{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;constructor(e,r,i,o={}){this.doc=e,this.appId=r,this.nonce=i,os(e,r,this.inline,this.external)&&this.hosts.add(e.head)}addStyles(e,r){for(let i of e)this.addUsage(i,this.inline,Mi);r?.forEach(i=>this.addUsage(i,this.external,Zn))}removeStyles(e,r){for(let i of e)this.removeUsage(i,this.inline);r?.forEach(i=>this.removeUsage(i,this.external))}addUsage(e,r,i){let o=r.get(e);o?o.usage++:r.set(e,{usage:1,elements:[...this.hosts].map(s=>this.addElement(s,i(e,this.doc)))})}removeUsage(e,r){let i=r.get(e);i&&(i.usage--,i.usage<=0&&(_i$1(i.elements),r.delete(e)))}ngOnDestroy(){for(let[,{elements:e}]of[...this.inline,...this.external])_i$1(e);this.hosts.clear()}addHost(e){if(!this.hosts.has(e)){this.hosts.add(e);for(let[r,{elements:i}]of this.inline)i.push(this.addElement(e,Mi(r,this.doc)));for(let[r,{elements:i}]of this.external)i.push(this.addElement(e,Zn(r,this.doc)))}}removeHost(e){this.hosts.delete(e);for(let r of[...this.inline.values(),...this.external.values()]){let i=[];for(let o of r.elements)o.parentNode===e?o.remove():i.push(o);r.elements=i}}addElement(e,r){return this.nonce&&r.setAttribute(`nonce`,this.nonce),e.appendChild(r)}static ɵfac=function(r){return new(r||t)(Q$2(rt$2),Q$2(mu),Q$2(vu,8),Q$2(ug))};static ɵprov=O$2({token:t,factory:t.ɵfac})}return t})();var Yn={svg:`http://www.w3.org/2000/svg`,xhtml:`http://www.w3.org/1999/xhtml`,xlink:`http://www.w3.org/1999/xlink`,xml:`http://www.w3.org/XML/1998/namespace`,xmlns:`http://www.w3.org/2000/xmlns/`,math:`http://www.w3.org/1998/Math/MathML`};var Qn=/%COMP%/g;var Ti=`%COMP%`;var ss=`_nghost-${Ti}`;var as=`_ngcontent-${Ti}`;var us=!0;var cs=new _(``,{factory:()=>us});var ls=new _(``);function ds(t){return as.replace(Qn,t)}function hs(t){return ss.replace(Qn,t)}function Fi(t,n){return n.map(e=>e.replace(Qn,t))}var Jn=(()=>{class t{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;cssVarNamespace;constructor(e,r,i,o,s,u,a=null,c=null,l=null){this.eventManager=e,this.sharedStylesHost=r,this.appId=i,this.removeStylesOnCompDestroy=o,this.doc=s,this.ngZone=u,this.nonce=a,this.tracingService=c,this.cssVarNamespace=l??``,this.defaultRenderer=new et(e,s,u,this.tracingService,this.cssVarNamespace)}createRenderer(e,r){if(!e||!r)return this.defaultRenderer;let i=this.getOrCreateRenderer(e,r);return i instanceof xt$1?i.applyToHost(e):i instanceof tt&&i.applyStyles(),i}getOrCreateRenderer(e,r){let i=this.rendererByCompId,o=i.get(r.id);if(!o){let s=this.doc,u=this.ngZone,a=this.eventManager,c=this.sharedStylesHost,l=this.removeStylesOnCompDestroy,g=this.tracingService;switch(r.encapsulation){case Ht$2.Emulated:o=new xt$1(a,c,r,this.appId,l,s,u,g,this.cssVarNamespace);break;case Ht$2.ShadowDom:return new Ut(a,e,r,s,u,this.nonce,g,this.cssVarNamespace,c);case Ht$2.ExperimentalIsolatedShadowDom:return new Ut(a,e,r,s,u,this.nonce,g,this.cssVarNamespace);default:o=new tt(a,c,r,l,s,u,g,this.cssVarNamespace);break}i.set(r.id,o)}return o}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(e){this.rendererByCompId.delete(e)}static ɵfac=function(r){return new(r||t)(Q$2(Kn),Q$2(bf),Q$2(mu),Q$2(cs),Q$2(rt$2),Q$2(ue$1),Q$2(vu),Q$2($t$1,8),Q$2(ls,8))};static ɵprov=O$2({token:t,factory:t.ɵfac})}return t})();var et=class{eventManager;doc;ngZone;tracingService;cssVarNamespace;data=Object.create(null);throwOnSyntheticProps=!0;constructor(n,e,r,i,o=``){this.eventManager=n,this.doc=e,this.ngZone=r,this.tracingService=i,this.cssVarNamespace=o}destroy(){}destroyNode=null;createElement(n,e){return e?this.doc.createElementNS(Yn[e]||e,n):this.doc.createElement(n)}createComment(n){return this.doc.createComment(n)}createText(n){return this.doc.createTextNode(n)}appendChild(n,e){(Ii(n)?n.content:n).appendChild(e)}insertBefore(n,e,r){if(n){let i=Ii(n)?n.content:n;if(r!=null&&r.parentNode!==i)throw new E$1(-5106,!1);i.insertBefore(e,r)}}removeChild(n,e){e.remove()}selectRootElement(n,e){let r=typeof n==`string`?this.doc.querySelector(n):n;if(!r)throw new E$1(-5104,!1);return e||(r.textContent=``),r}parentNode(n){return n.parentNode}nextSibling(n){return n.nextSibling}setAttribute(n,e,r,i){if(i){e=i+`:`+e;let o=Yn[i];o?n.setAttributeNS(o,e,r):n.setAttribute(e,r)}else n.setAttribute(e,r)}removeAttribute(n,e,r){if(r){let i=Yn[r];i?n.removeAttributeNS(i,e):n.removeAttribute(`${r}:${e}`)}else n.removeAttribute(e)}addClass(n,e){n.classList.add(e)}removeClass(n,e){n.classList.remove(e)}setStyle(n,e,r,i){let o=e.startsWith(`--`);o&&(e=e.replace(`%NS%`,this.cssVarNamespace)),o||i&(Go$2.DashCase|Go$2.Important)?n.style.setProperty(e,r,i&Go$2.Important?`important`:``):n.style[e]=r}removeStyle(n,e,r){let i=e.startsWith(`--`);i&&(e=e.replace(`%NS%`,this.cssVarNamespace)),i||r&Go$2.DashCase?n.style.removeProperty(e):n.style[e]=``}setProperty(n,e,r){n!=null&&(n[e]=r)}setValue(n,e){n.nodeValue=e}listen(n,e,r,i){if(typeof n==`string`&&(n=Ec().getGlobalEventTarget(this.doc,n),!n))throw new E$1(-5102,!1);let o=this.decoratePreventDefault(r);return this.tracingService?.wrapEventListener&&(o=this.tracingService.wrapEventListener(n,e,o)),this.eventManager.addEventListener(n,e,o,i)}decoratePreventDefault(n){return e=>{if(e===`__ngUnwrap__`)return n;n(e)===!1&&e.preventDefault()}}};function Ii(t){return t.tagName===`TEMPLATE`&&t.content!==void 0}var Ut=class extends et{hostEl;sharedStylesHost;shadowRoot;constructor(n,e,r,i,o,s,u,a,c){super(n,i,o,u,a),this.hostEl=e,this.sharedStylesHost=c,this.shadowRoot=e.attachShadow({mode:`open`}),this.sharedStylesHost&&this.sharedStylesHost.addHost(this.shadowRoot);let l=r.styles;l=Fi(r.id,l).map(h=>h.replace(/%NS%/g,a));for(let h of l){let S=document.createElement(`style`);s&&S.setAttribute(`nonce`,s),S.textContent=h,this.shadowRoot.appendChild(S)}let g=r.getExternalStyles?.();if(g)for(let h of g){let S=Zn(h,i);s&&S.setAttribute(`nonce`,s),this.shadowRoot.appendChild(S)}}nodeOrShadowRoot(n){return n===this.hostEl?this.shadowRoot:n}appendChild(n,e){return super.appendChild(this.nodeOrShadowRoot(n),e)}insertBefore(n,e,r){return super.insertBefore(this.nodeOrShadowRoot(n),e,r)}removeChild(n,e){return super.removeChild(null,e)}parentNode(n){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(n)))}destroy(){this.sharedStylesHost&&this.sharedStylesHost.removeHost(this.shadowRoot)}};var tt=class extends et{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(n,e,r,i,o,s,u,a,c){super(n,o,s,u,a),this.sharedStylesHost=e,this.removeStylesOnCompDestroy=i;let l=r.styles,g=c?Fi(c,l):l;this.styles=g.map(h=>h.replace(/%NS%/g,a)),this.styleUrls=r.getExternalStyles?.(c)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&vn.size===0&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}};var xt$1=class extends tt{contentAttr;hostAttr;constructor(n,e,r,i,o,s,u,a,c){let l=i+`-`+r.id;super(n,e,r,o,s,u,a,c,l),this.contentAttr=ds(l),this.hostAttr=hs(l)}applyToHost(n){this.applyStyles(),this.setAttribute(n,this.hostAttr,``)}createElement(n,e){let r=super.createElement(n,e);return super.setAttribute(r,this.contentAttr,``),r}};var Bt$1=class t extends Tp{supportsDOMEvents=!0;static makeCurrent(){IP(new t)}onAndCancel(n,e,r,i){return n.addEventListener(e,r,i),()=>{n.removeEventListener(e,r,i)}}dispatchEvent(n,e){n.dispatchEvent(e)}remove(n){n.remove()}createElement(n,e){return e=e||this.getDefaultDocument(),e.createElement(n)}createHtmlDocument(){return document.implementation.createHTMLDocument(`fakeTitle`)}getDefaultDocument(){return document}isElementNode(n){return n.nodeType===Node.ELEMENT_NODE}isShadowRoot(n){return n instanceof DocumentFragment}getGlobalEventTarget(n,e){return e===`window`?window:e===`document`?n:e===`body`?n.body:null}getBaseHref(n){let e=fs();return e==null?null:gs(e)}resetBaseElement(){nt$1=null}getUserAgent(){return window.navigator.userAgent}getCookie(n){return wp(document.cookie,n)}};var nt$1=null;function fs(){return nt$1=nt$1||document.head.querySelector(`base`),nt$1?nt$1.getAttribute(`href`):null}function gs(t){return new URL(t,document.baseURI).pathname}var Oi=[`alt`,`control`,`meta`,`shift`];var ps={"\b":`Backspace`,"	":`Tab`,"":`Delete`,"\x1B":`Escape`,Del:`Delete`,Esc:`Escape`,Left:`ArrowLeft`,Right:`ArrowRight`,Up:`ArrowUp`,Down:`ArrowDown`,Menu:`ContextMenu`,Scroll:`ScrollLock`,Win:`OS`};var ms={alt:t=>t.altKey,control:t=>t.ctrlKey,meta:t=>t.metaKey,shift:t=>t.shiftKey};var Ni=(()=>{class t extends Je$1{constructor(e){super(e)}supports(e){return t.parseEventName(e)!=null}addEventListener(e,r,i,o){let s=t.parseEventName(r),u=t.eventCallback(s.fullKey,i,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>Ec().onAndCancel(e,s.domEventName,u,o))}static parseEventName(e){let r=e.toLowerCase().split(`.`),i=r.shift();if(r.length===0||!(i===`keydown`||i===`keyup`))return null;let o=t._normalizeKey(r.pop()),s=``,u=r.indexOf(`code`);if(u>-1&&(r.splice(u,1),s=`code.`),Oi.forEach(c=>{let l=r.indexOf(c);l>-1&&(r.splice(l,1),s+=c+`.`)}),s+=o,r.length!=0||o.length===0)return null;let a={};return a.domEventName=i,a.fullKey=s,a}static matchEventFullKeyCode(e,r){let i=ps[e.key]||e.key,o=``;return r.indexOf(`code.`)>-1&&(i=e.code,o=`code.`),i==null||!i?!1:(i=i.toLowerCase(),i===` `?i=`space`:i===`.`&&(i=`dot`),Oi.forEach(s=>{if(s!==i){let u=ms[s];u(e)&&(o+=s+`.`)}}),o+=i,o===r)}static eventCallback(e,r,i){return o=>{t.matchEventFullKeyCode(o,e)&&i.runGuarded(()=>r(o))}}static _normalizeKey(e){return e===`esc`?`escape`:e}static ɵfac=function(r){return new(r||t)(Q$2(rt$2))};static ɵprov=O$2({token:t,factory:t.ɵfac})}return t})();async function vs(t,n,e){return dP(k$2({rootComponent:t},Ds(n,e)))}function Ds(t,n){return{platformRef:n?.platformRef,appProviders:[...Es,...t?.providers??[]],platformProviders:ws}}function ys(){Bt$1.makeCurrent()}function Ss(){return new je$2}function Cs(){return em(document),document}var ws=[{provide:ug,useValue:Ai},{provide:yu,useValue:ys,multi:!0},{provide:rt$2,useFactory:Cs}];var Es=[{provide:Ts$1,useValue:`root`},{provide:je$2,useFactory:Ss},{provide:kt$1,useClass:Pt$1,multi:!0},{provide:kt$1,useClass:Ni,multi:!0},Jn,{provide:bf,useClass:Xn},{provide:Xn,useExisting:bf},Kn,{provide:mr$2,useExisting:Jn},[]];var Li=(()=>{class t{_doc;constructor(e){this._doc=e}getTitle(){return this._doc.title}setTitle(e){this._doc.title=e||``}static ɵfac=function(r){return new(r||t)(Q$2(rt$2))};static ɵprov=O$2({token:t,factory:t.ɵfac,providedIn:`root`})}return t})();var p$1=`primary`;var mt$1=Symbol(`RouteTitle`);var ir$1=class{params;constructor(n){this.params=n||{}}has(n){return Object.hasOwn(this.params,n)}get(n){if(this.has(n)){let e=this.params[n];return Array.isArray(e)?e[0]:e}return null}getAll(n){if(this.has(n)){let e=this.params[n];return Array.isArray(e)?e:[e]}return[]}get keys(){return Object.keys(this.params)}};function Se(t){return new ir$1(t)}function er$1(t,n,e){for(let r=0;r<t.length;r++){let i=t[r],o=n[r];if(i[0]===`:`)e[i.substring(1)]=o;else if(i!==o.path)return!1}return!0}function Hi(t,n,e){let r=e.path.split(`/`),i=r.indexOf(`**`);if(i===-1){if(r.length>t.length||e.pathMatch===`full`&&(n.hasChildren()||r.length<t.length))return null;let a={},c=t.slice(0,r.length);return er$1(r,c,a)?{consumed:c,posParams:a}:null}if(i!==r.lastIndexOf(`**`))return null;let o=r.slice(0,i),s=r.slice(i+1);if(o.length+s.length>t.length||e.pathMatch===`full`&&n.hasChildren()&&e.path!==`**`)return null;let u={};return!er$1(o,t.slice(0,o.length),u)||!er$1(s,t.slice(t.length-s.length),u)?null:{consumed:t,posParams:u}}function Gt(t){return new Promise((n,e)=>{t.pipe(bh()).subscribe({next:r=>n(r),error:r=>e(r)})})}function bs(t,n){if(t.length!==n.length)return!1;for(let e=0;e<t.length;++e)if(!ne$1(t[e],n[e]))return!1;return!0}function ne$1(t,n){let e=t?or$1(t):void 0,r=n?or$1(n):void 0;if(!e||!r||e.length!=r.length)return!1;let i;for(let o=0;o<e.length;o++)if(i=e[o],!zi$1(t[i],n[i]))return!1;return!0}function or$1(t){return[...Object.keys(t),...Object.getOwnPropertySymbols(t)]}function zi$1(t,n){if(Array.isArray(t)&&Array.isArray(n)){if(t.length!==n.length)return!1;let e=[...t].sort(),r=[...n].sort();return e.every((i,o)=>r[o]===i)}else return t===n}function As(t){return t.length>0?t[t.length-1]:null}function Ee(t){return yh(t)?t:ac(t)?Ge$1(Promise.resolve(t)):ki$2(t)}function Vi(t){return yh(t)?Gt(t):Promise.resolve(t)}var _s={exact:Wi,subset:Yi};var Gi={exact:Ms,subset:Is,ignored:()=>!0};var qi={paths:`exact`,fragment:`ignored`,matrixParams:`ignored`,queryParams:`exact`};var sr$1={paths:`subset`,fragment:`ignored`,matrixParams:`ignored`,queryParams:`subset`};function Pi(t,n,e){return _s[e.paths](t.root,n.root,e.matrixParams)&&Gi[e.queryParams](t.queryParams,n.queryParams)&&!(e.fragment===`exact`&&t.fragment!==n.fragment)}function Ms(t,n){return ne$1(t,n)}function Wi(t,n,e){if(!ye(t.segments,n.segments)||!Ht$1(t.segments,n.segments,e)||t.numberOfChildren!==n.numberOfChildren)return!1;for(let r in n.children)if(!t.children[r]||!Wi(t.children[r],n.children[r],e))return!1;return!0}function Is(t,n){return Object.keys(n).length<=Object.keys(t).length&&Object.keys(n).every(e=>zi$1(t[e],n[e]))}function Yi(t,n,e){return Zi(t,n,n.segments,e)}function Zi(t,n,e,r){if(t.segments.length>e.length){let i=t.segments.slice(0,e.length);return!(!ye(i,e)||n.hasChildren()||!Ht$1(i,e,r))}else if(t.segments.length===e.length){if(!ye(t.segments,e)||!Ht$1(t.segments,e,r))return!1;for(let i in n.children)if(!t.children[i]||!Yi(t.children[i],n.children[i],r))return!1;return!0}else{let i=e.slice(0,t.segments.length),o=e.slice(t.segments.length);return!ye(t.segments,i)||!Ht$1(t.segments,i,r)||!t.children[p$1]?!1:Zi(t.children[p$1],n,o,r)}}function Ht$1(t,n,e){return n.every((r,i)=>Gi[e](t[i].parameters,r.parameters))}var j$1=class{root;queryParams;fragment;_queryParamMap;constructor(n=new y([],{}),e={},r=null){this.root=n,this.queryParams=e,this.fragment=r}get queryParamMap(){return this._queryParamMap??=Se(this.queryParams),this._queryParamMap}toString(){return Os.serialize(this)}};var y=class{segments;children;parent=null;constructor(n,e){this.segments=n,this.children=e,Object.values(e).forEach(r=>r.parent=this)}hasChildren(){return this.numberOfChildren>0}get numberOfChildren(){return Object.keys(this.children).length}toString(){return zt$1(this)}};var ge=class{path;parameters;_parameterMap;constructor(n,e){this.path=n,this.parameters=e}get parameterMap(){return this._parameterMap??=Se(this.parameters),this._parameterMap}toString(){return Xi(this)}};function Ts(t,n){return ye(t,n)&&t.every((e,r)=>ne$1(e.parameters,n[r].parameters))}function ye(t,n){return t.length!==n.length?!1:t.every((e,r)=>e.path===n[r].path)}function Fs(t,n){let e=[];return Object.entries(t.children).forEach(([r,i])=>{r===p$1&&(e=e.concat(n(i,r)))}),Object.entries(t.children).forEach(([r,i])=>{r!==p$1&&(e=e.concat(n(i,r)))}),e}var Be=(()=>{class t{static ɵfac=function(r){return new(r||t)};static ɵprov=st$2({token:t,factory:()=>new pe$1})}return t})();var pe$1=class{parse(n){let e=new ur$1(n);return new j$1(e.parseRootSegment(),e.parseQueryParams(),e.parseFragment())}serialize(n){return`${`/${rt$1(n.root,!0)}`}${Ps(n.queryParams)}${typeof n.fragment==`string`?`#${Ns(n.fragment)}`:``}`}};var Os=new pe$1;function zt$1(t){return t.segments.map(n=>Xi(n)).join(`/`)}function rt$1(t,n){if(!t.hasChildren())return zt$1(t);if(n){let e=t.children[p$1]?rt$1(t.children[p$1],!1):``,r=[];return Object.entries(t.children).forEach(([i,o])=>{i!==p$1&&r.push(`${i}:${rt$1(o,!1)}`)}),r.length>0?`${e}(${r.join(`//`)})`:e}else{let e=Fs(t,(r,i)=>i===p$1?[rt$1(t.children[p$1],!1)]:[`${i}:${rt$1(r,!1)}`]);return Object.keys(t.children).length===1&&t.children[p$1]!=null?`${zt$1(t)}/${e[0]}`:`${zt$1(t)}/(${e.join(`//`)})`}}function Ki$1(t){return encodeURIComponent(t).replace(/%40/g,`@`).replace(/%3A/gi,`:`).replace(/%24/g,`$`).replace(/%2C/gi,`,`)}function jt(t){return Ki$1(t).replace(/%3B/gi,`;`)}function Ns(t){return encodeURI(t)}function ar$1(t){return Ki$1(t).replace(/\(/g,`%28`).replace(/\)/g,`%29`).replace(/%26/gi,`&`)}function Vt(t){return decodeURIComponent(t)}function Ui(t){return Vt(t.replace(/\+/g,`%20`))}function Xi(t){return`${ar$1(t.path)}${Ls(t.parameters)}`}function Ls(t){return Object.entries(t).map(([n,e])=>`;${ar$1(n)}=${ar$1(e)}`).join(``)}function Ps(t){let n=Object.entries(t).map(([e,r])=>Array.isArray(r)?r.map(i=>`${jt(e)}=${jt(i)}`).join(`&`):`${jt(e)}=${jt(r)}`).filter(e=>e);return n.length?`?${n.join(`&`)}`:``}var Us=/^[^\/()?;#]+/;function tr$1(t){let n=t.match(Us);return n?n[0]:``}var xs=/^[^\/()?;=#]+/;function ks(t){let n=t.match(xs);return n?n[0]:``}var Bs=/^[^=?&#]+/;function js(t){let n=t.match(Bs);return n?n[0]:``}var $s=/^[^&#]+/;function Hs(t){let n=t.match($s);return n?n[0]:``}var ur$1=class{url;remaining;constructor(n){this.url=n,this.remaining=n}parseRootSegment(){for(;this.consumeOptional(`/`););return this.remaining===``||this.peekStartsWith(`?`)||this.peekStartsWith(`#`)?new y([],{}):new y([],this.parseChildren())}parseQueryParams(){let n={};if(this.consumeOptional(`?`))do this.parseQueryParam(n);while(this.consumeOptional(`&`));return n}parseFragment(){return this.consumeOptional(`#`)?decodeURIComponent(this.remaining):null}parseChildren(n=0){if(n>50)throw new E$1(4010,!1);if(this.remaining===``)return{};this.consumeOptional(`/`);let e=[];for(this.peekStartsWith(`(`)||e.push(this.parseSegment());this.peekStartsWith(`/`)&&!this.peekStartsWith(`//`)&&!this.peekStartsWith(`/(`);)this.capture(`/`),e.push(this.parseSegment());let r={};this.peekStartsWith(`/(`)&&(this.capture(`/`),r=this.parseParens(!0,n));let i={};return this.peekStartsWith(`(`)&&(i=this.parseParens(!1,n)),(e.length>0||Object.keys(r).length>0)&&(i[p$1]=new y(e,r)),i}parseSegment(){let n=tr$1(this.remaining);if(n===``&&this.peekStartsWith(`;`))throw new E$1(4009,!1);return this.capture(n),new ge(Vt(n),this.parseMatrixParams())}parseMatrixParams(){let n={};for(;this.consumeOptional(`;`);)this.parseParam(n);return n}parseParam(n){let e=ks(this.remaining);if(!e)return;this.capture(e);let r=``;if(this.consumeOptional(`=`)){let i=tr$1(this.remaining);i&&(r=i,this.capture(r))}n[Vt(e)]=Vt(r)}parseQueryParam(n){let e=js(this.remaining);if(!e)return;this.capture(e);let r=``;if(this.consumeOptional(`=`)){let s=Hs(this.remaining);s&&(r=s,this.capture(r))}let i=Ui(e),o=Ui(r);if(Object.hasOwn(n,i)){let s=n[i];Array.isArray(s)||(s=[s],n[i]=s),s.push(o)}else n[i]=o}parseParens(n,e){let r=Object.create(null);for(this.capture(`(`);!this.consumeOptional(`)`)&&this.remaining.length>0;){let i=tr$1(this.remaining),o=this.remaining[i.length];if(o!==`/`&&o!==`)`&&o!==`;`)throw new E$1(4010,!1);let s;i.indexOf(`:`)>-1?(s=i.slice(0,i.indexOf(`:`)),this.capture(s),this.capture(`:`)):n&&(s=p$1);let u=this.parseChildren(e+1);r[s??p$1]=Object.keys(u).length===1&&u[p$1]?u[p$1]:new y([],u),this.consumeOptional(`//`)}return r}peekStartsWith(n){return this.remaining.startsWith(n)}consumeOptional(n){return this.peekStartsWith(n)?(this.remaining=this.remaining.substring(n.length),!0):!1}capture(n){if(!this.consumeOptional(n))throw new E$1(4011,!1)}};function Qi(t){return t.segments.length>0?new y([],{[p$1]:t}):t}function Ji(t){let n=Object.create(null);for(let[r,i]of Object.entries(t.children)){let o=Ji(i);if(r===p$1&&o.segments.length===0&&o.hasChildren())for(let[s,u]of Object.entries(o.children))n[s]=u;else(o.segments.length>0||o.hasChildren())&&(n[r]=o)}return zs(new y(t.segments,n))}function zs(t){if(t.numberOfChildren===1&&t.children[p$1]){let n=t.children[p$1];return new y(t.segments.concat(n.segments),n.children)}return t}function me$1(t){return t instanceof j$1}function eo$1(t,n,e=null,r=null,i=new pe$1){return no(to$1(t),n,e,r,i)}function to$1(t){let n;function e(o){let s={};for(let a of o.children){let c=e(a);s[a.outlet]=c}let u=new y(o.url,s);return o===t&&(n=u),u}let i=Qi(e(t.root));return n??i}function no(t,n,e,r,i){let o=t;for(;o.parent;)o=o.parent;if(n.length===0)return nr$1(o,o,o,e,r,i);let s=Vs(n);if(s.toRoot())return nr$1(o,o,new y([],{}),e,r,i);let u=Gs(s,o,t),a=u.processChildren?ot$1(u.segmentGroup,u.index,s.commands):io$1(u.segmentGroup,u.index,s.commands);return nr$1(o,u.segmentGroup,a,e,r,i)}function qt$1(t){return typeof t==`object`&&t!=null&&!t.outlets&&!t.segmentPath}function ut$1(t){return typeof t==`object`&&t!=null&&t.outlets}function xi$1(t,n,e){t||=`ɵ`;let r=new j$1;return r.queryParams={[t]:n},e.parse(e.serialize(r)).queryParams[t]}function nr$1(t,n,e,r,i,o){let s={};for(let[c,l]of Object.entries(r??{}))s[c]=Array.isArray(l)?l.map(g=>xi$1(c,g,o)):xi$1(c,l,o);let u;t===n?u=e:u=ro$1(t,n,e);return new j$1(Qi(Ji(u)),s,i)}function ro$1(t,n,e){let r=Object.create(null);return Object.entries(t.children).forEach(([i,o])=>{o===n?r[i]=e:r[i]=ro$1(o,n,e)}),new y(t.segments,r)}var Wt=class{isAbsolute;numberOfDoubleDots;commands;constructor(n,e,r){if(this.isAbsolute=n,this.numberOfDoubleDots=e,this.commands=r,n&&r.length>0&&qt$1(r[0]))throw new E$1(4003,!1);let i=r.find(ut$1);if(i&&i!==As(r))throw new E$1(4004,!1)}toRoot(){return this.isAbsolute&&this.commands.length===1&&this.commands[0]==`/`}};function Vs(t){if(typeof t[0]==`string`&&t.length===1&&t[0]===`/`)return new Wt(!0,0,t);let n=0,e=!1,r=t.reduce((i,o,s)=>{if(typeof o==`object`&&o!=null){if(o.outlets){let u={};return Object.entries(o.outlets).forEach(([a,c])=>{u[a]=typeof c==`string`?c.split(`/`):c}),[...i,{outlets:u}]}if(o.segmentPath)return[...i,o.segmentPath]}return typeof o!=`string`?[...i,o]:s===0?(o.split(`/`).forEach((u,a)=>{a==0&&u===`.`||(a==0&&u===``?e=!0:u===`..`?n++:u!=``&&i.push(u))}),i):[...i,o]},[]);return new Wt(e,n,r)}var Oe$1=class{segmentGroup;processChildren;index;constructor(n,e,r){this.segmentGroup=n,this.processChildren=e,this.index=r}};function Gs(t,n,e){if(t.isAbsolute)return new Oe$1(n,!0,0);if(!e)return new Oe$1(n,!1,NaN);if(e.parent===null)return new Oe$1(e,!0,0);let r=qt$1(t.commands[0])?0:1;return qs(e,e.segments.length-1+r,t.numberOfDoubleDots)}function qs(t,n,e){let r=t,i=n,o=e;for(;o>i;){if(o-=i,r=r.parent,!r)throw new E$1(4005,!1);i=r.segments.length}return new Oe$1(r,!1,i-o)}function Ws(t){return ut$1(t[0])?t[0].outlets:{[p$1]:t}}function io$1(t,n,e){if(t??=new y([],{}),t.segments.length===0&&t.hasChildren())return ot$1(t,n,e);let r=Ys(t,n,e),i=e.slice(r.commandIndex);if(r.match&&r.pathIndex<t.segments.length){let o=new y(t.segments.slice(0,r.pathIndex),{});return o.children[p$1]=new y(t.segments.slice(r.pathIndex),t.children),ot$1(o,0,i)}else return r.match&&i.length===0?new y(t.segments,{}):r.match&&!t.hasChildren()?cr$1(t,n,e):r.match?ot$1(t,0,i):cr$1(t,n,e)}function ot$1(t,n,e){if(e.length===0)return new y(t.segments,{});{let r=Ws(e),i=Object.create(null);if(Object.keys(r).some(o=>o!==p$1)&&t.children[p$1]&&t.numberOfChildren===1&&t.children[p$1].segments.length===0){let o=ot$1(t.children[p$1],n,e);return new y(t.segments,o.children)}return Object.entries(r).forEach(([o,s])=>{typeof s==`string`&&(s=[s]),s!==null&&(i[o]=io$1(t.children[o],n,s))}),Object.entries(t.children).forEach(([o,s])=>{r[o]===void 0&&(i[o]=s)}),new y(t.segments,i)}}function Ys(t,n,e){let r=0,i=n,o={match:!1,pathIndex:0,commandIndex:0};for(;i<t.segments.length;){if(r>=e.length)return o;let s=t.segments[i],u=e[r];if(ut$1(u))break;let a=`${u}`,c=r<e.length-1?e[r+1]:null;if(i>0&&a===void 0)break;if(a&&c&&typeof c==`object`&&c.outlets===void 0){if(!Bi(a,c,s))return o;r+=2}else{if(!Bi(a,{},s))return o;r++}i++}return{match:!0,pathIndex:i,commandIndex:r}}function cr$1(t,n,e){let r=t.segments.slice(0,n),i=0;for(;i<e.length;){let o=e[i];if(ut$1(o))return new y(r,Zs(o.outlets));if(i===0&&qt$1(e[0])){let a=t.segments[n];r.push(new ge(a.path,ki$1(e[0]))),i++;continue}let s=ut$1(o)?o.outlets[p$1]:`${o}`,u=i<e.length-1?e[i+1]:null;s&&u&&qt$1(u)?(r.push(new ge(s,ki$1(u))),i+=2):(r.push(new ge(s,{})),i++)}return new y(r,{})}function Zs(t){let n={};return Object.entries(t).forEach(([e,r])=>{typeof r==`string`&&(r=[r]),r!==null&&(n[e]=cr$1(new y([],{}),0,r))}),n}function ki$1(t){let n={};return Object.entries(t).forEach(([e,r])=>n[e]=`${r}`),n}function Bi(t,n,e){return t==e.path&&ne$1(n,e.parameters)}var st$1=`imperative`;var I=(function(t){return t[t.NavigationStart=0]=`NavigationStart`,t[t.NavigationEnd=1]=`NavigationEnd`,t[t.NavigationCancel=2]=`NavigationCancel`,t[t.NavigationError=3]=`NavigationError`,t[t.RoutesRecognized=4]=`RoutesRecognized`,t[t.ResolveStart=5]=`ResolveStart`,t[t.ResolveEnd=6]=`ResolveEnd`,t[t.GuardsCheckStart=7]=`GuardsCheckStart`,t[t.GuardsCheckEnd=8]=`GuardsCheckEnd`,t[t.RouteConfigLoadStart=9]=`RouteConfigLoadStart`,t[t.RouteConfigLoadEnd=10]=`RouteConfigLoadEnd`,t[t.ChildActivationStart=11]=`ChildActivationStart`,t[t.ChildActivationEnd=12]=`ChildActivationEnd`,t[t.ActivationStart=13]=`ActivationStart`,t[t.ActivationEnd=14]=`ActivationEnd`,t[t.Scroll=15]=`Scroll`,t[t.NavigationSkipped=16]=`NavigationSkipped`,t})(I||{});var $=class{id;url;constructor(n,e){this.id=n,this.url=e}};var Ce=class extends ${type=I.NavigationStart;navigationTrigger;restoredState;constructor(n,e,r=`imperative`,i=null){super(n,e),this.navigationTrigger=r,this.restoredState=i}toString(){return`NavigationStart(id: ${this.id}, url: '${this.url}')`}};var re$1=class extends ${urlAfterRedirects;type=I.NavigationEnd;constructor(n,e,r){super(n,e),this.urlAfterRedirects=r}toString(){return`NavigationEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}')`}};var N$1=(function(t){return t[t.Redirect=0]=`Redirect`,t[t.SupersededByNewNavigation=1]=`SupersededByNewNavigation`,t[t.NoDataFromResolver=2]=`NoDataFromResolver`,t[t.GuardRejected=3]=`GuardRejected`,t[t.Aborted=4]=`Aborted`,t})(N$1||{});var ct$1=(function(t){return t[t.IgnoredSameUrlNavigation=0]=`IgnoredSameUrlNavigation`,t[t.IgnoredByUrlHandlingStrategy=1]=`IgnoredByUrlHandlingStrategy`,t})(ct$1||{});var Y$1=class extends ${reason;code;type=I.NavigationCancel;constructor(n,e,r,i){super(n,e),this.reason=r,this.code=i}toString(){return`NavigationCancel(id: ${this.id}, url: '${this.url}')`}};function oo$1(t){return t instanceof Y$1&&(t.code===N$1.Redirect||t.code===N$1.SupersededByNewNavigation)}var ue=class extends ${reason;code;type=I.NavigationSkipped;constructor(n,e,r,i){super(n,e),this.reason=r,this.code=i}};var we=class extends ${error;target;type=I.NavigationError;constructor(n,e,r,i){super(n,e),this.error=r,this.target=i}toString(){return`NavigationError(id: ${this.id}, url: '${this.url}', error: ${this.error})`}};var lt$1=class extends ${urlAfterRedirects;state;type=I.RoutesRecognized;constructor(n,e,r,i){super(n,e),this.urlAfterRedirects=r,this.state=i}toString(){return`RoutesRecognized(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var Yt$1=class extends ${urlAfterRedirects;state;type=I.GuardsCheckStart;constructor(n,e,r,i){super(n,e),this.urlAfterRedirects=r,this.state=i}toString(){return`GuardsCheckStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var Zt=class extends ${urlAfterRedirects;state;shouldActivate;type=I.GuardsCheckEnd;constructor(n,e,r,i,o){super(n,e),this.urlAfterRedirects=r,this.state=i,this.shouldActivate=o}toString(){return`GuardsCheckEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state}, shouldActivate: ${this.shouldActivate})`}};var Kt=class extends ${urlAfterRedirects;state;type=I.ResolveStart;constructor(n,e,r,i){super(n,e),this.urlAfterRedirects=r,this.state=i}toString(){return`ResolveStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var Xt=class extends ${urlAfterRedirects;state;type=I.ResolveEnd;constructor(n,e,r,i){super(n,e),this.urlAfterRedirects=r,this.state=i}toString(){return`ResolveEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var Qt$1=class{route;type=I.RouteConfigLoadStart;constructor(n){this.route=n}toString(){return`RouteConfigLoadStart(path: ${this.route.path})`}};var Jt=class{route;type=I.RouteConfigLoadEnd;constructor(n){this.route=n}toString(){return`RouteConfigLoadEnd(path: ${this.route.path})`}};var en=class{snapshot;type=I.ChildActivationStart;constructor(n){this.snapshot=n}toString(){return`ChildActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var tn=class{snapshot;type=I.ChildActivationEnd;constructor(n){this.snapshot=n}toString(){return`ChildActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var nn=class{snapshot;type=I.ActivationStart;constructor(n){this.snapshot=n}toString(){return`ActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var rn=class{snapshot;type=I.ActivationEnd;constructor(n){this.snapshot=n}toString(){return`ActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var Le=class{};var dt=class{};var Pe$1=class{url;navigationBehaviorOptions;constructor(n,e){this.url=n,this.navigationBehaviorOptions=e}};function Ks(t){return!(t instanceof Le)&&!(t instanceof Pe$1)&&!(t instanceof dt)}var on=class{rootInjector;outlet=null;route=null;children;attachRef=null;get injector(){return this.route?.snapshot._environmentInjector??this.rootInjector}constructor(n){this.rootInjector=n,this.children=new je$1(this.rootInjector)}};var je$1=(()=>{class t{rootInjector;contexts=new Map;constructor(e){this.rootInjector=e}onChildOutletCreated(e,r){let i=this.getOrCreateContext(e);i.outlet=r,this.contexts.set(e,i)}onChildOutletDestroyed(e){let r=this.getContext(e);r&&(r.outlet=null,r.attachRef=null)}onOutletDeactivated(){let e=this.contexts;return this.contexts=new Map,e}onOutletReAttached(e){this.contexts=e}getOrCreateContext(e){let r=this.getContext(e);return r||(r=new on(this.rootInjector),this.contexts.set(e,r)),r}getContext(e){return this.contexts.get(e)||null}static ɵfac=function(r){return new(r||t)(Q$2(ne$2))};static ɵprov=O$2({token:t,factory:t.ɵfac,providedIn:`root`})}return t})();var sn=class{_root;constructor(n){this._root=n}get root(){return this._root.value}parent(n){let e=this.pathFromRoot(n);return e.length>1?e[e.length-2]:null}children(n){let e=lr$1(n,this._root);return e?e.children.map(r=>r.value):[]}firstChild(n){let e=lr$1(n,this._root);return e&&e.children.length>0?e.children[0].value:null}siblings(n){let e=dr$1(n,this._root);return e.length<2?[]:e[e.length-2].children.map(i=>i.value).filter(i=>i!==n)}pathFromRoot(n){return dr$1(n,this._root).map(e=>e.value)}};function lr$1(t,n){if(t===n.value)return n;for(let e of n.children){let r=lr$1(t,e);if(r)return r}return null}function dr$1(t,n){if(t===n.value)return[n];for(let e of n.children){let r=dr$1(t,e);if(r.length)return r.unshift(n),r}return[]}var B$1=class{value;children;constructor(n,e){this.value=n,this.children=e}toString(){return`TreeNode(${this.value})`}};function Fe$1(t){let n={};return t&&t.children.forEach(e=>n[e.value.outlet]=e),n}var ht$1=class extends sn{snapshot;constructor(n,e){super(n),this.snapshot=e,Cr$1(this,n)}toString(){return this.snapshot.toString()}};function so$1(t,n){let e=Xs(t,n),r=new Rn([new ge(``,{})]),i=new Rn({}),o=new Rn({}),a=new ce$1(r,i,new Rn({}),new Rn(``),o,p$1,t,e.root);return a.snapshot=e.root,new ht$1(new B$1(a,[]),e)}function Xs(t,n){return new ft$1(``,new B$1(new Ue$1([],{},{},``,{},p$1,t,null,{},n),[]))}var ce$1=class{urlSubject;paramsSubject;queryParamsSubject;fragmentSubject;dataSubject;outlet;component;snapshot;_futureSnapshot;_routerState;_paramMap;_queryParamMap;title;url;params;queryParams;fragment;data;resources;_localInjector;pending;paramsSignal;queryParamsSignal;paramMapSignal;queryParamMapSignal;fragmentSignal;dataSignal;constructor(n,e,r,i,o,s,u,a){this.urlSubject=n,this.paramsSubject=e,this.queryParamsSubject=r,this.fragmentSubject=i,this.dataSubject=o,this.outlet=s,this.component=u,this._futureSnapshot=a,this.title=this.dataSubject?.pipe(X$2(c=>c[mt$1]))??ki$2(void 0),this.url=n,this.params=e,this.queryParams=r,this.fragment=i,this.data=o}get routeConfig(){return this._futureSnapshot.routeConfig}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=this.params.pipe(X$2(n=>Se(n))),this._paramMap}get queryParamMap(){return this._queryParamMap??=this.queryParams.pipe(X$2(n=>Se(n))),this._queryParamMap}toString(){return this.snapshot?this.snapshot.toString():`Future(${this._futureSnapshot})`}_setPending(n){this._futureSnapshot=n,this.pending?.set(!0)}};var Qs=`always`;function Sr$1(t,n,e){let r,{routeConfig:i}=t;return n!==null&&(e===`always`||i?.path===``||!n.component&&!n.routeConfig?.loadComponent)?r={params:k$2(k$2({},n.params),t.params),data:k$2(k$2({},n.data),t.data),resolve:k$2(k$2(k$2(k$2({},t.data),n.data),i?.data),t._resolvedData)}:r={params:k$2({},t.params),data:k$2({},t.data),resolve:k$2(k$2({},t.data),t._resolvedData??{})},i&&uo$1(i)&&(r.resolve[mt$1]=i.title),r}var Ue$1=class{url;params;queryParams;fragment;data;outlet;component;routeConfig;_resolve;_resolvedData;_routerState;_paramMap;_queryParamMap;_environmentInjector;resources;get title(){return this.data?.[mt$1]}constructor(n,e,r,i,o,s,u,a,c,l){this.url=n,this.params=e,this.queryParams=r,this.fragment=i,this.data=o,this.outlet=s,this.component=u,this.routeConfig=a,this._resolve=c,this._environmentInjector=l}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=Se(this.params),this._paramMap}get queryParamMap(){return this._queryParamMap??=Se(this.queryParams),this._queryParamMap}toString(){return`Route(url:'${this.url.map(r=>r.toString()).join(`/`)}', path:'${this.routeConfig?this.routeConfig.path:``}')`}};var ft$1=class extends sn{url;constructor(n,e){super(e),this.url=n,Cr$1(this,e)}toString(){return ao$1(this._root)}};function Cr$1(t,n){n.value._routerState=t,n.children.forEach(e=>Cr$1(t,e))}function ao$1(t){let n=t.children.length>0?` { ${t.children.map(ao$1).join(`, `)} } `:``;return`${t.value}${n}`}function rr$1(t){if(t.snapshot){let n=t.snapshot,e=t._futureSnapshot;t.snapshot=e,ne$1(n.queryParams,e.queryParams)||t.queryParamsSubject.next(e.queryParams),n.fragment!==e.fragment&&t.fragmentSubject.next(e.fragment),ne$1(n.params,e.params)||t.paramsSubject.next(e.params),bs(n.url,e.url)||t.urlSubject.next(e.url),ne$1(n.data,e.data)||t.dataSubject.next(e.data)}else t.snapshot=t._futureSnapshot,t.dataSubject.next(t._futureSnapshot.data)}function hr$1(t,n){let e=ne$1(t.params,n.params)&&Ts(t.url,n.url),r=!t.parent!=!n.parent;return e&&!r&&(!t.parent||hr$1(t.parent,n.parent))}function uo$1(t){return typeof t.title==`string`||t.title===null}var co$1=new _(``);var wr$1=(()=>{class t{activated=null;get activatedComponentRef(){return this.activated}_activatedRoute=null;name=p$1;activateEvents=new ke$1;deactivateEvents=new ke$1;attachEvents=new ke$1;detachEvents=new ke$1;routerOutletData=aP();parentContexts=g$1(je$1);location=g$1(fi$2);changeDetector=g$1(uP);inputBinder=g$1(vt$1,{optional:!0});supportsBindingToComponentInputs=!0;ngOnChanges(e){if(e.name){let{firstChange:r,previousValue:i}=e.name;if(r)return;this.isTrackedInParentContexts(i)&&(this.deactivate(),this.parentContexts.onChildOutletDestroyed(i)),this.initializeOutletWithName()}}ngOnDestroy(){this.isTrackedInParentContexts(this.name)&&this.parentContexts.onChildOutletDestroyed(this.name),this.inputBinder?.unsubscribeFromRouteData(this)}isTrackedInParentContexts(e){return this.parentContexts.getContext(e)?.outlet===this}ngOnInit(){this.initializeOutletWithName()}initializeOutletWithName(){if(this.parentContexts.onChildOutletCreated(this.name,this),this.activated)return;let e=this.parentContexts.getContext(this.name);e?.route&&(e.attachRef?this.attach(e.attachRef,e.route):this.activateWith(e.route,e.injector))}get isActivated(){return!!this.activated}get component(){if(!this.activated)throw new E$1(4012,!1);return this.activated.instance}get activatedRoute(){if(!this.activated)throw new E$1(4012,!1);return this._activatedRoute}get activatedRouteData(){return this._activatedRoute?this._activatedRoute.snapshot.data:{}}detach(){if(!this.activated)throw new E$1(4012,!1);this.location.detach();let e=this.activated;return this.activated=null,this._activatedRoute=null,this.detachEvents.emit(e.instance),e}attach(e,r){this.activated=e,this._activatedRoute=r,this.location.insert(e.hostView),this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),this.attachEvents.emit(e.instance)}deactivate(){if(this.activated){let e=this.component;this.activated.destroy(),this.activated=null,this._activatedRoute=null,this.deactivateEvents.emit(e)}}activateWith(e,r){if(this.isActivated)throw new E$1(4013,!1);this._activatedRoute=e;let i=this.location,s=e.snapshot.component,u=this.parentContexts.getOrCreateContext(this.name).children,a=new fr$1(e,u,i.injector,this.routerOutletData);this.activated=i.createComponent(s,{index:i.length,injector:a,environmentInjector:r}),this.changeDetector.markForCheck(),this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),this.activateEvents.emit(this.activated.instance)}static ɵfac=function(r){return new(r||t)};static ɵdir=Lv({type:t,selectors:[[`router-outlet`]],inputs:{name:`name`,routerOutletData:[1,`routerOutletData`]},outputs:{activateEvents:`activate`,deactivateEvents:`deactivate`,attachEvents:`attach`,detachEvents:`detach`},exportAs:[`outlet`],features:[Ng]})}return t})();var fr$1=class{route;childContexts;parent;outletData;constructor(n,e,r,i){this.route=n,this.childContexts=e,this.parent=r,this.outletData=i}get(n,e){return n===ce$1?this.route:n===je$1?this.childContexts:n===co$1?this.outletData:this.parent.get(n,e)}};var vt$1=new _(``);var lo$1=(()=>{class t{options;feature;outletDataSubscriptions=new Map;outletSeenKeys=new Map;outletEffects=new Map;constructor(e,r=null){this.options=e,this.feature=r,this.options.queryParams??=!0}bindActivatedRouteToOutletComponent(e,r){this.unsubscribeFromRouteData(e),this.subscribeToRouteData(e,r)}unsubscribeFromRouteData(e){this.outletDataSubscriptions.get(e)?.unsubscribe(),this.outletDataSubscriptions.delete(e),this.outletSeenKeys.delete(e),this.outletEffects.get(e)?.forEach(r=>r.destroy()),this.outletEffects.delete(e)}subscribeToRouteData(e,r){let{activatedRoute:i}=e,o=[],s=[];if(this.feature?.createResourceOutletBindingEffects&&e.activatedComponentRef){let{handledKeys:a,createdEffects:c}=this.feature.createResourceOutletBindingEffects(e.activatedComponentRef,i,r);o.push(...c),s=a}o.length>0&&this.outletEffects.set(e,o);let u=vh([this.options.queryParams?i.queryParams:ki$2({}),i.params,i.data]).pipe(Fi$1(([a,c,l],g)=>(l=k$2(k$2(k$2(k$2({},a),c),l),i.resources||{}),g===0?ki$2(l):Promise.resolve(l)))).subscribe(a=>{if(!e.isActivated||!e.activatedComponentRef||e.activatedRoute!==i||i.component===null){this.unsubscribeFromRouteData(e);return}let c=pP(i.component);if(!c){this.unsubscribeFromRouteData(e);return}let l=this.outletSeenKeys.get(e);l||(l=new Set,this.outletSeenKeys.set(e,l));for(let h of Object.keys(a))l.add(h);let g=this.options.unmatchedInputBehavior??`alwaysUndefined`;for(let{templateName:h}of c.inputs){if(s.includes(h))continue;let S=a[h];(S!==void 0||g===`alwaysUndefined`||l.has(h))&&e.activatedComponentRef.setInput(h,S)}});this.outletDataSubscriptions.set(e,u)}static ɵfac=function(r){zy()};static ɵprov=O$2({token:t,factory:t.ɵfac})}return t})();var Er=(()=>{class t{static ɵfac=function(r){return new(r||t)};static ɵcmp=Av({type:t,selectors:[[`ng-component`]],exportAs:[`emptyRouterOutlet`],decls:1,vars:0,template:function(r,i){r&1&&zf(0,`router-outlet`)},dependencies:[wr$1],encapsulation:2,changeDetection:1})}return t})();function Rr$1(t){let n=t.children&&t.children.map(Rr$1),e=n?V$1(k$2({},t),{children:n}):k$2({},t);return!e.component&&!e.loadComponent&&(n||e.loadChildren)&&e.outlet&&e.outlet!==p$1&&(e.component=Er),e}function Js(t,n,e){let r=new Set;return{newlyCreatedRoutes:r,state:new ht$1(gt$1(t,n._root,e?e._root:void 0,r),n)}}function gt$1(t,n,e,r){if(e&&t.shouldReuseRoute(n.value,e.value.snapshot)){let i=e.value;i._setPending(n.value);return new B$1(i,ea(t,n,e,r))}else{if(t.shouldAttach(n.value)){let s=t.retrieve(n.value);if(s!==null){let u=s.route;return u.value._setPending(n.value),u.children=n.children.map(a=>gt$1(t,a,void 0,r)),u}}let i=ta(n.value);i._setPending(n.value),r.add(i);return new B$1(i,n.children.map(s=>gt$1(t,s,void 0,r)))}}function ea(t,n,e,r){return n.children.map(i=>{for(let o of e.children)if(t.shouldReuseRoute(i.value,o.value.snapshot))return gt$1(t,i,o,r);return gt$1(t,i,void 0,r)})}function ta(t){return new ce$1(new Rn(t.url),new Rn(t.params),new Rn(t.queryParams),new Rn(t.fragment),new Rn(t.data),t.outlet,t.component,t)}var xe=class{redirectTo;navigationBehaviorOptions;constructor(n,e){this.redirectTo=n,this.navigationBehaviorOptions=e}};var ho$1=`ngNavigationCancelingError`;function an(t,n){let{redirectTo:e,navigationBehaviorOptions:r}=me$1(n)?{redirectTo:n,navigationBehaviorOptions:void 0}:n,i=fo$1(!1,N$1.Redirect);return i.url=e,i.navigationBehaviorOptions=r,i}function fo$1(t,n){let e=new Error(`NavigationCancelingError: ${t||``}`);return e[ho$1]=!0,e.cancellationCode=n,e}function na(t){return go$1(t)&&me$1(t.url)}function go$1(t){return!!t&&t[ho$1]}var gr$1=class{routeReuseStrategy;futureState;currState;forwardEvent;inputBindingEnabled;constructor(n,e,r,i,o){this.routeReuseStrategy=n,this.futureState=e,this.currState=r,this.forwardEvent=i,this.inputBindingEnabled=o}activate(n){let e=this.futureState._root,r=this.currState?this.currState._root:null;this.deactivateChildRoutes(e,r,n),rr$1(this.futureState.root),this.activateChildRoutes(e,r,n)}deactivateChildRoutes(n,e,r){let i=Fe$1(e);n.children.forEach(o=>{let s=o.value.outlet;this.deactivateRoutes(o,i[s],r),delete i[s]}),Object.values(i).forEach(o=>{this.deactivateRouteAndItsChildren(o,r)})}deactivateRoutes(n,e,r){let i=n.value,o=e?e.value:null;if(i===o)if(i.component){let s=r.getContext(i.outlet);s&&this.deactivateChildRoutes(n,e,s.children)}else this.deactivateChildRoutes(n,e,r);else o&&this.deactivateRouteAndItsChildren(e,r)}deactivateRouteAndItsChildren(n,e){n.value.component&&this.routeReuseStrategy.shouldDetach(n.value.snapshot)?this.detachAndStoreRouteSubtree(n,e):this.deactivateRouteAndOutlet(n,e)}detachAndStoreRouteSubtree(n,e){let r=e.getContext(n.value.outlet),i=r&&n.value.component?r.children:e,o=Fe$1(n);for(let s of Object.values(o))this.deactivateRouteAndItsChildren(s,i);if(r&&r.outlet){let s=r.outlet.detach(),u=r.children.onOutletDeactivated();this.routeReuseStrategy.store(n.value.snapshot,{componentRef:s,route:n,contexts:u})}}deactivateRouteAndOutlet(n,e){let r=e.getContext(n.value.outlet),i=r&&n.value.component?r.children:e,o=Fe$1(n);for(let s of Object.values(o))this.deactivateRouteAndItsChildren(s,i);r&&(r.outlet&&(r.outlet.deactivate(),r.children.onOutletDeactivated()),r.attachRef=null,r.route=null),n.value._localInjector?.destroy()}activateChildRoutes(n,e,r){let i=Fe$1(e);n.children.forEach(o=>{this.activateRoutes(o,i[o.value.outlet],r),this.forwardEvent(new rn(o.value.snapshot))}),n.children.length&&this.forwardEvent(new tn(n.value.snapshot))}activateRoutes(n,e,r){let i=n.value,o=e?e.value:null;if(rr$1(i),i===o)if(i.component){let s=r.getOrCreateContext(i.outlet);this.activateChildRoutes(n,e,s.children)}else this.activateChildRoutes(n,e,r);else if(i.component){let s=r.getOrCreateContext(i.outlet);if(this.routeReuseStrategy.shouldAttach(i.snapshot)){let u=this.routeReuseStrategy.retrieve(i.snapshot);this.routeReuseStrategy.store(i.snapshot,null),s.children.onOutletReAttached(u.contexts),s.attachRef=u.componentRef,s.route=u.route.value,s.outlet&&s.outlet.attach(u.componentRef,u.route.value),rr$1(u.route.value),this.activateChildRoutes(n,null,s.children)}else s.attachRef=null,s.route=i,s.outlet&&s.outlet.activateWith(i,s.injector),this.activateChildRoutes(n,null,s.children)}else this.activateChildRoutes(n,null,r)}};var un=class{path;route;constructor(n){this.path=n,this.route=this.path[this.path.length-1]}};var Ne$1=class{component;route;constructor(n,e){this.component=n,this.route=e}};function ra(t,n,e){let r=t._root;return it$1(r,n?n._root:null,e,[r.value])}function ia(t){let n=t.routeConfig?t.routeConfig.canActivateChild:null;return!n||n.length===0?null:{node:t,guards:n}}function $e(t,n){let e=Symbol(),r=n.get(t,e);return r===e?typeof t==`function`&&!kh(t)?t:n.get(t):r}function it$1(t,n,e,r,i={canDeactivateChecks:[],canActivateChecks:[]}){let o=Fe$1(n);return t.children.forEach(s=>{oa(s,o[s.value.outlet],e,r.concat([s.value]),i),delete o[s.value.outlet]}),Object.entries(o).forEach(([s,u])=>at$1(u,e.getContext(s),e,i)),i}function oa(t,n,e,r,i={canDeactivateChecks:[],canActivateChecks:[]}){let o=t.value,s=n?n.value:null,u=e?e.getContext(t.value.outlet):null;if(s&&o.routeConfig===s.routeConfig){let a=sa(s,o,o.routeConfig.runGuardsAndResolvers);a?i.canActivateChecks.push(new un(r)):(o.data=s.data,o._resolvedData=s._resolvedData),o.component?it$1(t,n,u?u.children:null,r,i):it$1(t,n,e,r,i),a&&u&&u.outlet&&u.outlet.isActivated&&i.canDeactivateChecks.push(new Ne$1(u.outlet.component,s))}else s&&at$1(n,u,e,i),i.canActivateChecks.push(new un(r)),o.component?it$1(t,null,u?u.children:null,r,i):it$1(t,null,e,r,i);return i}function sa(t,n,e){if(typeof e==`function`)return an$1(n._environmentInjector,()=>e(t,n));switch(e){case`pathParamsChange`:return!ye(t.url,n.url);case`pathParamsOrQueryParamsChange`:return!ye(t.url,n.url)||!ne$1(t.queryParams,n.queryParams);case`always`:return!0;case`paramsOrQueryParamsChange`:return!hr$1(t,n)||!ne$1(t.queryParams,n.queryParams);default:return!hr$1(t,n)}}function at$1(t,n,e,r){let i=Fe$1(t),o=t.value;Object.entries(i).forEach(([s,u])=>{o.component?n?at$1(u,n.children.getContext(s),n.children,r):at$1(u,null,null,r):at$1(u,e?e.getContext(s):null,e,r)}),o.component?n&&n.outlet&&n.outlet.isActivated?r.canDeactivateChecks.push(new Ne$1(n.outlet.component,o)):r.canDeactivateChecks.push(new Ne$1(null,o)):r.canDeactivateChecks.push(new Ne$1(null,o))}function Dt$1(t){return typeof t==`function`}function aa(t){return typeof t==`boolean`}function ua(t){return t&&Dt$1(t.canLoad)}function ca(t){return t&&Dt$1(t.canActivate)}function la(t){return t&&Dt$1(t.canActivateChild)}function da(t){return t&&Dt$1(t.canDeactivate)}function ha(t){return t&&Dt$1(t.canMatch)}function po$1(t){return t instanceof On||t?.name===`EmptyError`}var $t=Symbol(`INITIAL_VALUE`);function ke(){return Fi$1(t=>vh(t.map(n=>n.pipe(Vi$1(1),al($t)))).pipe(X$2(n=>{for(let e of n)if(e!==!0){if(e===$t)return $t;if(e===!1||fa(e))return e}return!0}),Yt$2(n=>n!==$t),Vi$1(1)))}function fa(t){return me$1(t)||t instanceof xe}function mo$1(t){return t.aborted?ki$2(void 0).pipe(Vi$1(1)):new M(n=>{let e=()=>{n.next(),n.complete()};return t.addEventListener(`abort`,e),()=>t.removeEventListener(`abort`,e)})}function vo$1(t){return Th(mo$1(t))}function ga(t){return ht$2(n=>{let{targetSnapshot:e,currentSnapshot:r,guards:{canActivateChecks:i,canDeactivateChecks:o}}=n;return o.length===0&&i.length===0?ki$2(V$1(k$2({},n),{guardsResult:!0})):pa(o,e,r).pipe(ht$2(s=>s&&aa(s)?ma(e,i,t):ki$2(s)),X$2(s=>V$1(k$2({},n),{guardsResult:s})))})}function pa(t,n,e){return Ge$1(t).pipe(ht$2(r=>Ca(r.component,r.route,e,n)),bh(r=>r!==!0,!0))}function ma(t,n,e){return Ge$1(n).pipe(ji$1(r=>Yr$1(Da(r.route.parent,e),va(r.route,e),Sa(t,r.path),ya(t,r.route))),bh(r=>r!==!0,!0))}function va(t,n){return t!==null&&n&&n(new nn(t)),ki$2(!0)}function Da(t,n){return t!==null&&n&&n(new en(t)),ki$2(!0)}function ya(t,n){let e=n.routeConfig?n.routeConfig.canActivate:null;if(!e||e.length===0)return ki$2(!0);return ki$2(e.map(i=>Ih(()=>{let o=n._environmentInjector,s=$e(i,o);return Ee(ca(s)?s.canActivate(n,t):an$1(o,()=>s(n,t))).pipe(bh())}))).pipe(ke())}function Sa(t,n){let e=n[n.length-1];return ki$2(n.slice(0,n.length-1).reverse().map(o=>ia(o)).filter(o=>o!==null).map(o=>Ih(()=>{return ki$2(o.guards.map(u=>{let a=o.node._environmentInjector,c=$e(u,a);return Ee(la(c)?c.canActivateChild(e,t):an$1(a,()=>c(e,t))).pipe(bh())})).pipe(ke())}))).pipe(ke())}function Ca(t,n,e,r){let i=n&&n.routeConfig?n.routeConfig.canDeactivate:null;if(!i||i.length===0)return ki$2(!0);return ki$2(i.map(s=>{let u=n._environmentInjector,a=$e(s,u);return Ee(da(a)?a.canDeactivate(t,n,e,r):an$1(u,()=>a(t,n,e,r))).pipe(bh())})).pipe(ke())}function wa(t,n,e,r,i){let o=n.canLoad;if(o===void 0||o.length===0)return ki$2(!0);return ki$2(o.map(u=>{let a=$e(u,t),l=Ee(ua(a)?a.canLoad(n,e):an$1(t,()=>a(n,e)));return i?l.pipe(vo$1(i)):l})).pipe(ke(),Do$1(r))}function Do$1(t){return Yp(Kc(n=>{if(typeof n!=`boolean`)throw an(t,n)}),X$2(n=>n===!0))}function Ea(t,n,e,r,i,o){let s=n.canMatch;if(!s||s.length===0)return ki$2(!0);return ki$2(s.map(a=>{let c=$e(a,t);return Ee(ha(c)?c.canMatch(n,e,i):an$1(t,()=>c(n,e,i))).pipe(vo$1(o))})).pipe(ke(),Do$1(r))}var ae$1=class t extends Error{segmentGroup;constructor(n){super(),this.segmentGroup=n||null,Object.setPrototypeOf(this,t.prototype)}};var pt=class t extends Error{urlTree;constructor(n){super(),this.urlTree=n,Object.setPrototypeOf(this,t.prototype)}};function Ra(t){throw new E$1(4e3,!1)}function ba(t){throw fo$1(!1,N$1.GuardRejected)}var pr$1=class{urlSerializer;urlTree;constructor(n,e){this.urlSerializer=n,this.urlTree=e}async lineralizeSegments(n,e){let r=[],i=e.root;for(;;){if(r=r.concat(i.segments),i.numberOfChildren===0)return r;if(i.numberOfChildren>1||!i.children[p$1])throw Ra(`${n.redirectTo}`);i=i.children[p$1]}}async applyRedirectCommands(n,e,r,i,o){let s=await Aa(e,i,o);if(s instanceof j$1)throw new pt(s);let u=this.applyRedirectCreateUrlTree(s,this.urlSerializer.parse(s),n,r);if(s[0]===`/`)throw new pt(u);return u}applyRedirectCreateUrlTree(n,e,r,i){return new j$1(this.createSegmentGroup(n,e.root,r,i),this.createQueryParams(e.queryParams,this.urlTree.queryParams),e.fragment)}createQueryParams(n,e){let r={};return Object.entries(n).forEach(([i,o])=>{if(typeof o==`string`&&o[0]===`:`){let u=o.substring(1);r[i]=e[u]}else r[i]=o}),r}createSegmentGroup(n,e,r,i){let o=this.createSegments(n,e.segments,r,i),s=Object.create(null);return Object.entries(e.children).forEach(([u,a])=>{s[u]=this.createSegmentGroup(n,a,r,i)}),new y(o,s)}createSegments(n,e,r,i){return e.map(o=>o.path[0]===`:`?this.findPosParam(n,o,i):this.findOrReturn(o,r))}findPosParam(n,e,r){let i=r[e.path.substring(1)];if(!i)throw new E$1(4001,!1);return i}findOrReturn(n,e){let r=0;for(let i of e){if(i.path===n.path)return e.splice(r),i;r++}return n}};function Aa(t,n,e){if(typeof t==`string`)return Promise.resolve(t);let r=t;return Gt(Ee(an$1(e,()=>r(n))))}function _a(t,n){return t.providers&&!t._injector&&(t._injector=Ff(t.providers,n,`Route: ${t.path}`)),t._injector??n}function Q$1(t){return t.outlet||p$1}function Ma(t,n){let e=t.filter(r=>Q$1(r)===n);return e.push(...t.filter(r=>Q$1(r)!==n)),e}var mr$1={matched:!1,consumedSegments:[],remainingSegments:[],parameters:{},positionalParamSegments:{}};function yo$1(t){return{routeConfig:t.routeConfig,url:t.url,params:t.params,queryParams:t.queryParams,fragment:t.fragment,data:t.data,outlet:t.outlet,title:t.title,paramMap:t.paramMap,queryParamMap:t.queryParamMap}}function Ia(t,n,e,r,i,o,s){let u=So$1(t,n,e);if(!u.matched)return ki$2(u);let a=yo$1(o(u));return r=_a(n,r),Ea(r,n,e,i,a,s).pipe(X$2(c=>c===!0?u:k$2({},mr$1)))}function So$1(t,n,e){if(n.path===``)return n.pathMatch===`full`&&(t.hasChildren()||e.length>0)?k$2({},mr$1):{matched:!0,consumedSegments:[],remainingSegments:e,parameters:{},positionalParamSegments:{}};let i=(n.matcher||Hi)(e,t,n);if(!i)return k$2({},mr$1);let o={};Object.entries(i.posParams??{}).forEach(([u,a])=>{o[u]=a.path});let s=i.consumed.length>0?k$2(k$2({},o),i.consumed[i.consumed.length-1].parameters):o;return{matched:!0,consumedSegments:i.consumed,remainingSegments:e.slice(i.consumed.length),parameters:s,positionalParamSegments:i.posParams??{}}}function ji(t,n,e,r,i){return e.length>0&&Oa(t,e,r,i)?{segmentGroup:new y(n,Fa(r,new y(e,t.children))),slicedSegments:[]}:e.length===0&&Na(t,e,r)?{segmentGroup:new y(t.segments,Ta(t,e,r,t.children)),slicedSegments:e}:{segmentGroup:new y(t.segments,t.children),slicedSegments:e}}function Ta(t,n,e,r){let i={};for(let o of e)if(ln(t,n,o)&&!r[Q$1(o)]){let s=new y([],{});i[Q$1(o)]=s}return k$2(k$2({},r),i)}function Fa(t,n){let e={};e[p$1]=n;for(let r of t)if(r.path===``&&Q$1(r)!==p$1){let i=new y([],{});e[Q$1(r)]=i}return e}function Oa(t,n,e,r){return e.some(i=>!ln(t,n,i)||!(Q$1(i)!==p$1)?!1:!(r!==void 0&&Q$1(i)===r))}function Na(t,n,e){return e.some(r=>ln(t,n,r))}function ln(t,n,e){return(t.hasChildren()||n.length>0)&&e.pathMatch===`full`?!1:e.path===``}function La(t,n,e){return n.length===0&&!t.children[e]}var vr$1=class{};async function Pa(t,n,e,r,i,o,s,u){return new Dr$1(t,n,e,r,i,s,o,u).recognize()}var Ua=31;var Dr$1=class{injector;configLoader;rootComponentType;config;urlTree;paramsInheritanceStrategy;urlSerializer;abortSignal;applyRedirects;absoluteRedirectCount=0;allowRedirects=!0;constructor(n,e,r,i,o,s,u,a){this.injector=n,this.configLoader=e,this.rootComponentType=r,this.config=i,this.urlTree=o,this.paramsInheritanceStrategy=s,this.urlSerializer=u,this.abortSignal=a,this.applyRedirects=new pr$1(this.urlSerializer,this.urlTree)}noMatchError(n){return new E$1(4002,`'${n.segmentGroup}'`)}async recognize(){let n=ji(this.urlTree.root,[],[],this.config).segmentGroup,{children:e,rootSnapshot:r}=await this.match(n),o=new ft$1(``,new B$1(r,e)),s=eo$1(r,[],this.urlTree.queryParams,this.urlTree.fragment);return s.queryParams=this.urlTree.queryParams,o.url=this.urlSerializer.serialize(s),{state:o,tree:s}}async match(n){let e=new Ue$1([],Object.freeze({}),Object.freeze(k$2({},this.urlTree.queryParams)),this.urlTree.fragment,Object.freeze({}),p$1,this.rootComponentType,null,{},this.injector);try{return{children:await this.processSegmentGroup(this.injector,this.config,n,p$1,e),rootSnapshot:e}}catch(r){if(r instanceof pt)return this.urlTree=r.urlTree,this.match(r.urlTree.root);throw r instanceof ae$1?this.noMatchError(r):r}}async processSegmentGroup(n,e,r,i,o){if(r.segments.length===0&&r.hasChildren())return this.processChildren(n,e,r,o);let s=await this.processSegment(n,e,r,r.segments,i,!0,o);return s instanceof B$1?[s]:[]}async processChildren(n,e,r,i){let o=[];for(let a of Object.keys(r.children))a===`primary`?o.unshift(a):o.push(a);let s=[];for(let a of o){let c=r.children[a],l=Ma(e,a),g=await this.processSegmentGroup(n,l,c,a,i);s.push(...g)}let u=Co$1(s);return xa(u),u}async processSegment(n,e,r,i,o,s,u){for(let a of e)try{return await this.processSegmentAgainstRoute(a._injector??n,e,a,r,i,o,s,u)}catch(c){if(c instanceof ae$1||po$1(c))continue;throw c}if(La(r,i,o))return new vr$1;throw new ae$1(r)}async processSegmentAgainstRoute(n,e,r,i,o,s,u,a){if(Q$1(r)!==s&&(s===p$1||!ln(i,o,r)))throw new ae$1(i);if(r.redirectTo===void 0)return this.matchSegmentAgainstRoute(n,i,r,o,s,a);if(this.allowRedirects&&u)return this.expandSegmentAgainstRouteUsingRedirect(n,i,e,r,o,s,a);throw new ae$1(i)}async expandSegmentAgainstRouteUsingRedirect(n,e,r,i,o,s,u){let{matched:a,parameters:c,consumedSegments:l,positionalParamSegments:g,remainingSegments:h}=So$1(e,i,o);if(!a)throw new ae$1(e);typeof i.redirectTo==`string`&&i.redirectTo[0]===`/`&&(this.absoluteRedirectCount++,this.absoluteRedirectCount>Ua&&(this.allowRedirects=!1));let S=this.createSnapshot(n,i,o,c,u);if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let T=await this.applyRedirects.applyRedirectCommands(l,i.redirectTo,g,yo$1(S),n),J=await this.applyRedirects.lineralizeSegments(i,T);return this.processSegment(n,r,e,J.concat(h),s,!1,u)}createSnapshot(n,e,r,i,o){let s=new Ue$1(r,i,Object.freeze(k$2({},this.urlTree.queryParams)),this.urlTree.fragment,Ba(e),Q$1(e),e.component??e._loadedComponent??null,e,ja(e),n),u=Sr$1(s,o,this.paramsInheritanceStrategy);return s.params=Object.freeze(u.params),s.data=Object.freeze(u.data),s}async matchSegmentAgainstRoute(n,e,r,i,o,s){if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let u=ve=>this.createSnapshot(n,r,ve.consumedSegments,ve.parameters,s),a=await Gt(Ia(e,r,i,n,this.urlSerializer,u,this.abortSignal));if(r.path===`**`&&(e.children={}),!a?.matched)throw new ae$1(e);n=r._injector??n;let{routes:c}=await this.getChildConfig(n,r,i),l=r._loadedInjector??n,{parameters:g,consumedSegments:h,remainingSegments:S}=a,T=this.createSnapshot(n,r,h,g,s),{segmentGroup:J,slicedSegments:le}=ji(e,h,S,c,o);if(le.length===0&&J.hasChildren())return new B$1(T,await this.processChildren(l,c,J,T));if(c.length===0&&le.length===0)return new B$1(T,[]);let fn=Q$1(r)===o,St=await this.processSegment(l,c,J,le,fn?p$1:o,!0,T);return new B$1(T,St instanceof B$1?[St]:[])}async getChildConfig(n,e,r){if(e.children)return{routes:e.children,injector:n};if(e.loadChildren){if(e._loadedRoutes!==void 0){let o=e._loadedNgModuleFactory;return o&&!e._loadedInjector&&(e._loadedInjector=o.create(n).injector),{routes:e._loadedRoutes,injector:e._loadedInjector}}if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);if(await Gt(wa(n,e,r,this.urlSerializer,this.abortSignal))){let o=await this.configLoader.loadChildren(n,e);return e._loadedRoutes=o.routes,e._loadedInjector=o.injector,e._loadedNgModuleFactory=o.factory,o}throw ba(e)}return{routes:[],injector:n}}};function xa(t){t.sort((n,e)=>n.value.outlet===p$1?-1:e.value.outlet===p$1?1:n.value.outlet.localeCompare(e.value.outlet))}function ka(t){let n=t.value.routeConfig;return n&&n.path===``}function Co$1(t){let n=[],e=new Set;for(let r of t){if(!ka(r)){n.push(r);continue}let i=n.find(o=>r.value.routeConfig===o.value.routeConfig);i!==void 0?(i.children.push(...r.children),e.add(i)):n.push(r)}for(let r of e){let i=Co$1(r.children);n.push(new B$1(r.value,i))}return n.filter(r=>!e.has(r))}function Ba(t){return t.data||{}}function ja(t){return t.resolve||{}}function $a(t,n,e,r,i,o,s){return ht$2(async u=>{let{state:a,tree:c}=await Pa(t,n,e,r,u.extractedUrl,i,o,s);return V$1(k$2({},u),{targetSnapshot:a,urlAfterRedirects:c})})}function Ha(t){return ht$2(n=>{let{targetSnapshot:e,guards:{canActivateChecks:r}}=n;if(!r.length)return ki$2(n);let i=new Set(r.map(u=>u.route)),o=new Set;for(let u of i)if(!o.has(u))for(let a of wo$1(u))o.add(a);let s=0;return Ge$1(o).pipe(ji$1(u=>i.has(u)?za(u,e,t):(u.data=Sr$1(u,u.parent,t).resolve,ki$2(void 0))),Kc(()=>s++),wh(1),ht$2(u=>s===o.size?ki$2(n):An))})}function wo$1(t){return[t,...t.children.map(e=>wo$1(e)).flat()]}function za(t,n,e){let r=t.routeConfig,i=t._resolve;return r?.title!==void 0&&!uo$1(r)&&(i[mt$1]=r.title),Ih(()=>(t.data=Sr$1(t,t.parent,e).resolve,Va(i,t,n).pipe(X$2(o=>(t._resolvedData=o,t.data=k$2(k$2({},t.data),o),null)))))}function Va(t,n,e){let r=or$1(t);if(r.length===0)return ki$2({});let i={};return Ge$1(r).pipe(ht$2(o=>Ga(t[o],n,e).pipe(bh(),Kc(s=>{if(s instanceof xe)throw an(new pe$1,s);i[o]=s}))),wh(1),X$2(()=>i),Pi$1(o=>po$1(o)?An:mh(o)))}function Ga(t,n,e){let r=n._environmentInjector,i=$e(t,r);return Ee(i.resolve?i.resolve(n,e):an$1(r,()=>i(n,e)))}var br$1=new _(``);function yr$1(t){return Fi$1(n=>{let e=t(n);return e?Ge$1(e).pipe(X$2(()=>n)):ki$2(n)})}var Ar$1=(()=>{class t{buildTitle(e){let r,i=e.root;for(;i!==void 0;)r=this.getResolvedTitleForRoute(i)??r,i=i.children.find(o=>o.outlet===p$1);return r}getResolvedTitleForRoute(e){return e.data[mt$1]}static ɵfac=function(r){return new(r||t)};static ɵprov=st$2({token:t,factory:()=>g$1(Eo$1)})}return t})();var Eo$1=(()=>{class t extends Ar$1{title;constructor(e){super(),this.title=e}updateTitle(e){let r=this.buildTitle(e);r!==void 0&&this.title.setTitle(r)}static ɵfac=function(r){return new(r||t)(Q$2(Li))};static ɵprov=O$2({token:t,factory:t.ɵfac,providedIn:`root`})}return t})();var He$1=new _(``,{factory:()=>({})});var yt$1=new _(``);var Ro$1=(()=>{class t{componentLoaders=new WeakMap;childrenLoaders=new WeakMap;onLoadStartListener;onLoadEndListener;compiler=g$1(YE);async loadComponent(e,r){if(this.componentLoaders.get(r))return this.componentLoaders.get(r);if(r._loadedComponent)return Promise.resolve(r._loadedComponent);this.onLoadStartListener&&this.onLoadStartListener(r);let i=(async()=>{try{let s=await Ao$1(iP(await Vi(an$1(e,()=>r.loadComponent()))));return this.onLoadEndListener&&this.onLoadEndListener(r),r._loadedComponent=s,s}finally{this.componentLoaders.delete(r)}})();return this.componentLoaders.set(r,i),i}loadChildren(e,r){if(this.childrenLoaders.get(r))return this.childrenLoaders.get(r);if(r._loadedRoutes)return Promise.resolve({routes:r._loadedRoutes,injector:r._loadedInjector});this.onLoadStartListener&&this.onLoadStartListener(r);let i=(async()=>{try{let o=await bo$1(r,this.compiler,e,this.onLoadEndListener);return r._loadedRoutes=o.routes,r._loadedInjector=o.injector,r._loadedNgModuleFactory=o.factory,o}finally{this.childrenLoaders.delete(r)}})();return this.childrenLoaders.set(r,i),i}static ɵfac=function(r){return new(r||t)};static ɵprov=st$2({token:t,factory:t.ɵfac})}return t})();async function bo$1(t,n,e,r){let o=await Ao$1(iP(await Vi(an$1(e,()=>t.loadChildren())))),s;o instanceof Lf||Array.isArray(o)?s=o:s=await n.compileModuleAsync(o),r&&r(t);let u,a,l;return Array.isArray(s)?a=s:(u=s.create(e).injector,l=s,a=u.get(yt$1,[],{optional:!0,self:!0}).flat()),{routes:a.map(Rr$1),injector:u,factory:l}}async function Ao$1(t){return t}var dn=(()=>{class t{static ɵfac=function(r){return new(r||t)};static ɵprov=st$2({token:t,factory:()=>g$1(qa)})}return t})();var qa=(()=>{class t{shouldProcessUrl(e){return!0}extract(e){return e}merge(e,r){return e}static ɵfac=function(r){return new(r||t)};static ɵprov=st$2({token:t,factory:t.ɵfac})}return t})();var _r$1=new _(``);var Mr$1=new _(``);function _o$1(t,n,e){let r=t.get(Mr$1),i=t.get(rt$2);if(!i.startViewTransition||r.skipNextTransition)return r.skipNextTransition=!1,new Promise(c=>setTimeout(c));let o,s=new Promise(c=>{o=c}),u=i.startViewTransition(()=>(o(),Wa(t)));u.updateCallbackDone.catch(c=>{}),u.ready.catch(c=>{}),u.finished.catch(c=>{});let{onViewTransitionCreated:a}=r;return a&&an$1(t,()=>a({transition:u,from:n,to:e})),s}function Wa(t){return new Promise(n=>{Am({read:()=>setTimeout(n)},{injector:t})})}var Ya=()=>{};var Mo$1=new _(``);var Io$1=(()=>{class t{currentNavigation=Ft$2(null,{equal:()=>!1});currentTransition=null;lastSuccessfulNavigation=Ft$2(null);events=new Y$2;transitionAbortWithErrorSubject=new Y$2;configLoader=g$1(Ro$1);environmentInjector=g$1(ne$2);destroyRef=g$1(J$1);urlSerializer=g$1(Be);rootContexts=g$1(je$1);location=g$1(De$1);inputBindingEnabled=g$1(vt$1,{optional:!0})!==null;titleStrategy=g$1(Ar$1);options=g$1(He$1,{optional:!0})||{};paramsInheritanceStrategy=this.options.paramsInheritanceStrategy||Qs;urlHandlingStrategy=g$1(dn);createViewTransition=g$1(_r$1,{optional:!0});navigationErrorHandler=g$1(Mo$1,{optional:!0});routerResourcesFeature=g$1(br$1,{optional:!0});navigationId=0;get hasRequestedNavigation(){return this.navigationId!==0}transitions;afterPreactivation=()=>ki$2(void 0);rootComponentType=null;destroyed=!1;constructor(){let e=i=>this.events.next(new Qt$1(i)),r=i=>this.events.next(new Jt(i));this.configLoader.onLoadEndListener=r,this.configLoader.onLoadStartListener=e,this.destroyRef.onDestroy(()=>{this.destroyed=!0})}complete(){this.transitions?.complete()}handleNavigationRequest(e){let r=++this.navigationId;ct$2(()=>{this.transitions?.next(V$1(k$2({},e),{extractedUrl:this.urlHandlingStrategy.extract(e.rawUrl),targetSnapshot:null,targetRouterState:null,guards:{canActivateChecks:[],canDeactivateChecks:[]},guardsResult:null,id:r,routesRecognizeHandler:{},beforeActivateHandler:{}}))})}setupNavigations(e){return this.transitions=new Rn(null),this.transitions.pipe(Yt$2(r=>r!==null),Fi$1(r=>{let i=!0,o=!1,s=new AbortController,u=()=>!o&&this.currentTransition?.id===r.id;return ki$2(r).pipe(Fi$1(a=>{if(this.navigationId>r.id)return this.cancelNavigationTransition(r,``,N$1.SupersededByNewNavigation),An;this.currentTransition=r;let c=this.lastSuccessfulNavigation();this.currentNavigation.set({id:a.id,initialUrl:a.rawUrl,extractedUrl:a.extractedUrl,targetBrowserUrl:typeof a.extras.browserUrl==`string`?this.urlSerializer.parse(a.extras.browserUrl):a.extras.browserUrl,trigger:a.source,extras:a.extras,previousNavigation:c?V$1(k$2({},c),{previousNavigation:null}):null,abort:()=>s.abort(),routesRecognizeHandler:a.routesRecognizeHandler,beforeActivateHandler:a.beforeActivateHandler});let l=!e.navigated||this.isUpdatingInternalState()||this.isUpdatedBrowserUrl(),g=a.extras.onSameUrlNavigation??e.onSameUrlNavigation;if(!l&&g!==`reload`)return this.events.next(new ue(a.id,this.urlSerializer.serialize(a.rawUrl),``,ct$1.IgnoredSameUrlNavigation)),a.resolve(!1),An;if(this.urlHandlingStrategy.shouldProcessUrl(a.rawUrl))return ki$2(a).pipe(Fi$1(h=>(this.events.next(new Ce(h.id,this.urlSerializer.serialize(h.extractedUrl),h.source,h.restoredState)),h.id!==this.navigationId?An:Promise.resolve(h))),$a(this.environmentInjector,this.configLoader,this.rootComponentType,e.config,this.urlSerializer,this.paramsInheritanceStrategy,s.signal),Kc(h=>{r.targetSnapshot=h.targetSnapshot,r.urlAfterRedirects=h.urlAfterRedirects,this.currentNavigation.update(S=>(S.finalUrl=h.urlAfterRedirects,S)),this.events.next(new dt)}),Fi$1(h=>Ge$1(r.routesRecognizeHandler.deferredHandle??ki$2(void 0)).pipe(X$2(()=>h))),Kc(()=>{let h=new lt$1(a.id,this.urlSerializer.serialize(a.extractedUrl),this.urlSerializer.serialize(a.urlAfterRedirects),a.targetSnapshot);this.events.next(h)}));if(l&&this.urlHandlingStrategy.shouldProcessUrl(a.currentRawUrl)){let{id:h,extractedUrl:S,source:T,restoredState:J,extras:le}=a,fn=new Ce(h,this.urlSerializer.serialize(S),T,J);this.events.next(fn);let St=so$1(this.rootComponentType,this.environmentInjector).snapshot;return this.currentTransition=r=V$1(k$2({},a),{targetSnapshot:St,urlAfterRedirects:S,extras:V$1(k$2({},le),{skipLocationChange:!1,replaceUrl:!1})}),this.currentNavigation.update(ve=>(ve.finalUrl=S,ve)),ki$2(r)}else return this.events.next(new ue(a.id,this.urlSerializer.serialize(a.extractedUrl),``,ct$1.IgnoredByUrlHandlingStrategy)),a.resolve(!1),An}),X$2(a=>{let c=new Yt$1(a.id,this.urlSerializer.serialize(a.extractedUrl),this.urlSerializer.serialize(a.urlAfterRedirects),a.targetSnapshot);return this.events.next(c),this.currentTransition=r=V$1(k$2({},a),{guards:ra(a.targetSnapshot,a.currentSnapshot,this.rootContexts)}),r}),ga(a=>this.events.next(a)),Fi$1(a=>{if(r.guardsResult=a.guardsResult,a.guardsResult&&typeof a.guardsResult!=`boolean`)throw an(this.urlSerializer,a.guardsResult);let c=new Zt(a.id,this.urlSerializer.serialize(a.extractedUrl),this.urlSerializer.serialize(a.urlAfterRedirects),a.targetSnapshot,!!a.guardsResult);if(this.events.next(c),!u())return An;if(!a.guardsResult)return this.cancelNavigationTransition(a,``,N$1.GuardRejected),An;if(a.guards.canActivateChecks.length===0)return ki$2(a);let l=new Kt(a.id,this.urlSerializer.serialize(a.extractedUrl),this.urlSerializer.serialize(a.urlAfterRedirects),a.targetSnapshot);if(this.events.next(l),!u())return An;let g=!1;return ki$2(a).pipe(Ha(this.paramsInheritanceStrategy),Kc({next:()=>{g=!0;let h=new Xt(a.id,this.urlSerializer.serialize(a.extractedUrl),this.urlSerializer.serialize(a.urlAfterRedirects),a.targetSnapshot);this.events.next(h)},complete:()=>{g||this.cancelNavigationTransition(a,``,N$1.NoDataFromResolver)}}))}),yr$1(a=>{let c=g=>{let h=[];if(g.routeConfig?._loadedComponent)g.component=g.routeConfig?._loadedComponent;else if(g.routeConfig?.loadComponent){let S=g._environmentInjector;h.push(this.configLoader.loadComponent(S,g.routeConfig).then(T=>{g.component=T}))}for(let S of g.children)h.push(...c(S));return h},l=c(a.targetSnapshot.root);return l.length===0?ki$2(a):Ge$1(Promise.all(l).then(()=>a))}),Fi$1(a=>{let{newlyCreatedRoutes:c,state:l}=Js(e.routeReuseStrategy,a.targetSnapshot,a.currentRouterState);return this.currentTransition=r=a=V$1(k$2({},a),{targetRouterState:l,newlyCreatedRoutes:c}),this.currentNavigation.update(g=>(g.targetRouterState=l,g)),ki$2(a)}),this.routerResourcesFeature?.setupAndRunResources(s.signal)??(a=>a),yr$1(()=>this.afterPreactivation()),Fi$1(()=>{let{currentSnapshot:a,targetSnapshot:c}=r,l=this.createViewTransition?.(this.environmentInjector,a.root,c.root);return l?Ge$1(l).pipe(X$2(()=>r)):ki$2(r)}),Vi$1(1),Fi$1(a=>{i=!1,this.events.next(new Le);let c=r.beforeActivateHandler.deferredHandle;return c?Ge$1(c.then(()=>a)):ki$2(a)}),Kc(a=>{new gr$1(e.routeReuseStrategy,r.targetRouterState,r.currentRouterState,c=>this.events.next(c),this.inputBindingEnabled).activate(this.rootContexts),a.newlyCreatedRoutes?.clear(),u()&&(To$1(a.targetRouterState),o=!0,this.currentNavigation.update(c=>(c.abort=Ya,c)),this.lastSuccessfulNavigation.set(ct$2(this.currentNavigation)),this.events.next(new re$1(a.id,this.urlSerializer.serialize(a.extractedUrl),this.urlSerializer.serialize(a.urlAfterRedirects))),this.titleStrategy?.updateTitle(a.targetRouterState.snapshot),a.resolve(!0))}),Th(mo$1(s.signal).pipe(Yt$2(()=>!o&&i),Kc(()=>{this.cancelNavigationTransition(r,s.signal.reason+``,N$1.Aborted)}))),Kc({complete:()=>{o=!0}}),Th(this.transitionAbortWithErrorSubject.pipe(Kc(a=>{throw a}))),Qr$1(()=>{s.abort(),o||this.cancelNavigationTransition(r,``,N$1.SupersededByNewNavigation),this.currentTransition?.id===r.id&&(this.currentNavigation.set(null),this.currentTransition=null)}),Pi$1(a=>{if(o=!0,$i$1(r),this.destroyed)return r.resolve(!1),An;if(go$1(a))this.events.next(new Y$1(r.id,this.urlSerializer.serialize(r.extractedUrl),a.message,a.cancellationCode)),na(a)?this.events.next(new Pe$1(a.url,a.navigationBehaviorOptions)):r.resolve(!1);else{let c=new we(r.id,this.urlSerializer.serialize(r.extractedUrl),a,r.targetSnapshot??void 0);try{let l=an$1(this.environmentInjector,()=>this.navigationErrorHandler?.(c));if(l instanceof xe){let{message:g,cancellationCode:h}=an(this.urlSerializer,l);this.events.next(new Y$1(r.id,this.urlSerializer.serialize(r.extractedUrl),g,h)),this.events.next(new Pe$1(l.redirectTo,l.navigationBehaviorOptions))}else throw this.events.next(c),a}catch(l){this.options.resolveNavigationPromiseOnError?r.resolve(!1):r.reject(l)}}return An}))}))}cancelNavigationTransition(e,r,i){$i$1(e);let o=new Y$1(e.id,this.urlSerializer.serialize(e.extractedUrl),r,i);this.events.next(o),e.resolve(!1)}isUpdatingInternalState(){return this.currentTransition?.extractedUrl.toString()!==this.currentTransition?.currentUrlTree.toString()}isUpdatedBrowserUrl(){let e=this.urlHandlingStrategy.extract(this.urlSerializer.parse(this.location.path(!0))),r=ct$2(this.currentNavigation),i=r?.targetBrowserUrl??r?.extractedUrl;return e.toString()!==i?.toString()&&!r?.extras.skipLocationChange}static ɵfac=function(r){return new(r||t)};static ɵprov=st$2({token:t,factory:t.ɵfac})}return t})();function Za(t){return t!==st$1}function $i$1(t){for(let n of t.newlyCreatedRoutes??[])n._localInjector?.destroy(),n._localInjector=void 0;To$1(t.targetRouterState)}function To$1(t){if(!t)return;let n=e=>{e.value.pending?.set(!1),e.children.forEach(n)};n(t._root)}var Fo$1=new _(``);var Oo$1=(()=>{class t{static ɵfac=function(r){return new(r||t)};static ɵprov=st$2({token:t,factory:()=>g$1(Ka)})}return t})();var cn=class{shouldDetach(n){return!1}store(n,e){}shouldAttach(n){return!1}retrieve(n){return null}shouldReuseRoute(n,e){return n.routeConfig===e.routeConfig}shouldDestroyInjector(n){return!0}};var Ka=(()=>{class t extends cn{static ɵfac=function(r){return new(r||t)};static ɵprov=st$2({token:t,factory:t.ɵfac})}return t})();var hn=(()=>{class t{urlSerializer=g$1(Be);options=g$1(He$1,{optional:!0})||{};canceledNavigationResolution=this.options.canceledNavigationResolution||`replace`;location=g$1(De$1);urlHandlingStrategy=g$1(dn);urlUpdateStrategy=this.options.urlUpdateStrategy||`deferred`;currentUrlTree=new j$1;getCurrentUrlTree(){return this.currentUrlTree}rawUrlTree=this.currentUrlTree;getRawUrlTree(){return this.rawUrlTree}createBrowserPath({finalUrl:e,initialUrl:r,targetBrowserUrl:i}){let o=e!==void 0?this.urlHandlingStrategy.merge(e,r):r,s=i??o;return s instanceof j$1?this.urlSerializer.serialize(s):s}routerUrlState(e){return e?.targetBrowserUrl===void 0||e?.finalUrl===void 0?{}:{ɵrouterUrl:this.urlSerializer.serialize(e.finalUrl)}}commitTransition({targetRouterState:e,finalUrl:r,initialUrl:i}){r&&e?(this.currentUrlTree=r,this.rawUrlTree=this.urlHandlingStrategy.merge(r,i),this.routerState=e):this.rawUrlTree=i}routerState=so$1(null,g$1(ne$2));getRouterState(){return this.routerState}_stateMemento=this.createStateMemento();get stateMemento(){return this._stateMemento}updateStateMemento(){this._stateMemento=this.createStateMemento()}createStateMemento(){return{rawUrlTree:this.rawUrlTree,currentUrlTree:this.currentUrlTree,routerState:this.routerState}}restoredState(){return this.location.getState()}static ɵfac=function(r){return new(r||t)};static ɵprov=st$2({token:t,factory:()=>g$1(Xa)})}return t})();var Xa=(()=>{class t extends hn{currentPageId=0;lastSuccessfulId=-1;get browserPageId(){return this.canceledNavigationResolution!==`computed`?this.currentPageId:this.restoredState()?.ɵrouterPageId??this.currentPageId}registerNonRouterCurrentEntryChangeListener(e){return this.location.subscribe(r=>{r.type===`popstate`&&setTimeout(()=>{e(r.url,r.state,`popstate`,{replaceUrl:!0})})})}handleRouterEvent(e,r){e instanceof Ce?this.updateStateMemento():e instanceof ue?this.commitTransition(r):e instanceof lt$1?this.urlUpdateStrategy===`eager`&&(r.extras.skipLocationChange||this.setBrowserUrl(this.createBrowserPath(r),r)):e instanceof Le?(this.commitTransition(r),this.urlUpdateStrategy===`deferred`&&!r.extras.skipLocationChange&&this.setBrowserUrl(this.createBrowserPath(r),r)):e instanceof Y$1&&!oo$1(e)?this.restoreHistory(r):e instanceof we?this.restoreHistory(r,!0):e instanceof re$1&&(this.lastSuccessfulId=e.id,this.currentPageId=this.browserPageId)}setBrowserUrl(e,r){let{extras:i,id:o}=r,{replaceUrl:s,state:u}=i;if(this.location.isCurrentPathEqualTo(e)||s){let a=this.browserPageId,c=k$2(k$2({},u),this.generateNgRouterState(o,a,r));this.location.replaceState(e,``,c)}else{let a=k$2(k$2({},u),this.generateNgRouterState(o,this.browserPageId+1,r));this.location.go(e,``,a)}}restoreHistory(e,r=!1){if(this.canceledNavigationResolution===`computed`){let i=this.browserPageId,o=this.currentPageId-i;o!==0?this.location.historyGo(o):this.getCurrentUrlTree()===e.finalUrl&&o===0&&(this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}else this.canceledNavigationResolution===`replace`&&(r&&this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}resetInternalState({finalUrl:e}){this.routerState=this.stateMemento.routerState,this.currentUrlTree=this.stateMemento.currentUrlTree,this.rawUrlTree=this.urlHandlingStrategy.merge(this.currentUrlTree,e??this.rawUrlTree)}resetUrlToCurrentUrlTree(){this.location.replaceState(this.urlSerializer.serialize(this.getRawUrlTree()),``,this.generateNgRouterState(this.lastSuccessfulId,this.currentPageId))}generateNgRouterState(e,r,i){return this.canceledNavigationResolution===`computed`?k$2({navigationId:e,ɵrouterPageId:r},this.routerUrlState(i)):k$2({navigationId:e},this.routerUrlState(i))}static ɵfac=function(r){return new(r||t)};static ɵprov=st$2({token:t,factory:t.ɵfac})}return t})();function Ir$1(t,n){t.events.pipe(Yt$2(e=>e instanceof re$1||e instanceof Y$1||e instanceof we||e instanceof ue),X$2(e=>e instanceof re$1||e instanceof ue?0:(e instanceof Y$1?e.code===N$1.Redirect||e.code===N$1.SupersededByNewNavigation:!1)?2:1),Yt$2(e=>e!==2),Vi$1(1)).subscribe(()=>{n()})}var ze=(()=>{class t{get currentUrlTree(){return this.stateManager.getCurrentUrlTree()}get rawUrlTree(){return this.stateManager.getRawUrlTree()}disposed=!1;nonRouterCurrentEntryChangeSubscription;console=g$1(Zv);stateManager=g$1(hn);options=g$1(He$1,{optional:!0})||{};pendingTasks=g$1(Pt$2);urlUpdateStrategy=this.options.urlUpdateStrategy||`deferred`;navigationTransitions=g$1(Io$1);urlSerializer=g$1(Be);location=g$1(De$1);urlHandlingStrategy=g$1(dn);injector=g$1(ne$2);_events=new Y$2;get events(){return this._events}get routerState(){return this.stateManager.getRouterState()}navigated=!1;routeReuseStrategy=g$1(Oo$1);injectorCleanup=g$1(Fo$1,{optional:!0});onSameUrlNavigation=this.options.onSameUrlNavigation||`ignore`;config=g$1(yt$1,{optional:!0})?.flat()??[];componentInputBindingEnabled=!!g$1(vt$1,{optional:!0});currentNavigation=this.navigationTransitions.currentNavigation.asReadonly();constructor(){this.resetConfig(this.config),this.navigationTransitions.setupNavigations(this).subscribe({error:e=>{}}),this.subscribeToNavigationEvents()}eventsSubscription=new W$2;subscribeToNavigationEvents(){let e=this.navigationTransitions.events.subscribe(r=>{try{let i=this.navigationTransitions.currentTransition,o=ct$2(this.navigationTransitions.currentNavigation);if(i!==null&&o!==null){if(this.stateManager.handleRouterEvent(r,o),r instanceof Y$1&&r.code!==N$1.Redirect&&r.code!==N$1.SupersededByNewNavigation)this.navigated=!0;else if(r instanceof re$1)this.navigated=!0,this.injectorCleanup?.(this.routeReuseStrategy,this.routerState,this.config);else if(r instanceof Pe$1){let s=r.navigationBehaviorOptions,u=this.urlHandlingStrategy.merge(r.url,i.currentRawUrl),a=k$2({scroll:i.extras.scroll,browserUrl:i.extras.browserUrl,info:i.extras.info,skipLocationChange:i.extras.skipLocationChange,replaceUrl:i.extras.replaceUrl||this.urlUpdateStrategy===`eager`||Za(i.source)},s);this.scheduleNavigation(u,st$1,null,a,{resolve:i.resolve,reject:i.reject,promise:i.promise})}}Ks(r)&&this._events.next(r)}catch(i){this.navigationTransitions.transitionAbortWithErrorSubject.next(i)}});this.eventsSubscription.add(e)}resetRootComponentType(e){this.routerState.root.component=e,this.navigationTransitions.rootComponentType=e}initialNavigation(){this.setUpLocationChangeListener(),this.navigationTransitions.hasRequestedNavigation||this.navigateToSyncWithBrowser(this.location.path(!0),st$1,this.stateManager.restoredState(),{replaceUrl:!0})}setUpLocationChangeListener(){this.nonRouterCurrentEntryChangeSubscription??=this.stateManager.registerNonRouterCurrentEntryChangeListener((e,r,i,o)=>{this.navigateToSyncWithBrowser(e,i,r,o)})}navigateToSyncWithBrowser(e,r,i,o){let s=i?.navigationId?i:null,u=i?.ɵrouterUrl??e;if(i?.ɵrouterUrl&&(o=V$1(k$2({},o),{browserUrl:e})),i){let c=k$2({},i);delete c.navigationId,delete c.ɵrouterPageId,delete c.ɵrouterUrl,Object.keys(c).length!==0&&(o.state=c)}let a=this.parseUrl(u);this.scheduleNavigation(a,r,s,o).catch(c=>{this.disposed||this.injector.get(Lt$2)(c)})}get url(){return this.serializeUrl(this.currentUrlTree)}getCurrentNavigation(){return ct$2(this.navigationTransitions.currentNavigation)}get lastSuccessfulNavigation(){return this.navigationTransitions.lastSuccessfulNavigation}resetConfig(e){this.config=e.map(Rr$1),this.navigated=!1}ngOnDestroy(){this.dispose()}dispose(){this._events.unsubscribe(),this.navigationTransitions.complete(),this.nonRouterCurrentEntryChangeSubscription?.unsubscribe(),this.nonRouterCurrentEntryChangeSubscription=void 0,this.disposed=!0,this.eventsSubscription.unsubscribe()}createUrlTree(e,r={}){let{relativeTo:i,queryParams:o,fragment:s,queryParamsHandling:u,preserveFragment:a}=r,c=a?this.currentUrlTree.fragment:s,l=null;switch(u??this.options.defaultQueryParamsHandling){case`merge`:l=k$2(k$2({},this.currentUrlTree.queryParams),o);break;case`preserve`:l=this.currentUrlTree.queryParams;break;default:l=o||null}l!==null&&(l=this.removeEmptyProps(l));let g;try{g=to$1(i?i.snapshot:this.routerState.snapshot.root)}catch{(typeof e[0]!=`string`||e[0][0]!==`/`)&&(e=[]),g=this.currentUrlTree.root}return no(g,e,l,c??null,this.urlSerializer)}navigateByUrl(e,r={skipLocationChange:!1}){let i=me$1(e)?e:this.parseUrl(e),o=this.urlHandlingStrategy.merge(i,this.rawUrlTree);return this.scheduleNavigation(o,st$1,null,r)}navigate(e,r={skipLocationChange:!1}){return Qa(e),this.navigateByUrl(this.createUrlTree(e,r),r)}serializeUrl(e){return this.urlSerializer.serialize(e)}parseUrl(e){try{return this.urlSerializer.parse(e)}catch{return this.console.warn(nn$1(4018,!1)),this.urlSerializer.parse(`/`)}}isActive(e,r){let i;if(r===!0?i=k$2({},qi):r===!1?i=k$2({},sr$1):i=k$2(k$2({},sr$1),r),me$1(e))return Pi(this.currentUrlTree,e,i);let o=this.parseUrl(e);return Pi(this.currentUrlTree,o,i)}removeEmptyProps(e){return Object.entries(e).reduce((r,[i,o])=>(o!=null&&(r[i]=o),r),{})}scheduleNavigation(e,r,i,o,s){if(this.disposed)return Promise.resolve(!1);let u,a,c;s?(u=s.resolve,a=s.reject,c=s.promise):c=new Promise((g,h)=>{u=g,a=h});let l=this.pendingTasks.add();return Ir$1(this,()=>{queueMicrotask(()=>this.pendingTasks.remove(l))}),this.navigationTransitions.handleNavigationRequest({source:r,restoredState:i,currentUrlTree:this.currentUrlTree,currentRawUrl:this.currentUrlTree,rawUrl:e,extras:o,resolve:u,reject:a,promise:c,currentSnapshot:this.routerState.snapshot,currentRouterState:this.routerState}),c.catch(Promise.reject.bind(Promise))}static ɵfac=function(r){return new(r||t)};static ɵprov=st$2({token:t,factory:t.ɵfac})}return t})();function Qa(t){for(let n=0;n<t.length;n++)if(t[n]==null)throw new E$1(4008,!1)}var tu=(()=>{class t{router=g$1(ze);stateManager=g$1(hn);fragment=Ft$2(``);queryParams=Ft$2({});path=Ft$2(``);serializer=g$1(Be);constructor(){this.updateState(),this.router.events?.subscribe(e=>{e instanceof re$1&&this.updateState()})}updateState(){let{fragment:e,root:r,queryParams:i}=this.stateManager.getCurrentUrlTree();this.fragment.set(e),this.queryParams.set(i),this.path.set(this.serializer.serialize(new j$1(r)))}static ɵfac=function(r){return new(r||t)};static ɵprov=st$2({token:t,factory:t.ɵfac})}return t})();var No$1=(()=>{class t{router;route;tabIndexAttribute;renderer;el;locationStrategy;hrefAttributeValue=g$1(new vp(`href`),{optional:!0});reactiveHref=eI(()=>this.isAnchorElement?this.computeHref(this._urlTree()):this.hrefAttributeValue);get href(){return ct$2(this.reactiveHref)}set href(e){this.reactiveHref.set(e)}set target(e){this._target.set(e)}get target(){return ct$2(this._target)}_target=Ft$2(void 0);set queryParams(e){this._queryParams.set(e)}get queryParams(){return ct$2(this._queryParams)}_queryParams=Ft$2(void 0,{equal:()=>!1});set fragment(e){this._fragment.set(e)}get fragment(){return ct$2(this._fragment)}_fragment=Ft$2(void 0);set queryParamsHandling(e){this._queryParamsHandling.set(e)}get queryParamsHandling(){return ct$2(this._queryParamsHandling)}_queryParamsHandling=Ft$2(void 0);set state(e){this._state.set(e)}get state(){return ct$2(this._state)}_state=Ft$2(void 0,{equal:()=>!1});set info(e){this._info.set(e)}get info(){return ct$2(this._info)}_info=Ft$2(void 0,{equal:()=>!1});set relativeTo(e){this._relativeTo.set(e)}get relativeTo(){return ct$2(this._relativeTo)}_relativeTo=Ft$2(void 0);set preserveFragment(e){this._preserveFragment.set(e)}get preserveFragment(){return ct$2(this._preserveFragment)}_preserveFragment=Ft$2(!1);set skipLocationChange(e){this._skipLocationChange.set(e)}get skipLocationChange(){return ct$2(this._skipLocationChange)}_skipLocationChange=Ft$2(!1);set replaceUrl(e){this._replaceUrl.set(e)}get replaceUrl(){return ct$2(this._replaceUrl)}_replaceUrl=Ft$2(!1);browserUrl=aP(void 0);isAnchorElement;onChanges=new Y$2;applicationErrorHandler=g$1(Lt$2);options=g$1(He$1,{optional:!0});reactiveRouterState=g$1(tu);constructor(e,r,i,o,s,u){this.router=e,this.route=r,this.tabIndexAttribute=i,this.renderer=o,this.el=s,this.locationStrategy=u;let a=s.nativeElement.tagName?.toLowerCase();this.isAnchorElement=a===`a`||a===`area`||!!(typeof customElements==`object`&&customElements.get(a)?.observedAttributes?.includes?.(`href`))}setTabIndexIfNotOnNativeEl(e){this.tabIndexAttribute!=null||this.isAnchorElement||this.applyAttributeValue(`tabindex`,e)}ngOnChanges(e){this.onChanges.next(this)}routerLinkInput=Ft$2(null);set routerLink(e){e==null?(this.routerLinkInput.set(null),this.setTabIndexIfNotOnNativeEl(null)):(me$1(e)?this.routerLinkInput.set(e):this.routerLinkInput.set(Array.isArray(e)?e:[e]),this.setTabIndexIfNotOnNativeEl(`0`))}onClick(e,r,i,o,s){let u=this._urlTree();if(u===null||this.isAnchorElement&&(e!==0||r||i||o||s||typeof this.target==`string`&&this.target!=`_self`))return!0;let a=this.browserUrl(),c=k$2({skipLocationChange:this.skipLocationChange,replaceUrl:this.replaceUrl,state:this.state,info:this.info},a!==void 0&&{browserUrl:a});return this.router.navigateByUrl(u,c)?.catch(l=>{this.applicationErrorHandler(l)}),!this.isAnchorElement}ngOnDestroy(){}applyAttributeValue(e,r){let i=this.renderer,o=this.el.nativeElement;r!==null?i.setAttribute(o,e,r):i.removeAttribute(o,e)}_urlTree=yc(()=>{this.reactiveRouterState.path(),this._preserveFragment()&&this.reactiveRouterState.fragment();let e=i=>i===`preserve`||i===`merge`;(e(this._queryParamsHandling())||e(this.options?.defaultQueryParamsHandling))&&this.reactiveRouterState.queryParams();let r=this.routerLinkInput();return r===null||!this.router.createUrlTree?null:me$1(r)?r:this.router.createUrlTree(r,{relativeTo:this._relativeTo()!==void 0?this._relativeTo():this.route,queryParams:this._queryParams(),fragment:this._fragment(),queryParamsHandling:this._queryParamsHandling(),preserveFragment:this._preserveFragment()})},{equal:(e,r)=>this.computeHref(e)===this.computeHref(r)});get urlTree(){return ct$2(this._urlTree)}computeHref(e){return e!==null&&this.locationStrategy?this.locationStrategy?.prepareExternalUrl(this.router.serializeUrl(e))??``:null}static ɵfac=function(r){return new(r||t)(Dr$2(ze),Dr$2(ce$1),gd(`tabindex`),Dr$2(Da$1),Dr$2(Ir$2),Dr$2(te$1))};static ɵdir=Lv({type:t,selectors:[[``,`routerLink`,``]],hostVars:2,hostBindings:function(r,i){r&1&&Kf(`click`,function(s){return i.onClick(s.button,s.ctrlKey,s.shiftKey,s.altKey,s.metaKey)}),r&2&&Wf(`href`,i.reactiveHref(),hm)(`target`,i._target())},inputs:{target:`target`,queryParams:`queryParams`,fragment:`fragment`,queryParamsHandling:`queryParamsHandling`,state:`state`,info:`info`,relativeTo:`relativeTo`,preserveFragment:[2,`preserveFragment`,`preserveFragment`,fP],skipLocationChange:[2,`skipLocationChange`,`skipLocationChange`,fP],replaceUrl:[2,`replaceUrl`,`replaceUrl`,fP],browserUrl:[1,`browserUrl`],routerLink:`routerLink`},features:[Ng]})}return t})();var nu=new _(``);function ru(t,...n){return sn$1([{provide:yt$1,multi:!0,useValue:t},{provide:ce$1,useFactory:iu},{provide:Uf,multi:!0,useFactory:ou},n.map(e=>e.ɵproviders)])}function iu(){return g$1(ze).routerState.root}function Tr$1(t,n){return{ɵkind:t,ɵproviders:n}}function ou(){let t=g$1(le$1);return n=>{let e=t.get(pi$2);if(n!==e.components[0])return;let r=t.get(ze),i=t.get(su);t.get(au)===1&&r.initialNavigation(),t.get(uu,null,{optional:!0})?.setUpPreloading(),t.get(nu,null,{optional:!0})?.init(),r.resetRootComponentType(e.componentTypes[0]),i.closed||(i.next(),i.complete(),i.unsubscribe())}}var su=new _(``,{factory:()=>new Y$2});var au=new _(``,{factory:()=>1});var uu=new _(``);function cu(){return Tr$1(6,[{provide:te$1,useClass:qn}])}function lu(t={}){return Tr$1(8,[{provide:vt$1,useFactory:()=>new lo$1(t,g$1(br$1,{optional:!0}))}])}function du(t){at$2(`NgRouterViewTransitions`);return Tr$1(9,[{provide:_r$1,useValue:_o$1},{provide:Mr$1,useValue:k$2({skipNextTransition:!!t?.skipInitialTransition},t)}])}var s={"Instance overview":`Systeemoverzicht`,Topology:`Topologie`,"Information model":`Informatiemodel`,Definitions:`Definities`,Graph:`Graaf`,Audit:`Auditlog`,"Platform online":`Platform online`,"Enterprise data fabric":`Bedrijfsbreed datalandschap`,"Master Data Management":`Ontarchon Studio`,"Sign out":`Afmelden`,"Authoritative system":`Bronsysteem`,"Root object types":`Hoofdobjecttypen`,"Object-type topology":`Topologie van objecttypen`,"Configured root objects, cardinalities, and ownership boundaries.":`Geconfigureerde hoofdobjecten, kardinaliteiten en eigendomsgrenzen.`,"Audit entries":`Auditregistraties`,"Governance evidence":`Governance-bewijs`,"Search definitions":`Zoek definities`,"Semantic model":`Semantisch model`,"Dynamic record browser":`Dynamische recordverkenner`,"New record":`Nieuw record`,Close:`Sluiten`,Copy:`Kopiëren`};Object.assign(s,{"Master data workspace":`Werkruimte voor masterdata`,"Create record":`Record aanmaken`,"Close form":`Formulier sluiten`,Records:`Records`,"Active master records":`Actieve masterrecords`,"Changes · 30 days":`Wijzigingen · 30 dagen`,"Created, edited, or deleted":`Aangemaakt, gewijzigd of verwijderd`,"Canonical model":`Canoniek model`,"Record saved":`Record opgeslagen`,"Action failed":`Actie mislukt`,"Search records":`Records zoeken`,"Search mode":`Zoekmethode`,Keyword:`Trefwoord`,"Full text":`Volledige tekst`,Semantic:`Semantisch`,Clear:`Wissen`,"Edit record":`Record wijzigen`,"Cancel editing":`Wijzigen annuleren`,Delete:`Verwijderen`,Relationships:`Relaties`,Graph:`Graaf`,Lineage:`Herkomst`,Schema:`Schema`,"Raw data":`Ruwe gegevens`,"Delete master record":`Masterrecord verwijderen`,Cancel:`Annuleren`,"Delete record":`Record verwijderen`,"Immutable version lineage":`Onveranderlijke versieherkomst`,"Compare any two versions":`Vergelijk twee willekeurige versies`,"From version":`Van versie`,"To version":`Naar versie`,"Compare versions":`Versies vergelijken`,Versions:`Versies`,"Current version":`Huidige versie`,"Last operation":`Laatste bewerking`,"Choose two versions":`Kies twee versies`,"No relationships":`Geen relaties`,"Change saved":`Wijziging opgeslagen`,"Authoritative Ontarchon Node":`Gezaghebbende Ontarchon Node`,"Active records":`Actieve records`,"Across all object types":`Over alle objecttypen`,"Metadata-driven domains":`Metadatagestuurde domeinen`,"Active relationships":`Actieve relaties`,"Local and external links":`Lokale en externe koppelingen`,"Total changes":`Totaal wijzigingen`,"Immutable audit events":`Onveranderlijke auditgebeurtenissen`,"Changes · 24 hours":`Wijzigingen · 24 uur`,"Changes · 7 days":`Wijzigingen · 7 dagen`,"Change activity":`Wijzigingsactiviteit`,"Operations · 30 days":`Bewerkingen · 30 dagen`,"Contained information":`Aanwezige informatie`,"Recent Node changes":`Recente Node-wijzigingen`,"Open full audit":`Volledige audit openen`,"Recent operational activity":`Recente operationele activiteit`,"Weekly change volume":`Wekelijks wijzigingsvolume`,"No changes yet":`Nog geen wijzigingen`,"Daily mutations during the last fourteen days.":`Dagelijkse wijzigingen gedurende de afgelopen veertien dagen.`,"How the Node content has changed.":`Hoe de inhoud van de Node is gewijzigd.`,"No recent operations":`Geen recente bewerkingen`,"Mutations will appear here.":`Wijzigingen verschijnen hier.`,"Every governed object type, its current volume, stewardship, and recent activity.":`Elk beheerd objecttype met het huidige volume, eigenaarschap en recente activiteit.`,"Object type":`Objecttype`,Governance:`Governance`,"Last change":`Laatste wijziging`,Status:`Status`,Time:`Tijd`,Operation:`Bewerking`,Object:`Object`,Actor:`Uitvoerder`,Reason:`Reden`,"The latest object mutations and their accountable actors.":`De nieuwste objectwijzigingen en de verantwoordelijke uitvoerders.`,"Create or edit a master record to begin the immutable history.":`Maak of wijzig een masterrecord om de onveranderlijke historie te starten.`,"The form and validation rules come directly from the current canonical schema.":`Het formulier en de validatieregels komen rechtstreeks uit het huidige canonieke schema.`,"Search every field in this object type with exact, full-text, or semantic matching.":`Doorzoek elk veld in dit objecttype met exacte, volledige-tekst- of semantische overeenkomsten.`,"Name, identifier, attribute, or phrase":`Naam, identificatie, attribuut of woordgroep`,"Save new version":`Nieuwe versie opslaan`,"Check the configured value constraints":`Controleer de ingestelde waardebeperkingen`,"Editing version":`Versie wijzigen`,"Saving creates an immutable version and a linked audit event.":`Opslaan maakt een onveranderlijke versie en een gekoppelde auditgebeurtenis.`,"Record sections":`Recordonderdelen`,"Traversal depth":`Traversiediepte`,"Immutable snapshots":`Onveranderlijke momentopnamen`,"Active master record":`Actief masterrecord`,"Follow every mutation from creation to the current master record and inspect field-level differences.":`Volg iedere wijziging vanaf het ontstaan tot het huidige masterrecord en bekijk verschillen per veld.`,"Select different lineage points to inspect their field-level changes.":`Selecteer verschillende herkomstpunten om de wijzigingen per veld te bekijken.`,"A recoverable soft delete":`Een herstelbare zachte verwijdering`,"The record will disappear from active search and lists. Its versions, lineage, URI history, and audit evidence remain preserved.":`Het record verdwijnt uit actieve zoekresultaten en lijsten. Versies, herkomst, URI-historie en auditbewijs blijven behouden.`,"No field changes":`Geen veldwijzigingen`,"The selected snapshots contain the same field values.":`De geselecteerde momentopnamen bevatten dezelfde veldwaarden.`,"Master data changed":`Masterdata gewijzigd`,"Required fields":`Verplichte velden`,"This field is required.":`Dit veld is verplicht.`,"Enter a valid email address.":`Voer een geldig e-mailadres in.`,"The value does not match the required format.":`De waarde voldoet niet aan het vereiste formaat.`,"Business key":`Bedrijfssleutel`,"Must be unique":`Moet uniek zijn`,"Stored as UTC":`Opgeslagen als UTC`,"Enter a JSON object":`Voer een JSON-object in`,"Enter a JSON array":`Voer een JSON-lijst in`,"Loading records":`Records laden`,"Loading record":`Record laden`,"Discovering Nodes":`Nodes zoeken`});var m$1=(()=>{class r{language=Ft$2(localStorage.getItem(`mdm-language`)||`en`);reverse=new Map(Object.entries(s).map(([e,i])=>[i,e]));constructor(){queueMicrotask(()=>{this.apply(),new MutationObserver(()=>this.apply()).observe(document.body,{childList:!0,subtree:!0,attributes:!0})})}toggle(){this.set(this.language()===`en`?`nl`:`en`)}set(e){this.language.set(e),localStorage.setItem(`mdm-language`,e),this.apply()}text(e){return this.language()===`nl`?s[e]??e:e}apply(){document.documentElement.lang=this.language()===`nl`?`nl`:`en`;let e=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),i=[];for(;e.nextNode();)i.push(e.currentNode);for(let t of i){let n=t.nodeValue?.trim();if(!n)continue;let a=this.translate(n);a&&(t.nodeValue=t.nodeValue.replace(n,a))}for(let t of document.body.querySelectorAll(`*`))for(let n of[`heading`,`description`,`label`,`placeholder`,`eyebrow`,`emptyMessage`,`aria-label`]){let a=t.getAttribute(n)??(typeof t[n]==`string`?String(t[n]):``),o=this.translate(a);!o||o===a||(t.hasAttribute(n)?t.setAttribute(n,o):t[n]=o)}}translate(e){return this.language()===`nl`?s[e]:this.reverse.get(e)}static ɵfac=function(i){return new(i||r)};static ɵprov=O$2({token:r,factory:r.ɵfac,providedIn:`root`})}return r})();var a=(()=>{class e{authenticated(){return!0}username(){return`Demo`}primaryRole(){return`Steward`}canWrite(){return!0}async initialize(){}async accessToken(){}login(){}logout(){window.location.reload()}static ɵfac=function(t){return new(t||e)};static ɵprov=O$2({token:e,factory:e.ɵfac,providedIn:`root`})}return e})();function ni(t,i){if(t&1&&(ni$1(0,`span`,18),PE(1,`Node workspace`),dc(),ni$1(2,`kanonis-sidebar-item`,19),zf(3,`kanonis-icon`,20),PE(4,`Node overview`),dc(),ni$1(5,`kanonis-sidebar-item`,19),zf(6,`kanonis-icon`,21),PE(7,`Topology`),dc(),ni$1(8,`kanonis-sidebar-item`,19),zf(9,`kanonis-icon`,22),PE(10,`Information model`),dc(),ni$1(11,`kanonis-sidebar-item`,19),zf(12,`kanonis-icon`,23),PE(13,`Definitions`),dc(),ni$1(14,`kanonis-sidebar-item`,19),zf(15,`kanonis-icon`,21),PE(16,`Graph`),dc(),ni$1(17,`kanonis-sidebar-item`,19),zf(18,`kanonis-icon`,24),PE(19,`API docs`),dc(),ni$1(20,`kanonis-sidebar-item`,19),zf(21,`kanonis-icon`,25),PE(22,`Audit`),dc(),ni$1(23,`div`,26)(24,`span`,27),PE(25,`Attached Node`),dc(),ni$1(26,`strong`),PE(27),dc(),ni$1(28,`div`)(29,`kanonis-status-badge`,28),PE(30),dc(),ni$1(31,`small`),PE(32),dc()()()),t&2){let e=i,a=mE();iy(2),Gf(`href`,`#`+a.nodePath())(`active`,a.currentPath()===a.nodePath()),iy(3),Gf(`href`,`#`+a.path(`topology`))(`active`,a.isSectionActive(`topology`)),iy(3),Gf(`href`,`#`+a.path(`mim`))(`active`,a.isSectionActive(`mim`)),iy(3),Gf(`href`,`#`+a.path(`definitions`))(`active`,a.isSectionActive(`definitions`)),iy(3),Gf(`href`,`#`+a.path(`graph`))(`active`,a.isSectionActive(`graph`)),iy(3),Gf(`href`,`#`+a.path(`api-docs`))(`active`,a.isSectionActive(`api-docs`)),iy(3),Gf(`href`,`#`+a.path(`audit`))(`active`,a.isSectionActive(`audit`)),iy(7),sp(e.name),iy(2),Gf(`tone`,e.health===`healthy`?`success`:`danger`),iy(),sp(e.health),iy(2),hc(`API v`,e.apiVersion)}}function si(t,i){if(t&1){let e=cE();ni$1(0,`div`,29),zf(1,`kanonis-avatar`,30),ni$1(2,`div`)(3,`strong`),PE(4),dc(),ni$1(5,`small`),PE(6),dc()()(),ni$1(7,`kanonis-icon-button`,31),Kf(`click`,function(){Yl(e);return Jl(mE().auth.logout())}),zf(8,`kanonis-icon`,32),dc()}if(t&2){let e=mE();iy(),Gf(`name`,e.auth.username()),iy(3),sp(e.auth.username()),iy(2),hc(``,e.auth.primaryRole(),` · Local preview`)}}function li(t,i){if(t&1){let e=cE();ni$1(0,`kanonis-button`,33),Kf(`click`,function(){Yl(e);return Jl(mE().auth.login())}),zf(1,`kanonis-icon`,34),PE(2,`Admin login`),dc()}}var De=(()=>{class t{auth;i18n;api=g$1(d0);router=g$1(ze);system=w0(this.api.currentSystem());currentPath=w0(this.router.events.pipe(Yt$2(e=>e instanceof re$1),X$2(e=>e.urlAfterRedirects.split(/[?#]/)[0]),al(this.router.url.split(/[?#]/)[0])),{initialValue:`/`});constructor(e,a){this.auth=e,this.i18n=a}path(e){return this.system()?`/systems/${this.system().id}/${e}`:`/`}nodePath(){return this.system()?`/systems/${this.system().id}`:`/`}isSectionActive(e){return this.currentPath().startsWith(`${this.path(e)}/`)||this.currentPath()===this.path(e)}themeChanged(e){let a=e.detail.theme;document.documentElement.classList.toggle(`dark-mode`,a===`dark`)}static ɵfac=function(a$1){return new(a$1||t)(Dr$2(a),Dr$2(m$1))};static ɵcmp=Av({type:t,selectors:[[`ontarchon-studio-root`]],decls:32,vars:6,consts:[[`href`,`#main-workspace`,1,`skip-link`],[`content-mode`,`pane`],[`slot`,`sidebar`,`label`,`Primary navigation`],[`slot`,`brand`,`href`,`#/`,1,`brand`],[`src`,`ontarchon-mark.svg`,`alt`,``,1,`brand-mark`],[`href`,`#/`,3,`active`],[`slot`,`icon`,`name`,`home`],[`slot`,`header`,1,`topbar`],[1,`workspace-title`],[1,`eyebrow`],[1,`topbar-actions`],[`theme`,`dark`,`storage-key`,`ontarchon-theme`,3,`kanonis-theme-change`],[`variant`,`ghost`,`size`,`small`,3,`click`],[`variant`,`secondary`,`size`,`small`],[`aria-label`,`Studio workspace`],[`position`,`center`],[`scrollable`,``],[`id`,`main-workspace`,`tabindex`,`-1`,1,`page`],[1,`sidebar-section`],[3,`href`,`active`],[`slot`,`icon`,`name`,`database`],[`slot`,`icon`,`name`,`network`],[`slot`,`icon`,`name`,`table`],[`slot`,`icon`,`name`,`book`],[`slot`,`icon`,`name`,`code`],[`slot`,`icon`,`name`,`history`],[`slot`,`footer`,1,`node-status`],[1,`node-status-label`],[3,`tone`],[1,`user-copy`],[3,`name`],[`label`,`Reset demo`,3,`click`],[`name`,`sign-out`],[`variant`,`secondary`,`size`,`small`,3,`click`],[`slot`,`prefix`,`name`,`sign-in`]],template:function(a,s){if(a&1&&(ni$1(0,`a`,0),PE(1,`Skip to workspace`),dc(),ni$1(2,`kanonis-app-shell`,1)(3,`kanonis-sidebar`,2)(4,`a`,3),zf(5,`img`,4),ni$1(6,`span`)(7,`strong`),PE(8,`Ontarchon`),dc(),ni$1(9,`small`),PE(10,`Studio`),dc()()(),ni$1(11,`kanonis-sidebar-item`,5),zf(12,`kanonis-icon`,6),PE(13,`Overview`),dc(),Xv(14,ni,33,18),dc(),ni$1(15,`header`,7)(16,`div`,8)(17,`span`,9),PE(18,`Ontarchon Studio`),dc(),ni$1(19,`strong`),PE(20),dc()(),ni$1(21,`div`,10)(22,`kanonis-theme-toggle`,11),Kf(`kanonis-theme-change`,function(u){return s.themeChanged(u)}),dc(),ni$1(23,`kanonis-button`,12),Kf(`click`,function(){return s.i18n.toggle()}),PE(24),dc(),Xv(25,si,9,3)(26,li,3,0,`kanonis-button`,13),dc()(),ni$1(27,`kanonis-pane-group`,14)(28,`kanonis-pane`,15)(29,`kanonis-pane-content`,16)(30,`main`,17),zf(31,`router-outlet`),dc()()()()()),a&2){let h;iy(11),Gf(`active`,s.currentPath()===`/`),iy(3),eE((h=s.system())?14:-1,h),iy(6),sp(s.system()?.name||`Connecting to Node…`),iy(3),Wf(`aria-label`,s.i18n.language()===`en`?`Switch to Dutch`:`Switch to English`),iy(),sp(s.i18n.language()===`en`?`NL`:`EN`),iy(),eE(s.auth.authenticated()?25:26)}},dependencies:[wr$1],encapsulation:2})}return t})();var Pe=[{path:``,loadComponent:()=>import(`./chunk-BpIL9SJV.js`).then(t=>t.LandscapePage)},{path:`systems/:systemId`,loadComponent:()=>import(`./chunk-ChoR2nnN.js`).then(t=>t.SystemDetailPage)},{path:`systems/:systemId/topology`,loadComponent:()=>import(`./chunk-BNndW5Yf.js`).then(t=>t.TopologyPage)},{path:`systems/:systemId/mim`,loadComponent:()=>import(`./chunk-teXDbD6i.js`).then(t=>t.MimViewerPage)},{path:`systems/:systemId/definitions`,loadComponent:()=>import(`./chunk-Dozb0p_p.js`).then(t=>t.DefinitionsViewerPage)},{path:`systems/:systemId/graph`,loadComponent:()=>import(`./chunk-DNIyL3Bu.js`).then(t=>t.OntologyViewerPage)},{path:`systems/:systemId/ontology`,redirectTo:`systems/:systemId/graph`,pathMatch:`full`},{path:`systems/:systemId/api-docs`,loadComponent:()=>import(`./chunk-B_vakheX.js`).then(t=>t.SwaggerPage)},{path:`systems/:systemId/audit`,loadComponent:()=>import(`./chunk-D5BLbW6v.js`).then(t=>t.AuditPage)},{path:`systems/:systemId/object-types/:objectTypeId/:resource`,loadComponent:()=>import(`./chunk-DWWm6hJ9.js`).then(t=>t.RecordBrowserPage)},{path:`systems/:systemId/object-types/:objectTypeId/:resource/:recordId`,loadComponent:()=>import(`./chunk-CGnAk6jf.js`).then(t=>t.ObjectDetailsPage)},{path:`**`,redirectTo:``}];var Ie=(t,i)=>{if(!pi(t.url))return i(t);let e=g$1(a),a$2=g$1(m$1);return Ge$1(e.accessToken()).pipe(Fi$1(s=>i(t.clone({setHeaders:V$1(k$2({},s?{Authorization:`Bearer ${s}`}:{}),{"X-Source-System":`mdm-web`,"Accept-Language":a$2.language()})}))))};function pi(t){try{return new URL(t,window.location.origin).href.startsWith(Nc(``)+`/`)}catch{return!1}}var ot={compact:`40rem`,medium:`48rem`,expanded:`56.25rem`,wide:`68.75rem`};var St=globalThis;var Ct=St.ShadowRoot&&(St.ShadyCSS===void 0||St.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype;var Yt=Symbol();var Re=new WeakMap;var ct=class{constructor(i,e,a){if(this._$cssResult$=!0,a!==Yt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=i,this.t=e}get styleSheet(){let i=this.o,e=this.t;if(Ct&&i===void 0){let a=e!==void 0&&e.length===1;a&&(i=Re.get(e)),i===void 0&&((this.o=i=new CSSStyleSheet).replaceSync(this.cssText),a&&Re.set(e,i))}return i}toString(){return this.cssText}};var Z=t=>new ct(typeof t==`string`?t:t+``,void 0,Yt);var l=(t,...i)=>{return new ct(t.length===1?t[0]:i.reduce((a,s,h)=>a+(u=>{if(u._$cssResult$===!0)return u.cssText;if(typeof u==`number`)return u;throw Error(`Value passed to 'css' function must be a 'css' function result: `+u+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(s)+t[h+1],t[0]),t,Yt)};var Fe=(t,i)=>{if(Ct)t.adoptedStyleSheets=i.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of i){let a=document.createElement(`style`),s=St.litNonce;s!==void 0&&a.setAttribute(`nonce`,s),a.textContent=e.cssText,t.appendChild(a)}};var Qt=Ct?t=>t:t=>t instanceof CSSStyleSheet?(i=>{let e=``;for(let a of i.cssRules)e+=a.cssText;return Z(e)})(t):t;var{is:di,defineProperty:ci,getOwnPropertyDescriptor:mi,getOwnPropertyNames:hi,getOwnPropertySymbols:ui,getPrototypeOf:fi}=Object,_t=globalThis,qe=_t.trustedTypes,vi=qe?qe.emptyScript:``,gi=_t.reactiveElementPolyfillSupport,mt=(t,i)=>t,ht={toAttribute(t,i){switch(i){case Boolean:t=t?vi:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,i){let e=t;switch(i){case Boolean:e=t!==null;break;case Number:e=t===null?null:Number(t);break;case Object:case Array:try{e=JSON.parse(t)}catch{e=null}}return e}},zt=(t,i)=>!di(t,i),Ne={attribute:!0,type:String,converter:ht,reflect:!1,useDefault:!1,hasChanged:zt};Symbol.metadata??=Symbol(`metadata`),_t.litPropertyMetadata??=new WeakMap;var O=class extends HTMLElement{static addInitializer(i){this._$Ei(),(this.l??=[]).push(i)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(i,e=Ne){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(i)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(i,e),!e.noAccessor){let a=Symbol(),s=this.getPropertyDescriptor(i,a,e);s!==void 0&&ci(this.prototype,i,s)}}static getPropertyDescriptor(i,e,a){let{get:s,set:h}=mi(this.prototype,i)??{get(){return this[e]},set(u){this[e]=u}};return{get:s,set(u){let v=s?.call(this);h?.call(this,u),this.requestUpdate(i,v,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(i){return this.elementProperties.get(i)??Ne}static _$Ei(){if(this.hasOwnProperty(mt(`elementProperties`)))return;let i=fi(this);i.finalize(),i.l!==void 0&&(this.l=[...i.l]),this.elementProperties=new Map(i.elementProperties)}static finalize(){if(this.hasOwnProperty(mt(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(mt(`properties`))){let e=this.properties,a=[...hi(e),...ui(e)];for(let s of a)this.createProperty(s,e[s])}let i=this[Symbol.metadata];if(i!==null){let e=litPropertyMetadata.get(i);if(e!==void 0)for(let[a,s]of e)this.elementProperties.set(a,s)}this._$Eh=new Map;for(let[e,a]of this.elementProperties){let s=this._$Eu(e,a);s!==void 0&&this._$Eh.set(s,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(i){let e=[];if(Array.isArray(i)){let a=new Set(i.flat(Infinity).reverse());for(let s of a)e.unshift(Qt(s))}else i!==void 0&&e.push(Qt(i));return e}static _$Eu(i,e){let a=e.attribute;return a===!1?void 0:typeof a==`string`?a:typeof i==`string`?i.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(i=>this.enableUpdating=i),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(i=>i(this))}addController(i){(this._$EO??=new Set).add(i),this.renderRoot!==void 0&&this.isConnected&&i.hostConnected?.()}removeController(i){this._$EO?.delete(i)}_$E_(){let i=new Map,e=this.constructor.elementProperties;for(let a of e.keys())this.hasOwnProperty(a)&&(i.set(a,this[a]),delete this[a]);i.size>0&&(this._$Ep=i)}createRenderRoot(){let i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Fe(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(i=>i.hostConnected?.())}enableUpdating(i){}disconnectedCallback(){this._$EO?.forEach(i=>i.hostDisconnected?.())}attributeChangedCallback(i,e,a){this._$AK(i,a)}_$ET(i,e){let a=this.constructor.elementProperties.get(i),s=this.constructor._$Eu(i,a);if(s!==void 0&&a.reflect===!0){let h=(a.converter?.toAttribute!==void 0?a.converter:ht).toAttribute(e,a.type);this._$Em=i,h==null?this.removeAttribute(s):this.setAttribute(s,h),this._$Em=null}}_$AK(i,e){let a=this.constructor,s=a._$Eh.get(i);if(s!==void 0&&this._$Em!==s){let h=a.getPropertyOptions(s),u=typeof h.converter==`function`?{fromAttribute:h.converter}:h.converter?.fromAttribute!==void 0?h.converter:ht;this._$Em=s;let v=u.fromAttribute(e,h.type);this[s]=v??this._$Ej?.get(s)??v,this._$Em=null}}requestUpdate(i,e,a,s=!1,h){if(i!==void 0){let u=this.constructor;if(s===!1&&(h=this[i]),a??=u.getPropertyOptions(i),!((a.hasChanged??zt)(h,e)||a.useDefault&&a.reflect&&h===this._$Ej?.get(i)&&!this.hasAttribute(u._$Eu(i,a))))return;this.C(i,e,a)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(i,e,{useDefault:a,reflect:s,wrapped:h},u){a&&!(this._$Ej??=new Map).has(i)&&(this._$Ej.set(i,u??e??this[i]),h!==!0||u!==void 0)||(this._$AL.has(i)||(this.hasUpdated||a||(e=void 0),this._$AL.set(i,e)),s===!0&&this._$Em!==i&&(this._$Eq??=new Set).add(i))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let i=this.scheduleUpdate();return i!=null&&await i,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,h]of this._$Ep)this[s]=h;this._$Ep=void 0}let a=this.constructor.elementProperties;if(a.size>0)for(let[s,h]of a){let{wrapped:u}=h,v=this[s];u!==!0||this._$AL.has(s)||v===void 0||this.C(s,void 0,h,v)}}let i=!1,e=this._$AL;try{i=this.shouldUpdate(e),i?(this.willUpdate(e),this._$EO?.forEach(a=>a.hostUpdate?.()),this.update(e)):this._$EM()}catch(a){throw i=!1,this._$EM(),a}i&&this._$AE(e)}willUpdate(i){}_$AE(i){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(i)),this.updated(i)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(i){return!0}update(i){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(i){}firstUpdated(i){}};O.elementStyles=[],O.shadowRootOptions={mode:`open`},O[mt(`elementProperties`)]=new Map,O[mt(`finalized`)]=new Map,gi?.({ReactiveElement:O}),(_t.reactiveElementVersions??=[]).push(`2.1.2`);var ne=globalThis;var Oe=t=>t;var Et=ne.trustedTypes;var He=Et?Et.createPolicy(`lit-html`,{createHTML:t=>t}):void 0;var Ze=`$lit$`;var j=`lit$${Math.random().toFixed(9).slice(2)}$`;var Je=`?`+j;var bi=`<${Je}>`;var Y=document;var ft=()=>Y.createComment(``);var vt=t=>t===null||typeof t!=`object`&&typeof t!=`function`;var se=Array.isArray;var ki=t=>se(t)||typeof t?.[Symbol.iterator]==`function`;var te=`[ 	
\f\r]`;var ut=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;var je=/-->/g;var Ve=/>/g;var J=RegExp(`>|${te}(?:([^\\s"'>=/]+)(${te}*=${te}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,`g`);var Ue=/'/g;var Ge=/"/g;var Xe=/^(?:script|style|textarea|title)$/i;var le=t=>(i,...e)=>({_$litType$:t,strings:i,values:e});var n=le(1);var k=le(2);var Q=Symbol.for(`lit-noChange`);var m=Symbol.for(`lit-nothing`);var We=new WeakMap;var X=Y.createTreeWalker(Y,129);function Ye(t,i){if(!se(t)||!t.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return He!==void 0?He.createHTML(i):i}var yi=(t,i)=>{let e=t.length-1,a=[],s,h=i===2?`<svg>`:i===3?`<math>`:``,u=ut;for(let v=0;v<e;v++){let f=t[v],b,$,w=-1,P=0;for(;P<f.length&&(u.lastIndex=P,$=u.exec(f),$!==null);)P=u.lastIndex,u===ut?$[1]===`!--`?u=je:$[1]!==void 0?u=Ve:$[2]!==void 0?(Xe.test($[2])&&(s=RegExp(`</`+$[2],`g`)),u=J):$[3]!==void 0&&(u=J):u===J?$[0]===`>`?(u=s??ut,w=-1):$[1]===void 0?w=-2:(w=u.lastIndex-$[2].length,b=$[1],u=$[3]===void 0?J:$[3]===`"`?Ge:Ue):u===Ge||u===Ue?u=J:u===je||u===Ve?u=ut:(u=J,s=void 0);let R=u===J&&t[v+1].startsWith(`/>`)?` `:``;h+=u===ut?f+bi:w>=0?(a.push(b),f.slice(0,w)+Ze+f.slice(w)+j+R):f+j+(w===-2?v:R)}return[Ye(t,h+(t[e]||`<?>`)+(i===2?`</svg>`:i===3?`</math>`:``)),a]};var gt=class t{constructor({strings:i,_$litType$:e},a){let s;this.parts=[];let h=0,u=0,v=i.length-1,f=this.parts,[b,$]=yi(i,e);if(this.el=t.createElement(b,a),X.currentNode=this.el.content,e===2||e===3){let w=this.el.content.firstChild;w.replaceWith(...w.childNodes)}for(;(s=X.nextNode())!==null&&f.length<v;){if(s.nodeType===1){if(s.hasAttributes())for(let w of s.getAttributeNames())if(w.endsWith(Ze)){let P=$[u++],R=s.getAttribute(w).split(j),wt=/([.?@])?(.*)/.exec(P);f.push({type:1,index:h,name:wt[2],strings:R,ctor:wt[1]===`.`?oe:wt[1]===`?`?re:wt[1]===`@`?ie:it}),s.removeAttribute(w)}else w.startsWith(j)&&(f.push({type:6,index:h}),s.removeAttribute(w));if(Xe.test(s.tagName)){let w=s.textContent.split(j),P=w.length-1;if(P>0){s.textContent=Et?Et.emptyScript:``;for(let R=0;R<P;R++)s.append(w[R],ft()),X.nextNode(),f.push({type:2,index:++h});s.append(w[P],ft())}}}else if(s.nodeType===8)if(s.data===Je)f.push({type:2,index:h});else{let w=-1;for(;(w=s.data.indexOf(j,w+1))!==-1;)f.push({type:7,index:h}),w+=j.length-1}h++}}static createElement(i,e){let a=Y.createElement(`template`);return a.innerHTML=i,a}};function rt(t,i,e=t,a){if(i===Q)return i;let s=a!==void 0?e._$Co?.[a]:e._$Cl,h=vt(i)?void 0:i._$litDirective$;return s?.constructor!==h&&(s?._$AO?.(!1),h===void 0?s=void 0:(s=new h(t),s._$AT(t,e,a)),a!==void 0?(e._$Co??=[])[a]=s:e._$Cl=s),s!==void 0&&(i=rt(t,s._$AS(t,i.values),s,a)),i}var ee=class{constructor(i,e){this._$AV=[],this._$AN=void 0,this._$AD=i,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(i){let{el:{content:e},parts:a}=this._$AD,s=(i?.creationScope??Y).importNode(e,!0);X.currentNode=s;let h=X.nextNode(),u=0,v=0,f=a[0];for(;f!==void 0;){if(u===f.index){let b;f.type===2?b=new bt(h,h.nextSibling,this,i):f.type===1?b=new f.ctor(h,f.name,f.strings,this,i):f.type===6&&(b=new ae(h,this,i)),this._$AV.push(b),f=a[++v]}u!==f?.index&&(h=X.nextNode(),u++)}return X.currentNode=Y,s}p(i){let e=0;for(let a of this._$AV)a!==void 0&&(a.strings!==void 0?(a._$AI(i,a,e),e+=a.strings.length-2):a._$AI(i[e])),e++}};var bt=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(i,e,a,s){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=i,this._$AB=e,this._$AM=a,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let i=this._$AA.parentNode,e=this._$AM;return e!==void 0&&i?.nodeType===11&&(i=e.parentNode),i}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(i,e=this){i=rt(this,i,e),vt(i)?i===m||i==null||i===``?(this._$AH!==m&&this._$AR(),this._$AH=m):i!==this._$AH&&i!==Q&&this._(i):i._$litType$!==void 0?this.$(i):i.nodeType!==void 0?this.T(i):ki(i)?this.k(i):this._(i)}O(i){return this._$AA.parentNode.insertBefore(i,this._$AB)}T(i){this._$AH!==i&&(this._$AR(),this._$AH=this.O(i))}_(i){this._$AH!==m&&vt(this._$AH)?this._$AA.nextSibling.data=i:this.T(Y.createTextNode(i)),this._$AH=i}$(i){let{values:e,_$litType$:a}=i,s=typeof a==`number`?this._$AC(i):(a.el===void 0&&(a.el=gt.createElement(Ye(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===s)this._$AH.p(e);else{let h=new ee(s,this),u=h.u(this.options);h.p(e),this.T(u),this._$AH=h}}_$AC(i){let e=We.get(i.strings);return e===void 0&&We.set(i.strings,e=new gt(i)),e}k(i){se(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,a,s=0;for(let h of i)s===e.length?e.push(a=new t(this.O(ft()),this.O(ft()),this,this.options)):a=e[s],a._$AI(h),s++;s<e.length&&(this._$AR(a&&a._$AB.nextSibling,s),e.length=s)}_$AR(i=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);i!==this._$AB;){let a=Oe(i).nextSibling;Oe(i).remove(),i=a}}setConnected(i){this._$AM===void 0&&(this._$Cv=i,this._$AP?.(i))}};var it=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(i,e,a,s,h){this.type=1,this._$AH=m,this._$AN=void 0,this.element=i,this.name=e,this._$AM=s,this.options=h,a.length>2||a[0]!==``||a[1]!==``?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=m}_$AI(i,e=this,a,s){let h=this.strings,u=!1;if(h===void 0)i=rt(this,i,e,0),u=!vt(i)||i!==this._$AH&&i!==Q,u&&(this._$AH=i);else{let v=i,f,b;for(i=h[0],f=0;f<h.length-1;f++)b=rt(this,v[a+f],e,f),b===Q&&(b=this._$AH[f]),u||=!vt(b)||b!==this._$AH[f],b===m?i=m:i!==m&&(i+=(b??``)+h[f+1]),this._$AH[f]=b}u&&!s&&this.j(i)}j(i){i===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,i??``)}};var oe=class extends it{constructor(){super(...arguments),this.type=3}j(i){this.element[this.name]=i===m?void 0:i}};var re=class extends it{constructor(){super(...arguments),this.type=4}j(i){this.element.toggleAttribute(this.name,!!i&&i!==m)}};var ie=class extends it{constructor(i,e,a,s,h){super(i,e,a,s,h),this.type=5}_$AI(i,e=this){if((i=rt(this,i,e,0)??m)===Q)return;let a=this._$AH,s=i===m&&a!==m||i.capture!==a.capture||i.once!==a.once||i.passive!==a.passive,h=i!==m&&(a===m||s);s&&this.element.removeEventListener(this.name,this,a),h&&this.element.addEventListener(this.name,this,i),this._$AH=i}handleEvent(i){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,i):this._$AH.handleEvent(i)}};var ae=class{constructor(i,e,a){this.element=i,this.type=6,this._$AN=void 0,this._$AM=e,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(i){rt(this,i)}};var xi=ne.litHtmlPolyfillSupport;xi?.(gt,bt),(ne.litHtmlVersions??=[]).push(`3.3.3`);var Qe=(t,i,e)=>{let a=e?.renderBefore??i,s=a._$litPart$;if(s===void 0){let h=e?.renderBefore??null;a._$litPart$=s=new bt(i.insertBefore(ft(),h),h,void 0,e??{})}return s._$AI(t),s};var pe=globalThis;var V=class extends O{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let i=super.createRenderRoot();return this.renderOptions.renderBefore??=i.firstChild,i}update(i){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(i),this._$Do=Qe(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Q}};V._$litElement$=!0,V.finalized=!0,pe.litElementHydrateSupport?.({LitElement:V});var wi=pe.litElementPolyfillSupport;wi?.({LitElement:V});(pe.litElementVersions??=[]).push(`4.2.2`);var to=ot;var g=Z(`(max-width: ${ot.compact})`);var U=Z(`(max-width: ${ot.medium})`);var at=Z(`(max-width: ${ot.expanded})`);var eo=Z(`(max-width: ${ot.wide})`);var de=l`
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
`;var ce=l`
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
`;var me=l`
  :where(button, input, select, textarea, a, [tabindex]):focus-visible {
    outline: 2px solid color-mix(in srgb, var(--kanonis-color-focus) 82%, white);
    outline-offset: 3px;
  }
`;var he=l`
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
`;var nt=l`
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
`;var $i=l`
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
`;var T=l`
  .surface {
    background: var(--kanonis-gradient-surface, var(--kanonis-color-bg-surface));
    border: 1px solid var(--kanonis-color-border-default);
    border-top-color: var(--kanonis-color-border-highlight, var(--kanonis-color-border-default));
    border-radius: var(--kanonis-radius-lg);
    box-shadow: var(--kanonis-shadow-panel, var(--kanonis-shadow-sm));
  }
`;var kt=l`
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
`;var G=l`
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
`;var c=[de,ce,me,he];var st=[de,ce,me,he,nt];var D=[de,ce,me,he,nt,$i,kt];var Ki={attribute:!0,type:String,converter:ht,reflect:!1,hasChanged:zt};var Si=(t=Ki,i,e)=>{let{kind:a,metadata:s}=e,h=globalThis.litPropertyMetadata.get(s);if(h===void 0&&globalThis.litPropertyMetadata.set(s,h=new Map),a===`setter`&&((t=Object.create(t)).wrapped=!0),h.set(e.name,t),a===`accessor`){let{name:u}=e;return{set(v){let f=i.get.call(this);i.set.call(this,v),this.requestUpdate(u,f,t,!0,v)},init(v){return v!==void 0&&this.C(u,void 0,t,v),v}}}if(a===`setter`){let{name:u}=e;return function(v){let f=this[u];i.call(this,v),this.requestUpdate(u,f,t,!0,v)}}throw Error(`Unsupported decorator location: `+a)};function r(t){return(i,e)=>typeof e==`object`?Si(t,i,e):((a,s,h)=>{let u=s.hasOwnProperty(h);return s.constructor.createProperty(h,a),u?Object.getOwnPropertyDescriptor(s,h):void 0})(t,i,e)}function S(t){return r(V$1(k$2({},t),{state:!0,attribute:!1}))}var W=(t,i,e)=>(e.configurable=!0,e.enumerable=!0,Reflect.decorate&&typeof i!=`object`&&Object.defineProperty(t,i,e),e);function z(t,i){return(e,a,s)=>{let h=u=>u.renderRoot?.querySelector(t)??null;if(i){let{get:u,set:v}=typeof a==`object`?e:s??(()=>{let f=Symbol();return{get(){return this[f]},set(b){this[f]=b}}})();return W(e,a,{get(){let f=u.call(this);return f===void 0&&(f=h(this),(f!==null||this.hasUpdated)&&v.call(this,f)),f}})}return W(e,a,{get(){return h(this)}})}}function q(t){return(i,e)=>{let{slot:a,selector:s}=t??{},h=`slot`+(a?`[name=${a}]`:`:not([name])`);return W(i,e,{get(){let v=(this.renderRoot?.querySelector(h))?.assignedElements(t)??[];return s===void 0?v:v.filter(f=>f.matches(s))}})}}var d=class extends V{emit(i,e){let a=new CustomEvent(i,{detail:e,bubbles:!0,composed:!0});return this.dispatchEvent(a),a}};function p(t,i){customElements.get(t)||customElements.define(t,i)}var oo=(()=>{class t extends d{constructor(){super(...arguments),this.label=`Actions`}static{this.styles=[st,l`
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
    `]}render(){return n`<div role="group" aria-label=${this.label} part="group"><slot></slot></div>`}}return WI([r()],t.prototype,`label`,void 0),t})();var At=(t,i,e)=>{let a=i.form??t.closest(`form`);e===`submit`&&a?.requestSubmit(),e===`reset`&&a?.reset()};var ro=(()=>{class t extends d{static{this.formAssociated=!0}static{this.styles=[st,l`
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
    `]}constructor(){super(),this.size=`medium`,this.disabled=!1,this.label=``,this.type=`button`,this.internals=this.attachInternals()}formDisabledCallback(e){this.disabled=e}click(){this.shadowRoot?.querySelector(`button`)?.click()}render(){return n`<button
      part="button"
      type="button"
      ?disabled=${this.disabled}
      aria-label=${this.label||m}
      @click=${()=>At(this,this.internals,this.type)}
    >
      <slot></slot>
    </button>`}}return WI([r({reflect:!0})],t.prototype,`size`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`disabled`,void 0),WI([r()],t.prototype,`label`,void 0),WI([r()],t.prototype,`type`,void 0),t})();var io=(()=>{class t extends d{static{this.formAssociated=!0}static{this.styles=[st,G,l`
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
    `]}constructor(){super(),this.variant=`primary`,this.size=`medium`,this.disabled=!1,this.loading=!1,this.fullWidth=!1,this.type=`button`,this.href=``,this.target=``,this.rel=``,this.internals=this.attachInternals()}formDisabledCallback(e){this.disabled=e}click(){this.shadowRoot?.querySelector(`button, a`)?.click()}render(){let e=n`<span class="prefix" part="prefix"
        >${this.loading?n`<span class="spinner" aria-hidden="true"></span>`:n`<slot name="prefix"></slot>`}</span
      ><span part="label"><slot></slot></span><slot name="suffix"></slot>`;return this.href?n`<a
        part="button"
        href=${this.disabled||this.loading?m:this.href}
        target=${this.target||m}
        rel=${this.rel||(this.target===`_blank`?`noopener noreferrer`:m)}
        aria-disabled=${this.disabled||this.loading?`true`:m}
        aria-busy=${this.loading?`true`:m}
        @click=${a=>{(this.disabled||this.loading)&&a.preventDefault()}}
      >${e}</a>`:n`<button
      part="button"
      type="button"
      ?disabled=${this.disabled||this.loading}
      aria-busy=${this.loading?`true`:m}
      @click=${()=>At(this,this.internals,this.type)}
    >
      ${e}
    </button>`}}return WI([r({reflect:!0})],t.prototype,`variant`,void 0),WI([r({reflect:!0})],t.prototype,`size`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`disabled`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`loading`,void 0),WI([r({type:Boolean,attribute:`full-width`,reflect:!0})],t.prototype,`fullWidth`,void 0),WI([r()],t.prototype,`type`,void 0),WI([r()],t.prototype,`href`,void 0),WI([r()],t.prototype,`target`,void 0),WI([r()],t.prototype,`rel`,void 0),t})();var ao={plus:k`<path d="M12 5v14M5 12h14" />`,search:k`<circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" />`,refresh:k`<path d="M20 11a8 8 0 1 0-2 5.5M20 4v7h-7" />`,"chevron-left":k`<path d="m15 18-6-6 6-6" />`,"chevron-right":k`<path d="m9 18 6-6-6-6" />`,"chevron-down":k`<path d="m6 9 6 6 6-6" />`,home:k`<path d="m3 11 9-8 9 8v9a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z" />`,table:k`<rect x="3" y="4" width="18" height="16" rx="1" /><path
      d="M3 9h18M8 4v16M15 4v16"
    />`,calendar:k`<rect x="3" y="5" width="18" height="16" rx="2" /><path
      d="M16 3v4M8 3v4M3 10h18"
    />`,settings:k`<circle cx="12" cy="12" r="3" /><path
      d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"
    />`,upload:k`<path d="M12 16V3m0 0L7 8m5-5 5 5M4 15v5h16v-5" />`,user:k`<circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" />`,close:k`<path d="m6 6 12 12M18 6 6 18" />`,check:k`<path d="m5 12 4 4L19 6" />`,alert:k`<path d="M12 3 2.5 20h19ZM12 9v4m0 3h.01" />`,info:k`<circle cx="12" cy="12" r="9" /><path d="M12 11v6m0-10h.01" />`,menu:k`<path d="M4 7h16M4 12h16M4 17h16" />`,wallet:k`<path
    d="M3 6h16a2 2 0 0 1 2 2v10H5a2 2 0 0 1-2-2Zm0 0 3-3h12v3m-1 5h4v4h-4a2 2 0 1 1 0-4Z"
  />`,chart:k`<path d="M4 20V10m6 10V4m6 16v-7m4 7H2" />`,database:k`<ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7" />`,network:k`<circle cx="12" cy="5" r="2.5" /><circle cx="5" cy="18" r="2.5" /><circle cx="19" cy="18" r="2.5" /><path d="m10.8 7.2-4.6 8.6m7-8.6 4.6 8.6M7.5 18h9" />`,book:k`<path d="M4 4.5A3.5 3.5 0 0 1 7.5 4H12v16H7.5A3.5 3.5 0 0 0 4 23Zm16 0A3.5 3.5 0 0 0 16.5 4H12v16h4.5a3.5 3.5 0 0 1 3.5 3Z" />`,history:k`<path d="M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5M12 7v5l3 2" />`,code:k`<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-5 3 2-16" />`,globe:k`<circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.4 3 14.6 0 18M12 3c-3 3.4-3 14.6 0 18" />`,"sign-out":k`<path d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5m5-4 4-4-4-4m4 4H9" />`,edit:k`<path d="M4 20h4L19 9l-4-4L4 16v4Zm9-13 4 4M14 5l2-2 4 4-2 2" />`,trash:k`<path d="M4 7h16M9 7V4h6v3m3 0-1 14H7L6 7m4 4v6m4-6v6" />`,"arrow-right":k`<path d="M5 12h14m-5-5 5 5-5 5" />`};p(`kanonis-icon`,(()=>{class t extends d{constructor(){super(...arguments),this.name=`info`,this.label=``}static{this.styles=[c,l`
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
    `]}render(){return n`<svg
      viewBox="0 0 24 24"
      role=${this.label?`img`:`presentation`}
      aria-label=${this.label||m}
      aria-hidden=${this.label?m:`true`}
      part="svg"
    >
      ${ao[this.name]??ao.info}
    </svg>`}}return WI([r()],t.prototype,`name`,void 0),WI([r()],t.prototype,`label`,void 0),t})());p(`kanonis-button`,io);p(`kanonis-icon-button`,ro);p(`kanonis-button-group`,oo);var Tt=(()=>{class t extends d{constructor(){super(...arguments),this.columns=[],this.rows=[],this.caption=``,this.label=`Data table`,this.description=``,this.emptyMessage=`No results`,this.rowKey=`id`,this.selectedKey=``,this.selectable=!1,this.busy=!1,this.focusableOverflow=!0,this.loadingLabel=`Loading data`,this.announcementDelay=750,this.page=1,this.pageSize=0,this.totalRows=0,this.density=`comfortable`,this.sortKey=``,this.sortDirection=`ascending`,this.announcement=``}static{this.styles=[c,kt,G,l`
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
    `]}disconnectedCallback(){super.disconnectedCallback(),this.announcementTimer&&globalThis.clearTimeout(this.announcementTimer)}willUpdate(){this.page=Math.min(this.pageCount(),Math.max(1,Math.floor(this.page)||1))}updated(e){if(e.has(`busy`)){if(this.announcementTimer&&globalThis.clearTimeout(this.announcementTimer),!this.busy){e.get(`busy`)===!0&&(this.announcement=`${this.label} loaded`);return}this.announcement=``,this.announcementTimer=globalThis.setTimeout(()=>{this.busy&&(this.announcement=this.loadingLabel)},this.announcementDelay)}}announce(e){this.announcement=``,globalThis.setTimeout(()=>this.announcement=e,20)}sort(e){if(!e.sortable||this.busy)return;let a=String(e.key);this.sortDirection=this.sortKey===a&&this.sortDirection===`ascending`?`descending`:`ascending`,this.sortKey=a,this.announce(`${e.label} sorted ${this.sortDirection}`),this.emit(`kanonis-sort`,{key:a,direction:this.sortDirection})}sortedRows(){let e=this.rows.map((u,v)=>({row:u,index:v}));if(!this.sortKey)return e;let a=this.sortDirection===`ascending`?1:-1,s=this.sortKey,h=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});return e.sort((u,v)=>{let f=u.row[s],b=v.row[s];return f==null?b==null?0:1:b==null?-1:(typeof f==`number`&&typeof b==`number`?f-b:h.compare(String(f),String(b)))*a})}select(e,a){if(!this.selectable||this.busy)return;let s=String(e[this.rowKey]??a);this.selectedKey=s,this.emit(`kanonis-row-select`,{row:e,index:a,key:s})}rowKeydown(e,a,s){!this.selectable||this.busy||e.target!==e.currentTarget||(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),this.select(a,s))}rowClick(e,a,s){let h=e.composedPath(),u=h.slice(0,h.indexOf(e.currentTarget)).some(v=>v instanceof Element&&v.matches(`button, a, input, select, textarea, [role="button"], [role="link"], [contenteditable], [tabindex]`));!e.defaultPrevented&&!u&&this.select(a,s)}pageCount(){return this.pageSize>0?Math.max(1,Math.ceil((this.totalRows||this.rows.length)/this.pageSize)):1}visibleRows(e){if(!(this.pageSize>0)||this.totalRows>this.rows.length)return e;let a=(Math.max(1,this.page)-1)*this.pageSize;return e.slice(a,a+this.pageSize)}changePage(e){if(this.busy)return;let a=Math.min(this.pageCount(),Math.max(1,e));a!==this.page&&(this.page=a,this.announce(`${this.label}, page ${a} of ${this.pageCount()}`),this.emit(`kanonis-page-change`,{page:a}))}render(){let e=this.visibleRows(this.sortedRows()),a=this.caption||this.label,s=this.pageCount(),h=this.totalRows||this.rows.length,u=e.length?(this.page-1)*this.pageSize+1:0,v=Math.min(h,u+e.length-1);return n`<div
      class="frame"
      part="frame"
      tabindex=${this.focusableOverflow?`0`:m}
      aria-label=${this.focusableOverflow?`${a} scroll area`:m}
    >
      <table
        part="table"
        aria-label=${this.caption?m:a}
        aria-describedby=${this.description?`table-description`:m}
        aria-busy=${String(this.busy)}
      >
        ${this.caption?n`<caption>
                ${this.caption}<span id="table-description" class="description"
                  >${this.description}</span
                >
              </caption>`:this.description?n`<caption class="visually-hidden" id="table-description">
                  ${this.description}
                </caption>`:m}
        <thead>
          <tr>
            ${this.columns.map(f=>n`<th scope="col" class=${f.numeric?`numeric`:f.align??`start`} style=${f.width?`width:${f.width}`:m} aria-sort=${this.sortKey===String(f.key)?this.sortDirection:f.sortable?`none`:m}>${f.sortable?n`<button class="sort ${f.numeric?`end`:f.align??`start`}" type="button" ?disabled=${this.busy} @click=${()=>this.sort(f)}>${f.label}<span class="indicator" aria-hidden="true">${this.sortKey===String(f.key)?this.sortDirection===`ascending`?`↑`:`↓`:`↕`}</span></button>`:f.label}</th>`)}
          </tr>
        </thead>
        <tbody>
          ${e.length?e.map(({row:f,index:b})=>n`<tr
                      data-interactive=${this.selectable?!0:m}
                      data-selected=${String(f[this.rowKey]??b)===this.selectedKey?!0:m}
                      tabindex=${this.selectable?`0`:m}
                      @click=${$=>this.rowClick($,f,b)}
                      @keydown=${$=>this.rowKeydown($,f,b)}
                    >
                      ${this.columns.map($=>{let w=f[String($.key)],P=$.format?.(w,f)??w??`—`,R=$.numeric?`numeric`:$.align??`start`;return $.rowHeader?n`<th scope="row" class=${R}>${P}</th>`:n`<td class=${R}>${P}</td>`})}
                    </tr>`):n`<tr>
                  <td class="empty" colspan=${Math.max(1,this.columns.length)}>
                    ${this.emptyMessage}
                  </td>
                </tr>`}
        </tbody>
      </table>
      ${s>1?n`<nav class="pagination" aria-label=${`${a} pagination`}>
              <span class="range">${u}–${Math.max(0,v)} of ${h} rows</span>
              <button
                type="button"
                aria-label="Previous page"
                ?disabled=${this.busy||this.page<=1}
                @click=${()=>this.changePage(this.page-1)}
              >
                ‹
              </button>
              <span aria-current="page">Page ${this.page} of ${s}</span>
              <button
                type="button"
                aria-label="Next page"
                ?disabled=${this.busy||this.page>=s}
                @click=${()=>this.changePage(this.page+1)}
              >
                ›
              </button>
            </nav>`:m}
      ${this.busy?n`<div class="busy" aria-hidden="true"><span class="spinner"></span></div>`:m}
      <span class="visually-hidden" role="status" aria-live="polite" aria-atomic="true"
        >${this.announcement}</span
      >
    </div>`}}return WI([r({attribute:!1})],t.prototype,`columns`,void 0),WI([r({attribute:!1})],t.prototype,`rows`,void 0),WI([r()],t.prototype,`caption`,void 0),WI([r()],t.prototype,`label`,void 0),WI([r()],t.prototype,`description`,void 0),WI([r()],t.prototype,`emptyMessage`,void 0),WI([r()],t.prototype,`rowKey`,void 0),WI([r()],t.prototype,`selectedKey`,void 0),WI([r({type:Boolean})],t.prototype,`selectable`,void 0),WI([r({type:Boolean})],t.prototype,`busy`,void 0),WI([r({type:Boolean,attribute:`focusable-overflow`})],t.prototype,`focusableOverflow`,void 0),WI([r({attribute:`loading-label`})],t.prototype,`loadingLabel`,void 0),WI([r({type:Number,attribute:`announcement-delay`})],t.prototype,`announcementDelay`,void 0),WI([r({type:Number})],t.prototype,`page`,void 0),WI([r({type:Number,attribute:`page-size`})],t.prototype,`pageSize`,void 0),WI([r({type:Number,attribute:`total-rows`})],t.prototype,`totalRows`,void 0),WI([r({reflect:!0})],t.prototype,`density`,void 0),WI([r({attribute:`sort-key`})],t.prototype,`sortKey`,void 0),WI([r({attribute:`sort-direction`})],t.prototype,`sortDirection`,void 0),WI([S()],t.prototype,`announcement`,void 0),t})();p(`kanonis-data-table`,Tt);var so=(()=>{class t extends d{constructor(){super(...arguments),this.name=``,this.src=``,this.size=`medium`}static{this.styles=[c,l`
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
    `]}initials(){return this.name.trim().split(/\s+/).slice(0,2).map(e=>e[0]??``).join(``)||`?`}render(){return n`<span class="avatar" part="avatar" role="img" aria-label=${this.name||`User`}
      >${this.src?n`<img src=${this.src} alt="" />`:this.initials()}</span
    >`}}return WI([r()],t.prototype,`name`,void 0),WI([r()],t.prototype,`src`,void 0),WI([r({reflect:!0})],t.prototype,`size`,void 0),t})();var lo=(()=>{class t extends d{constructor(){super(...arguments),this.tone=`neutral`}static{this.styles=[c,l`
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
    `]}render(){return n`<span class="badge" part="badge"><slot></slot></span>`}}return WI([r({reflect:!0})],t.prototype,`tone`,void 0),t})();var po=(()=>{class t extends d{constructor(){super(...arguments),this.padding=`normal`,this.hasHeader=!1,this.hasFooter=!1}static{this.styles=[c,T,l`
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
    `]}syncSlots(){let e=a=>(this.shadowRoot?.querySelector(`slot[name='${a}']`)?.assignedNodes({flatten:!0})??[]).some(s=>s.nodeType===Node.ELEMENT_NODE||!!s.textContent?.trim());this.hasHeader=e(`header`)||e(`actions`),this.hasFooter=e(`footer`)}render(){return n`<article class="card surface" part="card">
      <div class="header" part="header" ?hidden=${!this.hasHeader}>
        <slot name="header" @slotchange=${this.syncSlots}></slot
        ><slot name="actions" @slotchange=${this.syncSlots}></slot>
      </div>
      <div class="body" part="body"><slot></slot></div>
      <div class="footer" part="footer" ?hidden=${!this.hasFooter}>
        <slot name="footer" @slotchange=${this.syncSlots}></slot>
      </div>
    </article>`}}return WI([r({reflect:!0})],t.prototype,`padding`,void 0),WI([S()],t.prototype,`hasHeader`,void 0),WI([S()],t.prototype,`hasFooter`,void 0),t})();var co=(()=>{class t extends d{constructor(){super(...arguments),this.label=``,this.language=``,this.wrap=!1}static{this.styles=[c,l`
      :host { display: block; min-width: 0; }
      figure { margin: 0; overflow: hidden; border: 1px solid var(--kanonis-color-border-default); border-radius: var(--kanonis-radius-lg); background: var(--kanonis-color-bg-inverse); color: var(--kanonis-color-text-inverse); }
      figcaption { display: flex; justify-content: space-between; gap: var(--kanonis-space-3); padding: var(--kanonis-space-2) var(--kanonis-space-4); border-bottom: 1px solid color-mix(in srgb, currentColor 16%, transparent); color: color-mix(in srgb, currentColor 72%, transparent); font-size: var(--kanonis-font-size-xs); }
      pre { max-width: 100%; margin: 0; padding: var(--kanonis-space-4); overflow: auto; font-family: var(--kanonis-font-mono); font-size: var(--kanonis-font-size-sm); line-height: var(--kanonis-line-height-normal); tab-size: 2; }
      :host([wrap]) pre { white-space: pre-wrap; overflow-wrap: anywhere; }
      pre:focus-visible { outline: 2px solid var(--kanonis-color-focus); outline-offset: -2px; }
    `]}render(){let e=this.label||(this.language?`${this.language} code`:`Code`);return n`<figure part="block">
      ${this.label||this.language?n`<figcaption part="caption"><span>${this.label}</span><span>${this.language}</span></figcaption>`:m}
      <pre part="content" tabindex="0" aria-label=${e}><code><slot></slot></code></pre>
    </figure>`}}return WI([r()],t.prototype,`label`,void 0),WI([r()],t.prototype,`language`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`wrap`,void 0),t})();var mo=(()=>{class t extends d{constructor(){super(...arguments),this.items=[],this.columns=2}static{this.styles=[c,l`
      :host { display: block; }
      dl { display: grid; grid-template-columns: repeat(var(--kanonis-description-columns, 2), minmax(0, 1fr)); gap: var(--kanonis-space-4); margin: 0; }
      div { min-width: 0; padding: var(--kanonis-space-3); border: 1px solid var(--kanonis-color-border-subtle); border-radius: var(--kanonis-radius-md); background: var(--kanonis-color-bg-surface-subtle); }
      dt { color: var(--kanonis-color-text-muted); font-size: var(--kanonis-font-size-xs); font-weight: var(--kanonis-font-weight-semibold); letter-spacing: var(--kanonis-letter-spacing-wide); text-transform: uppercase; }
      dd { margin: var(--kanonis-space-1) 0 0; color: var(--kanonis-color-text-primary); font-weight: var(--kanonis-font-weight-medium); overflow-wrap: anywhere; }
      @media ${g} { dl { grid-template-columns: 1fr; } }
    `]}render(){return n`<dl part="list" style=${`--kanonis-description-columns:${Math.max(1,Math.min(this.columns,4))}`}>
      ${this.items.map(e=>n`<div part="item"><dt part="term">${e.term}</dt><dd part="value">${e.value}</dd></div>`)}
    </dl>`}}return WI([r({attribute:!1})],t.prototype,`items`,void 0),WI([r({type:Number,reflect:!0})],t.prototype,`columns`,void 0),t})();var ho=(()=>{class t extends d{constructor(){super(...arguments),this.label=``,this.value=``,this.detail=``,this.tone=`neutral`}static{this.styles=[c,T,l`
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
    `]}render(){return n`<article class="metric surface" part="metric">
      <span class="label" part="label">${this.label}</span
      ><strong class="value" part="value">${this.value||n`<slot></slot>`}</strong
      ><span class="detail" part="detail">${this.detail}<slot name="detail"></slot></span>
    </article>`}}return WI([r()],t.prototype,`label`,void 0),WI([r()],t.prototype,`value`,void 0),WI([r()],t.prototype,`detail`,void 0),WI([r({reflect:!0})],t.prototype,`tone`,void 0),t})();var uo=(()=>{class t extends d{constructor(){super(...arguments),this.heading=``,this.eyebrow=``,this.description=``}static{this.styles=[c,T,l`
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
    `]}render(){return n`<section class="panel surface" part="panel">
      ${this.heading||this.eyebrow||this.description||this.querySelector(`[slot=header]`)||this.querySelector(`[slot=actions]`)?n`<header part="header">
              <div>
                <slot name="header"
                  >${this.eyebrow?n`<p class="eyebrow">${this.eyebrow}</p>`:m}${this.heading?n`<h2>${this.heading}</h2>`:m}${this.description?n`<p class="description">${this.description}</p>`:m}</slot
                >
              </div>
              <slot name="actions"></slot>
            </header>`:m}
      <div part="body"><slot></slot></div>
    </section>`}}return WI([r()],t.prototype,`heading`,void 0),WI([r()],t.prototype,`eyebrow`,void 0),WI([r()],t.prototype,`description`,void 0),t})();var fo=(()=>{class t extends d{constructor(){super(...arguments),this.tone=`neutral`}static{this.styles=[c,l`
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
    `]}render(){return n`<span class="status" part="status"
      ><span class="dot" part="indicator" aria-hidden="true"></span><slot></slot
    ></span>`}}return WI([r({reflect:!0})],t.prototype,`tone`,void 0),t})();p(`kanonis-badge`,lo);p(`kanonis-status-badge`,fo);p(`kanonis-avatar`,so);p(`kanonis-card`,po);p(`kanonis-code-block`,co);p(`kanonis-description-list`,mo);p(`kanonis-panel`,uo);p(`kanonis-metric`,ho);var vo=(()=>{class t extends d{constructor(){super(...arguments),this.label=`Actions`,this.collapseAtCompact=!1,this.hasOverflow=!1,this.reflowQueued=!1,this.autoOverflow=new Set}static{this.styles=[c,l`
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
      @media ${g} {
        :host([collapse-at-compact]) ::slotted([data-overflow]) {
          display: none;
        }
        :host([collapse-at-compact]) details {
          display: block;
        }
      }
    `]}firstUpdated(){typeof ResizeObserver<`u`&&(this.observer=new ResizeObserver(()=>this.reflow()),this.observer.observe(this)),this.reflow()}disconnectedCallback(){this.observer?.disconnect(),super.disconnectedCallback()}reflow(){this.reflowQueued||(this.reflowQueued=!0,globalThis.setTimeout(()=>{this.reflowQueued=!1;let e=this.collapseAtCompact&&globalThis.matchMedia?.(`(max-width: ${to.compact})`).matches;for(let h of this.autoOverflow)h.slot=``,h.removeAttribute(`data-auto-overflow`);this.autoOverflow.clear();for(let h of this.children)if(h instanceof HTMLElement&&h.hasAttribute(`data-overflow`)){let u=e?`overflow`:``;h.slot!==u&&(h.slot=u)}let a=[...this.children].filter(h=>h instanceof HTMLElement&&h.slot!==`overflow`&&h.getAttribute(`data-priority`)!==`primary`).reverse();for(;this.actionContainer.scrollWidth>this.actionContainer.clientWidth&&a.length;){let h=a.shift();if(!h)break;h.slot=`overflow`,h.setAttribute(`data-auto-overflow`,``),this.autoOverflow.add(h)}let s=this.querySelector(`[slot="overflow"]`)!==null;this.hasOverflow!==s&&(this.hasOverflow=s)}))}render(){return n`<div class="actions" role="toolbar" aria-label=${this.label}>
        <slot @slotchange=${this.reflow}></slot>
      </div>
      <details ?data-has-overflow=${this.hasOverflow}>
        <summary aria-label="More actions">•••</summary>
        <div class="overflow"><slot name="overflow" @slotchange=${this.reflow}></slot></div>
      </details>`}}return WI([r()],t.prototype,`label`,void 0),WI([r({type:Boolean,reflect:!0,attribute:`collapse-at-compact`})],t.prototype,`collapseAtCompact`,void 0),WI([z(`.actions`)],t.prototype,`actionContainer`,void 0),WI([S()],t.prototype,`hasOverflow`,void 0),t})();var go=(()=>{class t extends d{constructor(){super(...arguments),this.name=`Kanonis`,this.symbolOnly=!1}static{this.styles=[c,l`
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
    `]}render(){return n`<svg
        viewBox="0 0 32 32"
        role=${this.symbolOnly?`img`:`presentation`}
        aria-label=${this.symbolOnly?this.name:m}
        aria-hidden=${this.symbolOnly?m:`true`}
      >
        <path fill="currentColor" d="M5 4h8v10l8-10h9L19 16l11 12h-10l-7-9v9H5z" />
      </svg>
      ${this.symbolOnly?m:n`<span>${this.name}</span>`}`}}return WI([r()],t.prototype,`name`,void 0),WI([r({type:Boolean})],t.prototype,`symbolOnly`,void 0),t})();var bo=(()=>{class t extends d{constructor(){super(...arguments),this.value=``,this.label=``,this.selected=!1,this.dismissible=!1,this.disabled=!1}static{this.styles=[c,l`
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
    `]}select(){this.disabled||(this.selected=!this.selected,this.emit(`kanonis-change`,{value:this.value,selected:this.selected}))}dismiss(e){e.stopPropagation(),this.disabled||this.emit(`kanonis-dismiss`,{value:this.value,reason:`button`})}render(){return n`<span class="chip">
      <button
        class="select"
        type="button"
        aria-pressed=${String(this.selected)}
        ?disabled=${this.disabled}
        @click=${this.select}
      >
        <slot>${this.label}</slot>
      </button>
      ${this.dismissible?n`<button
              class="dismiss"
              type="button"
              aria-label=${`Remove ${this.label||this.value}`}
              ?disabled=${this.disabled}
              @click=${this.dismiss}
            >
              ×
            </button>`:m}
    </span>`}}return WI([r()],t.prototype,`value`,void 0),WI([r()],t.prototype,`label`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`selected`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`dismissible`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`disabled`,void 0),t})();var ko=(()=>{class t extends d{constructor(){super(...arguments),this.variant=`empty`,this.label=``}static{this.styles=[c,l`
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
    `]}render(){let e={empty:n`<path class="line" d="M42 48h76v62H42zM58 34h44l10 14H48zM62 75h36" />`,search:n`<circle class="line" cx="72" cy="68" r="30" /><path
          class="line"
          d="m94 90 25 25"
        />`,success:n`<circle class="line" cx="80" cy="80" r="48" /><path
          class="line"
          d="m55 80 17 17 35-39"
        />`,error:n`<circle class="line" cx="80" cy="80" r="48" /><path
          class="line"
          d="m61 61 38 38m0-38L61 99"
        />`}[this.variant];return n`<svg
      viewBox="0 0 160 160"
      role=${this.label?`img`:`presentation`}
      aria-label=${this.label||m}
      aria-hidden=${this.label?m:`true`}
    >
      <circle class="soft" cx="80" cy="80" r="70"></circle>
      ${e}
    </svg>`}}return WI([r()],t.prototype,`variant`,void 0),WI([r()],t.prototype,`label`,void 0),t})();var yo=(()=>{class t extends d{constructor(){super(...arguments),this.label=`Input group`}static{this.styles=[c,l`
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
    `]}render(){return n`<div class="group" role="group" aria-label=${this.label}>
      <span class="affix prefix"><slot name="prefix"></slot></span>
      <span class="control"><slot></slot></span>
      <span class="affix suffix"><slot name="suffix"></slot></span>
    </div>`}}return WI([r()],t.prototype,`label`,void 0),t})();var xo=(()=>{class t extends d{constructor(){super(...arguments),this.message=``,this.politeness=`polite`}static{this.styles=[c,kt]}render(){return n`<span
      class="visually-hidden"
      role=${this.politeness===`assertive`?`alert`:`status`}
      aria-live=${this.politeness}
      aria-atomic="true"
      >${this.message}<slot></slot
    ></span>`}}return WI([r()],t.prototype,`message`,void 0),WI([r()],t.prototype,`politeness`,void 0),t})();var wo=(()=>{class t extends d{constructor(){super(...arguments),this.value=``,this.label=``,this.dragging=!1}static{this.styles=[c,T,l`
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
    `]}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`listitem`)}move(e){this.emit(`kanonis-reorder-request`,{value:this.value,direction:e})}render(){return n`<article class="item surface">
      <span class="handle" aria-hidden="true">⠿</span>
      <div class="content"><slot>${this.label}</slot></div>
      <div class="moves" aria-label=${`Move ${this.label||this.value}`}>
        <button
          type="button"
          aria-label=${`Move ${this.label||this.value} earlier`}
          @click=${()=>this.move(-1)}
        >
          ↑
        </button>
        <button
          type="button"
          aria-label=${`Move ${this.label||this.value} later`}
          @click=${()=>this.move(1)}
        >
          ↓
        </button>
      </div>
    </article>`}}return WI([r({reflect:!0})],t.prototype,`value`,void 0),WI([r()],t.prototype,`label`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`dragging`,void 0),t})();[`a[href]`,`button:not(:disabled)`,`input:not(:disabled)`,`select:not(:disabled)`,`textarea:not(:disabled)`,`[tabindex]:not([tabindex="-1"])`,`kanonis-button:not([disabled])`,`kanonis-icon-button:not([disabled])`,`kanonis-input:not([disabled])`,`kanonis-select:not([disabled])`].join(`,`);function $o(t,i={}){let e=i.document??globalThis.document;if(!e?.body)return;let a=i.assertive?`kanonis-assertive-announcer`:`kanonis-polite-announcer`,s=e.getElementById(a);s||(s=e.createElement(`div`),s.id=a,s.setAttribute(`role`,i.assertive?`alert`:`status`),s.setAttribute(`aria-live`,i.assertive?`assertive`:`polite`),s.setAttribute(`aria-atomic`,`true`),Object.assign(s.style,{position:`fixed`,width:`1px`,height:`1px`,overflow:`hidden`,clipPath:`inset(50%)`,whiteSpace:`nowrap`}),e.body.append(s)),s.textContent=``,globalThis.setTimeout(()=>{s&&(s.textContent=t)},20),globalThis.setTimeout(()=>{s?.textContent===t&&(s.textContent=``)},i.clearAfter??5e3)}var Ko=(()=>{class t extends d{constructor(){super(...arguments),this.label=`Reorder items`,this.request=e=>{e.stopPropagation();let a=this.items.findIndex(s=>s.value===e.detail.value);this.move(a,a+e.detail.direction)}}static{this.styles=[c,l`
      :host {
        display: grid;
        gap: var(--kanonis-space-2);
      }
      .list {
        display: grid;
        gap: var(--kanonis-space-2);
      }
    `]}firstUpdated(){this.addEventListener(`kanonis-reorder-request`,this.request),this.configure()}disconnectedCallback(){this.removeEventListener(`kanonis-reorder-request`,this.request),super.disconnectedCallback()}configure(){for(let e of this.items)e.draggable=!0,e.ondragstart=a=>{this.dragged=e,e.dragging=!0,a.dataTransfer?.setData(`text/plain`,e.value)},e.ondragend=()=>{e.dragging=!1,this.dragged=void 0},e.ondragover=a=>a.preventDefault(),e.ondrop=a=>{a.preventDefault(),!(!this.dragged||this.dragged===e)&&this.move(this.items.indexOf(this.dragged),this.items.indexOf(e))}}move(e,a){if(e<0||a<0||a>=this.items.length||e===a)return;let s=this.items[e],h=this.items[a];if(!s||!h)return;a>e?h.after(s):h.before(s);let u=this.items.map(f=>f.value),v={value:s.value,fromIndex:e,toIndex:a,values:u};$o(`${s.label||s.value} moved to position ${a+1} of ${this.items.length}`,{document:this.ownerDocument}),s.shadowRoot?.querySelector(`button`)?.focus(),this.emit(`kanonis-reorder`,v),this.requestUpdate()}render(){return n`<div class="list" role="list" aria-label=${this.label}>
      <slot @slotchange=${this.configure}></slot>
    </div>`}}return WI([r()],t.prototype,`label`,void 0),WI([q({selector:`kanonis-reorder-item`})],t.prototype,`items`,void 0),t})();var So=(()=>{class t extends d{constructor(){super(...arguments),this.value=``,this.selected=!1,this.disabled=!1,this.label=``}static{this.styles=[c,l`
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
    `]}requestSelection(){this.disabled||this.emit(`kanonis-segment-request`,{value:this.value||this.textContent?.trim()||``})}render(){return n`<button
      type="button"
      role="radio"
      aria-checked=${String(this.selected)}
      tabindex=${this.selected?0:-1}
      ?disabled=${this.disabled}
      @click=${this.requestSelection}
    >
      <slot>${this.label}</slot>
    </button>`}}return WI([r()],t.prototype,`value`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`selected`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`disabled`,void 0),WI([r()],t.prototype,`label`,void 0),t})();var Co=(()=>{class t extends d{constructor(){super(...arguments),this.value=``,this.label=`Options`,this.selectRequested=e=>{e.stopPropagation(),this.select(e.detail.value)}}static{this.styles=[c,l`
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
    `]}firstUpdated(){this.addEventListener(`kanonis-segment-request`,this.selectRequested),this.sync()}disconnectedCallback(){this.removeEventListener(`kanonis-segment-request`,this.selectRequested),super.disconnectedCallback()}sync(){let e=this.segments.filter(a=>!a.disabled);!this.value&&e[0]&&(this.value=e[0].value);for(let a of this.segments)a.selected=a.value===this.value}select(e,a=!1){let s=this.segments.find(h=>h.value===e&&!h.disabled);!s||e===this.value||(this.value=e,this.sync(),a&&s.shadowRoot?.querySelector(`button`)?.focus(),this.emit(`kanonis-change`,{value:e}))}keydown(e){let a=this.segments.filter(u=>!u.disabled);if(!a.length)return;let s=Math.max(0,a.findIndex(u=>u.value===this.value)),h;if(e.key===`Home`)h=0;else if(e.key===`End`)h=a.length-1;else if(e.key===`ArrowRight`||e.key===`ArrowDown`)h=(s+1)%a.length;else if(e.key===`ArrowLeft`||e.key===`ArrowUp`)h=(s-1+a.length)%a.length;else return;e.preventDefault(),this.select(a[h]?.value??``,!0)}render(){return n`<div
      class="group"
      role="radiogroup"
      aria-label=${this.label}
      @keydown=${this.keydown}
    >
      <slot @slotchange=${this.sync}></slot>
    </div>`}}return WI([r()],t.prototype,`value`,void 0),WI([r()],t.prototype,`label`,void 0),WI([q({selector:`kanonis-segment`})],t.prototype,`segments`,void 0),t})();var _o=(()=>{class t extends d{constructor(){super(...arguments),this.label=`Run`,this.menuLabel=`Related actions`,this.open=!1,this.disabled=!1}static{this.styles=[c,l`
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
    `]}primary(){this.disabled||this.emit(`kanonis-activate`,void 0)}toggle(){this.disabled||(this.open=!this.open,this.emit(`kanonis-menu-toggle`,{open:this.open}))}keydown(e){e.key===`Escape`&&this.open&&(e.preventDefault(),this.open=!1,this.shadowRoot?.querySelector(`.toggle`)?.focus())}render(){return n`<div class="group" role="group" aria-label=${this.label} @keydown=${this.keydown}>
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
      ${this.open?n`<div
              class="menu"
              role="menu"
              aria-label=${this.menuLabel}
              @click=${()=>this.open=!1}
            >
              <slot name="menu"></slot>
            </div>`:m}`}}return WI([r()],t.prototype,`label`,void 0),WI([r({attribute:`menu-label`})],t.prototype,`menuLabel`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`open`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`disabled`,void 0),t})();p(`kanonis-live-region`,xo);p(`kanonis-segmented-control`,Co);p(`kanonis-segment`,So);p(`kanonis-action-bar`,vo);p(`kanonis-split-button`,_o);p(`kanonis-input-group`,yo);p(`kanonis-chip`,bo);p(`kanonis-illustration`,ko);p(`kanonis-brand-mark`,go);p(`kanonis-reorder-list`,Ko);p(`kanonis-reorder-item`,wo);var C=l`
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
`;var zo=(()=>{class t extends d{constructor(){super(...arguments),this.heading=``,this.dismissible=!1}static{this.styles=[c,C,l`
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
    `]}close(){this.emit(`kanonis-dismiss`,void 0)}render(){return n`<aside class="banner surface" role="status">
      <div class="copy">
        ${this.heading?n`<strong>${this.heading}</strong>`:m}
        <div><slot></slot></div>
      </div>
      ${this.dismissible?n`<button class="close" type="button" aria-label="Dismiss" @click=${this.close}>×</button>`:m}
    </aside>`}}return WI([r()],t.prototype,`heading`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`dismissible`,void 0),t})();var Ci=l`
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
`;var Eo=(()=>{class t extends d{constructor(){super(...arguments),this.open=!1,this.commands=[],this.placeholder=`Search commands`,this.closeLabel=`Close command palette`,this.query=``,this.activeIndex=0}static{this.styles=[c,C,Ci,l`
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
    `]}filteredCommands(){let e=this.query.trim().toLocaleLowerCase();return this.commands.filter(a=>!e||`${a.label} ${a.description??``}`.toLocaleLowerCase().includes(e))}keydown(e){let a=this.filteredCommands();e.key===`Escape`?(e.preventDefault(),this.open=!1):e.key===`ArrowDown`||e.key===`ArrowUp`?(e.preventDefault(),a.length&&(this.activeIndex=(this.activeIndex+(e.key===`ArrowDown`?1:-1)+a.length)%a.length)):e.key===`Enter`&&a[this.activeIndex]&&this.select(a[this.activeIndex])}select(e){this.emit(`kanonis-command-select`,{id:e.id}),this.open=!1}render(){let e=this.filteredCommands();return n`<button
        class="backdrop"
        aria-label=${this.closeLabel}
        @click=${()=>this.open=!1}
      ></button>
      <section class="panel" role="dialog" aria-label="Command palette" aria-modal="true">
        <div class="search">
          <input
            type="search"
            placeholder=${this.placeholder}
            .value=${this.query}
            @input=${a=>{this.query=a.target.value,this.activeIndex=0}}
            @keydown=${this.keydown}
          />
        </div>
        <ul>
          ${e.length?e.map((a,s)=>n`<li
                      data-active=${s===this.activeIndex?``:m}
                      @click=${()=>this.select(a)}
                    >
                      <span class="copy"
                        ><strong>${a.label}</strong
                        >${a.description?n`<span class="description">${a.description}</span>`:m}</span
                      >${a.shortcut?n`<kbd>${a.shortcut}</kbd>`:m}
                    </li>`):n`<li class="muted">No matching commands</li>`}
        </ul>
      </section>`}}return WI([r({type:Boolean,reflect:!0})],t.prototype,`open`,void 0),WI([r({attribute:!1})],t.prototype,`commands`,void 0),WI([r()],t.prototype,`placeholder`,void 0),WI([r()],t.prototype,`closeLabel`,void 0),WI([S()],t.prototype,`query`,void 0),WI([S()],t.prototype,`activeIndex`,void 0),t})();var Ao=(()=>{class t extends d{constructor(){super(...arguments),this.label=`More actions`,this.open=!1}static{this.styles=[c,C,l`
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
    `]}render(){return n`<div class="menu">
      <button
        aria-haspopup="menu"
        aria-expanded=${this.open}
        @click=${()=>this.open=!this.open}
      >
        ${this.label}</button
      >${this.open?n`<div class="panel surface" role="menu"><slot></slot></div>`:m}
    </div>`}}return WI([r()],t.prototype,`label`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`open`,void 0),t})();var To=(()=>{class t extends d{constructor(){super(...arguments),this.items=[]}static{this.styles=[c,C,l`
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
      @media ${g} {
        dl {
          grid-template-columns: 1fr;
        }
        dd {
          padding-top: 0;
        }
      }
    `]}render(){return n`<dl class="surface">
      ${this.items.map(e=>n`<dt>${e.label}</dt>
            <dd>${e.value}</dd>`)}
    </dl>`}}return WI([r({attribute:!1})],t.prototype,`items`,void 0),t})();var Bo=(()=>{class t extends d{constructor(){super(...arguments),this.query=``,this.placeholder=`Search everything`,this.label=`Global search`}static{this.styles=[c,C,l`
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
    `]}submit(){this.emit(`kanonis-search-submit`,{query:this.query})}render(){return n`<form
      class="search"
      aria-label=${this.label}
      @submit=${e=>{e.preventDefault(),this.submit()}}
    >
      <input
        type="search"
        .value=${this.query}
        placeholder=${this.placeholder}
        @input=${e=>this.query=e.target.value}
      /><button type="submit">Search</button>
    </form>`}}return WI([r()],t.prototype,`query`,void 0),WI([r()],t.prototype,`placeholder`,void 0),WI([r()],t.prototype,`label`,void 0),t})();var Mo=(()=>{class t extends d{constructor(){super(...arguments),this.label=`Navigation`,this.open=!0}static{this.styles=[c,C,l`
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
    `]}render(){return n`<details
      .open=${this.open}
      @toggle=${e=>this.open=e.target.open}
    >
      <summary>${this.label}<span aria-hidden="true">⌄</span></summary>
      <div class="content"><slot></slot></div>
    </details>`}}return WI([r()],t.prototype,`label`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`open`,void 0),t})();var Lo=(()=>{class t extends d{constructor(){super(...arguments),this.notifications=[],this.open=!1,this.label=`Notifications`}static{this.styles=[c,C,l`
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
    `]}markRead(e){this.emit(`kanonis-notification-read`,{id:e})}render(){let e=this.notifications.filter(a=>!a.read).length;return n`<div class="center">
      <button
        aria-expanded=${this.open}
        aria-label=${this.label}
        @click=${()=>this.open=!this.open}
      >
        🔔${e?n`<span class="badge">${e}</span>`:m}</button
      >${this.open?n`<section class="panel surface" aria-label=${this.label}>${this.notifications.length?this.notifications.map(a=>n`<article class="notification" ?data-read=${a.read} @click=${()=>this.markRead(a.id)}><strong>${a.title}</strong>${a.time?n`<span class="muted"> · ${a.time}</span>`:m}${a.body?n`<p>${a.body}</p>`:m}</article>`):n`<p class="muted">No notifications</p>`}</section>`:m}
    </div>`}}return WI([r({attribute:!1})],t.prototype,`notifications`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`open`,void 0),WI([r()],t.prototype,`label`,void 0),t})();var Bt=class extends d{static{this.styles=[c,l`
      :host {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--kanonis-space-2);
        min-width: 0;
      }
    `]}render(){return n`<slot></slot>`}};var Do=(()=>{class t extends d{constructor(){super(...arguments),this.heading=``,this.description=``,this.status=``}static{this.styles=[c,C,l`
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
      @media ${g} {
        .header {
          grid-template-columns: 1fr;
          padding: var(--kanonis-space-4);
        }
      }
    `]}render(){return n`<header class="header surface">
      <div>
        <h1>${this.heading}</h1>
        ${this.description?n`<p class="muted">${this.description}</p>`:m}
        <div class="meta">
          ${this.status?n`<span>${this.status}</span>`:m}<slot name="meta"></slot>
        </div>
      </div>
      <div class="actions"><slot name="actions"></slot></div>
    </header>`}}return WI([r()],t.prototype,`heading`,void 0),WI([r()],t.prototype,`description`,void 0),WI([r()],t.prototype,`status`,void 0),t})();var Po=(()=>{class t extends d{constructor(){super(...arguments),this.tenants=[],this.value=``,this.label=`Workspace`}static{this.styles=[c,C,l`
      select {
        width: 100%;
        min-height: var(--kanonis-control-height-md);
        padding: 0 var(--kanonis-space-3);
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-radius-md);
        background: var(--kanonis-color-bg-surface-subtle);
        color: var(--kanonis-color-text-primary);
      }
    `]}change(e){this.value=e.target.value,this.emit(`kanonis-tenant-change`,{id:this.value})}render(){return n`<label class="surface" style="display:grid;gap:.25rem;padding:.5rem .75rem"
      ><span class="muted">${this.label}</span
      ><select aria-label=${this.label} .value=${this.value} @change=${this.change}>
        ${this.tenants.map(e=>n`<option value=${e.id}>${e.label}</option>`)}
      </select></label
    >`}}return WI([r({attribute:!1})],t.prototype,`tenants`,void 0),WI([r()],t.prototype,`value`,void 0),WI([r()],t.prototype,`label`,void 0),t})();var Io=(()=>{class t extends d{constructor(){super(...arguments),this.name=`User`,this.label=`Open user menu`,this.open=!1}static{this.styles=[c,C,l`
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
    `]}render(){return n`<div class="menu">
      <button
        aria-expanded=${this.open}
        aria-label=${this.label}
        @click=${()=>this.open=!this.open}
      >
        ${this.name}</button
      >${this.open?n`<div class="panel surface" role="menu"><slot></slot></div>`:m}
    </div>`}}return WI([r()],t.prototype,`name`,void 0),WI([r()],t.prototype,`label`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`open`,void 0),t})();var Ro=(()=>{class t extends d{constructor(){super(...arguments),this.tabs=[],this.value=``}static{this.styles=[c,C,l`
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
    `]}select(e){this.value=e,this.emit(`kanonis-tab-change`,{id:e})}close(e,a){a.stopPropagation(),this.emit(`kanonis-tab-close`,{id:e})}render(){return n`<nav class="surface" role="tablist" aria-label="Workspace tabs">
      ${this.tabs.map(e=>n`<div class="tab" role="tab" tabindex="0" aria-selected=${e.id===this.value} @click=${()=>this.select(e.id)}>${e.label}${e.closable?n`<button class="close" type="button" aria-label=${`Close ${e.label}`} @click=${a=>this.close(e.id,a)}>×</button>`:m}</div>`)}
    </nav>`}}return WI([r({attribute:!1})],t.prototype,`tabs`,void 0),WI([r()],t.prototype,`value`,void 0),t})();p(`kanonis-command-palette`,Eo);p(`kanonis-global-search`,Bo);p(`kanonis-tenant-switcher`,Po);p(`kanonis-user-menu`,Io);p(`kanonis-workspace-tabs`,Ro);p(`kanonis-navigation-group`,Mo);p(`kanonis-context-menu`,Ao);p(`kanonis-quick-actions`,Bt);p(`kanonis-record-header`,Do);p(`kanonis-detail-list`,To);p(`kanonis-notification-center`,Lo);p(`kanonis-banner`,zo);var E=l`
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
`;var Fo=(()=>{class t extends d{constructor(){super(...arguments),this.items=[]}static{this.styles=[c,E,l`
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
    `]}render(){return n`<ul class="surface" aria-label="Activity">
      ${this.items.map(e=>n`<li>
            <strong>${e.actor}</strong
            >${e.time?n`<span class="time">${e.time}</span>`:m}
            <p>${e.body}</p>
          </li>`)}
    </ul>`}}return WI([r({attribute:!1})],t.prototype,`items`,void 0),t})();var qo=(()=>{class t extends d{constructor(){super(...arguments),this.status=`draft`,this.states=[`draft`,`pending`,`approved`]}static{this.styles=[c,E,l`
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
    `]}render(){let e=this.status===`rejected`?1:this.states.indexOf(this.status);return n`<div class="flow surface" aria-label="Approval status">
      ${this.states.map((a,s)=>n`<span class="state" ?data-current=${s===e}><span class="dot"></span>${a}</span>${s<this.states.length-1?n`<span class="connector"></span>`:m}`)}${this.status===`rejected`?n`<span class="state" data-current><span class="dot"></span>rejected</span>`:m}
    </div>`}}return WI([r()],t.prototype,`status`,void 0),t})();var No=(()=>{class t extends d{constructor(){super(...arguments),this.changes=[]}static{this.styles=[c,E,l`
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
    `]}render(){return n`<table class="surface" aria-label="Changes">
      <thead>
        <tr>
          <th>Field</th>
          <th>Before</th>
          <th>After</th>
        </tr>
      </thead>
      <tbody>
        ${this.changes.map(e=>n`<tr>
              <th scope="row">${e.field}</th>
              <td class="before">${e.before}</td>
              <td class="after">${e.after}</td>
            </tr>`)}
      </tbody>
    </table>`}}return WI([r({attribute:!1})],t.prototype,`changes`,void 0),t})();var Mt=(()=>{class t extends d{constructor(){super(...arguments),this.label=`Date`,this.value=``,this.min=``,this.max=``}static{this.styles=[c,E,l`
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
    `]}change(e){this.value=e.target.value,this.emit(`kanonis-change`,{value:this.value})}render(){return n`<label
      >${this.label}<input
        type="date"
        .value=${this.value}
        min=${this.min||m}
        max=${this.max||m}
        @change=${this.change}
    /></label>`}}return WI([r()],t.prototype,`label`,void 0),WI([r()],t.prototype,`value`,void 0),WI([r()],t.prototype,`min`,void 0),WI([r()],t.prototype,`max`,void 0),t})();var Oo=(()=>{class t extends d{constructor(){super(...arguments),this.items=[],this.label=`Items`,this.addLabel=`Add item`}static{this.styles=[c,E,l`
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
    `]}add(){this.items=[...this.items,{id:`item-${Date.now()}`,label:``,value:``}],this.emit(`kanonis-items-change`,this.items)}removeItem(e){this.items=this.items.filter(a=>a.id!==e),this.emit(`kanonis-items-change`,this.items)}change(e,a){this.items=this.items.map(s=>s.id===e?V$1(k$2({},s),{value:a}):s),this.emit(`kanonis-items-change`,this.items)}render(){return n`<section class="array" aria-label=${this.label}>
      ${this.items.map(e=>n`<div class="row">
            <label
              >${e.label||`Value`}<input
                .value=${e.value??``}
                @input=${a=>this.change(e.id,a.target.value)} /></label
            ><button
              type="button"
              aria-label="Remove item"
              @click=${()=>this.removeItem(e.id)}
            >
              ×
            </button>
          </div>`)}
      <div class="footer">
        <span class="muted">${this.items.length} item${this.items.length===1?``:`s`}</span
        ><button type="button" @click=${this.add}>${this.addLabel}</button>
      </div>
    </section>`}}return WI([r({attribute:!1})],t.prototype,`items`,void 0),WI([r()],t.prototype,`label`,void 0),WI([r()],t.prototype,`addLabel`,void 0),t})();var Lt=(()=>{class t extends d{constructor(){super(...arguments),this.label=`Choose or drop files`,this.hint=``,this.accept=``,this.multiple=!1,this.disabled=!1,this.busy=!1,this.maxFiles=1,this.files=[],this.dragDepth=0,this.dragging=!1}static{this.styles=[c,G,l`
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
    `]}focus(e){this.input?.focus(e)}open(){!this.disabled&&!this.busy&&this.input?.click()}accepts(e){return this.accept.trim()?this.accept.split(`,`).some(a=>{let s=a.trim().toLowerCase(),h=e.type.toLowerCase(),u=e.name.toLowerCase();return s.startsWith(`.`)?u.endsWith(s):s.endsWith(`/*`)?h.startsWith(s.slice(0,-1)):h===s}):!0}select(e){let a=e.filter(f=>this.accepts(f)),s=e.filter(f=>!this.accepts(f)),h=this.multiple?Math.max(1,this.maxFiles):1,u=a.slice(0,h),v=a.slice(h);this.files=u,u.length&&this.emit(`kanonis-files`,{files:u}),s.length&&this.emit(`kanonis-file-reject`,{files:s,reason:`type`}),v.length&&this.emit(`kanonis-file-reject`,{files:v,reason:`limit`})}changed(){this.select([...this.input.files??[]])}dragEnter(e){e.preventDefault(),!(this.disabled||this.busy)&&(this.dragDepth+=1,this.dragging=!0)}dragOver(e){e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=this.disabled||this.busy?`none`:`copy`)}dragLeave(e){e.preventDefault(),this.dragDepth=Math.max(0,this.dragDepth-1),this.dragDepth||(this.dragging=!1)}drop(e){e.preventDefault(),this.dragDepth=0,this.dragging=!1,!(this.disabled||this.busy)&&this.select([...e.dataTransfer?.files??[]])}render(){let e=this.disabled||this.busy;return n`<label
      class="zone ${this.dragging?`dragging`:``} ${this.disabled?`disabled`:``} ${this.busy?`busy`:``}"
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
        accept=${this.accept||m}
        ?multiple=${this.multiple}
        ?disabled=${e}
        @change=${this.changed}
      />
      <span class="icon" part="icon" aria-hidden="true">
        ${this.busy?n`<span class="spinner"></span>`:n`<slot name="icon">⇧</slot>`}
      </span>
      <strong part="label">${this.label}</strong>
      ${this.hint?n`<small part="hint">${this.hint}</small>`:m}
    </label>`}}return WI([z(`input`)],t.prototype,`input`,void 0),WI([r()],t.prototype,`label`,void 0),WI([r()],t.prototype,`hint`,void 0),WI([r()],t.prototype,`accept`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`multiple`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`disabled`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`busy`,void 0),WI([r({type:Number,attribute:`max-files`})],t.prototype,`maxFiles`,void 0),WI([r({attribute:!1})],t.prototype,`files`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`dragging`,void 0),t})();var Dt=class extends Lt{};var Ho=(()=>{class t extends d{constructor(){super(...arguments),this.heading=``,this.description=``,this.columns=2}static{this.styles=[c,E,l`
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
      @media ${g} {
        .fields {
          grid-template-columns: 1fr;
        }
      }
    `]}updated(){this.style.setProperty(`--columns`,String(Math.max(1,Math.min(4,this.columns))))}render(){return n`<section class="surface">
      <header>
        <div>
          <h2>${this.heading}</h2>
          ${this.description?n`<p class="description">${this.description}</p>`:m}
        </div>
        <slot name="actions"></slot>
      </header>
      <div class="fields"><slot></slot></div>
    </section>`}}return WI([r()],t.prototype,`heading`,void 0),WI([r()],t.prototype,`description`,void 0),WI([r({type:Number})],t.prototype,`columns`,void 0),t})();var Pt=(()=>{class t extends d{constructor(){super(...arguments),this.label=``,this.max=100,this.showValue=!1,this.tone=`accent`}static{this.styles=[c,l`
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
    `]}percentage(){return Math.round(Math.max(0,Math.min(this.value??0,this.max))/Math.max(1,this.max)*100)}render(){let e=this.value!==void 0&&Number.isFinite(this.value);return n`${this.label||this.showValue?n`<div class="header">
              <span>${this.label}</span
              >${this.showValue&&e?n`<span class="value">${this.percentage()}%</span>`:m}
            </div>`:m}<progress
        part="progress"
        aria-label=${this.label||`Progress`}
        max=${Math.max(1,this.max)}
        value=${e?Math.max(0,Math.min(this.value,this.max)):m}
      ></progress>`}}return WI([r()],t.prototype,`label`,void 0),WI([r({type:Number})],t.prototype,`value`,void 0),WI([r({type:Number})],t.prototype,`max`,void 0),WI([r({type:Boolean,attribute:`show-value`})],t.prototype,`showValue`,void 0),WI([r({reflect:!0})],t.prototype,`tone`,void 0),t})();var jo=(()=>{class t extends Pt{constructor(){super(...arguments),this.status=`Processing`}render(){return n`<div aria-label=${this.status}>
      <strong>${this.status}</strong>${super.render()}
    </div>`}}return WI([r()],t.prototype,`status`,void 0),t})();var Vo=(()=>{class t extends d{constructor(){super(...arguments),this.steps=[],this.value=``}static{this.styles=[c,E,l`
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
    `]}select(e){this.value=e,this.emit(`kanonis-step-change`,{id:e})}render(){return n`<nav aria-label="Progress">
      <ol>
        ${this.steps.map((e,a)=>n`<li ?data-active=${e.id===this.value}>
              <button type="button" @click=${()=>this.select(e.id)}>
                <span class="number">${a+1}</span>${e.label}
              </button>
            </li>`)}
      </ol>
    </nav>`}}return WI([r({attribute:!1})],t.prototype,`steps`,void 0),WI([r()],t.prototype,`value`,void 0),t})();var Uo=(()=>{class t extends d{constructor(){super(...arguments),this.tasks=[]}static{this.styles=[c,E,l`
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
    `]}toggle(e){this.tasks=this.tasks.map(a=>a.id===e?V$1(k$2({},a),{completed:!a.completed}):a),this.emit(`kanonis-task-change`,this.tasks)}render(){return n`<ul class="surface" aria-label="Tasks">
      ${this.tasks.map(e=>n`<li ?data-completed=${e.completed}>
            <input
              type="checkbox"
              .checked=${e.completed??!1}
              aria-label=${`Complete ${e.title}`}
              @change=${()=>this.toggle(e.id)}
            /><span class="copy"
              ><strong>${e.title}</strong
              >${e.detail?n`<span class="detail">${e.detail}</span>`:m}</span
            >
          </li>`)}
    </ul>`}}return WI([r({attribute:!1})],t.prototype,`tasks`,void 0),t})();var It=class extends Mt{render(){return n`<label
      >${this.label}<input
        type="time"
        .value=${this.value}
        @change=${i=>{this.value=i.target.value,this.emit(`kanonis-change`,{value:this.value})}}
    /></label>`}};var Go=(()=>{class t extends d{constructor(){super(...arguments),this.items=[]}static{this.styles=[c,E,l`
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
    `]}render(){return n`<ol class="surface">
      ${this.items.map(e=>n`<li>
            <span class="dot"></span>
            <div>
              <strong>${e.title}</strong
              >${e.time?n`<span class="time">${e.time}</span>`:m}${e.body?n`<p>${e.body}</p>`:m}
            </div>
          </li>`)}
    </ol>`}}return WI([r({attribute:!1})],t.prototype,`items`,void 0),t})();p(`kanonis-form-section`,Ho);p(`kanonis-field-array`,Oo);p(`kanonis-date-picker`,Mt);p(`kanonis-time-picker`,It);p(`kanonis-file-upload`,Dt);p(`kanonis-stepper`,Vo);p(`kanonis-approval-flow`,qo);p(`kanonis-task-list`,Uo);p(`kanonis-timeline`,Go);p(`kanonis-activity-feed`,Fo);p(`kanonis-job-status`,jo);p(`kanonis-change-summary`,No);var A=l`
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
`;var Wo=(()=>{class t extends d{constructor(){super(...arguments),this.entries=[]}static{this.styles=[c,A,l`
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
    `]}render(){return n`<table class="surface" aria-label="Audit log">
      <thead>
        <tr>
          <th>Actor</th>
          <th>Action</th>
          <th>Time</th>
        </tr>
      </thead>
      <tbody>
        ${this.entries.map(e=>n`<tr>
              <td>
                <strong>${e.actor}</strong
                >${e.target?n`<small>${e.target}</small>`:m}
              </td>
              <td>
                ${e.action}${e.detail?n`<small>${e.detail}</small>`:m}
              </td>
              <td>${e.time??`—`}</td>
            </tr>`)}
      </tbody>
    </table>`}}return WI([r({attribute:!1})],t.prototype,`entries`,void 0),t})();var Zo=(()=>{class t extends d{constructor(){super(...arguments),this.heading=`Tip`,this.message=`Here is something useful to know.`}static{this.styles=[c,A,l`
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
    `]}render(){return n`<aside class="mark surface" role="note">
      <span class="arrow" aria-hidden="true"></span>
      <h2>${this.heading}</h2>
      <p>${this.message}</p>
      <slot></slot>
    </aside>`}}return WI([r()],t.prototype,`heading`,void 0),WI([r()],t.prototype,`message`,void 0),t})();var Rt=(()=>{class t extends d{constructor(){super(...arguments),this.label=`Code`,this.value=``,this.language=`text`}static{this.styles=[c,A,l`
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
    `]}input(e){this.value=e.target.value,this.emit(`kanonis-input`,{value:this.value})}render(){return n`<label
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
    >`}}return WI([r()],t.prototype,`label`,void 0),WI([r()],t.prototype,`value`,void 0),WI([r()],t.prototype,`language`,void 0),t})();var Jo=(()=>{class t extends d{constructor(){super(...arguments),this.leftLabel=`Before`,this.rightLabel=`After`}static{this.styles=[c,A,l`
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
      @media ${g} {
        .compare {
          grid-template-columns: 1fr;
        }
        .column + .column {
          border-top: 1px solid var(--kanonis-color-border-default);
          border-left: 0;
        }
      }
    `]}render(){return n`<section class="compare surface">
      <div class="column">
        <div class="heading">${this.leftLabel}</div>
        <div class="content"><slot name="left"></slot></div>
      </div>
      <div class="column">
        <div class="heading">${this.rightLabel}</div>
        <div class="content"><slot name="right"></slot></div>
      </div>
    </section>`}}return WI([r()],t.prototype,`leftLabel`,void 0),WI([r()],t.prototype,`rightLabel`,void 0),t})();var Xo=(()=>{class t extends d{constructor(){super(...arguments),this.lines=[]}static{this.styles=[c,A,l`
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
    `]}render(){return n`<pre class="surface" aria-label="Difference">
${this.lines.map(e=>n`<span class="line" ?data-added=${e.type===`added`} ?data-removed=${e.type===`removed`}>${e.type===`added`?`＋`:e.type===`removed`?`－`:` `} ${e.text}</span>`)}</pre>`}}return WI([r({attribute:!1})],t.prototype,`lines`,void 0),t})();var Yo=(()=>{class t extends d{constructor(){super(...arguments),this.heading=`Need help?`,this.description=`Find answers and guidance for this workspace.`}static{this.styles=[c,A,l`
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
    `]}render(){return n`<aside class="panel surface">
      <h2>${this.heading}</h2>
      <p class="body">${this.description}</p>
      <div class="links"><slot name="links"></slot></div>
      <slot></slot>
    </aside>`}}return WI([r()],t.prototype,`heading`,void 0),WI([r()],t.prototype,`description`,void 0),t})();var Qo=(()=>{class t extends Rt{constructor(){super(...arguments),this.invalidMessage=``}render(){let e=this.invalidMessage;try{this.value.trim()&&JSON.parse(this.value)}catch{e=e||`Invalid JSON`}return n`${super.render()}${e?n`<p role="alert" style="color:var(--kanonis-color-danger);font-size:var(--kanonis-font-size-sm)">${e}</p>`:m}`}}return WI([r()],t.prototype,`invalidMessage`,void 0),t})();var tr=(()=>{class t extends d{constructor(){super(...arguments),this.heading=`Scheduled maintenance`,this.message=`Some features may be temporarily unavailable.`,this.until=``}static{this.styles=[c,A,l`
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
    `]}render(){return n`<aside class="notice surface" role="status">
      <span class="icon" aria-hidden="true">⚠</span>
      <div>
        <h2>${this.heading}</h2>
        <p>
          ${this.message}${this.until?n` <strong>Expected ${this.until}.</strong>`:m}
        </p>
      </div>
    </aside>`}}return WI([r()],t.prototype,`heading`,void 0),WI([r()],t.prototype,`message`,void 0),WI([r()],t.prototype,`until`,void 0),t})();var er=(()=>{class t extends d{constructor(){super(...arguments),this.roles=[],this.permissions=[],this.value={}}static{this.styles=[c,A,l`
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
    `]}toggle(e,a,s){this.value=V$1(k$2({},this.value),{[`${e}:${a}`]:s}),this.emit(`kanonis-permission-change`,this.value)}render(){return n`<div class="frame surface">
      <table aria-label="Permissions">
        <thead>
          <tr>
            <th>Permission</th>
            ${this.roles.map(e=>n`<th>${e.label}</th>`)}
          </tr>
        </thead>
        <tbody>
          ${this.permissions.map(e=>n`<tr>
                <th scope="row">${e.label}</th>
                ${this.roles.map(a=>n`<td><input type="checkbox" aria-label=${`${a.label}: ${e.label}`} .checked=${this.value[`${a.id}:${e.id}`]??!1} @change=${s=>this.toggle(a.id,e.id,s.target.checked)} /></td>`)}
              </tr>`)}
        </tbody>
      </table>
    </div>`}}return WI([r({attribute:!1})],t.prototype,`roles`,void 0),WI([r({attribute:!1})],t.prototype,`permissions`,void 0),WI([r({attribute:!1})],t.prototype,`value`,void 0),t})();var or=(()=>{class t extends d{constructor(){super(...arguments),this.label=`Member`,this.tone=`neutral`}static{this.styles=[c,l`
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
    `]}render(){return n`<span class="badge">${this.label}</span>`}}return WI([r()],t.prototype,`label`,void 0),WI([r({reflect:!0})],t.prototype,`tone`,void 0),t})();var rr=(()=>{class t extends d{constructor(){super(...arguments),this.open=!1,this.steps=[],this.index=0}static{this.styles=[c,A,l`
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
    `]}move(e){this.index=Math.min(Math.max(0,this.index+e),Math.max(0,this.steps.length-1)),this.emit(`kanonis-tour-change`,{index:this.index})}render(){let e=this.steps[this.index];return e?n`<section class="tour surface" role="dialog" aria-label="Product tour">
          <span class="muted">Step ${this.index+1} of ${this.steps.length}</span>
          <h2>${e.heading}</h2>
          <p>${e.body}</p>
          <div class="footer">
            <button type="button" @click=${()=>this.open=!1}>Skip</button
            ><span
              ><button type="button" ?disabled=${this.index===0} @click=${()=>this.move(-1)}>
                Back
              </button>
              <button
                type="button"
                @click=${()=>this.index===this.steps.length-1?this.open=!1:this.move(1)}
              >
                ${this.index===this.steps.length-1?`Finish`:`Next`}
              </button></span
            >
          </div>
        </section>`:m}}return WI([r({type:Boolean,reflect:!0})],t.prototype,`open`,void 0),WI([r({attribute:!1})],t.prototype,`steps`,void 0),WI([r({type:Number})],t.prototype,`index`,void 0),t})();p(`kanonis-audit-log`,Wo);p(`kanonis-permission-matrix`,er);p(`kanonis-role-badge`,or);p(`kanonis-diff-viewer`,Xo);p(`kanonis-code-editor`,Rt);p(`kanonis-json-editor`,Qo);p(`kanonis-maintenance-notice`,tr);p(`kanonis-help-panel`,Yo);p(`kanonis-tour`,rr);p(`kanonis-coachmark`,Zo);p(`kanonis-compare-view`,Jo);var N=l`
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
`;var ir=(()=>{class t extends d{constructor(){super(...arguments),this.count=0,this.selectedLabel=`selected`,this.clearLabel=`Clear selection`}static{this.styles=[c,N,l`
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
    `]}render(){return n`<section class="surface" aria-live="polite">
      <strong>${this.count} ${this.selectedLabel}</strong>
      <div class="actions">
        <slot></slot
        ><button type="button" @click=${()=>this.emit(`kanonis-clear-selection`,void 0)}>
          ${this.clearLabel}
        </button>
      </div>
    </section>`}}return WI([r({type:Number})],t.prototype,`count`,void 0),WI([r()],t.prototype,`selectedLabel`,void 0),WI([r()],t.prototype,`clearLabel`,void 0),t})();var ar=(()=>{class t extends d{constructor(){super(...arguments),this.columns=[],this.label=`Columns`}static{this.styles=[c,N,l`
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
    `]}toggle(e,a){this.columns=this.columns.map(s=>s.key===e?V$1(k$2({},s),{visible:a}):s),this.emit(`kanonis-columns-change`,this.columns)}render(){return n`<section class="surface" aria-label=${this.label}>
      ${this.columns.map(e=>n`<label><input type="checkbox" .checked=${e.visible!==!1} @change=${a=>this.toggle(e.key,a.target.checked)} />${e.label}</label>`)}
    </section>`}}return WI([r({attribute:!1})],t.prototype,`columns`,void 0),WI([r()],t.prototype,`label`,void 0),t})();var nr=(()=>{class t extends d{constructor(){super(...arguments),this.label=``,this.value=``,this.placeholder=`Choose an option`,this.options=[],this.disabled=!1,this.open=!1,this.activeIndex=-1}static{this.styles=[c,nt,l`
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
    `]}filtered(){let e=this.value.trim().toLocaleLowerCase();return this.options.filter(a=>!e||a.label.toLocaleLowerCase().includes(e))}inputChanged(e){this.value=e.target.value,this.open=!0,this.activeIndex=this.filtered().length?0:-1,this.emit(`kanonis-combobox-input`,{value:this.value})}keydown(e){let a=this.filtered();if(e.key===`Escape`){this.open=!1;return}if(e.key===`ArrowDown`||e.key===`ArrowUp`){if(e.preventDefault(),!a.length)return;let s=e.key===`ArrowDown`?1:-1;this.activeIndex=(this.activeIndex+s+a.length)%a.length;return}if(e.key===`Enter`&&this.open&&this.activeIndex>=0){e.preventDefault();let s=a[this.activeIndex];s&&this.choose(s)}}choose(e){e.disabled||(this.value=e.label,this.open=!1,this.emit(`kanonis-change`,{value:e.value}))}render(){let e=this.filtered();return n`<label class="field"
      ><span class="label">${this.label}</span
      ><input
        role="combobox"
        aria-expanded=${this.open}
        aria-autocomplete="list"
        aria-activedescendant=${this.activeIndex>=0?`combo-option-${this.activeIndex}`:m}
        .value=${this.value}
        placeholder=${this.placeholder}
        ?disabled=${this.disabled}
        @focus=${()=>this.open=!0}
        @input=${this.inputChanged}
        @keydown=${this.keydown}
      />${this.open?n`<div role="listbox">${e.length?e.map((a,s)=>n`<div id=${`combo-option-${s}`} role="option" aria-selected=${a.label===this.value} ?data-active=${s===this.activeIndex} @mousedown=${h=>h.preventDefault()} @click=${()=>this.choose(a)}>${a.label}</div>`):n`<span class="muted">No matches</span>`}</div>`:m}</label
    >`}}return WI([r()],t.prototype,`label`,void 0),WI([r()],t.prototype,`value`,void 0),WI([r()],t.prototype,`placeholder`,void 0),WI([r({attribute:!1})],t.prototype,`options`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`disabled`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`open`,void 0),WI([S()],t.prototype,`activeIndex`,void 0),t})();var Ft=class extends Tt{};var sr=(()=>{class t extends d{constructor(){super(...arguments),this.fields=[],this.rules=[],this.operators=[`contains`,`equals`,`starts with`,`is empty`],this.addLabel=`Add filter`,this.clearLabel=`Clear filters`}static{this.styles=[c,nt,N]}emitChange(){this.emit(`kanonis-filter-change`,this.rules)}updateRule(e,a){this.rules=this.rules.map((s,h)=>h===e?k$2(k$2({},s),a):s),this.emitChange()}add(){let e=this.fields[0]?.key??``;this.rules=[...this.rules,{field:e,operator:this.operators[0]??`contains`,value:``}],this.emitChange()}removeRule(e){this.rules=this.rules.filter((a,s)=>s!==e),this.emitChange()}clear(){this.rules=[],this.emitChange()}render(){return n`<section class="surface" aria-label="Filters">
      <div class="rules">
        ${this.rules.length?this.rules.map((e,a)=>n`<div class="rule">
                    <select
                      aria-label="Filter field"
                      .value=${e.field}
                      @change=${s=>this.updateRule(a,{field:s.target.value})}
                    >
                      ${this.fields.map(s=>n`<option value=${s.key}>${s.label}</option>`)}
                    </select>
                    <select
                      aria-label="Filter operator"
                      .value=${e.operator}
                      @change=${s=>this.updateRule(a,{operator:s.target.value})}
                    >
                      ${this.operators.map(s=>n`<option value=${s}>${s}</option>`)}
                    </select>
                    <input
                      aria-label="Filter value"
                      .value=${e.value}
                      @input=${s=>this.updateRule(a,{value:s.target.value})}
                    />
                    <button
                      type="button"
                      aria-label="Remove filter"
                      @click=${()=>this.removeRule(a)}
                    >
                      ×
                    </button>
                  </div>`):n`<span class="muted">No filters applied</span>`}
      </div>
      <button type="button" @click=${this.add}>${this.addLabel}</button>
      ${this.rules.length?n`<button type="button" @click=${this.clear}>${this.clearLabel}</button>`:m}
    </section>`}}return WI([r({attribute:!1})],t.prototype,`fields`,void 0),WI([r({attribute:!1})],t.prototype,`rules`,void 0),WI([r({attribute:!1})],t.prototype,`operators`,void 0),WI([r()],t.prototype,`addLabel`,void 0),WI([r()],t.prototype,`clearLabel`,void 0),t})();var lr=(()=>{class t extends d{constructor(){super(...arguments),this.views=[],this.current=``,this.saveLabel=`Save view`,this.deleteLabel=`Delete view`}static{this.styles=[c,N,l`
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
    `]}select(e){this.current=e.target.value,this.emit(`kanonis-view-change`,{id:this.current})}render(){return n`<section class="surface" aria-label="Saved views">
      <select .value=${this.current} @change=${this.select}>
        <option value="">Choose a view</option>
        ${this.views.map(e=>n`<option value=${e.id}>${e.label}</option>`)}
      </select>
      <button type="button" @click=${()=>this.emit(`kanonis-view-save`,void 0)}>
        ${this.saveLabel}
      </button>
      ${this.current?n`<button type="button" @click=${()=>this.emit(`kanonis-view-delete`,{id:this.current})}>${this.deleteLabel}</button>`:m}
    </section>`}}return WI([r({attribute:!1})],t.prototype,`views`,void 0),WI([r()],t.prototype,`current`,void 0),WI([r()],t.prototype,`saveLabel`,void 0),WI([r()],t.prototype,`deleteLabel`,void 0),t})();var pr=(()=>{class t extends d{constructor(){super(...arguments),this.errors=[],this.heading=`Please correct these errors`}static{this.styles=[c,l`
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
    `]}render(){return this.errors.length?n`<section role="alert" aria-labelledby="validation-heading">
          <h2 id="validation-heading">${this.heading}</h2>
          <ul>
            ${this.errors.map(e=>n`<li><a href=${`#${e.id}`}>${e.message}</a></li>`)}
          </ul>
        </section>`:m}}return WI([r({attribute:!1})],t.prototype,`errors`,void 0),WI([r()],t.prototype,`heading`,void 0),t})();var dr=(()=>{class t extends d{constructor(){super(...arguments),this.query=``,this.placeholder=`Search records`,this.label=`View toolbar`}static{this.styles=[c,N,l`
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
    `]}updateQuery(e){this.query=e.target.value,this.emit(`kanonis-query-change`,{query:this.query})}render(){return n`<section class="surface" aria-label=${this.label}>
      <label class="query"
        ><span class="kanonis-visually-hidden">${this.placeholder}</span
        ><input
          type="search"
          .value=${this.query}
          placeholder=${this.placeholder}
          @input=${this.updateQuery}
      /></label>
      <div class="actions"><slot></slot><slot name="actions"></slot></div>
    </section>`}}return WI([r()],t.prototype,`query`,void 0),WI([r()],t.prototype,`placeholder`,void 0),WI([r()],t.prototype,`label`,void 0),t})();p(`kanonis-data-grid`,Ft);p(`kanonis-filter-builder`,sr);p(`kanonis-view-toolbar`,dr);p(`kanonis-column-manager`,ar);p(`kanonis-bulk-actions`,ir);p(`kanonis-saved-view`,lr);p(`kanonis-combobox`,nr);p(`kanonis-validation-summary`,pr);var cr=(()=>{class t extends d{constructor(){super(...arguments),this.tone=`info`,this.heading=``,this.dismissible=!1}static{this.styles=[c,l`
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
    `]}dismiss(){this.emit(`kanonis-dismiss`,{}),this.remove()}render(){return n`<div
      class="alert"
      part="alert"
      role=${this.tone===`danger`||this.tone===`warning`?`alert`:`status`}
    >
      <slot name="icon"></slot>
      <div>
        <span class="title">${this.heading}</span>
        <div class="message"><slot></slot></div>
      </div>
      ${this.dismissible?n`<button type="button" aria-label="Dismiss" @click=${this.dismiss}>×</button>`:m}
    </div>`}}return WI([r({reflect:!0})],t.prototype,`tone`,void 0),WI([r()],t.prototype,`heading`,void 0),WI([r({type:Boolean})],t.prototype,`dismissible`,void 0),t})();var mr=(()=>{class t extends d{constructor(){super(...arguments),this.heading=`Nothing here yet`,this.description=``}static{this.styles=[c,T,l`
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
    `]}render(){return n`<div class="state surface" part="state">
      <div class="icon" part="icon"><slot name="icon">◇</slot></div>
      <h2>${this.heading}</h2>
      ${this.description?n`<p>${this.description}</p>`:m}
      <div class="actions"><slot name="actions"></slot></div>
    </div>`}}return WI([r()],t.prototype,`heading`,void 0),WI([r()],t.prototype,`description`,void 0),t})();var hr=(()=>{class t extends d{constructor(){super(...arguments),this.label=`Loading`}static{this.styles=[c,T,G,l`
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
    `]}render(){return n`<div class="state surface" part="state" role="status" aria-live="polite">
      <span class="spinner" aria-hidden="true"></span><span>${this.label}</span>
    </div>`}}return WI([r()],t.prototype,`label`,void 0),t})();var ur=(()=>{class t extends d{constructor(){super(...arguments),this.shape=`text`,this.width=`100%`,this.height=`1rem`}static{this.styles=[c,l`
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
    `]}updated(){this.style.setProperty(`--skeleton-width`,this.width),this.style.setProperty(`--skeleton-height`,this.height)}render(){return n`<span class="skeleton" part="skeleton" aria-hidden="true"></span>`}}return WI([r({reflect:!0})],t.prototype,`shape`,void 0),WI([r()],t.prototype,`width`,void 0),WI([r()],t.prototype,`height`,void 0),t})();var fr=(()=>{class t extends d{constructor(){super(...arguments),this.position=`top-end`,this.label=`Notifications`}static{this.styles=[c,l`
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
      @media ${g} {
        :host,
        :host([position]) {
          top: var(--kanonis-space-2);
          right: var(--kanonis-space-2);
          bottom: auto;
          left: var(--kanonis-space-2);
        }
      }
    `]}render(){return n`<section part="region" aria-label=${this.label}><slot></slot></section>`}}return WI([r({reflect:!0})],t.prototype,`position`,void 0),WI([r()],t.prototype,`label`,void 0),t})();var vr=(()=>{class t extends d{constructor(){super(...arguments),this.open=!0,this.tone=`info`,this.heading=``,this.duration=5e3,this.dismissible=!0,this.closeLabel=`Dismiss notification`}static{this.styles=[c,l`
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
    `]}disconnectedCallback(){this.clearTimer(),super.disconnectedCallback()}close(e=`programmatic`){this.open&&(this.open=!1,this.clearTimer(),this.emit(`kanonis-toast-close`,{reason:e}))}clearTimer(){this.timer&&clearTimeout(this.timer),this.timer=void 0}schedule(){this.clearTimer(),this.open&&this.duration>0&&(this.timer=setTimeout(()=>this.close(`timeout`),this.duration))}updated(){this.schedule()}render(){let e=this.tone===`danger`||this.tone===`warning`;return n`<div
      class="toast"
      part="toast"
      role=${e?`alert`:`status`}
      aria-live=${e?`assertive`:`polite`}
      @mouseenter=${this.clearTimer}
      @mouseleave=${this.schedule}
    >
      <div>
        ${this.heading?n`<strong>${this.heading}</strong>`:m}
        <div class="message"><slot></slot></div>
        <div class="actions"><slot name="actions"></slot></div>
      </div>
      ${this.dismissible?n`<button
              type="button"
              aria-label=${this.closeLabel}
              @click=${()=>this.close(`dismiss`)}
            >
              ×
            </button>`:m}
    </div>`}}return WI([r({type:Boolean,reflect:!0})],t.prototype,`open`,void 0),WI([r({reflect:!0})],t.prototype,`tone`,void 0),WI([r()],t.prototype,`heading`,void 0),WI([r({type:Number})],t.prototype,`duration`,void 0),WI([r({type:Boolean})],t.prototype,`dismissible`,void 0),WI([r({attribute:`close-label`})],t.prototype,`closeLabel`,void 0),t})();p(`kanonis-alert`,cr);p(`kanonis-empty-state`,mr);p(`kanonis-loading-state`,hr);p(`kanonis-progress`,Pt);p(`kanonis-skeleton`,ur);p(`kanonis-toast`,vr);p(`kanonis-toast-region`,fr);var qt=l`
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
`;var gr=(()=>{class t extends d{static{this.formAssociated=!0}static{this.styles=[D,l`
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
    `]}constructor(){super(),this.name=``,this.value=`on`,this.checked=!1,this.indeterminate=!1,this.disabled=!1,this.required=!1,this.helpText=``,this.internals=this.attachInternals()}formDisabledCallback(e){this.disabled=e}formResetCallback(){this.checked=this.hasAttribute(`checked`),this.syncForm()}syncForm(){this.internals.setFormValue(this.checked&&!this.disabled?this.value:null),this.internals.setValidity(this.required&&!this.checked?{valueMissing:!0}:{},this.required&&!this.checked?`Select this option`:``)}toggle(){this.checked=!this.checked,this.indeterminate=!1,this.syncForm(),this.emit(`kanonis-change`,{checked:this.checked,value:this.value})}keydown(e){e.key===` `&&(e.preventDefault(),this.toggle())}updated(){this.syncForm()}render(){return n`<label
      class="wrap ${this.disabled?`disabled`:``}"
      @click=${e=>{e.preventDefault(),this.disabled||this.toggle()}}
      ><input
        type="checkbox"
        .checked=${this.checked}
        ?disabled=${this.disabled}
        tabindex="-1"
      /><span
        class="box ${this.checked||this.indeterminate?`checked`:``}"
        part="control"
        role="checkbox"
        tabindex=${this.disabled?-1:0}
        aria-labelledby="label"
        aria-checked=${this.indeterminate?`mixed`:String(this.checked)}
        aria-disabled=${String(this.disabled)}
        @keydown=${this.keydown}
        ><span class="mark" aria-hidden="true"
          >${this.indeterminate?`−`:this.checked?`✓`:``}</span
        ></span
      ><span id="label" part="label"><slot></slot></span
      >${this.helpText?n`<span class="help">${this.helpText}</span>`:m}</label
    >`}}return WI([r()],t.prototype,`name`,void 0),WI([r()],t.prototype,`value`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`checked`,void 0),WI([r({type:Boolean})],t.prototype,`indeterminate`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`disabled`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`required`,void 0),WI([r()],t.prototype,`helpText`,void 0),t})();var br=(()=>{class t extends d{constructor(){super(...arguments),this.label=``,this.helpText=``,this.error=``,this.required=!1}static{this.styles=[c,l`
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
    `]}focusControl(){this.querySelector(`kanonis-input,kanonis-select,kanonis-checkbox,input,select,textarea`)?.focus()}render(){return n`<span class="label" part="label" @click=${this.focusControl}
        ><slot name="label">${this.label}</slot
        >${this.required?n` <span aria-hidden="true">*</span>`:m}</span
      ><slot></slot
      >${this.error?n`<span class="error" part="error">${this.error}</span>`:this.helpText?n`<span class="help" part="help">${this.helpText}</span>`:m}`}}return WI([r()],t.prototype,`label`,void 0),WI([r()],t.prototype,`helpText`,void 0),WI([r()],t.prototype,`error`,void 0),WI([r({type:Boolean})],t.prototype,`required`,void 0),t})();var yt=(()=>{class t extends d{static{this.formAssociated=!0}static{this.styles=[D,qt]}constructor(){super(),this.label=``,this.name=``,this.value=``,this.type=`text`,this.placeholder=``,this.autocomplete=``,this.disabled=!1,this.required=!1,this.readonly=!1,this.helpText=``,this.error=``,this.size=`medium`,this.internals=this.attachInternals()}focus(e){this.control?.focus(e)}formDisabledCallback(e){this.disabled=e}formResetCallback(){this.value=this.getAttribute(`value`)??``,this.syncForm()}checkValidity(){return this.control?.checkValidity()??!0}reportValidity(){return this.control?.reportValidity()??!0}syncForm(){if(this.internals.setFormValue(this.disabled?null:this.value),this.control){let e=this.control.validity;this.internals.setValidity(e,e.valid?``:this.control.validationMessage,this.control)}}onInput(e){this.value=e.target.value,this.syncForm(),this.emit(`kanonis-input`,{value:this.value})}onChange(){this.syncForm(),this.emit(`kanonis-change`,{value:this.value})}updated(){this.syncForm()}render(){let e=`help`,a=`error`,s=this.error?a:this.helpText?e:m;return n`<label class="field"
      ><span class="label" part="label"
        >${this.label}${this.required?n` <span class="required" aria-hidden="true">*</span>`:m}</span
      ><span class="control-wrap"
        ><span class="prefix"><slot name="prefix"></slot></span
        ><input
          part="control"
          class="control ${this.querySelector(`[slot=prefix]`)?`has-prefix`:``} ${this.querySelector(`[slot=suffix]`)?`has-suffix`:``} ${this.error?`invalid`:``}"
          .value=${this.value}
          type=${this.type}
          name=${this.name}
          placeholder=${this.placeholder}
          autocomplete=${this.autocomplete||m}
          ?disabled=${this.disabled}
          ?required=${this.required}
          ?readonly=${this.readonly}
          minlength=${this.minlength??m}
          maxlength=${this.maxlength??m}
          aria-invalid=${this.error?`true`:`false`}
          aria-describedby=${s}
          @input=${this.onInput}
          @change=${this.onChange} /><span class="suffix"><slot name="suffix"></slot></span></span
      >${this.error?n`<p id=${a} class="error" part="error">${this.error}</p>`:this.helpText?n`<p id=${e} class="help" part="help">${this.helpText}</p>`:m}</label
    >`}}return WI([z(`input`)],t.prototype,`control`,void 0),WI([r()],t.prototype,`label`,void 0),WI([r()],t.prototype,`name`,void 0),WI([r()],t.prototype,`value`,void 0),WI([r()],t.prototype,`type`,void 0),WI([r()],t.prototype,`placeholder`,void 0),WI([r()],t.prototype,`autocomplete`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`disabled`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`required`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`readonly`,void 0),WI([r({type:Number})],t.prototype,`minlength`,void 0),WI([r({type:Number})],t.prototype,`maxlength`,void 0),WI([r()],t.prototype,`helpText`,void 0),WI([r()],t.prototype,`error`,void 0),WI([r({reflect:!0})],t.prototype,`size`,void 0),t})();var kr=(()=>{class t extends yt{constructor(){super(...arguments),this.type=`search`,this.clearLabel=`Clear search`}clear(){this.value=``,this.syncForm(),this.emit(`kanonis-input`,{value:``}),this.emit(`kanonis-change`,{value:``}),this.focus()}render(){return n`<label class="field"
      ><span class="label" part="label">${this.label}</span
      ><span class="control-wrap"
        ><span class="prefix" aria-hidden="true"><slot name="prefix">⌕</slot></span
        ><input
          part="control"
          class="control has-prefix has-suffix ${this.error?`invalid`:``}"
          .value=${this.value}
          type="search"
          name=${this.name}
          placeholder=${this.placeholder}
          ?disabled=${this.disabled}
          ?required=${this.required}
          aria-label=${this.label||this.placeholder}
          @input=${e=>this.onSearchInput(e)}
          @change=${()=>this.onSearchChange()}
        /><button
          class="clear"
          type="button"
          ?hidden=${!this.value}
          aria-label=${this.clearLabel}
          @click=${this.clear}
        >
          ×
        </button></span
      >${this.error?n`<p class="error" part="error">${this.error}</p>`:this.helpText?n`<p class="help" part="help">${this.helpText}</p>`:m}</label
    >`}onSearchInput(e){this.value=e.target.value,this.syncForm(),this.emit(`kanonis-input`,{value:this.value})}onSearchChange(){this.syncForm(),this.emit(`kanonis-change`,{value:this.value})}static{this.styles=[yt.styles,l`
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
    `]}}return WI([r({attribute:`clear-label`})],t.prototype,`clearLabel`,void 0),t})();var yr=(()=>{class t extends d{static{this.formAssociated=!0}static{this.styles=[D,qt,l`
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
    `]}constructor(){super(),this.label=``,this.name=``,this.value=``,this.placeholder=``,this.options=[],this.disabled=!1,this.required=!1,this.helpText=``,this.error=``,this.size=`medium`,this.internals=this.attachInternals()}focus(e){this.control?.focus(e)}formDisabledCallback(e){this.disabled=e}formResetCallback(){this.value=this.getAttribute(`value`)??``,this.syncForm()}updated(){this.syncForm()}syncForm(){this.internals.setFormValue(this.disabled?null:this.value),this.control&&this.internals.setValidity(this.control.validity,this.control.validationMessage,this.control)}changed(e){this.value=e.target.value,this.syncForm(),this.emit(`kanonis-change`,{value:this.value})}render(){return n`<label class="field"
      ><span class="label" part="label"
        >${this.label}${this.required?n` <span class="required">*</span>`:m}</span
      ><span class="control-wrap"
        ><select
          part="control"
          class="control ${this.error?`invalid`:``}"
          .value=${this.value}
          name=${this.name}
          ?disabled=${this.disabled}
          ?required=${this.required}
          aria-invalid=${this.error?`true`:`false`}
          @change=${this.changed}
        >
          ${this.placeholder?n`<option value="" disabled>${this.placeholder}</option>`:m}${this.options.map(e=>n`<option value=${e.value} ?disabled=${e.disabled} ?selected=${e.value===this.value}>${e.label}</option>`)}</select
        ><span class="chevron" aria-hidden="true">⌄</span></span
      >${this.error?n`<p class="error" part="error">${this.error}</p>`:this.helpText?n`<p class="help" part="help">${this.helpText}</p>`:m}</label
    >`}}return WI([z(`select`)],t.prototype,`control`,void 0),WI([r()],t.prototype,`label`,void 0),WI([r()],t.prototype,`name`,void 0),WI([r()],t.prototype,`value`,void 0),WI([r()],t.prototype,`placeholder`,void 0),WI([r({attribute:!1})],t.prototype,`options`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`disabled`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`required`,void 0),WI([r()],t.prototype,`helpText`,void 0),WI([r()],t.prototype,`error`,void 0),WI([r({reflect:!0})],t.prototype,`size`,void 0),t})();var Nt=(t,i)=>t?n`<p id="error" class="error" part="error">${t}</p>`:i?n`<p id="help" class="help" part="help">${i}</p>`:m;var xr=(()=>{class t extends d{constructor(){super(...arguments),this.value=``,this.checked=!1,this.disabled=!1,this.activate=()=>{this.disabled||this.emit(`kanonis-radio-activate`,{value:this.value})},this.keydown=e=>{e.key!==` `&&e.key!==`Enter`||(e.preventDefault(),this.activate())}}static{this.styles=[c,l`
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
    `]}connectedCallback(){super.connectedCallback(),this.addEventListener(`click`,this.activate),this.addEventListener(`keydown`,this.keydown)}disconnectedCallback(){this.removeEventListener(`click`,this.activate),this.removeEventListener(`keydown`,this.keydown),super.disconnectedCallback()}updated(){this.setAttribute(`role`,`radio`),this.setAttribute(`aria-checked`,String(this.checked)),this.setAttribute(`aria-disabled`,String(this.disabled))}render(){return n`<span class="circle" part="control"><span class="dot"></span></span
      ><span part="label"><slot></slot></span>`}}return WI([r()],t.prototype,`value`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`checked`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`disabled`,void 0),t})();var wr=(()=>{class t extends d{static{this.formAssociated=!0}static{this.styles=[D,l`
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
    `]}constructor(){super(),this.radios=[],this.label=``,this.name=``,this.value=``,this.required=!1,this.disabled=!1,this.helpText=``,this.error=``,this.internals=this.attachInternals()}formDisabledCallback(e){this.disabled=e}formResetCallback(){this.value=this.getAttribute(`value`)??``,this.sync()}syncRadios(){this.radios=[...this.assignedRadios],this.value||(this.value=this.radios.find(e=>e.checked)?.value??``),this.sync()}sync(){let e=this.radios.filter(s=>!s.disabled&&!this.disabled);this.radios.forEach(s=>{s.checked=s.value===this.value,s.tabIndex=!this.disabled&&!s.disabled&&(s.checked||!this.value&&s===e[0])?0:-1}),this.internals.setFormValue(this.disabled||!this.value?null:this.value);let a=this.required&&!this.value;this.internals.setValidity(a?{valueMissing:!0}:{},a?`Choose an option`:``)}select(e,a=!1){let s=this.radios.find(h=>h.value===e);!s||s.disabled||this.disabled||e===this.value||(this.value=e,this.sync(),this.emit(`kanonis-change`,{value:e}),a&&s.focus())}activated(e){this.select(e.detail.value)}keydown(e){if(![`ArrowDown`,`ArrowRight`,`ArrowUp`,`ArrowLeft`].includes(e.key))return;let a=this.radios.filter(u=>!u.disabled);if(!a.length)return;e.preventDefault();let s=Math.max(0,a.findIndex(u=>u.value===this.value)),h=e.key===`ArrowDown`||e.key===`ArrowRight`?1:-1;this.select(a[(s+h+a.length)%a.length].value,!0)}updated(){this.sync()}render(){return n`<div class="field">
      <span id="label" class="label" part="label"
        >${this.label}${this.required?n` <span class="required" aria-hidden="true">*</span>`:m}</span
      >
      <div
        class="options ${this.error?`invalid`:``}"
        part="options"
        role="radiogroup"
        aria-labelledby="label"
        aria-invalid=${this.error?`true`:`false`}
        aria-disabled=${String(this.disabled)}
        @kanonis-radio-activate=${this.activated}
        @keydown=${this.keydown}
      >
        <slot @slotchange=${this.syncRadios}></slot>
      </div>
      ${Nt(this.error,this.helpText)}
    </div>`}}return WI([q({selector:`kanonis-radio`})],t.prototype,`assignedRadios`,void 0),WI([S()],t.prototype,`radios`,void 0),WI([r()],t.prototype,`label`,void 0),WI([r()],t.prototype,`name`,void 0),WI([r()],t.prototype,`value`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`required`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`disabled`,void 0),WI([r()],t.prototype,`helpText`,void 0),WI([r()],t.prototype,`error`,void 0),t})();var $r=(()=>{class t extends d{static{this.formAssociated=!0}static{this.styles=[D,l`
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
    `]}constructor(){super(),this.label=``,this.name=``,this.value=`0`,this.min=0,this.max=100,this.step=1,this.disabled=!1,this.showValue=!1,this.helpText=``,this.internals=this.attachInternals()}focus(e){this.control?.focus(e)}formDisabledCallback(e){this.disabled=e}formResetCallback(){this.value=this.getAttribute(`value`)??String(this.min),this.syncForm()}syncForm(){this.internals.setFormValue(this.disabled?null:this.value)}input(e){this.value=e.target.value,this.syncForm(),this.emit(`kanonis-input`,{value:this.value})}change(){this.emit(`kanonis-change`,{value:this.value})}updated(){this.syncForm()}render(){return n`<label class="field">
      <span class="heading"
        ><span class="label" part="label">${this.label}</span
        >${this.showValue?n`<output>${this.value}</output>`:m}</span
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
      ${this.helpText?n`<p class="help">${this.helpText}</p>`:m}
    </label>`}}return WI([z(`input`)],t.prototype,`control`,void 0),WI([r()],t.prototype,`label`,void 0),WI([r()],t.prototype,`name`,void 0),WI([r()],t.prototype,`value`,void 0),WI([r({type:Number})],t.prototype,`min`,void 0),WI([r({type:Number})],t.prototype,`max`,void 0),WI([r({type:Number})],t.prototype,`step`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`disabled`,void 0),WI([r({type:Boolean,attribute:`show-value`})],t.prototype,`showValue`,void 0),WI([r()],t.prototype,`helpText`,void 0),t})();var Kr=(()=>{class t extends d{static{this.formAssociated=!0}static{this.styles=[D,l`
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
    `]}constructor(){super(),this.name=``,this.value=`on`,this.checked=!1,this.disabled=!1,this.required=!1,this.helpText=``,this.internals=this.attachInternals()}focus(e){this.control?.focus(e)}formDisabledCallback(e){this.disabled=e}formResetCallback(){this.checked=this.hasAttribute(`checked`),this.syncForm()}syncForm(){this.internals.setFormValue(this.checked&&!this.disabled?this.value:null);let e=this.required&&!this.checked;this.internals.setValidity(e?{valueMissing:!0}:{},e?`Enable this option`:``)}changed(e){this.checked=e.target.checked,this.syncForm(),this.emit(`kanonis-change`,{checked:this.checked,value:this.value})}updated(){this.syncForm()}render(){return n`<label>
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
        >${this.helpText?n`<span class="help">${this.helpText}</span>`:m}</span
      >
    </label>`}}return WI([z(`input`)],t.prototype,`control`,void 0),WI([r()],t.prototype,`name`,void 0),WI([r()],t.prototype,`value`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`checked`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`disabled`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`required`,void 0),WI([r()],t.prototype,`helpText`,void 0),t})();var Sr=(()=>{class t extends d{static{this.formAssociated=!0}static{this.styles=[D,l`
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
    `]}constructor(){super(),this.label=``,this.name=``,this.value=``,this.placeholder=``,this.rows=4,this.disabled=!1,this.required=!1,this.readonly=!1,this.helpText=``,this.error=``,this.internals=this.attachInternals()}focus(e){this.control?.focus(e)}formDisabledCallback(e){this.disabled=e}formResetCallback(){this.value=this.getAttribute(`value`)??``,this.syncForm()}checkValidity(){return this.control?.checkValidity()??!0}reportValidity(){return this.control?.reportValidity()??!0}syncForm(){this.internals.setFormValue(this.disabled?null:this.value),this.control&&this.internals.setValidity(this.control.validity,this.control.validity.valid?``:this.control.validationMessage,this.control)}input(e){this.value=e.target.value,this.syncForm(),this.emit(`kanonis-input`,{value:this.value})}change(){this.syncForm(),this.emit(`kanonis-change`,{value:this.value})}updated(){this.syncForm()}render(){let e=this.error?`error`:this.helpText?`help`:m;return n`<label class="field">
      <span class="label" part="label"
        >${this.label}${this.required?n` <span class="required" aria-hidden="true">*</span>`:m}</span
      >
      <textarea
        class="control ${this.error?`invalid`:``}"
        part="control"
        .value=${this.value}
        name=${this.name}
        placeholder=${this.placeholder}
        rows=${this.rows}
        minlength=${this.minlength??m}
        maxlength=${this.maxlength??m}
        ?disabled=${this.disabled}
        ?required=${this.required}
        ?readonly=${this.readonly}
        aria-invalid=${this.error?`true`:`false`}
        aria-describedby=${e}
        @input=${this.input}
        @change=${this.change}
      ></textarea>
      ${Nt(this.error,this.helpText)}
    </label>`}}return WI([z(`textarea`)],t.prototype,`control`,void 0),WI([r()],t.prototype,`label`,void 0),WI([r()],t.prototype,`name`,void 0),WI([r()],t.prototype,`value`,void 0),WI([r()],t.prototype,`placeholder`,void 0),WI([r({type:Number})],t.prototype,`rows`,void 0),WI([r({type:Number})],t.prototype,`minlength`,void 0),WI([r({type:Number})],t.prototype,`maxlength`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`disabled`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`required`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`readonly`,void 0),WI([r()],t.prototype,`helpText`,void 0),WI([r()],t.prototype,`error`,void 0),t})();p(`kanonis-input`,yt);p(`kanonis-search-input`,kr);p(`kanonis-select`,yr);p(`kanonis-checkbox`,gr);p(`kanonis-form-field`,br);p(`kanonis-textarea`,Sr);p(`kanonis-switch`,Kr);p(`kanonis-range`,$r);p(`kanonis-radio-group`,wr);p(`kanonis-radio`,xr);var Cr=(()=>{class t extends d{constructor(){super(...arguments),this.summary=``,this.open=!1,this.disabled=!1}static{this.styles=[c,T,l`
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
    `]}beforeToggle(e){this.disabled&&e.preventDefault()}toggled(e){if(this.disabled)return;let a=e.currentTarget.open;a!==this.open&&(this.open=a,this.emit(`kanonis-disclosure-change`,{open:this.open}))}render(){return n`<details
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
    </details>`}}return WI([r()],t.prototype,`summary`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`open`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`disabled`,void 0),t})();var _r=(()=>{class t extends d{constructor(){super(...arguments),this.value=``,this.label=``,this.disabled=!1,this.active=!1}static{this.styles=[c,l`
      :host {
        display: block;
      }
    `]}updated(){this.setAttribute(`role`,`tabpanel`),this.setAttribute(`aria-label`,this.label),this.tabIndex=0,this.toggleAttribute(`hidden`,!this.active)}render(){return n`<div part="panel"><slot></slot></div>`}}return WI([r()],t.prototype,`value`,void 0),WI([r()],t.prototype,`label`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`disabled`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`active`,void 0),t})();var _i=0;var zr=(()=>{class t extends d{constructor(){super(...arguments),this.value=``,this.label=`Sections`,this.tabs=[],this.instanceId=`kanonis-tabs-${++_i}`}static{this.styles=[c,l`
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
    `]}syncTabs(){this.tabs=[...this.assignedTabs];let e=this.tabs.filter(a=>!a.disabled);e.some(a=>a.value===this.value)||(this.value=e[0]?.value??``),this.syncTabState()}syncTabState(){this.tabs.forEach(e=>{e.active=e.value===this.value})}updated(e){e.has(`value`)&&this.syncTabState()}select(e,a=!1){e.disabled||e.value===this.value||(this.value=e.value,this.emit(`kanonis-tab-change`,{value:e.value}),a&&this.updateComplete.then(()=>this.shadowRoot?.querySelector(`button[data-value="${CSS.escape(e.value)}"]`)?.focus()))}keydown(e){let a=this.tabs.filter(u=>!u.disabled);if(!a.length)return;let s=Math.max(0,a.findIndex(u=>u.value===this.value)),h;(e.key===`ArrowRight`||e.key===`ArrowDown`)&&(h=(s+1)%a.length),(e.key===`ArrowLeft`||e.key===`ArrowUp`)&&(h=(s-1+a.length)%a.length),e.key===`Home`&&(h=0),e.key===`End`&&(h=a.length-1),h!==void 0&&(e.preventDefault(),this.select(a[h],!0))}render(){return n`<div
        class="tablist"
        part="tablist"
        role="tablist"
        aria-label=${this.label}
        @keydown=${this.keydown}
      >
        ${this.tabs.map((e,a)=>n`<button
              id=${`${this.instanceId}-tab-${a}`}
              part="tab"
              type="button"
              role="tab"
              data-value=${e.value}
              aria-selected=${String(e.value===this.value)}
              tabindex=${e.value===this.value?0:-1}
              ?disabled=${e.disabled}
              @click=${()=>this.select(e)}
            >
              ${e.label}
            </button>`)}
      </div>
      <div class="panels" part="panels"><slot @slotchange=${this.syncTabs}></slot></div>`}}return WI([r({reflect:!0})],t.prototype,`value`,void 0),WI([r()],t.prototype,`label`,void 0),WI([q({selector:`kanonis-tab`})],t.prototype,`assignedTabs`,void 0),WI([S()],t.prototype,`tabs`,void 0),t})();p(`kanonis-theme-toggle`,(()=>{class t extends d{constructor(){super(...arguments),this.theme=`dark`,this.lightLabel=`Switch to light theme`,this.darkLabel=`Switch to dark theme`,this.storageKey=``}static{this.styles=[c,l`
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
    `]}connectedCallback(){if(super.connectedCallback(),!!this.storageKey)try{let e=localStorage.getItem(this.storageKey);(e===`light`||e===`dark`)&&(this.theme=e)}catch{}}updated(e){if(!(!e.has(`theme`)&&!e.has(`storageKey`))&&(this.ownerDocument.documentElement.dataset.kanonisTheme=this.theme,!!this.storageKey))try{localStorage.setItem(this.storageKey,this.theme)}catch{}}toggle(){this.theme=this.theme===`dark`?`light`:`dark`,this.emit(`kanonis-theme-change`,{theme:this.theme})}render(){let e=this.theme===`dark`?this.lightLabel:this.darkLabel;return n`<button
      part="button"
      type="button"
      aria-label=${e}
      title=${e}
      @click=${this.toggle}
    >
      <span class="glyph" aria-hidden="true">${this.theme===`dark`?`☀`:`☾`}</span>
    </button>`}}return WI([r({reflect:!0})],t.prototype,`theme`,void 0),WI([r({attribute:`light-label`})],t.prototype,`lightLabel`,void 0),WI([r({attribute:`dark-label`})],t.prototype,`darkLabel`,void 0),WI([r({attribute:`storage-key`})],t.prototype,`storageKey`,void 0),t})());p(`kanonis-tabs`,zr);p(`kanonis-tab`,_r);p(`kanonis-disclosure`,Cr);var Ar=(()=>{class t extends d{constructor(){super(...arguments),this.size=`normal`,this.flush=!1}static{this.styles=[c,l`
      :host {
        display: block;
        width: min(
          calc(100% - 2 * var(--kanonis-space-5)),
          var(--container, var(--kanonis-container-normal))
        );
        margin-inline: auto;
      }
      @media ${g} {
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
    `]}render(){return n`<slot></slot>`}}return WI([r({reflect:!0})],t.prototype,`size`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`flush`,void 0),t})();var Tr=(()=>{class t extends d{constructor(){super(...arguments),this.open=!1,this.modal=!1,this.heading=`Details`,this.closeLabel=`Close details`,this.returnFocus=null}static{this.styles=[c,l`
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
      @media ${g} {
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
    `]}updated(e){e.has(`open`)&&(this.open?(this.returnFocus=this.ownerDocument.activeElement instanceof HTMLElement?this.ownerDocument.activeElement:null,this.panel.focus({preventScroll:!0})):(this.returnFocus?.focus({preventScroll:!0}),this.returnFocus=null))}close(){this.emit(`kanonis-close`,void 0)}handleKeydown(e){if(e.key===`Escape`){e.preventDefault(),this.close();return}if(e.key!==`Tab`||!this.modal)return;let s=[...this.shadowRoot.querySelectorAll(`.close`),...this.querySelectorAll(`button:not(:disabled),a[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex="-1"]),kanonis-button:not([disabled]),kanonis-icon-button:not([disabled]),kanonis-input:not([disabled]),kanonis-select:not([disabled]),kanonis-checkbox:not([disabled])`)].filter(v=>!v.hidden&&v.getAttribute(`aria-hidden`)!==`true`);if(!s.length){e.preventDefault(),this.panel.focus();return}let h=this.shadowRoot?.activeElement instanceof HTMLElement?this.shadowRoot.activeElement:this.ownerDocument.activeElement,u=s.indexOf(h);(u<0||e.shiftKey&&u===0||!e.shiftKey&&u===s.length-1)&&(e.preventDefault(),(e.shiftKey?s.at(-1):s[0])?.focus())}render(){return n`<div aria-hidden=${this.open?`false`:`true`} @keydown=${this.handleKeydown}>
      <button
        class="backdrop"
        type="button"
        tabindex="-1"
        aria-label=${this.closeLabel}
        @click=${this.close}
      ></button>
      <aside
        part="panel"
        role=${this.modal?`dialog`:`complementary`}
        aria-modal=${this.modal?`true`:m}
        aria-labelledby=${this.heading?`detail-sidebar-title`:m}
        aria-label=${this.heading?m:`Details`}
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
    </div>`}}return WI([r({type:Boolean,reflect:!0})],t.prototype,`open`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`modal`,void 0),WI([r()],t.prototype,`heading`,void 0),WI([r({attribute:`close-label`})],t.prototype,`closeLabel`,void 0),WI([z(`aside`)],t.prototype,`panel`,void 0),t})();var lt=l`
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
`;var B=l`
  :host {
    box-sizing: border-box;
    min-width: 0;
    min-height: 0;
  }
`;var Br=(()=>{class t extends d{constructor(){super(...arguments),this.columns=`3`,this.mediumColumns=`2`,this.compactColumns=`1`,this.gap=`4`,this.responsive=!0}static{this.styles=[c,lt,l`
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
      @media ${at} {
        :host([responsive]) {
          grid-template-columns: repeat(var(--medium-columns, 2), minmax(0, 1fr));
        }
      }
      @media ${g} {
        :host([responsive]) {
          grid-template-columns: repeat(var(--compact-columns, 1), minmax(0, 1fr));
        }
      }
    `]}updated(e){e.has(`mediumColumns`)&&this.style.setProperty(`--medium-columns`,this.mediumColumns),e.has(`compactColumns`)&&this.style.setProperty(`--compact-columns`,this.compactColumns)}render(){return n`<slot></slot>`}}return WI([r({reflect:!0})],t.prototype,`columns`,void 0),WI([r({reflect:!0,attribute:`medium-columns`})],t.prototype,`mediumColumns`,void 0),WI([r({reflect:!0,attribute:`compact-columns`})],t.prototype,`compactColumns`,void 0),WI([r({reflect:!0})],t.prototype,`gap`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`responsive`,void 0),t})();var Mr=(()=>{class t extends d{constructor(){super(...arguments),this.gap=`3`,this.align=`center`,this.justify=`start`,this.wrap=!0,this.collapseAtCompact=!1}static{this.styles=[c,lt,l`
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
      @media ${g} {
        :host([collapse-at-compact]) {
          align-items: stretch;
          flex-direction: column;
        }
      }
    `]}render(){return n`<slot></slot>`}}return WI([r({reflect:!0})],t.prototype,`gap`,void 0),WI([r({reflect:!0})],t.prototype,`align`,void 0),WI([r({reflect:!0})],t.prototype,`justify`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`wrap`,void 0),WI([r({type:Boolean,reflect:!0,attribute:`collapse-at-compact`})],t.prototype,`collapseAtCompact`,void 0),t})();var Lr=(()=>{class t extends d{constructor(){super(...arguments),this.collapsed=!1}static{this.styles=[c,B,l`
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
      @media ${at} {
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
    `]}render(){return n`<slot></slot>`}}return WI([r({type:Boolean,reflect:!0})],t.prototype,`collapsed`,void 0),t})();var Dr=(()=>{class t extends d{constructor(){super(...arguments),this.eyebrow=``,this.heading=``,this.description=``}static{this.styles=[c,l`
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
      @media ${g} {
        .header {
          display: grid;
          align-items: start;
        }
        .actions {
          width: 100%;
        }
      }
    `]}render(){return n`<header class="header" part="header">
      <div class="copy">
        ${this.eyebrow?n`<p class="eyebrow">${this.eyebrow}</p>`:m}
        <h1 part="heading">${this.heading}</h1>
        ${this.description?n`<p part="description">${this.description}</p>`:m}
      </div>
      <div class="actions" part="actions"><slot name="actions"></slot></div>
    </header>`}}return WI([r()],t.prototype,`eyebrow`,void 0),WI([r()],t.prototype,`heading`,void 0),WI([r()],t.prototype,`description`,void 0),t})();var Pr=(()=>{class t extends d{constructor(){super(...arguments),this.scrollable=!1}static{this.styles=[c,B,l`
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
    `]}render(){return n`<slot></slot>`}}return WI([r({type:Boolean,reflect:!0})],t.prototype,`scrollable`,void 0),t})();var Ir=(()=>{class t extends d{constructor(){super(...arguments),this.orientation=`horizontal`}static{this.styles=[c,B,l`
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
    `]}render(){return n`<slot></slot>`}}return WI([r({reflect:!0})],t.prototype,`orientation`,void 0),t})();var Rr=(()=>{class t extends d{constructor(){super(...arguments),this.sticky=!1}static{this.styles=[c,B,l`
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
    `]}render(){return n`<slot></slot>`}}return WI([r({type:Boolean,reflect:!0})],t.prototype,`sticky`,void 0),t})();var Fr=(()=>{class t extends d{constructor(){super(...arguments),this.split=`50/50`}static{this.styles=[c,B,l`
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
    `]}render(){return n`<slot></slot>`}}return WI([r({reflect:!0})],t.prototype,`split`,void 0),t})();var qr=(()=>{class t extends d{constructor(){super(...arguments),this.focusableOverflow=!0,this.changing=!1}static{this.styles=[c,B,l`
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
      @media ${g} {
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
    `]}disconnectedCallback(){this.transitionTimer&&globalThis.clearTimeout(this.transitionTimer),super.disconnectedCallback()}handleSlotChange(){this.changing=!0,this.transitionTimer&&globalThis.clearTimeout(this.transitionTimer),this.transitionTimer=globalThis.setTimeout(()=>this.changing=!1,380)}updated(){this.tabIndex=this.focusableOverflow?0:-1}render(){return n`<div class="track" part="track" data-changing=${this.changing?!0:m}>
      <slot @slotchange=${this.handleSlotChange}></slot>
    </div>`}}return WI([r({type:Boolean,attribute:`focusable-overflow`})],t.prototype,`focusableOverflow`,void 0),WI([S()],t.prototype,`changing`,void 0),t})();var Nr=(()=>{class t extends d{constructor(){super(...arguments),this.position=`center`,this.collapsed=!1}static{this.styles=[c,B,l`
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
    `]}render(){return n`<slot></slot>`}}return WI([r({reflect:!0})],t.prototype,`position`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`collapsed`,void 0),t})();var zi=l`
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
`;var Ot=class extends d{static{this.styles=[c,B,zi,l`
      :host {
        display: block;
        flex: 1 1 auto;
      }
    `]}render(){return n`<slot></slot>`}};var Or=(()=>{class t extends d{constructor(){super(...arguments),this.gap=`4`,this.align=`stretch`}static{this.styles=[c,lt,l`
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
    `]}render(){return n`<slot></slot>`}}return WI([r({reflect:!0})],t.prototype,`gap`,void 0),WI([r({reflect:!0})],t.prototype,`align`,void 0),t})();var Hr=(()=>{class t extends d{constructor(){super(...arguments),this.heading=``}static{this.styles=[c,l`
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
      @media ${g} {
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
    `]}render(){return n`<header class="header" part="header">
      <div class="copy">
        <div class="breadcrumb" part="breadcrumb"><slot name="breadcrumb"></slot></div>
        <h1 part="heading">${this.heading}<slot name="title"></slot></h1>
      </div>
      <div class="meta" part="meta"><slot name="status"></slot><slot name="actions"></slot></div>
    </header>`}}return WI([r()],t.prototype,`heading`,void 0),t})();var Ht=class extends d{static{this.styles=[c,l`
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
      @media ${g} {
        :host {
          --workspace-pane-margin: var(--kanonis-space-4);
        }
      }
    `]}render(){return n`<slot name="header"></slot>
      <div class="pane-area"><slot></slot></div>`}};p(`kanonis-workspace`,Ht);p(`kanonis-workspace-header`,Hr);p(`kanonis-pane-window`,qr);p(`kanonis-pane-stack`,Fr);p(`kanonis-stack`,Or);p(`kanonis-inline`,Mr);p(`kanonis-grid`,Br);p(`kanonis-container`,Ar);p(`kanonis-page-header`,Dr);p(`kanonis-detail-sidebar`,Tr);p(`kanonis-pane-group`,Ir);p(`kanonis-pane`,Nr);p(`kanonis-scrollable-pane`,Ot);p(`kanonis-pane-header`,Rr);p(`kanonis-pane-content`,Pr);p(`kanonis-inspector-pane`,Lr);var jr=(()=>{class t extends d{constructor(){super(...arguments),this.href=``,this.current=!1,this.disabled=!1,this.separator=`/`}static{this.styles=[c,l`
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
    `]}updated(){this.setAttribute(`role`,`listitem`)}render(){return n`${this.current?n`<span class="current" aria-current="page"><slot></slot></span>`:this.href?n`<a href=${this.href} aria-disabled=${this.disabled?`true`:m}
            ><slot></slot
          ></a>`:n`<span><slot></slot></span>`}${this.current?m:n`<span class="separator" aria-hidden="true">${this.separator}</span>`}`}}return WI([r()],t.prototype,`href`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`current`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`disabled`,void 0),WI([r()],t.prototype,`separator`,void 0),t})();var Vr=(()=>{class t extends d{constructor(){super(...arguments),this.label=`Breadcrumb`}static{this.styles=[c,l`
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
    `]}render(){return n`<nav part="navigation" aria-label=${this.label}>
      <div class="list" role="list"><slot></slot></div>
    </nav>`}}return WI([r()],t.prototype,`label`,void 0),t})();var Ur=(()=>{class t extends d{constructor(){super(...arguments),this.value=``,this.href=``,this.supportingText=``,this.selected=!1,this.disabled=!1}static{this.styles=[c,l`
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
    `]}updated(){this.setAttribute(`role`,`listitem`)}activate(e){if(this.disabled){e.preventDefault();return}this.emit(`kanonis-list-activate`,{value:this.value})}render(){let e=n`<span class="leading"><slot name="leading"></slot></span
      ><span class="content"
        ><span class="primary"><slot></slot></span>${this.supportingText?n`<span class="supporting">${this.supportingText}</span>`:m}</span
      ><span class="trailing"><slot name="trailing"></slot></span>`;return this.href?n`<a
        class="item"
        part="item"
        href=${this.href}
        aria-current=${this.selected?`page`:m}
        aria-disabled=${this.disabled?`true`:m}
        @click=${this.activate}
        >${e}</a
      >`:this.value?n`<button
        class="item"
        part="item"
        type="button"
        ?disabled=${this.disabled}
        aria-pressed=${String(this.selected)}
        @click=${this.activate}
      >
        ${e}
      </button>`:n`<div class="item" part="item">${e}</div>`}}return WI([r()],t.prototype,`value`,void 0),WI([r()],t.prototype,`href`,void 0),WI([r({attribute:`supporting-text`})],t.prototype,`supportingText`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`selected`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`disabled`,void 0),t})();var Gr=(()=>{class t extends d{constructor(){super(...arguments),this.label=`List`,this.divided=!1}static{this.styles=[c,l`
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
    `]}render(){return n`<div part="list" role="list" aria-label=${this.label}><slot></slot></div>`}}return WI([r()],t.prototype,`label`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`divided`,void 0),t})();var Wr=(()=>{class t extends d{constructor(){super(...arguments),this.page=1,this.pages=1,this.siblingCount=1,this.label=`Pagination`,this.previousLabel=`Previous page`,this.nextLabel=`Next page`,this.pageLabel=`Page`,this.disabled=!1}static{this.styles=[c,l`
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
    `]}get tokens(){let e=Math.max(1,this.pages);if(e<=7+this.siblingCount*2)return Array.from({length:e},(h,u)=>u+1);let a=Math.max(2,this.page-this.siblingCount),s=Math.min(e-1,this.page+this.siblingCount);return[1,...a>2?[`ellipsis-start`]:[],...Array.from({length:s-a+1},(h,u)=>a+u),...s<e-1?[`ellipsis-end`]:[],e]}select(e){let a=Math.min(Math.max(1,e),Math.max(1,this.pages));this.disabled||a===this.page||(this.page=a,this.emit(`kanonis-page-change`,{page:a}))}render(){return n`<nav part="navigation" aria-label=${this.label}>
      <button
        type="button"
        part="previous"
        aria-label=${this.previousLabel}
        ?disabled=${this.disabled||this.page<=1}
        @click=${()=>this.select(this.page-1)}
      >
        ‹
      </button>
      ${this.tokens.map(e=>typeof e==`number`?n`<button
              type="button"
              part="page"
              aria-label=${`${this.pageLabel} ${e}`}
              aria-current=${e===this.page?`page`:m}
              ?disabled=${this.disabled}
              @click=${()=>this.select(e)}
            >
              ${e}
            </button>`:n`<span class="ellipsis" aria-hidden="true">…</span>`)}
      <button
        type="button"
        part="next"
        aria-label=${this.nextLabel}
        ?disabled=${this.disabled||this.page>=this.pages}
        @click=${()=>this.select(this.page+1)}
      >
        ›
      </button>
    </nav>`}}return WI([r({type:Number,reflect:!0})],t.prototype,`page`,void 0),WI([r({type:Number,reflect:!0})],t.prototype,`pages`,void 0),WI([r({type:Number,attribute:`sibling-count`})],t.prototype,`siblingCount`,void 0),WI([r()],t.prototype,`label`,void 0),WI([r({attribute:`previous-label`})],t.prototype,`previousLabel`,void 0),WI([r({attribute:`next-label`})],t.prototype,`nextLabel`,void 0),WI([r({attribute:`page-label`})],t.prototype,`pageLabel`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`disabled`,void 0),t})();var Zr=(()=>{class t extends d{constructor(){super(...arguments),this.contentMode=`scroll`,this.sidebarCollapsed=!1,this.collapseSidebarLabel=`Collapse sidebar`,this.expandSidebarLabel=`Expand sidebar`,this.hasHeader=!1,this.hasSidebar=!1}static{this.styles=[c,l`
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
      @media ${U} {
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
    `]}updated(e){e.has(`sidebarCollapsed`)&&this.sidebarCollapsed&&this.querySelector(`[slot="sidebar"]`)?.contains(this.ownerDocument.activeElement)&&this.shadowRoot?.querySelector(`.sidebar-toggle`)?.focus()}handleSidebarSlot(e){this.hasSidebar=e.currentTarget.assignedElements().length>0}toggleSidebar(){this.sidebarCollapsed=!this.sidebarCollapsed,this.emit(`kanonis-sidebar-toggle`,{collapsed:this.sidebarCollapsed})}handleHeaderSlot(e){this.hasHeader=e.currentTarget.assignedElements().length>0}render(){return n`<aside
        id="sidebar"
        class="sidebar"
        part="sidebar"
        ?inert=${this.sidebarCollapsed}
        aria-hidden=${this.sidebarCollapsed?`true`:m}
      >
        <slot name="sidebar" @slotchange=${this.handleSidebarSlot}></slot>
      </aside>
      <section class="workspace">
        <header class="header" part="header" ?hidden=${!this.hasHeader&&!this.hasSidebar}>
          ${this.hasSidebar?n`<button
                  class="sidebar-toggle"
                  part="sidebar-toggle"
                  type="button"
                  aria-label=${this.sidebarCollapsed?this.expandSidebarLabel:this.collapseSidebarLabel}
                  title=${this.sidebarCollapsed?this.expandSidebarLabel:this.collapseSidebarLabel}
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
                    <path d=${this.sidebarCollapsed?`m13 9 3 3-3 3`:`m16 9-3 3 3 3`}></path>
                  </svg>
                </button>`:m}
          <slot name="header" @slotchange=${this.handleHeaderSlot}></slot>
        </header>
        <div class="workspace-body" part="workspace">
          <main class="main" part="main"><slot></slot></main>
          <slot name="inspector"></slot>
        </div>
      </section>`}}return WI([r({attribute:`content-mode`,reflect:!0})],t.prototype,`contentMode`,void 0),WI([r({attribute:`sidebar-collapsed`,type:Boolean,reflect:!0})],t.prototype,`sidebarCollapsed`,void 0),WI([r({attribute:`collapse-sidebar-label`})],t.prototype,`collapseSidebarLabel`,void 0),WI([r({attribute:`expand-sidebar-label`})],t.prototype,`expandSidebarLabel`,void 0),WI([S()],t.prototype,`hasHeader`,void 0),WI([S()],t.prototype,`hasSidebar`,void 0),t})();var Jr=(()=>{class t extends d{constructor(){super(...arguments),this.value=``,this.href=``,this.active=!1,this.disabled=!1}static{this.styles=[c,l`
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
      @media ${U} {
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
    `]}activate(e){if(this.disabled){e.preventDefault();return}this.emit(`kanonis-activate`,{value:this.value})}render(){let e=n`<span class="icon"><slot name="icon"></slot></span
      ><span class="label"><slot></slot></span>`;return this.href?n`<a
          class="item"
          part="item"
          href=${this.href}
          aria-current=${this.active?`page`:m}
          aria-disabled=${this.disabled?`true`:m}
          @click=${this.activate}
          >${e}</a
        >`:n`<button
          class="item"
          part="item"
          type="button"
          ?disabled=${this.disabled}
          aria-current=${this.active?`page`:m}
          @click=${this.activate}
        >
          ${e}
        </button>`}}return WI([r()],t.prototype,`value`,void 0),WI([r()],t.prototype,`href`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`active`,void 0),WI([r({type:Boolean})],t.prototype,`disabled`,void 0),t})();var Xr=(()=>{class t extends d{constructor(){super(...arguments),this.label=`Primary navigation`,this.collapsed=!1}static{this.styles=[c,l`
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
      @media ${U} {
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
    `]}render(){return n`<div class="brand" part="brand"><slot name="brand"></slot></div>
      <nav part="navigation" aria-label=${this.label}><slot></slot></nav>
      <div class="footer" part="footer"><slot name="footer"></slot></div>`}}return WI([r()],t.prototype,`label`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`collapsed`,void 0),t})();p(`kanonis-app-shell`,Zr);p(`kanonis-sidebar`,Xr);p(`kanonis-sidebar-item`,Jr);p(`kanonis-breadcrumbs`,Vr);p(`kanonis-breadcrumb`,jr);p(`kanonis-pagination`,Wr);p(`kanonis-list`,Gr);p(`kanonis-list-item`,Ur);var xt=(()=>{class t extends d{constructor(){super(...arguments),this.open=!1,this.heading=``,this.description=``,this.dismissible=!0,this.closeLabel=`Close`,this.returnFocus=null}static{this.styles=[c,l`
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
      @media ${g} {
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
    `]}show(){this.open=!0}close(e=`programmatic`){!this.open&&!this.dialog?.open||(this.open=!1,this.dialog?.open&&this.dialog.close(),this.emit(`kanonis-close`,{reason:e}),this.returnFocus?.focus(),this.returnFocus=null)}updated(e){!e.has(`open`)||!this.dialog||(this.open&&!this.dialog.open?(this.returnFocus=this.ownerDocument.activeElement,typeof this.dialog.showModal==`function`?this.dialog.showModal():this.dialog.setAttribute(`open`,``),queueMicrotask(()=>{(this.querySelector(`[autofocus]`)??this.shadowRoot?.querySelector(`.close,button,[tabindex]`))?.focus()})):!this.open&&this.dialog.open&&(typeof this.dialog.close==`function`?this.dialog.close():this.dialog.removeAttribute(`open`)))}cancel(e){e.preventDefault(),this.dismissible&&this.close(`escape`)}backdrop(e){e.target===e.currentTarget&&this.dismissible&&this.close(`backdrop`)}render(){return n`<dialog
      part="dialog"
      aria-labelledby="title"
      aria-describedby=${this.description?`description`:m}
      @cancel=${this.cancel}
      @click=${this.backdrop}
    >
      <div class="frame">
        <header part="header">
          <div>
            <h2 id="title"><slot name="heading">${this.heading}</slot></h2>
            ${this.description?n`<p id="description" class="description">${this.description}</p>`:m}
          </div>
          ${this.dismissible?n`<button
                  class="close"
                  part="close-button"
                  type="button"
                  aria-label=${this.closeLabel}
                  @click=${()=>this.close(`button`)}
                >
                  ×
                </button>`:m}
        </header>
        <div class="body" part="body"><slot></slot></div>
        <footer part="footer"><slot name="footer"></slot></footer>
      </div>
    </dialog>`}}return WI([z(`dialog`)],t.prototype,`dialog`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`open`,void 0),WI([r()],t.prototype,`heading`,void 0),WI([r()],t.prototype,`description`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`dismissible`,void 0),WI([r({attribute:`close-label`})],t.prototype,`closeLabel`,void 0),t})();var Yr=(()=>{class t extends xt{constructor(){super(...arguments),this.position=`end`}static{this.styles=[xt.styles,l`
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
      @media ${g} {
        dialog {
          width: min(94vw, var(--kanonis-drawer-width, 26rem));
          height: 100dvh;
          max-height: 100dvh;
        }
      }
    `]}}return WI([r({reflect:!0})],t.prototype,`position`,void 0),t})();var Qr=(()=>{class t extends d{constructor(){super(...arguments),this.value=``,this.disabled=!1,this.tone=`default`,this.select=()=>{this.disabled||this.emit(`kanonis-menu-select`,{value:this.value})},this.keydown=e=>{e.key!==`Enter`&&e.key!==` `||(e.preventDefault(),this.select())}}static{this.styles=[c,l`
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
    `]}connectedCallback(){super.connectedCallback(),this.addEventListener(`click`,this.select),this.addEventListener(`keydown`,this.keydown)}disconnectedCallback(){this.removeEventListener(`click`,this.select),this.removeEventListener(`keydown`,this.keydown),super.disconnectedCallback()}updated(){this.setAttribute(`role`,`menuitem`),this.setAttribute(`aria-disabled`,String(this.disabled)),this.hasAttribute(`tabindex`)||(this.tabIndex=-1)}render(){return n`<span class="icon"><slot name="icon"></slot></span><slot></slot>`}}return WI([r()],t.prototype,`value`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`disabled`,void 0),WI([r({reflect:!0})],t.prototype,`tone`,void 0),t})();var ti=(()=>{class t extends d{constructor(){super(...arguments),this.open=!1,this.label=`Menu`,this.placement=`end`,this.outside=e=>{this.open&&!e.composedPath().includes(this)&&this.setOpen(!1)},this.selected=()=>{this.setOpen(!1)}}static{this.styles=[c,l`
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
    `]}connectedCallback(){super.connectedCallback(),this.ownerDocument.addEventListener(`pointerdown`,this.outside),this.addEventListener(`kanonis-menu-select`,this.selected)}disconnectedCallback(){this.ownerDocument.removeEventListener(`pointerdown`,this.outside),this.removeEventListener(`kanonis-menu-select`,this.selected),super.disconnectedCallback()}setOpen(e,a=!1){this.open!==e&&(this.open=e,this.emit(`kanonis-menu-toggle`,{open:e}),e&&a&&this.updateComplete.then(()=>this.items.find(s=>!s.disabled)?.focus()),e||this.trigger?.focus())}keydown(e){let a=this.items.filter(u=>!u.disabled);if(e.key===`Escape`){e.preventDefault(),this.setOpen(!1);return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key)||!a.length)return;e.preventDefault();let s=a.indexOf(this.ownerDocument.activeElement);a[e.key===`Home`?0:e.key===`End`?a.length-1:e.key===`ArrowDown`?(s+1)%a.length:(s-1+a.length)%a.length]?.focus()}render(){return n`<button
        class="trigger"
        part="trigger"
        type="button"
        aria-haspopup="menu"
        aria-expanded=${String(this.open)}
        aria-label=${this.label}
        @click=${()=>this.setOpen(!this.open,!this.open)}
        @keydown=${e=>{(e.key===`ArrowDown`||e.key===`ArrowUp`)&&(e.preventDefault(),this.setOpen(!0,!0))}}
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
      </div>`}}return WI([z(`.trigger`)],t.prototype,`trigger`,void 0),WI([q({selector:`kanonis-menu-item`})],t.prototype,`items`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`open`,void 0),WI([r()],t.prototype,`label`,void 0),WI([r({reflect:!0})],t.prototype,`placement`,void 0),t})();var ei=(()=>{class t extends d{constructor(){super(...arguments),this.content=``,this.open=!1,this.placement=`top`}static{this.styles=[c,l`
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
    `]}render(){return n`<slot></slot
      ><span class="tooltip" part="tooltip" role="tooltip">${this.content}</span>`}}return WI([r()],t.prototype,`content`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`open`,void 0),WI([r({reflect:!0})],t.prototype,`placement`,void 0),t})();p(`kanonis-dialog`,xt);p(`kanonis-drawer`,Yr);p(`kanonis-menu`,ti);p(`kanonis-menu-item`,Qr);p(`kanonis-tooltip`,ei);var oi=(()=>{class t extends d{constructor(){super(...arguments),this.columns=4}static{this.styles=[c,T,l`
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
      @media ${at} {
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
      @media ${g} {
        .fields {
          grid-template-columns: 1fr;
        }
        .actions {
          display: grid;
          grid-template-columns: 1fr 1fr;
        }
      }
    `]}updated(){this.style.setProperty(`--columns`,String(Math.max(1,Math.min(6,this.columns))))}render(){return n`<section class="bar surface" part="bar" aria-label="Filters">
      <div class="fields" part="fields"><slot></slot></div>
      <div class="actions" part="actions"><slot name="actions"></slot></div>
    </section>`}}return WI([r({type:Number})],t.prototype,`columns`,void 0),t})();var ri=(()=>{class t extends d{constructor(){super(...arguments),this.columns=4}static{this.styles=[c,l`
      :host {
        display: grid;
        grid-template-columns: repeat(var(--columns, 4), minmax(0, 1fr));
        gap: var(--kanonis-space-4);
      }
      @media ${eo} {
        :host {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }
      }
      @media ${U} {
        :host {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      @media ${g} {
        :host {
          grid-template-columns: 1fr;
        }
      }
    `]}updated(){this.style.setProperty(`--columns`,String(Math.max(1,Math.min(6,this.columns))))}render(){return n`<slot></slot>`}}return WI([r({type:Number})],t.prototype,`columns`,void 0),t})();p(`kanonis-filter-bar`,oi);p(`kanonis-kpi-grid`,ri);var ii=(()=>{class t extends d{constructor(){super(...arguments),this.label=``,this.value=``,this.href=``,this.expanded=!1,this.active=!1,this.disabled=!1,this.hasChildren=!1}static{this.styles=[c,l`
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
  `]}syncChildren(e){this.hasChildren=e.currentTarget.assignedNodes({flatten:!0}).some(a=>a.nodeType===Node.ELEMENT_NODE||!!a.textContent?.trim())}activate(e){if(this.disabled){e.preventDefault();return}this.hasChildren&&!this.href&&(this.expanded=!this.expanded),this.emit(`kanonis-tree-activate`,{value:this.value})}keydown(e){e.key===`ArrowRight`&&this.hasChildren&&!this.expanded&&(e.preventDefault(),this.expanded=!0),e.key===`ArrowLeft`&&this.expanded&&(e.preventDefault(),this.expanded=!1)}render(){let e=n`<span class=${`indicator ${this.hasChildren?``:`empty`}`} aria-hidden="true">›</span><slot name="icon"></slot><span>${this.label||n`<slot name="label"></slot>`}</span>`;return n`<div role="treeitem" aria-expanded=${this.hasChildren?String(this.expanded):void 0} aria-selected=${String(this.active)} part="item" @keydown=${this.keydown}>
      <div class="row" part="row">${this.href?n`<a href=${this.href} @click=${this.activate}>${e}</a>`:n`<button type="button" ?disabled=${this.disabled} @click=${this.activate}>${e}</button>`}</div>
      <div class="children" role="group" part="children" ?hidden=${!this.expanded}><slot @slotchange=${this.syncChildren}></slot></div>
    </div>`}}return WI([r()],t.prototype,`label`,void 0),WI([r()],t.prototype,`value`,void 0),WI([r()],t.prototype,`href`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`expanded`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`active`,void 0),WI([r({type:Boolean,reflect:!0})],t.prototype,`disabled`,void 0),WI([S()],t.prototype,`hasChildren`,void 0),t})();p(`kanonis-tree`,(()=>{class t extends d{constructor(){super(...arguments),this.label=`Navigation tree`}static{this.styles=[c,l`
    :host { display: block; }
    [role='tree'] { display: grid; gap: var(--kanonis-space-1); }
  `]}render(){return n`<div role="tree" aria-label=${this.label} part="tree"><slot></slot></div>`}}return WI([r()],t.prototype,`label`,void 0),t})());p(`kanonis-tree-item`,ii);p(`kanonis-drop-zone`,Lt);vs(De,{providers:[{provide:Hp,useExisting:d0},ru(Pe,cu(),lu(),du()),PI(LI([Ie])),Vv(()=>g$1(a).initialize()),ZE()]}).catch(t=>console.error(t));export{ep as $,Qr$1 as A,zE as At,Yf as B,Ld as C,sp as Ct,Pi$1 as D,w0 as Dt,PE as E,vE as Et,Wf as F,ap as G,_ as H,X$2 as I,cP as J,b0 as K,Xf as L,UE as M,V$1 as N,QE as O,yE as Ot,WE as P,eE as Q,Xv as R,Kf as S,sP as St,Ng as T,tp as Tt,aP as U,Yl as V,ac as W,d0 as X,ct$2 as Y,dc as Z,Gf as _,pc as _t,es as a,iy as at,Jl as b,rE as bt,Am as c,k$2 as ct,Dr$2 as d,le$1 as dt,fc as et,E$1 as f,lo$2 as ft,Ge$1 as g,np as gt,Ft$2 as h,ni$1 as ht,No$1 as i,hh as it,Ro$2 as j,zf as jt,Qf as k,yc as kt,Av as l,ke$1 as lt,Fi$1 as m,nE as mt,m$1 as n,gh as nt,ze as o,jE as ot,EE as p,mE as pt,cE as q,Jo$1 as r,hc as rt,$E as s,jf as st,a as t,g$1 as tt,Bf as u,ki$2 as ut,Ha$1 as v,ps$1 as vt,Lv as w,tE as wt,Kc as x,rp as xt,Hp as y,qE as yt,Y$2 as z};