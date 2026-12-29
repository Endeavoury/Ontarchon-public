var Lp=Object.defineProperty;var Fp=Object.defineProperties;var jp=Object.getOwnPropertyDescriptors;var _c=Object.getOwnPropertySymbols;var Vp=Object.prototype.hasOwnProperty;var Hp=Object.prototype.propertyIsEnumerable;var Mc=(e,t,n)=>t in e?Lp(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var P$1=(e,t)=>{for(var n in t||={})Vp.call(t,n)&&Mc(e,n,t[n]);if(_c)for(var n of _c(t))Hp.call(t,n)&&Mc(e,n,t[n]);return e};var $=(e,t)=>Fp(e,jp(t));function w(e){return typeof e==`function`}function Nc(e){return e&&w(e.schedule)}function xc(e){return e[e.length-1]}function wr$2(e){return w(xc(e))?e.pop():void 0}function We$1(e){return Nc(xc(e))?e.pop():void 0}function WI(e,t,n,r){var o=arguments.length,i=o<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,s;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)i=Reflect.decorate(e,t,n,r);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(i=(o<3?s(i):o>3?s(t,n,i):s(t,n))||i);return o>3&&i&&Object.defineProperty(t,n,i),i}function Ac(e,t,n,r){function o(i){return i instanceof n?i:new n(function(s){s(i)})}return new(n||(n=Promise))(function(i,s){function a(u){try{l(r.next(u))}catch(d){s(d)}}function c(u){try{l(r.throw(u))}catch(d){s(d)}}function l(u){u.done?i(u.value):o(u.value).then(a,c)}l((r=r.apply(e,t||[])).next())})}function Sc(e){var t=typeof Symbol==`function`&&Symbol.iterator,n=t&&e[t],r=0;if(n)return n.call(e);if(e&&typeof e.length==`number`)return{next:function(){return e&&r>=e.length&&(e=void 0),{value:e&&e[r++],done:!e}}};throw new TypeError(t?`Object is not iterable.`:`Symbol.iterator is not defined.`)}function at$2(e){return this instanceof at$2?(this.v=e,this):new at$2(e)}function Rc(e,t,n){if(!Symbol.asyncIterator)throw new TypeError(`Symbol.asyncIterator is not defined.`);var r=n.apply(e,t||[]),o,i=[];return o=Object.create((typeof AsyncIterator==`function`?AsyncIterator:Object).prototype),a(`next`),a(`throw`),a(`return`,s),o[Symbol.asyncIterator]=function(){return this},o;function s(f){return function(h){return Promise.resolve(h).then(f,d)}}function a(f,h){r[f]&&(o[f]=function(v){return new Promise(function(C,T){i.push([f,v,C,T])>1||c(f,v)})},h&&(o[f]=h(o[f])))}function c(f,h){try{l(r[f](h))}catch(v){p(i[0][3],v)}}function l(f){f.value instanceof at$2?Promise.resolve(f.value.v).then(u,d):p(i[0][2],f)}function u(f){c(`next`,f)}function d(f){c(`throw`,f)}function p(f,h){f(h),i.shift(),i.length&&c(i[0][0],i[0][1])}}function Oc(e){if(!Symbol.asyncIterator)throw new TypeError(`Symbol.asyncIterator is not defined.`);var t=e[Symbol.asyncIterator],n;return t?t.call(e):(e=typeof Sc==`function`?Sc(e):e[Symbol.iterator](),n={},r(`next`),r(`throw`),r(`return`),n[Symbol.asyncIterator]=function(){return this},n);function r(i){n[i]=e[i]&&function(s){return new Promise(function(a,c){s=e[i](s),o(a,c,s.done,s.value)})}}function o(i,s,a,c){Promise.resolve(c).then(function(l){i({value:l,done:a})},s)}}var br$2=(e=>e&&typeof e.length==`number`&&typeof e!=`function`);function Cr$2(e){return w(e?.then)}function Ut$2(e){let n=e(r=>{Error.call(r),r.stack=new Error().stack});return n.prototype=Object.create(Error.prototype),n.prototype.constructor=n,n}var _r$2=Ut$2(e=>function(n){e(this),this.message=n?`${n.length} errors occurred during unsubscription:
${n.map((r,o)=>`${o+1}) ${r.toString()}`).join(`
  `)}`:``,this.name=`UnsubscriptionError`,this.errors=n});function ct$2(e,t){if(e){let n=e.indexOf(t);0<=n&&e.splice(n,1)}}var W$1=class e{constructor(t){this.initialTeardown=t,this.closed=!1,this._parentage=null,this._finalizers=null}unsubscribe(){let t;if(!this.closed){this.closed=!0;let{_parentage:n}=this;if(n)if(this._parentage=null,Array.isArray(n))for(let i of n)i.remove(this);else n.remove(this);let{initialTeardown:r}=this;if(w(r))try{r()}catch(i){t=i instanceof _r$2?i.errors:[i]}let{_finalizers:o}=this;if(o){this._finalizers=null;for(let i of o)try{kc(i)}catch(s){t=t??[],s instanceof _r$2?t=[...t,...s.errors]:t.push(s)}}if(t)throw new _r$2(t)}}add(t){var n;if(t&&t!==this)if(this.closed)kc(t);else{if(t instanceof e){if(t.closed||t._hasParent(this))return;t._addParent(this)}(this._finalizers=(n=this._finalizers)!==null&&n!==void 0?n:[]).push(t)}}_hasParent(t){let{_parentage:n}=this;return n===t||Array.isArray(n)&&n.includes(t)}_addParent(t){let{_parentage:n}=this;this._parentage=Array.isArray(n)?(n.push(t),n):n?[n,t]:t}_removeParent(t){let{_parentage:n}=this;n===t?this._parentage=null:Array.isArray(n)&&ct$2(n,t)}remove(t){let{_finalizers:n}=this;n&&ct$2(n,t),t instanceof e&&t._removeParent(this)}};W$1.EMPTY=(()=>{let e=new W$1;return e.closed=!0,e})();var bi$2=W$1.EMPTY;function Mr$2(e){return e instanceof W$1||e&&`closed`in e&&w(e.remove)&&w(e.add)&&w(e.unsubscribe)}function kc(e){w(e)?e():e.unsubscribe()}var he$2={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1};var $t$1={setTimeout(e,t,...n){let{delegate:r}=$t$1;return r?.setTimeout?r.setTimeout(e,t,...n):setTimeout(e,t,...n)},clearTimeout(e){let{delegate:t}=$t$1;return(t?.clearTimeout||clearTimeout)(e)},delegate:void 0};function Nr$2(e){$t$1.setTimeout(()=>{let{onUnhandledError:t}=he$2;if(t)t(e);else throw e})}function Cn(){}var Pc=Ci$1(`C`,void 0,void 0);function Lc(e){return Ci$1(`E`,void 0,e)}function Fc(e){return Ci$1(`N`,e,void 0)}function Ci$1(e,t,n){return{kind:e,value:t,error:n}}var lt$2=null;function Wt$2(e){if(he$2.useDeprecatedSynchronousErrorHandling){let t=!lt$2;if(t&&(lt$2={errorThrown:!1,error:null}),e(),t){let{errorThrown:n,error:r}=lt$2;if(lt$2=null,n)throw r}}else e()}function jc(e){he$2.useDeprecatedSynchronousErrorHandling&&lt$2&&(lt$2.errorThrown=!0,lt$2.error=e)}var ut$2=class extends W$1{constructor(t){super(),this.isStopped=!1,t?(this.destination=t,Mr$2(t)&&t.add(this)):this.destination=$p}static create(t,n,r){return new Gt$2(t,n,r)}next(t){this.isStopped?Mi$2(Fc(t),this):this._next(t)}error(t){this.isStopped?Mi$2(Lc(t),this):(this.isStopped=!0,this._error(t))}complete(){this.isStopped?Mi$2(Pc,this):(this.isStopped=!0,this._complete())}unsubscribe(){this.closed||(this.isStopped=!0,super.unsubscribe(),this.destination=null)}_next(t){this.destination.next(t)}_error(t){try{this.destination.error(t)}finally{this.unsubscribe()}}_complete(){try{this.destination.complete()}finally{this.unsubscribe()}}};var Bp=Function.prototype.bind;function _i$2(e,t){return Bp.call(e,t)}var Ni$1=class{constructor(t){this.partialObserver=t}next(t){let{partialObserver:n}=this;if(n.next)try{n.next(t)}catch(r){xr$2(r)}}error(t){let{partialObserver:n}=this;if(n.error)try{n.error(t)}catch(r){xr$2(r)}else xr$2(t)}complete(){let{partialObserver:t}=this;if(t.complete)try{t.complete()}catch(n){xr$2(n)}}};var Gt$2=class extends ut$2{constructor(t,n,r){super();let o;if(w(t)||!t)o={next:t??void 0,error:n??void 0,complete:r??void 0};else{let i;this&&he$2.useDeprecatedNextContext?(i=Object.create(t),i.unsubscribe=()=>this.unsubscribe(),o={next:t.next&&_i$2(t.next,i),error:t.error&&_i$2(t.error,i),complete:t.complete&&_i$2(t.complete,i)}):o=t}this.destination=new Ni$1(o)}};function xr$2(e){he$2.useDeprecatedSynchronousErrorHandling?jc(e):Nr$2(e)}function Up(e){throw e}function Mi$2(e,t){let{onStoppedNotification:n}=he$2;n&&$t$1.setTimeout(()=>n(e,t))}var $p={closed:!0,next:Cn,error:Up,complete:Cn};var qt$1=typeof Symbol==`function`&&Symbol.observable||`@@observable`;function ge$1(e){return e}function Wp(...e){return xi$2(e)}function xi$2(e){return e.length===0?ge$1:e.length===1?e[0]:function(n){return e.reduce((r,o)=>o(r),n)}}var M$2=class e{constructor(t){t&&(this._subscribe=t)}lift(t){let n=new e;return n.source=this,n.operator=t,n}subscribe(t,n,r){let o=qp(t)?t:new Gt$2(t,n,r);return Wt$2(()=>{let{operator:i,source:s}=this;o.add(i?i.call(o,s):s?this._subscribe(o):this._trySubscribe(o))}),o}_trySubscribe(t){try{return this._subscribe(t)}catch(n){t.error(n)}}forEach(t,n){return n=Vc(n),new n((r,o)=>{let i=new Gt$2({next:s=>{try{t(s)}catch(a){o(a),i.unsubscribe()}},error:o,complete:r});this.subscribe(i)})}_subscribe(t){var n;return(n=this.source)===null||n===void 0?void 0:n.subscribe(t)}[qt$1](){return this}pipe(...t){return xi$2(t)(this)}toPromise(t){return t=Vc(t),new t((n,r)=>{let o;this.subscribe(i=>o=i,i=>r(i),()=>n(o))})}};M$2.create=e=>new M$2(e);function Vc(e){var t;return(t=e??he$2.Promise)!==null&&t!==void 0?t:Promise}function Gp(e){return e&&w(e.next)&&w(e.error)&&w(e.complete)}function qp(e){return e&&e instanceof ut$2||Gp(e)&&Mr$2(e)}function Sr$2(e){return w(e[qt$1])}function Ar$2(e){return Symbol.asyncIterator&&w(e?.[Symbol.asyncIterator])}function Rr$2(e){return new TypeError(`You provided ${e!==null&&typeof e==`object`?`an invalid object`:`'${e}'`} where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.`)}function zp(){return typeof Symbol!=`function`||!Symbol.iterator?`@@iterator`:Symbol.iterator}var Or$2=zp();function kr$2(e){return w(e?.[Or$2])}function Pr$2(e){return Rc(this,arguments,function*(){let n=e.getReader();try{for(;;){let{value:r,done:o}=yield at$2(n.read());if(o)return yield at$2(void 0);yield yield at$2(r)}}finally{n.releaseLock()}})}function Lr$2(e){return w(e?.getReader)}function j$1(e){if(e instanceof M$2)return e;if(e!=null){if(Sr$2(e))return Qp(e);if(br$2(e))return Zp(e);if(Cr$2(e))return Yp(e);if(Ar$2(e))return Hc(e);if(kr$2(e))return Jp(e);if(Lr$2(e))return Kp(e)}throw Rr$2(e)}function Qp(e){return new M$2(t=>{let n=e[qt$1]();if(w(n.subscribe))return n.subscribe(t);throw new TypeError(`Provided object does not correctly implement Symbol.observable`)})}function Zp(e){return new M$2(t=>{for(let n=0;n<e.length&&!t.closed;n++)t.next(e[n]);t.complete()})}function Yp(e){return new M$2(t=>{e.then(n=>{t.closed||(t.next(n),t.complete())},n=>t.error(n)).then(null,Nr$2)})}function Jp(e){return new M$2(t=>{for(let n of e)if(t.next(n),t.closed)return;t.complete()})}function Hc(e){return new M$2(t=>{Xp(e,t).catch(n=>t.error(n))})}function Kp(e){return Hc(Pr$2(e))}function Xp(e,t){var n,r,o,i;return Ac(this,void 0,void 0,function*(){try{for(n=Oc(e);r=yield n.next(),!r.done;){let s=r.value;if(t.next(s),t.closed)return}}catch(s){o={error:s}}finally{try{r&&!r.done&&(i=n.return)&&(yield i.call(n))}finally{if(o)throw o.error}}t.complete()})}function X$2(e,t,n,r=0,o=!1){let i=t.schedule(function(){n(),o?e.add(this.schedule(null,r)):this.unsubscribe()},r);if(e.add(i),!o)return i}function eh(e){return w(e?.lift)}function x(e){return t=>{if(eh(t))return t.lift(function(n){try{return e(n,this)}catch(r){this.error(r)}});throw new TypeError(`Unable to lift unknown Observable type`)}}function S$1(e,t,n,r,o){return new Si$1(e,t,n,r,o)}var Si$1=class extends ut$2{constructor(t,n,r,o,i,s){super(t),this.onFinalize=i,this.shouldUnsubscribe=s,this._next=n?function(a){try{n(a)}catch(c){t.error(c)}}:super._next,this._error=o?function(a){try{o(a)}catch(c){t.error(c)}finally{this.unsubscribe()}}:super._error,this._complete=r?function(){try{r()}catch(a){t.error(a)}finally{this.unsubscribe()}}:super._complete}unsubscribe(){var t;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){let{closed:n}=this;super.unsubscribe(),!n&&((t=this.onFinalize)===null||t===void 0||t.call(this))}}};function Fr$2(e,t=0){return x((n,r)=>{n.subscribe(S$1(r,o=>X$2(r,e,()=>r.next(o),t),()=>X$2(r,e,()=>r.complete(),t),o=>X$2(r,e,()=>r.error(o),t)))})}function jr$1(e,t=0){return x((n,r)=>{r.add(e.schedule(()=>n.subscribe(r),t))})}function Bc(e,t){return j$1(e).pipe(jr$1(t),Fr$2(t))}function Uc(e,t){return j$1(e).pipe(jr$1(t),Fr$2(t))}function $c(e,t){return new M$2(n=>{let r=0;return t.schedule(function(){r===e.length?n.complete():(n.next(e[r++]),n.closed||this.schedule())})})}function Wc(e,t){return new M$2(n=>{let r;return X$2(n,t,()=>{r=e[Or$2](),X$2(n,t,()=>{let o,i;try{({value:o,done:i}=r.next())}catch(s){n.error(s);return}i?n.complete():n.next(o)},0,!0)}),()=>w(r?.return)&&r.return()})}function Vr$1(e,t){if(!e)throw new Error(`Iterable cannot be null`);return new M$2(n=>{X$2(n,t,()=>{let r=e[Symbol.asyncIterator]();X$2(n,t,()=>{r.next().then(o=>{o.done?n.complete():n.next(o.value)})},0,!0)})})}function Gc(e,t){return Vr$1(Pr$2(e),t)}function qc(e,t){if(e!=null){if(Sr$2(e))return Bc(e,t);if(br$2(e))return $c(e,t);if(Cr$2(e))return Uc(e,t);if(Ar$2(e))return Vr$1(e,t);if(kr$2(e))return Wc(e,t);if(Lr$2(e))return Gc(e,t)}throw Rr$2(e)}function Ge$2(e,t){return t?qc(e,t):j$1(e)}function Ai$2(...e){return Ge$2(e,We$1(e))}function oe$1(e,t){return x((n,r)=>{let o=0;n.subscribe(S$1(r,i=>{r.next(e.call(t,i,o++))}))})}var{isArray:th}=Array,{getPrototypeOf:nh,prototype:rh,keys:oh}=Object;function Hr$1(e){if(e.length===1){let t=e[0];if(th(t))return{args:t,keys:null};if(ih(t)){let n=oh(t);return{args:n.map(r=>t[r]),keys:n}}}return{args:e,keys:null}}function ih(e){return e&&typeof e==`object`&&nh(e)===rh}var{isArray:sh}=Array;function ah(e,t){return sh(t)?e(...t):e(t)}function Br$1(e){return oe$1(t=>ah(e,t))}function Ur$2(e,t){return e.reduce((n,r,o)=>(n[r]=t[o],n),{})}function ch(...e){let t=wr$2(e),{args:n,keys:r}=Hr$1(e),o=new M$2(i=>{let{length:s}=n;if(!s){i.complete();return}let a=new Array(s),c=s,l=s;for(let u=0;u<s;u++){let d=!1;j$1(n[u]).subscribe(S$1(i,p=>{d||(d=!0,l--),a[u]=p},()=>c--,void 0,()=>{(!c||!d)&&(l||i.next(r?Ur$2(r,a):a),i.complete())}))}});return t?o.pipe(Br$1(t)):o}function Ri$1(e){return x((t,n)=>{let r=null,o=!1,i;r=t.subscribe(S$1(n,void 0,void 0,s=>{i=j$1(e(s,Ri$1(e)(t))),r?(r.unsubscribe(),r=null,i.subscribe(n)):o=!0})),o&&(r.unsubscribe(),r=null,i.subscribe(n))})}var $r$1=class extends W$1{constructor(t,n){super()}schedule(t,n=0){return this}};var _n={setInterval(e,t,...n){let{delegate:r}=_n;return r?.setInterval?r.setInterval(e,t,...n):setInterval(e,t,...n)},clearInterval(e){let{delegate:t}=_n;return(t?.clearInterval||clearInterval)(e)},delegate:void 0};var Wr$1=class extends $r$1{constructor(t,n){super(t,n),this.scheduler=t,this.work=n,this.pending=!1}schedule(t,n=0){var r;if(this.closed)return this;this.state=t;let o=this.id,i=this.scheduler;return o!=null&&(this.id=this.recycleAsyncId(i,o,n)),this.pending=!0,this.delay=n,this.id=(r=this.id)!==null&&r!==void 0?r:this.requestAsyncId(i,this.id,n),this}requestAsyncId(t,n,r=0){return _n.setInterval(t.flush.bind(t,this),r)}recycleAsyncId(t,n,r=0){if(r!=null&&this.delay===r&&this.pending===!1)return n;n!=null&&_n.clearInterval(n)}execute(t,n){if(this.closed)return new Error(`executing a cancelled action`);this.pending=!1;let r=this._execute(t,n);if(r)return r;this.pending===!1&&this.id!=null&&(this.id=this.recycleAsyncId(this.scheduler,this.id,null))}_execute(t,n){let r=!1,o;try{this.work(t)}catch(i){r=!0,o=i||new Error(`Scheduled action threw falsy error`)}if(r)return this.unsubscribe(),o}unsubscribe(){if(!this.closed){let{id:t,scheduler:n}=this,{actions:r}=n;this.work=this.state=this.scheduler=null,this.pending=!1,ct$2(r,this),t!=null&&(this.id=this.recycleAsyncId(n,t,null)),this.delay=null,super.unsubscribe()}}};var Mn={now(){return(Mn.delegate||Date).now()},delegate:void 0};var Oi$1=(()=>{class e{constructor(n,r=e.now){this.schedulerActionCtor=n,this.now=r}schedule(n,r=0,o){return new this.schedulerActionCtor(this,n).schedule(o,r)}}return e.now=Mn.now,e})();var Gr$1=class extends Oi$1{constructor(t,n=Oi$1.now){super(t,n),this.actions=[],this._active=!1}flush(t){let{actions:n}=this;if(this._active){n.push(t);return}let r;this._active=!0;do if(r=t.execute(t.state,t.delay))break;while(t=n.shift());if(this._active=!1,r){for(;t=n.shift();)t.unsubscribe();throw r}}};var zc=new Gr$1(Wr$1);function lh(e,t=zc){return x((n,r)=>{let o=null,i=null,s=null,a=()=>{if(o){o.unsubscribe(),o=null;let l=i;i=null,r.next(l)}};function c(){let l=s+e,u=t.now();if(u<l){o=this.schedule(void 0,l-u),r.add(o);return}a()}n.subscribe(S$1(r,l=>{i=l,s=t.now(),o||(o=t.schedule(c,e),r.add(o))},()=>{a(),r.complete()},void 0,()=>{i=o=null}))})}function qr$1(e){return x((t,n)=>{try{t.subscribe(n)}finally{n.add(e)}})}function ki$2(e,t){return x((n,r)=>{let o=null,i=0,s=!1,a=()=>s&&!o&&r.complete();n.subscribe(S$1(r,c=>{o?.unsubscribe();let l=0,u=i++;j$1(e(c,u)).subscribe(o=S$1(r,d=>r.next(t?t(c,d,u,l++):d),()=>{o=null,a()}))},()=>{s=!0,a()}))})}function Qc(e,t,n){let r=w(e)||t||n?{next:e,error:t,complete:n}:e;return r?x((o,i)=>{var s;(s=r.subscribe)===null||s===void 0||s.call(r);let a=!0;o.subscribe(S$1(i,c=>{var l;(l=r.next)===null||l===void 0||l.call(r,c),i.next(c)},()=>{var c;a=!1,(c=r.complete)===null||c===void 0||c.call(r),i.complete()},c=>{var l;a=!1,(l=r.error)===null||l===void 0||l.call(r,c),i.error(c)},()=>{var c,l;a&&((c=r.unsubscribe)===null||c===void 0||c.call(r)),(l=r.finalize)===null||l===void 0||l.call(r)}))}):ge$1}var Zc=Ut$2(e=>function(){e(this),this.name=`ObjectUnsubscribedError`,this.message=`object unsubscribed`});var ee$1=class extends M$2{constructor(){super(),this.closed=!1,this.currentObservers=null,this.observers=[],this.isStopped=!1,this.hasError=!1,this.thrownError=null}lift(t){let n=new zr$1(this,this);return n.operator=t,n}_throwIfClosed(){if(this.closed)throw new Zc}next(t){Wt$2(()=>{if(this._throwIfClosed(),!this.isStopped){this.currentObservers||(this.currentObservers=Array.from(this.observers));for(let n of this.currentObservers)n.next(t)}})}error(t){Wt$2(()=>{if(this._throwIfClosed(),!this.isStopped){this.hasError=this.isStopped=!0,this.thrownError=t;let{observers:n}=this;for(;n.length;)n.shift().error(t)}})}complete(){Wt$2(()=>{if(this._throwIfClosed(),!this.isStopped){this.isStopped=!0;let{observers:t}=this;for(;t.length;)t.shift().complete()}})}unsubscribe(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null}get observed(){var t;return((t=this.observers)===null||t===void 0?void 0:t.length)>0}_trySubscribe(t){return this._throwIfClosed(),super._trySubscribe(t)}_subscribe(t){return this._throwIfClosed(),this._checkFinalizedStatuses(t),this._innerSubscribe(t)}_innerSubscribe(t){let{hasError:n,isStopped:r,observers:o}=this;return n||r?bi$2:(this.currentObservers=null,o.push(t),new W$1(()=>{this.currentObservers=null,ct$2(o,t)}))}_checkFinalizedStatuses(t){let{hasError:n,thrownError:r,isStopped:o}=this;n?t.error(r):o&&t.complete()}asObservable(){let t=new M$2;return t.source=this,t}};ee$1.create=(e,t)=>new zr$1(e,t);var zr$1=class extends ee$1{constructor(t,n){super(),this.destination=t,this.source=n}next(t){var n,r;(r=(n=this.destination)===null||n===void 0?void 0:n.next)===null||r===void 0||r.call(n,t)}error(t){var n,r;(r=(n=this.destination)===null||n===void 0?void 0:n.error)===null||r===void 0||r.call(n,t)}complete(){var t,n;(n=(t=this.destination)===null||t===void 0?void 0:t.complete)===null||n===void 0||n.call(t)}_subscribe(t){var n,r;return(r=(n=this.source)===null||n===void 0?void 0:n.subscribe(t))!==null&&r!==void 0?r:bi$2}};var Nn=class extends ee$1{constructor(t){super(),this._value=t}get value(){return this.getValue()}_subscribe(t){let n=super._subscribe(t);return!n.closed&&t.next(this._value),n}getValue(){let{hasError:t,thrownError:n,_value:r}=this;if(t)throw n;return this._throwIfClosed(),r}next(t){super.next(this._value=t)}};var Pi$2=class extends ee$1{constructor(t=Infinity,n=Infinity,r=Mn){super(),this._bufferSize=t,this._windowTime=n,this._timestampProvider=r,this._buffer=[],this._infiniteTimeWindow=!0,this._infiniteTimeWindow=n===Infinity,this._bufferSize=Math.max(1,t),this._windowTime=Math.max(1,n)}next(t){let{isStopped:n,_buffer:r,_infiniteTimeWindow:o,_timestampProvider:i,_windowTime:s}=this;n||(r.push(t),!o&&r.push(i.now()+s)),this._trimBuffer(),super.next(t)}_subscribe(t){this._throwIfClosed(),this._trimBuffer();let n=this._innerSubscribe(t),{_infiniteTimeWindow:r,_buffer:o}=this,i=o.slice();for(let s=0;s<i.length&&!t.closed;s+=r?1:2)t.next(i[s]);return this._checkFinalizedStatuses(t),n}_trimBuffer(){let{_bufferSize:t,_timestampProvider:n,_buffer:r,_infiniteTimeWindow:o}=this,i=(o?1:2)*t;if(t<Infinity&&i<r.length&&r.splice(0,r.length-i),!o){let s=n.now(),a=0;for(let c=1;c<r.length&&r[c]<=s;c+=2)a=c;a&&r.splice(0,a+1)}}};var xn=new M$2(e=>e.complete());function uh(e,t){let n=w(e)?e:()=>e,r=o=>o.error(n());return new M$2(t?o=>t.schedule(r,0,o):r)}function dh(e){return!!e&&(e instanceof M$2||w(e.lift)&&w(e.subscribe))}var Sn=Ut$2(e=>function(){e(this),this.name=`EmptyError`,this.message=`no elements in sequence`});function fh(...e){let t=We$1(e),n=wr$2(e),{args:r,keys:o}=Hr$1(e);if(r.length===0)return Ge$2([],t);let i=new M$2(ph(r,t,o?s=>Ur$2(o,s):ge$1));return n?i.pipe(Br$1(n)):i}function ph(e,t,n=ge$1){return r=>{Yc(t,()=>{let{length:o}=e,i=new Array(o),s=o,a=o;for(let c=0;c<o;c++)Yc(t,()=>{let l=Ge$2(e[c],t),u=!1;l.subscribe(S$1(r,d=>{i[c]=d,u||(u=!0,a--),a||r.next(n(i.slice()))},()=>{--s||r.complete()}))},r)},r)}}function Yc(e,t,n){e?X$2(n,e,t):t()}function Jc(e,t,n,r,o,i,s,a){let c=[],l=0,u=0,d=!1,p=()=>{d&&!c.length&&!l&&t.complete()},f=v=>l<r?h(v):c.push(v),h=v=>{i&&t.next(v),l++;let C=!1;j$1(n(v,u++)).subscribe(S$1(t,T=>{o?.(T),i?f(T):t.next(T)},()=>{C=!0},void 0,()=>{if(C)try{for(l--;c.length&&l<r;){let T=c.shift();s?X$2(t,s,()=>h(T)):h(T)}p()}catch(T){t.error(T)}}))};return e.subscribe(S$1(t,f,()=>{d=!0,p()})),()=>{a?.()}}function dt$2(e,t,n=Infinity){return w(t)?dt$2((r,o)=>oe$1((i,s)=>t(r,i,o,s))(j$1(e(r,o))),n):(typeof t==`number`&&(n=t),x((r,o)=>Jc(r,o,e,n)))}function Kc(e=Infinity){return dt$2(ge$1,e)}function Xc(){return Kc(1)}function Qr$1(...e){return Xc()(Ge$2(e,We$1(e)))}function hh(e){return new M$2(t=>{j$1(e()).subscribe(t)})}function zt$1(e,t){return x((n,r)=>{let o=0;n.subscribe(S$1(r,i=>e.call(t,i,o++)&&r.next(i)))})}function Li$2(e,t){return w(t)?dt$2(e,t,1):dt$2(e,1)}function el(e){return x((t,n)=>{let r=!1;t.subscribe(S$1(n,o=>{r=!0,n.next(o)},()=>{r||n.next(e),n.complete()}))})}function Fi$1(e){return e<=0?()=>xn:x((t,n)=>{let r=0;t.subscribe(S$1(n,o=>{++r<=e&&(n.next(o),e<=r&&n.complete())}))})}function tl(e=gh){return x((t,n)=>{let r=!1;t.subscribe(S$1(n,o=>{r=!0,n.next(o)},()=>r?n.complete():n.error(e())))})}function gh(){return new Sn}function mh(e,t){let n=arguments.length>=2;return r=>r.pipe(e?zt$1((o,i)=>e(o,i,r)):ge$1,Fi$1(1),n?el(t):tl(()=>new Sn))}function yh(e){return e<=0?()=>xn:x((t,n)=>{let r=[];t.subscribe(S$1(n,o=>{r.push(o),e<r.length&&r.shift()},()=>{for(let o of r)n.next(o);n.complete()},void 0,()=>{r=null}))})}function nl(...e){let t=We$1(e);return x((n,r)=>{(t?Qr$1(e,n,t):Qr$1(e,n)).subscribe(r)})}function vh(e){return x((t,n)=>{j$1(e).subscribe(S$1(n,()=>n.complete(),Cn)),!n.closed&&t.subscribe(n)})}var Y$1=null;var Zr$1=!1;var ft$1=1;var Eh=null;var H=Symbol(`SIGNAL`);function m$2(e){let t=Y$1;return Y$1=e,t}function Yr$1(){return Y$1}var qe$2={version:0,lastCleanEpoch:0,dirty:!1,producers:void 0,producersTail:void 0,consumers:void 0,consumersTail:void 0,recomputing:!1,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,kind:`unknown`,producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function gt$1(e){if(Zr$1)throw new Error(``);if(Y$1===null)return;Y$1.consumerOnSignalRead(e);let t=Y$1.producersTail;if(t!==void 0&&t.producer===e)return;let n,r=Y$1.recomputing;if(r&&(n=t!==void 0?t.nextProducer:Y$1.producers,n!==void 0&&n.producer===e)){Y$1.producersTail=n,n.lastReadVersion=e.version,n.knownValidAtEpoch=ft$1;return}let o=e.consumersTail;if(o!==void 0&&o.consumer===Y$1&&(!r||o.knownValidAtEpoch===ft$1))return;let i=Zt$2(Y$1),s={producer:e,consumer:Y$1,nextProducer:n,prevConsumer:void 0,knownValidAtEpoch:ft$1,lastReadVersion:e.version,nextConsumer:void 0};Y$1.producersTail=s,t!==void 0?t.nextProducer=s:Y$1.producers=s,i&&sl(e,s)}function rl(){ft$1++}function mt$2(e){if(!(Zt$2(e)&&!e.dirty)&&!(!e.dirty&&e.lastCleanEpoch===ft$1)){if(!e.producerMustRecompute(e)&&!An(e)){Qt$2(e);return}e.producerRecomputeValue(e),Qt$2(e)}}function ji$1(e){if(e.consumers===void 0)return;let t=Zr$1;Zr$1=!0;try{for(let n=e.consumers;n!==void 0;n=n.nextConsumer){let r=n.consumer;r.dirty||Ih(r)}}finally{Zr$1=t}}function Vi$1(){return Y$1?.consumerAllowSignalWrites!==!1}function Ih(e){e.dirty=!0,ji$1(e),e.consumerMarkedDirty?.(e)}function Qt$2(e){e.dirty=!1,e.lastCleanEpoch=ft$1}function ze$1(e){return e&&ol(e),m$2(e)}function ol(e){if(e.producersTail?.knownValidAtEpoch===ft$1){let t=e.producers;for(;t!==void 0;)t.knownValidAtEpoch=null,t=t.nextProducer}e.producersTail=void 0,e.recomputing=!0}function yt$1(e,t){m$2(t),e&&il(e)}function il(e){e.recomputing=!1;let t=e.producersTail,n=t!==void 0?t.nextProducer:e.producers;if(n!==void 0){if(Zt$2(e))do n=Hi$1(n);while(n!==void 0);t!==void 0?t.nextProducer=void 0:e.producers=void 0}}function An(e){for(let t=e.producers;t!==void 0;t=t.nextProducer){let n=t.producer,r=t.lastReadVersion;if(r!==n.version||(mt$2(n),r!==n.version))return!0}return!1}function vt$1(e){if(Zt$2(e)){let t=e.producers;for(;t!==void 0;)t=Hi$1(t)}e.producers=void 0,e.producersTail=void 0,e.consumers=void 0,e.consumersTail=void 0}function sl(e,t){let n=e.consumersTail,r=Zt$2(e);if(n!==void 0?(t.nextConsumer=n.nextConsumer,n.nextConsumer=t):(t.nextConsumer=void 0,e.consumers=t),t.prevConsumer=n,e.consumersTail=t,!r)for(let o=e.producers;o!==void 0;o=o.nextProducer)sl(o.producer,o)}function Hi$1(e){let t=e.producer,n=e.nextProducer,r=e.nextConsumer,o=e.prevConsumer;if(e.nextConsumer=void 0,e.prevConsumer=void 0,r!==void 0?r.prevConsumer=o:t.consumersTail=o,o!==void 0)o.nextConsumer=r;else if(t.consumers=r,!Zt$2(t)){let i=t.producers;for(;i!==void 0;)i=Hi$1(i)}return n}function Zt$2(e){return e.consumerIsAlwaysLive||e.consumers!==void 0}function Rn(e){Eh?.(e)}function On(e,t){return Object.is(e,t)}function kn(e,t){let n=Object.create(Dh);n.computation=e,t!==void 0&&(n.equal=t);let r=()=>{if(mt$2(n),gt$1(n),n.value===Ee$1)throw n.error;return n.value};return r[H]=n,Rn(n),r}var pt$2=Symbol(`UNSET`);var ht$2=Symbol(`COMPUTING`);var Ee$1=Symbol(`ERRORED`);var Dh=$(P$1({},qe$2),{value:pt$2,dirty:!0,error:null,equal:On,kind:`computed`,producerMustRecompute(e){return e.value===pt$2||e.value===ht$2},producerRecomputeValue(e){if(e.value===ht$2)throw new Error(``);let t=e.value;e.value=ht$2;let n=ze$1(e),r,o=!1;try{r=e.computation(),m$2(null),o=t!==pt$2&&t!==Ee$1&&r!==Ee$1&&e.equal(t,r)}catch(i){r=Ee$1,e.error=i}finally{yt$1(e,n)}if(o){e.value=t;return}e.value=r,e.version++}});function Th(){throw new Error}var al=Th;function cl(e){al(e)}function Bi$2(e){al=e}var wh=null;function Ui$1(e,t){let n=Object.create(Kr$1);n.value=e,t!==void 0&&(n.equal=t);let r=()=>ll(n);return r[H]=n,Rn(n),[r,s=>Et(n,s),s=>Jr$1(n,s)]}function ll(e){return gt$1(e),e.value}function Et(e,t){Vi$1()||cl(e),e.equal(e.value,t)||(e.value=t,bh(e))}function Jr$1(e,t){Vi$1()||cl(e),Et(e,t(e.value))}var Kr$1=$(P$1({},qe$2),{equal:On,value:void 0,kind:`signal`});function bh(e){e.version++,rl(),ji$1(e),wh?.(e)}var $i$2=$(P$1({},qe$2),{consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,dirty:!0,kind:`effect`});function Wi$1(e){if(e.dirty=!1,e.version>0&&!An(e))return;e.version++;let t=ze$1(e);try{e.cleanup(),e.fn()}finally{yt$1(e,t)}}var Gi$1;function Xr$1(){return Gi$1}function Ie$1(e){let t=Gi$1;return Gi$1=e,t}var ul=Symbol(`NotFound`);function Yt$2(e){return e===ul||e?.name===`ɵNotFound`}function qi$1(e,t,n){let r=Object.create(Ch);r.source=e,r.computation=t,n!=null&&(r.equal=n);let i=()=>{if(mt$2(r),gt$1(r),r.value===Ee$1)throw r.error;return r.value};return i[H]=r,Rn(r),i}function zi$2(e,t){mt$2(e),Et(e,t),Qt$2(e)}function dl(e,t){if(mt$2(e),e.value===Ee$1)throw e.error;Jr$1(e,t),Qt$2(e)}var Ch=$(P$1({},qe$2),{value:pt$2,dirty:!0,error:null,equal:On,kind:`linkedSignal`,producerMustRecompute(e){return e.value===pt$2||e.value===ht$2},producerRecomputeValue(e){if(e.value===ht$2)throw new Error(``);let t=e.value;e.value=ht$2;let n=ze$1(e),r,o=!1;try{let i=e.source(),s=t!==pt$2&&t!==Ee$1,a=s?{source:e.sourceValue,value:t}:void 0;r=e.computation(i,a),e.sourceValue=i,m$2(null),o=s&&r!==Ee$1&&e.equal(t,r)}catch(i){r=Ee$1,e.error=i}finally{yt$1(e,n)}if(o){e.value=t;return}e.value=r,e.version++}});function fl(e){let t=m$2(null);try{return e()}finally{m$2(t)}}var so$2=`https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss`;var I=class extends Error{code;constructor(t,n){super(Xt$2(t,n)),this.code=t}};function _h(e){return`NG0${Math.abs(e)}`}function Xt$2(e,t){return`${_h(e)}${t?`: `+t:``}`}function A$1(e){for(let t in e)if(e[t]===A$1)return t;throw Error(``)}function vl(e,t){for(let n in t)Object.hasOwn(t,n)&&!Object.hasOwn(e,n)&&(e[n]=t[n])}function Un(e){if(typeof e==`string`)return e;if(Array.isArray(e))return`[${e.map(Un).join(`, `)}]`;if(e==null)return``+e;let t=e.overriddenName||e.name;if(t)return`${t}`;let n=e.toString();if(n==null)return``+n;let r=n.indexOf(`
`);return r>=0?n.slice(0,r):n}function as$1(e,t){return e?t?`${e} ${t}`:e:t||``}var Mh=A$1({__forward_ref__:A$1});function ao$2(e){return e.__forward_ref__=ao$2,e}function q$1(e){return cs$1(e)?e():e}function cs$1(e){return typeof e==`function`&&Object.hasOwn(e,Mh)&&e.__forward_ref__===ao$2}function L(e){return{token:e.token,providedIn:e.providedIn||null,factory:e.factory,value:void 0}}function ls$1(e){return{providers:e.providers||[],imports:e.imports||[]}}function $n(e){return xh(e,co$2)}function Nh(e){return $n(e)!==null}function xh(e,t){return Object.hasOwn(e,t)&&e[t]||null}function Sh(e){return(e?.[co$2]??null)||null}function Zi$1(e){return e&&Object.hasOwn(e,to$2)?e[to$2]:null}var co$2=A$1({ɵprov:A$1});var to$2=A$1({ɵinj:A$1});var _=class{_desc;ngMetadataName=`InjectionToken`;ɵprov;constructor(t,n){this._desc=t,this.ɵprov=void 0,typeof n==`number`?this.__NG_ELEMENT_ID__=n:n!==void 0&&(this.ɵprov=L({token:this,providedIn:n.providedIn||`root`,factory:n.factory}))}get multi(){return this}toString(){return`InjectionToken ${this._desc}`}};function us$1(e){return e&&!!e.ɵproviders}var Wn$1=A$1({ɵcmp:A$1});var Gn=A$1({ɵdir:A$1});var ds$1=A$1({ɵpipe:A$1});var fs$1=A$1({ɵmod:A$1});var Fn=A$1({ɵfac:A$1});var bt=A$1({__NG_ELEMENT_ID__:A$1});var pl=A$1({__NG_ENV_ID__:A$1});function El(e){return lo$2(e,`@NgModule`),e[fs$1]||null}function Ye(e){return lo$2(e,`@Component`),e[Wn$1]||null}function ps$1(e){return lo$2(e,`@Directive`),e[Gn]||null}function Il(e){return lo$2(e,`@Pipe`),e[ds$1]||null}function lo$2(e,t){if(e==null)throw new I(-919,!1)}function en$1(e){return typeof e==`string`?e:e==null?``:String(e)}var Dl=A$1({ngErrorCode:A$1});var Ah=A$1({ngErrorMessage:A$1});var Rh=A$1({ngTokenPath:A$1});function hs$1(e,t){return Tl(``,-200,t)}function uo$2(e,t){throw new I(-201,!1)}function Tl(e,t,n){let r=new I(t,e);return r[Dl]=t,r[Ah]=e,n&&(r[Rh]=n),r}function Oh(e){return e[Dl]}var Yi$1;function wl(){return Yi$1}function J(e){let t=Yi$1;return Yi$1=e,t}function gs$1(e,t,n){let r=$n(e);if(r&&r.providedIn==`root`)return r.value===void 0?r.value=r.factory():r.value;if(n&8)return null;if(t!==void 0)return t;uo$2(e,``)}var Je$1=globalThis;var It={};var Ph=`__NG_DI_FLAG__`;var Ji$1=class{injector;constructor(t){this.injector=t}retrieve(t,n){let r=Dt$1(n)||0;try{return this.injector.get(t,r&8?null:It,r)}catch(o){if(Yt$2(o))return o;throw o}}};function Lh(e,t=0){let n=Xr$1();if(n===void 0)throw new I(-203,!1);if(n===null)return gs$1(e,void 0,t);{let r=Fh(t),o=n.retrieve(e,r);if(Yt$2(o)){if(r.optional)return null;throw o}return o}}function z$2(e,t=0){return(wl()||Lh)(q$1(e),t)}function g$1(e,t){return z$2(e,Dt$1(t))}function Dt$1(e){return typeof e>`u`||typeof e==`number`?e:0|(e.optional&&8)|(e.host&&1)|(e.self&&2)|(e.skipSelf&&4)}function Fh(e){return{optional:!!(e&8),host:!!(e&1),self:!!(e&2),skipSelf:!!(e&4)}}function Ki$2(e){let t=[];for(let n=0;n<e.length;n++){let r=q$1(e[n]);if(Array.isArray(r)){if(r.length===0)throw new I(900,!1);let o,i=0;for(let s=0;s<r.length;s++){let a=r[s],c=jh(a);typeof c==`number`?c===-1?o=a.token:i|=c:o=a}t.push(z$2(o,i))}else t.push(z$2(r))}return t}function jh(e){return e[Ph]}function Ze(e,t){return Object.hasOwn(e,Fn)?e[Fn]:null}function bl(e,t,n){if(e.length!==t.length)return!1;for(let r=0;r<e.length;r++){let o=e[r],i=t[r];if(n&&(o=n(o),i=n(i)),i!==o)return!1}return!0}function Cl(e){return e.flat(Number.POSITIVE_INFINITY)}function fo$2(e,t){e.forEach(n=>Array.isArray(n)?fo$2(n,t):t(n))}function ms$1(e,t,n){t>=e.length?e.push(n):e.splice(t,0,n)}function qn(e,t){return t>=e.length-1?e.pop():e.splice(t,1)[0]}function _l(e,t,n,r){let o=e.length;if(o==t)e.push(n,r);else if(o===1)e.push(r,e[0]),e[0]=n;else{for(o--,e.push(e[o-1],e[o]);o>t;)e[o]=e[o-2],o--;e[t]=n,e[t+1]=r}}function Ml(e,t,n){let r=tn$1(e,t);return r>=0?e[r|1]=n:(r=~r,_l(e,r,t,n)),r}function po$2(e,t){let n=tn$1(e,t);if(n>=0)return e[n|1]}function tn$1(e,t){return Vh(e,t,1)}function Vh(e,t,n){let r=0,o=e.length>>n;for(;o!==r;){let i=r+(o-r>>1),s=e[i<<n];if(t===s)return i<<n;s>t?o=i:r=i+1}return~(o<<n)}var Ke={};var te$2=[];var zn=new _(``);var Qn$1=new _(``,-1);var ys$1=new _(``);var Kt$1=class{get(t,n=It){if(n===It){let o=Tl(``,-201);throw o.name=`ɵNotFound`,o}return n}};function nn$1(e){return{ɵproviders:e}}function Nl(...e){return{ɵproviders:vs$1(!0,e),ɵfromNgModule:!0}}function vs$1(e,...t){let n=[],r=new Set,o,i=s=>{n.push(s)};return fo$2(t,s=>{let a=s;no$2(a,i,[],r)&&(o||=[],o.push(a))}),o!==void 0&&xl(o,i),n}function xl(e,t){for(let n=0;n<e.length;n++){let{ngModule:r,providers:o}=e[n];Es(o,i=>{t(i,r)})}}function no$2(e,t,n,r){if(e=q$1(e),!e)return!1;let o=null,i=Zi$1(e),s=!i&&Ye(e);if(!i&&!s){let c=e.ngModule;if(i=Zi$1(c),i)o=c;else return!1}else{if(s&&!s.standalone)return!1;o=e}let a=r.has(o);if(s){if(a)return!1;if(r.add(o),s.dependencies){let c=typeof s.dependencies==`function`?s.dependencies():s.dependencies;for(let l of c)no$2(l,t,n,r)}}else if(i){if(i.imports!=null&&!a){r.add(o);let l;fo$2(i.imports,u=>{no$2(u,t,n,r)&&(l||=[],l.push(u))}),l!==void 0&&xl(l,t)}if(!a){let l=Ze(o)||(()=>new o);t({provide:o,useFactory:l,deps:te$2},o),t({provide:ys$1,useValue:o,multi:!0},o),t({provide:zn,useValue:()=>z$2(o),multi:!0},o)}let c=i.providers;if(c!=null&&!a){let l=e;Es(c,u=>{t(u,l)})}}else return!1;return o!==e&&e.providers!==void 0}function Es(e,t){for(let n of e)us$1(n)&&(n=n.ɵproviders),Array.isArray(n)?Es(n,t):t(n)}var Hh=A$1({provide:String,useValue:A$1});function Sl(e){return e!==null&&typeof e==`object`&&Hh in e}function Bh(e){return!!(e&&e.useExisting)}function Uh(e){return!!(e&&e.useFactory)}function Tt(e){return typeof e==`function`}function Al(e){return!!e.useClass}var Is$1=new _(``);var eo$2={};var hl={};var Qi$1;function Zn$1(){return Qi$1===void 0&&(Qi$1=new Kt$1),Qi$1}var K$2=class{};var wt$1=class extends K$2{parent;source;scopes;records=new Map;_ngOnDestroyHooks=new Set;_onDestroyHooks=[];get destroyed(){return this._destroyed}_destroyed=!1;injectorDefTypes;constructor(t,n,r,o){super(),this.parent=n,this.source=r,this.scopes=o,es$1(t,s=>this.processProvider(s)),this.records.set(Qn$1,Jt$2(void 0,this)),o.has(`environment`)&&this.records.set(K$2,Jt$2(void 0,this));let i=this.records.get(Is$1);i!=null&&typeof i.value==`string`&&this.scopes.add(i.value),this.injectorDefTypes=new Set(this.get(ys$1,te$2,{self:!0}))}retrieve(t,n){let r=Dt$1(n)||0;try{return this.get(t,It,r)}catch(o){if(Yt$2(o))return o;throw o}}destroy(){Pn(this),this._destroyed=!0;let t=m$2(null);try{for(let r of this._ngOnDestroyHooks)r.ngOnDestroy();let n=this._onDestroyHooks;this._onDestroyHooks=[];for(let r of n)r()}finally{this.records.clear(),this._ngOnDestroyHooks.clear(),this.injectorDefTypes.clear(),m$2(t)}}onDestroy(t){return Pn(this),this._onDestroyHooks.push(t),()=>this.removeOnDestroy(t)}runInContext(t){Pn(this);let n=Ie$1(this),r=J(void 0);try{return t()}finally{Ie$1(n),J(r)}}get(t,n=It,r){if(Pn(this),Object.hasOwn(t,pl))return t[pl](this);let o=Dt$1(r),s=Ie$1(this),a=J(void 0);try{if(!(o&4)){let l=this.records.get(t);if(l===void 0){let u=zh(t)&&$n(t);u&&this.injectableDefInScope(u)?l=Jt$2(Xi$1(t),eo$2):l=null,this.records.set(t,l)}if(l!=null)return this.hydrate(t,l,o)}let c=o&2?Zn$1():this.parent;return n=o&8&&n===It?null:n,c.get(t,n)}catch(c){let l=Oh(c);throw l===-200||l===-201?new I(l,null):c}finally{J(a),Ie$1(s)}}resolveInjectorInitializers(){let t=m$2(null),n=Ie$1(this),r=J(void 0);try{let i=this.get(zn,te$2,{self:!0});for(let s of i)s()}finally{Ie$1(n),J(r),m$2(t)}}toString(){return`R3Injector[...]`}processProvider(t){t=q$1(t);let n=Tt(t)?t:q$1(t&&t.provide),r=Wh(t);if(!Tt(t)&&t.multi===!0){let o=this.records.get(n);o||(o=Jt$2(void 0,eo$2,!0),o.factory=()=>Ki$2(o.multi),this.records.set(n,o)),n=t,o.multi.push(t)}this.records.set(n,r)}hydrate(t,n,r){let o=m$2(null);try{if(n.value===hl)throw hs$1(``);return n.value===eo$2&&(n.value=hl,n.value=n.factory(void 0,r)),typeof n.value==`object`&&n.value&&qh(n.value)&&this._ngOnDestroyHooks.add(n.value),n.value}finally{m$2(o)}}injectableDefInScope(t){if(!t.providedIn)return!1;let n=q$1(t.providedIn);return typeof n==`string`?n===`any`||this.scopes.has(n):this.injectorDefTypes.has(n)}removeOnDestroy(t){let n=this._onDestroyHooks.indexOf(t);n!==-1&&this._onDestroyHooks.splice(n,1)}};function Xi$1(e){let t=$n(e),n=t!==null?t.factory:Ze(e);if(n!==null)return n;if(e instanceof _)throw new I(-204,!1);if(e instanceof Function)return $h(e);throw new I(-204,!1)}function $h(e){if(e.length>0)throw new I(-204,!1);let n=Sh(e);return n!==null?()=>n.factory(e):()=>new e}function Wh(e){if(Sl(e))return Jt$2(void 0,e.useValue);return Jt$2(Ds$1(e),eo$2)}function Ds$1(e,t,n){let r;if(Tt(e)){let o=q$1(e);return Ze(o)||Xi$1(o)}else if(Sl(e))r=()=>q$1(e.useValue);else if(Uh(e))r=()=>e.useFactory(...Ki$2(e.deps||[]));else if(Bh(e))r=(o,i)=>z$2(q$1(e.useExisting),i!==void 0&&i&8?8:void 0);else{let o=q$1(e&&(e.useClass||e.provide));if(Gh(e))r=()=>new o(...Ki$2(e.deps));else return Ze(o)||Xi$1(o)}return r}function Pn(e){if(e.destroyed)throw new I(-205,!1)}function Jt$2(e,t,n=!1){return{factory:e,value:t,multi:n?[]:void 0}}function Gh(e){return!!e.deps}function qh(e){return e!==null&&typeof e==`object`&&typeof e.ngOnDestroy==`function`}function zh(e){return typeof e==`function`||typeof e==`object`&&e.ngMetadataName===`InjectionToken`}function es$1(e,t){for(let n of e)Array.isArray(n)?es$1(n,t):n&&us$1(n)?es$1(n.ɵproviders,t):t(n)}function rn$1(e,t){let n;e instanceof wt$1?(Pn(e),n=e):n=new Ji$1(e);let o=Ie$1(n),i=J(void 0);try{return t()}finally{Ie$1(o),J(i)}}function Rl(){return wl()!==void 0||Xr$1()!=null}var me$1=0;var y$2=1;var E$2=2;var B$2=3;var le$2=4;var ne$2=5;var on$1=6;var sn$1=7;var F=8;var Te$1=9;var ye$2=10;var O$2=11;var an$1=12;var Ts$1=13;var Xe=14;var ie$1=15;var et$2=16;var Ct$1=17;var we$1=18;var be$2=19;var ws$1=20;var Re$2=21;var ho$1=22;var Oe$1=23;var se$2=24;var _t=25;var Ce$1=26;var V$2=27;var Ol=1;var bs=6;var Mt=7;var Yn$1=8;var Nt$2=9;var k=10;function Fe$1(e){return Array.isArray(e)&&typeof e[Ol]==`object`}function ue$2(e){return Array.isArray(e)&&e[Ol]===!0}function Cs$1(e){return(e.flags&4)!==0}function je$2(e){return e.componentOffset>-1}function go$2(e){return(e.flags&1)===1}function _e(e){return!!e.template}function cn$1(e){return(e[E$2]&512)!==0}function xt$1(e){return(e[E$2]&256)===256}var G$2=(function(e){return e[e.NONE=0]=`NONE`,e[e.HTML=1]=`HTML`,e[e.STYLE=2]=`STYLE`,e[e.SCRIPT=3]=`SCRIPT`,e[e.URL=4]=`URL`,e[e.RESOURCE_URL=5]=`RESOURCE_URL`,e[e.ATTRIBUTE_NO_BINDING=6]=`ATTRIBUTE_NO_BINDING`,e})(G$2||{});var Ln;var jn=`svg`;var mo$2=`math`;var kl=``;var gl=`*`;var ts$1=()=>Object.create(null);function Qh(){return Ln||(Ln=ts$1(),Qe$2(G$2.HTML,void 0,[[`iframe`,[`srcdoc`]],[`*`,[`innerHTML`,`outerHTML`]]]),Qe$2(G$2.STYLE,void 0,[[`*`,[`style`]]]),Qe$2(G$2.URL,void 0,[[`*`,[`formAction`]],[`area`,[`href`]],[`a`,[`href`,`xlink:href`]],[`form`,[`action`]],[`img`,[`src`]],[`video`,[`src`]]]),Qe$2(G$2.URL,mo$2,[[`*`,[`href`,`xlink:href`]]]),Qe$2(G$2.RESOURCE_URL,void 0,[[`base`,[`href`]],[`embed`,[`src`]],[`frame`,[`src`]],[`iframe`,[`src`]],[`link`,[`href`]],[`object`,[`codebase`,`data`]]]),Qe$2(G$2.URL,jn,[[`a`,[`href`,`xlink:href`]]]),Qe$2(G$2.ATTRIBUTE_NO_BINDING,jn,[[`animate`,[`attributeName`,`values`,`to`,`from`]],[`set`,[`to`,`attributeName`]],[`animateMotion`,[`attributeName`]],[`animateTransform`,[`attributeName`]]]),Qe$2(G$2.ATTRIBUTE_NO_BINDING,void 0,[[`unknown`,[`attributeName`,`values`,`to`,`from`,`sandbox`,`allow`,`allowFullscreen`,`referrerPolicy`,`csp`,`fetchPriority`,`credentialless`]],[`iframe`,[`sandbox`,`allow`,`allowFullscreen`,`referrerPolicy`,`csp`,`fetchPriority`,`credentialless`]]]),Ln)}function Qe$2(e,t,n){let r=t??kl;for(let[o,i]of n){let s=o.toLowerCase();for(let a of i){let c=a.toLowerCase(),l=Ln[c]??=ts$1(),u=l[r]??=ts$1();u[s]=e}}}function Pl(e,t,n){let o=Qh()[t.toLowerCase()];if(!o)return G$2.NONE;let i=e.toLowerCase(),s;if(n){let a=o[n];a&&(s=a[i]??a[gl])}if(s===void 0){let a=o[kl];a&&(s=a[i]??a[gl])}return s??G$2.NONE}function Q$1(e){for(;Array.isArray(e);)e=e[me$1];return e}function _s$1(e,t){return Q$1(t[e])}function de$2(e,t){return Q$1(t[e.index])}function yo$2(e,t){return e.data[t]}function Ms$1(e,t){return e[t]}function Ns$1(e,t,n,r){n>=e.data.length&&(e.data[n]=null,e.blueprint[n]=null),t[n]=r}function fe$2(e,t){let n=t[e];return Fe$1(n)?n:n[me$1]}function Ll(e){return(e[E$2]&4)===4}function vo$2(e){return(e[E$2]&128)===128}function Fl(e){return ue$2(e[B$2])}function Me$1(e,t){return t==null?null:e[t]}function xs$1(e){e[Ct$1]=0}function Ss$1(e){e[E$2]&1024||(e[E$2]|=1024,vo$2(e)&&St$1(e))}function jl(e,t){for(;e>0;)t=t[Xe],e--;return t}function Jn$1(e){return!!(e[E$2]&9216||e[se$2]?.dirty)}function Eo$2(e){e[ye$2].changeDetectionScheduler?.notify(8),e[E$2]&64&&(e[E$2]|=1024),Jn$1(e)&&St$1(e)}function St$1(e){e[ye$2].changeDetectionScheduler?.notify(0);let t=ke$2(e);for(;t!==null&&!(t[E$2]&8192||(t[E$2]|=8192,!vo$2(t)));)t=ke$2(t)}function Io$2(e,t){if(xt$1(e))throw new I(911,!1);e[Re$2]===null&&(e[Re$2]=[]),e[Re$2].push(t)}function Vl(e,t){if(e[Re$2]===null)return;let n=e[Re$2].indexOf(t);n!==-1&&e[Re$2].splice(n,1)}function ke$2(e){let t=e[B$2];return ue$2(t)?t[B$2]:t}function As(e){return e[sn$1]??=[]}function Rs(e){return e.cleanup??=[]}function Hl(e,t,n,r){let o=As(t);o.push(n),e.firstCreatePass&&Rs(e).push(r,o.length-1)}var b={lFrame:nu$1(null),bindingsEnabled:!0,skipHydrationRootTNode:null};var ns$1=!1;function Bl(){return b.lFrame.elementDepthCount}function Ul(){b.lFrame.elementDepthCount++}function Os$1(){b.lFrame.elementDepthCount--}function $l(){return b.bindingsEnabled}function Wl(){return b.skipHydrationRootTNode!==null}function ks$1(e){return b.skipHydrationRootTNode===e}function Ps$1(){b.skipHydrationRootTNode=null}function D(){return b.lFrame.lView}function U$2(){return b.lFrame.tView}function Gl(e){return b.lFrame.contextLView=e,e[F]}function ql(e){return b.lFrame.contextLView=null,e}function Z(){let e=Ls$1();for(;e!==null&&e.type===64;)e=e.parent;return e}function Ls$1(){return b.lFrame.currentTNode}function zl(){let e=b.lFrame,t=e.currentTNode;return e.isParent?t:t.parent}function ln$1(e,t){let n=b.lFrame;n.currentTNode=e,n.isParent=t}function Fs$1(){return b.lFrame.isParent}function Ql(){b.lFrame.isParent=!1}function js$1(){return ns$1}function Vn(e){let t=ns$1;return ns$1=e,t}function un$1(){let e=b.lFrame,t=e.bindingRootIndex;return t===-1&&(t=e.bindingRootIndex=e.tView.bindingStartIndex),t}function Zl(){return b.lFrame.bindingIndex}function Yl(e){return b.lFrame.bindingIndex=e}function At(){return b.lFrame.bindingIndex++}function Vs$1(e){let t=b.lFrame,n=t.bindingIndex;return t.bindingIndex=t.bindingIndex+e,n}function Jl(){return b.lFrame.inI18n}function Kl(e,t){let n=b.lFrame;n.bindingIndex=n.bindingRootIndex=e,Do$2(t)}function Xl(){return b.lFrame.currentDirectiveIndex}function Do$2(e){b.lFrame.currentDirectiveIndex=e}function eu$1(e){let t=b.lFrame.currentDirectiveIndex;return t===-1?null:e[t]}function To$2(){return b.lFrame.currentQueryIndex}function Kn$1(e){b.lFrame.currentQueryIndex=e}function Zh(e){let t=e[y$2];return t.type===2?t.declTNode:t.type===1?e[ne$2]:null}function Hs$1(e,t,n){if(n&4){let o=t,i=e;for(;o=o.parent,o===null&&!(n&1);)if(o=Zh(i),o===null||(i=i[Xe],o.type&10))break;if(o===null)return!1;t=o,e=i}let r=b.lFrame=tu$1();return r.currentTNode=t,r.lView=e,!0}function wo$2(e){let t=tu$1(),n=e[y$2];b.lFrame=t,t.currentTNode=n.firstChild,t.lView=e,t.tView=n,t.contextLView=e,t.bindingIndex=n.bindingStartIndex,t.inI18n=!1}function tu$1(){let e=b.lFrame,t=e===null?null:e.child;return t===null?nu$1(e):t}function nu$1(e){let t={currentTNode:null,isParent:!0,lView:null,tView:null,selectedIndex:-1,contextLView:null,elementDepthCount:0,currentNamespace:null,currentDirectiveIndex:-1,bindingRootIndex:-1,bindingIndex:-1,currentQueryIndex:0,parent:e,child:null,inI18n:!1};return e!==null&&(e.child=t),t}function ru$1(){let e=b.lFrame;return b.lFrame=e.parent,e.currentTNode=null,e.lView=null,e}var Bs$1=ru$1;function bo$2(){let e=ru$1();e.isParent=!0,e.tView=null,e.selectedIndex=-1,e.contextLView=null,e.elementDepthCount=0,e.currentDirectiveIndex=-1,e.currentNamespace=null,e.bindingRootIndex=-1,e.bindingIndex=-1,e.currentQueryIndex=0}function ou$1(e){return(b.lFrame.contextLView=jl(e,b.lFrame.contextLView))[F]}function Ne$1(){return b.lFrame.selectedIndex}function tt$2(e){b.lFrame.selectedIndex=e}function Xn$1(){let e=b.lFrame;return yo$2(e.tView,e.selectedIndex)}function Us$1(){return b.lFrame.currentNamespace}var iu$1=!0;function Co$2(){return iu$1}function _o$2(e){iu$1=e}function rs$1(e,t=null,n=null,r){let o=$s$1(e,t,n,r);return o.resolveInjectorInitializers(),o}function $s$1(e,t=null,n=null,r,o=new Set){return new wt$1([n||te$2,Nl(e)],t||Zn$1(),null,o)}var De$2=class e{static THROW_IF_NOT_FOUND=It;static NULL=new Kt$1;static create(t,n){if(Array.isArray(t))return rs$1({name:``},n,t,``);{let r=t.name??``;return rs$1({name:r},t.parent,t.providers,r)}}static ɵprov=L({token:e,providedIn:`any`,factory:()=>z$2(Qn$1)});static __NG_ELEMENT_ID__=-1};var nt$2=new _(``);var ae$2=class{static __NG_ELEMENT_ID__=Yh;static __NG_ENV_ID__=t=>t};var ro$2=class extends ae$2{_lView;constructor(t){super(),this._lView=t}get destroyed(){return xt$1(this._lView)}onDestroy(t){let n=this._lView;return Io$2(n,t),()=>Vl(n,t)}};function Yh(){return new ro$2(D())}var su$1=!1;var au$1=new _(``);var Rt=(()=>{class e{taskId=0;pendingTasks=new Set;destroyed=!1;pendingTask=new Nn(!1);debugTaskTracker=g$1(au$1,{optional:!0});get hasPendingTasks(){return this.destroyed?!1:this.pendingTask.value}get hasPendingTasksObservable(){return this.destroyed?new M$2(n=>{n.next(!1),n.complete()}):this.pendingTask}add(){!this.hasPendingTasks&&!this.destroyed&&this.pendingTask.next(!0);let n=this.taskId++;return this.pendingTasks.add(n),this.debugTaskTracker?.add(n),n}has(n){return this.pendingTasks.has(n)}remove(n){this.pendingTasks.delete(n),this.debugTaskTracker?.remove(n),this.pendingTasks.size===0&&this.hasPendingTasks&&this.pendingTask.next(!1)}ngOnDestroy(){this.pendingTasks.clear(),this.hasPendingTasks&&this.pendingTask.next(!1),this.destroyed=!0,this.pendingTask.unsubscribe()}static ɵprov=L({token:e,providedIn:`root`,factory:()=>new e})}return e})();var os$1=class extends ee$1{__isAsync;destroyRef=void 0;pendingTasks=void 0;constructor(t=!1){super(),this.__isAsync=t,Rl()&&(this.destroyRef=g$1(ae$2,{optional:!0})??void 0,this.pendingTasks=g$1(Rt,{optional:!0})??void 0)}emit(t){let n=m$2(null);try{super.next(t)}finally{m$2(n)}}subscribe(t,n,r){let o=t,i=n||(()=>null),s=r;if(t&&typeof t==`object`){let c=t;o=c.next?.bind(c),i=c.error?.bind(c),s=c.complete?.bind(c)}this.__isAsync&&(i=this.wrapInTimeout(i),o&&(o=this.wrapInTimeout(o)),s&&(s=this.wrapInTimeout(s)));let a=super.subscribe({next:o,error:i,complete:s});return t instanceof W$1&&t.add(a),a}wrapInTimeout(t){return n=>{let r=this.pendingTasks?.add();setTimeout(()=>{try{t(n)}finally{r!==void 0&&this.pendingTasks?.remove(r)}})}}};var Ae$2=os$1;function oo$2(...e){}function Ws$1(e){let t,n;function r(){e=oo$2;try{n!==void 0&&typeof cancelAnimationFrame==`function`&&cancelAnimationFrame(n),t!==void 0&&clearTimeout(t)}catch{}}return t=setTimeout(()=>{e(),r()}),typeof requestAnimationFrame==`function`&&(n=requestAnimationFrame(()=>{e(),r()})),()=>r()}function cu$1(e){return queueMicrotask(()=>e()),()=>{e=oo$2}}var Gs$1=`isAngularZone`;var Hn=Gs$1+`_ID`;var Jh=0;var ce$1=class e{hasPendingMacrotasks=!1;hasPendingMicrotasks=!1;isStable=!0;onUnstable=new Ae$2(!1);onMicrotaskEmpty=new Ae$2(!1);onStable=new Ae$2(!1);onError=new Ae$2(!1);constructor(t){let{enableLongStackTrace:n=!1,shouldCoalesceEventChangeDetection:r=!1,shouldCoalesceRunChangeDetection:o=!1,scheduleInRootZone:i=su$1}=t;if(typeof Zone>`u`)throw new I(908,!1);Zone.assertZonePatched();let s=this;s._nesting=0,s._outer=s._inner=Zone.current,Zone.TaskTrackingZoneSpec&&(s._inner=s._inner.fork(new Zone.TaskTrackingZoneSpec)),n&&Zone.longStackTraceZoneSpec&&(s._inner=s._inner.fork(Zone.longStackTraceZoneSpec)),s.shouldCoalesceEventChangeDetection=!o&&r,s.shouldCoalesceRunChangeDetection=o,s.callbackScheduled=!1,s.scheduleInRootZone=i,eg(s)}static isInAngularZone(){return typeof Zone<`u`&&Zone.current.get(Gs$1)===!0}static assertInAngularZone(){if(!e.isInAngularZone())throw new I(909,!1)}static assertNotInAngularZone(){if(e.isInAngularZone())throw new I(909,!1)}run(t,n,r){return this._inner.run(t,n,r)}runTask(t,n,r,o){let i=this._inner,s=i.scheduleEventTask(`NgZoneEvent: `+o,t,Kh,oo$2,oo$2);try{return i.runTask(s,n,r)}finally{i.cancelTask(s)}}runGuarded(t,n,r){return this._inner.runGuarded(t,n,r)}runOutsideAngular(t){return this._outer.run(t)}};var Kh={};function qs(e){if(e._nesting==0&&!e.hasPendingMicrotasks&&!e.isStable)try{e._nesting++,e.onMicrotaskEmpty.emit(null)}finally{if(e._nesting--,!e.hasPendingMicrotasks)try{e.runOutsideAngular(()=>e.onStable.emit(null))}finally{e.isStable=!0}}}function Xh(e){if(e.isCheckStableRunning||e.callbackScheduled)return;e.callbackScheduled=!0;function t(){Ws$1(()=>{e.callbackScheduled=!1,is$1(e),e.isCheckStableRunning=!0,qs(e),e.isCheckStableRunning=!1})}e.scheduleInRootZone?Zone.root.run(()=>{t()}):e._outer.run(()=>{t()}),is$1(e)}function eg(e){let t=()=>{Xh(e)},n=Jh++;e._inner=e._inner.fork({name:`angular`,properties:{[Gs$1]:!0,[Hn]:n,[Hn+n]:!0},onInvokeTask:(r,o,i,s,a,c)=>{if(tg(c))return r.invokeTask(i,s,a,c);try{return ml(e),r.invokeTask(i,s,a,c)}finally{(e.shouldCoalesceEventChangeDetection&&s.type===`eventTask`||e.shouldCoalesceRunChangeDetection)&&t(),yl(e)}},onInvoke:(r,o,i,s,a,c,l)=>{try{return ml(e),r.invoke(i,s,a,c,l)}finally{e.shouldCoalesceRunChangeDetection&&!e.callbackScheduled&&!ng(c)&&t(),yl(e)}},onHasTask:(r,o,i,s)=>{r.hasTask(i,s),o===i&&(s.change==`microTask`?(e._hasPendingMicrotasks=s.microTask,is$1(e),qs(e)):s.change==`macroTask`&&(e.hasPendingMacrotasks=s.macroTask))},onHandleError:(r,o,i,s)=>(r.handleError(i,s),e.runOutsideAngular(()=>e.onError.emit(s)),!1)})}function is$1(e){e._hasPendingMicrotasks||(e.shouldCoalesceEventChangeDetection||e.shouldCoalesceRunChangeDetection)&&e.callbackScheduled===!0?e.hasPendingMicrotasks=!0:e.hasPendingMicrotasks=!1}function ml(e){e._nesting++,e.isStable&&(e.isStable=!1,e.onUnstable.emit(null))}function yl(e){e._nesting--,qs(e)}var Bn=class{hasPendingMicrotasks=!1;hasPendingMacrotasks=!1;isStable=!0;onUnstable=new Ae$2;onMicrotaskEmpty=new Ae$2;onStable=new Ae$2;onError=new Ae$2;run(t,n,r){return t.apply(n,r)}runGuarded(t,n,r){return t.apply(n,r)}runOutsideAngular(t){return t()}runTask(t,n,r,o){return t.apply(n,r)}};function tg(e){return lu$1(e,`__ignore_ng_zone__`)}function ng(e){return lu$1(e,`__scheduler_tick__`)}function lu$1(e,t){return!Array.isArray(e)||e.length!==1?!1:e[0]?.data?.[t]===!0}var Pe$2=class{_console=console;handleError(t){this._console.error(`ERROR`,t)}};var Ot$2=new _(``,{factory:()=>{let e=g$1(ce$1),t=g$1(K$2),n;return r=>{e.runOutsideAngular(()=>{t.destroyed&&!n?setTimeout(()=>{throw r}):(n??=t.get(Pe$2),n.handleError(r))})}}});var uu$1={provide:zn,useValue:()=>{g$1(Pe$2,{optional:!0})},multi:!0};function Mo$2(e,t){let[n,r,o]=Ui$1(e,t?.equal),i=n;i[H];return i.set=r,i.update=o,i.asReadonly=No$2.bind(i),i}function No$2(){let e=this[H];if(e.readonlyFn===void 0){let t=()=>this();t[H]=e,e.readonlyFn=t}return e.readonlyFn}var du$1=new _(``,{factory:()=>rg});var rg=`ng`;var fu$1=new _(``);var og=new _(``,{providedIn:`platform`,factory:()=>`unknown`});var pu$1=new _(``,{factory:()=>g$1(nt$2).body?.querySelector(`[ngCspNonce]`)?.getAttribute(`ngCspNonce`)||null});var er$2=(()=>{class e{view;node;constructor(n,r){this.view=n,this.node=r}static __NG_ELEMENT_ID__=ig}return e})();function ig(){return new er$2(D(),Z())}var Le$2=class{};var tr$2=new _(``,{factory:()=>!0});var zs$1=new _(``);var xo$2=(()=>{class e{static ɵprov=L({token:e,providedIn:`root`,factory:()=>new ss$1})}return e})();var ss$1=class{dirtyEffectCount=0;queues=new Map;add(t){this.enqueue(t),this.schedule(t)}schedule(t){t.dirty&&this.dirtyEffectCount++}remove(t){let n=t.zone,r=this.queues.get(n);r.has(t)&&(r.delete(t),t.dirty&&this.dirtyEffectCount--)}enqueue(t){let n=t.zone;this.queues.has(n)||this.queues.set(n,new Set);let r=this.queues.get(n);r.has(t)||r.add(t)}flush(){for(;this.dirtyEffectCount>0;){let t=!1;for(let[n,r]of this.queues)n===null?t||=this.flushQueue(r):t||=n.run(()=>this.flushQueue(r));t||(this.dirtyEffectCount=0)}}flushQueue(t){let n=!1;for(let r of t)r.dirty&&(this.dirtyEffectCount--,n=!0,r.run());return n}};var io$2=class{[H];constructor(t){this[H]=t}destroy(){this[H].destroy()}};function hu$1(e,t){let n=t?.injector??g$1(De$2),r=t?.manualCleanup!==!0?n.get(ae$2):null,o,i=n.get(er$2,null,{optional:!0}),s=n.get(Le$2);return i!==null?(o=cg(i.view,s,e),r instanceof ro$2&&r._lView===i.view&&(r=null)):o=lg(e,n.get(xo$2),s),o.injector=n,r!==null&&(o.onDestroyFns=[r.onDestroy(()=>o.destroy())]),new io$2(o)}var gu$1=$(P$1({},$i$2),{cleanupFns:void 0,zone:null,onDestroyFns:null,run(){let e=Vn(!1);try{Wi$1(this)}finally{Vn(e)}},cleanup(){if(!this.cleanupFns?.length)return;let e=m$2(null);try{for(;this.cleanupFns.length;)this.cleanupFns.pop()()}finally{this.cleanupFns=[],m$2(e)}}});var sg=$(P$1({},gu$1),{consumerMarkedDirty(){this.scheduler.schedule(this),this.notifier.notify(12)},destroy(){if(vt$1(this),this.onDestroyFns!==null)for(let e of this.onDestroyFns)e();this.cleanup(),this.scheduler.remove(this)}});var ag=$(P$1({},gu$1),{consumerMarkedDirty(){this.view[E$2]|=8192,St$1(this.view),this.notifier.notify(13)},destroy(){if(vt$1(this),this.onDestroyFns!==null)for(let e of this.onDestroyFns)e();this.cleanup(),this.view[Oe$1]?.delete(this)}});function cg(e,t,n){let r=Object.create(ag);return r.view=e,r.zone=typeof Zone<`u`?Zone.current:null,r.notifier=t,r.fn=mu$1(r,n),e[Oe$1]??=new Set,e[Oe$1].add(r),r.consumerMarkedDirty(r),r}function lg(e,t,n){let r=Object.create(sg);return r.fn=mu$1(r,e),r.scheduler=t,r.notifier=n,r.zone=typeof Zone<`u`?Zone.current:null,r.scheduler.add(r),r.notifier.notify(12),r}function mu$1(e,t){return()=>{t(n=>(e.cleanupFns??=[]).push(n))}}var nr$2=(()=>{class e{internalPendingTasks=g$1(Rt);scheduler=g$1(Le$2);errorHandler=g$1(Ot$2);add(){let n=this.internalPendingTasks.add();return()=>{this.internalPendingTasks.has(n)&&(this.scheduler.notify(11),this.internalPendingTasks.remove(n))}}run(n){let r=this.add();try{n().catch(this.errorHandler).finally(r)}catch(o){this.errorHandler(o),r()}}static ɵprov=L({token:e,providedIn:`root`,factory:()=>new e})}return e})();function mr$2(e){return{toString:e}.toString()}var N$3=(function(e){return e[e.TemplateCreateStart=0]=`TemplateCreateStart`,e[e.TemplateCreateEnd=1]=`TemplateCreateEnd`,e[e.TemplateUpdateStart=2]=`TemplateUpdateStart`,e[e.TemplateUpdateEnd=3]=`TemplateUpdateEnd`,e[e.LifecycleHookStart=4]=`LifecycleHookStart`,e[e.LifecycleHookEnd=5]=`LifecycleHookEnd`,e[e.OutputStart=6]=`OutputStart`,e[e.OutputEnd=7]=`OutputEnd`,e[e.BootstrapApplicationStart=8]=`BootstrapApplicationStart`,e[e.BootstrapApplicationEnd=9]=`BootstrapApplicationEnd`,e[e.BootstrapComponentStart=10]=`BootstrapComponentStart`,e[e.BootstrapComponentEnd=11]=`BootstrapComponentEnd`,e[e.ChangeDetectionStart=12]=`ChangeDetectionStart`,e[e.ChangeDetectionEnd=13]=`ChangeDetectionEnd`,e[e.ChangeDetectionSyncStart=14]=`ChangeDetectionSyncStart`,e[e.ChangeDetectionSyncEnd=15]=`ChangeDetectionSyncEnd`,e[e.AfterRenderHooksStart=16]=`AfterRenderHooksStart`,e[e.AfterRenderHooksEnd=17]=`AfterRenderHooksEnd`,e[e.ComponentStart=18]=`ComponentStart`,e[e.ComponentEnd=19]=`ComponentEnd`,e[e.DeferBlockStateStart=20]=`DeferBlockStateStart`,e[e.DeferBlockStateEnd=21]=`DeferBlockStateEnd`,e[e.DynamicComponentStart=22]=`DynamicComponentStart`,e[e.DynamicComponentEnd=23]=`DynamicComponentEnd`,e[e.HostBindingsUpdateStart=24]=`HostBindingsUpdateStart`,e[e.HostBindingsUpdateEnd=25]=`HostBindingsUpdateEnd`,e})(N$3||{});var Fo$2=class{previousValue;currentValue;firstChange;constructor(t,n,r){this.previousValue=t,this.currentValue=n,this.firstChange=r}isFirstChange(){return this.firstChange}};function Yu(e,t,n,r){t!==null?t.applyValueToInputSignal(t,r):e[n]=r}var Ju=null;var wg=(()=>{Ju=yu$1;let e=()=>yu$1;return e.ngInherit=!0,e})();function bg(){return Ju}function yu$1(e){return e.type.prototype.ngOnChanges&&(e.setInput=_g),Cg}function Cg(){let e=Ku(this),t=e?.current;if(t){let n=e.previous;if(n===Ke)e.previous=t;else for(let r in t)n[r]=t[r];e.current=null,this.ngOnChanges(t)}}function _g(e,t,n,r,o){let i=this.declaredInputs[r],s=Ku(e)||Mg(e,{previous:Ke,current:null}),a=s.current||(s.current={}),c=s.previous,l=c[i];a[i]=new Fo$2(l&&l.currentValue,n,c===Ke),Yu(e,t,o,n)}var ia$1=`__ngSimpleChanges__`;function Ku(e){return Object.hasOwn(e,ia$1)&&e[ia$1]||null}function Mg(e,t){return e[ia$1]=t}var vu$1=[];var R$1=function(e,t=null,n){for(let r=0;r<vu$1.length;r++){let o=vu$1[r];o(e,t,n)}};function Ng(e,t,n){let{ngOnChanges:r,ngOnInit:o,ngDoCheck:i}=t.type.prototype;if(r){let s=bg()(t);(n.preOrderHooks??=[]).push(e,s),(n.preOrderCheckHooks??=[]).push(e,s)}o&&(n.preOrderHooks??=[]).push(0-e,o),i&&((n.preOrderHooks??=[]).push(e,i),(n.preOrderCheckHooks??=[]).push(e,i))}function xg(e,t){for(let n=t.directiveStart,r=t.directiveEnd;n<r;n++){let{ngAfterContentInit:s,ngAfterContentChecked:a,ngAfterViewInit:c,ngAfterViewChecked:l,ngOnDestroy:u}=e.data[n].type.prototype;s&&(e.contentHooks??=[]).push(-n,s),a&&((e.contentHooks??=[]).push(n,a),(e.contentCheckHooks??=[]).push(n,a)),c&&(e.viewHooks??=[]).push(-n,c),l&&((e.viewHooks??=[]).push(n,l),(e.viewCheckHooks??=[]).push(n,l)),u!=null&&(e.destroyHooks??=[]).push(n,u)}}function Ro$2(e,t,n){Xu(e,t,3,n)}function Oo$2(e,t,n,r){(e[E$2]&3)===n&&Xu(e,t,n,r)}function Qs$1(e,t){let n=e[E$2];(n&3)===t&&(n&=16383,n+=1,e[E$2]=n)}function Xu(e,t,n,r){let o=r!==void 0?e[Ct$1]&65535:0,i=r??-1,s=t.length-1,a=0;for(let c=o;c<s;c++)if(typeof t[c+1]==`number`){if(a=t[c],r!=null&&a>=r)break}else t[c]<0&&(e[Ct$1]+=65536),(a<i||i==-1)&&(Sg(e,n,t,c),e[Ct$1]=(e[Ct$1]&4294901760)+c+2),c++}function Eu$1(e,t){R$1(N$3.LifecycleHookStart,e,t);let n=m$2(null);try{t.call(e)}finally{m$2(n),R$1(N$3.LifecycleHookEnd,e,t)}}function Sg(e,t,n,r){let o=n[r]<0,i=n[r+1],a=e[o?-n[r]:n[r]];o?e[E$2]>>14<e[Ct$1]>>16&&(e[E$2]&3)===t&&(e[E$2]+=16384,Eu$1(a,i)):Eu$1(a,i)}var fn$1=-1;var Pt$1=class{factory;name;injectImpl;resolving=!1;canSeeViewProviders;multi;componentProviders;index;providerFactory;constructor(t,n,r,o){this.factory=t,this.name=o,this.canSeeViewProviders=n,this.injectImpl=r}};function Ag(e){return(e.flags&8)!==0}function Rg(e){return(e.flags&16)!==0}function Og(e,t,n){let r=0;for(;r<n.length;){let o=n[r];if(typeof o==`number`){if(o!==0)break;r++;let i=n[r++],s=n[r++],a=n[r++];e.setAttribute(t,s,a,i)}else{let i=o,s=n[++r];kg(i)?e.setProperty(t,i,s):e.setAttribute(t,i,s),r++}}return r}function ed(e){return e===3||e===4||e===6}function kg(e){return e.charCodeAt(0)===64}function pn$1(e,t){if(!(t===null||t.length===0))if(e===null||e.length===0)e=t.slice();else{let n=-1;for(let r=0;r<t.length;r++){let o=t[r];typeof o==`number`?n=o:n===0||(n===-1||n===2?Iu$1(e,n,o,null,t[++r]):Iu$1(e,n,o,null,null))}}return e}function Iu$1(e,t,n,r,o){let i=0,s=e.length;if(t===-1)s=-1;else for(;i<e.length;){let a=e[i++];if(typeof a==`number`){if(a===t){s=-1;break}else if(a>t){s=i-1;break}}}for(;i<e.length;){let a=e[i];if(typeof a==`number`)break;if(a===n){o!==null&&(e[i+1]=o);return}i++,o!==null&&i++}s!==-1&&(e.splice(s,0,t),i=s+1),e.splice(i++,0,n),o!==null&&e.splice(i++,0,o)}function td(e){return e!==fn$1}function jo$2(e){return e&32767}function Pg(e){return e>>16}function Vo$2(e,t){let n=Pg(e),r=t;for(;n>0;)r=r[Xe],n--;return r}var sa$1=!0;function Ho$2(e){let t=sa$1;return sa$1=e,t}var nd=255;var rd=5;var Fg=0;var xe$2={};function jg(e,t,n){let r;typeof n==`string`?r=n.charCodeAt(0)||0:Object.hasOwn(n,bt)&&(r=n[bt]),r??=n[bt]=Fg++;let o=r&nd,i=1<<o;t.data[e+(o>>rd)]|=i}function Bo$2(e,t){let n=od(e,t);if(n!==-1)return n;let r=t[y$2];r.firstCreatePass&&(e.injectorIndex=t.length,Zs$1(r.data,e),Zs$1(t,null),Zs$1(r.blueprint,null));let o=Pa$1(e,t),i=e.injectorIndex;if(td(o)){let s=jo$2(o),a=Vo$2(o,t),c=a[y$2].data;for(let l=0;l<8;l++)t[i+l]=a[s+l]|c[s+l]}return t[i+8]=o,i}function Zs$1(e,t){e.push(0,0,0,0,0,0,0,0,t)}function od(e,t){return e.injectorIndex===-1||e.parent&&e.parent.injectorIndex===e.injectorIndex||t[e.injectorIndex+8]===null?-1:e.injectorIndex}function Pa$1(e,t){if(e.parent&&e.parent.injectorIndex!==-1)return e.parent.injectorIndex;let n=0,r=null,o=t;for(;o!==null;){if(r=ld(o),r===null)return fn$1;if(n++,o=o[Xe],r.injectorIndex!==-1)return r.injectorIndex|n<<16}return fn$1}function aa$1(e,t,n){jg(e,t,n)}function Vg(e,t){if(t===`class`)return e.classes;if(t===`style`)return e.styles;let n=e.attrs;if(n){let r=n.length,o=0;for(;o<r;){let i=n[o];if(ed(i))break;if(i===0)o=o+2;else if(typeof i==`number`)for(o++;o<r&&typeof n[o]==`string`;)o++;else{if(i===t)return n[o+1];o=o+2}}}return null}function id(e,t,n){if(n&8||e!==void 0)return e;uo$2(t,`NodeInjector`)}function sd(e,t,n,r){if(n&8&&r===void 0&&(r=null),(n&3)===0){let o=e[Te$1],i=J(void 0);try{return o?o.get(t,r,n&8):gs$1(t,r,n&8)}finally{J(i)}}return id(r,t,n)}function ad(e,t,n,r=0,o){if(e!==null){if(t[E$2]&2048&&!(r&2)){let s=Wg(e,t,n,r,xe$2);if(s!==xe$2)return s}let i=cd(e,t,n,r,xe$2);if(i!==xe$2)return i}return sd(t,n,r,o)}function cd(e,t,n,r,o){let i=Bg(n);if(typeof i==`function`){if(!Hs$1(t,e,r))return r&1?id(o,n,r):sd(t,n,r,o);try{let s;if(s=i(r),s==null&&!(r&8))uo$2(n);else return s}finally{Bs$1()}}else if(typeof i==`number`){let s=null,a=od(e,t),c=fn$1,l=r&1?t[ie$1][ne$2]:null;for((a===-1||r&4)&&(c=a===-1?Pa$1(e,t):t[a+8],c===fn$1||!Tu$1(r,!1)?a=-1:(s=t[y$2],a=jo$2(c),t=Vo$2(c,t)));a!==-1;){let u=t[y$2];if(Du$1(i,a,u.data)){let d=Hg(a,t,n,s,r,l);if(d!==xe$2)return d}c=t[a+8],c!==fn$1&&Tu$1(r,t[y$2].data[a+8]===l)&&Du$1(i,a,t)?(s=u,a=jo$2(c),t=Vo$2(c,t)):a=-1}}return o}function Hg(e,t,n,r,o,i){let s=t[y$2],a=s.data[e+8],u=ko$2(a,s,n,r==null?je$2(a)&&sa$1:r!=s&&(a.type&3)!==0,o&1&&i===a);return u!==null?ar$2(t,s,u,a,o):xe$2}function ko$2(e,t,n,r,o){let i=e.providerIndexes,s=t.data,a=i&1048575,c=e.directiveStart,l=e.directiveEnd,u=i>>20,d=r?a:a+u,p=o?a+u:l;for(let f=d;f<p;f++){let h=s[f];if(f<c&&n===h||f>=c&&h.type===n)return f}if(o){let f=s[c];if(f&&_e(f)&&f.type===n)return c}return null}function ar$2(e,t,n,r,o){let i=e[n],s=t.data;if(i instanceof Pt$1){let a=i;if(a.resolving)throw hs$1(``);let c=Ho$2(a.canSeeViewProviders);a.resolving=!0;s[n].type||s[n];let d=a.injectImpl?J(a.injectImpl):null;Hs$1(e,r,0);try{i=e[n]=a.factory(void 0,o,s,e,r),t.firstCreatePass&&n>=r.directiveStart&&Ng(n,s[n],t)}finally{d!==null&&J(d),Ho$2(c),a.resolving=!1,Bs$1()}}return i}function Bg(e){if(typeof e==`string`)return e.charCodeAt(0)||0;let t=Object.hasOwn(e,bt)?e[bt]:void 0;return typeof t==`number`?t>=0?t&nd:Ug:t}function Du$1(e,t,n){let r=1<<e;return!!(n[t+(e>>rd)]&r)}function Tu$1(e,t){return!(e&2)&&!(e&1&&t)}var rt$2=class{_tNode;_lView;constructor(t,n){this._tNode=t,this._lView=n}get(t,n,r){return ad(this._tNode,this._lView,t,Dt$1(r),n)}};function Ug(){return new rt$2(Z(),D())}function $g(e){return mr$2(()=>{let t=e.prototype.constructor,n=t[Fn]||ca$1(t),r=Object.prototype,o=Object.getPrototypeOf(e.prototype).constructor;for(;o&&o!==r;){let i=o[Fn]||ca$1(o);if(i&&i!==n)return i;o=Object.getPrototypeOf(o)}return i=>new i})}function ca$1(e){return cs$1(e)?()=>{let t=ca$1(q$1(e));return t&&t()}:Ze(e)}function Wg(e,t,n,r,o){let i=e,s=t;for(;i!==null&&s!==null&&s[E$2]&2048&&!cn$1(s);){let a=cd(i,s,n,r|2,xe$2);if(a!==xe$2)return a;let c=i.parent;if(!c){let l=s[ws$1];if(l){let u=l.get(n,xe$2,r&-5);if(u!==xe$2)return u}c=ld(s),s=s[Xe]}i=c}return o}function ld(e){let t=e[y$2],n=t.type;return n===2?t.declTNode:n===1?e[ne$2]:null}function ud(e){return Vg(Z(),e)}function it$2(e){return{token:e.token,providedIn:e.autoProvided===!1?null:`root`,factory:e.factory,value:void 0}}function Gg(){return En(Z(),D())}function En(e,t){return new yr$2(de$2(e,t))}var yr$2=(()=>{class e{nativeElement;constructor(n){this.nativeElement=n}static __NG_ELEMENT_ID__=Gg}return e})();function dd(e){return e instanceof yr$2?e.nativeElement:e}function qg(){return this._results[Symbol.iterator]()}var Uo$2=class{_emitDistinctChangesOnly;dirty=!0;_onDirty=void 0;_results=[];_changesDetected=!1;_changes=void 0;length=0;first=void 0;last=void 0;get changes(){return this._changes??=new ee$1}constructor(t=!1){this._emitDistinctChangesOnly=t}get(t){return this._results[t]}map(t){return this._results.map(t)}filter(t){return this._results.filter(t)}find(t){return this._results.find(t)}reduce(t,n){return this._results.reduce(t,n)}forEach(t){this._results.forEach(t)}some(t){return this._results.some(t)}toArray(){return this._results.slice()}toString(){return this._results.toString()}reset(t,n){this.dirty=!1;let r=Cl(t);(this._changesDetected=!bl(this._results,r,n))&&(this._results=r,this.length=r.length,this.last=r[this.length-1],this.first=r[0])}notifyOnChanges(){this._changes!==void 0&&(this._changesDetected||!this._emitDistinctChangesOnly)&&this._changes.next(this)}onDirty(t){this._onDirty=t}setDirty(){this.dirty=!0,this._onDirty?.()}destroy(){this._changes!==void 0&&(this._changes.complete(),this._changes.unsubscribe())}[Symbol.iterator]=qg};function fd(e){return(e.flags&128)===128}var La$1=(function(e){return e[e.OnPush=0]=`OnPush`,e[e.Eager=1]=`Eager`,e[e.Default=1]=`Default`,e})(La$1||{});var pd=new Map;var zg=0;function Qg(){return zg++}function Zg(e){pd.set(e[be$2],e)}function la$1(e){pd.delete(e[be$2])}var wu=`__ngContext__`;function hn$1(e,t){Fe$1(t)?(e[wu]=t[be$2],Zg(t)):e[wu]=t}function hd(e){return md(e[an$1])}function gd(e){return md(e[le$2])}function md(e){for(;e!==null&&!ue$2(e);)e=e[le$2];return e}var ua$1;function Yg(e){ua$1=e}function yd(){if(ua$1!==void 0)return ua$1;if(typeof document<`u`)return document;throw new I(210,!1)}var vd=`r`;var Ed=`di`;var Id=!1;var Dd=new _(``,{factory:()=>Id});var bu$1=new WeakMap;function Jg(e,t){if(e==null||typeof e!=`object`)return;let n=bu$1.get(e);n||(n=new WeakSet,bu$1.set(e,n)),n.add(t)}function Fa$1(e){return(e.flags&32)===32}var em=()=>null;function Td(e,t,n=!1){return em(e,t,n)}function wd(e,t){let n=e.contentQueries;if(n!==null){let r=m$2(null);try{for(let o=0;o<n.length;o+=2){let i=n[o],s=n[o+1];if(s!==-1){let a=e.data[s];Kn$1(i),a.contentQueries(2,t[s],s)}}}finally{m$2(r)}}}function da$1(e,t,n){Kn$1(0);let r=m$2(null);try{t(e,n)}finally{m$2(r)}}function bd(e,t,n){if(Cs$1(t)){let r=m$2(null);try{let o=t.directiveStart,i=t.directiveEnd;for(let s=o;s<i;s++){let a=e.data[s];if(a.contentQueries){let c=n[s];a.contentQueries(1,c,s)}}}finally{m$2(r)}}}var Lt$1=(function(e){return e[e.Emulated=0]=`Emulated`,e[e.None=2]=`None`,e[e.ShadowDom=3]=`ShadowDom`,e[e.ExperimentalIsolatedShadowDom=4]=`ExperimentalIsolatedShadowDom`,e})(Lt$1||{});var tm={"http://www.w3.org/2000/svg":jn,"http://www.w3.org/1998/Math/MathML":mo$2};var So$2;function nm(){if(So$2===void 0&&(So$2=null,Je$1.trustedTypes))try{So$2=Je$1.trustedTypes.createPolicy(`angular#unsafe-bypass`,{createHTML:e=>e,createScript:e=>e,createScriptURL:e=>e})}catch{}return So$2}function Cu(e){return nm()?.createScriptURL(e)||e}var $o$2=class{changingThisBreaksApplicationSecurity;constructor(t){this.changingThisBreaksApplicationSecurity=t}toString(){return`SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity} (see ${so$2})`}};function cr$2(e){return e instanceof $o$2?e.changingThisBreaksApplicationSecurity:e}function ja$1(e,t){let n=Cd(e);if(n!=null&&n!==t){if(n===`ResourceURL`&&t===`URL`)return!0;throw new Error(`Required a safe ${t}, got a ${n} (see ${so$2})`)}return n===t}function Cd(e){return e instanceof $o$2&&e.getTypeName()||null}var rm=/^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;function _d(e){return e=String(e),e.match(rm)?e:`unsafe:`+e}function om(e,t){return e.createText(t)}function im(e,t,n){e.setValue(t,n)}function Md(e,t,n){return e.createElement(t,n)}function kt$1(e,t,n,r,o){e.insertBefore(t,n,r,o)}function Nd(e,t,n){e.appendChild(t,n)}function _u$1(e,t,n,r,o){r!==null?kt$1(e,t,n,r,o):Nd(e,t,n)}function xd(e,t,n,r){e.removeChild(null,t,n,r)}function sm(e,t,n){e.setAttribute(t,`style`,n)}function am(e,t,n){n===``?e.removeAttribute(t,`class`):e.setAttribute(t,`class`,n)}function Sd(e,t,n){let{mergedAttrs:r,classes:o,styles:i}=n;r!==null&&Og(e,t,r),o!==null&&am(e,t,o),i!==null&&sm(e,t,i)}function cm(e,t=!0){if(e[0]!=`:`)return[null,e];let n=e.indexOf(`:`,1);if(n===-1){if(t)throw new Error(`Unsupported format "${e}" expecting ":namespace:name"`);return[null,e]}return[e.slice(1,n),e.slice(n+1)]}function Ad(e){let t=Od();return t?t.sanitize(G$2.URL,e)||``:ja$1(e,`URL`)?cr$2(e):_d(en$1(e))}function Rd(e){let t=Od();if(t)return Cu(t.sanitize(G$2.RESOURCE_URL,e)||``);if(ja$1(e,`ResourceURL`))return Cu(cr$2(e));throw new I(904,!1)}function lm(e,t){switch(dm(e,t)){case G$2.RESOURCE_URL:return Rd;case G$2.URL:return Ad;default:return null}}function um(e,t,n){return lm(t,n)?.(e)??e}function Od(){let e=D();return e&&e[ye$2].sanitizer}function dm(e,t){let[n,r]=fm(e);return Pl(r,t,n)}function fm(e){e=e.toLowerCase();let t=cm(e,!1);if(t[0])return t;let r=Ne$1()===-1?null:Xn$1(),o=r?.namespace;if(e===`#host`&&r?.type===2){let i=de$2(r,D());if(i.tagName&&(e=i.tagName.toLowerCase()),o==null){let s=i.namespaceURI;o=s&&tm[s]}}return[o,e]}function pm(e){return e instanceof Function?e():e}function hm(e,t,n){let r=e.length;for(;;){let o=e.indexOf(t,n);if(o===-1)return o;if(o===0||e.charCodeAt(o-1)<=32){let i=t.length;if(o+i===r||e.charCodeAt(o+i)<=32)return o}n=o+1}}var kd=`ng-template`;function gm(e,t,n,r){let o=0;if(r){for(;o<t.length&&typeof t[o]==`string`;o+=2)if(t[o]===`class`&&hm(t[o+1].toLowerCase(),n,0)!==-1)return!0}else if(Va$1(e))return!1;if(o=t.indexOf(1,o),o>-1){let i;for(;++o<t.length&&typeof(i=t[o])==`string`;)if(i.toLowerCase()===n)return!0}return!1}function Va$1(e){return e.type===4&&e.value!==kd}function mm(e,t,n){return t===(e.type===4&&!n?kd:e.value)}function ym(e,t,n){let r=4,o=e.attrs,i=o!==null?Im(o):0,s=!1;for(let a=0;a<t.length;a++){let c=t[a];if(typeof c==`number`){if(!s&&!ve$1(r)&&!ve$1(c))return!1;if(s&&ve$1(c))continue;s=!1,r=c|r&1;continue}if(!s)if(r&4){if(r=2|r&1,c!==``&&!mm(e,c,n)||c===``&&t.length===1){if(ve$1(r))return!1;s=!0}}else if(r&8){if(o===null||!gm(e,o,c,n)){if(ve$1(r))return!1;s=!0}}else{let l=t[++a],u=vm(c,o,Va$1(e),n);if(u===-1){if(ve$1(r))return!1;s=!0;continue}if(l!==``){let d;if(u>i?d=``:d=o[u+1].toLowerCase(),r&2&&l!==d){if(ve$1(r))return!1;s=!0}}}}return ve$1(r)||s}function ve$1(e){return(e&1)===0}function vm(e,t,n,r){if(t===null)return-1;let o=0;if(r||!n){let i=!1;for(;o<t.length;){let s=t[o];if(s===e)return o;if(s===3||s===6)i=!0;else if(s===1||s===2){let a=t[++o];for(;typeof a==`string`;)a=t[++o];continue}else{if(s===4)break;if(s===0){o+=4;continue}}o+=i?1:2}return-1}else return Dm(t,e)}function Em(e,t,n=!1){for(let r=0;r<t.length;r++)if(ym(e,t[r],n))return!0;return!1}function Im(e){for(let t=0;t<e.length;t++){let n=e[t];if(ed(n))return t}return e.length}function Dm(e,t){let n=e.indexOf(4);if(n>-1)for(n++;n<e.length;){let r=e[n];if(typeof r==`number`)return-1;if(r===t)return n;n++}return-1}function Mu$1(e,t){return e?`:not(`+t.trim()+`)`:t}function Tm(e){let t=e[0],n=1,r=2,o=``,i=!1;for(;n<e.length;){let s=e[n];if(typeof s==`string`)if(r&2){let a=e[++n];o+=`[`+s+(a.length>0?`="`+a+`"`:``)+`]`}else r&8?o+=`.`+s:r&4&&(o+=` `+s);else o!==``&&!ve$1(s)&&(t+=Mu$1(i,o),o=``),r=s,i=i||!ve$1(r);n++}return o!==``&&(t+=Mu$1(i,o)),t}function wm(e){return e.map(Tm).join(`,`)}function bm(e){let t=[],n=[],r=1,o=2;for(;r<e.length;){let i=e[r];if(typeof i==`string`)o===2?i!==``&&t.push(i,e[++r]):o===8&&n.push(i);else{if(!ve$1(o))break;o=i}r++}return n.length&&t.push(1,...n),t}var pe$1={};var Wo$2=(function(e){return e[e.Important=1]=`Important`,e[e.DashCase=2]=`DashCase`,e})(Wo$2||{});var Cm;function Ha$1(e,t){return Cm(e,t)}var gn$1=new Set;typeof document<`u`&&document?.documentElement?.getAnimations;var fa$1=new WeakMap;function Pd(e){return e?e[Xe]??e:null}var or$2=new WeakSet;function _m(e,t,n){let r=fa$1.get(e);if(!r||r.length===0)return;let o=t.parentNode,i=t.previousSibling,s=Pd(n);for(let a=r.length-1;a>=0;a--){let{el:c,declarationView:l}=r[a],u=c.parentNode;c===t?(r.splice(a,1),or$2.add(c),c.dispatchEvent(new CustomEvent(`animationend`,{detail:{cancel:!0}}))):i&&c===i?(r.splice(a,1),c.dispatchEvent(new CustomEvent(`animationend`,{detail:{cancel:!0}})),c.parentNode?.removeChild(c)):u&&o&&u!==o&&(s===null||l===null||s===l)&&(r.splice(a,1),c.dispatchEvent(new CustomEvent(`animationend`,{detail:{cancel:!0}})),c.parentNode?.removeChild(c))}}function Mm(e,t,n){let r=Pd(n),o=fa$1.get(e);o?o.some(i=>i.el===t)||o.push({el:t,declarationView:r}):fa$1.set(e,[{el:t,declarationView:r}])}var ri$1=(function(e){return e[e.CHANGE_DETECTION=0]=`CHANGE_DETECTION`,e[e.AFTER_NEXT_RENDER=1]=`AFTER_NEXT_RENDER`,e})(ri$1||{});var jt$2=new _(``);var Nu$1=new Set;function st$2(e){Nu$1.has(e)||(Nu$1.add(e),performance?.mark?.(`mark_feature_usage`,{detail:{feature:e}}))}var Ba$1=(()=>{class e{impl=null;execute(){this.impl?.execute()}static ɵprov=L({token:e,providedIn:`root`,factory:()=>new e})}return e})();var Ld=[0,1,2,3];var Fd=(()=>{class e{ngZone=g$1(ce$1);scheduler=g$1(Le$2);errorHandler=g$1(Pe$2,{optional:!0});sequences=new Set;deferredRegistrations=new Set;executing=!1;constructor(){g$1(jt$2,{optional:!0})}execute(){let n=this.sequences.size>0;n&&R$1(N$3.AfterRenderHooksStart),this.executing=!0;for(let r of Ld)for(let o of this.sequences)if(!(o.erroredOrDestroyed||!o.hooks[r]))try{o.pipelinedValue=this.ngZone.runOutsideAngular(()=>this.maybeTrace(()=>{let i=o.hooks[r];return i(o.pipelinedValue)},o.snapshot))}catch(i){o.erroredOrDestroyed=!0,this.errorHandler?.handleError(i)}this.executing=!1;for(let r of this.sequences)r.afterRun(),r.once&&(this.sequences.delete(r),r.destroy());for(let r of this.deferredRegistrations)this.sequences.add(r);this.deferredRegistrations.size>0&&this.scheduler.notify(7),this.deferredRegistrations.clear(),n&&R$1(N$3.AfterRenderHooksEnd)}register(n){let{view:r}=n;r!==void 0?((r[_t]??=[]).push(n),St$1(r),r[E$2]|=8192):this.executing?this.deferredRegistrations.add(n):this.addSequence(n)}addSequence(n){this.sequences.add(n),this.scheduler.notify(7)}unregister(n){this.executing&&this.sequences.has(n)?(n.erroredOrDestroyed=!0,n.pipelinedValue=void 0,n.once=!0):(this.sequences.delete(n),this.deferredRegistrations.delete(n))}maybeTrace(n,r){return r?r.run(ri$1.AFTER_NEXT_RENDER,n):n()}static ɵprov=L({token:e,providedIn:`root`,factory:()=>new e})}return e})();var Go$2=class{impl;hooks;view;once;snapshot;erroredOrDestroyed=!1;pipelinedValue=void 0;unregisterOnDestroy;constructor(t,n,r,o,i,s=null){this.impl=t,this.hooks=n,this.view=r,this.once=o,this.snapshot=s,this.unregisterOnDestroy=i?.onDestroy(()=>this.destroy())}afterRun(){this.erroredOrDestroyed=!1,this.pipelinedValue=void 0,this.snapshot?.dispose(),this.snapshot=null}destroy(){this.impl.unregister(this),this.unregisterOnDestroy?.();let t=this.view?.[_t];t&&(this.view[_t]=t.filter(n=>n!==this))}};function Nm(e,t){let n=t?.injector??g$1(De$2);return st$2(`NgAfterNextRender`),Sm(e,n,t,!0)}function xm(e){return e instanceof Function?[void 0,void 0,e,void 0]:[e.earlyRead,e.write,e.mixedReadWrite,e.read]}function Sm(e,t,n,r){let o=t.get(Ba$1);o.impl??=t.get(Fd);let i=t.get(jt$2,null,{optional:!0}),s=n?.manualCleanup!==!0?t.get(ae$2):null,a=t.get(er$2,null,{optional:!0}),c=new Go$2(o.impl,xm(e),a?.view,r,s,i?.snapshot(null));return o.impl.register(c),c}var Ua$1=new _(``,{factory:()=>{let e=g$1(K$2),t=new Set;return e.onDestroy(()=>t.clear()),{queue:t,isScheduled:!1,scheduler:null,injector:e}}});function jd(e,t,n){let r=e.get(Ua$1);if(Array.isArray(t))for(let o of t)r.queue.add(o),n?.detachedLeaveAnimationFns?.push(o);else r.queue.add(t),n?.detachedLeaveAnimationFns?.push(t);r.scheduler&&r.scheduler(e)}function Am(e,t){let n=e.get(Ua$1);if(Array.isArray(t))for(let r of t)n.queue.delete(r);else n.queue.delete(t)}function Rm(e,t){let n=e.get(Ua$1);if(t.detachedLeaveAnimationFns){for(let r of t.detachedLeaveAnimationFns)n.queue.delete(r);t.detachedLeaveAnimationFns=void 0}}function Om(e,t){for(let[n,r]of t)jd(e,r.animateFns)}function xu(e,t,n,r){let o=e?.[Ce$1]?.enter;t!==null&&o&&o.has(n.index)&&Om(r,o)}function Su$1(e,t,n,r){try{n.get(Qn$1)}catch{return r(!1)}let o=e?.[Ce$1];o?.enter?.has(t.index)&&Am(n,o.enter.get(t.index).animateFns);let i=km(e,t,o);if(i.size===0){let s=!1;if(e){let a=[];oi$1(e,t,a),s=a.length>0}if(!s)return r(!1)}e&&gn$1.add(e[be$2]),jd(n,()=>Pm(e,t,o||void 0,i,r),o||void 0)}function km(e,t,n){let r=new Map,o=n?.leave;if(o&&o.has(t.index)&&r.set(t.index,o.get(t.index)),e&&o)for(let[i,s]of o){if(r.has(i))continue;let c=e[y$2].data[i].parent;for(;c;){if(c===t){r.set(i,s);break}c=c.parent}}return r}function Pm(e,t,n,r,o){let i=[];if(n&&n.leave)for(let[s]of r){if(!n.leave.has(s))continue;let a=n.leave.get(s);for(let c of a.animateFns){let{promise:l}=c();i.push(l)}n.detachedLeaveAnimationFns=void 0}if(e&&oi$1(e,t,i),i.length>0){let s=n||e?.[Ce$1];if(s){let a=s.running;a&&i.push(a),s.running=Promise.allSettled(i),Fm(e,s.running,o)}else Promise.allSettled(i).then(()=>{e&&gn$1.delete(e[be$2]),o(!0)})}else e&&gn$1.delete(e[be$2]),o(!1)}function oi$1(e,t,n){if(t.type&12){let o=e[t.index];if(ue$2(o))for(let i=k;i<o.length;i++){let s=o[i];s[y$2].type===2&&Lm(s,n)}}let r=t.child;for(;r;)oi$1(e,r,n),r=r.next}function Lm(e,t){let n=e[Ce$1];if(n&&n.leave)for(let o of n.leave.values())for(let i of o.animateFns){let{promise:s}=i();t.push(s)}let r=e[y$2].firstChild;for(;r;)oi$1(e,r,t),r=r.next}function Fm(e,t,n){t.then(()=>{e[Ce$1]?.running===t&&(e[Ce$1].running=void 0,gn$1.delete(e[be$2])),n(!0)})}function dn$1(e,t,n,r,o,i,s,a){if(o!=null){let c,l=!1;ue$2(o)?c=o:Fe$1(o)&&(l=!0,o=o[me$1]);let u=Q$1(o);e===0&&r!==null?(xu(a,r,i,n),s==null?Nd(t,r,u):kt$1(t,r,u,s||null,!0)):e===1&&r!==null?(xu(a,r,i,n),kt$1(t,r,u,s||null,!0),_m(i,u,a)):e===2?(a?.[Ce$1]?.leave?.has(i.index)&&Mm(i,u,a),or$2.delete(u),Su$1(a,i,n,d=>{if(or$2.has(u)){or$2.delete(u);return}xd(t,u,l,d)})):e===3&&(or$2.delete(u),Su$1(a,i,n,()=>{t.destroyNode(u)})),c!=null&&Ym(t,e,n,c,i,r,s)}}function jm(e,t){Vd(e,t),t[me$1]=null,t[ne$2]=null}function Vm(e,t,n,r,o,i){r[me$1]=o,r[ne$2]=t,si$1(e,r,n,1,o,i)}function Vd(e,t){t[ye$2].changeDetectionScheduler?.notify(9),si$1(e,t,t[O$2],2,null,null)}function Hm(e){let t=e[an$1];if(!t)return Ys$1(e[y$2],e);for(;t;){let n=null;if(Fe$1(t))n=t[an$1];else{let r=t[k];r&&(n=r)}if(!n){for(;t&&!t[le$2]&&t!==e;)Fe$1(t)&&Ys$1(t[y$2],t),t=t[B$2];t===null&&(t=e),Fe$1(t)&&Ys$1(t[y$2],t),n=t&&t[le$2]}t=n}}function $a$1(e,t){let n=e[Nt$2],r=n.indexOf(t);n.splice(r,1)}function ii$1(e,t){if(xt$1(t))return;let n=t[O$2];n.destroyNode&&si$1(e,t,n,3,null,null),Hm(t)}function Ys$1(e,t){if(xt$1(t))return;let n=m$2(null);try{t[E$2]&=-129,t[E$2]|=256,t[se$2]&&vt$1(t[se$2]),Um(e,t),Bm(e,t),t[y$2].type===1&&t[O$2].destroy();let r=t[et$2];if(r!==null&&ue$2(t[B$2])){r!==t[B$2]&&$a$1(r,t);let o=t[we$1];o!==null&&o.detachView(e)}la$1(t)}finally{m$2(n)}}function Bm(e,t){let n=e.cleanup,r=t[sn$1];if(n!==null)for(let s=0;s<n.length-1;s+=2)if(typeof n[s]==`string`){let a=n[s+3];a>=0?r[a]():r[-a].unsubscribe(),s+=2}else{let a=r[n[s+1]];n[s].call(a)}r!==null&&(t[sn$1]=null);let o=t[Re$2];if(o!==null){t[Re$2]=null;for(let s=0;s<o.length;s++){let a=o[s];a()}}let i=t[Oe$1];if(i!==null){t[Oe$1]=null;for(let s of i)s.destroy()}}function Um(e,t){let n;if(e!=null&&(n=e.destroyHooks)!=null)for(let r=0;r<n.length;r+=2){let o=t[n[r]];if(!(o instanceof Pt$1)){let i=n[r+1];if(Array.isArray(i))for(let s=0;s<i.length;s+=2){let a=o[i[s]],c=i[s+1];R$1(N$3.LifecycleHookStart,a,c);try{c.call(a)}finally{R$1(N$3.LifecycleHookEnd,a,c)}}else{R$1(N$3.LifecycleHookStart,o,i);try{i.call(o)}finally{R$1(N$3.LifecycleHookEnd,o,i)}}}}}function $m(e,t,n){if(t===null)throw new I(510,!1);return Wm(e,t.parent,n)}function Wm(e,t,n){let r=t;for(;r!==null&&r.type&168;)t=r,r=t.parent;if(r===null)return n[me$1];if(je$2(r)){let{encapsulation:o}=e.data[r.directiveStart+r.componentOffset];if(o===Lt$1.None||o===Lt$1.Emulated)return null}return de$2(r,n)}function Gm(e,t,n){return zm(e,t,n)}function qm(e,t,n){return e.type&40?de$2(e,n):null}var zm=qm;var Au$1;function Wa$1(e,t,n,r){let o=$m(e,r,t),i=t[O$2],a=Gm(r.parent||t[ne$2],r,t);if(o!=null)if(Array.isArray(n))for(let c=0;c<n.length;c++)_u$1(i,o,n[c],a,!1);else _u$1(i,o,n,a,!1);Au$1!==void 0&&Au$1(i,r,t,n,o)}function ir$2(e,t){if(t!==null){let n=t.type;if(n&3)return de$2(t,e);if(n&4)return pa$1(-1,e[t.index]);if(n&8){let r=t.child;if(r!==null)return ir$2(e,r);{let o=e[t.index];return ue$2(o)?pa$1(-1,o):Q$1(o)}}else{if(n&128)return ir$2(e,t.next);if(n&32)return Ha$1(t,e)()||Q$1(e[t.index]);{let r=Hd(e,t);if(r!==null){if(Array.isArray(r))return r[0];return ir$2(ke$2(e[ie$1]),r)}else return ir$2(e,t.next)}}}return null}function Hd(e,t){if(t!==null){let r=e[ie$1][ne$2],o=t.projection;return r.projection[o]}return null}function pa$1(e,t){let n=k+e+1;if(n<t.length){let r=t[n],o=r[y$2].firstChild;if(o!==null)return ir$2(r,o)}return t[Mt]}function Ga$1(e,t,n,r,o,i,s){for(;n!=null;){let a=r[Te$1];if(n.type===128){n=n.next;continue}let c=r[n.index],l=n.type;if(s&&t===0&&(c&&hn$1(Q$1(c),r),n.flags|=2),!Fa$1(n))if(l&8)Ga$1(e,t,n.child,r,o,i,!1),dn$1(t,e,a,o,c,n,i,r);else if(l&32){let u=Ha$1(n,r),d;for(;d=u();)dn$1(t,e,a,o,d,n,i,r);dn$1(t,e,a,o,c,n,i,r)}else l&16?Zm(e,t,r,n,o,i):dn$1(t,e,a,o,c,n,i,r);n=s?n.projectionNext:n.next}}function si$1(e,t,n,r,o,i){e.type===3?Qm(n,r,t,o,i):Ga$1(n,r,e.firstChild,t,o,i,!1)}function Qm(e,t,n,r,o){let s=n[y$2].firstChild,a=s.next,c=Q$1(n[s.index]),l=Q$1(n[a.index]),u=a.index+1,d=n[u];if(t===1||t===0)r!==null&&(d&&d.hasChildNodes()?kt$1(e,r,d,o,!0):(kt$1(e,r,c,o,!0),kt$1(e,r,l,o,!0)));else if(t===2){if(d||(d=document.createDocumentFragment(),n[u]=d),c&&c.parentNode===d)return;let p=c;for(;p!==null;){let f=p.nextSibling;if(d.appendChild(p),p===l)break;p=f}}}function Zm(e,t,n,r,o,i){let s=n[ie$1],c=s[ne$2].projection[r.projection];if(Array.isArray(c))for(let l=0;l<c.length;l++){let u=c[l];dn$1(t,e,n[Te$1],o,u,r,i,n)}else{let l=c,u=s[B$2];fd(r)&&(l.flags|=128),Ga$1(e,t,l,u,o,i,!0)}}function Ym(e,t,n,r,o,i,s){let a=r[Mt];if(a!==Q$1(r)&&dn$1(t,e,n,i,a,o,s),(r[E$2]&4)===0)for(let l=k;l<r.length;l++){let u=r[l];si$1(u[y$2],u,e,t,i,a)}}function Jm(e,t,n,r,o){if(t)o?e.addClass(n,r):e.removeClass(n,r);else{let i=r.indexOf(`-`)===-1?void 0:Wo$2.DashCase;o==null?e.removeStyle(n,r,i):(typeof o==`string`&&o.endsWith(`!important`)&&(o=o.slice(0,-10),i|=Wo$2.Important),e.setStyle(n,r,o,i))}}function qa$1(e,t,n,r,o,i,s,a,c,l,u){let d=V$2+r,p=d+o,f=Km(d,p),h=typeof l==`function`?l():l;return f[y$2]={type:e,blueprint:f,template:n,queries:null,viewQuery:a,declTNode:t,data:f.slice().fill(null,d),bindingStartIndex:d,expandoStartIndex:p,hostBindingOpCodes:null,firstCreatePass:!0,firstUpdatePass:!0,staticViewQueries:!1,staticContentQueries:!1,preOrderHooks:null,preOrderCheckHooks:null,contentHooks:null,contentCheckHooks:null,viewHooks:null,viewCheckHooks:null,destroyHooks:null,cleanup:null,contentQueries:null,components:null,directiveRegistry:typeof i==`function`?i():i,pipeRegistry:typeof s==`function`?s():s,firstChild:null,schemas:c,consts:h,incompleteFirstPass:!1,ssrId:u}}function Km(e,t){let n=[];for(let r=0;r<t;r++)n.push(r<e?null:pe$1);return n}function Xm(e){let t=e.tView;return t===null||t.incompleteFirstPass?e.tView=qa$1(1,null,e.template,e.decls,e.vars,e.directiveDefs,e.pipeDefs,e.viewQuery,e.schemas,e.consts,e.id):t}function za$1(e,t,n,r,o,i,s,a,c,l,u){let d=t.blueprint.slice();return d[me$1]=o,d[E$2]=r|1228,(l!==null||e&&e[E$2]&2048)&&(d[E$2]|=2048),xs$1(d),d[B$2]=d[Xe]=e,d[F]=n,d[ye$2]=s||e&&e[ye$2],d[O$2]=a||e&&e[O$2],d[Te$1]=c||e&&e[Te$1]||null,d[ne$2]=i,d[be$2]=Qg(),d[on$1]=u,d[ws$1]=l,d[ie$1]=t.type==2?e[ie$1]:d,d}function ey(e,t,n){let r=de$2(t,e),o=Xm(n),i=e[ye$2].rendererFactory,s=Qa$1(e,za$1(e,o,null,Bd(n),r,t,null,i.createRenderer(r,n),null,null,null));return e[t.index]=s}function Bd(e){let t=16;return e.signals?t=4096:e.onPush&&(t=64),t}function Ud(e,t,n,r){if(n===0)return-1;let o=t.length;for(let i=0;i<n;i++)t.push(r),e.blueprint.push(r),e.data.push(null);return o}function Qa$1(e,t){return e[an$1]?e[Ts$1][le$2]=t:e[an$1]=t,e[Ts$1]=t,t}function ty(e=1){$d(U$2(),D(),Ne$1()+e,!1)}function $d(e,t,n,r){if(!r)if((t[E$2]&3)===3){let i=e.preOrderCheckHooks;i!==null&&Ro$2(t,i,n)}else{let i=e.preOrderHooks;i!==null&&Oo$2(t,i,0,n)}tt$2(n)}var ai$1=(function(e){return e[e.None=0]=`None`,e[e.SignalBased=1]=`SignalBased`,e[e.HasDecoratorInputTransform=2]=`HasDecoratorInputTransform`,e})(ai$1||{});function ha$1(e,t,n,r){let o=m$2(null);try{let[i,s,a]=e.inputs[n],c=null;(s&ai$1.SignalBased)!==0&&(c=t[i][H]),c!==null&&c.transformFn!==void 0?r=c.transformFn(r):a!==null&&(r=a.call(t,r)),e.setInput!==null?e.setInput(t,c,r,n,i):Yu(t,c,i,r)}finally{m$2(o)}}function Wd(e,t,n,r,o){let i=Ne$1(),s=r&2;try{tt$2(-1),s&&t.length>V$2&&$d(e,t,V$2,!1);R$1(s?N$3.TemplateUpdateStart:N$3.TemplateCreateStart,o,n),n(r,o)}finally{tt$2(i);R$1(s?N$3.TemplateUpdateEnd:N$3.TemplateCreateEnd,o,n)}}function Gd(e,t,n){cy(e,t,n),(n.flags&64)===64&&ly(e,t,n)}function Za$1(e,t,n=de$2){let r=t.localNames;if(r!==null){let o=t.index+1;for(let i=0;i<r.length;i+=2){let s=r[i+1],a=s===-1?n(t,e):e[s];e[o++]=a}}}function ny(e,t,n,r){let i=r.get(Dd,Id)||n===Lt$1.ShadowDom||n===Lt$1.ExperimentalIsolatedShadowDom;return e.selectRootElement(t,i)}function iy(e){return e===`class`?`className`:e===`for`?`htmlFor`:e===`formaction`?`formAction`:e===`innerHtml`?`innerHTML`:e===`readonly`?`readOnly`:e===`tabindex`?`tabIndex`:e}function sy(e,t,n,r,o,i){let s=t[y$2];if(Ya$1(e,s,t,n,r)){je$2(e)&&ay(t,e.index);return}e.type&3&&(n=iy(n)),qd(e,t,n,r,o,i)}function qd(e,t,n,r,o,i){if(e.type&3){let s=de$2(e,t);r=i!=null?i(r,e.value||``,n):r,o.setProperty(s,n,r)}else e.type&12}function ay(e,t){let n=fe$2(t,e);n[E$2]&16||(n[E$2]|=64)}function cy(e,t,n){let r=n.directiveStart,o=n.directiveEnd;je$2(n)&&ey(t,n,e.data[r+n.componentOffset]),e.firstCreatePass||Bo$2(n,t);let i=n.initialInputs;for(let s=r;s<o;s++){let a=e.data[s],c=ar$2(t,e,s,n);if(hn$1(c,t),i!==null&&hy(t,s-r,c,a,n,i),_e(a)){let l=fe$2(n.index,t);l[F]=ar$2(t,e,s,n)}}}function ly(e,t,n){let r=n.directiveStart,o=n.directiveEnd,i=n.index,s=Xl();try{tt$2(i);for(let a=r;a<o;a++){let c=e.data[a],l=t[a];Do$2(a),(c.hostBindings!==null||c.hostVars!==0||c.hostAttrs!==null)&&uy(c,l)}}finally{tt$2(-1),Do$2(s)}}function uy(e,t){e.hostBindings!==null&&e.hostBindings(1,t)}function dy(e,t){let n=e.directiveRegistry,r=null;if(n)for(let o=0;o<n.length;o++){let i=n[o];Em(t,i.selectors,!1)&&(r??=[],_e(i)?r.unshift(i):r.push(i))}return r}function fy(e,t,n,r,o,i){let s=de$2(e,t);py(t[O$2],s,i,e.value,n,r,o)}function py(e,t,n,r,o,i,s){if(i==null)s?.(i,r||``,o),e.removeAttribute(t,o,n);else{let a=s==null?en$1(i):s(i,r||``,o);e.setAttribute(t,o,a,n)}}function hy(e,t,n,r,o,i){let s=i[t];if(s!==null)for(let a=0;a<s.length;a+=2){let c=s[a],l=s[a+1];ha$1(r,n,c,l)}}function zd(e,t,n,r,o){let i=V$2+n,s=t[y$2],a=o(s,t,e,r,n);t[i]=a,ln$1(e,!0);let c=e.type===2;return c?(Sd(t[O$2],a,e),(Bl()===0||go$2(e))&&hn$1(a,t),Ul()):hn$1(a,t),Co$2()&&(!c||!Fa$1(e))&&Wa$1(s,t,a,e),e}function Qd(e){let t=e;return Fs$1()?Ql():(t=t.parent,ln$1(t,!1)),t}function gy(e,t){let n=e[Te$1];if(!n)return;let r;try{r=n.get(Ot$2,null)}catch{r=null}r?.(t)}function Ya$1(e,t,n,r,o){let i=e.inputs?.[r],s=e.hostDirectiveInputs?.[r],a=!1;if(s)for(let c=0;c<s.length;c+=2){let l=s[c],u=s[c+1],d=t.data[l];ha$1(d,n[l],u,o),a=!0}if(i)for(let c of i){let l=n[c],u=t.data[c];ha$1(u,l,r,o),a=!0}return a}function my(e,t){let n=fe$2(t,e),r=n[y$2];yy(r,n);let o=n[me$1];o!==null&&n[on$1]===null&&(n[on$1]=Td(o,n[Te$1])),R$1(N$3.ComponentStart);try{Ja$1(r,n,n[F])}finally{R$1(N$3.ComponentEnd,n[F])}}function yy(e,t){for(let n=t.length;n<e.blueprint.length;n++)t.push(e.blueprint[n])}function Ja$1(e,t,n){wo$2(t);try{let r=e.viewQuery;r!==null&&da$1(1,r,n);let o=e.template;o!==null&&Wd(e,t,o,1,n),e.firstCreatePass&&(e.firstCreatePass=!1),t[we$1]?.finishViewCreation(e),e.staticContentQueries&&wd(e,t),e.staticViewQueries&&da$1(2,e.viewQuery,n);let i=e.components;i!==null&&vy(t,i)}catch(r){throw e.firstCreatePass&&(e.incompleteFirstPass=!0,e.firstCreatePass=!1),r}finally{t[E$2]&=-5,bo$2()}}function vy(e,t){for(let n=0;n<t.length;n++)my(e,t[n])}function ci(e,t,n,r){let o=m$2(null);try{let i=t.tView,c=za$1(e,i,n,e[E$2]&4096?4096:16,null,t,null,null,r?.injector??null,r?.embeddedViewInjector??null,r?.dehydratedView??null);c[et$2]=e[t.index];let u=e[we$1];return u!==null&&(c[we$1]=u.createEmbeddedView(i)),Ja$1(i,c,n),c}finally{m$2(o)}}function lr$2(e,t){return!t||t.firstChild===null||fd(e)}function ur$2(e,t,n,r,o=!1){if(e.type===3){let i=e.firstChild,s=i.next,a=Q$1(t[i.index]),c=Q$1(t[s.index]),l=a;for(;l!==null&&(r.push(l),l!==c);)l=l.nextSibling;return r}for(;n!==null;){if(n.type===128){n=o?n.projectionNext:n.next;continue}let i=t[n.index];if(i!==null)if(ue$2(i)){let a=i[Mt];a!==i[me$1]&&r.push(Q$1(i)),i[E$2]&4||Zd(i,r),r.push(a)}else r.push(Q$1(i));let s=n.type;if(s&8)ur$2(e,t,n.child,r);else if(s&32){let a=Ha$1(n,t),c;for(;c=a();)r.push(c)}else if(s&16){let a=Hd(t,n);if(Array.isArray(a))r.push(...a);else{let c=ke$2(t[ie$1]);ur$2(c[y$2],c,a,r,!0)}}n=o?n.projectionNext:n.next}return r}function Zd(e,t){for(let n=k;n<e.length;n++){let r=e[n],o=r[y$2].firstChild;o!==null&&ur$2(r[y$2],r,o,t)}}function Yd(e){if(e[_t]!==null){for(let t of e[_t])t.impl.addSequence(t);e[_t].length=0}}var Jd=[];function Ey(e){return e[se$2]??Iy(e)}function Iy(e){let t=Jd.pop()??Object.create(Ty);return t.lView=e,t}function Dy(e){e.lView[se$2]!==e&&(e.lView=null,Jd.push(e))}var Ty=$(P$1({},qe$2),{consumerIsAlwaysLive:!0,kind:`template`,consumerMarkedDirty:e=>{St$1(e.lView)},consumerOnSignalRead(){this.lView[se$2]=this}});function wy(e){let t=e[se$2]??Object.create(by);return t.lView=e,t}var by=$(P$1({},qe$2),{consumerIsAlwaysLive:!0,kind:`template`,consumerMarkedDirty:e=>{let t=ke$2(e.lView);for(;t&&!Kd(t[y$2]);)t=ke$2(t);t&&Ss$1(t)},consumerOnSignalRead(){this.lView[se$2]=this}});function Kd(e){return e.type!==2}function Xd(e){if(e[Oe$1]===null)return;let t=!0;for(;t;){let n=!1;for(let r of e[Oe$1])if(r.dirty&&(n=!0,r.zone===null||Zone.current===r.zone?r.run():r.zone.run(()=>r.run()),e[Oe$1]===null))return;t=n&&!!(e[E$2]&8192)}}var Cy=100;function ef(e,t=0){let r=e[ye$2].rendererFactory;r.begin?.();try{_y(e,t)}finally{r.end?.()}}function _y(e,t){let n=js$1();try{Vn(!0),ga$1(e,t);let r=0;for(;Jn$1(e);){if(r===Cy)throw new I(103,!1);r++,ga$1(e,1)}}finally{Vn(n)}}function My(e,t,n,r){if(xt$1(t))return;let o=t[E$2];wo$2(t);let a=!0,c=null,l=null;Kd(e)?(l=Ey(t),c=ze$1(l)):Yr$1()===null?(a=!1,l=wy(t),c=ze$1(l)):t[se$2]&&(vt$1(t[se$2]),t[se$2]=null);try{xs$1(t),Yl(e.bindingStartIndex),n!==null&&Wd(e,t,n,2,r);let u=(o&3)===3;if(u){let f=e.preOrderCheckHooks;f!==null&&Ro$2(t,f,null)}else{let f=e.preOrderHooks;f!==null&&Oo$2(t,f,0,null),Qs$1(t,0)}if(Ny(t),Xd(t),tf(t,0),e.contentQueries!==null&&wd(e,t),true)if(u){let f=e.contentCheckHooks;f!==null&&Ro$2(t,f)}else{let f=e.contentHooks;f!==null&&Oo$2(t,f,1),Qs$1(t,1)}Sy(e,t);let d=e.components;d!==null&&rf(t,d,0);let p=e.viewQuery;if(p!==null&&da$1(2,p,r),true)if(u){let f=e.viewCheckHooks;f!==null&&Ro$2(t,f)}else{let f=e.viewHooks;f!==null&&Oo$2(t,f,2),Qs$1(t,2)}if(e.firstUpdatePass===!0&&(e.firstUpdatePass=!1),t[ho$1]){for(let f of t[ho$1])f();t[ho$1]=null}Yd(t),t[E$2]&=-73}catch(u){throw St$1(t),u}finally{l!==null&&(yt$1(l,c),a&&Dy(l)),bo$2()}}function tf(e,t){for(let n=hd(e);n!==null;n=gd(n))for(let r=k;r<n.length;r++){let o=n[r];nf(o,t)}}function Ny(e){for(let t=hd(e);t!==null;t=gd(t)){if(!(t[E$2]&2))continue;let n=t[Nt$2];for(let r=0;r<n.length;r++){let o=n[r];Ss$1(o)}}}function xy(e,t,n){R$1(N$3.ComponentStart);let r=fe$2(t,e);try{nf(r,n)}finally{R$1(N$3.ComponentEnd,r[F])}}function nf(e,t){vo$2(e)&&ga$1(e,t)}function ga$1(e,t){let r=e[y$2],o=e[E$2],i=e[se$2],s=!!(t===0&&o&16);if(s||=!!(o&64&&t===0),s||=!!(o&1024),s||=!!(i?.dirty&&An(i)),s||=!1,i&&(i.dirty=!1),e[E$2]&=-9217,s)My(r,e,r.template,e[F]);else if(o&8192){let a=m$2(null);try{Xd(e),tf(e,1);let c=r.components;c!==null&&rf(e,c,1),Yd(e)}finally{m$2(a)}}}function rf(e,t,n){for(let r=0;r<t.length;r++)xy(e,t[r],n)}function Sy(e,t){let n=e.hostBindingOpCodes;if(n!==null)try{for(let r=0;r<n.length;r++){let o=n[r];if(o<0)tt$2(~o);else{let i=o,s=n[++r],a=n[++r];Kl(s,i);let c=t[i];R$1(N$3.HostBindingsUpdateStart,c);try{a(2,c)}finally{R$1(N$3.HostBindingsUpdateEnd,c)}}}}finally{tt$2(-1)}}function Ka$1(e,t){let n=js$1()?64:1088;for(e[ye$2].changeDetectionScheduler?.notify(t);e;){e[E$2]|=n;let r=ke$2(e);if(cn$1(e)&&!r)return e;e=r}return null}function of(e,t,n,r){return[e,!0,0,t,null,r,null,n,null,null]}function sf(e,t){let n=k+t;if(n<e.length)return e[n]}function li$1(e,t,n,r=!0){let o=t[y$2];if(Ay(o,t,e,n),r){let s=pa$1(n,e),a=t[O$2],c=a.parentNode(e[Mt]);c!==null&&Vm(o,e[ne$2],a,t,c,s)}let i=t[on$1];i!==null&&i.firstChild!==null&&(i.firstChild=null)}function af(e,t){let n=dr$2(e,t);return n!==void 0&&ii$1(n[y$2],n),n}function dr$2(e,t){if(e.length<=k)return;let n=k+t,r=e[n];if(r){let o=r[et$2];o!==null&&o!==e&&$a$1(o,r),t>0&&(e[n-1][le$2]=r[le$2]);let i=qn(e,k+t);jm(r[y$2],r);let s=i[we$1];s!==null&&s.detachView(i[y$2]),r[B$2]=null,r[le$2]=null,r[E$2]&=-129}return r}function Ay(e,t,n,r){let o=k+r,i=n.length;r>0&&(n[o-1][le$2]=t),r<i-k?(t[le$2]=n[o],ms$1(n,k+r,t)):(n.push(t),t[le$2]=null),t[B$2]=n;let s=t[et$2];s!==null&&n!==s&&cf(s,t);let a=t[we$1];a!==null&&a.insertView(e),Eo$2(t),t[E$2]|=128}function cf(e,t){let n=e[Nt$2],r=t[B$2];if(Fe$1(r))e[E$2]|=2;else{let o=r[B$2][ie$1];t[ie$1]!==o&&(e[E$2]|=2)}n===null?e[Nt$2]=[t]:n.push(t)}var ot$2=class{_lView;_cdRefInjectingView;_appRef=null;_attachedToViewContainer=!1;exhaustive;get rootNodes(){let t=this._lView,n=t[y$2];return ur$2(n,t,n.firstChild,[])}constructor(t,n){this._lView=t,this._cdRefInjectingView=n}get context(){return this._lView[F]}set context(t){this._lView[F]=t}get destroyed(){return xt$1(this._lView)}destroy(){if(this._appRef)this._appRef.detachView(this);else if(this._attachedToViewContainer){let t=this._lView[B$2];if(ue$2(t)){let n=t[Yn$1],r=n?n.indexOf(this):-1;r>-1&&(dr$2(t,r),qn(n,r))}this._attachedToViewContainer=!1}ii$1(this._lView[y$2],this._lView)}onDestroy(t){Io$2(this._lView,t)}markForCheck(){Ka$1(this._cdRefInjectingView||this._lView,4)}detach(){this._lView[E$2]&=-129}reattach(){Eo$2(this._lView),this._lView[E$2]|=128}detectChanges(){this._lView[E$2]|=1024,ef(this._lView)}checkNoChanges(){}attachToViewContainerRef(){if(this._appRef)throw new I(902,!1);this._attachedToViewContainer=!0}detachFromAppRef(){this._appRef=null;let t=cn$1(this._lView),n=this._lView[et$2];n!==null&&!t&&$a$1(n,this._lView),Vd(this._lView[y$2],this._lView)}attachToAppRef(t){if(this._attachedToViewContainer)throw new I(902,!1);this._appRef=t;let n=cn$1(this._lView),r=this._lView[et$2];r!==null&&!n&&cf(r,this._lView),Eo$2(this._lView)}};var fr$2=(()=>{class e{_declarationLView;_declarationTContainer;elementRef;static __NG_ELEMENT_ID__=Ry;constructor(n,r,o){this._declarationLView=n,this._declarationTContainer=r,this.elementRef=o}get ssrId(){return this._declarationTContainer.tView?.ssrId||null}createEmbeddedView(n,r){return this.createEmbeddedViewImpl(n,r)}createEmbeddedViewImpl(n,r,o){return new ot$2(ci(this._declarationLView,this._declarationTContainer,n,{embeddedViewInjector:r,dehydratedView:o}))}}return e})();function Ry(){return Xa$1(Z(),D())}function Xa$1(e,t){return e.type&4?new fr$2(t,e,En(e,t)):null}function ui$1(e,t,n,r,o){let i=e.data[t];if(i===null)i=Oy(e,t,n,r,o),Jl()&&(i.flags|=32);else if(i.type&64){i.type=n,i.value=r,i.attrs=o;let s=zl();i.injectorIndex=s===null?-1:s.injectorIndex}return ln$1(i,!0),i}function Oy(e,t,n,r,o){let i=Ls$1(),s=Fs$1(),a=s?i:i&&i.parent,c=e.data[t]=Py(e,a,n,t,r,o);return ky(e,c,i,s),c}function ky(e,t,n,r){e.firstChild===null&&(e.firstChild=t),n!==null&&(r?n.child==null&&t.parent!==null&&(n.child=t):n.next===null&&(n.next=t,t.prev=n))}function Py(e,t,n,r,o,i){let s=t?t.injectorIndex:-1,a=0;return Wl()&&(a|=128),{type:n,index:r,insertBeforeIndex:null,injectorIndex:s,directiveStart:-1,directiveEnd:-1,directiveStylingLast:-1,componentOffset:-1,controlDirectiveIndex:-1,customControlIndex:-1,propertyBindings:null,flags:a,providerIndexes:0,value:o,namespace:Us$1(),attrs:i,mergedAttrs:null,localNames:null,initialInputs:null,inputs:null,hostDirectiveInputs:null,outputs:null,hostDirectiveOutputs:null,directiveToIndex:null,tView:null,next:null,prev:null,projectionNext:null,child:null,parent:t,projection:null,styles:null,stylesWithoutHost:null,residualStyles:void 0,classes:null,classesWithoutHost:null,residualClasses:void 0,classBindings:0,styleBindings:0}}function Ly(e){let t=e[bs]??[],r=e[B$2][O$2],o=[];for(let i of t)i.data[Ed]!==void 0?o.push(i):Fy(i,r);e[bs]=o}function Fy(e,t){let n=0,r=e.firstChild;if(r){let o=e.data[vd];for(;n<o;){let i=r.nextSibling;xd(t,r,!1),r=i,n++}}}var jy=()=>null;var Vy=()=>null;function ma$1(e,t){return jy(e,t)}function lf(e,t,n){return Vy(e,t,n)}var uf=class{};var pr$2=class{};var ya$1=class{destroyNode=null;static __NG_ELEMENT_ID__=()=>Hy()};function Hy(){let e=D(),n=fe$2(Z().index,e);return(Fe$1(n)?n:e)[O$2]}var df=(()=>{class e{static ɵprov=L({token:e,providedIn:`root`,factory:()=>null})}return e})();function ff(e){return e.debugInfo?.className||e.type.name||null}var Po$2={};var qo$2=class{injector;parentInjector;constructor(t,n){this.injector=t,this.parentInjector=n}get(t,n,r){let o=this.injector.get(t,Po$2,r);return o!==Po$2||n===Po$2?o:this.parentInjector.get(t,n,r)}};function ec(e,t,n){return e[t]=n}function Se$1(e,t,n){if(n===pe$1)return!1;let r=e[t];return Object.is(r,n)?!1:(e[t]=n,!0)}function zo$2(e,t,n,r){let o=Se$1(e,t,n);return Se$1(e,t+1,r)||o}function By(e,t,n,r,o,i){let s=zo$2(e,t,n,r);return zo$2(e,t+2,o,i)||s}function Lo$2(e,t,n){return function r(o){let i=r.__ngNativeEl__;i!==void 0&&Jg(o,i);Ka$1(je$2(e)?fe$2(e.index,t):t,5);let a=t[F],c=Ru$1(t,a,n,o),l=r.__ngNextListenerFn__;for(;l;)c=Ru$1(t,a,l,o)&&c,l=l.__ngNextListenerFn__;return c}}function Ru$1(e,t,n,r){let o=m$2(null);try{return R$1(N$3.OutputStart,t,n),n(r)!==!1}catch(i){return gy(e,i),!1}finally{R$1(N$3.OutputEnd,t,n),m$2(o)}}function pf(e,t,n,r,o,i,s,a){let c=go$2(e),l=!1,u=null;if(!r&&c&&(u=$y(t,n,i,e.index)),u!==null){let d=u.__ngLastListenerFn__||u;d.__ngNextListenerFn__=s,u.__ngLastListenerFn__=s,l=!0}else{let d=de$2(e,n),p=r?r(d):d;r||(a.__ngNativeEl__=d);let f=o.listen(p,i,a);if(!Uy(i))hf(r?v=>r(Q$1(v[e.index])):e.index,t,n,i,a,f,!1)}return l}function Uy(e){return e.startsWith(`animation`)||e.startsWith(`transition`)}function $y(e,t,n,r){let o=e.cleanup;if(o!=null)for(let i=0;i<o.length-1;i+=2){let s=o[i];if(s===n&&o[i+1]===r){let a=t[sn$1],c=o[i+2];return a&&a.length>c?a[c]:null}typeof s==`string`&&(i+=2)}return null}function hf(e,t,n,r,o,i,s){let a=t.firstCreatePass?Rs(t):null,c=As(n),l=c.length;c.push(o,i),a&&a.push(r,e,l,(l+1)*(s?-1:1))}function Ou$1(e,t,n,r,o,i){let s=t[n],a=t[y$2],d=s[a.data[n].outputs[r]].subscribe(i);hf(e.index,a,t,o,i,d,!0)}var va$1=Symbol(`BINDING`);var gf=new _(``);function Qo$2(e,t,n){let r=n?e.styles:null,o=n?e.classes:null,i=0;if(t!==null)for(let s=0;s<t.length;s++){let a=t[s];if(typeof a==`number`)i=a;else if(i==1)o=as$1(o,a);else if(i==2){let c=a,l=t[++s];r=as$1(r,c+`: `+l+`;`)}}n?e.styles=r:e.stylesWithoutHost=r,n?e.classes=o:e.classesWithoutHost=o}function vr$2(e,t=0){let n=D();if(n===null)return z$2(e,t);return ad(Z(),n,q$1(e),t)}function Wy(){throw new Error(`invalid`)}function Gy(e,t,n,r,o){let i=r===null?null:{"":-1},s=o(e,n);if(s!==null){let a=s,c=null,l=null;for(let u of s)if(u.resolveHostDirectives!==null){[a,c,l]=u.resolveHostDirectives(s);break}Qy(e,t,n,a,i,c,l)}i!==null&&r!==null&&qy(n,r,i)}function qy(e,t,n){let r=e.localNames=[];for(let o=0;o<t.length;o+=2){let i=n[t[o+1]];if(i==null)throw new I(-301,!1);r.push(t[o],i)}}function zy(e,t,n){t.componentOffset=n,(e.components??=[]).push(t.index)}function Qy(e,t,n,r,o,i,s){let a=r.length,c=null;for(let p=0;p<a;p++){let f=r[p];c===null&&_e(f)&&(c=f,zy(e,n,p)),aa$1(Bo$2(n,t),e,f.type)}ev(n,e.data.length,a),c?.viewProvidersResolver&&c.viewProvidersResolver(c);for(let p=0;p<a;p++){let f=r[p];f.providersResolver&&f.providersResolver(f)}let l=!1,u=!1,d=Ud(e,t,a,null);a>0&&(n.directiveToIndex=new Map);for(let p=0;p<a;p++){let f=r[p];if(n.mergedAttrs=pn$1(n.mergedAttrs,f.hostAttrs),Yy(e,n,t,d,f),Xy(d,f,o),s!==null&&s.has(f)){let[v,C]=s.get(f);n.directiveToIndex.set(f.type,[d,v+n.directiveStart,C+n.directiveStart])}else(i===null||!i.has(f))&&n.directiveToIndex.set(f.type,d);f.contentQueries!==null&&(n.flags|=4),(f.hostBindings!==null||f.hostAttrs!==null||f.hostVars!==0)&&(n.flags|=64);let h=f.type.prototype;!l&&(h.ngOnChanges||h.ngOnInit||h.ngDoCheck)&&((e.preOrderHooks??=[]).push(n.index),l=!0),!u&&(h.ngOnChanges||h.ngDoCheck)&&((e.preOrderCheckHooks??=[]).push(n.index),u=!0),d++}Zy(e,n,i)}function Zy(e,t,n){for(let r=t.directiveStart;r<t.directiveEnd;r++){let o=e.data[r];if(n===null||!n.has(o))ku(0,t,o,r),ku(1,t,o,r),Lu(t,r,!1);else{let i=n.get(o);Pu(0,t,i,r),Pu(1,t,i,r),Lu(t,r,!0)}}}function ku(e,t,n,r){let o=e===0?n.inputs:n.outputs;for(let i in o)if(Object.hasOwn(o,i)){let s;e===0?s=t.inputs??={}:s=t.outputs??={},s[i]??=[],s[i].push(r),mf(t,i)}}function Pu(e,t,n,r){let o=e===0?n.inputs:n.outputs;for(let i in o)if(Object.hasOwn(o,i)){let s=o[i],a;e===0?a=t.hostDirectiveInputs??={}:a=t.hostDirectiveOutputs??={},a[s]??=[],a[s].push(r,i),mf(t,s)}}function mf(e,t){t===`class`?e.flags|=8:t===`style`&&(e.flags|=16)}function Lu(e,t,n){let{attrs:r,inputs:o,hostDirectiveInputs:i}=e;if(r===null||!n&&o===null||n&&i===null||Va$1(e)){e.initialInputs??=[],e.initialInputs.push(null);return}let s=null,a=0;for(;a<r.length;){let c=r[a];if(c===0){a+=4;continue}else if(c===5){a+=2;continue}else if(typeof c==`number`)break;if(!n&&Object.hasOwn(o,c)){let l=o[c];for(let u of l)if(u===t){s??=[],s.push(c,r[a+1]);break}}else if(n&&Object.hasOwn(i,c)){let l=i[c];for(let u=0;u<l.length;u+=2)if(l[u]===t){s??=[],s.push(l[u+1],r[a+1]);break}}a+=2}e.initialInputs??=[],e.initialInputs.push(s)}function Yy(e,t,n,r,o){e.data[r]=o;let s=new Pt$1(o.factory||(o.factory=Ze(o.type,!0)),_e(o),vr$2,null);e.blueprint[r]=s,n[r]=s,Jy(e,t,r,Ud(e,n,o.hostVars,pe$1),o)}function Jy(e,t,n,r,o){let i=o.hostBindings;if(i){let s=e.hostBindingOpCodes;s===null&&(s=e.hostBindingOpCodes=[]);let a=~t.index;Ky(s)!=a&&s.push(a),s.push(n,r,i)}}function Ky(e){let t=e.length;for(;t>0;){let n=e[--t];if(typeof n==`number`&&n<0)return n}return 0}function Xy(e,t,n){if(n){if(t.exportAs)for(let r=0;r<t.exportAs.length;r++)n[t.exportAs[r]]=e;_e(t)&&(n[``]=e)}}function ev(e,t,n){e.flags|=1,e.directiveStart=t,e.directiveEnd=t+n,e.providerIndexes=t}function yf(e,t,n,r,o,i,s,a){let c=t[y$2],l=c.consts,d=ui$1(c,e,n,r,Me$1(l,s));return i&&Gy(c,t,d,Me$1(l,a),o),d.mergedAttrs=pn$1(d.mergedAttrs,d.attrs),d.attrs!==null&&Qo$2(d,d.attrs,!1),d.mergedAttrs!==null&&Qo$2(d,d.mergedAttrs,!0),c.queries!==null&&c.queries.elementStart(c,d),d}function vf(e,t){xg(e,t),Cs$1(t)&&e.queries.elementEnd(t)}function tv(e,t,n,r,o,i){let s=t.consts,c=ui$1(t,e,n,r,Me$1(s,o));if(c.mergedAttrs=pn$1(c.mergedAttrs,c.attrs),i!=null){let l=Me$1(s,i);c.localNames=[];for(let u=0;u<l.length;u+=2)c.localNames.push(l[u],-1)}return c.attrs!==null&&Qo$2(c,c.attrs,!1),c.mergedAttrs!==null&&Qo$2(c,c.mergedAttrs,!0),t.queries!==null&&t.queries.elementStart(t,c),c}var Ef=typeof ShadowRoot<`u`;var nv=typeof Document<`u`;function rv(e){return Object.keys(e).map(t=>{let[n,r,o]=e[t],i={propName:n,templateName:t,isSignal:(r&ai$1.SignalBased)!==0};return o&&(i.transform=o),i})}function ov(e){return Object.keys(e).map(t=>({propName:e[t],templateName:t}))}function iv(e,t,n){let r=t instanceof K$2?t:t?.injector;return r&&e.getStandaloneInjector!==null&&(r=e.getStandaloneInjector(r)||r),r?new qo$2(n,r):n}function sv(e){let t=e.get(pr$2,null);if(t===null)throw new I(407,!1);return{rendererFactory:t,sanitizer:e.get(df,null),changeDetectionScheduler:e.get(Le$2,null),ngReflect:!1,tracingService:e.get(jt$2,null,{optional:!0})}}function av(e,t,n){let r=If(e);return Md(t,r,r===`svg`?jn:r===`math`?mo$2:n)}function cv(e){if((e&&`localName`in e&&typeof e.localName==`string`?e.localName:e?.tagName)?.toLowerCase()===`script`)throw new I(905,!1)}function If(e){return(e.selectors[0][0]||`div`).toLowerCase()}var mn$1=class{componentDef;ngModule;selector;componentType;ngContentSelectors;isBoundToModule;cachedInputs=null;cachedOutputs=null;get inputs(){return this.cachedInputs??=rv(this.componentDef.inputs),this.cachedInputs}get outputs(){return this.cachedOutputs??=ov(this.componentDef.outputs),this.cachedOutputs}constructor(t,n){this.componentDef=t,this.ngModule=n,this.componentType=t.type,this.selector=wm(t.selectors),this.ngContentSelectors=t.ngContentSelectors??[],this.isBoundToModule=!!n}create(t,n,r,o,i,s,a){R$1(N$3.DynamicComponentStart);let c=m$2(null);try{let l=this.componentDef,u=iv(l,o||this.ngModule,t),d=sv(u),p=d.tracingService;return p&&p.componentCreate?p.componentCreate(ff(l),()=>this.createComponentRef(d,u,n,r,i,s,a)):this.createComponentRef(d,u,n,r,i,s,a)}finally{m$2(c)}}createComponentRef(t,n,r,o,i,s,a){let c=this.componentDef,l=lv(o,c,s,i),u=t.rendererFactory.createRenderer(null,c),d=o?ny(u,o,c.encapsulation,n):av(c,u,a??null);cv(d);let p=n.get(gf,null),f=uv(d,()=>n.get(nt$2,null)??yd());p&&p.addHost(f);let h=s?.some(Fu$1)||i?.some(T=>typeof T!=`function`&&T.bindings.some(Fu$1)),v=za$1(null,l,null,512|Bd(c),null,null,t,u,n,null,Td(d,n,!0));p&&Ef&&f instanceof ShadowRoot&&Io$2(v,()=>{p.removeHost(f)}),v[V$2]=d,wo$2(v);let C=null;try{let T=yf(V$2,v,2,`#host`,()=>l.directiveRegistry,!0,0);Sd(u,d,T),hn$1(d,v),Gd(l,v,T),bd(l,T,v),vf(l,T),r!==void 0&&fv(T,this.ngContentSelectors,r),C=fe$2(T.index,v),v[F]=C[F],Ja$1(l,v,null)}catch(T){throw C!==null&&la$1(C),la$1(v),T}finally{R$1(N$3.DynamicComponentEnd),bo$2()}return new Zo$2(this.componentType,v,!!h)}};function lv(e,t,n,r){let o=e?[`ng-version`,`22.1.4`]:bm(t.selectors[0]),i=null,s=null,a=0;if(n)for(let u of n)a+=u[va$1].requiredVars,u.create&&(u.targetIdx=0,(i??=[]).push(u)),u.update&&(u.targetIdx=0,(s??=[]).push(u));if(r)for(let u=0;u<r.length;u++){let d=r[u];if(typeof d!=`function`)for(let p of d.bindings){a+=p[va$1].requiredVars;let f=u+1;p.create&&(p.targetIdx=f,(i??=[]).push(p)),p.update&&(p.targetIdx=f,(s??=[]).push(p))}}let c=[t];if(r)for(let u of r){let p=ps$1(typeof u==`function`?u:u.type);c.push(p)}return qa$1(0,null,dv(i,s),1,a,c,null,null,null,[o],null)}function uv(e,t){let n=e.getRootNode?.();return nv&&n instanceof Document?n.head:n&&Ef&&n instanceof ShadowRoot?n:t().head}function dv(e,t){return!e&&!t?null:n=>{if(n&1&&e)for(let r of e)r.create();if(n&2&&t)for(let r of t)r.update()}}function Fu$1(e){let t=e[va$1].kind;return t===`input`||t===`twoWay`}var Zo$2=class extends uf{_rootLView;_hasInputBindings;instance;hostView;changeDetectorRef;componentType;location;previousInputValues=null;_tNode;constructor(t,n,r){super(),this._rootLView=n,this._hasInputBindings=r,this._tNode=yo$2(n[y$2],V$2),this.location=En(this._tNode,n),this.instance=fe$2(this._tNode.index,n)[F],this.hostView=this.changeDetectorRef=new ot$2(n,void 0),this.componentType=t}setInput(t,n){this._hasInputBindings;let r=this._tNode;if(this.previousInputValues??=new Map,this.previousInputValues.has(t)&&Object.is(this.previousInputValues.get(t),n))return;let o=this._rootLView;Ya$1(r,o[y$2],o,t,n);this.previousInputValues.set(t,n);Ka$1(fe$2(r.index,o),1)}get injector(){return new rt$2(this._tNode,this._rootLView)}destroy(){this.hostView.destroy()}onDestroy(t){this.hostView.onDestroy(t)}};function fv(e,t,n){let r=e.projection=[];for(let o=0;o<t.length;o++){let i=n[o];r.push(i!=null&&i.length?Array.from(i):null)}}var di$1=(()=>{class e{static __NG_ELEMENT_ID__=pv}return e})();function pv(){return Df(Z(),D())}var Ea$1=class e extends di$1{_lContainer;_hostTNode;_hostLView;constructor(t,n,r){super(),this._lContainer=t,this._hostTNode=n,this._hostLView=r}get element(){return En(this._hostTNode,this._hostLView)}get injector(){return new rt$2(this._hostTNode,this._hostLView)}get parentInjector(){let t=Pa$1(this._hostTNode,this._hostLView);if(td(t)){let n=Vo$2(t,this._hostLView),r=jo$2(t),o=n[y$2].data[r+8];return new rt$2(o,n)}else return new rt$2(null,this._hostLView)}clear(){for(;this.length>0;)this.remove(this.length-1)}get(t){let n=ju(this._lContainer);return n!==null&&n[t]||null}get length(){return this._lContainer.length-k}createEmbeddedView(t,n,r){let o,i;typeof r==`number`?o=r:r!=null&&(o=r.index,i=r.injector);let s=ma$1(this._lContainer,t.ssrId),a=t.createEmbeddedViewImpl(n||{},i,s);return this.insertImpl(a,o,lr$2(this._hostTNode,s)),a}createComponent(t,n,r,o,i,s,a){let c,l=n||{};c=l.index,r=l.injector,o=l.projectableNodes,i=l.environmentInjector||l.ngModuleRef,s=l.directives,a=l.bindings;let u=new mn$1(Ye(t)),d=r||this.parentInjector;if(!i&&u.ngModule==null){let T=this.parentInjector.get(K$2,null);T&&(i=T)}let p=Ye(u.componentType??{}),f=ma$1(this._lContainer,p?.id??null),h=f?.firstChild??null,v=u.create(d,o,h,i,s,a,this._getHostElementNamespace());return this.insertImpl(v.hostView,c,lr$2(this._hostTNode,f)),v}_getHostElementNamespace(){if(this._hostTNode.type&2){let t=this._hostTNode.parent??this._hostLView[ne$2];return t!==null&&t.type&2&&typeof t.value==`string`&&t.value.toLowerCase()===`foreignobject`?null:t?.namespace??null}return this._hostTNode.namespace}insert(t,n){return this.insertImpl(t,n,!0)}insertImpl(t,n,r){let o=t._lView;if(Fl(o)){let a=this.indexOf(t);if(a!==-1)this.detach(a);else{let c=o[B$2],l=new e(c,c[ne$2],c[B$2]);l.detach(l.indexOf(t))}}let i=this._adjustIndex(n),s=this._lContainer;return li$1(s,o,i,r),t.attachToViewContainerRef(),ms$1(Js$1(s),i,t),t}move(t,n){return this.insert(t,n)}indexOf(t){let n=ju(this._lContainer);return n!==null?n.indexOf(t):-1}remove(t){let n=this._adjustIndex(t,-1),r=dr$2(this._lContainer,n);r&&(qn(Js$1(this._lContainer),n),ii$1(r[y$2],r))}detach(t){let n=this._adjustIndex(t,-1),r=dr$2(this._lContainer,n);return r&&qn(Js$1(this._lContainer),n)!=null?new ot$2(r):null}_adjustIndex(t,n=0){return t??this.length+n}};function ju(e){return e[Yn$1]}function Js$1(e){return e[Yn$1]||(e[Yn$1]=[])}function Df(e,t){let n,r=t[e.index];return ue$2(r)?n=r:(n=of(r,t,null,e),t[e.index]=n,Qa$1(t,n)),gv(n,t,e,r),new Ea$1(n,e,t)}function hv(e,t){let n=e[O$2],r=n.createComment(``),o=de$2(t,e);return kt$1(n,n.parentNode(o),r,n.nextSibling(o),!1),r}var gv=vv;var mv=()=>!1;function yv(e,t,n){return mv(e,t,n)}function vv(e,t,n,r){if(e[Mt])return;let o;n.type&8?o=Q$1(r):o=hv(t,n),e[Mt]=o}var Ia$1=class e{queryList;matches=null;constructor(t){this.queryList=t}clone(){return new e(this.queryList)}setDirty(){this.queryList.setDirty()}};var Da$1=class e{queries;constructor(t=[]){this.queries=t}createEmbeddedView(t){let n=t.queries;if(n!==null){let r=t.contentQueries!==null?t.contentQueries[0]:n.length,o=[];for(let i=0;i<r;i++){let s=n.getByIndex(i),a=this.queries[s.indexInDeclarationView];o.push(a.clone())}return new e(o)}return null}insertView(t){this.dirtyQueriesWithMatches(t)}detachView(t){this.dirtyQueriesWithMatches(t)}finishViewCreation(t){this.dirtyQueriesWithMatches(t)}dirtyQueriesWithMatches(t){for(let n=0;n<this.queries.length;n++)nc(t,n).matches!==null&&this.queries[n].setDirty()}};var Ta$1=class{flags;read;predicate;constructor(t,n,r=null){this.flags=n,this.read=r,typeof t==`string`?this.predicate=bv(t):this.predicate=t}};var wa$1=class e{queries;constructor(t=[]){this.queries=t}elementStart(t,n){for(let r=0;r<this.queries.length;r++)this.queries[r].elementStart(t,n)}elementEnd(t){for(let n=0;n<this.queries.length;n++)this.queries[n].elementEnd(t)}embeddedTView(t){let n=null;for(let r=0;r<this.length;r++){let o=n!==null?n.length:0,i=this.getByIndex(r).embeddedTView(t,o);i&&(i.indexInDeclarationView=r,n!==null?n.push(i):n=[i])}return n!==null?new e(n):null}template(t,n){for(let r=0;r<this.queries.length;r++)this.queries[r].template(t,n)}getByIndex(t){return this.queries[t]}get length(){return this.queries.length}track(t){this.queries.push(t)}};var ba$1=class e{metadata;matches=null;indexInDeclarationView=-1;crossesNgTemplate=!1;_declarationNodeIndex;_appliesToNextNode=!0;constructor(t,n=-1){this.metadata=t,this._declarationNodeIndex=n}elementStart(t,n){this.isApplyingToNode(n)&&this.matchTNode(t,n)}elementEnd(t){this._declarationNodeIndex===t.index&&(this._appliesToNextNode=!1)}template(t,n){this.elementStart(t,n)}embeddedTView(t,n){return this.isApplyingToNode(t)?(this.crossesNgTemplate=!0,this.addMatch(-t.index,n),new e(this.metadata)):null}isApplyingToNode(t){if(this._appliesToNextNode&&(this.metadata.flags&1)!==1){let n=this._declarationNodeIndex,r=t.parent;for(;r!==null&&r.type&8&&r.index!==n;)r=r.parent;return n===(r!==null?r.index:-1)}return this._appliesToNextNode}matchTNode(t,n){let r=this.metadata.predicate;if(Array.isArray(r))for(let o=0;o<r.length;o++){let i=r[o];this.matchTNodeWithReadOption(t,n,Ev(n,i)),this.matchTNodeWithReadOption(t,n,ko$2(n,t,i,!1,!1))}else r===fr$2?n.type&4&&this.matchTNodeWithReadOption(t,n,-1):this.matchTNodeWithReadOption(t,n,ko$2(n,t,r,!1,!1))}matchTNodeWithReadOption(t,n,r){if(r!==null){let o=this.metadata.read;if(o!==null)if(o===yr$2||o===di$1||o===fr$2&&n.type&4)this.addMatch(n.index,-2);else{let i=ko$2(n,t,o,!1,!1);i!==null&&this.addMatch(n.index,i)}else this.addMatch(n.index,r)}}addMatch(t,n){this.matches===null?this.matches=[t,n]:this.matches.push(t,n)}};function Ev(e,t){let n=e.localNames;if(n!==null){for(let r=0;r<n.length;r+=2)if(n[r]===t)return n[r+1]}return null}function Iv(e,t){return e.type&11?En(e,t):e.type&4?Xa$1(e,t):null}function Dv(e,t,n,r){return n===-1?Iv(t,e):n===-2?Tv(e,t,r):ar$2(e,e[y$2],n,t)}function Tv(e,t,n){if(n===yr$2)return En(t,e);if(n===fr$2)return Xa$1(t,e);if(n===di$1)return Df(t,e)}function Tf(e,t,n,r){let o=t[we$1].queries[r];if(o.matches===null){let i=e.data,s=n.matches,a=[];for(let c=0;s!==null&&c<s.length;c+=2){let l=s[c];if(l<0)a.push(null);else{let u=i[l];a.push(Dv(t,u,s[c+1],n.metadata.read))}}o.matches=a}return o.matches}function Ca$1(e,t,n,r){let o=e.queries.getByIndex(n),i=o.matches;if(i!==null){let s=Tf(e,t,o,n);for(let a=0;a<i.length;a+=2){let c=i[a];if(c>0)r.push(s[a/2]);else{let l=i[a+1],u=t[-c];for(let d=k;d<u.length;d++){let p=u[d];p[et$2]===p[B$2]&&Ca$1(p[y$2],p,l,r)}if(u[Nt$2]!==null){let d=u[Nt$2];for(let p=0;p<d.length;p++){let f=d[p];Ca$1(f[y$2],f,l,r)}}}}}return r}function tc(e,t){return e[we$1].queries[t].queryList}function wv(e,t,n){let r=new Uo$2((n&4)===4);return Hl(e,t,r,r.destroy),(t[we$1]??=new Da$1).queries.push(new Ia$1(r))-1}function wf(e,t,n){let r=U$2();return r.firstCreatePass&&(Cv(r,new Ta$1(e,t,n),-1),(t&2)===2&&(r.staticViewQueries=!0)),wv(r,D(),t)}function bv(e){return e.split(`,`).map(t=>t.trim())}function Cv(e,t,n){e.queries===null&&(e.queries=new wa$1),e.queries.track(new ba$1(t,n))}function nc(e,t){return e.queries.getByIndex(t)}function bf(e,t){let n=e[y$2],r=nc(n,t);return r.crossesNgTemplate?Ca$1(n,e,t,[]):Tf(n,e,r,t)}function Cf(e,t,n){let r,o=kn(()=>{r._dirtyCounter();let i=Mv(r,e);if(t&&i===void 0)throw new I(-951,!1);return i});return r=o[H],r._dirtyCounter=Mo$2(0),r._flatValue=void 0,o}function _f(e){return Cf(!0,!1,e)}function Mf(e){return Cf(!0,!0,e)}function _v(e,t){let n=e[H];n._lView=D(),n._queryIndex=t,n._queryList=tc(n._lView,t),n._queryList.onDirty(()=>n._dirtyCounter.update(r=>r+1))}function Mv(e,t){let n=e._lView,r=e._queryIndex;if(n===void 0||r===void 0||n[E$2]&4)return t?void 0:te$2;let o=tc(n,r),i=bf(n,r);return o.reset(i,dd),t?o.first:o._changesDetected||e._flatValue===void 0?e._flatValue=o.toArray():e._flatValue}function rc(e){return!!e&&typeof e.then==`function`}function Nf(e){return!!e&&typeof e.subscribe==`function`}var yn=class{};var xf=class{};var Yo$2=class extends yn{ngModuleType;_parent;_bootstrapComponents=[];_r3Injector;instance;destroyCbs=[];constructor(t,n,r,o=!0){super(),this.ngModuleType=t,this._parent=n;let i=El(t);this._bootstrapComponents=pm(i.bootstrap),this._r3Injector=$s$1(t,n,[{provide:yn,useValue:this},...r],Un(t),new Set([`environment`])),o&&this.resolveInjectorInitializers()}resolveInjectorInitializers(){this._r3Injector.resolveInjectorInitializers(),this.instance=this._r3Injector.get(this.ngModuleType)}get injector(){return this._r3Injector}destroy(){let t=this._r3Injector;!t.destroyed&&t.destroy(),this.destroyCbs.forEach(n=>n()),this.destroyCbs=null}onDestroy(t){this.destroyCbs.push(t)}};var Jo$2=class extends xf{moduleType;constructor(t){super(),this.moduleType=t}create(t){return new Yo$2(this.moduleType,t,[])}};var hr$2=class extends yn{injector;instance=null;constructor(t){super();let n=new wt$1([...t.providers,{provide:yn,useValue:this}],t.parent||Zn$1(),t.debugName,new Set([`environment`]));this.injector=n,t.runEnvironmentInitializers&&n.resolveInjectorInitializers()}destroy(){this.injector.destroy()}onDestroy(t){this.injector.onDestroy(t)}};function Sf(e,t,n=null){return new hr$2({providers:e,parent:t,debugName:n,runEnvironmentInitializers:!0}).injector}var Nv=(()=>{class e{_injector;cachedInjectors=new Map;constructor(n){this._injector=n}getOrCreateStandaloneInjector(n){if(!n.standalone)return null;if(!this.cachedInjectors.has(n)){let r=vs$1(!1,n.type),o=r.length>0?Sf([r],this._injector,``):null;this.cachedInjectors.set(n,o)}return this.cachedInjectors.get(n)}ngOnDestroy(){try{for(let n of this.cachedInjectors.values())n!==null&&n.destroy()}finally{this.cachedInjectors.clear()}}static ɵprov=L({token:e,providedIn:`environment`,factory:()=>new e(z$2(K$2))})}return e})();function xv(e){return mr$2(()=>{let t=Rf(e),n=$(P$1({},t),{decls:e.decls,vars:e.vars,template:e.template,consts:e.consts||null,ngContentSelectors:e.ngContentSelectors,onPush:e.changeDetection!==La$1.Eager,directiveDefs:null,pipeDefs:null,dependencies:t.standalone&&e.dependencies||null,getStandaloneInjector:t.standalone?o=>o.get(Nv).getOrCreateStandaloneInjector(n):null,getExternalStyles:null,signals:e.signals??!1,data:e.data||{},encapsulation:e.encapsulation||Lt$1.Emulated,styles:e.styles||te$2,_:null,schemas:e.schemas||null,tView:null,id:``});t.standalone&&st$2(`NgStandalone`),Of(n);let r=e.dependencies;return n.directiveDefs=Vu(r,Sv),n.pipeDefs=Vu(r,Il),n.id=Pv(n),n})}function Sv(e){return Ye(e)||ps$1(e)}function Af(e){return mr$2(()=>({type:e.type,bootstrap:e.bootstrap||te$2,declarations:e.declarations||te$2,imports:e.imports||te$2,exports:e.exports||te$2,transitiveCompileScopes:null,schemas:e.schemas||null,id:e.id||null}))}function Av(e,t){if(e==null)return Ke;let n={};for(let r in e)if(Object.hasOwn(e,r)){let o=e[r],i,s,a,c;Array.isArray(o)?(a=o[0],i=o[1],s=o[2]??i,c=o[3]||null):(i=o,s=o,a=ai$1.None,c=null),n[i]=[r,a,c],t[i]=s}return n}function Rv(e){if(e==null)return Ke;let t={};for(let n in e)Object.hasOwn(e,n)&&(t[e[n]]=n);return t}function Ov(e){return mr$2(()=>{let t=Rf(e);return Of(t),t})}function kv(e){return{type:e.type,name:e.name,factory:null,pure:e.pure!==!1,standalone:e.standalone??!0,onDestroy:e.type.prototype.ngOnDestroy||null}}function Rf(e){let t={};return{type:e.type,providersResolver:null,viewProvidersResolver:null,factory:null,hostBindings:e.hostBindings||null,hostVars:e.hostVars||0,hostAttrs:e.hostAttrs||null,contentQueries:e.contentQueries||null,declaredInputs:t,inputConfig:e.inputs||Ke,exportAs:e.exportAs||null,standalone:e.standalone??!0,signals:e.signals===!0,selectors:e.selectors||te$2,viewQuery:e.viewQuery||null,features:e.features||null,setInput:null,resolveHostDirectives:null,hostDirectives:null,controlDef:null,signalFormsInputPresence:null,inputs:Av(e.inputs,t),outputs:Rv(e.outputs),debugInfo:null}}function Of(e){e.features?.forEach(t=>t(e))}function Vu(e,t){return e?()=>{let n=typeof e==`function`?e():e,r=[];for(let o of n){let i=t(o);i!==null&&r.push(i)}return r}:null}function Pv(e){let t=0,n=typeof e.consts==`function`?``:e.consts,r=[e.selectors,e.ngContentSelectors,e.hostVars,e.hostAttrs,n,e.vars,e.decls,e.encapsulation,e.standalone,e.signals,e.exportAs,JSON.stringify(e.inputs),JSON.stringify(e.outputs),Object.getOwnPropertyNames(e.type.prototype),!!e.contentQueries,!!e.viewQuery];for(let i of r.join(`|`))t=Math.imul(31,t)+i.charCodeAt(0)<<0;return t+=2147483648,`c`+t}var oc=new _(``);function Lv(e){return nn$1([{provide:oc,multi:!0,useValue:e}])}var ic=(()=>{class e{resolve;reject;initialized=!1;done=!1;donePromise=new Promise((n,r)=>{this.resolve=n,this.reject=r});appInits=g$1(oc,{optional:!0})??[];injector=g$1(De$2);constructor(){}runInitializers(){if(this.initialized)return;let n=[];for(let o of this.appInits){let i=rn$1(this.injector,o);if(rc(i))n.push(i);else if(Nf(i)){let s=new Promise((a,c)=>{i.subscribe({complete:a,error:c})});n.push(s)}}let r=()=>{this.done=!0,this.resolve()};Promise.all(n).then(()=>{r()}).catch(o=>{this.reject(o)}),n.length===0&&r(),this.initialized=!0}static ɵfac=function(r){return new(r||e)};static ɵprov=it$2({token:e,factory:e.ɵfac})}return e})();function Fv(e){return Object.getPrototypeOf(e.prototype).constructor}function kf(e){let t=Fv(e.type),n=!0,r=[e];for(;t&&t!==Function.prototype&&t!==Object.prototype;){let o,i=Object.hasOwn(t,Wn$1)?t[Wn$1]:void 0,s=Object.hasOwn(t,Gn)?t[Gn]:void 0;if(_e(e))o=i??s;else{if(i)throw new I(903,!1);o=s}if(o){if(n){r.push(o);let c=e;c.inputs=Ks$1(e.inputs),c.declaredInputs=Ks$1(e.declaredInputs),c.outputs=Ks$1(e.outputs);let l=o.hostBindings;l&&Uv(e,l);let u=o.viewQuery,d=o.contentQueries;if(u&&Hv(e,u),d&&Bv(e,d),jv(e,o),vl(e.outputs,o.outputs),_e(o)&&o.data.animation){let p=e.data;p.animation=(p.animation||[]).concat(o.data.animation)}}let a=o.features;if(a)for(let c=0;c<a.length;c++){let l=a[c];l&&l.ngInherit&&l(e),l===kf&&(n=!1)}}t=Object.getPrototypeOf(t)}Vv(r)}function jv(e,t){for(let n in t.inputs){if(!Object.hasOwn(t.inputs,n)||Object.hasOwn(e.inputs,n))continue;let r=t.inputs[n];r!==void 0&&(e.inputs[n]=r,e.declaredInputs[n]=t.declaredInputs[n])}}function Vv(e){let t=0,n=null;for(let r=e.length-1;r>=0;r--){let o=e[r];o.hostVars=t+=o.hostVars,o.hostAttrs=pn$1(o.hostAttrs,n=pn$1(n,o.hostAttrs))}}function Ks$1(e){return e===Ke?{}:e===te$2?[]:e}function Hv(e,t){let n=e.viewQuery;n?e.viewQuery=(r,o)=>{t(r,o),n(r,o)}:e.viewQuery=t}function Bv(e,t){let n=e.contentQueries;n?e.contentQueries=(r,o,i)=>{t(r,o,i),n(r,o,i)}:e.contentQueries=t}function Uv(e,t){let n=e.hostBindings;n?e.hostBindings=(r,o)=>{t(r,o),n(r,o)}:e.hostBindings=t}function $v(e,t,n,r,o,i,s,a){if(n.firstCreatePass){e.mergedAttrs=pn$1(e.mergedAttrs,e.attrs);let u=e.tView=qa$1(2,e,o,i,s,n.directiveRegistry,n.pipeRegistry,null,n.schemas,n.consts,null);n.queries!==null&&(n.queries.template(n,e),u.queries=n.queries.embeddedTView(e))}a&&(e.flags|=a),ln$1(e,!1);let c=Wv(n,t,e,r);Co$2()&&Wa$1(n,t,c,e),hn$1(c,t);let l=of(c,t,c,e);t[r+V$2]=l,Qa$1(t,l),yv(l,e,t)}function Ko$2(e,t,n,r,o,i,s,a,c,l,u){let d=n+V$2,p;if(t.firstCreatePass){if(p=ui$1(t,d,4,s||null,a||null),l!=null){let f=Me$1(t.consts,l);p.localNames=[];for(let h=0;h<f.length;h+=2)p.localNames.push(f[h],-1)}}else p=t.data[d];return $v(p,e,t,n,r,o,i,c),l!=null&&Za$1(e,p,u),p}var Wv=Gv;function Gv(e,t,n,r){return _o$2(!0),t[O$2].createComment(``)}var qv=(()=>{class e{log(n){console.log(n)}warn(n){console.warn(n)}static ɵfac=function(r){return new(r||e)};static ɵprov=L({token:e,factory:e.ɵfac,providedIn:`platform`})}return e})();var Pf=new _(``);var Lf=new _(``);function Ff(){Bi$2(()=>{throw new I(600,``)})}var zv=10;var fi$1=(()=>{class e{_runningTick=!1;_destroyed=!1;_destroyListeners=[];_views=[];internalErrorHandler=g$1(Ot$2);afterRenderManager=g$1(Ba$1);zonelessEnabled=g$1(tr$2);rootEffectScheduler=g$1(xo$2);dirtyFlags=0;tracingSnapshot=null;allTestViews=new Set;autoDetectTestViews=new Set;includeAllTestViews=!1;afterTick=new ee$1;get allViews(){return[...(this.includeAllTestViews?this.allTestViews:this.autoDetectTestViews).keys(),...this._views]}get destroyed(){return this._destroyed}componentTypes=[];components=[];internalPendingTask=g$1(Rt);get isStable(){return this.internalPendingTask.hasPendingTasksObservable.pipe(oe$1(n=>!n))}constructor(){g$1(jt$2,{optional:!0})}whenStable(){let n;return new Promise(r=>{n=this.isStable.subscribe({next:o=>{o&&r()}})}).finally(()=>{n.unsubscribe()})}_injector=g$1(K$2);_rendererFactory=null;get injector(){return this._injector}bootstrap(n,r){return this.bootstrapImpl(n,r)}bootstrapImpl(n,r,o=De$2.NULL){return this._injector.get(ce$1).run(()=>{if(R$1(N$3.BootstrapComponentStart),!this._injector.get(ic).done)throw new I(405,``);let a=Ye(n),c=this._injector.get(yn),l=new mn$1(a,c);this.componentTypes.push(n);let{hostElement:u,directives:d,bindings:p}=Qv(r),f=u||l.selector,h=l.create(o,[],f,c.injector,d,p),v=h.location.nativeElement,C=h.injector.get(Pf,null);return C?.registerApplication(v),h.onDestroy(()=>{this.detachView(h.hostView),sr$2(this.components,h),C?.unregisterApplication(v)}),this._loadComponent(h),R$1(N$3.BootstrapComponentEnd,h),h})}tick(){this.zonelessEnabled||(this.dirtyFlags|=1),this._tick()}_tick(){R$1(N$3.ChangeDetectionStart),this.tracingSnapshot!==null?this.tracingSnapshot.run(ri$1.CHANGE_DETECTION,this.tickImpl):this.tickImpl()}tickImpl=()=>{if(this._runningTick)throw R$1(N$3.ChangeDetectionEnd),new I(101,!1);let n=m$2(null);try{this._runningTick=!0,this.synchronize()}finally{this._runningTick=!1,this.tracingSnapshot?.dispose(),this.tracingSnapshot=null,m$2(n),this.afterTick.next(),R$1(N$3.ChangeDetectionEnd)}};synchronize(){this._rendererFactory===null&&!this._injector.destroyed&&(this._rendererFactory=this._injector.get(pr$2,null,{optional:!0}));let n=0;for(;this.dirtyFlags!==0&&n++<zv;){R$1(N$3.ChangeDetectionSyncStart);try{this.synchronizeOnce()}finally{R$1(N$3.ChangeDetectionSyncEnd)}}}synchronizeOnce(){this.dirtyFlags&16&&(this.dirtyFlags&=-17,this.rootEffectScheduler.flush());let n=!1;if(this.dirtyFlags&7){let r=!!(this.dirtyFlags&1);this.dirtyFlags&=-8,this.dirtyFlags|=8;for(let{_lView:o}of this.allViews){if(!r&&!Jn$1(o))continue;ef(o,r&&!this.zonelessEnabled?0:1),n=!0}if(this.dirtyFlags&=-5,this.syncDirtyFlagsWithViews(),this.dirtyFlags&23)return}n||(this._rendererFactory?.begin?.(),this._rendererFactory?.end?.()),this.dirtyFlags&8&&(this.dirtyFlags&=-9,this.afterRenderManager.execute()),this.syncDirtyFlagsWithViews()}syncDirtyFlagsWithViews(){if(this.allViews.some(({_lView:n})=>Jn$1(n))){this.dirtyFlags|=2;return}else this.dirtyFlags&=-8}attachView(n){let r=n;this._views.push(r),r.attachToAppRef(this)}detachView(n){let r=n;sr$2(this._views,r),r.detachFromAppRef()}_loadComponent(n){this.attachView(n.hostView);try{this.tick()}catch(o){this.internalErrorHandler(o)}this.components.push(n),this._injector.get(Lf,[]).forEach(o=>o(n))}ngOnDestroy(){if(!this._destroyed)try{this._destroyListeners.forEach(n=>n()),this._views.slice().forEach(n=>n.destroy())}finally{this._destroyed=!0,this._views=[],this._destroyListeners=[]}}onDestroy(n){return this._destroyListeners.push(n),()=>sr$2(this._destroyListeners,n)}destroy(){if(this._destroyed)throw new I(406,!1);let n=this._injector;n.destroy&&!n.destroyed&&n.destroy()}get viewCount(){return this._views.length}static ɵfac=function(r){return new(r||e)};static ɵprov=it$2({token:e,factory:e.ɵfac})}return e})();function Qv(e){return e===void 0||typeof e==`string`||e instanceof Element?{hostElement:e}:e}function sr$2(e,t){let n=e.indexOf(t);n>-1&&e.splice(n,1)}function jf(e,t,n,r){let o=D();if(Se$1(o,At(),t)){U$2();fy(Xn$1(),o,e,t,n,r)}return jf}var _a$1=class{destroy(t){}updateValue(t,n){}swap(t,n){let r=Math.min(t,n),o=Math.max(t,n),i=this.detach(o);if(o-r>1){let s=this.detach(r);this.attach(r,i),this.attach(o,s)}else this.attach(r,i)}move(t,n){this.attach(n,this.detach(t))}};function Xs$1(e,t,n,r,o){return e===n&&Object.is(t,r)?1:Object.is(o(e,t),o(n,r))?-1:0}function Zv(e,t,n,r){let o,i,s=0,a=e.length-1;if(Array.isArray(t)){m$2(r);let l=t.length-1;for(m$2(null);s<=a&&s<=l;){let u=e.at(s),d=t[s],p=Xs$1(s,u,s,d,n);if(p!==0){p<0&&e.updateValue(s,d),s++;continue}let f=e.at(a),h=t[l],v=Xs$1(a,f,l,h,n);if(v!==0){v<0&&e.updateValue(a,h),a--,l--;continue}let C=n(s,u),T=n(a,f),re=n(s,d);if(Object.is(re,T)){let Be=n(l,h);Object.is(Be,C)?(e.swap(s,a),e.updateValue(a,h),l--,a--):e.move(a,s),e.updateValue(s,d),s++;continue}if(o??=new Xo$2,i??=Bu(e,s,a,n),Ma$1(e,o,s,re))e.updateValue(s,d),s++,a++;else if(i.has(re))o.set(C,e.detach(s)),a--;else{let Be=e.create(s,t[s]);e.attach(s,Be),s++,a++}}for(;s<=l;)Hu(e,o,n,s,t[s]),s++}else if(t!=null){m$2(r);let l=t[Symbol.iterator]();m$2(null);let u=l.next();for(;!u.done&&s<=a;){let d=e.at(s),p=u.value,f=Xs$1(s,d,s,p,n);if(f!==0)f<0&&e.updateValue(s,p),s++,u=l.next();else{o??=new Xo$2,i??=Bu(e,s,a,n);let h=n(s,p);if(Ma$1(e,o,s,h))e.updateValue(s,p),s++,a++,u=l.next();else if(!i.has(h))e.attach(s,e.create(s,p)),s++,a++,u=l.next();else{let v=n(s,d);o.set(v,e.detach(s)),a--}}}for(;!u.done;)Hu(e,o,n,e.length,u.value),u=l.next()}for(;s<=a;)e.destroy(e.detach(a--));o?.forEach(l=>{e.destroy(l)})}function Ma$1(e,t,n,r){return t!==void 0&&t.has(r)?(e.attach(n,t.get(r)),t.delete(r),!0):!1}function Hu(e,t,n,r,o){if(Ma$1(e,t,r,n(r,o)))e.updateValue(r,o);else{let i=e.create(r,o);e.attach(r,i)}}function Bu(e,t,n,r){let o=new Set;for(let i=t;i<=n;i++)o.add(r(i,e.at(i)));return o}var Xo$2=class{kvMap=new Map;_vMap=void 0;has(t){return this.kvMap.has(t)}delete(t){if(!this.has(t))return!1;let n=this.kvMap.get(t);return this._vMap!==void 0&&this._vMap.has(n)?(this.kvMap.set(t,this._vMap.get(n)),this._vMap.delete(n)):this.kvMap.delete(t),!0}get(t){return this.kvMap.get(t)}set(t,n){if(this.kvMap.has(t)){let r=this.kvMap.get(t);this._vMap===void 0&&(this._vMap=new Map);let o=this._vMap;for(;o.has(r);)r=o.get(r);o.set(r,n)}else this.kvMap.set(t,n)}forEach(t){for(let[n,r]of this.kvMap)if(t(r,n),this._vMap!==void 0){let o=this._vMap;for(;o.has(r);)r=o.get(r),t(r,n)}}};function Yv(e,t,n,r,o,i,s,a){st$2(`NgControlFlow`);let c=D(),l=U$2();return Ko$2(c,l,e,t,n,r,o,Me$1(l.consts,i),256,s,a),sc}function sc(e,t,n,r,o,i,s,a){st$2(`NgControlFlow`);let c=D(),l=U$2();return Ko$2(c,l,e,t,n,r,o,Me$1(l.consts,i),512,s,a),sc}function Jv(e,t){st$2(`NgControlFlow`);let n=D(),r=At(),o=n[r]!==pe$1?n[r]:-1,i=o!==-1?ei$1(n,V$2+o):void 0,s=0;if(Se$1(n,r,e)){let a=m$2(null);try{if(i!==void 0&&af(i,s),e!==-1){let c=V$2+e,l=ei$1(n,c),u=Aa$1(n[y$2],c),d=lf(l,u,n);li$1(l,ci(n,u,t,{dehydratedView:d}),s,lr$2(u,d))}}finally{m$2(a)}}else if(i!==void 0){let a=sf(i,s);a!==void 0&&(a[F]=t)}}var Na$1=class{lContainer;$implicit;$index;constructor(t,n,r){this.lContainer=t,this.$implicit=n,this.$index=r}get $count(){return this.lContainer.length-k}};function Kv(e,t){return t}var xa$1=class{hasEmptyBlock;trackByFn;liveCollection;constructor(t,n,r){this.hasEmptyBlock=t,this.trackByFn=n,this.liveCollection=r}};function Xv(e,t,n,r,o,i,s,a,c,l,u,d,p){st$2(`NgControlFlow`);let f=D(),h=U$2(),v=c!==void 0,C=D(),re=new xa$1(v,a?s.bind(C[ie$1][F]):s);C[V$2+e]=re,Ko$2(f,h,e+1,t,n,r,o,Me$1(h.consts,i),256),v&&Ko$2(f,h,e+2,c,l,u,d,Me$1(h.consts,p),512)}var Sa$1=class extends _a$1{lContainer;hostLView;templateTNode;operationsCounter=void 0;needsIndexUpdate=!1;constructor(t,n,r){super(),this.lContainer=t,this.hostLView=n,this.templateTNode=r}get length(){return this.lContainer.length-k}at(t){return this.getLView(t)[F].$implicit}attach(t,n){let r=n[on$1];this.needsIndexUpdate||=t!==this.length,li$1(this.lContainer,n,t,lr$2(this.templateTNode,r)),tE(this.lContainer,t)}detach(t){return this.needsIndexUpdate||=t!==this.length-1,nE(this.lContainer,t),rE(this.lContainer,t)}create(t,n){let r=ma$1(this.lContainer,this.templateTNode.tView.ssrId);return ci(this.hostLView,this.templateTNode,new Na$1(this.lContainer,n,t),{dehydratedView:r})}destroy(t){ii$1(t[y$2],t)}updateValue(t,n){this.getLView(t)[F].$implicit=n}reset(){this.needsIndexUpdate=!1}updateIndexes(){if(this.needsIndexUpdate)for(let t=0;t<this.length;t++)this.getLView(t)[F].$index=t}getLView(t){return oE(this.lContainer,t)}};function eE(e){let t=m$2(null),n=Ne$1();try{let r=D(),o=r[y$2],i=r[n],s=n+1,a=ei$1(r,s);if(i.liveCollection===void 0)i.liveCollection=new Sa$1(a,r,Aa$1(o,s));else i.liveCollection.reset();let c=i.liveCollection;if(Zv(c,e,i.trackByFn,t),c.updateIndexes(),i.hasEmptyBlock){let l=At(),u=c.length===0;if(Se$1(r,l,u)){let d=n+2,p=ei$1(r,d);if(u){let f=Aa$1(o,d),h=lf(p,f,r);li$1(p,ci(r,f,void 0,{dehydratedView:h}),0,lr$2(f,h))}else o.firstUpdatePass&&Ly(p),af(p,0)}}}finally{m$2(t)}}function ei$1(e,t){return e[t]}function tE(e,t){if(e.length<=k)return;let r=e[k+t],o=r?r[Ce$1]:void 0;if(r&&o&&o.detachedLeaveAnimationFns&&o.detachedLeaveAnimationFns.length>0){let i=r[Te$1];Rm(i,o),gn$1.delete(r[be$2]),o.detachedLeaveAnimationFns=void 0}}function nE(e,t){if(e.length<=k)return;let r=e[k+t],o=r?r[Ce$1]:void 0;o&&o.leave&&o.leave.size>0&&(o.detachedLeaveAnimationFns=[])}function rE(e,t){return dr$2(e,t)}function oE(e,t){return sf(e,t)}function Aa$1(e,t){return yo$2(e,t)}function Vf(e,t,n){let r=D();if(Se$1(r,At(),t)){U$2();sy(Xn$1(),r,e,t,r[O$2],n)}return Vf}function Uu(e,t,n,r,o){Ya$1(t,e,n,o?`class`:`style`,r)}function ti$1(e,t,n,r){let o=D(),i=o[y$2],s=e+V$2,a=i.firstCreatePass?yf(s,o,2,t,dy,$l(),n,r):i.data[s];if(je$2(a)){let c=o[ye$2].tracingService;if(c&&c.componentCreate){let l=i.data[a.directiveStart+a.componentOffset];return c.componentCreate(ff(l),()=>($u(e,t,o,a,r),ti$1))}}return $u(e,t,o,a,r),ti$1}function $u(e,t,n,r,o){if(zd(r,n,e,t,Uf),go$2(r)){let i=n[y$2];Gd(i,n,r),bd(i,r,n)}o!=null&&Za$1(n,r)}function ac(){let e=U$2(),n=Qd(Z());return e.firstCreatePass&&vf(e,n),ks$1(n)&&Ps$1(),Os$1(),n.classesWithoutHost!=null&&Ag(n)&&Uu(e,n,D(),n.classesWithoutHost,!0),n.stylesWithoutHost!=null&&Rg(n)&&Uu(e,n,D(),n.stylesWithoutHost,!1),ac}function Hf(e,t,n,r){return ti$1(e,t,n,r),ac(),Hf}function cc(e,t,n,r){let o=D(),i=o[y$2],s=e+V$2,a=i.firstCreatePass?tv(s,i,2,t,n,r):i.data[s];return zd(a,o,e,t,Uf),r!=null&&Za$1(o,a),cc}function lc(){return ks$1(Qd(Z()))&&Ps$1(),Os$1(),lc}function Bf(e,t,n,r){return cc(e,t,n,r),lc(),Bf}var Uf=(e,t,n,r,o)=>(_o$2(!0),Md(t[O$2],r,Us$1()));function iE(){return D()}function $f(e,t,n){let r=D();if(Se$1(r,At(),t)){U$2();qd(Xn$1(),r,e,t,r[O$2],n)}return $f}var rr$2=void 0;function sE(e){let t=Math.floor(Math.abs(e)),n=e.toString().replace(/^[^.]*\.?/,``).length;return t===1&&n===0?1:5}var aE=[`en`,[[`a`,`p`],[`AM`,`PM`]],[[`AM`,`PM`]],[[`S`,`M`,`T`,`W`,`T`,`F`,`S`],[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`],[`Sunday`,`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`],[`Su`,`Mo`,`Tu`,`We`,`Th`,`Fr`,`Sa`]],rr$2,[[`J`,`F`,`M`,`A`,`M`,`J`,`J`,`A`,`S`,`O`,`N`,`D`],[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`]],rr$2,[[`B`,`A`],[`BC`,`AD`],[`Before Christ`,`Anno Domini`]],0,[6,0],[`M/d/yy`,`MMM d, y`,`MMMM d, y`,`EEEE, MMMM d, y`],[`h:mm a`,`h:mm:ss a`,`h:mm:ss a z`,`h:mm:ss a zzzz`],[`{1}, {0}`,rr$2,rr$2,rr$2],[`.`,`,`,`;`,`%`,`+`,`-`,`E`,`×`,`‰`,`∞`,`NaN`,`:`],[`#,##0.###`,`#,##0%`,`¤#,##0.00`,`#E0`],`USD`,`$`,`US Dollar`,{},`ltr`,sE];var ea$1=Object.create(null);function cE(e){let t=uE(e),n=Wu(t);if(n)return n;let r=t.split(`-`)[0];if(n=Wu(r),n)return n;if(r===`en`)return aE;throw new I(701,!1)}function Wu(e){if(!(e in ea$1)){let t=Je$1.ng&&Je$1.ng.common&&Je$1.ng.common.locales&&Je$1.ng.common.locales[e];return t!==void 0&&(ea$1[e]=t),t}return ea$1[e]}var lE={LocaleId:0,DayPeriodsFormat:1,DayPeriodsStandalone:2,DaysFormat:3,DaysStandalone:4,MonthsFormat:5,MonthsStandalone:6,Eras:7,FirstDayOfWeek:8,WeekendRange:9,DateFormat:10,TimeFormat:11,DateTimeFormat:12,NumberSymbols:13,NumberFormats:14,CurrencyCode:15,CurrencySymbol:16,CurrencyName:17,Currencies:18,Directionality:19,PluralCase:20,ExtraData:21};function uE(e){return e.toLowerCase().replace(/_/g,`-`)}var Er$2=`en-US`;function Wf(e){typeof e==`string`&&e.toLowerCase().replace(/_/g,`-`)}function Gf(e,t,n){let r=D(),o=U$2(),i=Z();return fE(o,r,r[O$2],i,e,t,n),Gf}function qf(e,t,n){let r=D(),o=U$2(),i=Z();return(i.type&3||n)&&pf(i,o,r,n,r[O$2],e,t,Lo$2(i,r,t)),qf}function fE(e,t,n,r,o,i,s){let a=!0,c=null;if((r.type&3||s)&&(c??=Lo$2(r,t,i),pf(r,e,t,s,n,o,i,c)&&(a=!1)),a){let l=r.outputs?.[o],u=r.hostDirectiveOutputs?.[o];if(u&&u.length)for(let d=0;d<u.length;d+=2){let p=u[d],f=u[d+1];c??=Lo$2(r,t,i),Ou$1(r,t,p,f,o,c)}if(l&&l.length)for(let d of l)c??=Lo$2(r,t,i),Ou$1(r,t,d,o,o,c)}}function pE(e=1){return ou$1(e)}function zf(e,t,n){return wf(e,t,n),zf}function hE(e){let t=D(),n=U$2(),r=To$2();Kn$1(r+1);let o=nc(n,r);if(e.dirty&&Ll(t)===((o.metadata.flags&2)===2)){if(o.matches===null)e.reset([]);else{let i=bf(t,r);e.reset(i,dd),e.notifyOnChanges()}return!0}return!1}function gE(){return tc(D(),To$2())}function Qf(e,t,n,r){return _v(e,wf(t,n,r)),Qf}function mE(e=1){Kn$1(To$2()+e)}function Ao$2(e,t){return e<<17|t<<2}function Ft$1(e){return e>>17&32767}function yE(e){return(e&2)==2}function vE(e,t){return e&131071|t<<17}function Ra$1(e){return e|2}function vn(e){return(e&131068)>>2}function ta$1(e,t){return e&-131069|t<<2}function EE(e){return(e&1)===1}function Oa$1(e){return e|1}function IE(e,t,n,r,o,i){let s=i?t.classBindings:t.styleBindings,a=Ft$1(s),c=vn(s);e[r]=n;let l=!1,u;if(Array.isArray(n)){let d=n;u=d[1],(u===null||tn$1(d,u)>0)&&(l=!0)}else u=n;if(o)if(c!==0){let p=Ft$1(e[a+1]);e[r+1]=Ao$2(p,a),p!==0&&(e[p+1]=ta$1(e[p+1],r)),e[a+1]=vE(e[a+1],r)}else e[r+1]=Ao$2(a,0),a!==0&&(e[a+1]=ta$1(e[a+1],r)),a=r;else e[r+1]=Ao$2(c,0),a===0?a=r:e[c+1]=ta$1(e[c+1],r),c=r;l&&(e[r+1]=Ra$1(e[r+1])),Gu(e,u,r,!0),Gu(e,u,r,!1),DE(t,u,e,r,i),s=Ao$2(a,c),i?t.classBindings=s:t.styleBindings=s}function DE(e,t,n,r,o){let i=o?e.residualClasses:e.residualStyles;i!=null&&typeof t==`string`&&tn$1(i,t)>=0&&(n[r+1]=Oa$1(n[r+1]))}function Gu(e,t,n,r){let o=e[n+1],i=t===null,s=r?Ft$1(o):vn(o),a=!1;for(;s!==0&&(a===!1||i);){let c=e[s],l=e[s+1];TE(c,t)&&(a=!0,e[s+1]=r?Oa$1(l):Ra$1(l)),s=r?Ft$1(l):vn(l)}a&&(e[n+1]=r?Ra$1(o):Oa$1(o))}function TE(e,t){return e===null||t==null||(Array.isArray(e)?e[1]:e)===t?!0:Array.isArray(e)&&typeof t==`string`?tn$1(e,t)>=0:!1}function Zf(e,t,n){return Jf(e,t,n,!1),Zf}function Yf(e,t){return Jf(e,t,null,!0),Yf}function Jf(e,t,n,r){let o=D(),i=U$2(),s=Vs$1(2);if(i.firstUpdatePass&&bE(i,e,s,r),t!==pe$1&&Se$1(o,s,t)){let a=i.data[Ne$1()];xE(i,a,o,o[O$2],e,o[s+1]=SE(t,n),r,s)}}function wE(e,t){return t>=e.expandoStartIndex}function bE(e,t,n,r){let o=e.data;if(o[n+1]===null){let i=o[Ne$1()],s=wE(e,n);AE(i,r)&&t===null&&!s&&(t=!1),t=CE(o,i,t,r),IE(o,i,t,n,s,r)}}function CE(e,t,n,r){let o=eu$1(e),i=r?t.residualClasses:t.residualStyles;if(o===null)(r?t.classBindings:t.styleBindings)===0&&(n=na$1(null,e,t,n,r),n=gr$2(n,t.attrs,r),i=null);else{let s=t.directiveStylingLast;if(s===-1||e[s]!==o)if(n=na$1(o,e,t,n,r),i===null){let c=_E(e,t,r);c!==void 0&&Array.isArray(c)&&(c=na$1(null,e,t,c[1],r),c=gr$2(c,t.attrs,r),ME(e,t,r,c))}else i=NE(e,t,r)}return i!==void 0&&(r?t.residualClasses=i:t.residualStyles=i),n}function _E(e,t,n){let r=n?t.classBindings:t.styleBindings;if(vn(r)!==0)return e[Ft$1(r)]}function ME(e,t,n,r){let o=n?t.classBindings:t.styleBindings;e[Ft$1(o)]=r}function NE(e,t,n){let r,o=t.directiveEnd;for(let i=1+t.directiveStylingLast;i<o;i++){let s=e[i].hostAttrs;r=gr$2(r,s,n)}return gr$2(r,t.attrs,n)}function na$1(e,t,n,r,o){let i=null,s=n.directiveEnd,a=n.directiveStylingLast;for(a===-1?a=n.directiveStart:a++;a<s&&(i=t[a],r=gr$2(r,i.hostAttrs,o),i!==e);)a++;return e!==null&&(n.directiveStylingLast=a),r}function gr$2(e,t,n){let r=n?1:2,o=-1;if(t!==null)for(let i=0;i<t.length;i++){let s=t[i];typeof s==`number`?o=s:o===r&&(Array.isArray(e)||(e=e===void 0?[]:[``,e]),Ml(e,s,n?!0:t[++i]))}return e===void 0?null:e}function xE(e,t,n,r,o,i,s,a){if(!(t.type&3))return;let c=e.data,l=c[a+1];if(!ni$1(EE(l)?qu(c,t,n,o,vn(l),s):void 0)){ni$1(i)||yE(l)&&(i=qu(c,null,n,o,a,s));Jm(r,s,_s$1(Ne$1(),n),o,i)}}function qu(e,t,n,r,o,i){let s=t===null,a;for(;o>0;){let c=e[o],l=Array.isArray(c),u=l?c[1]:c,d=u===null,p=n[o+1];p===pe$1&&(p=d?te$2:void 0);let f=d?po$2(p,r):u===r?p:void 0;if(l&&!ni$1(f)&&(f=po$2(c,r)),ni$1(f)&&(a=f,s))return a;let h=e[o+1];o=s?Ft$1(h):vn(h)}if(t!==null){let c=i?t.residualClasses:t.residualStyles;c!=null&&(a=po$2(c,r))}return a}function ni$1(e){return e!==void 0}function SE(e,t){return e==null||e===``||(typeof t==`string`?e=cr$2(e)+t:typeof e==`object`&&(e=Un(cr$2(e)))),e}function AE(e,t){return(e.flags&(t?8:16))!==0}function RE(e,t=``){let n=D(),r=U$2(),o=e+V$2,i=r.firstCreatePass?ui$1(r,o,1,t,null):r.data[o],s=OE(r,n,i,t);n[o]=s,Co$2()&&Wa$1(r,n,s,i),ln$1(i,!1)}var OE=(e,t,n,r)=>(_o$2(!0),om(t[O$2],r));function Kf(e,t,n,r=``){return Se$1(e,At(),n)?t+en$1(n)+r:pe$1}function kE(e,t,n,r,o,i=``){let a=zo$2(e,Zl(),n,o);return Vs$1(2),a?t+en$1(n)+r+en$1(o)+i:pe$1}function Xf(e){return uc(``,e),Xf}function uc(e,t,n){let r=D(),o=Kf(r,e,t,n);return o!==pe$1&&tp(r,Ne$1(),o),uc}function ep(e,t,n,r,o){let i=D(),s=kE(i,e,t,n,r,o);return s!==pe$1&&tp(i,Ne$1(),s),ep}function tp(e,t,n){let r=_s$1(t,e);im(e[O$2],r,n)}function PE(e,t,n=``){return Kf(D(),e,t,n)}function zu(e,t,n){let r=U$2();r.firstCreatePass&&np(t,r.data,r.blueprint,_e(e),n)}function np(e,t,n,r,o){if(e=q$1(e),Array.isArray(e))for(let i=0;i<e.length;i++)np(e[i],t,n,r,o);else{let i=U$2(),s=D(),a=Z(),c=Tt(e)?e:q$1(e.provide),l=Ds$1(e),u=a.providerIndexes&1048575,d=a.directiveStart,p=a.providerIndexes>>20;if(Tt(e)||!e.multi){let f=new Pt$1(l,o,vr$2,null),h=oa$1(c,t,o?u:u+p,d);h===-1?(aa$1(Bo$2(a,s),i,c),ra$1(i,e,t.length),t.push(c),a.directiveStart++,a.directiveEnd++,o&&(a.providerIndexes+=1048576),n.push(f),s.push(f)):(n[h]=f,s[h]=f)}else{let f=oa$1(c,t,u+p,d),h=oa$1(c,t,u,u+p),v=f>=0&&n[f],C=h>=0&&n[h];if(o&&!C||!o&&!v){aa$1(Bo$2(a,s),i,c);let T=jE(o?FE:LE,n.length,o,r,l,e);!o&&C&&(n[h].providerFactory=T),ra$1(i,e,t.length,0),t.push(c),a.directiveStart++,a.directiveEnd++,o&&(a.providerIndexes+=1048576),n.push(T),s.push(T)}else{let T=rp(n[o?h:f],l,!o&&r);ra$1(i,e,f>-1?f:h,T)}!o&&r&&C&&n[h].componentProviders++}}}function ra$1(e,t,n,r){let o=Tt(t),i=Al(t);if(o||i){let c=(i?q$1(t.useClass):t).prototype.ngOnDestroy;if(c){let l=e.destroyHooks||(e.destroyHooks=[]);if(!o&&t.multi){let u=l.indexOf(n);u===-1?l.push(n,[r,c]):l[u+1].push(r,c)}else l.push(n,c)}}}function rp(e,t,n){return n&&e.componentProviders++,e.multi.push(t)-1}function oa$1(e,t,n,r){for(let o=n;o<r;o++)if(t[o]===e)return o;return-1}function LE(e,t,n,r,o){return ka$1(this.multi,[])}function FE(e,t,n,r,o){let i=this.multi,s;if(this.providerFactory){let a=this.providerFactory.componentProviders,c=ar$2(r,r[y$2],this.providerFactory.index,o);s=c.slice(0,a),ka$1(i,s);for(let l=a;l<c.length;l++)s.push(c[l])}else s=[],ka$1(i,s);return s}function ka$1(e,t){for(let n=0;n<e.length;n++){let r=e[n];t.push(r())}return t}function jE(e,t,n,r,o,i){let s=new Pt$1(e,n,vr$2,null);return s.multi=[],s.index=t,s.componentProviders=0,rp(s,o,r&&!n),s}function VE(e,t){return n=>{n.providersResolver=(r,o)=>zu(r,o?o(e):e,!1),t&&(n.viewProvidersResolver=(r,o)=>zu(r,o?o(t):t,!0))}}function HE(e,t,n){return op(D(),un$1(),e,t,n)}function BE(e,t,n,r){return ip(D(),un$1(),e,t,n,r)}function UE(e,t,n,r,o,i,s){return $E(D(),un$1(),e,t,n,r,o,i)}function dc(e,t){let n=e[t];return n===pe$1?void 0:n}function op(e,t,n,r,o,i){let s=t+n;return Se$1(e,s,o)?ec(e,s+1,i?r.call(i,o):r(o)):dc(e,s+1)}function ip(e,t,n,r,o,i,s){let a=t+n;return zo$2(e,a,o,i)?ec(e,a+2,s?r.call(s,o,i):r(o,i)):dc(e,a+2)}function $E(e,t,n,r,o,i,s,a,c){let l=t+n;return By(e,l,o,i,s,a)?ec(e,l+4,c?r.call(c,o,i,s,a):r(o,i,s,a)):dc(e,l+4)}function WE(e,t){let n=U$2(),r,o=e+V$2;n.firstCreatePass?(r=GE(t,n.pipeRegistry),n.data[o]=r,r.onDestroy&&(n.destroyHooks??=[]).push(o,r.onDestroy)):r=n.data[o];let i=r.factory||(r.factory=Ze(r.type,!0)),a=J(vr$2);try{let c=Ho$2(!1),l=i();return Ho$2(c),Ns$1(n,D(),o,l),l}finally{J(a)}}function GE(e,t){if(t)for(let n=t.length-1;n>=0;n--){let r=t[n];if(e===r.name)return r}}function qE(e,t,n){let r=e+V$2,o=D(),i=Ms$1(o,r);return sp(o,r)?op(o,un$1(),t,i.transform,n,i):i.transform(n)}function zE(e,t,n,r){let o=e+V$2,i=D(),s=Ms$1(i,o);return sp(i,o)?ip(i,un$1(),t,s.transform,n,r,s):s.transform(n,r)}function sp(e,t){return e[y$2].data[t].pure}var ap=(()=>{class e{applicationErrorHandler=g$1(Ot$2);appRef=g$1(fi$1);taskService=g$1(Rt);ngZone=g$1(ce$1);zonelessEnabled=g$1(tr$2);tracing=g$1(jt$2,{optional:!0});zoneIsDefined=typeof Zone<`u`&&!!Zone.root.run;schedulerTickApplyArgs=[{data:{__scheduler_tick__:!0}}];subscriptions=new W$1;angularZoneId=this.zoneIsDefined?this.ngZone._inner?.get(Hn):null;scheduleInRootZone=!this.zonelessEnabled&&this.zoneIsDefined&&(g$1(zs$1,{optional:!0})??!1);cancelScheduledCallback=null;useMicrotaskScheduler=!1;runningTick=!1;pendingRenderTaskId=null;constructor(){this.subscriptions.add(this.appRef.afterTick.subscribe(()=>{let n=this.taskService.add();if(!this.runningTick&&(this.cleanup(),!this.zonelessEnabled||this.appRef.includeAllTestViews)){this.taskService.remove(n);return}this.switchToMicrotaskScheduler(),this.taskService.remove(n)})),this.subscriptions.add(this.ngZone.onUnstable.subscribe(()=>{this.runningTick||this.cleanup()}))}switchToMicrotaskScheduler(){this.ngZone.runOutsideAngular(()=>{let n=this.taskService.add();this.useMicrotaskScheduler=!0,queueMicrotask(()=>{this.useMicrotaskScheduler=!1,this.taskService.remove(n)})})}notify(n){if(!this.zonelessEnabled&&n===5)return;switch(n){case 0:case 2:this.appRef.dirtyFlags|=2;break;case 3:case 4:case 5:case 1:this.appRef.dirtyFlags|=4;break;case 6:this.appRef.dirtyFlags|=2;break;case 12:this.appRef.dirtyFlags|=16;break;case 13:this.appRef.dirtyFlags|=2;break;case 11:break;default:this.appRef.dirtyFlags|=8}if(this.appRef.tracingSnapshot=this.tracing?.snapshot(this.appRef.tracingSnapshot)??null,!this.shouldScheduleTick())return;let r=this.useMicrotaskScheduler?cu$1:Ws$1;this.pendingRenderTaskId=this.taskService.add(),this.scheduleInRootZone?this.cancelScheduledCallback=Zone.root.run(()=>r(()=>this.tick())):this.cancelScheduledCallback=this.ngZone.runOutsideAngular(()=>r(()=>this.tick()))}shouldScheduleTick(){return!(this.appRef.destroyed||this.pendingRenderTaskId!==null||this.runningTick||this.appRef._runningTick||!this.zonelessEnabled&&this.zoneIsDefined&&Zone.current.get(Hn+this.angularZoneId))}tick(){if(this.runningTick||this.appRef.destroyed)return;if(this.appRef.dirtyFlags===0){this.cleanup();return}!this.zonelessEnabled&&this.appRef.dirtyFlags&7&&(this.appRef.dirtyFlags|=1);let n=this.taskService.add();try{this.ngZone.run(()=>{this.runningTick=!0,this.appRef._tick()},void 0,this.schedulerTickApplyArgs)}catch(r){this.applicationErrorHandler(r)}finally{this.taskService.remove(n),this.cleanup()}}ngOnDestroy(){this.subscriptions.unsubscribe(),this.cleanup()}cleanup(){if(this.runningTick=!1,this.cancelScheduledCallback?.(),this.cancelScheduledCallback=null,this.pendingRenderTaskId!==null){let n=this.pendingRenderTaskId;this.pendingRenderTaskId=null,this.taskService.remove(n)}}static ɵfac=function(r){return new(r||e)};static ɵprov=it$2({token:e,factory:e.ɵfac})}return e})();function QE(){return st$2(`NgZoneless`),nn$1([...fc(),[]])}function fc(){return[{provide:Le$2,useExisting:ap},{provide:ce$1,useClass:Bn},{provide:tr$2,useValue:!0}]}var ZE=(()=>{class e{compileModuleSync(n){return new Jo$2(n)}compileModuleAsync(n){return Promise.resolve(this.compileModuleSync(n))}clearCache(){}clearCacheFor(n){}getModuleId(n){}static ɵfac=function(r){return new(r||e)};static ɵprov=it$2({token:e,factory:e.ɵfac})}return e})();function YE(){return typeof $localize<`u`&&$localize.locale||Er$2}var pc=new _(``,{factory:()=>g$1(pc,{optional:!0,skipSelf:!0})||YE()});var pi$2=class{destroyed=!1;listeners=null;errorHandler=g$1(Pe$2,{optional:!0});isEmitting=!1;hasNullListeners=!1;destroyRef=g$1(ae$2);constructor(){this.destroyRef.onDestroy(()=>{this.destroyed=!0,this.listeners=null})}subscribe(t){if(this.destroyed)throw new I(953,!1);return(this.listeners??=[]).push(t),{unsubscribe:()=>{let n=this.listeners?this.listeners.indexOf(t):-1;n>-1&&(this.isEmitting?(this.hasNullListeners=!0,this.listeners[n]=null):this.listeners.splice(n,1))}}}emit(t){if(this.destroyed){console.warn(Xt$2(953,!1));return}if(this.listeners===null)return;this.isEmitting=!0;let n=m$2(null);try{for(let r of this.listeners)try{r!==null&&r(t)}catch(o){this.errorHandler?.handleError(o)}}finally{this.hasNullListeners&&(this.hasNullListeners=!1,this.listeners&&JE(this.listeners)),m$2(n),this.isEmitting=!1}}};function JE(e){let t=e.length-1;for(;t>-1;)e[t]===null&&e.splice(t,1),t--}function KE(e,t){return kn(e,t?.equal)}function Ir$2(e){return fl(e)}(class e extends Error{_brand;constructor(t){super(t)}static IDLE=new e(`IDLE`);static LOADING=new e(`LOADING`)});var XE=e=>e;function eI(e,t){if(typeof e==`function`)return lp(qi$1(e,XE,t?.equal),t?.debugName,t?.set);else return lp(qi$1(e.source,e.computation,e.equal),e.debugName,e.set)}function lp(e,t,n){let r=e[H],o=e;if(n!==void 0){let i=s=>zi$2(r,s);o.set=s=>n(s,i),o.update=s=>n(s(Ir$2(e)),i)}else o.set=i=>zi$2(r,i),o.update=i=>dl(r,i);return o.asReadonly=No$2.bind(e),o}var pp=Symbol(`InputSignalNode#UNSET`);var tI=$(P$1({},Kr$1),{transformFn:void 0,applyValueToInputSignal(e,t){Et(e,t)}});function hp(e,t){let n=Object.create(tI);n.value=e,n.transformFn=t?.transform;function r(){if(gt$1(n),n.value===pp)throw new I(-950,null);return n.value}return r[H]=n,r}var up=class{attributeName;constructor(t){this.attributeName=t}__NG_ELEMENT_ID__=()=>ud(this.attributeName);toString(){return`HostAttributeToken ${this.attributeName}`}};function Qk(e){return nI(e)?e.default:e}function nI(e){return e&&typeof e==`object`&&`default`in e}function Zk(e){return new pi$2}function dp(e,t){return hp(e,t)}function rI(e){return hp(pp,e)}var Yk=(dp.required=rI,dp);function fp(e,t){return _f(t)}function oI(e,t){return Mf(t)}var Jk=(fp.required=oI,fp);var Xk=(()=>{class e{static __NG_ELEMENT_ID__=sI}return e})();function sI(e){return aI(Z(),D(),(e&16)===16)}function aI(e,t,n){if(je$2(e)&&!n){let r=fe$2(e.index,t);return new ot$2(r,r)}else if(e.type&175){let r=t[ie$1];return new ot$2(r,t)}return null}var hc=new _(``);var cI=new _(``);function Dr$1(e){return!e.moduleRef}function lI(e){let t=Dr$1(e)?e.r3Injector:e.moduleRef.injector,n=t.get(ce$1);return n.run(()=>{Dr$1(e)?e.r3Injector.resolveInjectorInitializers():e.moduleRef.resolveInjectorInitializers();let r=t.get(Ot$2),o;if(n.runOutsideAngular(()=>{o=n.onError.subscribe({next:r})}),Dr$1(e)){let i=()=>t.destroy(),s=e.platformInjector.get(hc);s.add(i),t.onDestroy(()=>{o.unsubscribe(),s.delete(i)})}else{let i=()=>e.moduleRef.destroy(),s=e.platformInjector.get(hc);s.add(i),e.moduleRef.onDestroy(()=>{sr$2(e.allPlatformModules,e.moduleRef),o.unsubscribe(),s.delete(i)})}return dI(r,n,()=>{let i=t.get(Rt),s=i.add(),a=t.get(ic);return a.runInitializers(),a.donePromise.then(()=>{if(Wf(t.get(pc,Er$2)||Er$2),!t.get(cI,!0))return Dr$1(e)?t.get(fi$1):(e.allPlatformModules.push(e.moduleRef),e.moduleRef);if(Dr$1(e)){let u=t.get(fi$1);return e.rootComponent!==void 0&&u.bootstrap(e.rootComponent),u}else return uI?.(e.moduleRef,e.allPlatformModules),e.moduleRef}).finally(()=>{i.remove(s)})})})}var uI;function dI(e,t,n){try{let r=n();return rc(r)?r.catch(o=>{throw t.runOutsideAngular(()=>e(o)),o}):r}catch(r){throw t.runOutsideAngular(()=>e(r)),r}}var hi$1=null;function fI(e=[],t){return De$2.create({name:t,providers:[{provide:Is$1,useValue:`platform`},{provide:hc,useValue:new Set([()=>hi$1=null])},...e]})}function pI(e=[]){if(hi$1)return hi$1;let t=fI(e);return hi$1=t,Ff(),hI(t),t}function hI(e){let t=e.get(fu$1,null);rn$1(e,()=>{t?.forEach(n=>n())})}function eP(e){let{rootComponent:t,appProviders:n,platformProviders:r,platformRef:o}=e;R$1(N$3.BootstrapApplicationStart);try{let i=o?.injector??pI(r);return lI({r3Injector:new hr$2({providers:[fc(),uu$1,...n||[]],parent:i,debugName:``,runEnvironmentInitializers:!1}).injector,platformInjector:i,rootComponent:t})}catch(i){return Promise.reject(i)}finally{R$1(N$3.BootstrapApplicationEnd)}}function tP(e){return typeof e==`boolean`?e:e!=null&&e!==`false`}function nP(e){let t=Ye(e);if(!t)return null;let n=new mn$1(t);return{get selector(){return n.selector},get type(){return n.componentType},get inputs(){return n.inputs},get outputs(){return n.outputs},get ngContentSelectors(){return n.ngContentSelectors},get isStandalone(){return t.standalone},get isSignal(){return t.signals}}}function mp(e,t){t=encodeURIComponent(t);for(let n of e.split(`;`)){let r=n.indexOf(`=`),[o,i]=r==-1?[n,``]:[n.slice(0,r),n.slice(r+1)];if(o.trim()!==t)continue;let s=i;try{s=decodeURIComponent(i)}catch{}return s.length>1&&s[0]===`"`&&s[s.length-1]===`"`&&(s=s.slice(1,-1)),s}return null}var vp=null;function gc(){return vp}function lP(e){vp??=e}var yp=class{};var mc=(()=>{class e{historyGo(n){throw new Error(``)}static ɵfac=function(r){return new(r||e)};static ɵprov=L({token:e,factory:()=>g$1(gI),providedIn:`platform`})}return e})();var gI=(()=>{class e extends mc{_location;_history;_doc=g$1(nt$2);constructor(){super(),this._location=window.location,this._history=window.history}getBaseHrefFromDOM(){return gc().getBaseHref(this._doc)}onPopState(n){let r=gc().getGlobalEventTarget(this._doc,`window`);return r.addEventListener(`popstate`,n,!1),()=>r.removeEventListener(`popstate`,n)}onHashChange(n){let r=gc().getGlobalEventTarget(this._doc,`window`);return r.addEventListener(`hashchange`,n,!1),()=>r.removeEventListener(`hashchange`,n)}get href(){return this._location.href}get protocol(){return this._location.protocol}get hostname(){return this._location.hostname}get port(){return this._location.port}get pathname(){return this._location.pathname}get search(){return this._location.search}get hash(){return this._location.hash}set pathname(n){this._location.pathname=n}pushState(n,r,o){this._history.pushState(n,r,o)}replaceState(n,r,o){this._history.replaceState(n,r,o)}forward(){this._history.forward()}back(){this._history.back()}historyGo(n=0){this._history.go(n)}getState(){return this._history.state}static ɵfac=function(r){return new(r||e)};static ɵprov=L({token:e,factory:()=>new e,providedIn:`platform`})}return e})();var He$2=class e{headers;normalizedNames=new Map;lazyInit;lazyUpdate=null;constructor(t){t?typeof t==`string`?this.lazyInit=()=>{this.headers=new Map,t.split(`
`).forEach(n=>{let r=n.indexOf(`:`);if(r>0){let o=n.slice(0,r),i=n.slice(r+1).trim();this.addHeaderEntry(o,i)}})}:typeof Headers<`u`&&t instanceof Headers?(this.headers=new Map,t.forEach((n,r)=>{this.addHeaderEntry(r,n)})):this.lazyInit=()=>{this.headers=new Map,Object.entries(t).forEach(([n,r])=>{this.setHeaderEntries(n,r)})}:this.headers=new Map}has(t){return this.init(),this.headers.has(t.toLowerCase())}get(t){this.init();let n=this.headers.get(t.toLowerCase());return n&&n.length>0?n[0]:null}keys(){return this.init(),Array.from(this.normalizedNames.values())}getAll(t){return this.init(),this.headers.get(t.toLowerCase())||null}append(t,n){return this.clone({name:t,value:n,op:`a`})}set(t,n){return this.clone({name:t,value:n,op:`s`})}delete(t,n){return this.clone({name:t,value:n,op:`d`})}maybeSetNormalizedName(t,n){this.normalizedNames.has(n)||this.normalizedNames.set(n,t)}init(){this.lazyInit&&(this.lazyInit instanceof e?this.copyFrom(this.lazyInit):this.lazyInit(),this.lazyInit=null,this.lazyUpdate&&(this.lazyUpdate.forEach(t=>this.applyUpdate(t)),this.lazyUpdate=null))}copyFrom(t){t.init();for(let[n,r]of t.headers.entries())this.headers.set(n,r),this.normalizedNames.set(n,t.normalizedNames.get(n))}clone(t){let n=new e;return n.lazyInit=this.lazyInit&&this.lazyInit instanceof e?this.lazyInit:this,n.lazyUpdate=(this.lazyUpdate||[]).concat([t]),n}applyUpdate(t){let n=t.name.toLowerCase();switch(t.op){case`a`:case`s`:let r=t.value;if(typeof r==`string`&&(r=[r]),r.length===0)return;this.maybeSetNormalizedName(t.name,n);let o=t.op===`a`?(this.headers.get(n)||[]).slice():[];o.push(...r),this.headers.set(n,o);break;case`d`:let i=t.value;if(i===void 0)this.headers.delete(n),this.normalizedNames.delete(n);else{let s=Array.isArray(i)?i:[i],a=this.headers.get(n);if(!a)return;a=a.filter(c=>s.indexOf(c)===-1),a.length===0?(this.headers.delete(n),this.normalizedNames.delete(n)):this.headers.set(n,a)}break}}addHeaderEntry(t,n){let r=t.toLowerCase();this.maybeSetNormalizedName(t,r),this.headers.has(r)?this.headers.get(r).push(n):this.headers.set(r,[n])}setHeaderEntries(t,n){let r=(Array.isArray(n)?n:[n]).map(i=>i.toString()),o=t.toLowerCase();this.headers.set(o,r),this.maybeSetNormalizedName(t,o)}forEach(t){this.init(),Array.from(this.normalizedNames.keys()).forEach(n=>t(this.normalizedNames.get(n),this.headers.get(n)))}};var mi$2=class{map=new Map;set(t,n){return this.map.set(t,n),this}get(t){return this.map.has(t)||this.map.set(t,t.defaultValue()),this.map.get(t)}delete(t){return this.map.delete(t),this}has(t){return this.map.has(t)}keys(){return this.map.keys()}};var yi$2=class{encodeKey(t){return Ep(t)}encodeValue(t){return Ep(t)}decodeKey(t){return decodeURIComponent(t)}decodeValue(t){return decodeURIComponent(t)}};function mI(e,t){let n=new Map;return e.length>0&&e.replace(/^\?/,``).split(`&`).forEach(o=>{let i=o.indexOf(`=`),[s,a]=i==-1?[t.decodeKey(o),``]:[t.decodeKey(o.slice(0,i)),t.decodeValue(o.slice(i+1))],c=n.get(s)||[];c.push(a),n.set(s,c)}),n}var yI=/%(\d[a-f0-9])/gi;var vI={40:`@`,"3A":`:`,24:`$`,"2C":`,`,"3B":`;`,"3D":`=`,"3F":`?`,"2F":`/`};function Ep(e){return encodeURIComponent(e).replace(yI,(t,n)=>vI[n]??t)}function gi$1(e){return`${e}`}var Ve$2=class e{map;encoder;updates=null;cloneFrom=null;constructor(t={}){if(this.encoder=t.encoder||new yi$2,t.fromString){if(t.fromObject)throw new I(2805,!1);this.map=mI(t.fromString,this.encoder)}else t.fromObject?(this.map=new Map,Object.keys(t.fromObject).forEach(n=>{let r=t.fromObject[n],o=Array.isArray(r)?r.map(gi$1):[gi$1(r)];this.map.set(n,o)})):this.map=null}has(t){return this.init(),this.map.has(t)}get(t){this.init();let n=this.map.get(t);return n?n[0]:null}getAll(t){return this.init(),this.map.get(t)||null}keys(){return this.init(),Array.from(this.map.keys())}append(t,n){return this.clone({param:t,value:n,op:`a`})}appendAll(t){let n=[];return Object.keys(t).forEach(r=>{let o=t[r];Array.isArray(o)?o.forEach(i=>{n.push({param:r,value:i,op:`a`})}):n.push({param:r,value:o,op:`a`})}),this.clone(n)}set(t,n){return this.clone({param:t,value:n,op:`s`})}delete(t,n){return this.clone({param:t,value:n,op:`d`})}toString(){return this.init(),this.keys().map(t=>{let n=this.encoder.encodeKey(t);return this.map.get(t).map(r=>n+`=`+this.encoder.encodeValue(r)).join(`&`)}).filter(t=>t!==``).join(`&`)}clone(t){let n=new e({encoder:this.encoder});return n.cloneFrom=this.cloneFrom||this,n.updates=(this.updates||[]).concat(t),n}init(){if(this.map===null&&(this.map=new Map),this.cloneFrom!==null){this.cloneFrom.init();for(let[t,n]of this.cloneFrom.map.entries())this.map.set(t,n);this.updates.forEach(t=>{switch(t.op){case`a`:case`s`:let n=t.op===`a`?(this.map.get(t.param)||[]).slice():[];n.push(gi$1(t.value)),this.map.set(t.param,n);break;case`d`:if(t.value!==void 0){let r=(this.map.get(t.param)||[]).slice(),o=r.indexOf(gi$1(t.value));o!==-1&&r.splice(o,1),r.length>0?this.map.set(t.param,r):this.map.delete(t.param)}else{this.map.delete(t.param);break}}}),this.cloneFrom=this.updates=null}}};function EI(e){switch(e){case`DELETE`:case`GET`:case`HEAD`:case`OPTIONS`:case`JSONP`:return!1;default:return!0}}function Ip(e){return typeof ArrayBuffer<`u`&&e instanceof ArrayBuffer}function Dp(e){return typeof Blob<`u`&&e instanceof Blob}function Tp(e){return typeof FormData<`u`&&e instanceof FormData}function II(e){return typeof URLSearchParams<`u`&&e instanceof URLSearchParams}var yc=`Content-Type`;var wp=`Accept`;var _p=`text/plain`;var Mp=`application/json`;var DI=`${Mp}, ${_p}, */*`;var In=class e{url;body=null;headers;context;reportProgress=!1;reportUploadProgress=!1;reportDownloadProgress=!1;withCredentials=!1;credentials;keepalive=!1;cache;priority;mode;redirect;referrer;integrity;referrerPolicy;responseType=`json`;method;params;urlWithParams;transferCache;timeout;constructor(t,n,r,o){this.url=n,this.method=t.toUpperCase();let i;if(EI(this.method)||o?(this.body=r!==void 0?r:null,i=o):i=r,i){if(this.reportProgress=!!i.reportProgress,this.reportUploadProgress=!!i.reportUploadProgress,this.reportDownloadProgress=!!i.reportDownloadProgress,this.withCredentials=!!i.withCredentials,this.keepalive=!!i.keepalive,i.responseType&&(this.responseType=i.responseType),i.headers&&(this.headers=i.headers),i.context&&(this.context=i.context),i.params&&(this.params=i.params),i.priority&&(this.priority=i.priority),i.cache&&(this.cache=i.cache),i.credentials&&(this.credentials=i.credentials),typeof i.timeout==`number`){if(i.timeout<1||!Number.isInteger(i.timeout))throw new I(2822,``);this.timeout=i.timeout}i.mode&&(this.mode=i.mode),i.redirect&&(this.redirect=i.redirect),i.integrity&&(this.integrity=i.integrity),i.referrer!==void 0&&(this.referrer=i.referrer),i.referrerPolicy&&(this.referrerPolicy=i.referrerPolicy),this.transferCache=i.transferCache}if(this.headers??=new He$2,this.context??=new mi$2,!this.params)this.params=new Ve$2,this.urlWithParams=n;else{let s=this.params.toString();if(s.length===0)this.urlWithParams=n;else{let a=n,c=``,l=n.indexOf(`#`);l!==-1&&(c=n.substring(l),a=n.substring(0,l));let u=a.indexOf(`?`),d=u===-1?`?`:u<a.length-1?`&`:``;this.urlWithParams=a+d+s+c}}}serializeBody(){return this.body===null?null:typeof this.body==`string`||Ip(this.body)||Dp(this.body)||Tp(this.body)||II(this.body)?this.body:this.body instanceof Ve$2?this.body.toString():typeof this.body==`object`||typeof this.body==`boolean`||Array.isArray(this.body)?JSON.stringify(this.body):this.body.toString()}detectContentTypeHeader(){return this.body===null||Tp(this.body)?null:Dp(this.body)?this.body.type||null:Ip(this.body)?null:typeof this.body==`string`?_p:this.body instanceof Ve$2?`application/x-www-form-urlencoded;charset=UTF-8`:typeof this.body==`object`||typeof this.body==`number`||typeof this.body==`boolean`?Mp:null}clone(t={}){let n=t.method||this.method,r=t.url||this.url,o=t.responseType||this.responseType,i=t.keepalive??this.keepalive,s=t.priority||this.priority,a=t.cache||this.cache,c=t.mode||this.mode,l=t.redirect||this.redirect,u=t.credentials||this.credentials,d=t.referrer??this.referrer,p=t.integrity||this.integrity,f=t.referrerPolicy||this.referrerPolicy,h=t.transferCache??this.transferCache,v=t.timeout??this.timeout,C=t.body!==void 0?t.body:this.body,T=t.withCredentials??this.withCredentials,re=t.reportProgress??this.reportProgress,Be=t.reportUploadProgress??this.reportUploadProgress,Tn=t.reportDownloadProgress??this.reportDownloadProgress,Ue=t.headers||this.headers,wn=t.params||this.params,bn=t.context??this.context;return t.setHeaders!==void 0&&(Ue=Object.keys(t.setHeaders).reduce((Bt,$e)=>Bt.set($e,t.setHeaders[$e]),Ue)),t.setParams&&(wn=Object.keys(t.setParams).reduce((Bt,$e)=>Bt.set($e,t.setParams[$e]),wn)),new e(n,r,C,{params:wn,headers:Ue,context:bn,reportProgress:re,reportUploadProgress:Be,reportDownloadProgress:Tn,responseType:o,withCredentials:T,transferCache:h,keepalive:i,cache:a,priority:s,timeout:v,mode:c,redirect:l,credentials:u,referrer:d,integrity:p,referrerPolicy:f})}};var Ht$2=(function(e){return e[e.Sent=0]=`Sent`,e[e.UploadProgress=1]=`UploadProgress`,e[e.ResponseHeader=2]=`ResponseHeader`,e[e.DownloadProgress=3]=`DownloadProgress`,e[e.Response=4]=`Response`,e[e.User=5]=`User`,e})(Ht$2||{});var Dn=class{headers;status;statusText;url;ok;type;redirected;responseType;constructor(t,n=200,r=`OK`){this.headers=t.headers||new He$2,this.status=t.status!==void 0?t.status:n,this.statusText=t.statusText||r,this.url=t.url||null,this.redirected=t.redirected,this.responseType=t.responseType,this.ok=this.status>=200&&this.status<300}};var vi$2=class e extends Dn{constructor(t={}){super(t)}type=Ht$2.ResponseHeader;clone(t={}){return new e({headers:t.headers||this.headers,status:t.status!==void 0?t.status:this.status,statusText:t.statusText||this.statusText,url:t.url||this.url||void 0})}};var Tr$2=class e extends Dn{body;constructor(t={}){super(t),this.body=t.body!==void 0?t.body:null}type=Ht$2.Response;clone(t={}){return new e({body:t.body!==void 0?t.body:this.body,headers:t.headers||this.headers,status:t.status!==void 0?t.status:this.status,statusText:t.statusText||this.statusText,url:t.url||this.url||void 0,redirected:t.redirected??this.redirected,responseType:t.responseType??this.responseType})}};var Vt$2=class extends Dn{name=`HttpErrorResponse`;message;error;ok=!1;constructor(t){super(t,0,`Unknown Error`),this.status>=200&&this.status<300?this.message=`Http failure during parsing for ${t.url||`(unknown url)`}`:this.message=`Http failure response for ${t.url||`(unknown url)`}: ${t.status} ${t.statusText}`,this.error=t.error||null}};var TI=200;var wI=/^\)\]\}',?\n/;var Np=new _(``,{factory:()=>null});var Ei$2=(()=>{class e{fetchImpl=g$1(Ec,{optional:!0})?.fetch??((...n)=>globalThis.fetch(...n));ngZone=g$1(ce$1);destroyRef=g$1(ae$2);maxResponseSize=g$1(Np);handle(n){return new M$2(r=>{let o=new AbortController,i=!1,s={next:c=>{c.type===Ht$2.Response&&(i=!0),r.next(c)},error:c=>{i=!0,r.error(c)},complete:()=>{i=!0,r.complete()}};this.doRequest(n,o.signal,s).then(Ic,c=>s.error(new Vt$2({error:c})));let a;return n.timeout&&(a=this.ngZone.runOutsideAngular(()=>setTimeout(()=>{o.signal.aborted||o.abort(new DOMException(`signal timed out`,`TimeoutError`))},n.timeout))),()=>{a!==void 0&&clearTimeout(a),!i&&!o.signal.aborted&&o.abort()}})}async doRequest(n,r,o){let i=this.createRequestInit(n),s;try{let C=this.ngZone.runOutsideAngular(()=>this.fetchImpl(n.urlWithParams,P$1({signal:r},i)));bI(C),o.next({type:Ht$2.Sent}),s=await C}catch(C){o.error(new Vt$2({error:C,status:C.status??0,statusText:C.statusText,url:n.urlWithParams,headers:C.headers}));return}let a=new He$2(s.headers),c=s.statusText,l=s.url||n.urlWithParams,u=s.status,d=null,p=n.reportProgress||n.reportDownloadProgress;if(p&&o.next(new vi$2({headers:a,status:u,statusText:c,url:l})),s.body){let C=s.headers.get(yc)??``,T=s.headers.get(`content-length`),re=T!==null?Number(T):NaN;this.maxResponseSize!==null&&Number.isFinite(re)&&re>this.maxResponseSize&&(await s.body.cancel(),bp(this.maxResponseSize));let Be=[],Tn=s.body.getReader(),Ue=0,wn,bn,Bt=typeof Zone<`u`&&Zone.current,$e=!1;if(await this.ngZone.runOutsideAngular(async()=>{for(;;){if(this.destroyRef.destroyed){await Tn.cancel(),$e=!0;break}let{done:Ti,value:wi}=await Tn.read();if(Ti)break;if(Be.push(wi),Ue+=wi.length,this.maxResponseSize!==null&&Ue>this.maxResponseSize&&(await Tn.cancel(),bp(this.maxResponseSize)),p){bn=n.responseType===`text`?(bn??``)+(wn??=Cp(C)).decode(wi,{stream:!0}):void 0;let Cc=()=>o.next({type:Ht$2.DownloadProgress,total:Number.isFinite(re)?re:void 0,loaded:Ue,partialText:bn});Bt?Bt.run(Cc):Cc()}}}),$e){o.complete();return}let Pp=this.concatChunks(Be,Ue);try{d=this.parseBody(n,Pp,C,u)}catch(Ti){o.error(new Vt$2({error:Ti,headers:new He$2(s.headers),status:s.status,statusText:s.statusText,url:s.url||n.urlWithParams}));return}}u===0&&(u=d?TI:0);let f=u>=200&&u<300,h=s.redirected,v=s.type;f?(o.next(new Tr$2({body:d,headers:a,status:u,statusText:c,url:l,redirected:h,responseType:v})),o.complete()):o.error(new Vt$2({error:d,headers:a,status:u,statusText:c,url:l,redirected:h,responseType:v}))}parseBody(n,r,o,i){switch(n.responseType){case`json`:let s=new TextDecoder().decode(r).replace(wI,``);if(s===``)return null;try{return JSON.parse(s)}catch(a){if(i<200||i>=300)return s;throw a}case`text`:return Cp(o).decode(r);case`blob`:return new Blob([r],{type:o});case`arraybuffer`:return r.buffer}}createRequestInit(n){if(n.reportUploadProgress)throw new I(2824,!1);let r={},o;if(o=n.credentials,n.withCredentials&&(o=`include`),n.headers.forEach((i,s)=>r[i]=s.join(`,`)),n.headers.has(wp)||(r[wp]=DI),!n.headers.has(yc)){let i=n.detectContentTypeHeader();i!==null&&(r[yc]=i)}return{body:n.serializeBody(),method:n.method,headers:r,credentials:o,keepalive:n.keepalive,cache:n.cache,priority:n.priority,mode:n.mode,redirect:n.redirect,referrer:n.referrer,integrity:n.integrity,referrerPolicy:n.referrerPolicy}}concatChunks(n,r){let o=new Uint8Array(r),i=0;for(let s of n)o.set(s,i),i+=s.length;return o}static ɵfac=function(r){return new(r||e)};static ɵprov=it$2({token:e,factory:e.ɵfac})}return e})();var Ec=class{};function Ic(){}function bI(e){e.then(Ic,Ic)}function bp(e){throw new I(-2825,!1)}var CI=/charset=\s*["']?([^;"'\s]+)["']?/i;function Cp(e){let t=e.match(CI);if(t!==null)try{return new TextDecoder(t[1])}catch{}return new TextDecoder}var _I=new _(``,{factory:()=>!0});var MI=`XSRF-TOKEN`;var NI=new _(``,{factory:()=>MI});var xI=`X-XSRF-TOKEN`;var SI=new _(``,{factory:()=>xI});var AI=(()=>{class e{cookieName=g$1(NI);doc=g$1(nt$2);lastCookieString=``;lastToken=null;parseCount=0;getToken(){let n=this.doc.cookie||``;return n!==this.lastCookieString&&(this.parseCount++,this.lastToken=mp(n,this.cookieName),this.lastCookieString=n),this.lastToken}static ɵfac=function(r){return new(r||e)};static ɵprov=it$2({token:e,factory:e.ɵfac})}return e})();var xp=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵprov=L({token:e,factory:function(r){let o=null;return r?o=new(r||e):o=z$2(AI),o},providedIn:`root`})}return e})();function Sp(e,t){if(!g$1(_I)||e.method===`GET`||e.method===`HEAD`)return t(e);try{let o=g$1(mc).href,{origin:i}=new URL(o),{origin:s}=new URL(e.url,i);if(i!==s)return t(e)}catch{return t(e)}let n=g$1(xp).getToken(),r=g$1(SI);return n!=null&&!e.headers.has(r)&&(e=e.clone({headers:e.headers.set(r,n)})),t(e)}function RI(e,t){return t(e)}function OI(e,t,n){return(r,o)=>rn$1(n,()=>t(r,i=>e(i,o)))}var Dc=new _(``,{factory:()=>[Sp]});var Ap=new _(``);var Rp=new _(``,{factory:()=>!0});var Tc=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵprov=L({token:e,factory:function(r){let o=null;return r?o=new(r||e):o=z$2(Ei$2),o},providedIn:`root`})}return e})();var Ii$1=(()=>{class e{backend;injector;chain=null;pendingTasks=g$1(nr$2);contributeToStability=g$1(Rp);constructor(n,r){this.backend=n,this.injector=r}handle(n){if(this.chain===null){let o=this.injector.get(Di$2,null,{skipSelf:!0}),i=o!==null&&this.backend===o,s=this.injector.get(Ap,[],i?{self:!0}:void 0),a=Array.from(new Set([...this.injector.get(Dc),...s]));this.chain=a.reduceRight((c,l)=>OI(c,l,this.injector),RI)}let r=this.chain;if(this.contributeToStability){let o=this.pendingTasks.add();return Ir$2(()=>r(n,i=>this.backend.handle(i))).pipe(qr$1(o))}else return Ir$2(()=>r(n,o=>this.backend.handle(o)))}static ɵfac=function(r){return new(r||e)(z$2(Tc),z$2(K$2))};static ɵprov=L({token:e,factory:e.ɵfac,providedIn:`root`})}return e})();var Di$2=(()=>{class e{static ɵfac=function(r){return new(r||e)};static ɵprov=L({token:e,factory:function(r){let o=null;return r?o=new(r||e):o=z$2(Ii$1),o},providedIn:`root`})}return e})();function vc(e,t){return P$1({body:t},e)}var Op=(()=>{class e{handler;constructor(n){this.handler=n}request(n,r,o={}){let i;if(n instanceof In)i=n;else{let c;o.headers instanceof He$2?c=o.headers:c=new He$2(o.headers);let l;o.params&&(o.params instanceof Ve$2?l=o.params:l=new Ve$2({fromObject:o.params})),i=new In(n,r,o.body!==void 0?o.body:null,{headers:c,context:o.context,params:l,reportProgress:o.reportProgress,reportUploadProgress:o.reportUploadProgress,reportDownloadProgress:o.reportDownloadProgress,responseType:o.responseType||`json`,withCredentials:o.withCredentials,transferCache:o.transferCache,keepalive:o.keepalive,priority:o.priority,cache:o.cache,mode:o.mode,redirect:o.redirect,credentials:o.credentials,referrer:o.referrer,referrerPolicy:o.referrerPolicy,integrity:o.integrity,timeout:o.timeout})}let s=Ai$2(i).pipe(Li$2(c=>this.handler.handle(c)));if(n instanceof In||o.observe===`events`)return s;let a=s.pipe(zt$1(c=>c instanceof Tr$2));switch(o.observe||`body`){case`body`:switch(i.responseType){case`arraybuffer`:return a.pipe(oe$1(c=>{if(c.body!==null&&!(c.body instanceof ArrayBuffer))throw new I(2806,!1);return c.body}));case`blob`:return a.pipe(oe$1(c=>{if(c.body!==null&&!(c.body instanceof Blob))throw new I(2807,!1);return c.body}));case`text`:return a.pipe(oe$1(c=>{if(c.body!==null&&typeof c.body!=`string`)throw new I(2808,!1);return c.body}));default:return a.pipe(oe$1(c=>c.body))}case`response`:return a;default:throw new I(2809,!1)}}delete(n,r={}){return this.request(`DELETE`,n,r)}get(n,r={}){return this.request(`GET`,n,r)}head(n,r={}){return this.request(`HEAD`,n,r)}jsonp(n,r){return this.request(`JSONP`,n,{params:new Ve$2().append(r,`JSONP_CALLBACK`),observe:`body`,responseType:`json`})}options(n,r={}){return this.request(`OPTIONS`,n,r)}patch(n,r,o={}){return this.request(`PATCH`,n,vc(o,r))}post(n,r,o={}){return this.request(`POST`,n,vc(o,r))}put(n,r,o={}){return this.request(`PUT`,n,vc(o,r))}static ɵfac=function(r){return new(r||e)(z$2(Di$2))};static ɵprov=L({token:e,factory:e.ɵfac,providedIn:`root`})}return e})();var wc=(function(e){return e[e.Interceptors=0]=`Interceptors`,e[e.LegacyInterceptors=1]=`LegacyInterceptors`,e[e.CustomXsrfConfiguration=2]=`CustomXsrfConfiguration`,e[e.NoXsrfProtection=3]=`NoXsrfProtection`,e[e.JsonpSupport=4]=`JsonpSupport`,e[e.RequestsMadeViaParent=5]=`RequestsMadeViaParent`,e[e.Fetch=6]=`Fetch`,e[e.Xhr=7]=`Xhr`,e})(wc||{});function kI(e,t){return{ɵkind:e,ɵproviders:t}}function PI(...e){let t=[Op,Ei$2,Ii$1,{provide:Di$2,useExisting:Ii$1},{provide:Tc,useFactory:()=>g$1(Ei$2)},{provide:Dc,useValue:Sp,multi:!0}];for(let n of e)t.push(...n.ɵproviders);return nn$1(t)}function LI(e){return kI(wc.Interceptors,e.map(t=>({provide:Dc,useValue:t,multi:!0})))}function bc(){return window.__ONTARCHON_CONFIG__??{}}function kp(){return bc().nodes??[]}function qP(e){return kp().find(t=>t.id===e)?.label??e}function zP(e){let t=kp().find(n=>n.id===e);if(!t)throw new Error(`No API URL is configured for Node '${e}'.`);return t.apiUrl.replace(/\/$/,``)}function QP(){return bc().lexiconUrl?.replace(/\/$/,``)??``}function ZP(){return bc().ontologyUrl?.replace(/\/$/,``)??``}var s={Landscape:`Landschap`,Audit:`Auditlog`,"MDM systems":`Ontarchon Nodes`,"Ontarchon Nodes":`Ontarchon Nodes`,Overview:`Overzicht`,Topology:`Topologie`,MIM:`MIM`,Definitions:`Definities`,Graph:`Graaf`,"Platform online":`Platform online`,"Enterprise data fabric":`Bedrijfsbreed datalandschap`,"Master Data Management":`Ontarchon Nexus`,"Sign out":`Afmelden`,"Instance overview":`Systeemoverzicht`,"Information model":`Informatiemodel`,"Authoritative system":`Bronsysteem`,"Root object types":`Hoofdobjecttypen`,"Object-type topology":`Topologie van objecttypen`,"Configured root objects, cardinalities, and ownership boundaries.":`Geconfigureerde hoofdobjecten, kardinaliteiten en eigendomsgrenzen.`,"MDM Landscape":`MDM-landschap`,"Organization view":`Organisatieoverzicht`,"All services operational":`Alle diensten operationeel`,"Landscape partially unavailable":`Landschap deels niet beschikbaar`,"Landscape audit":`Auditlog van het landschap`,"Audit entries":`Auditregistraties`,"Governance evidence":`Governance-bewijs`,"No audit entries yet":`Nog geen auditregistraties`,"Create or update a record to populate the audit trail.":`Maak of wijzig een record om het auditspoor te vullen.`,"Search definitions":`Zoek definities`,"Semantic model":`Semantisch model`,"Dynamic record browser":`Dynamische recordverkenner`,"New record":`Nieuw record`,Close:`Sluiten`,Copy:`Kopiëren`,Turtle:`Turtle`};Object.assign(s,{"Master data workspace":`Werkruimte voor masterdata`,"Create record":`Record aanmaken`,"Close form":`Formulier sluiten`,Records:`Records`,"Active master records":`Actieve masterrecords`,"Changes · 30 days":`Wijzigingen · 30 dagen`,"Created, edited, or deleted":`Aangemaakt, gewijzigd of verwijderd`,"Canonical model":`Canoniek model`,"Record saved":`Record opgeslagen`,"Action failed":`Actie mislukt`,"Search records":`Records zoeken`,"Search mode":`Zoekmethode`,Keyword:`Trefwoord`,"Full text":`Volledige tekst`,Semantic:`Semantisch`,Clear:`Wissen`,"Edit record":`Record wijzigen`,"Cancel editing":`Wijzigen annuleren`,Delete:`Verwijderen`,Relationships:`Relaties`,Graph:`Graaf`,Lineage:`Herkomst`,Schema:`Schema`,"Raw data":`Ruwe gegevens`,"Delete master record":`Masterrecord verwijderen`,Cancel:`Annuleren`,"Delete record":`Record verwijderen`,"Immutable version lineage":`Onveranderlijke versieherkomst`,"Compare any two versions":`Vergelijk twee willekeurige versies`,"From version":`Van versie`,"To version":`Naar versie`,"Compare versions":`Versies vergelijken`,Versions:`Versies`,"Current version":`Huidige versie`,"Last operation":`Laatste bewerking`,"Choose two versions":`Kies twee versies`,"No relationships":`Geen relaties`,"Change saved":`Wijziging opgeslagen`,"Authoritative Ontarchon Node":`Gezaghebbende Ontarchon Node`,"Active records":`Actieve records`,"Across all object types":`Over alle objecttypen`,"Metadata-driven domains":`Metadatagestuurde domeinen`,"Active relationships":`Actieve relaties`,"Local and external links":`Lokale en externe koppelingen`,"Total changes":`Totaal wijzigingen`,"Immutable audit events":`Onveranderlijke auditgebeurtenissen`,"Changes · 24 hours":`Wijzigingen · 24 uur`,"Changes · 7 days":`Wijzigingen · 7 dagen`,"Change activity":`Wijzigingsactiviteit`,"Operations · 30 days":`Bewerkingen · 30 dagen`,"Contained information":`Aanwezige informatie`,"Recent Node changes":`Recente Node-wijzigingen`,"Open full audit":`Volledige audit openen`,"Recent operational activity":`Recente operationele activiteit`,"Weekly change volume":`Wekelijks wijzigingsvolume`,"No changes yet":`Nog geen wijzigingen`,"Daily mutations during the last fourteen days.":`Dagelijkse wijzigingen gedurende de afgelopen veertien dagen.`,"How the Node content has changed.":`Hoe de inhoud van de Node is gewijzigd.`,"No recent operations":`Geen recente bewerkingen`,"Mutations will appear here.":`Wijzigingen verschijnen hier.`,"Every governed object type, its current volume, stewardship, and recent activity.":`Elk beheerd objecttype met het huidige volume, eigenaarschap en recente activiteit.`,"Object type":`Objecttype`,Governance:`Governance`,"Last change":`Laatste wijziging`,Status:`Status`,Time:`Tijd`,Operation:`Bewerking`,Object:`Object`,Actor:`Uitvoerder`,Reason:`Reden`,"The latest object mutations and their accountable actors.":`De nieuwste objectwijzigingen en de verantwoordelijke uitvoerders.`,"Create or edit a master record to begin the immutable history.":`Maak of wijzig een masterrecord om de onveranderlijke historie te starten.`,"The form and validation rules come directly from the current canonical schema.":`Het formulier en de validatieregels komen rechtstreeks uit het huidige canonieke schema.`,"Search every field in this object type with exact, full-text, or semantic matching.":`Doorzoek elk veld in dit objecttype met exacte, volledige-tekst- of semantische overeenkomsten.`,"Name, identifier, attribute, or phrase":`Naam, identificatie, attribuut of woordgroep`,"Save new version":`Nieuwe versie opslaan`,"Check the configured value constraints":`Controleer de ingestelde waardebeperkingen`,"Editing version":`Versie wijzigen`,"Saving creates an immutable version and a linked audit event.":`Opslaan maakt een onveranderlijke versie en een gekoppelde auditgebeurtenis.`,"Record sections":`Recordonderdelen`,"Traversal depth":`Traversiediepte`,"Immutable snapshots":`Onveranderlijke momentopnamen`,"Active master record":`Actief masterrecord`,"Follow every mutation from creation to the current master record and inspect field-level differences.":`Volg iedere wijziging vanaf het ontstaan tot het huidige masterrecord en bekijk verschillen per veld.`,"Select different lineage points to inspect their field-level changes.":`Selecteer verschillende herkomstpunten om de wijzigingen per veld te bekijken.`,"A recoverable soft delete":`Een herstelbare zachte verwijdering`,"The record will disappear from active search and lists. Its versions, lineage, URI history, and audit evidence remain preserved.":`Het record verdwijnt uit actieve zoekresultaten en lijsten. Versies, herkomst, URI-historie en auditbewijs blijven behouden.`,"No field changes":`Geen veldwijzigingen`,"The selected snapshots contain the same field values.":`De geselecteerde momentopnamen bevatten dezelfde veldwaarden.`,"Master data changed":`Masterdata gewijzigd`,"Global search":`Globaal zoeken`,"Portfolio discovery":`Portfolio-ontdekking`,"Search all Ontarchon Nodes":`Doorzoek alle Ontarchon Nodes`,"Search every available authoritative Node with keyword, full-text, or semantic ranking.":`Doorzoek elke beschikbare gezaghebbende Node met trefwoorden, volledige tekst of semantische rangschikking.`,"Master data search":`Masterdata zoeken`,Search:`Zoeken`,Results:`Resultaten`,"Search failed":`Zoeken mislukt`,"No matching records":`Geen overeenkomende records`,"Try another term or search mode.":`Probeer een andere term of zoekmethode.`,"Required fields":`Verplichte velden`,"This field is required.":`Dit veld is verplicht.`,"Enter a valid email address.":`Voer een geldig e-mailadres in.`,"The value does not match the required format.":`De waarde voldoet niet aan het vereiste formaat.`,"Business key":`Bedrijfssleutel`,"Must be unique":`Moet uniek zijn`,"Stored as UTC":`Opgeslagen als UTC`,"Enter a JSON object":`Voer een JSON-object in`,"Enter a JSON array":`Voer een JSON-lijst in`,"Loading records":`Records laden`,"Loading record":`Record laden`,"Discovering Nodes":`Nodes zoeken`});var h=(()=>{class a{language=Mo$2(localStorage.getItem(`mdm-language`)||`en`);reverse=new Map(Object.entries(s).map(([e,i])=>[i,e]));constructor(){queueMicrotask(()=>{this.apply(),new MutationObserver(()=>this.apply()).observe(document.body,{childList:!0,subtree:!0,attributes:!0})})}toggle(){this.set(this.language()===`en`?`nl`:`en`)}set(e){this.language.set(e),localStorage.setItem(`mdm-language`,e),this.apply()}text(e){return this.language()===`nl`?s[e]??e:e}apply(){document.documentElement.lang=this.language()===`nl`?`nl`:`en`;let e=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),i=[];for(;e.nextNode();)i.push(e.currentNode);for(let t of i){let n=t.nodeValue?.trim();if(!n)continue;let r=this.translate(n);r&&(t.nodeValue=t.nodeValue.replace(n,r))}for(let t of document.body.querySelectorAll(`*`))for(let n of[`heading`,`description`,`label`,`placeholder`,`eyebrow`,`emptyMessage`,`aria-label`]){let r=t.getAttribute(n)??(typeof t[n]==`string`?String(t[n]):``),o=this.translate(r);!o||o===r||(t.hasAttribute(n)?t.setAttribute(n,o):t[n]=o)}}translate(e){return this.language()===`nl`?s[e]:this.reverse.get(e)}static ɵfac=function(i){return new(i||a)};static ɵprov=L({token:a,factory:a.ɵfac,providedIn:`root`})}return a})();var a=(()=>{class e{authenticated(){return!0}username(){return`Demo`}primaryRole(){return`Steward`}canWrite(){return!0}async initialize(){}async accessToken(){}login(){}logout(){window.location.reload()}static ɵfac=function(t){return new(t||e)};static ɵprov=L({token:e,factory:e.ɵfac,providedIn:`root`})}return e})();function f(i){let d=kp().find(t=>t.id===i);if(!d)return{};let o=`?node=${encodeURIComponent(i)}`;return{api:`../node/`+o,lexicon:QP()?QP()+o:void 0,ontology:ZP()?ZP()+o:void 0,studio:d.studioUrl?.replace(/\/$/,``)}}function Ft(t,n){return t?n?t.endsWith(`/`)?n.startsWith(`/`)?t+n.slice(1):t+n:n.startsWith(`/`)?t+n:`${t}/${n}`:t:n}function pi$1(t){let n=t.search(/#|\?|$/);return t[n-1]===`/`?t.slice(0,n-1)+t.slice(n):t}function te$1(t){return t&&t[0]!==`?`?`?${t}`:t}var oe=(()=>{class t{historyGo(e){throw new Error(``)}static ɵfac=function(r){return new(r||t)};static ɵprov=L({token:t,factory:()=>g$1(vi$1),providedIn:`root`})}return t})();var Wn=new _(``);var vi$1=(()=>{class t extends oe{_platformLocation;_baseHref;_removeListenerFns=[];constructor(e,r){super(),this._platformLocation=e,this._baseHref=r??this._platformLocation.getBaseHrefFromDOM()??g$1(nt$2).location?.origin??``}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(e){this._removeListenerFns.push(this._platformLocation.onPopState(e),this._platformLocation.onHashChange(e))}getBaseHref(){return this._baseHref}prepareExternalUrl(e){return Ft(this._baseHref,e)}path(e=!1){let r=this._platformLocation.pathname+te$1(this._platformLocation.search),i=this._platformLocation.hash;return i&&e?`${r}${i}`:r}pushState(e,r,i,o){let s=this.prepareExternalUrl(i+te$1(o));this._platformLocation.pushState(e,r,s)}replaceState(e,r,i,o){let s=this.prepareExternalUrl(i+te$1(o));this._platformLocation.replaceState(e,r,s)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(e=0){this._platformLocation.historyGo?.(e)}static ɵfac=function(r){return new(r||t)(z$2(mc),z$2(Wn,8))};static ɵprov=L({token:t,factory:t.ɵfac,providedIn:`root`})}return t})();var Ce=(()=>{class t{_subject=new ee$1;_basePath;_locationStrategy;_urlChangeListeners=[];_urlChangeSubscription=null;constructor(e){this._locationStrategy=e;let r=this._locationStrategy.getBaseHref();this._basePath=Yo$1(pi$1(mi$1(r))),this._locationStrategy.onPopState(i=>{this._subject.next({url:this.path(!0),pop:!0,state:i.state,type:i.type})})}ngOnDestroy(){this._urlChangeSubscription?.unsubscribe(),this._urlChangeListeners=[]}path(e=!1){return this.normalize(this._locationStrategy.path(e))}getState(){return this._locationStrategy.getState()}isCurrentPathEqualTo(e,r=``){return this.path()==this.normalize(e+te$1(r))}normalize(e){return t.stripTrailingSlash(Wo$1(this._basePath,mi$1(e)))}prepareExternalUrl(e){return e&&e[0]!==`/`&&(e=`/`+e),this._locationStrategy.prepareExternalUrl(e)}go(e,r=``,i=null){this._locationStrategy.pushState(i,``,e,r),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+te$1(r)),i)}replaceState(e,r=``,i=null){this._locationStrategy.replaceState(i,``,e,r),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+te$1(r)),i)}forward(){this._locationStrategy.forward()}back(){this._locationStrategy.back()}historyGo(e=0){this._locationStrategy.historyGo?.(e)}onUrlChange(e){return this._urlChangeListeners.push(e),this._urlChangeSubscription??=this.subscribe(r=>{this._notifyUrlChangeListeners(r.url,r.state)}),()=>{let r=this._urlChangeListeners.indexOf(e);this._urlChangeListeners.splice(r,1),this._urlChangeListeners.length===0&&(this._urlChangeSubscription?.unsubscribe(),this._urlChangeSubscription=null)}}_notifyUrlChangeListeners(e=``,r){this._urlChangeListeners.forEach(i=>i(e,r))}subscribe(e,r,i){return this._subject.subscribe({next:e,error:r??void 0,complete:i??void 0})}static normalizeQueryParams=te$1;static joinWithSlash=Ft;static stripTrailingSlash=pi$1;static ɵfac=function(r){return new(r||t)(z$2(oe))};static ɵprov=L({token:t,factory:()=>qo$1(),providedIn:`root`})}return t})();function qo$1(){return new Ce(z$2(oe))}function Wo$1(t,n){if(!t||!n.startsWith(t))return n;let e=n.substring(t.length);return e===``||[`/`,`;`,`?`,`#`].includes(e[0])?e:n}function mi$1(t){return t.replace(/\/index\.html$/,``)}function Yo$1(t){if(new RegExp(`^(https?:)?//`).test(t)){let[,e]=t.split(/\/\/[^\/]+/);return e}return t}var Jn=(()=>{class t extends oe{_platformLocation;_baseHref=``;_removeListenerFns=[];constructor(e,r){super(),this._platformLocation=e,r!=null&&(this._baseHref=r)}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(e){this._removeListenerFns.push(this._platformLocation.onPopState(e),this._platformLocation.onHashChange(e))}getBaseHref(){return this._baseHref}path(e=!1){let r=this._platformLocation.hash??`#`;return r.length>0?r.substring(1):r}prepareExternalUrl(e){let r=Ft(this._baseHref,e);return r.length>0?`#`+r:r}pushState(e,r,i,o){let s=this.prepareExternalUrl(i+te$1(o))||this._platformLocation.pathname;this._platformLocation.pushState(e,r,s)}replaceState(e,r,i,o){let s=this.prepareExternalUrl(i+te$1(o))||this._platformLocation.pathname;this._platformLocation.replaceState(e,r,s)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(e=0){this._platformLocation.historyGo?.(e)}static ɵfac=function(r){return new(r||t)(z$2(mc),z$2(Wn,8))};static ɵprov=L({token:t,factory:t.ɵfac})}return t})();var er$1=(function(t){return t[t.Decimal=0]=`Decimal`,t[t.Percent=1]=`Percent`,t[t.Currency=2]=`Currency`,t[t.Scientific=3]=`Scientific`,t})(er$1||{});var O$1=(function(t){return t[t.Format=0]=`Format`,t[t.Standalone=1]=`Standalone`,t})(O$1||{});var C$1=(function(t){return t[t.Narrow=0]=`Narrow`,t[t.Abbreviated=1]=`Abbreviated`,t[t.Wide=2]=`Wide`,t[t.Short=3]=`Short`,t})(C$1||{});var B$1=(function(t){return t[t.Short=0]=`Short`,t[t.Medium=1]=`Medium`,t[t.Long=2]=`Long`,t[t.Full=3]=`Full`,t})(B$1||{});var U$1={Decimal:0,Group:1,List:2,PercentSign:3,PlusSign:4,MinusSign:5,Exponential:6,SuperscriptingExponent:7,PerMille:8,Infinity:9,NaN:10,TimeSeparator:11,CurrencyDecimal:12,CurrencyGroup:13};function wi$1(t){return cE(t)[lE.LocaleId]}function Ei$1(t,n,e){let r=cE(t);return K$1(K$1([r[lE.DayPeriodsFormat],r[lE.DayPeriodsStandalone]],n),e)}function Ri(t,n,e){let r=cE(t);return K$1(K$1([r[lE.DaysFormat],r[lE.DaysStandalone]],n),e)}function bi$1(t,n,e){let r=cE(t);return K$1(K$1([r[lE.MonthsFormat],r[lE.MonthsStandalone]],n),e)}function Ai$1(t,n){let r=cE(t)[lE.Eras];return K$1(r,n)}function Qe$1(t,n){return K$1(cE(t)[lE.DateFormat],n)}function Je(t,n){return K$1(cE(t)[lE.TimeFormat],n)}function et$1(t,n){let r=cE(t)[lE.DateTimeFormat];return K$1(r,n)}function se$1(t,n){let e=cE(t),r=e[lE.NumberSymbols][n];if(typeof r>`u`){if(n===U$1.CurrencyDecimal)return e[lE.NumberSymbols][U$1.Decimal];if(n===U$1.CurrencyGroup)return e[lE.NumberSymbols][U$1.Group]}return r}function _i$1(t,n){return cE(t)[lE.NumberFormats][n]}function Mi$1(t){if(!t[lE.ExtraData])throw new I(2303,!1)}function Ii(t){let n=cE(t);return Mi$1(n),(n[lE.ExtraData][2]||[]).map(r=>typeof r==`string`?Yn(r):[Yn(r[0]),Yn(r[1])])}function Ti$1(t,n,e){let r=cE(t);Mi$1(r);return K$1(K$1([r[lE.ExtraData][0],r[lE.ExtraData][1]],n)||[],e)||[]}function K$1(t,n){for(let e=n;e>-1;e--)if(typeof t[e]<`u`)return t[e];throw new I(2304,!1)}function Yn(t){let[n,e]=t.split(`:`);return{hours:+n,minutes:+e}}var Zo$1=/^(\d{4,})-?(\d\d)-?(\d\d)(?:T(\d\d)(?::?(\d\d)(?::?(\d\d)(?:\.(\d+))?)?)?(Z|([+-])(\d\d):?(\d\d))?)?$/;var Ot$1=Object.create(null);var Ko$1=/((?:[^BEGHLMOSWYZabcdhmswyz']+)|(?:'(?:[^']|'')*')|(?:G{1,5}|y{1,4}|Y{1,4}|M{1,5}|L{1,5}|w{1,2}|W{1}|d{1,2}|E{1,6}|c{1,6}|a{1,5}|b{1,5}|B{1,5}|h{1,2}|H{1,2}|m{1,2}|s{1,2}|S{1,3}|z{1,4}|Z{1,5}|O{1,4}))([\s\S]*)/;var Xo$1=256;function Fi(t,n,e,r){let i=as(t);Qo$1(n),n=le$1(e,n)||n;let s=[],u;for(;n;)if(u=Ko$1.exec(n),u){s=s.concat(u.slice(1));let l=s.pop();if(!l)break;n=l}else{s.push(n);break}let a=i.getTimezoneOffset();r&&(a=Ni(r,a),i=ss(i,r));let c=``;return s.forEach(l=>{let d=is(l);c+=d?d(i,e,a):l===`''`?`'`:l.replace(/(^'|'$)/g,``).replace(/''/g,`'`)}),c}function Qo$1(t){if(t.length>Xo$1)throw new I(2300,!1)}function xt(t,n,e){let r=new Date(0);return r.setFullYear(t,n,e),r.setHours(0,0,0),r}function le$1(t,n){let e=wi$1(t);if(Ot$1[e]??=Object.create(null),Ot$1[e][n])return Ot$1[e][n];let r=``;switch(n){case`shortDate`:r=Qe$1(t,B$1.Short);break;case`mediumDate`:r=Qe$1(t,B$1.Medium);break;case`longDate`:r=Qe$1(t,B$1.Long);break;case`fullDate`:r=Qe$1(t,B$1.Full);break;case`shortTime`:r=Je(t,B$1.Short);break;case`mediumTime`:r=Je(t,B$1.Medium);break;case`longTime`:r=Je(t,B$1.Long);break;case`fullTime`:r=Je(t,B$1.Full);break;case`short`:let i=le$1(t,`shortTime`),o=le$1(t,`shortDate`);r=Nt$1(et$1(t,B$1.Short),[i,o]);break;case`medium`:let s=le$1(t,`mediumTime`),u=le$1(t,`mediumDate`);r=Nt$1(et$1(t,B$1.Medium),[s,u]);break;case`long`:let a=le$1(t,`longTime`),c=le$1(t,`longDate`);r=Nt$1(et$1(t,B$1.Long),[a,c]);break;case`full`:let l=le$1(t,`fullTime`),d=le$1(t,`fullDate`);r=Nt$1(et$1(t,B$1.Full),[l,d]);break}return r&&(Ot$1[e][n]=r),r}function Nt$1(t,n){return n&&(t=t.replace(/\{([^}]+)}/g,function(e,r){return Object.hasOwn(n,r)?n[r]:e})),t}function ne$1(t,n,e=`-`,r,i){let o=``;(t<0||i&&t<=0)&&(i?t=-t+1:(t=-t,o=e));let s=String(t);for(;s.length<n;)s=`0`+s;return r&&(s=s.slice(s.length-n)),o+s}function Jo$1(t,n){return ne$1(t,3).substring(0,n)}function M$1(t,n,e=0,r=!1,i=!1){return function(o,s){let u=es(t,o);if((e>0||u>-e)&&(u+=e),t===3)u===0&&e===-12&&(u=12);else if(t===6)return Jo$1(u,n);let a=se$1(s,U$1.MinusSign);return ne$1(u,n,a,r,i)}}function es(t,n){switch(t){case 0:return n.getFullYear();case 1:return n.getMonth();case 2:return n.getDate();case 3:return n.getHours();case 4:return n.getMinutes();case 5:return n.getSeconds();case 6:return n.getMilliseconds();case 7:return n.getDay();default:throw new I(2301,!1)}}function E$1(t,n,e=O$1.Format,r=!1){return function(i,o){return ts(i,o,t,n,e,r)}}function ts(t,n,e,r,i,o){switch(e){case 2:return bi$1(n,i,r)[t.getMonth()];case 1:return Ri(n,i,r)[t.getDay()];case 0:let s=t.getHours(),u=t.getMinutes();if(o){let c=Ii(n),l=Ti$1(n,i,r),d=c.findIndex(h=>{if(Array.isArray(h)){let[p,w]=h,j=s>=p.hours&&u>=p.minutes,$=s<w.hours||s===w.hours&&u<w.minutes;if(p.hours<w.hours){if(j&&$)return!0}else if(j||$)return!0}else if(h.hours===s&&h.minutes===u)return!0;return!1});if(d!==-1)return l[d]}return Ei$1(n,i,r)[s<12?0:1];case 3:return Ai$1(n,r)[t.getFullYear()<=0?0:1];default:throw new I(2302,!1)}}function Lt(t){return function(n,e,r){let i=-1*r,o=se$1(e,U$1.MinusSign),s=i>0?Math.floor(i/60):Math.ceil(i/60);switch(t){case 0:return(i>=0?`+`:``)+ne$1(s,2,o)+ne$1(Math.abs(i%60),2,o);case 1:return`GMT`+(i>=0?`+`:``)+ne$1(s,1,o);case 2:return`GMT`+(i>=0?`+`:``)+ne$1(s,2,o)+`:`+ne$1(Math.abs(i%60),2,o);case 3:return r===0?`Z`:(i>=0?`+`:``)+ne$1(s,2,o)+`:`+ne$1(Math.abs(i%60),2,o);default:throw new I(2310,!1)}}}var ns=0;var Ut$1=4;function rs(t){let n=xt(t,ns,1).getDay();return xt(t,0,1+(n<=Ut$1?Ut$1:Ut$1+7)-n)}function Oi(t){let n=t.getDay(),e=n===0?-3:Ut$1-n;return xt(t.getFullYear(),t.getMonth(),t.getDate()+e)}function Zn(t,n=!1){return function(e,r){let i;if(n){let o=new Date(e.getFullYear(),e.getMonth(),1).getDay()-1,s=e.getDate();i=1+Math.floor((s+o)/7)}else{let o=Oi(e),s=rs(o.getFullYear()),u=o.getTime()-s.getTime();i=1+Math.round(u/6048e5)}return ne$1(i,t,se$1(r,U$1.MinusSign))}}function Pt(t,n=!1){return function(e,r){return ne$1(Oi(e).getFullYear(),t,se$1(r,U$1.MinusSign),n)}}var Kn=Object.create(null);function is(t){if(Kn[t])return Kn[t];let n;switch(t){case`G`:case`GG`:case`GGG`:n=E$1(3,C$1.Abbreviated);break;case`GGGG`:n=E$1(3,C$1.Wide);break;case`GGGGG`:n=E$1(3,C$1.Narrow);break;case`y`:n=M$1(0,1,0,!1,!0);break;case`yy`:n=M$1(0,2,0,!0,!0);break;case`yyy`:n=M$1(0,3,0,!1,!0);break;case`yyyy`:n=M$1(0,4,0,!1,!0);break;case`Y`:n=Pt(1);break;case`YY`:n=Pt(2,!0);break;case`YYY`:n=Pt(3);break;case`YYYY`:n=Pt(4);break;case`M`:case`L`:n=M$1(1,1,1);break;case`MM`:case`LL`:n=M$1(1,2,1);break;case`MMM`:n=E$1(2,C$1.Abbreviated);break;case`MMMM`:n=E$1(2,C$1.Wide);break;case`MMMMM`:n=E$1(2,C$1.Narrow);break;case`LLL`:n=E$1(2,C$1.Abbreviated,O$1.Standalone);break;case`LLLL`:n=E$1(2,C$1.Wide,O$1.Standalone);break;case`LLLLL`:n=E$1(2,C$1.Narrow,O$1.Standalone);break;case`w`:n=Zn(1);break;case`ww`:n=Zn(2);break;case`W`:n=Zn(1,!0);break;case`d`:n=M$1(2,1);break;case`dd`:n=M$1(2,2);break;case`c`:case`cc`:n=M$1(7,1);break;case`ccc`:n=E$1(1,C$1.Abbreviated,O$1.Standalone);break;case`cccc`:n=E$1(1,C$1.Wide,O$1.Standalone);break;case`ccccc`:n=E$1(1,C$1.Narrow,O$1.Standalone);break;case`cccccc`:n=E$1(1,C$1.Short,O$1.Standalone);break;case`E`:case`EE`:case`EEE`:n=E$1(1,C$1.Abbreviated);break;case`EEEE`:n=E$1(1,C$1.Wide);break;case`EEEEE`:n=E$1(1,C$1.Narrow);break;case`EEEEEE`:n=E$1(1,C$1.Short);break;case`a`:case`aa`:case`aaa`:n=E$1(0,C$1.Abbreviated);break;case`aaaa`:n=E$1(0,C$1.Wide);break;case`aaaaa`:n=E$1(0,C$1.Narrow);break;case`b`:case`bb`:case`bbb`:n=E$1(0,C$1.Abbreviated,O$1.Standalone,!0);break;case`bbbb`:n=E$1(0,C$1.Wide,O$1.Standalone,!0);break;case`bbbbb`:n=E$1(0,C$1.Narrow,O$1.Standalone,!0);break;case`B`:case`BB`:case`BBB`:n=E$1(0,C$1.Abbreviated,O$1.Format,!0);break;case`BBBB`:n=E$1(0,C$1.Wide,O$1.Format,!0);break;case`BBBBB`:n=E$1(0,C$1.Narrow,O$1.Format,!0);break;case`h`:n=M$1(3,1,-12);break;case`hh`:n=M$1(3,2,-12);break;case`H`:n=M$1(3,1);break;case`HH`:n=M$1(3,2);break;case`m`:n=M$1(4,1);break;case`mm`:n=M$1(4,2);break;case`s`:n=M$1(5,1);break;case`ss`:n=M$1(5,2);break;case`S`:n=M$1(6,1);break;case`SS`:n=M$1(6,2);break;case`SSS`:n=M$1(6,3);break;case`Z`:case`ZZ`:case`ZZZ`:n=Lt(0);break;case`ZZZZZ`:n=Lt(3);break;case`O`:case`OO`:case`OOO`:case`z`:case`zz`:case`zzz`:n=Lt(1);break;case`OOOO`:case`ZZZZ`:case`zzzz`:n=Lt(2);break;default:return null}return Kn[t]=n,n}function Ni(t,n){t=t.replace(/:/g,``);let e=Date.parse(`Jan 01, 1970 00:00:00 `+t)/6e4;return isNaN(e)?n:e}function os(t,n){return t=new Date(t.getTime()),t.setMinutes(t.getMinutes()+n),t}function ss(t,n,e){let i=t.getTimezoneOffset();return os(t,-1*(Ni(n,i)-i))}function as(t){if(Di$1(t))return t;if(typeof t==`number`&&!isNaN(t))return new Date(t);if(typeof t==`string`){if(t=t.trim(),/^(\d{4}(-\d{1,2}(-\d{1,2})?)?)$/.test(t)){let[i,o=1,s=1]=t.split(`-`).map(u=>+u);return xt(i,o-1,s)}let e=parseFloat(t);if(!isNaN(t-e))return new Date(e);let r;if(r=t.match(Zo$1))return us(r)}let n=new Date(t);if(!Di$1(n))throw new I(2311,!1);return n}function us(t){let n=new Date(0),e=0,r=0,i=t[8]?n.setUTCFullYear:n.setFullYear,o=t[8]?n.setUTCHours:n.setHours;t[9]&&(e=Number(t[9]+t[10]),r=Number(t[9]+t[11])),i.call(n,Number(t[1]),Number(t[2])-1,Number(t[3]));let s=Number(t[4]||0)-e,u=Number(t[5]||0)-r,a=Number(t[6]||0),c=Math.floor(parseFloat(`0.`+(t[7]||0))*1e3);return o.call(n,s,u,a,c),n}function Di$1(t){return t instanceof Date&&!isNaN(t.valueOf())}var cs=/^(\d+)?\.((\d+)(-(\d+))?)?$/;var yi$1=22;var kt=`.`;var tt$1=`0`;var ls=`;`;var ds=`,`;var Xn=`#`;function hs(t,n,e,r,i,o,s=!1){let u=``,a=!1;if(!isFinite(t))u=se$1(e,Number.isNaN(t)?U$1.NaN:U$1.Infinity);else{let c=ps(t);s&&(c=gs(c));let l=n.minInt,d=n.minFrac,h=n.maxFrac;if(o){let Q=o.match(cs);if(Q===null)throw new I(2306,!1);let ie=Q[1],vn=Q[3],Br=Q[5];ie!=null&&(l=Qn(ie)),vn!=null&&(d=Qn(vn)),Br!=null?h=Qn(Br):vn!=null&&d>h&&(h=d);let Dn=100;if(l>Dn||d>Dn||h>Dn)throw new I(2306,!1)}ms(c,d,h);let p=c.digits,w=c.integerLen,j=c.exponent,$=[];for(a=p.every(Q=>!Q);w<l;w++)p.unshift(0);for(;w<0;w++)p.unshift(0);w>0?$=p.splice(w,p.length):($=p,p=[0]);let ge=[];for(p.length>=n.lgSize&&ge.unshift(p.splice(-n.lgSize,p.length).join(``));p.length>n.gSize;)ge.unshift(p.splice(-n.gSize,p.length).join(``));p.length&&ge.unshift(p.join(``)),u=ge.join(se$1(e,r)),$.length&&(u+=se$1(e,i)+$.join(``)),j&&(u+=se$1(e,U$1.Exponential)+`+`+j)}return t<0&&!a?u=n.negPre+u+n.negSuf:u=n.posPre+u+n.posSuf,u}function Li$1(t,n,e){return hs(t,fs(_i$1(n,er$1.Decimal),se$1(n,U$1.MinusSign)),n,U$1.Group,U$1.Decimal,e)}function fs(t,n=`-`){let e={minInt:1,minFrac:0,maxFrac:0,posPre:``,posSuf:``,negPre:``,negSuf:``,gSize:0,lgSize:0},r=t.split(ls),i=r[0],o=r[1],s=i.indexOf(kt)!==-1?i.split(kt):[i.substring(0,i.lastIndexOf(tt$1)+1),i.substring(i.lastIndexOf(tt$1)+1)],u=s[0],a=s[1]||``;e.posPre=u.substring(0,u.indexOf(Xn));for(let l=0;l<a.length;l++){let d=a.charAt(l);d===tt$1?e.minFrac=e.maxFrac=l+1:d===Xn?e.maxFrac=l+1:e.posSuf+=d}let c=u.split(ds);if(e.gSize=c[1]?c[1].length:0,e.lgSize=c[2]||c[1]?(c[2]||c[1]).length:0,o){let l=i.length-e.posPre.length-e.posSuf.length,d=o.indexOf(Xn);e.negPre=o.substring(0,d).replace(/'/g,``),e.negSuf=o.slice(d+l).replace(/'/g,``)}else e.negPre=n+e.posPre,e.negSuf=e.posSuf;return e}function gs(t){if(t.digits[0]===0)return t;let n=t.digits.length-t.integerLen;return t.exponent?t.exponent+=2:(n===0?t.digits.push(0,0):n===1&&t.digits.push(0),t.integerLen+=2),t}function ps(t){let n=Math.abs(t)+``,e=0,r,i,o,s,u;for((i=n.indexOf(kt))>-1&&(n=n.replace(kt,``)),(o=n.search(/e/i))>0?(i<0&&(i=o),i+=+n.slice(o+1),n=n.substring(0,o)):i<0&&(i=n.length),o=0;n.charAt(o)===tt$1;o++);if(o===(u=n.length))r=[0],i=1;else{for(u--;n.charAt(u)===tt$1;)u--;for(i-=o,r=[],s=0;o<=u;o++,s++)r[s]=Number(n.charAt(o))}return i>yi$1&&(r=r.splice(0,yi$1-1),e=i-1,i=1),{digits:r,exponent:e,integerLen:i}}function ms(t,n,e){if(n>e)throw new I(2307,!1);let r=t.digits,i=r.length-t.integerLen,o=Math.min(Math.max(n,i),e),s=o+t.integerLen,u=r[s];if(s>0){r.splice(Math.max(t.integerLen,s));for(let d=s;d<r.length;d++)r[d]=0}else{i=Math.max(0,i),t.integerLen=1,r.length=Math.max(1,s=o+1),r[0]=0;for(let d=1;d<s;d++)r[d]=0}if(u>=5)if(s-1<0){for(let d=0;d>s;d--)r.unshift(0),t.integerLen++;r.unshift(1),t.integerLen++}else r[s-1]++;for(;i<Math.max(0,o);i++)r.push(0);let a=o!==0,c=n+t.integerLen,l=r.reduceRight(function(d,h,p,w){return h=h+d,w[p]=h<10?h:h-10,a&&(w[p]===0&&p>=c?w.pop():a=!1),h>=10?1:0},0);l&&(r.unshift(l),t.integerLen++)}function Qn(t){let n=parseInt(t);if(isNaN(n))throw new I(2305,!1);return n}function Pi$1(t,n){return new I(2100,!1)}var vs=`mediumDate`;var Ui=new _(``);var xi$1=new _(``);var Ds=(()=>{class t{locale;defaultTimezone;defaultOptions;constructor(e,r,i){this.locale=e,this.defaultTimezone=r,this.defaultOptions=i}transform(e,r,i,o){if(e==null||e===``||e!==e)return null;try{let s=r??this.defaultOptions?.dateFormat??vs,u=i??this.defaultOptions?.timezone??this.defaultTimezone??void 0;return Fi(e,s,o||this.locale,u)}catch(s){throw Pi$1(t,s.message)}}static ɵfac=function(r){return new(r||t)(vr$2(pc,16),vr$2(Ui,24),vr$2(xi$1,24))};static ɵpipe=kv({name:`date`,type:t,pure:!0})}return t})();var ys=(()=>{class t{transform(e){return JSON.stringify(e,null,2)}static ɵfac=function(r){return new(r||t)};static ɵpipe=kv({name:`json`,type:t,pure:!1})}return t})();var Ss=(()=>{class t{_locale;constructor(e){this._locale=e}transform(e,r,i){if(!Cs(e))return null;i||=this._locale;try{return Li$1(ws(e),i,r)}catch(o){throw Pi$1(t,o.message)}}static ɵfac=function(r){return new(r||t)(vr$2(pc,16))};static ɵpipe=kv({name:`number`,type:t,pure:!0})}return t})();function Cs(t){return!(t==null||t===``||t!==t)}function ws(t){if(typeof t==`string`&&!isNaN(Number(t)-parseFloat(t)))return Number(t);if(typeof t!=`number`)throw new I(2309,!1);return t}var ki$1=`browser`;var nt$1=class{_doc;constructor(n){this._doc=n}manager};var Bt=(()=>{class t extends nt$1{constructor(e){super(e)}supports(e){return!0}addEventListener(e,r,i,o){return e.addEventListener(r,i,o),()=>this.removeEventListener(e,r,i,o)}removeEventListener(e,r,i,o){return e.removeEventListener(r,i,o)}static ɵfac=function(r){return new(r||t)(z$2(nt$2))};static ɵprov=L({token:t,factory:t.ɵfac})}return t})();var Ht$1=new _(``);var ir$1=(()=>{class t{_zone;_plugins;_eventNameToPlugin=new Map;constructor(e,r){this._zone=r,e.forEach(s=>{s.manager=this});let i=e.filter(s=>!(s instanceof Bt));this._plugins=i.slice().reverse();let o=e.find(s=>s instanceof Bt);o&&this._plugins.push(o)}addEventListener(e,r,i,o){return this._findPluginFor(r).addEventListener(e,r,i,o)}getZone(){return this._zone}_findPluginFor(e){let r=this._eventNameToPlugin.get(e);if(r)return r;if(r=this._plugins.find(o=>o.supports(e)),!r)throw new I(-5101,!1);return this._eventNameToPlugin.set(e,r),r}static ɵfac=function(r){return new(r||t)(z$2(Ht$1),z$2(ce$1))};static ɵprov=L({token:t,factory:t.ɵfac})}return t})();var tr$1=`ng-app-id`;function Bi$1(t){for(let n of t)n.remove()}function ji(t,n){let e=n.createElement(`style`);return e.textContent=t,e}function _s(t,n,e,r){let i=t.head?.querySelectorAll(`style[${tr$1}="${n}"],link[${tr$1}="${n}"]`);if(!i||i.length===0)return!1;for(let o of i)o.removeAttribute(tr$1),o instanceof HTMLLinkElement?r.set(o.href.slice(o.href.lastIndexOf(`/`)+1),{usage:0,elements:[o]}):o.textContent&&e.set(o.textContent,{usage:0,elements:[o]});return!0}function rr$1(t,n){let e=n.createElement(`link`);return e.setAttribute(`rel`,`stylesheet`),e.setAttribute(`href`,t),e}var or$1=(()=>{class t{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;constructor(e,r,i,o={}){this.doc=e,this.appId=r,this.nonce=i,_s(e,r,this.inline,this.external)&&this.hosts.add(e.head)}addStyles(e,r){for(let i of e)this.addUsage(i,this.inline,ji);r?.forEach(i=>this.addUsage(i,this.external,rr$1))}removeStyles(e,r){for(let i of e)this.removeUsage(i,this.inline);r?.forEach(i=>this.removeUsage(i,this.external))}addUsage(e,r,i){let o=r.get(e);o?o.usage++:r.set(e,{usage:1,elements:[...this.hosts].map(s=>this.addElement(s,i(e,this.doc)))})}removeUsage(e,r){let i=r.get(e);i&&(i.usage--,i.usage<=0&&(Bi$1(i.elements),r.delete(e)))}ngOnDestroy(){for(let[,{elements:e}]of[...this.inline,...this.external])Bi$1(e);this.hosts.clear()}addHost(e){if(!this.hosts.has(e)){this.hosts.add(e);for(let[r,{elements:i}]of this.inline)i.push(this.addElement(e,ji(r,this.doc)));for(let[r,{elements:i}]of this.external)i.push(this.addElement(e,rr$1(r,this.doc)))}}removeHost(e){this.hosts.delete(e);for(let r of[...this.inline.values(),...this.external.values()]){let i=[];for(let o of r.elements)o.parentNode===e?o.remove():i.push(o);r.elements=i}}addElement(e,r){return this.nonce&&r.setAttribute(`nonce`,this.nonce),e.appendChild(r)}static ɵfac=function(r){return new(r||t)(z$2(nt$2),z$2(du$1),z$2(pu$1,8),z$2(og))};static ɵprov=L({token:t,factory:t.ɵfac})}return t})();var nr$1={svg:`http://www.w3.org/2000/svg`,xhtml:`http://www.w3.org/1999/xhtml`,xlink:`http://www.w3.org/1999/xlink`,xml:`http://www.w3.org/XML/1998/namespace`,xmlns:`http://www.w3.org/2000/xmlns/`,math:`http://www.w3.org/1998/Math/MathML`};var sr$1=/%COMP%/g;var Hi=`%COMP%`;var Ms=`_nghost-${Hi}`;var Is=`_ngcontent-${Hi}`;var Ts=!0;var Fs=new _(``,{factory:()=>Ts});var Os=new _(``);function Ns(t){return Is.replace(sr$1,t)}function Ls(t){return Ms.replace(sr$1,t)}function zi$1(t,n){return n.map(e=>e.replace(sr$1,t))}var ar$1=(()=>{class t{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;cssVarNamespace;constructor(e,r,i,o,s,u,a=null,c=null,l=null){this.eventManager=e,this.sharedStylesHost=r,this.appId=i,this.removeStylesOnCompDestroy=o,this.doc=s,this.ngZone=u,this.nonce=a,this.tracingService=c,this.cssVarNamespace=l??``,this.defaultRenderer=new rt$1(e,s,u,this.tracingService,this.cssVarNamespace)}createRenderer(e,r){if(!e||!r)return this.defaultRenderer;let i=this.getOrCreateRenderer(e,r);return i instanceof $t?i.applyToHost(e):i instanceof it$1&&i.applyStyles(),i}getOrCreateRenderer(e,r){let i=this.rendererByCompId,o=i.get(r.id);if(!o){let s=this.doc,u=this.ngZone,a=this.eventManager,c=this.sharedStylesHost,l=this.removeStylesOnCompDestroy,d=this.tracingService;switch(r.encapsulation){case Lt$1.Emulated:o=new $t(a,c,r,this.appId,l,s,u,d,this.cssVarNamespace);break;case Lt$1.ShadowDom:return new jt$1(a,e,r,s,u,this.nonce,d,this.cssVarNamespace,c);case Lt$1.ExperimentalIsolatedShadowDom:return new jt$1(a,e,r,s,u,this.nonce,d,this.cssVarNamespace);default:o=new it$1(a,c,r,l,s,u,d,this.cssVarNamespace);break}i.set(r.id,o)}return o}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(e){this.rendererByCompId.delete(e)}static ɵfac=function(r){return new(r||t)(z$2(ir$1),z$2(gf),z$2(du$1),z$2(Fs),z$2(nt$2),z$2(ce$1),z$2(pu$1),z$2(jt$2,8),z$2(Os,8))};static ɵprov=L({token:t,factory:t.ɵfac})}return t})();var rt$1=class{eventManager;doc;ngZone;tracingService;cssVarNamespace;data=Object.create(null);throwOnSyntheticProps=!0;constructor(n,e,r,i,o=``){this.eventManager=n,this.doc=e,this.ngZone=r,this.tracingService=i,this.cssVarNamespace=o}destroy(){}destroyNode=null;createElement(n,e){return e?this.doc.createElementNS(nr$1[e]||e,n):this.doc.createElement(n)}createComment(n){return this.doc.createComment(n)}createText(n){return this.doc.createTextNode(n)}appendChild(n,e){($i$1(n)?n.content:n).appendChild(e)}insertBefore(n,e,r){if(n){let i=$i$1(n)?n.content:n;if(r!=null&&r.parentNode!==i)throw new I(-5106,!1);i.insertBefore(e,r)}}removeChild(n,e){e.remove()}selectRootElement(n,e){let r=typeof n==`string`?this.doc.querySelector(n):n;if(!r)throw new I(-5104,!1);return e||(r.textContent=``),r}parentNode(n){return n.parentNode}nextSibling(n){return n.nextSibling}setAttribute(n,e,r,i){if(i){e=i+`:`+e;let o=nr$1[i];o?n.setAttributeNS(o,e,r):n.setAttribute(e,r)}else n.setAttribute(e,r)}removeAttribute(n,e,r){if(r){let i=nr$1[r];i?n.removeAttributeNS(i,e):n.removeAttribute(`${r}:${e}`)}else n.removeAttribute(e)}addClass(n,e){n.classList.add(e)}removeClass(n,e){n.classList.remove(e)}setStyle(n,e,r,i){let o=e.startsWith(`--`);o&&(e=e.replace(`%NS%`,this.cssVarNamespace)),o||i&(Wo$2.DashCase|Wo$2.Important)?n.style.setProperty(e,r,i&Wo$2.Important?`important`:``):n.style[e]=r}removeStyle(n,e,r){let i=e.startsWith(`--`);i&&(e=e.replace(`%NS%`,this.cssVarNamespace)),i||r&Wo$2.DashCase?n.style.removeProperty(e):n.style[e]=``}setProperty(n,e,r){n!=null&&(n[e]=r)}setValue(n,e){n.nodeValue=e}listen(n,e,r,i){if(typeof n==`string`&&(n=gc().getGlobalEventTarget(this.doc,n),!n))throw new I(-5102,!1);let o=this.decoratePreventDefault(r);return this.tracingService?.wrapEventListener&&(o=this.tracingService.wrapEventListener(n,e,o)),this.eventManager.addEventListener(n,e,o,i)}decoratePreventDefault(n){return e=>{if(e===`__ngUnwrap__`)return n;n(e)===!1&&e.preventDefault()}}};function $i$1(t){return t.tagName===`TEMPLATE`&&t.content!==void 0}var jt$1=class extends rt$1{hostEl;sharedStylesHost;shadowRoot;constructor(n,e,r,i,o,s,u,a,c){super(n,i,o,u,a),this.hostEl=e,this.sharedStylesHost=c,this.shadowRoot=e.attachShadow({mode:`open`}),this.sharedStylesHost&&this.sharedStylesHost.addHost(this.shadowRoot);let l=r.styles;l=zi$1(r.id,l).map(h=>h.replace(/%NS%/g,a));for(let h of l){let p=document.createElement(`style`);s&&p.setAttribute(`nonce`,s),p.textContent=h,this.shadowRoot.appendChild(p)}let d=r.getExternalStyles?.();if(d)for(let h of d){let p=rr$1(h,i);s&&p.setAttribute(`nonce`,s),this.shadowRoot.appendChild(p)}}nodeOrShadowRoot(n){return n===this.hostEl?this.shadowRoot:n}appendChild(n,e){return super.appendChild(this.nodeOrShadowRoot(n),e)}insertBefore(n,e,r){return super.insertBefore(this.nodeOrShadowRoot(n),e,r)}removeChild(n,e){return super.removeChild(null,e)}parentNode(n){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(n)))}destroy(){this.sharedStylesHost&&this.sharedStylesHost.removeHost(this.shadowRoot)}};var it$1=class extends rt$1{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(n,e,r,i,o,s,u,a,c){super(n,o,s,u,a),this.sharedStylesHost=e,this.removeStylesOnCompDestroy=i;let l=r.styles,d=c?zi$1(c,l):l;this.styles=d.map(h=>h.replace(/%NS%/g,a)),this.styleUrls=r.getExternalStyles?.(c)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&gn$1.size===0&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}};var $t=class extends it$1{contentAttr;hostAttr;constructor(n,e,r,i,o,s,u,a,c){let l=i+`-`+r.id;super(n,e,r,o,s,u,a,c,l),this.contentAttr=Ns(l),this.hostAttr=Ls(l)}applyToHost(n){this.applyStyles(),this.setAttribute(n,this.hostAttr,``)}createElement(n,e){let r=super.createElement(n,e);return super.setAttribute(r,this.contentAttr,``),r}};var zt=class t extends yp{supportsDOMEvents=!0;static makeCurrent(){lP(new t)}onAndCancel(n,e,r,i){return n.addEventListener(e,r,i),()=>{n.removeEventListener(e,r,i)}}dispatchEvent(n,e){n.dispatchEvent(e)}remove(n){n.remove()}createElement(n,e){return e=e||this.getDefaultDocument(),e.createElement(n)}createHtmlDocument(){return document.implementation.createHTMLDocument(`fakeTitle`)}getDefaultDocument(){return document}isElementNode(n){return n.nodeType===Node.ELEMENT_NODE}isShadowRoot(n){return n instanceof DocumentFragment}getGlobalEventTarget(n,e){return e===`window`?window:e===`document`?n:e===`body`?n.body:null}getBaseHref(n){let e=Ps();return e==null?null:Us(e)}resetBaseElement(){ot$1=null}getUserAgent(){return window.navigator.userAgent}getCookie(n){return mp(document.cookie,n)}};var ot$1=null;function Ps(){return ot$1=ot$1||document.head.querySelector(`base`),ot$1?ot$1.getAttribute(`href`):null}function Us(t){return new URL(t,document.baseURI).pathname}var Vi=[`alt`,`control`,`meta`,`shift`];var xs={"\b":`Backspace`,"	":`Tab`,"":`Delete`,"\x1B":`Escape`,Del:`Delete`,Esc:`Escape`,Left:`ArrowLeft`,Right:`ArrowRight`,Up:`ArrowUp`,Down:`ArrowDown`,Menu:`ContextMenu`,Scroll:`ScrollLock`,Win:`OS`};var ks={alt:t=>t.altKey,control:t=>t.ctrlKey,meta:t=>t.metaKey,shift:t=>t.shiftKey};var Gi=(()=>{class t extends nt$1{constructor(e){super(e)}supports(e){return t.parseEventName(e)!=null}addEventListener(e,r,i,o){let s=t.parseEventName(r),u=t.eventCallback(s.fullKey,i,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>gc().onAndCancel(e,s.domEventName,u,o))}static parseEventName(e){let r=e.toLowerCase().split(`.`),i=r.shift();if(r.length===0||!(i===`keydown`||i===`keyup`))return null;let o=t._normalizeKey(r.pop()),s=``,u=r.indexOf(`code`);if(u>-1&&(r.splice(u,1),s=`code.`),Vi.forEach(c=>{let l=r.indexOf(c);l>-1&&(r.splice(l,1),s+=c+`.`)}),s+=o,r.length!=0||o.length===0)return null;let a={};return a.domEventName=i,a.fullKey=s,a}static matchEventFullKeyCode(e,r){let i=xs[e.key]||e.key,o=``;return r.indexOf(`code.`)>-1&&(i=e.code,o=`code.`),i==null||!i?!1:(i=i.toLowerCase(),i===` `?i=`space`:i===`.`&&(i=`dot`),Vi.forEach(s=>{if(s!==i){let u=ks[s];u(e)&&(o+=s+`.`)}}),o+=i,o===r)}static eventCallback(e,r,i){return o=>{t.matchEventFullKeyCode(o,e)&&i.runGuarded(()=>r(o))}}static _normalizeKey(e){return e===`esc`?`escape`:e}static ɵfac=function(r){return new(r||t)(z$2(nt$2))};static ɵprov=L({token:t,factory:t.ɵfac})}return t})();async function Bs(t,n,e){return eP(P$1({rootComponent:t},js(n,e)))}function js(t,n){return{platformRef:n?.platformRef,appProviders:[...Gs,...t?.providers??[]],platformProviders:Vs}}function $s(){zt.makeCurrent()}function Hs(){return new Pe$2}function zs(){return Yg(document),document}var Vs=[{provide:og,useValue:ki$1},{provide:fu$1,useValue:$s,multi:!0},{provide:nt$2,useFactory:zs}];var Gs=[{provide:Is$1,useValue:`root`},{provide:Pe$2,useFactory:Hs},{provide:Ht$1,useClass:Bt,multi:!0},{provide:Ht$1,useClass:Gi,multi:!0},ar$1,{provide:gf,useClass:or$1},{provide:or$1,useExisting:gf},ir$1,{provide:pr$2,useExisting:ar$1},[]];var qi=(()=>{class t{_doc;constructor(e){this._doc=e}getTitle(){return this._doc.title}setTitle(e){this._doc.title=e||``}static ɵfac=function(r){return new(r||t)(z$2(nt$2))};static ɵprov=L({token:t,factory:t.ɵfac,providedIn:`root`})}return t})();var m$1=`primary`;var yt=Symbol(`RouteTitle`);var hr$1=class{params;constructor(n){this.params=n||{}}has(n){return Object.hasOwn(this.params,n)}get(n){if(this.has(n)){let e=this.params[n];return Array.isArray(e)?e[0]:e}return null}getAll(n){if(this.has(n)){let e=this.params[n];return Array.isArray(e)?e:[e]}return[]}get keys(){return Object.keys(this.params)}};function Ee(t){return new hr$1(t)}function ur$1(t,n,e){for(let r=0;r<t.length;r++){let i=t[r],o=n[r];if(i[0]===`:`)e[i.substring(1)]=o;else if(i!==o.path)return!1}return!0}function eo$1(t,n,e){let r=e.path.split(`/`),i=r.indexOf(`**`);if(i===-1){if(r.length>t.length||e.pathMatch===`full`&&(n.hasChildren()||r.length<t.length))return null;let a={},c=t.slice(0,r.length);return ur$1(r,c,a)?{consumed:c,posParams:a}:null}if(i!==r.lastIndexOf(`**`))return null;let o=r.slice(0,i),s=r.slice(i+1);if(o.length+s.length>t.length||e.pathMatch===`full`&&n.hasChildren()&&e.path!==`**`)return null;let u={};return!ur$1(o,t.slice(0,o.length),u)||!ur$1(s,t.slice(t.length-s.length),u)?null:{consumed:t,posParams:u}}function Zt$1(t){return new Promise((n,e)=>{t.pipe(mh()).subscribe({next:r=>n(r),error:r=>e(r)})})}function Ws(t,n){if(t.length!==n.length)return!1;for(let e=0;e<t.length;++e)if(!ae$1(t[e],n[e]))return!1;return!0}function ae$1(t,n){let e=t?fr$1(t):void 0,r=n?fr$1(n):void 0;if(!e||!r||e.length!=r.length)return!1;let i;for(let o=0;o<e.length;o++)if(i=e[o],!to$1(t[i],n[i]))return!1;return!0}function fr$1(t){return[...Object.keys(t),...Object.getOwnPropertySymbols(t)]}function to$1(t,n){if(Array.isArray(t)&&Array.isArray(n)){if(t.length!==n.length)return!1;let e=[...t].sort(),r=[...n].sort();return e.every((i,o)=>r[o]===i)}else return t===n}function Ys(t){return t.length>0?t[t.length-1]:null}function Ae$1(t){return dh(t)?t:rc(t)?Ge$2(Promise.resolve(t)):Ai$2(t)}function no$1(t){return dh(t)?Zt$1(t):Promise.resolve(t)}var Zs={exact:oo$1,subset:so$1};var ro$1={exact:Ks,subset:Xs,ignored:()=>!0};var io$1={paths:`exact`,fragment:`ignored`,matrixParams:`ignored`,queryParams:`exact`};var gr$1={paths:`subset`,fragment:`ignored`,matrixParams:`ignored`,queryParams:`subset`};function Wi(t,n,e){return Zs[e.paths](t.root,n.root,e.matrixParams)&&ro$1[e.queryParams](t.queryParams,n.queryParams)&&!(e.fragment===`exact`&&t.fragment!==n.fragment)}function Ks(t,n){return ae$1(t,n)}function oo$1(t,n,e){if(!we(t.segments,n.segments)||!qt(t.segments,n.segments,e)||t.numberOfChildren!==n.numberOfChildren)return!1;for(let r in n.children)if(!t.children[r]||!oo$1(t.children[r],n.children[r],e))return!1;return!0}function Xs(t,n){return Object.keys(n).length<=Object.keys(t).length&&Object.keys(n).every(e=>to$1(t[e],n[e]))}function so$1(t,n,e){return ao$1(t,n,n.segments,e)}function ao$1(t,n,e,r){if(t.segments.length>e.length){let i=t.segments.slice(0,e.length);return!(!we(i,e)||n.hasChildren()||!qt(i,e,r))}else if(t.segments.length===e.length){if(!we(t.segments,e)||!qt(t.segments,e,r))return!1;for(let i in n.children)if(!t.children[i]||!so$1(t.children[i],n.children[i],r))return!1;return!0}else{let i=e.slice(0,t.segments.length),o=e.slice(t.segments.length);return!we(t.segments,i)||!qt(t.segments,i,r)||!t.children[m$1]?!1:ao$1(t.children[m$1],n,o,r)}}function qt(t,n,e){return n.every((r,i)=>ro$1[e](t[i].parameters,r.parameters))}var V$1=class{root;queryParams;fragment;_queryParamMap;constructor(n=new S([],{}),e={},r=null){this.root=n,this.queryParams=e,this.fragment=r}get queryParamMap(){return this._queryParamMap??=Ee(this.queryParams),this._queryParamMap}toString(){return ea.serialize(this)}};var S=class{segments;children;parent=null;constructor(n,e){this.segments=n,this.children=e,Object.values(e).forEach(r=>r.parent=this)}hasChildren(){return this.numberOfChildren>0}get numberOfChildren(){return Object.keys(this.children).length}toString(){return Wt$1(this)}};var De$1=class{path;parameters;_parameterMap;constructor(n,e){this.path=n,this.parameters=e}get parameterMap(){return this._parameterMap??=Ee(this.parameters),this._parameterMap}toString(){return co$1(this)}};function Qs(t,n){return we(t,n)&&t.every((e,r)=>ae$1(e.parameters,n[r].parameters))}function we(t,n){return t.length!==n.length?!1:t.every((e,r)=>e.path===n[r].path)}function Js(t,n){let e=[];return Object.entries(t.children).forEach(([r,i])=>{r===m$1&&(e=e.concat(n(i,r)))}),Object.entries(t.children).forEach(([r,i])=>{r!==m$1&&(e=e.concat(n(i,r)))}),e}var He$1=(()=>{class t{static ɵfac=function(r){return new(r||t)};static ɵprov=it$2({token:t,factory:()=>new ye$1})}return t})();var ye$1=class{parse(n){let e=new mr$1(n);return new V$1(e.parseRootSegment(),e.parseQueryParams(),e.parseFragment())}serialize(n){return`${`/${st$1(n.root,!0)}`}${ra(n.queryParams)}${typeof n.fragment==`string`?`#${ta(n.fragment)}`:``}`}};var ea=new ye$1;function Wt$1(t){return t.segments.map(n=>co$1(n)).join(`/`)}function st$1(t,n){if(!t.hasChildren())return Wt$1(t);if(n){let e=t.children[m$1]?st$1(t.children[m$1],!1):``,r=[];return Object.entries(t.children).forEach(([i,o])=>{i!==m$1&&r.push(`${i}:${st$1(o,!1)}`)}),r.length>0?`${e}(${r.join(`//`)})`:e}else{let e=Js(t,(r,i)=>i===m$1?[st$1(t.children[m$1],!1)]:[`${i}:${st$1(r,!1)}`]);return Object.keys(t.children).length===1&&t.children[m$1]!=null?`${Wt$1(t)}/${e[0]}`:`${Wt$1(t)}/(${e.join(`//`)})`}}function uo$1(t){return encodeURIComponent(t).replace(/%40/g,`@`).replace(/%3A/gi,`:`).replace(/%24/g,`$`).replace(/%2C/gi,`,`)}function Vt$1(t){return uo$1(t).replace(/%3B/gi,`;`)}function ta(t){return encodeURI(t)}function pr$1(t){return uo$1(t).replace(/\(/g,`%28`).replace(/\)/g,`%29`).replace(/%26/gi,`&`)}function Yt$1(t){return decodeURIComponent(t)}function Yi(t){return Yt$1(t.replace(/\+/g,`%20`))}function co$1(t){return`${pr$1(t.path)}${na(t.parameters)}`}function na(t){return Object.entries(t).map(([n,e])=>`;${pr$1(n)}=${pr$1(e)}`).join(``)}function ra(t){let n=Object.entries(t).map(([e,r])=>Array.isArray(r)?r.map(i=>`${Vt$1(e)}=${Vt$1(i)}`).join(`&`):`${Vt$1(e)}=${Vt$1(r)}`).filter(e=>e);return n.length?`?${n.join(`&`)}`:``}var ia=/^[^\/()?;#]+/;function cr$1(t){let n=t.match(ia);return n?n[0]:``}var oa=/^[^\/()?;=#]+/;function sa(t){let n=t.match(oa);return n?n[0]:``}var aa=/^[^=?&#]+/;function ua(t){let n=t.match(aa);return n?n[0]:``}var ca=/^[^&#]+/;function la(t){let n=t.match(ca);return n?n[0]:``}var mr$1=class{url;remaining;constructor(n){this.url=n,this.remaining=n}parseRootSegment(){for(;this.consumeOptional(`/`););return this.remaining===``||this.peekStartsWith(`?`)||this.peekStartsWith(`#`)?new S([],{}):new S([],this.parseChildren())}parseQueryParams(){let n={};if(this.consumeOptional(`?`))do this.parseQueryParam(n);while(this.consumeOptional(`&`));return n}parseFragment(){return this.consumeOptional(`#`)?decodeURIComponent(this.remaining):null}parseChildren(n=0){if(n>50)throw new I(4010,!1);if(this.remaining===``)return{};this.consumeOptional(`/`);let e=[];for(this.peekStartsWith(`(`)||e.push(this.parseSegment());this.peekStartsWith(`/`)&&!this.peekStartsWith(`//`)&&!this.peekStartsWith(`/(`);)this.capture(`/`),e.push(this.parseSegment());let r={};this.peekStartsWith(`/(`)&&(this.capture(`/`),r=this.parseParens(!0,n));let i={};return this.peekStartsWith(`(`)&&(i=this.parseParens(!1,n)),(e.length>0||Object.keys(r).length>0)&&(i[m$1]=new S(e,r)),i}parseSegment(){let n=cr$1(this.remaining);if(n===``&&this.peekStartsWith(`;`))throw new I(4009,!1);return this.capture(n),new De$1(Yt$1(n),this.parseMatrixParams())}parseMatrixParams(){let n={};for(;this.consumeOptional(`;`);)this.parseParam(n);return n}parseParam(n){let e=sa(this.remaining);if(!e)return;this.capture(e);let r=``;if(this.consumeOptional(`=`)){let i=cr$1(this.remaining);i&&(r=i,this.capture(r))}n[Yt$1(e)]=Yt$1(r)}parseQueryParam(n){let e=ua(this.remaining);if(!e)return;this.capture(e);let r=``;if(this.consumeOptional(`=`)){let s=la(this.remaining);s&&(r=s,this.capture(r))}let i=Yi(e),o=Yi(r);if(Object.hasOwn(n,i)){let s=n[i];Array.isArray(s)||(s=[s],n[i]=s),s.push(o)}else n[i]=o}parseParens(n,e){let r=Object.create(null);for(this.capture(`(`);!this.consumeOptional(`)`)&&this.remaining.length>0;){let i=cr$1(this.remaining),o=this.remaining[i.length];if(o!==`/`&&o!==`)`&&o!==`;`)throw new I(4010,!1);let s;i.indexOf(`:`)>-1?(s=i.slice(0,i.indexOf(`:`)),this.capture(s),this.capture(`:`)):n&&(s=m$1);let u=this.parseChildren(e+1);r[s??m$1]=Object.keys(u).length===1&&u[m$1]?u[m$1]:new S([],u),this.consumeOptional(`//`)}return r}peekStartsWith(n){return this.remaining.startsWith(n)}consumeOptional(n){return this.peekStartsWith(n)?(this.remaining=this.remaining.substring(n.length),!0):!1}capture(n){if(!this.consumeOptional(n))throw new I(4011,!1)}};function lo$1(t){return t.segments.length>0?new S([],{[m$1]:t}):t}function ho(t){let n=Object.create(null);for(let[r,i]of Object.entries(t.children)){let o=ho(i);if(r===m$1&&o.segments.length===0&&o.hasChildren())for(let[s,u]of Object.entries(o.children))n[s]=u;else(o.segments.length>0||o.hasChildren())&&(n[r]=o)}return da(new S(t.segments,n))}function da(t){if(t.numberOfChildren===1&&t.children[m$1]){let n=t.children[m$1];return new S(t.segments.concat(n.segments),n.children)}return t}function Se(t){return t instanceof V$1}function fo$1(t,n,e=null,r=null,i=new ye$1){return po$1(go$1(t),n,e,r,i)}function go$1(t){let n;function e(o){let s={};for(let a of o.children){let c=e(a);s[a.outlet]=c}let u=new S(o.url,s);return o===t&&(n=u),u}let i=lo$1(e(t.root));return n??i}function po$1(t,n,e,r,i){let o=t;for(;o.parent;)o=o.parent;if(n.length===0)return lr$1(o,o,o,e,r,i);let s=ha(n);if(s.toRoot())return lr$1(o,o,new S([],{}),e,r,i);let u=fa(s,o,t),a=u.processChildren?ut$1(u.segmentGroup,u.index,s.commands):vo$1(u.segmentGroup,u.index,s.commands);return lr$1(o,u.segmentGroup,a,e,r,i)}function Kt(t){return typeof t==`object`&&t!=null&&!t.outlets&&!t.segmentPath}function dt$1(t){return typeof t==`object`&&t!=null&&t.outlets}function Zi(t,n,e){t||=`ɵ`;let r=new V$1;return r.queryParams={[t]:n},e.parse(e.serialize(r)).queryParams[t]}function lr$1(t,n,e,r,i,o){let s={};for(let[c,l]of Object.entries(r??{}))s[c]=Array.isArray(l)?l.map(d=>Zi(c,d,o)):Zi(c,l,o);let u;t===n?u=e:u=mo$1(t,n,e);return new V$1(lo$1(ho(u)),s,i)}function mo$1(t,n,e){let r=Object.create(null);return Object.entries(t.children).forEach(([i,o])=>{o===n?r[i]=e:r[i]=mo$1(o,n,e)}),new S(t.segments,r)}var Xt$1=class{isAbsolute;numberOfDoubleDots;commands;constructor(n,e,r){if(this.isAbsolute=n,this.numberOfDoubleDots=e,this.commands=r,n&&r.length>0&&Kt(r[0]))throw new I(4003,!1);let i=r.find(dt$1);if(i&&i!==Ys(r))throw new I(4004,!1)}toRoot(){return this.isAbsolute&&this.commands.length===1&&this.commands[0]==`/`}};function ha(t){if(typeof t[0]==`string`&&t.length===1&&t[0]===`/`)return new Xt$1(!0,0,t);let n=0,e=!1,r=t.reduce((i,o,s)=>{if(typeof o==`object`&&o!=null){if(o.outlets){let u={};return Object.entries(o.outlets).forEach(([a,c])=>{u[a]=typeof c==`string`?c.split(`/`):c}),[...i,{outlets:u}]}if(o.segmentPath)return[...i,o.segmentPath]}return typeof o!=`string`?[...i,o]:s===0?(o.split(`/`).forEach((u,a)=>{a==0&&u===`.`||(a==0&&u===``?e=!0:u===`..`?n++:u!=``&&i.push(u))}),i):[...i,o]},[]);return new Xt$1(e,n,r)}var Pe$1=class{segmentGroup;processChildren;index;constructor(n,e,r){this.segmentGroup=n,this.processChildren=e,this.index=r}};function fa(t,n,e){if(t.isAbsolute)return new Pe$1(n,!0,0);if(!e)return new Pe$1(n,!1,NaN);if(e.parent===null)return new Pe$1(e,!0,0);let r=Kt(t.commands[0])?0:1;return ga(e,e.segments.length-1+r,t.numberOfDoubleDots)}function ga(t,n,e){let r=t,i=n,o=e;for(;o>i;){if(o-=i,r=r.parent,!r)throw new I(4005,!1);i=r.segments.length}return new Pe$1(r,!1,i-o)}function pa(t){return dt$1(t[0])?t[0].outlets:{[m$1]:t}}function vo$1(t,n,e){if(t??=new S([],{}),t.segments.length===0&&t.hasChildren())return ut$1(t,n,e);let r=ma(t,n,e),i=e.slice(r.commandIndex);if(r.match&&r.pathIndex<t.segments.length){let o=new S(t.segments.slice(0,r.pathIndex),{});return o.children[m$1]=new S(t.segments.slice(r.pathIndex),t.children),ut$1(o,0,i)}else return r.match&&i.length===0?new S(t.segments,{}):r.match&&!t.hasChildren()?vr$1(t,n,e):r.match?ut$1(t,0,i):vr$1(t,n,e)}function ut$1(t,n,e){if(e.length===0)return new S(t.segments,{});{let r=pa(e),i=Object.create(null);if(Object.keys(r).some(o=>o!==m$1)&&t.children[m$1]&&t.numberOfChildren===1&&t.children[m$1].segments.length===0){let o=ut$1(t.children[m$1],n,e);return new S(t.segments,o.children)}return Object.entries(r).forEach(([o,s])=>{typeof s==`string`&&(s=[s]),s!==null&&(i[o]=vo$1(t.children[o],n,s))}),Object.entries(t.children).forEach(([o,s])=>{r[o]===void 0&&(i[o]=s)}),new S(t.segments,i)}}function ma(t,n,e){let r=0,i=n,o={match:!1,pathIndex:0,commandIndex:0};for(;i<t.segments.length;){if(r>=e.length)return o;let s=t.segments[i],u=e[r];if(dt$1(u))break;let a=`${u}`,c=r<e.length-1?e[r+1]:null;if(i>0&&a===void 0)break;if(a&&c&&typeof c==`object`&&c.outlets===void 0){if(!Xi(a,c,s))return o;r+=2}else{if(!Xi(a,{},s))return o;r++}i++}return{match:!0,pathIndex:i,commandIndex:r}}function vr$1(t,n,e){let r=t.segments.slice(0,n),i=0;for(;i<e.length;){let o=e[i];if(dt$1(o))return new S(r,va(o.outlets));if(i===0&&Kt(e[0])){let a=t.segments[n];r.push(new De$1(a.path,Ki$1(e[0]))),i++;continue}let s=dt$1(o)?o.outlets[m$1]:`${o}`,u=i<e.length-1?e[i+1]:null;s&&u&&Kt(u)?(r.push(new De$1(s,Ki$1(u))),i+=2):(r.push(new De$1(s,{})),i++)}return new S(r,{})}function va(t){let n={};return Object.entries(t).forEach(([e,r])=>{typeof r==`string`&&(r=[r]),r!==null&&(n[e]=vr$1(new S([],{}),0,r))}),n}function Ki$1(t){let n={};return Object.entries(t).forEach(([e,r])=>n[e]=`${r}`),n}function Xi(t,n,e){return t==e.path&&ae$1(n,e.parameters)}var ct$1=`imperative`;var T$2=(function(t){return t[t.NavigationStart=0]=`NavigationStart`,t[t.NavigationEnd=1]=`NavigationEnd`,t[t.NavigationCancel=2]=`NavigationCancel`,t[t.NavigationError=3]=`NavigationError`,t[t.RoutesRecognized=4]=`RoutesRecognized`,t[t.ResolveStart=5]=`ResolveStart`,t[t.ResolveEnd=6]=`ResolveEnd`,t[t.GuardsCheckStart=7]=`GuardsCheckStart`,t[t.GuardsCheckEnd=8]=`GuardsCheckEnd`,t[t.RouteConfigLoadStart=9]=`RouteConfigLoadStart`,t[t.RouteConfigLoadEnd=10]=`RouteConfigLoadEnd`,t[t.ChildActivationStart=11]=`ChildActivationStart`,t[t.ChildActivationEnd=12]=`ChildActivationEnd`,t[t.ActivationStart=13]=`ActivationStart`,t[t.ActivationEnd=14]=`ActivationEnd`,t[t.Scroll=15]=`Scroll`,t[t.NavigationSkipped=16]=`NavigationSkipped`,t})(T$2||{});var G$1=class{id;url;constructor(n,e){this.id=n,this.url=e}};var Re$1=class extends G$1{type=T$2.NavigationStart;navigationTrigger;restoredState;constructor(n,e,r=`imperative`,i=null){super(n,e),this.navigationTrigger=r,this.restoredState=i}toString(){return`NavigationStart(id: ${this.id}, url: '${this.url}')`}};var ue$1=class extends G$1{urlAfterRedirects;type=T$2.NavigationEnd;constructor(n,e,r){super(n,e),this.urlAfterRedirects=r}toString(){return`NavigationEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}')`}};var N$2=(function(t){return t[t.Redirect=0]=`Redirect`,t[t.SupersededByNewNavigation=1]=`SupersededByNewNavigation`,t[t.NoDataFromResolver=2]=`NoDataFromResolver`,t[t.GuardRejected=3]=`GuardRejected`,t[t.Aborted=4]=`Aborted`,t})(N$2||{});var ht$1=(function(t){return t[t.IgnoredSameUrlNavigation=0]=`IgnoredSameUrlNavigation`,t[t.IgnoredByUrlHandlingStrategy=1]=`IgnoredByUrlHandlingStrategy`,t})(ht$1||{});var X$1=class extends G$1{reason;code;type=T$2.NavigationCancel;constructor(n,e,r,i){super(n,e),this.reason=r,this.code=i}toString(){return`NavigationCancel(id: ${this.id}, url: '${this.url}')`}};function Do$1(t){return t instanceof X$1&&(t.code===N$2.Redirect||t.code===N$2.SupersededByNewNavigation)}var he$1=class extends G$1{reason;code;type=T$2.NavigationSkipped;constructor(n,e,r,i){super(n,e),this.reason=r,this.code=i}};var be$1=class extends G$1{error;target;type=T$2.NavigationError;constructor(n,e,r,i){super(n,e),this.error=r,this.target=i}toString(){return`NavigationError(id: ${this.id}, url: '${this.url}', error: ${this.error})`}};var ft=class extends G$1{urlAfterRedirects;state;type=T$2.RoutesRecognized;constructor(n,e,r,i){super(n,e),this.urlAfterRedirects=r,this.state=i}toString(){return`RoutesRecognized(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var Qt$1=class extends G$1{urlAfterRedirects;state;type=T$2.GuardsCheckStart;constructor(n,e,r,i){super(n,e),this.urlAfterRedirects=r,this.state=i}toString(){return`GuardsCheckStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var Jt$1=class extends G$1{urlAfterRedirects;state;shouldActivate;type=T$2.GuardsCheckEnd;constructor(n,e,r,i,o){super(n,e),this.urlAfterRedirects=r,this.state=i,this.shouldActivate=o}toString(){return`GuardsCheckEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state}, shouldActivate: ${this.shouldActivate})`}};var en=class extends G$1{urlAfterRedirects;state;type=T$2.ResolveStart;constructor(n,e,r,i){super(n,e),this.urlAfterRedirects=r,this.state=i}toString(){return`ResolveStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var tn=class extends G$1{urlAfterRedirects;state;type=T$2.ResolveEnd;constructor(n,e,r,i){super(n,e),this.urlAfterRedirects=r,this.state=i}toString(){return`ResolveEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}};var nn=class{route;type=T$2.RouteConfigLoadStart;constructor(n){this.route=n}toString(){return`RouteConfigLoadStart(path: ${this.route.path})`}};var rn=class{route;type=T$2.RouteConfigLoadEnd;constructor(n){this.route=n}toString(){return`RouteConfigLoadEnd(path: ${this.route.path})`}};var on=class{snapshot;type=T$2.ChildActivationStart;constructor(n){this.snapshot=n}toString(){return`ChildActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var sn=class{snapshot;type=T$2.ChildActivationEnd;constructor(n){this.snapshot=n}toString(){return`ChildActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var an=class{snapshot;type=T$2.ActivationStart;constructor(n){this.snapshot=n}toString(){return`ActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var un=class{snapshot;type=T$2.ActivationEnd;constructor(n){this.snapshot=n}toString(){return`ActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||``}')`}};var xe$1=class{};var gt=class{};var ke$1=class{url;navigationBehaviorOptions;constructor(n,e){this.url=n,this.navigationBehaviorOptions=e}};function Da(t){return!(t instanceof xe$1)&&!(t instanceof ke$1)&&!(t instanceof gt)}var cn=class{rootInjector;outlet=null;route=null;children;attachRef=null;get injector(){return this.route?.snapshot._environmentInjector??this.rootInjector}constructor(n){this.rootInjector=n,this.children=new ze(this.rootInjector)}};var ze=(()=>{class t{rootInjector;contexts=new Map;constructor(e){this.rootInjector=e}onChildOutletCreated(e,r){let i=this.getOrCreateContext(e);i.outlet=r,this.contexts.set(e,i)}onChildOutletDestroyed(e){let r=this.getContext(e);r&&(r.outlet=null,r.attachRef=null)}onOutletDeactivated(){let e=this.contexts;return this.contexts=new Map,e}onOutletReAttached(e){this.contexts=e}getOrCreateContext(e){let r=this.getContext(e);return r||(r=new cn(this.rootInjector),this.contexts.set(e,r)),r}getContext(e){return this.contexts.get(e)||null}static ɵfac=function(r){return new(r||t)(z$2(K$2))};static ɵprov=L({token:t,factory:t.ɵfac,providedIn:`root`})}return t})();var ln=class{_root;constructor(n){this._root=n}get root(){return this._root.value}parent(n){let e=this.pathFromRoot(n);return e.length>1?e[e.length-2]:null}children(n){let e=Dr(n,this._root);return e?e.children.map(r=>r.value):[]}firstChild(n){let e=Dr(n,this._root);return e&&e.children.length>0?e.children[0].value:null}siblings(n){let e=yr$1(n,this._root);return e.length<2?[]:e[e.length-2].children.map(i=>i.value).filter(i=>i!==n)}pathFromRoot(n){return yr$1(n,this._root).map(e=>e.value)}};function Dr(t,n){if(t===n.value)return n;for(let e of n.children){let r=Dr(t,e);if(r)return r}return null}function yr$1(t,n){if(t===n.value)return[n];for(let e of n.children){let r=yr$1(t,e);if(r.length)return r.unshift(n),r}return[]}var z$1=class{value;children;constructor(n,e){this.value=n,this.children=e}toString(){return`TreeNode(${this.value})`}};function Le$1(t){let n={};return t&&t.children.forEach(e=>n[e.value.outlet]=e),n}var pt$1=class extends ln{snapshot;constructor(n,e){super(n),this.snapshot=e,Ir$1(this,n)}toString(){return this.snapshot.toString()}};function yo$1(t,n){let e=ya(t,n),r=new Nn([new De$1(``,{})]),i=new Nn({}),o=new Nn({}),a=new fe$1(r,i,new Nn({}),new Nn(``),o,m$1,t,e.root);return a.snapshot=e.root,new pt$1(new z$1(a,[]),e)}function ya(t,n){return new mt$1(``,new z$1(new Be$1([],{},{},``,{},m$1,t,null,{},n),[]))}var fe$1=class{urlSubject;paramsSubject;queryParamsSubject;fragmentSubject;dataSubject;outlet;component;snapshot;_futureSnapshot;_routerState;_paramMap;_queryParamMap;title;url;params;queryParams;fragment;data;resources;_localInjector;pending;paramsSignal;queryParamsSignal;paramMapSignal;queryParamMapSignal;fragmentSignal;dataSignal;constructor(n,e,r,i,o,s,u,a){this.urlSubject=n,this.paramsSubject=e,this.queryParamsSubject=r,this.fragmentSubject=i,this.dataSubject=o,this.outlet=s,this.component=u,this._futureSnapshot=a,this.title=this.dataSubject?.pipe(oe$1(c=>c[yt]))??Ai$2(void 0),this.url=n,this.params=e,this.queryParams=r,this.fragment=i,this.data=o}get routeConfig(){return this._futureSnapshot.routeConfig}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=this.params.pipe(oe$1(n=>Ee(n))),this._paramMap}get queryParamMap(){return this._queryParamMap??=this.queryParams.pipe(oe$1(n=>Ee(n))),this._queryParamMap}toString(){return this.snapshot?this.snapshot.toString():`Future(${this._futureSnapshot})`}_setPending(n){this._futureSnapshot=n,this.pending?.set(!0)}};var Sa=`always`;function Mr$1(t,n,e){let r,{routeConfig:i}=t;return n!==null&&(e===`always`||i?.path===``||!n.component&&!n.routeConfig?.loadComponent)?r={params:P$1(P$1({},n.params),t.params),data:P$1(P$1({},n.data),t.data),resolve:P$1(P$1(P$1(P$1({},t.data),n.data),i?.data),t._resolvedData)}:r={params:P$1({},t.params),data:P$1({},t.data),resolve:P$1(P$1({},t.data),t._resolvedData??{})},i&&Co$1(i)&&(r.resolve[yt]=i.title),r}var Be$1=class{url;params;queryParams;fragment;data;outlet;component;routeConfig;_resolve;_resolvedData;_routerState;_paramMap;_queryParamMap;_environmentInjector;resources;get title(){return this.data?.[yt]}constructor(n,e,r,i,o,s,u,a,c,l){this.url=n,this.params=e,this.queryParams=r,this.fragment=i,this.data=o,this.outlet=s,this.component=u,this.routeConfig=a,this._resolve=c,this._environmentInjector=l}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=Ee(this.params),this._paramMap}get queryParamMap(){return this._queryParamMap??=Ee(this.queryParams),this._queryParamMap}toString(){return`Route(url:'${this.url.map(r=>r.toString()).join(`/`)}', path:'${this.routeConfig?this.routeConfig.path:``}')`}};var mt$1=class extends ln{url;constructor(n,e){super(e),this.url=n,Ir$1(this,e)}toString(){return So$1(this._root)}};function Ir$1(t,n){n.value._routerState=t,n.children.forEach(e=>Ir$1(t,e))}function So$1(t){let n=t.children.length>0?` { ${t.children.map(So$1).join(`, `)} } `:``;return`${t.value}${n}`}function dr$1(t){if(t.snapshot){let n=t.snapshot,e=t._futureSnapshot;t.snapshot=e,ae$1(n.queryParams,e.queryParams)||t.queryParamsSubject.next(e.queryParams),n.fragment!==e.fragment&&t.fragmentSubject.next(e.fragment),ae$1(n.params,e.params)||t.paramsSubject.next(e.params),Ws(n.url,e.url)||t.urlSubject.next(e.url),ae$1(n.data,e.data)||t.dataSubject.next(e.data)}else t.snapshot=t._futureSnapshot,t.dataSubject.next(t._futureSnapshot.data)}function Sr$1(t,n){let e=ae$1(t.params,n.params)&&Qs(t.url,n.url),r=!t.parent!=!n.parent;return e&&!r&&(!t.parent||Sr$1(t.parent,n.parent))}function Co$1(t){return typeof t.title==`string`||t.title===null}var wo$1=new _(``);var Tr$1=(()=>{class t{activated=null;get activatedComponentRef(){return this.activated}_activatedRoute=null;name=m$1;activateEvents=new Ae$2;deactivateEvents=new Ae$2;attachEvents=new Ae$2;detachEvents=new Ae$2;routerOutletData=Yk();parentContexts=g$1(ze);location=g$1(di$1);changeDetector=g$1(Xk);inputBinder=g$1(St,{optional:!0});supportsBindingToComponentInputs=!0;ngOnChanges(e){if(e.name){let{firstChange:r,previousValue:i}=e.name;if(r)return;this.isTrackedInParentContexts(i)&&(this.deactivate(),this.parentContexts.onChildOutletDestroyed(i)),this.initializeOutletWithName()}}ngOnDestroy(){this.isTrackedInParentContexts(this.name)&&this.parentContexts.onChildOutletDestroyed(this.name),this.inputBinder?.unsubscribeFromRouteData(this)}isTrackedInParentContexts(e){return this.parentContexts.getContext(e)?.outlet===this}ngOnInit(){this.initializeOutletWithName()}initializeOutletWithName(){if(this.parentContexts.onChildOutletCreated(this.name,this),this.activated)return;let e=this.parentContexts.getContext(this.name);e?.route&&(e.attachRef?this.attach(e.attachRef,e.route):this.activateWith(e.route,e.injector))}get isActivated(){return!!this.activated}get component(){if(!this.activated)throw new I(4012,!1);return this.activated.instance}get activatedRoute(){if(!this.activated)throw new I(4012,!1);return this._activatedRoute}get activatedRouteData(){return this._activatedRoute?this._activatedRoute.snapshot.data:{}}detach(){if(!this.activated)throw new I(4012,!1);this.location.detach();let e=this.activated;return this.activated=null,this._activatedRoute=null,this.detachEvents.emit(e.instance),e}attach(e,r){this.activated=e,this._activatedRoute=r,this.location.insert(e.hostView),this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),this.attachEvents.emit(e.instance)}deactivate(){if(this.activated){let e=this.component;this.activated.destroy(),this.activated=null,this._activatedRoute=null,this.deactivateEvents.emit(e)}}activateWith(e,r){if(this.isActivated)throw new I(4013,!1);this._activatedRoute=e;let i=this.location,s=e.snapshot.component,u=this.parentContexts.getOrCreateContext(this.name).children,a=new Cr$1(e,u,i.injector,this.routerOutletData);this.activated=i.createComponent(s,{index:i.length,injector:a,environmentInjector:r}),this.changeDetector.markForCheck(),this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),this.activateEvents.emit(this.activated.instance)}static ɵfac=function(r){return new(r||t)};static ɵdir=Ov({type:t,selectors:[[`router-outlet`]],inputs:{name:`name`,routerOutletData:[1,`routerOutletData`]},outputs:{activateEvents:`activate`,deactivateEvents:`deactivate`,attachEvents:`attach`,detachEvents:`detach`},exportAs:[`outlet`],features:[wg]})}return t})();var Cr$1=class{route;childContexts;parent;outletData;constructor(n,e,r,i){this.route=n,this.childContexts=e,this.parent=r,this.outletData=i}get(n,e){return n===fe$1?this.route:n===ze?this.childContexts:n===wo$1?this.outletData:this.parent.get(n,e)}};var St=new _(``);var Eo$1=(()=>{class t{options;feature;outletDataSubscriptions=new Map;outletSeenKeys=new Map;outletEffects=new Map;constructor(e,r=null){this.options=e,this.feature=r,this.options.queryParams??=!0}bindActivatedRouteToOutletComponent(e,r){this.unsubscribeFromRouteData(e),this.subscribeToRouteData(e,r)}unsubscribeFromRouteData(e){this.outletDataSubscriptions.get(e)?.unsubscribe(),this.outletDataSubscriptions.delete(e),this.outletSeenKeys.delete(e),this.outletEffects.get(e)?.forEach(r=>r.destroy()),this.outletEffects.delete(e)}subscribeToRouteData(e,r){let{activatedRoute:i}=e,o=[],s=[];if(this.feature?.createResourceOutletBindingEffects&&e.activatedComponentRef){let{handledKeys:a,createdEffects:c}=this.feature.createResourceOutletBindingEffects(e.activatedComponentRef,i,r);o.push(...c),s=a}o.length>0&&this.outletEffects.set(e,o);let u=fh([this.options.queryParams?i.queryParams:Ai$2({}),i.params,i.data]).pipe(ki$2(([a,c,l],d)=>(l=P$1(P$1(P$1(P$1({},a),c),l),i.resources||{}),d===0?Ai$2(l):Promise.resolve(l)))).subscribe(a=>{if(!e.isActivated||!e.activatedComponentRef||e.activatedRoute!==i||i.component===null){this.unsubscribeFromRouteData(e);return}let c=nP(i.component);if(!c){this.unsubscribeFromRouteData(e);return}let l=this.outletSeenKeys.get(e);l||(l=new Set,this.outletSeenKeys.set(e,l));for(let h of Object.keys(a))l.add(h);let d=this.options.unmatchedInputBehavior??`alwaysUndefined`;for(let{templateName:h}of c.inputs){if(s.includes(h))continue;let p=a[h];(p!==void 0||d===`alwaysUndefined`||l.has(h))&&e.activatedComponentRef.setInput(h,p)}});this.outletDataSubscriptions.set(e,u)}static ɵfac=function(r){Wy()};static ɵprov=L({token:t,factory:t.ɵfac})}return t})();var Fr$1=(()=>{class t{static ɵfac=function(r){return new(r||t)};static ɵcmp=xv({type:t,selectors:[[`ng-component`]],exportAs:[`emptyRouterOutlet`],decls:1,vars:0,template:function(r,i){r&1&&Hf(0,`router-outlet`)},dependencies:[Tr$1],encapsulation:2,changeDetection:1})}return t})();function Or$1(t){let n=t.children&&t.children.map(Or$1),e=n?$(P$1({},t),{children:n}):P$1({},t);return!e.component&&!e.loadComponent&&(n||e.loadChildren)&&e.outlet&&e.outlet!==m$1&&(e.component=Fr$1),e}function Ca(t,n,e){let r=new Set;return{newlyCreatedRoutes:r,state:new pt$1(vt(t,n._root,e?e._root:void 0,r),n)}}function vt(t,n,e,r){if(e&&t.shouldReuseRoute(n.value,e.value.snapshot)){let i=e.value;i._setPending(n.value);return new z$1(i,wa(t,n,e,r))}else{if(t.shouldAttach(n.value)){let s=t.retrieve(n.value);if(s!==null){let u=s.route;return u.value._setPending(n.value),u.children=n.children.map(a=>vt(t,a,void 0,r)),u}}let i=Ea(n.value);i._setPending(n.value),r.add(i);return new z$1(i,n.children.map(s=>vt(t,s,void 0,r)))}}function wa(t,n,e,r){return n.children.map(i=>{for(let o of e.children)if(t.shouldReuseRoute(i.value,o.value.snapshot))return vt(t,i,o,r);return vt(t,i,void 0,r)})}function Ea(t){return new fe$1(new Nn(t.url),new Nn(t.params),new Nn(t.queryParams),new Nn(t.fragment),new Nn(t.data),t.outlet,t.component,t)}var je$1=class{redirectTo;navigationBehaviorOptions;constructor(n,e){this.redirectTo=n,this.navigationBehaviorOptions=e}};var Ro$1=`ngNavigationCancelingError`;function dn(t,n){let{redirectTo:e,navigationBehaviorOptions:r}=Se(n)?{redirectTo:n,navigationBehaviorOptions:void 0}:n,i=bo$1(!1,N$2.Redirect);return i.url=e,i.navigationBehaviorOptions=r,i}function bo$1(t,n){let e=new Error(`NavigationCancelingError: ${t||``}`);return e[Ro$1]=!0,e.cancellationCode=n,e}function Ra(t){return Ao$1(t)&&Se(t.url)}function Ao$1(t){return!!t&&t[Ro$1]}var wr$1=class{routeReuseStrategy;futureState;currState;forwardEvent;inputBindingEnabled;constructor(n,e,r,i,o){this.routeReuseStrategy=n,this.futureState=e,this.currState=r,this.forwardEvent=i,this.inputBindingEnabled=o}activate(n){let e=this.futureState._root,r=this.currState?this.currState._root:null;this.deactivateChildRoutes(e,r,n),dr$1(this.futureState.root),this.activateChildRoutes(e,r,n)}deactivateChildRoutes(n,e,r){let i=Le$1(e);n.children.forEach(o=>{let s=o.value.outlet;this.deactivateRoutes(o,i[s],r),delete i[s]}),Object.values(i).forEach(o=>{this.deactivateRouteAndItsChildren(o,r)})}deactivateRoutes(n,e,r){let i=n.value,o=e?e.value:null;if(i===o)if(i.component){let s=r.getContext(i.outlet);s&&this.deactivateChildRoutes(n,e,s.children)}else this.deactivateChildRoutes(n,e,r);else o&&this.deactivateRouteAndItsChildren(e,r)}deactivateRouteAndItsChildren(n,e){n.value.component&&this.routeReuseStrategy.shouldDetach(n.value.snapshot)?this.detachAndStoreRouteSubtree(n,e):this.deactivateRouteAndOutlet(n,e)}detachAndStoreRouteSubtree(n,e){let r=e.getContext(n.value.outlet),i=r&&n.value.component?r.children:e,o=Le$1(n);for(let s of Object.values(o))this.deactivateRouteAndItsChildren(s,i);if(r&&r.outlet){let s=r.outlet.detach(),u=r.children.onOutletDeactivated();this.routeReuseStrategy.store(n.value.snapshot,{componentRef:s,route:n,contexts:u})}}deactivateRouteAndOutlet(n,e){let r=e.getContext(n.value.outlet),i=r&&n.value.component?r.children:e,o=Le$1(n);for(let s of Object.values(o))this.deactivateRouteAndItsChildren(s,i);r&&(r.outlet&&(r.outlet.deactivate(),r.children.onOutletDeactivated()),r.attachRef=null,r.route=null),n.value._localInjector?.destroy()}activateChildRoutes(n,e,r){let i=Le$1(e);n.children.forEach(o=>{this.activateRoutes(o,i[o.value.outlet],r),this.forwardEvent(new un(o.value.snapshot))}),n.children.length&&this.forwardEvent(new sn(n.value.snapshot))}activateRoutes(n,e,r){let i=n.value,o=e?e.value:null;if(dr$1(i),i===o)if(i.component){let s=r.getOrCreateContext(i.outlet);this.activateChildRoutes(n,e,s.children)}else this.activateChildRoutes(n,e,r);else if(i.component){let s=r.getOrCreateContext(i.outlet);if(this.routeReuseStrategy.shouldAttach(i.snapshot)){let u=this.routeReuseStrategy.retrieve(i.snapshot);this.routeReuseStrategy.store(i.snapshot,null),s.children.onOutletReAttached(u.contexts),s.attachRef=u.componentRef,s.route=u.route.value,s.outlet&&s.outlet.attach(u.componentRef,u.route.value),dr$1(u.route.value),this.activateChildRoutes(n,null,s.children)}else s.attachRef=null,s.route=i,s.outlet&&s.outlet.activateWith(i,s.injector),this.activateChildRoutes(n,null,s.children)}else this.activateChildRoutes(n,null,r)}};var hn=class{path;route;constructor(n){this.path=n,this.route=this.path[this.path.length-1]}};var Ue$1=class{component;route;constructor(n,e){this.component=n,this.route=e}};function ba(t,n,e){let r=t._root;return at$1(r,n?n._root:null,e,[r.value])}function Aa(t){let n=t.routeConfig?t.routeConfig.canActivateChild:null;return!n||n.length===0?null:{node:t,guards:n}}function Ve$1(t,n){let e=Symbol(),r=n.get(t,e);return r===e?typeof t==`function`&&!Nh(t)?t:n.get(t):r}function at$1(t,n,e,r,i={canDeactivateChecks:[],canActivateChecks:[]}){let o=Le$1(n);return t.children.forEach(s=>{_a(s,o[s.value.outlet],e,r.concat([s.value]),i),delete o[s.value.outlet]}),Object.entries(o).forEach(([s,u])=>lt$1(u,e.getContext(s),e,i)),i}function _a(t,n,e,r,i={canDeactivateChecks:[],canActivateChecks:[]}){let o=t.value,s=n?n.value:null,u=e?e.getContext(t.value.outlet):null;if(s&&o.routeConfig===s.routeConfig){let a=Ma(s,o,o.routeConfig.runGuardsAndResolvers);a?i.canActivateChecks.push(new hn(r)):(o.data=s.data,o._resolvedData=s._resolvedData),o.component?at$1(t,n,u?u.children:null,r,i):at$1(t,n,e,r,i),a&&u&&u.outlet&&u.outlet.isActivated&&i.canDeactivateChecks.push(new Ue$1(u.outlet.component,s))}else s&&lt$1(n,u,e,i),i.canActivateChecks.push(new hn(r)),o.component?at$1(t,null,u?u.children:null,r,i):at$1(t,null,e,r,i);return i}function Ma(t,n,e){if(typeof e==`function`)return rn$1(n._environmentInjector,()=>e(t,n));switch(e){case`pathParamsChange`:return!we(t.url,n.url);case`pathParamsOrQueryParamsChange`:return!we(t.url,n.url)||!ae$1(t.queryParams,n.queryParams);case`always`:return!0;case`paramsOrQueryParamsChange`:return!Sr$1(t,n)||!ae$1(t.queryParams,n.queryParams);default:return!Sr$1(t,n)}}function lt$1(t,n,e,r){let i=Le$1(t),o=t.value;Object.entries(i).forEach(([s,u])=>{o.component?n?lt$1(u,n.children.getContext(s),n.children,r):lt$1(u,null,null,r):lt$1(u,e?e.getContext(s):null,e,r)}),o.component?n&&n.outlet&&n.outlet.isActivated?r.canDeactivateChecks.push(new Ue$1(n.outlet.component,o)):r.canDeactivateChecks.push(new Ue$1(null,o)):r.canDeactivateChecks.push(new Ue$1(null,o))}function Ct(t){return typeof t==`function`}function Ia(t){return typeof t==`boolean`}function Ta(t){return t&&Ct(t.canLoad)}function Fa(t){return t&&Ct(t.canActivate)}function Oa(t){return t&&Ct(t.canActivateChild)}function Na(t){return t&&Ct(t.canDeactivate)}function La(t){return t&&Ct(t.canMatch)}function _o$1(t){return t instanceof Sn||t?.name===`EmptyError`}var Gt$1=Symbol(`INITIAL_VALUE`);function $e(){return ki$2(t=>fh(t.map(n=>n.pipe(Fi$1(1),nl(Gt$1)))).pipe(oe$1(n=>{for(let e of n)if(e!==!0){if(e===Gt$1)return Gt$1;if(e===!1||Pa(e))return e}return!0}),zt$1(n=>n!==Gt$1),Fi$1(1)))}function Pa(t){return Se(t)||t instanceof je$1}function Mo$1(t){return t.aborted?Ai$2(void 0).pipe(Fi$1(1)):new M$2(n=>{let e=()=>{n.next(),n.complete()};return t.addEventListener(`abort`,e),()=>t.removeEventListener(`abort`,e)})}function Io$1(t){return vh(Mo$1(t))}function Ua(t){return dt$2(n=>{let{targetSnapshot:e,currentSnapshot:r,guards:{canActivateChecks:i,canDeactivateChecks:o}}=n;return o.length===0&&i.length===0?Ai$2($(P$1({},n),{guardsResult:!0})):xa(o,e,r).pipe(dt$2(s=>s&&Ia(s)?ka(e,i,t):Ai$2(s)),oe$1(s=>$(P$1({},n),{guardsResult:s})))})}function xa(t,n,e){return Ge$2(t).pipe(dt$2(r=>za(r.component,r.route,e,n)),mh(r=>r!==!0,!0))}function ka(t,n,e){return Ge$2(n).pipe(Li$2(r=>Qr$1(ja(r.route.parent,e),Ba(r.route,e),Ha(t,r.path),$a(t,r.route))),mh(r=>r!==!0,!0))}function Ba(t,n){return t!==null&&n&&n(new an(t)),Ai$2(!0)}function ja(t,n){return t!==null&&n&&n(new on(t)),Ai$2(!0)}function $a(t,n){let e=n.routeConfig?n.routeConfig.canActivate:null;if(!e||e.length===0)return Ai$2(!0);return Ai$2(e.map(i=>hh(()=>{let o=n._environmentInjector,s=Ve$1(i,o);return Ae$1(Fa(s)?s.canActivate(n,t):rn$1(o,()=>s(n,t))).pipe(mh())}))).pipe($e())}function Ha(t,n){let e=n[n.length-1];return Ai$2(n.slice(0,n.length-1).reverse().map(o=>Aa(o)).filter(o=>o!==null).map(o=>hh(()=>{return Ai$2(o.guards.map(u=>{let a=o.node._environmentInjector,c=Ve$1(u,a);return Ae$1(Oa(c)?c.canActivateChild(e,t):rn$1(a,()=>c(e,t))).pipe(mh())})).pipe($e())}))).pipe($e())}function za(t,n,e,r){let i=n&&n.routeConfig?n.routeConfig.canDeactivate:null;if(!i||i.length===0)return Ai$2(!0);return Ai$2(i.map(s=>{let u=n._environmentInjector,a=Ve$1(s,u);return Ae$1(Na(a)?a.canDeactivate(t,n,e,r):rn$1(u,()=>a(t,n,e,r))).pipe(mh())})).pipe($e())}function Va(t,n,e,r,i){let o=n.canLoad;if(o===void 0||o.length===0)return Ai$2(!0);return Ai$2(o.map(u=>{let a=Ve$1(u,t),l=Ae$1(Ta(a)?a.canLoad(n,e):rn$1(t,()=>a(n,e)));return i?l.pipe(Io$1(i)):l})).pipe($e(),To$1(r))}function To$1(t){return Wp(Qc(n=>{if(typeof n!=`boolean`)throw dn(t,n)}),oe$1(n=>n===!0))}function Ga(t,n,e,r,i,o){let s=n.canMatch;if(!s||s.length===0)return Ai$2(!0);return Ai$2(s.map(a=>{let c=Ve$1(a,t);return Ae$1(La(c)?c.canMatch(n,e,i):rn$1(t,()=>c(n,e,i))).pipe(Io$1(o))})).pipe($e(),To$1(r))}var de$1=class t extends Error{segmentGroup;constructor(n){super(),this.segmentGroup=n||null,Object.setPrototypeOf(this,t.prototype)}};var Dt=class t extends Error{urlTree;constructor(n){super(),this.urlTree=n,Object.setPrototypeOf(this,t.prototype)}};function qa(t){throw new I(4e3,!1)}function Wa(t){throw bo$1(!1,N$2.GuardRejected)}var Er$1=class{urlSerializer;urlTree;constructor(n,e){this.urlSerializer=n,this.urlTree=e}async lineralizeSegments(n,e){let r=[],i=e.root;for(;;){if(r=r.concat(i.segments),i.numberOfChildren===0)return r;if(i.numberOfChildren>1||!i.children[m$1])throw qa(`${n.redirectTo}`);i=i.children[m$1]}}async applyRedirectCommands(n,e,r,i,o){let s=await Ya(e,i,o);if(s instanceof V$1)throw new Dt(s);let u=this.applyRedirectCreateUrlTree(s,this.urlSerializer.parse(s),n,r);if(s[0]===`/`)throw new Dt(u);return u}applyRedirectCreateUrlTree(n,e,r,i){return new V$1(this.createSegmentGroup(n,e.root,r,i),this.createQueryParams(e.queryParams,this.urlTree.queryParams),e.fragment)}createQueryParams(n,e){let r={};return Object.entries(n).forEach(([i,o])=>{if(typeof o==`string`&&o[0]===`:`){let u=o.substring(1);r[i]=e[u]}else r[i]=o}),r}createSegmentGroup(n,e,r,i){let o=this.createSegments(n,e.segments,r,i),s=Object.create(null);return Object.entries(e.children).forEach(([u,a])=>{s[u]=this.createSegmentGroup(n,a,r,i)}),new S(o,s)}createSegments(n,e,r,i){return e.map(o=>o.path[0]===`:`?this.findPosParam(n,o,i):this.findOrReturn(o,r))}findPosParam(n,e,r){let i=r[e.path.substring(1)];if(!i)throw new I(4001,!1);return i}findOrReturn(n,e){let r=0;for(let i of e){if(i.path===n.path)return e.splice(r),i;r++}return n}};function Ya(t,n,e){if(typeof t==`string`)return Promise.resolve(t);let r=t;return Zt$1(Ae$1(rn$1(e,()=>r(n))))}function Za(t,n){return t.providers&&!t._injector&&(t._injector=Sf(t.providers,n,`Route: ${t.path}`)),t._injector??n}function re(t){return t.outlet||m$1}function Ka(t,n){let e=t.filter(r=>re(r)===n);return e.push(...t.filter(r=>re(r)!==n)),e}var Rr$1={matched:!1,consumedSegments:[],remainingSegments:[],parameters:{},positionalParamSegments:{}};function Fo$1(t){return{routeConfig:t.routeConfig,url:t.url,params:t.params,queryParams:t.queryParams,fragment:t.fragment,data:t.data,outlet:t.outlet,title:t.title,paramMap:t.paramMap,queryParamMap:t.queryParamMap}}function Xa(t,n,e,r,i,o,s){let u=Oo$1(t,n,e);if(!u.matched)return Ai$2(u);let a=Fo$1(o(u));return r=Za(n,r),Ga(r,n,e,i,a,s).pipe(oe$1(c=>c===!0?u:P$1({},Rr$1)))}function Oo$1(t,n,e){if(n.path===``)return n.pathMatch===`full`&&(t.hasChildren()||e.length>0)?P$1({},Rr$1):{matched:!0,consumedSegments:[],remainingSegments:e,parameters:{},positionalParamSegments:{}};let i=(n.matcher||eo$1)(e,t,n);if(!i)return P$1({},Rr$1);let o={};Object.entries(i.posParams??{}).forEach(([u,a])=>{o[u]=a.path});let s=i.consumed.length>0?P$1(P$1({},o),i.consumed[i.consumed.length-1].parameters):o;return{matched:!0,consumedSegments:i.consumed,remainingSegments:e.slice(i.consumed.length),parameters:s,positionalParamSegments:i.posParams??{}}}function Qi(t,n,e,r,i){return e.length>0&&eu(t,e,r,i)?{segmentGroup:new S(n,Ja(r,new S(e,t.children))),slicedSegments:[]}:e.length===0&&tu(t,e,r)?{segmentGroup:new S(t.segments,Qa(t,e,r,t.children)),slicedSegments:e}:{segmentGroup:new S(t.segments,t.children),slicedSegments:e}}function Qa(t,n,e,r){let i={};for(let o of e)if(gn(t,n,o)&&!r[re(o)]){let s=new S([],{});i[re(o)]=s}return P$1(P$1({},r),i)}function Ja(t,n){let e={};e[m$1]=n;for(let r of t)if(r.path===``&&re(r)!==m$1){let i=new S([],{});e[re(r)]=i}return e}function eu(t,n,e,r){return e.some(i=>!gn(t,n,i)||!(re(i)!==m$1)?!1:!(r!==void 0&&re(i)===r))}function tu(t,n,e){return e.some(r=>gn(t,n,r))}function gn(t,n,e){return(t.hasChildren()||n.length>0)&&e.pathMatch===`full`?!1:e.path===``}function nu(t,n,e){return n.length===0&&!t.children[e]}var br$1=class{};async function ru(t,n,e,r,i,o,s,u){return new Ar$1(t,n,e,r,i,s,o,u).recognize()}var iu=31;var Ar$1=class{injector;configLoader;rootComponentType;config;urlTree;paramsInheritanceStrategy;urlSerializer;abortSignal;applyRedirects;absoluteRedirectCount=0;allowRedirects=!0;constructor(n,e,r,i,o,s,u,a){this.injector=n,this.configLoader=e,this.rootComponentType=r,this.config=i,this.urlTree=o,this.paramsInheritanceStrategy=s,this.urlSerializer=u,this.abortSignal=a,this.applyRedirects=new Er$1(this.urlSerializer,this.urlTree)}noMatchError(n){return new I(4002,`'${n.segmentGroup}'`)}async recognize(){let n=Qi(this.urlTree.root,[],[],this.config).segmentGroup,{children:e,rootSnapshot:r}=await this.match(n),o=new mt$1(``,new z$1(r,e)),s=fo$1(r,[],this.urlTree.queryParams,this.urlTree.fragment);return s.queryParams=this.urlTree.queryParams,o.url=this.urlSerializer.serialize(s),{state:o,tree:s}}async match(n){let e=new Be$1([],Object.freeze({}),Object.freeze(P$1({},this.urlTree.queryParams)),this.urlTree.fragment,Object.freeze({}),m$1,this.rootComponentType,null,{},this.injector);try{return{children:await this.processSegmentGroup(this.injector,this.config,n,m$1,e),rootSnapshot:e}}catch(r){if(r instanceof Dt)return this.urlTree=r.urlTree,this.match(r.urlTree.root);throw r instanceof de$1?this.noMatchError(r):r}}async processSegmentGroup(n,e,r,i,o){if(r.segments.length===0&&r.hasChildren())return this.processChildren(n,e,r,o);let s=await this.processSegment(n,e,r,r.segments,i,!0,o);return s instanceof z$1?[s]:[]}async processChildren(n,e,r,i){let o=[];for(let a of Object.keys(r.children))a===`primary`?o.unshift(a):o.push(a);let s=[];for(let a of o){let c=r.children[a],l=Ka(e,a),d=await this.processSegmentGroup(n,l,c,a,i);s.push(...d)}let u=No$1(s);return ou(u),u}async processSegment(n,e,r,i,o,s,u){for(let a of e)try{return await this.processSegmentAgainstRoute(a._injector??n,e,a,r,i,o,s,u)}catch(c){if(c instanceof de$1||_o$1(c))continue;throw c}if(nu(r,i,o))return new br$1;throw new de$1(r)}async processSegmentAgainstRoute(n,e,r,i,o,s,u,a){if(re(r)!==s&&(s===m$1||!gn(i,o,r)))throw new de$1(i);if(r.redirectTo===void 0)return this.matchSegmentAgainstRoute(n,i,r,o,s,a);if(this.allowRedirects&&u)return this.expandSegmentAgainstRouteUsingRedirect(n,i,e,r,o,s,a);throw new de$1(i)}async expandSegmentAgainstRouteUsingRedirect(n,e,r,i,o,s,u){let{matched:a,parameters:c,consumedSegments:l,positionalParamSegments:d,remainingSegments:h}=Oo$1(e,i,o);if(!a)throw new de$1(e);typeof i.redirectTo==`string`&&i.redirectTo[0]===`/`&&(this.absoluteRedirectCount++,this.absoluteRedirectCount>iu&&(this.allowRedirects=!1));let p=this.createSnapshot(n,i,o,c,u);if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let w=await this.applyRedirects.applyRedirectCommands(l,i.redirectTo,d,Fo$1(p),n),j=await this.applyRedirects.lineralizeSegments(i,w);return this.processSegment(n,r,e,j.concat(h),s,!1,u)}createSnapshot(n,e,r,i,o){let s=new Be$1(r,i,Object.freeze(P$1({},this.urlTree.queryParams)),this.urlTree.fragment,au(e),re(e),e.component??e._loadedComponent??null,e,uu(e),n),u=Mr$1(s,o,this.paramsInheritanceStrategy);return s.params=Object.freeze(u.params),s.data=Object.freeze(u.data),s}async matchSegmentAgainstRoute(n,e,r,i,o,s){if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let u=ie=>this.createSnapshot(n,r,ie.consumedSegments,ie.parameters,s),a=await Zt$1(Xa(e,r,i,n,this.urlSerializer,u,this.abortSignal));if(r.path===`**`&&(e.children={}),!a?.matched)throw new de$1(e);n=r._injector??n;let{routes:c}=await this.getChildConfig(n,r,i),l=r._loadedInjector??n,{parameters:d,consumedSegments:h,remainingSegments:p}=a,w=this.createSnapshot(n,r,h,d,s),{segmentGroup:j,slicedSegments:$}=Qi(e,h,p,c,o);if($.length===0&&j.hasChildren())return new z$1(w,await this.processChildren(l,c,j,w));if(c.length===0&&$.length===0)return new z$1(w,[]);let ge=re(r)===o,Q=await this.processSegment(l,c,j,$,ge?m$1:o,!0,w);return new z$1(w,Q instanceof z$1?[Q]:[])}async getChildConfig(n,e,r){if(e.children)return{routes:e.children,injector:n};if(e.loadChildren){if(e._loadedRoutes!==void 0){let o=e._loadedNgModuleFactory;return o&&!e._loadedInjector&&(e._loadedInjector=o.create(n).injector),{routes:e._loadedRoutes,injector:e._loadedInjector}}if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);if(await Zt$1(Va(n,e,r,this.urlSerializer,this.abortSignal))){let o=await this.configLoader.loadChildren(n,e);return e._loadedRoutes=o.routes,e._loadedInjector=o.injector,e._loadedNgModuleFactory=o.factory,o}throw Wa(e)}return{routes:[],injector:n}}};function ou(t){t.sort((n,e)=>n.value.outlet===m$1?-1:e.value.outlet===m$1?1:n.value.outlet.localeCompare(e.value.outlet))}function su(t){let n=t.value.routeConfig;return n&&n.path===``}function No$1(t){let n=[],e=new Set;for(let r of t){if(!su(r)){n.push(r);continue}let i=n.find(o=>r.value.routeConfig===o.value.routeConfig);i!==void 0?(i.children.push(...r.children),e.add(i)):n.push(r)}for(let r of e){let i=No$1(r.children);n.push(new z$1(r.value,i))}return n.filter(r=>!e.has(r))}function au(t){return t.data||{}}function uu(t){return t.resolve||{}}function cu(t,n,e,r,i,o,s){return dt$2(async u=>{let{state:a,tree:c}=await ru(t,n,e,r,u.extractedUrl,i,o,s);return $(P$1({},u),{targetSnapshot:a,urlAfterRedirects:c})})}function lu(t){return dt$2(n=>{let{targetSnapshot:e,guards:{canActivateChecks:r}}=n;if(!r.length)return Ai$2(n);let i=new Set(r.map(u=>u.route)),o=new Set;for(let u of i)if(!o.has(u))for(let a of Lo$1(u))o.add(a);let s=0;return Ge$2(o).pipe(Li$2(u=>i.has(u)?du(u,e,t):(u.data=Mr$1(u,u.parent,t).resolve,Ai$2(void 0))),Qc(()=>s++),yh(1),dt$2(u=>s===o.size?Ai$2(n):xn))})}function Lo$1(t){return[t,...t.children.map(e=>Lo$1(e)).flat()]}function du(t,n,e){let r=t.routeConfig,i=t._resolve;return r?.title!==void 0&&!Co$1(r)&&(i[yt]=r.title),hh(()=>(t.data=Mr$1(t,t.parent,e).resolve,hu(i,t,n).pipe(oe$1(o=>(t._resolvedData=o,t.data=P$1(P$1({},t.data),o),null)))))}function hu(t,n,e){let r=fr$1(t);if(r.length===0)return Ai$2({});let i={};return Ge$2(r).pipe(dt$2(o=>fu(t[o],n,e).pipe(mh(),Qc(s=>{if(s instanceof je$1)throw dn(new ye$1,s);i[o]=s}))),yh(1),oe$1(()=>i),Ri$1(o=>_o$1(o)?xn:uh(o)))}function fu(t,n,e){let r=n._environmentInjector,i=Ve$1(t,r);return Ae$1(i.resolve?i.resolve(n,e):rn$1(r,()=>i(n,e)))}var Nr$1=new _(``);function _r$1(t){return ki$2(n=>{let e=t(n);return e?Ge$2(e).pipe(oe$1(()=>n)):Ai$2(n)})}var Lr$1=(()=>{class t{buildTitle(e){let r,i=e.root;for(;i!==void 0;)r=this.getResolvedTitleForRoute(i)??r,i=i.children.find(o=>o.outlet===m$1);return r}getResolvedTitleForRoute(e){return e.data[yt]}static ɵfac=function(r){return new(r||t)};static ɵprov=it$2({token:t,factory:()=>g$1(Po$1)})}return t})();var Po$1=(()=>{class t extends Lr$1{title;constructor(e){super(),this.title=e}updateTitle(e){let r=this.buildTitle(e);r!==void 0&&this.title.setTitle(r)}static ɵfac=function(r){return new(r||t)(z$2(qi))};static ɵprov=L({token:t,factory:t.ɵfac,providedIn:`root`})}return t})();var Ge$1=new _(``,{factory:()=>({})});var wt=new _(``);var Uo$1=(()=>{class t{componentLoaders=new WeakMap;childrenLoaders=new WeakMap;onLoadStartListener;onLoadEndListener;compiler=g$1(ZE);async loadComponent(e,r){if(this.componentLoaders.get(r))return this.componentLoaders.get(r);if(r._loadedComponent)return Promise.resolve(r._loadedComponent);this.onLoadStartListener&&this.onLoadStartListener(r);let i=(async()=>{try{let s=await ko$1(Qk(await no$1(rn$1(e,()=>r.loadComponent()))));return this.onLoadEndListener&&this.onLoadEndListener(r),r._loadedComponent=s,s}finally{this.componentLoaders.delete(r)}})();return this.componentLoaders.set(r,i),i}loadChildren(e,r){if(this.childrenLoaders.get(r))return this.childrenLoaders.get(r);if(r._loadedRoutes)return Promise.resolve({routes:r._loadedRoutes,injector:r._loadedInjector});this.onLoadStartListener&&this.onLoadStartListener(r);let i=(async()=>{try{let o=await xo$1(r,this.compiler,e,this.onLoadEndListener);return r._loadedRoutes=o.routes,r._loadedInjector=o.injector,r._loadedNgModuleFactory=o.factory,o}finally{this.childrenLoaders.delete(r)}})();return this.childrenLoaders.set(r,i),i}static ɵfac=function(r){return new(r||t)};static ɵprov=it$2({token:t,factory:t.ɵfac})}return t})();async function xo$1(t,n,e,r){let o=await ko$1(Qk(await no$1(rn$1(e,()=>t.loadChildren())))),s;o instanceof xf||Array.isArray(o)?s=o:s=await n.compileModuleAsync(o),r&&r(t);let u,a,l;return Array.isArray(s)?a=s:(u=s.create(e).injector,l=s,a=u.get(wt,[],{optional:!0,self:!0}).flat()),{routes:a.map(Or$1),injector:u,factory:l}}async function ko$1(t){return t}var pn=(()=>{class t{static ɵfac=function(r){return new(r||t)};static ɵprov=it$2({token:t,factory:()=>g$1(gu)})}return t})();var gu=(()=>{class t{shouldProcessUrl(e){return!0}extract(e){return e}merge(e,r){return e}static ɵfac=function(r){return new(r||t)};static ɵprov=it$2({token:t,factory:t.ɵfac})}return t})();var Pr$1=new _(``);var Ur$1=new _(``);function Bo$1(t,n,e){let r=t.get(Ur$1),i=t.get(nt$2);if(!i.startViewTransition||r.skipNextTransition)return r.skipNextTransition=!1,new Promise(c=>setTimeout(c));let o,s=new Promise(c=>{o=c}),u=i.startViewTransition(()=>(o(),pu(t)));u.updateCallbackDone.catch(c=>{}),u.ready.catch(c=>{}),u.finished.catch(c=>{});let{onViewTransitionCreated:a}=r;return a&&rn$1(t,()=>a({transition:u,from:n,to:e})),s}function pu(t){return new Promise(n=>{Nm({read:()=>setTimeout(n)},{injector:t})})}var mu=()=>{};var jo$1=new _(``);var $o$1=(()=>{class t{currentNavigation=Mo$2(null,{equal:()=>!1});currentTransition=null;lastSuccessfulNavigation=Mo$2(null);events=new ee$1;transitionAbortWithErrorSubject=new ee$1;configLoader=g$1(Uo$1);environmentInjector=g$1(K$2);destroyRef=g$1(ae$2);urlSerializer=g$1(He$1);rootContexts=g$1(ze);location=g$1(Ce);inputBindingEnabled=g$1(St,{optional:!0})!==null;titleStrategy=g$1(Lr$1);options=g$1(Ge$1,{optional:!0})||{};paramsInheritanceStrategy=this.options.paramsInheritanceStrategy||Sa;urlHandlingStrategy=g$1(pn);createViewTransition=g$1(Pr$1,{optional:!0});navigationErrorHandler=g$1(jo$1,{optional:!0});routerResourcesFeature=g$1(Nr$1,{optional:!0});navigationId=0;get hasRequestedNavigation(){return this.navigationId!==0}transitions;afterPreactivation=()=>Ai$2(void 0);rootComponentType=null;destroyed=!1;constructor(){let e=i=>this.events.next(new nn(i)),r=i=>this.events.next(new rn(i));this.configLoader.onLoadEndListener=r,this.configLoader.onLoadStartListener=e,this.destroyRef.onDestroy(()=>{this.destroyed=!0})}complete(){this.transitions?.complete()}handleNavigationRequest(e){let r=++this.navigationId;Ir$2(()=>{this.transitions?.next($(P$1({},e),{extractedUrl:this.urlHandlingStrategy.extract(e.rawUrl),targetSnapshot:null,targetRouterState:null,guards:{canActivateChecks:[],canDeactivateChecks:[]},guardsResult:null,id:r,routesRecognizeHandler:{},beforeActivateHandler:{}}))})}setupNavigations(e){return this.transitions=new Nn(null),this.transitions.pipe(zt$1(r=>r!==null),ki$2(r=>{let i=!0,o=!1,s=new AbortController,u=()=>!o&&this.currentTransition?.id===r.id;return Ai$2(r).pipe(ki$2(a=>{if(this.navigationId>r.id)return this.cancelNavigationTransition(r,``,N$2.SupersededByNewNavigation),xn;this.currentTransition=r;let c=this.lastSuccessfulNavigation();this.currentNavigation.set({id:a.id,initialUrl:a.rawUrl,extractedUrl:a.extractedUrl,targetBrowserUrl:typeof a.extras.browserUrl==`string`?this.urlSerializer.parse(a.extras.browserUrl):a.extras.browserUrl,trigger:a.source,extras:a.extras,previousNavigation:c?$(P$1({},c),{previousNavigation:null}):null,abort:()=>s.abort(),routesRecognizeHandler:a.routesRecognizeHandler,beforeActivateHandler:a.beforeActivateHandler});let l=!e.navigated||this.isUpdatingInternalState()||this.isUpdatedBrowserUrl(),d=a.extras.onSameUrlNavigation??e.onSameUrlNavigation;if(!l&&d!==`reload`)return this.events.next(new he$1(a.id,this.urlSerializer.serialize(a.rawUrl),``,ht$1.IgnoredSameUrlNavigation)),a.resolve(!1),xn;if(this.urlHandlingStrategy.shouldProcessUrl(a.rawUrl))return Ai$2(a).pipe(ki$2(h=>(this.events.next(new Re$1(h.id,this.urlSerializer.serialize(h.extractedUrl),h.source,h.restoredState)),h.id!==this.navigationId?xn:Promise.resolve(h))),cu(this.environmentInjector,this.configLoader,this.rootComponentType,e.config,this.urlSerializer,this.paramsInheritanceStrategy,s.signal),Qc(h=>{r.targetSnapshot=h.targetSnapshot,r.urlAfterRedirects=h.urlAfterRedirects,this.currentNavigation.update(p=>(p.finalUrl=h.urlAfterRedirects,p)),this.events.next(new gt)}),ki$2(h=>Ge$2(r.routesRecognizeHandler.deferredHandle??Ai$2(void 0)).pipe(oe$1(()=>h))),Qc(()=>{let h=new ft(a.id,this.urlSerializer.serialize(a.extractedUrl),this.urlSerializer.serialize(a.urlAfterRedirects),a.targetSnapshot);this.events.next(h)}));if(l&&this.urlHandlingStrategy.shouldProcessUrl(a.currentRawUrl)){let{id:h,extractedUrl:p,source:w,restoredState:j,extras:$$1}=a,ge=new Re$1(h,this.urlSerializer.serialize(p),w,j);this.events.next(ge);let Q=yo$1(this.rootComponentType,this.environmentInjector).snapshot;return this.currentTransition=r=$(P$1({},a),{targetSnapshot:Q,urlAfterRedirects:p,extras:$(P$1({},$$1),{skipLocationChange:!1,replaceUrl:!1})}),this.currentNavigation.update(ie=>(ie.finalUrl=p,ie)),Ai$2(r)}else return this.events.next(new he$1(a.id,this.urlSerializer.serialize(a.extractedUrl),``,ht$1.IgnoredByUrlHandlingStrategy)),a.resolve(!1),xn}),oe$1(a=>{let c=new Qt$1(a.id,this.urlSerializer.serialize(a.extractedUrl),this.urlSerializer.serialize(a.urlAfterRedirects),a.targetSnapshot);return this.events.next(c),this.currentTransition=r=$(P$1({},a),{guards:ba(a.targetSnapshot,a.currentSnapshot,this.rootContexts)}),r}),Ua(a=>this.events.next(a)),ki$2(a=>{if(r.guardsResult=a.guardsResult,a.guardsResult&&typeof a.guardsResult!=`boolean`)throw dn(this.urlSerializer,a.guardsResult);let c=new Jt$1(a.id,this.urlSerializer.serialize(a.extractedUrl),this.urlSerializer.serialize(a.urlAfterRedirects),a.targetSnapshot,!!a.guardsResult);if(this.events.next(c),!u())return xn;if(!a.guardsResult)return this.cancelNavigationTransition(a,``,N$2.GuardRejected),xn;if(a.guards.canActivateChecks.length===0)return Ai$2(a);let l=new en(a.id,this.urlSerializer.serialize(a.extractedUrl),this.urlSerializer.serialize(a.urlAfterRedirects),a.targetSnapshot);if(this.events.next(l),!u())return xn;let d=!1;return Ai$2(a).pipe(lu(this.paramsInheritanceStrategy),Qc({next:()=>{d=!0;let h=new tn(a.id,this.urlSerializer.serialize(a.extractedUrl),this.urlSerializer.serialize(a.urlAfterRedirects),a.targetSnapshot);this.events.next(h)},complete:()=>{d||this.cancelNavigationTransition(a,``,N$2.NoDataFromResolver)}}))}),_r$1(a=>{let c=d=>{let h=[];if(d.routeConfig?._loadedComponent)d.component=d.routeConfig?._loadedComponent;else if(d.routeConfig?.loadComponent){let p=d._environmentInjector;h.push(this.configLoader.loadComponent(p,d.routeConfig).then(w=>{d.component=w}))}for(let p of d.children)h.push(...c(p));return h},l=c(a.targetSnapshot.root);return l.length===0?Ai$2(a):Ge$2(Promise.all(l).then(()=>a))}),ki$2(a=>{let{newlyCreatedRoutes:c,state:l}=Ca(e.routeReuseStrategy,a.targetSnapshot,a.currentRouterState);return this.currentTransition=r=a=$(P$1({},a),{targetRouterState:l,newlyCreatedRoutes:c}),this.currentNavigation.update(d=>(d.targetRouterState=l,d)),Ai$2(a)}),this.routerResourcesFeature?.setupAndRunResources(s.signal)??(a=>a),_r$1(()=>this.afterPreactivation()),ki$2(()=>{let{currentSnapshot:a,targetSnapshot:c}=r,l=this.createViewTransition?.(this.environmentInjector,a.root,c.root);return l?Ge$2(l).pipe(oe$1(()=>r)):Ai$2(r)}),Fi$1(1),ki$2(a=>{i=!1,this.events.next(new xe$1);let c=r.beforeActivateHandler.deferredHandle;return c?Ge$2(c.then(()=>a)):Ai$2(a)}),Qc(a=>{new wr$1(e.routeReuseStrategy,r.targetRouterState,r.currentRouterState,c=>this.events.next(c),this.inputBindingEnabled).activate(this.rootContexts),a.newlyCreatedRoutes?.clear(),u()&&(Ho$1(a.targetRouterState),o=!0,this.currentNavigation.update(c=>(c.abort=mu,c)),this.lastSuccessfulNavigation.set(Ir$2(this.currentNavigation)),this.events.next(new ue$1(a.id,this.urlSerializer.serialize(a.extractedUrl),this.urlSerializer.serialize(a.urlAfterRedirects))),this.titleStrategy?.updateTitle(a.targetRouterState.snapshot),a.resolve(!0))}),vh(Mo$1(s.signal).pipe(zt$1(()=>!o&&i),Qc(()=>{this.cancelNavigationTransition(r,s.signal.reason+``,N$2.Aborted)}))),Qc({complete:()=>{o=!0}}),vh(this.transitionAbortWithErrorSubject.pipe(Qc(a=>{throw a}))),qr$1(()=>{s.abort(),o||this.cancelNavigationTransition(r,``,N$2.SupersededByNewNavigation),this.currentTransition?.id===r.id&&(this.currentNavigation.set(null),this.currentTransition=null)}),Ri$1(a=>{if(o=!0,Ji(r),this.destroyed)return r.resolve(!1),xn;if(Ao$1(a))this.events.next(new X$1(r.id,this.urlSerializer.serialize(r.extractedUrl),a.message,a.cancellationCode)),Ra(a)?this.events.next(new ke$1(a.url,a.navigationBehaviorOptions)):r.resolve(!1);else{let c=new be$1(r.id,this.urlSerializer.serialize(r.extractedUrl),a,r.targetSnapshot??void 0);try{let l=rn$1(this.environmentInjector,()=>this.navigationErrorHandler?.(c));if(l instanceof je$1){let{message:d,cancellationCode:h}=dn(this.urlSerializer,l);this.events.next(new X$1(r.id,this.urlSerializer.serialize(r.extractedUrl),d,h)),this.events.next(new ke$1(l.redirectTo,l.navigationBehaviorOptions))}else throw this.events.next(c),a}catch(l){this.options.resolveNavigationPromiseOnError?r.resolve(!1):r.reject(l)}}return xn}))}))}cancelNavigationTransition(e,r,i){Ji(e);let o=new X$1(e.id,this.urlSerializer.serialize(e.extractedUrl),r,i);this.events.next(o),e.resolve(!1)}isUpdatingInternalState(){return this.currentTransition?.extractedUrl.toString()!==this.currentTransition?.currentUrlTree.toString()}isUpdatedBrowserUrl(){let e=this.urlHandlingStrategy.extract(this.urlSerializer.parse(this.location.path(!0))),r=Ir$2(this.currentNavigation),i=r?.targetBrowserUrl??r?.extractedUrl;return e.toString()!==i?.toString()&&!r?.extras.skipLocationChange}static ɵfac=function(r){return new(r||t)};static ɵprov=it$2({token:t,factory:t.ɵfac})}return t})();function vu(t){return t!==ct$1}function Ji(t){for(let n of t.newlyCreatedRoutes??[])n._localInjector?.destroy(),n._localInjector=void 0;Ho$1(t.targetRouterState)}function Ho$1(t){if(!t)return;let n=e=>{e.value.pending?.set(!1),e.children.forEach(n)};n(t._root)}var zo$1=new _(``);var Vo$1=(()=>{class t{static ɵfac=function(r){return new(r||t)};static ɵprov=it$2({token:t,factory:()=>g$1(Du)})}return t})();var fn=class{shouldDetach(n){return!1}store(n,e){}shouldAttach(n){return!1}retrieve(n){return null}shouldReuseRoute(n,e){return n.routeConfig===e.routeConfig}shouldDestroyInjector(n){return!0}};var Du=(()=>{class t extends fn{static ɵfac=function(r){return new(r||t)};static ɵprov=it$2({token:t,factory:t.ɵfac})}return t})();var mn=(()=>{class t{urlSerializer=g$1(He$1);options=g$1(Ge$1,{optional:!0})||{};canceledNavigationResolution=this.options.canceledNavigationResolution||`replace`;location=g$1(Ce);urlHandlingStrategy=g$1(pn);urlUpdateStrategy=this.options.urlUpdateStrategy||`deferred`;currentUrlTree=new V$1;getCurrentUrlTree(){return this.currentUrlTree}rawUrlTree=this.currentUrlTree;getRawUrlTree(){return this.rawUrlTree}createBrowserPath({finalUrl:e,initialUrl:r,targetBrowserUrl:i}){let o=e!==void 0?this.urlHandlingStrategy.merge(e,r):r,s=i??o;return s instanceof V$1?this.urlSerializer.serialize(s):s}routerUrlState(e){return e?.targetBrowserUrl===void 0||e?.finalUrl===void 0?{}:{ɵrouterUrl:this.urlSerializer.serialize(e.finalUrl)}}commitTransition({targetRouterState:e,finalUrl:r,initialUrl:i}){r&&e?(this.currentUrlTree=r,this.rawUrlTree=this.urlHandlingStrategy.merge(r,i),this.routerState=e):this.rawUrlTree=i}routerState=yo$1(null,g$1(K$2));getRouterState(){return this.routerState}_stateMemento=this.createStateMemento();get stateMemento(){return this._stateMemento}updateStateMemento(){this._stateMemento=this.createStateMemento()}createStateMemento(){return{rawUrlTree:this.rawUrlTree,currentUrlTree:this.currentUrlTree,routerState:this.routerState}}restoredState(){return this.location.getState()}static ɵfac=function(r){return new(r||t)};static ɵprov=it$2({token:t,factory:()=>g$1(yu)})}return t})();var yu=(()=>{class t extends mn{currentPageId=0;lastSuccessfulId=-1;get browserPageId(){return this.canceledNavigationResolution!==`computed`?this.currentPageId:this.restoredState()?.ɵrouterPageId??this.currentPageId}registerNonRouterCurrentEntryChangeListener(e){return this.location.subscribe(r=>{r.type===`popstate`&&setTimeout(()=>{e(r.url,r.state,`popstate`,{replaceUrl:!0})})})}handleRouterEvent(e,r){e instanceof Re$1?this.updateStateMemento():e instanceof he$1?this.commitTransition(r):e instanceof ft?this.urlUpdateStrategy===`eager`&&(r.extras.skipLocationChange||this.setBrowserUrl(this.createBrowserPath(r),r)):e instanceof xe$1?(this.commitTransition(r),this.urlUpdateStrategy===`deferred`&&!r.extras.skipLocationChange&&this.setBrowserUrl(this.createBrowserPath(r),r)):e instanceof X$1&&!Do$1(e)?this.restoreHistory(r):e instanceof be$1?this.restoreHistory(r,!0):e instanceof ue$1&&(this.lastSuccessfulId=e.id,this.currentPageId=this.browserPageId)}setBrowserUrl(e,r){let{extras:i,id:o}=r,{replaceUrl:s,state:u}=i;if(this.location.isCurrentPathEqualTo(e)||s){let a=this.browserPageId,c=P$1(P$1({},u),this.generateNgRouterState(o,a,r));this.location.replaceState(e,``,c)}else{let a=P$1(P$1({},u),this.generateNgRouterState(o,this.browserPageId+1,r));this.location.go(e,``,a)}}restoreHistory(e,r=!1){if(this.canceledNavigationResolution===`computed`){let i=this.browserPageId,o=this.currentPageId-i;o!==0?this.location.historyGo(o):this.getCurrentUrlTree()===e.finalUrl&&o===0&&(this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}else this.canceledNavigationResolution===`replace`&&(r&&this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}resetInternalState({finalUrl:e}){this.routerState=this.stateMemento.routerState,this.currentUrlTree=this.stateMemento.currentUrlTree,this.rawUrlTree=this.urlHandlingStrategy.merge(this.currentUrlTree,e??this.rawUrlTree)}resetUrlToCurrentUrlTree(){this.location.replaceState(this.urlSerializer.serialize(this.getRawUrlTree()),``,this.generateNgRouterState(this.lastSuccessfulId,this.currentPageId))}generateNgRouterState(e,r,i){return this.canceledNavigationResolution===`computed`?P$1({navigationId:e,ɵrouterPageId:r},this.routerUrlState(i)):P$1({navigationId:e},this.routerUrlState(i))}static ɵfac=function(r){return new(r||t)};static ɵprov=it$2({token:t,factory:t.ɵfac})}return t})();function xr$1(t,n){t.events.pipe(zt$1(e=>e instanceof ue$1||e instanceof X$1||e instanceof be$1||e instanceof he$1),oe$1(e=>e instanceof ue$1||e instanceof he$1?0:(e instanceof X$1?e.code===N$2.Redirect||e.code===N$2.SupersededByNewNavigation:!1)?2:1),zt$1(e=>e!==2),Fi$1(1)).subscribe(()=>{n()})}var qe$1=(()=>{class t{get currentUrlTree(){return this.stateManager.getCurrentUrlTree()}get rawUrlTree(){return this.stateManager.getRawUrlTree()}disposed=!1;nonRouterCurrentEntryChangeSubscription;console=g$1(qv);stateManager=g$1(mn);options=g$1(Ge$1,{optional:!0})||{};pendingTasks=g$1(Rt);urlUpdateStrategy=this.options.urlUpdateStrategy||`deferred`;navigationTransitions=g$1($o$1);urlSerializer=g$1(He$1);location=g$1(Ce);urlHandlingStrategy=g$1(pn);injector=g$1(K$2);_events=new ee$1;get events(){return this._events}get routerState(){return this.stateManager.getRouterState()}navigated=!1;routeReuseStrategy=g$1(Vo$1);injectorCleanup=g$1(zo$1,{optional:!0});onSameUrlNavigation=this.options.onSameUrlNavigation||`ignore`;config=g$1(wt,{optional:!0})?.flat()??[];componentInputBindingEnabled=!!g$1(St,{optional:!0});currentNavigation=this.navigationTransitions.currentNavigation.asReadonly();constructor(){this.resetConfig(this.config),this.navigationTransitions.setupNavigations(this).subscribe({error:e=>{}}),this.subscribeToNavigationEvents()}eventsSubscription=new W$1;subscribeToNavigationEvents(){let e=this.navigationTransitions.events.subscribe(r=>{try{let i=this.navigationTransitions.currentTransition,o=Ir$2(this.navigationTransitions.currentNavigation);if(i!==null&&o!==null){if(this.stateManager.handleRouterEvent(r,o),r instanceof X$1&&r.code!==N$2.Redirect&&r.code!==N$2.SupersededByNewNavigation)this.navigated=!0;else if(r instanceof ue$1)this.navigated=!0,this.injectorCleanup?.(this.routeReuseStrategy,this.routerState,this.config);else if(r instanceof ke$1){let s=r.navigationBehaviorOptions,u=this.urlHandlingStrategy.merge(r.url,i.currentRawUrl),a=P$1({scroll:i.extras.scroll,browserUrl:i.extras.browserUrl,info:i.extras.info,skipLocationChange:i.extras.skipLocationChange,replaceUrl:i.extras.replaceUrl||this.urlUpdateStrategy===`eager`||vu(i.source)},s);this.scheduleNavigation(u,ct$1,null,a,{resolve:i.resolve,reject:i.reject,promise:i.promise})}}Da(r)&&this._events.next(r)}catch(i){this.navigationTransitions.transitionAbortWithErrorSubject.next(i)}});this.eventsSubscription.add(e)}resetRootComponentType(e){this.routerState.root.component=e,this.navigationTransitions.rootComponentType=e}initialNavigation(){this.setUpLocationChangeListener(),this.navigationTransitions.hasRequestedNavigation||this.navigateToSyncWithBrowser(this.location.path(!0),ct$1,this.stateManager.restoredState(),{replaceUrl:!0})}setUpLocationChangeListener(){this.nonRouterCurrentEntryChangeSubscription??=this.stateManager.registerNonRouterCurrentEntryChangeListener((e,r,i,o)=>{this.navigateToSyncWithBrowser(e,i,r,o)})}navigateToSyncWithBrowser(e,r,i,o){let s=i?.navigationId?i:null,u=i?.ɵrouterUrl??e;if(i?.ɵrouterUrl&&(o=$(P$1({},o),{browserUrl:e})),i){let c=P$1({},i);delete c.navigationId,delete c.ɵrouterPageId,delete c.ɵrouterUrl,Object.keys(c).length!==0&&(o.state=c)}let a=this.parseUrl(u);this.scheduleNavigation(a,r,s,o).catch(c=>{this.disposed||this.injector.get(Ot$2)(c)})}get url(){return this.serializeUrl(this.currentUrlTree)}getCurrentNavigation(){return Ir$2(this.navigationTransitions.currentNavigation)}get lastSuccessfulNavigation(){return this.navigationTransitions.lastSuccessfulNavigation}resetConfig(e){this.config=e.map(Or$1),this.navigated=!1}ngOnDestroy(){this.dispose()}dispose(){this._events.unsubscribe(),this.navigationTransitions.complete(),this.nonRouterCurrentEntryChangeSubscription?.unsubscribe(),this.nonRouterCurrentEntryChangeSubscription=void 0,this.disposed=!0,this.eventsSubscription.unsubscribe()}createUrlTree(e,r={}){let{relativeTo:i,queryParams:o,fragment:s,queryParamsHandling:u,preserveFragment:a}=r,c=a?this.currentUrlTree.fragment:s,l=null;switch(u??this.options.defaultQueryParamsHandling){case`merge`:l=P$1(P$1({},this.currentUrlTree.queryParams),o);break;case`preserve`:l=this.currentUrlTree.queryParams;break;default:l=o||null}l!==null&&(l=this.removeEmptyProps(l));let d;try{d=go$1(i?i.snapshot:this.routerState.snapshot.root)}catch{(typeof e[0]!=`string`||e[0][0]!==`/`)&&(e=[]),d=this.currentUrlTree.root}return po$1(d,e,l,c??null,this.urlSerializer)}navigateByUrl(e,r={skipLocationChange:!1}){let i=Se(e)?e:this.parseUrl(e),o=this.urlHandlingStrategy.merge(i,this.rawUrlTree);return this.scheduleNavigation(o,ct$1,null,r)}navigate(e,r={skipLocationChange:!1}){return Su(e),this.navigateByUrl(this.createUrlTree(e,r),r)}serializeUrl(e){return this.urlSerializer.serialize(e)}parseUrl(e){try{return this.urlSerializer.parse(e)}catch{return this.console.warn(Xt$2(4018,!1)),this.urlSerializer.parse(`/`)}}isActive(e,r){let i;if(r===!0?i=P$1({},io$1):r===!1?i=P$1({},gr$1):i=P$1(P$1({},gr$1),r),Se(e))return Wi(this.currentUrlTree,e,i);let o=this.parseUrl(e);return Wi(this.currentUrlTree,o,i)}removeEmptyProps(e){return Object.entries(e).reduce((r,[i,o])=>(o!=null&&(r[i]=o),r),{})}scheduleNavigation(e,r,i,o,s){if(this.disposed)return Promise.resolve(!1);let u,a,c;s?(u=s.resolve,a=s.reject,c=s.promise):c=new Promise((d,h)=>{u=d,a=h});let l=this.pendingTasks.add();return xr$1(this,()=>{queueMicrotask(()=>this.pendingTasks.remove(l))}),this.navigationTransitions.handleNavigationRequest({source:r,restoredState:i,currentUrlTree:this.currentUrlTree,currentRawUrl:this.currentUrlTree,rawUrl:e,extras:o,resolve:u,reject:a,promise:c,currentSnapshot:this.routerState.snapshot,currentRouterState:this.routerState}),c.catch(Promise.reject.bind(Promise))}static ɵfac=function(r){return new(r||t)};static ɵprov=it$2({token:t,factory:t.ɵfac})}return t})();function Su(t){for(let n=0;n<t.length;n++)if(t[n]==null)throw new I(4008,!1)}var Eu=(()=>{class t{router=g$1(qe$1);stateManager=g$1(mn);fragment=Mo$2(``);queryParams=Mo$2({});path=Mo$2(``);serializer=g$1(He$1);constructor(){this.updateState(),this.router.events?.subscribe(e=>{e instanceof ue$1&&this.updateState()})}updateState(){let{fragment:e,root:r,queryParams:i}=this.stateManager.getCurrentUrlTree();this.fragment.set(e),this.queryParams.set(i),this.path.set(this.serializer.serialize(new V$1(r)))}static ɵfac=function(r){return new(r||t)};static ɵprov=it$2({token:t,factory:t.ɵfac})}return t})();var Go$1=(()=>{class t{router;route;tabIndexAttribute;renderer;el;locationStrategy;hrefAttributeValue=g$1(new up(`href`),{optional:!0});reactiveHref=eI(()=>this.isAnchorElement?this.computeHref(this._urlTree()):this.hrefAttributeValue);get href(){return Ir$2(this.reactiveHref)}set href(e){this.reactiveHref.set(e)}set target(e){this._target.set(e)}get target(){return Ir$2(this._target)}_target=Mo$2(void 0);set queryParams(e){this._queryParams.set(e)}get queryParams(){return Ir$2(this._queryParams)}_queryParams=Mo$2(void 0,{equal:()=>!1});set fragment(e){this._fragment.set(e)}get fragment(){return Ir$2(this._fragment)}_fragment=Mo$2(void 0);set queryParamsHandling(e){this._queryParamsHandling.set(e)}get queryParamsHandling(){return Ir$2(this._queryParamsHandling)}_queryParamsHandling=Mo$2(void 0);set state(e){this._state.set(e)}get state(){return Ir$2(this._state)}_state=Mo$2(void 0,{equal:()=>!1});set info(e){this._info.set(e)}get info(){return Ir$2(this._info)}_info=Mo$2(void 0,{equal:()=>!1});set relativeTo(e){this._relativeTo.set(e)}get relativeTo(){return Ir$2(this._relativeTo)}_relativeTo=Mo$2(void 0);set preserveFragment(e){this._preserveFragment.set(e)}get preserveFragment(){return Ir$2(this._preserveFragment)}_preserveFragment=Mo$2(!1);set skipLocationChange(e){this._skipLocationChange.set(e)}get skipLocationChange(){return Ir$2(this._skipLocationChange)}_skipLocationChange=Mo$2(!1);set replaceUrl(e){this._replaceUrl.set(e)}get replaceUrl(){return Ir$2(this._replaceUrl)}_replaceUrl=Mo$2(!1);browserUrl=Yk(void 0);isAnchorElement;onChanges=new ee$1;applicationErrorHandler=g$1(Ot$2);options=g$1(Ge$1,{optional:!0});reactiveRouterState=g$1(Eu);constructor(e,r,i,o,s,u){this.router=e,this.route=r,this.tabIndexAttribute=i,this.renderer=o,this.el=s,this.locationStrategy=u;let a=s.nativeElement.tagName?.toLowerCase();this.isAnchorElement=a===`a`||a===`area`||!!(typeof customElements==`object`&&customElements.get(a)?.observedAttributes?.includes?.(`href`))}setTabIndexIfNotOnNativeEl(e){this.tabIndexAttribute!=null||this.isAnchorElement||this.applyAttributeValue(`tabindex`,e)}ngOnChanges(e){this.onChanges.next(this)}routerLinkInput=Mo$2(null);set routerLink(e){e==null?(this.routerLinkInput.set(null),this.setTabIndexIfNotOnNativeEl(null)):(Se(e)?this.routerLinkInput.set(e):this.routerLinkInput.set(Array.isArray(e)?e:[e]),this.setTabIndexIfNotOnNativeEl(`0`))}onClick(e,r,i,o,s){let u=this._urlTree();if(u===null||this.isAnchorElement&&(e!==0||r||i||o||s||typeof this.target==`string`&&this.target!=`_self`))return!0;let a=this.browserUrl(),c=P$1({skipLocationChange:this.skipLocationChange,replaceUrl:this.replaceUrl,state:this.state,info:this.info},a!==void 0&&{browserUrl:a});return this.router.navigateByUrl(u,c)?.catch(l=>{this.applicationErrorHandler(l)}),!this.isAnchorElement}ngOnDestroy(){}applyAttributeValue(e,r){let i=this.renderer,o=this.el.nativeElement;r!==null?i.setAttribute(o,e,r):i.removeAttribute(o,e)}_urlTree=KE(()=>{this.reactiveRouterState.path(),this._preserveFragment()&&this.reactiveRouterState.fragment();let e=i=>i===`preserve`||i===`merge`;(e(this._queryParamsHandling())||e(this.options?.defaultQueryParamsHandling))&&this.reactiveRouterState.queryParams();let r=this.routerLinkInput();return r===null||!this.router.createUrlTree?null:Se(r)?r:this.router.createUrlTree(r,{relativeTo:this._relativeTo()!==void 0?this._relativeTo():this.route,queryParams:this._queryParams(),fragment:this._fragment(),queryParamsHandling:this._queryParamsHandling(),preserveFragment:this._preserveFragment()})},{equal:(e,r)=>this.computeHref(e)===this.computeHref(r)});get urlTree(){return Ir$2(this._urlTree)}computeHref(e){return e!==null&&this.locationStrategy?this.locationStrategy?.prepareExternalUrl(this.router.serializeUrl(e))??``:null}static ɵfac=function(r){return new(r||t)(vr$2(qe$1),vr$2(fe$1),ud(`tabindex`),vr$2(ya$1),vr$2(yr$2),vr$2(oe))};static ɵdir=Ov({type:t,selectors:[[``,`routerLink`,``]],hostVars:2,hostBindings:function(r,i){r&1&&Gf(`click`,function(s){return i.onClick(s.button,s.ctrlKey,s.shiftKey,s.altKey,s.metaKey)}),r&2&&jf(`href`,i.reactiveHref(),um)(`target`,i._target())},inputs:{target:`target`,queryParams:`queryParams`,fragment:`fragment`,queryParamsHandling:`queryParamsHandling`,state:`state`,info:`info`,relativeTo:`relativeTo`,preserveFragment:[2,`preserveFragment`,`preserveFragment`,tP],skipLocationChange:[2,`skipLocationChange`,`skipLocationChange`,tP],replaceUrl:[2,`replaceUrl`,`replaceUrl`,tP],browserUrl:[1,`browserUrl`],routerLink:`routerLink`},features:[wg]})}return t})();var Ru=new _(``);function bu(t,...n){return nn$1([{provide:wt,multi:!0,useValue:t},{provide:fe$1,useFactory:Au},{provide:Lf,multi:!0,useFactory:_u},n.map(e=>e.ɵproviders)])}function Au(){return g$1(qe$1).routerState.root}function kr$1(t,n){return{ɵkind:t,ɵproviders:n}}function _u(){let t=g$1(De$2);return n=>{let e=t.get(fi$1);if(n!==e.components[0])return;let r=t.get(qe$1),i=t.get(Mu);t.get(Iu)===1&&r.initialNavigation(),t.get(Tu,null,{optional:!0})?.setUpPreloading(),t.get(Ru,null,{optional:!0})?.init(),r.resetRootComponentType(e.componentTypes[0]),i.closed||(i.next(),i.complete(),i.unsubscribe())}}var Mu=new _(``,{factory:()=>new ee$1});var Iu=new _(``,{factory:()=>1});var Tu=new _(``);function Fu(){return kr$1(6,[{provide:oe,useClass:Jn}])}function Ou(t={}){return kr$1(8,[{provide:St,useFactory:()=>new Eo$1(t,g$1(Nr$1,{optional:!0}))}])}function Nu(t){st$2(`NgRouterViewTransitions`);return kr$1(9,[{provide:Pr$1,useValue:Bo$1},{provide:Ur$1,useValue:P$1({skipNextTransition:!!t?.skipInitialTransition},t)}])}var T$1=(()=>{class o{http=g$1(Op);system(e){return this.http.get(`${this.base(e)}/v1/mdm-systems/${e}`)}overview(e){return this.http.get(`${this.base(e)}/v1/overview`)}openApi(e){return this.http.get(`${this.base(e)}/v1/openapi.json`)}objectTypes(e){return this.http.get(`${this.base(e)}/v1/object-types`)}objectType(e,t){return this.http.get(`${this.base(e)}/v1/object-types/${t}`)}records(e,t,s=50,a={},i=1){let r=new Ve$2().set(`pageSize`,s).set(`pageNumber`,i);return Object.entries(a).forEach(([h,l])=>r=r.set(h,l)),this.http.get(`${this.base(e)}/v1/${t}`,{params:r})}record(e,t,s){return this.http.get(`${this.base(e)}/v1/${t}/${s}`)}search(e,t,s=`keyword`,a,i=1){let r=new Ve$2().set(`q`,t).set(`mode`,s).set(`pageSize`,100).set(`pageNumber`,i);return a&&(r=r.set(`objectType`,a)),this.http.get(`${this.base(e)}/v1/search`,{params:r})}create(e,t,s){return this.http.post(`${this.base(e)}/v1/${t}`,s)}update(e,t,s,a){return this.http.put(`${this.base(e)}/v1/${t}/${s.id}`,a,{headers:new He$2({"If-Match":`"${s.version}"`})})}delete(e,t,s){return this.http.delete(`${this.base(e)}/v1/${t}/${s.id}`,{headers:new He$2({"If-Match":`"${s.version}"`})})}topology(e){return this.http.get(`${this.base(e)}/v1/mdm-systems/${e}/topology`)}recordGraph(e,t,s,a){return this.http.get(`${this.base(e)}/v1/${t}/${s}/relationship-graph`,{params:{depth:a}})}relationships(e,t,s){return this.http.get(`${this.base(e)}/v1/${t}/${s}/relationships`)}relationshipDefinitions(e){return this.http.get(`${this.base(e)}/v1/relationship-definitions`)}createRelationship(e,t,s,a,i){return this.http.post(`${this.base(e)}/v1/${t}/${s}/relationships`,{relationship:a.predicate,target:{mdmSystem:a.target.mdmSystem,objectType:a.target.rootObject,objectId:i.id}})}removeRelationship(e,t){return this.http.delete(`${this.base(e)}/v1/relationships/${t.id}`,{headers:new He$2({"If-Match":`"${t.currentVersion}"`})})}versions(e,t,s){return this.http.get(`${this.base(e)}/v1/${t}/${s}/versions`)}compare(e,t,s,a,i){return this.http.get(`${this.base(e)}/v1/${t}/${s}/version-comparisons`,{params:{fromVersion:a,toVersion:i}})}mim(e){return this.http.get(`${this.base(e)}/v1/mim`)}ontology(e,t=`text/turtle`){return this.http.get(`${this.base(e)}/v1/ontology`,{headers:{Accept:t},responseType:`text`})}audit(e,t=1){return this.http.get(`${this.base(e)}/v1/audit-entries`,{params:{pageSize:100,pageNumber:t}})}schema(e){return e.schema}static ɵfac=function(t){return new(t||o)};static ɵprov=L({token:o,factory:o.ɵfac})}return o})();var R=(()=>{class o extends T$1{selectedSystemId=Mo$2(kp()[0]?.id??``);selectedSystem=this.selectedSystemId.asReadonly();selectedBaseUrl=KE(()=>zP(this.selectedSystemId()));selectSystem(e){this.selectedSystemId.set(e)}base(e){return zP(e)}systems(){let e=kp();return e.length?ch(e.map(t=>this.http.get(`${t.apiUrl.replace(/\/$/,``)}/v1/mdm-systems/current`).pipe(oe$1(s=>$(P$1({},s),{name:t.label??s.name,baseUrl:t.apiUrl.replace(/\/$/,``)})),Ri$1(()=>Ai$2({id:t.id,name:t.label??t.id,health:`unavailable`,rootObjectCount:0,dependencies:[],baseUrl:t.apiUrl.replace(/\/$/,``)}))))):Ai$2([])}globalSearch(e,t,s=1){return this.systems().pipe(ki$2(a=>a.length?ch(a.map(i=>i.health===`unavailable`?Ai$2({items:[],unavailableSystems:[i.id],hasMore:!1}):ch({result:this.search(i.id,e,t,void 0,s),types:this.objectTypes(i.id)}).pipe(oe$1(({result:r,types:h})=>({items:r.items.map(l=>$(P$1({system:i},l),{resource:h.find(x=>x.id===l.record.objectType)?.pluralName??l.record.objectType})),unavailableSystems:[],hasMore:r.pageNumber*r.pageSize<r.totalCount})),Ri$1(()=>Ai$2({items:[],unavailableSystems:[i.id],hasMore:!1}))))).pipe(oe$1(i=>({items:i.flatMap(r=>r.items).sort((r,h)=>h.score-r.score),unavailableSystems:i.flatMap(r=>r.unavailableSystems),hasMore:i.some(r=>r.hasMore)}))):Ai$2({items:[],unavailableSystems:[],hasMore:!1})))}landscapeTopology(){return this.systems().pipe(oe$1(e=>({nodes:e.map(t=>({id:t.id,label:t.name,kind:`mdm-system`,mdmSystem:t.id,authority:t.id,metadata:{health:t.health,count:t.rootObjectCount}})),edges:e.flatMap(t=>t.dependencies.map(s=>({id:`${t.id}-${s}`,source:t.id,target:s,predicate:`depends-on`,cardinality:`many-to-one`,external:!0,sourceSystem:t.id,targetSystem:s})))})))}definitions(){return this.http.get(`${QP()}/v1/definitions`)}landscapeAudit(e=1){return this.systems().pipe(ki$2(t=>t.length?ch(t.map(s=>this.audit(s.id,e).pipe(oe$1(a=>({items:a.items,unavailableSystems:[],hasMore:a.pageNumber*a.pageSize<a.totalCount})),Ri$1(()=>Ai$2({items:[],unavailableSystems:[s.id],hasMore:!1}))))).pipe(oe$1(s=>({items:s.flatMap(a=>a.items).sort((a,i)=>i.timestamp.localeCompare(a.timestamp)),unavailableSystems:s.flatMap(a=>a.unavailableSystems),hasMore:s.some(a=>a.hasMore)}))):Ai$2({items:[],unavailableSystems:[],hasMore:!1})))}static ɵfac=(()=>{let e;return function(s){return(e||(e=$g(o)))(s||o)}})();static ɵprov=L({token:o,factory:o.ɵfac,providedIn:`root`})}return o})();function E(s,e){let r=e?.injector??g$1(De$2),o=new Pi$2(1),u=hu$1(()=>{let t;try{t=s()}catch(i){Ir$2(()=>o.error(i));return}Ir$2(()=>o.next(t))},{injector:r,manualCleanup:!0});return r.get(ae$2).onDestroy(()=>{u.destroy(),o.complete()}),o.asObservable()}function N$1(s,e){let o=!e?.manualCleanup?e?.injector?.get(ae$2)??g$1(ae$2):null,u=y$1(e?.equal),t;e?.requireSync?t=Mo$2({kind:0},{equal:u}):t=Mo$2({kind:1,value:e?.initialValue},{equal:u});let i,v=s.subscribe({next:n=>t.set({kind:1,value:n}),error:n=>{t.set({kind:2,error:n}),i?.()},complete:()=>{i?.()}});if(e?.requireSync&&t().kind===0)throw new I(601,!1);return i=o?.onDestroy(v.unsubscribe.bind(v)),KE(()=>{let n=t();switch(n.kind){case 1:return n.value;case 2:throw n.error;case 0:throw new I(601,!1)}},{equal:e?.equal})}function y$1(s=Object.is){return(e,r)=>e.kind===1&&r.kind===1&&s(e.value,r.value)}var mi=(e,i)=>i.id;function hi(e,i){e&1&&(ti$1(0,`a`,37),Hf(1,`kanonis-icon`,38),RE(2,`API`),ac()),e&2&&Vf(`href`,i,Ad)}function ui(e,i){if(e&1){let t=iE();ti$1(0,`kanonis-tree-item`,30),Gf(`kanonis-tree-activate`,function(){let s=Gl(t).$implicit;return ql(pE().toggleSystem(s.id))}),Hf(1,`kanonis-icon`,31),ti$1(2,`a`,32),Hf(3,`kanonis-icon`,33),RE(4,`Overview`),ac(),ti$1(5,`a`,32),Hf(6,`kanonis-icon`,34),RE(7,`Topology`),ac(),ti$1(8,`a`,32),Hf(9,`kanonis-icon`,35),RE(10,`MIM`),ac(),ti$1(11,`a`,32),Hf(12,`kanonis-icon`,34),RE(13,`Graph`),ac(),ti$1(14,`a`,32),Hf(15,`kanonis-icon`,36),RE(16,`Audit`),ac(),Yv(17,hi,3,1,`a`,37),ac()}if(e&2){let t,a=i.$implicit,s=pE();Vf(`label`,a.name)(`value`,a.id)(`expanded`,s.isSystemExpanded(a.id))(`active`,s.isActive(s.systemPath(a.id))),ty(2),Vf(`href`,`#`+s.systemPath(a.id),Ad),ty(3),Vf(`href`,`#`+s.systemPath(a.id,`topology`),Ad),ty(3),Vf(`href`,`#`+s.systemPath(a.id,`mim`),Ad),ty(3),Vf(`href`,`#`+s.systemPath(a.id,`graph`),Ad),ty(3),Vf(`href`,`#`+s.systemPath(a.id,`audit`),Ad),ty(3),Jv((t=s.nodeApiLink(a.id))?17:-1,t)}}function fi(e,i){if(e&1){let t=iE();ti$1(0,`div`,39),Hf(1,`kanonis-avatar`,40),ti$1(2,`div`)(3,`strong`),RE(4),ac(),ti$1(5,`small`),RE(6),ac()()(),ti$1(7,`kanonis-icon-button`,41),Gf(`click`,function(){Gl(t);return ql(pE().auth.logout())}),Hf(8,`kanonis-icon`,42),ac()}if(e&2){let t=pE();ty(),Vf(`name`,t.auth.username()),ty(3),Xf(t.auth.username()),ty(2),uc(``,t.auth.primaryRole(),` · Local preview`)}}function vi(e,i){if(e&1){let t=iE();ti$1(0,`kanonis-button`,43),Gf(`click`,function(){Gl(t);return ql(pE().auth.login())}),Hf(1,`kanonis-icon`,44),RE(2,`Admin login`),ac()}}var Nt=(()=>{class e{auth;i18n;api=g$1(R);router=g$1(qe$1);systems=N$1(this.api.systems(),{initialValue:[]});expandedSystemId=Mo$2(null);healthySystemCount=KE(()=>this.systems().filter(t=>t.health===`healthy`).length);platformTone=KE(()=>this.systems().length?this.healthySystemCount()===this.systems().length?`success`:`warning`:`info`);platformStatus=KE(()=>this.systems().length?`${this.healthySystemCount()} of ${this.systems().length} Nodes operational`:`Discovering Nodes…`);currentPath=N$1(this.router.events.pipe(zt$1(t=>t instanceof ue$1),oe$1(t=>t.urlAfterRedirects.split(/[?#]/)[0]),nl(this.router.url.split(/[?#]/)[0])),{initialValue:`/`});constructor(t,a){this.auth=t,this.i18n=a}toggleSystem(t){this.expandedSystemId.update(a=>a===t?null:t)}systemPath(t,a=``){return`/systems/${t}${a?`/${a}`:``}`}nodeApiLink(t){return f(t).api}isSystemExpanded(t){return this.expandedSystemId()===t||this.isActive(this.systemPath(t))}isActive(t){return this.currentPath()===t||this.currentPath().startsWith(`${t}/`)}openSearch(){window.location.hash=`/search`}themeChanged(t){let a=t.detail.theme;document.documentElement.classList.toggle(`dark-mode`,a===`dark`)}static ɵfac=function(a$1){return new(a$1||e)(vr$2(a),vr$2(h))};static ɵcmp=xv({type:e,selectors:[[`ontarchon-nexus-root`]],decls:49,vars:9,consts:[[`href`,`#main-workspace`,1,`skip-link`],[`content-mode`,`pane`],[`slot`,`sidebar`,`label`,`Primary navigation`],[`slot`,`brand`,`href`,`#/`,1,`brand`],[`src`,`ontarchon-mark.svg`,`alt`,``,1,`brand-mark`],[`href`,`#/`,3,`active`],[`slot`,`icon`,`name`,`home`],[`href`,`#/audit`,3,`active`],[`slot`,`icon`,`name`,`history`],[`href`,`#/lexicon`,3,`active`],[`slot`,`icon`,`name`,`book`],[`href`,`#/ontology`,3,`active`],[`slot`,`icon`,`name`,`network`],[1,`sidebar-section`],[`label`,`Ontarchon Nodes`],[3,`label`,`value`,`expanded`,`active`],[`slot`,`footer`,3,`tone`],[`slot`,`header`,1,`topbar`],[1,`workspace-title`],[1,`eyebrow`],[1,`topbar-actions`],[`label`,`Search all MDM systems`,3,`click`],[`name`,`search`],[`theme`,`dark`,`storage-key`,`ontarchon-theme`,3,`kanonis-theme-change`],[`variant`,`ghost`,`size`,`small`,3,`click`],[`variant`,`secondary`,`size`,`small`],[`aria-label`,`Nexus workspace`],[`position`,`center`],[`scrollable`,``],[`id`,`main-workspace`,`tabindex`,`-1`,1,`page`],[3,`kanonis-tree-activate`,`label`,`value`,`expanded`,`active`],[`slot`,`icon`,`name`,`database`],[3,`href`],[`name`,`home`],[`name`,`network`],[`name`,`table`],[`name`,`history`],[`target`,`_blank`,3,`href`],[`name`,`code`],[1,`user-copy`],[3,`name`],[`label`,`Reset demo`,3,`click`],[`name`,`sign-out`],[`variant`,`secondary`,`size`,`small`,3,`click`],[`slot`,`prefix`,`name`,`sign-in`]],template:function(a,s){a&1&&(ti$1(0,`a`,0),RE(1,`Skip to workspace`),ac(),ti$1(2,`kanonis-app-shell`,1)(3,`kanonis-sidebar`,2)(4,`a`,3),Hf(5,`img`,4),ti$1(6,`span`)(7,`strong`),RE(8,`Ontarchon`),ac(),ti$1(9,`small`),RE(10,`Nexus`),ac()()(),ti$1(11,`kanonis-sidebar-item`,5),Hf(12,`kanonis-icon`,6),RE(13,`Landscape`),ac(),ti$1(14,`kanonis-sidebar-item`,7),Hf(15,`kanonis-icon`,8),RE(16,`Audit`),ac(),ti$1(17,`kanonis-sidebar-item`,9),Hf(18,`kanonis-icon`,10),RE(19,`Lexicon · MIM 1`),ac(),ti$1(20,`kanonis-sidebar-item`,11),Hf(21,`kanonis-icon`,12),RE(22,`Ontology · MIM 2`),ac(),ti$1(23,`div`,13),RE(24,`Ontarchon Nodes`),ac(),ti$1(25,`kanonis-tree`,14),Xv(26,ui,18,10,`kanonis-tree-item`,15,mi),ac(),ti$1(28,`kanonis-status-badge`,16),RE(29),ac()(),ti$1(30,`header`,17)(31,`div`,18)(32,`span`,19),RE(33,`Ontarchon Nexus`),ac(),ti$1(34,`strong`),RE(35,`Enterprise MDM landscape`),ac()(),ti$1(36,`div`,20)(37,`kanonis-icon-button`,21),Gf(`click`,function(){return s.openSearch()}),Hf(38,`kanonis-icon`,22),ac(),ti$1(39,`kanonis-theme-toggle`,23),Gf(`kanonis-theme-change`,function(u){return s.themeChanged(u)}),ac(),ti$1(40,`kanonis-button`,24),Gf(`click`,function(){return s.i18n.toggle()}),RE(41),ac(),Yv(42,fi,9,3)(43,vi,3,0,`kanonis-button`,25),ac()(),ti$1(44,`kanonis-pane-group`,26)(45,`kanonis-pane`,27)(46,`kanonis-pane-content`,28)(47,`main`,29),Hf(48,`router-outlet`),ac()()()()()),a&2&&(ty(11),Vf(`active`,s.currentPath()===`/`),ty(3),Vf(`active`,s.isActive(`/audit`)),ty(3),Vf(`active`,s.isActive(`/lexicon`)),ty(3),Vf(`active`,s.isActive(`/ontology`)),ty(6),eE(s.systems()),ty(2),Vf(`tone`,s.platformTone()),ty(),Xf(s.platformStatus()),ty(11),jf(`aria-label`,s.i18n.language()===`en`?`Switch to Dutch`:`Switch to English`),ty(),Xf(s.i18n.language()===`en`?`NL`:`EN`),ty(),Jv(s.auth.authenticated()?42:43))},dependencies:[Tr$1],encapsulation:2})}return e})();var Ot=[{path:``,loadComponent:()=>import(`./chunk-CRQkOStf.js`).then(e=>e.LandscapePage)},{path:`audit`,loadComponent:()=>import(`./chunk-CyF6SX_S.js`).then(e=>e.LandscapeAuditPage)},{path:`search`,loadComponent:()=>import(`./chunk-DKabgRqf.js`).then(e=>e.GlobalSearchPage)},{path:`lexicon`,loadComponent:()=>import(`./chunk-BnQC2eJY.js`).then(e=>e.DefinitionsViewerPage)},{path:`ontology`,loadComponent:()=>import(`./chunk-xgOfqpcO.js`).then(e=>e.LandscapeOntologyPage)},{path:`systems/:systemId`,loadComponent:()=>import(`./chunk-CnLpO3eO.js`).then(e=>e.SystemDetailPage)},{path:`systems/:systemId/topology`,loadComponent:()=>import(`./chunk-CeuH0-3n.js`).then(e=>e.TopologyPage)},{path:`systems/:systemId/mim`,loadComponent:()=>import(`./chunk-BoIqiXUd.js`).then(e=>e.MimViewerPage)},{path:`systems/:systemId/definitions`,loadComponent:()=>import(`./chunk-BnQC2eJY.js`).then(e=>e.DefinitionsViewerPage)},{path:`systems/:systemId/graph`,loadComponent:()=>import(`./chunk-1l52OPVL.js`).then(e=>e.OntologyViewerPage)},{path:`systems/:systemId/ontology`,redirectTo:`systems/:systemId/graph`,pathMatch:`full`},{path:`systems/:systemId/api-docs`,loadComponent:()=>import(`./chunk-Bin9QDJO.js`).then(e=>e.SwaggerPage)},{path:`systems/:systemId/audit`,loadComponent:()=>import(`./chunk-Biar4yNf.js`).then(e=>e.AuditPage)},{path:`systems/:systemId/object-types/:objectTypeId/:resource`,loadComponent:()=>import(`./chunk-CFiHDk6r.js`).then(e=>e.RecordBrowserPage)},{path:`systems/:systemId/object-types/:objectTypeId/:resource/:recordId`,loadComponent:()=>import(`./chunk-B0OXdTqN.js`).then(e=>e.ObjectDetailsPage)},{path:`**`,redirectTo:``}];var Ht=(e,i)=>{if(!gi(e.url))return i(e);let t=g$1(a),a$2=g$1(h);return Ge$2(t.accessToken()).pipe(ki$2(s=>i(e.clone({setHeaders:$(P$1({},s?{Authorization:`Bearer ${s}`}:{}),{"X-Source-System":`mdm-web`,"Accept-Language":a$2.language()})}))))};function gi(e){try{let i=new URL(e,window.location.origin);return kp().some(t=>i.href.startsWith(t.apiUrl.replace(/\/$/,``)+`/`))}catch{return!1}}var ie={compact:`40rem`,medium:`48rem`,expanded:`56.25rem`,wide:`68.75rem`};var Ae=globalThis;var Te=Ae.ShadowRoot&&(Ae.ShadyCSS===void 0||Ae.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype;var Qe=Symbol();var jt=new WeakMap;var ce=class{constructor(i,t,a){if(this._$cssResult$=!0,a!==Qe)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=i,this.t=t}get styleSheet(){let i=this.o,t=this.t;if(Te&&i===void 0){let a=t!==void 0&&t.length===1;a&&(i=jt.get(t)),i===void 0&&((this.o=i=new CSSStyleSheet).replaceSync(this.cssText),a&&jt.set(t,i))}return i}toString(){return this.cssText}};var X=e=>new ce(typeof e==`string`?e:e+``,void 0,Qe);var l=(e,...i)=>{return new ce(e.length===1?e[0]:i.reduce((a,s,h)=>a+(u=>{if(u._$cssResult$===!0)return u.cssText;if(typeof u==`number`)return u;throw Error(`Value passed to 'css' function must be a 'css' function result: `+u+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(s)+e[h+1],e[0]),e,Qe)};var Vt=(e,i)=>{if(Te)e.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of i){let a=document.createElement(`style`),s=Ae.litNonce;s!==void 0&&a.setAttribute(`nonce`,s),a.textContent=t.cssText,e.appendChild(a)}};var et=Te?e=>e:e=>e instanceof CSSStyleSheet?(i=>{let t=``;for(let a of i.cssRules)t+=a.cssText;return X(t)})(e):e;var{is:bi,defineProperty:ki,getOwnPropertyDescriptor:yi,getOwnPropertyNames:xi,getOwnPropertySymbols:wi,getPrototypeOf:$i}=Object,Me=globalThis,Ut=Me.trustedTypes,Ki=Ut?Ut.emptyScript:``,Si=Me.reactiveElementPolyfillSupport,me=(e,i)=>e,he={toAttribute(e,i){switch(i){case Boolean:e=e?Ki:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,i){let t=e;switch(i){case Boolean:t=e!==null;break;case Number:t=e===null?null:Number(e);break;case Object:case Array:try{t=JSON.parse(e)}catch{t=null}}return t}},Be=(e,i)=>!bi(e,i),Gt={attribute:!0,type:String,converter:he,reflect:!1,useDefault:!1,hasChanged:Be};Symbol.metadata??=Symbol(`metadata`),Me.litPropertyMetadata??=new WeakMap;var O=class extends HTMLElement{static addInitializer(i){this._$Ei(),(this.l??=[]).push(i)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(i,t=Gt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(i)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(i,t),!t.noAccessor){let a=Symbol(),s=this.getPropertyDescriptor(i,a,t);s!==void 0&&ki(this.prototype,i,s)}}static getPropertyDescriptor(i,t,a){let{get:s,set:h}=yi(this.prototype,i)??{get(){return this[t]},set(u){this[t]=u}};return{get:s,set(u){let v=s?.call(this);h?.call(this,u),this.requestUpdate(i,v,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(i){return this.elementProperties.get(i)??Gt}static _$Ei(){if(this.hasOwnProperty(me(`elementProperties`)))return;let i=$i(this);i.finalize(),i.l!==void 0&&(this.l=[...i.l]),this.elementProperties=new Map(i.elementProperties)}static finalize(){if(this.hasOwnProperty(me(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(me(`properties`))){let t=this.properties,a=[...xi(t),...wi(t)];for(let s of a)this.createProperty(s,t[s])}let i=this[Symbol.metadata];if(i!==null){let t=litPropertyMetadata.get(i);if(t!==void 0)for(let[a,s]of t)this.elementProperties.set(a,s)}this._$Eh=new Map;for(let[t,a]of this.elementProperties){let s=this._$Eu(t,a);s!==void 0&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(i){let t=[];if(Array.isArray(i)){let a=new Set(i.flat(Infinity).reverse());for(let s of a)t.unshift(et(s))}else i!==void 0&&t.push(et(i));return t}static _$Eu(i,t){let a=t.attribute;return a===!1?void 0:typeof a==`string`?a:typeof i==`string`?i.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(i=>this.enableUpdating=i),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(i=>i(this))}addController(i){(this._$EO??=new Set).add(i),this.renderRoot!==void 0&&this.isConnected&&i.hostConnected?.()}removeController(i){this._$EO?.delete(i)}_$E_(){let i=new Map,t=this.constructor.elementProperties;for(let a of t.keys())this.hasOwnProperty(a)&&(i.set(a,this[a]),delete this[a]);i.size>0&&(this._$Ep=i)}createRenderRoot(){let i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Vt(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(i=>i.hostConnected?.())}enableUpdating(i){}disconnectedCallback(){this._$EO?.forEach(i=>i.hostDisconnected?.())}attributeChangedCallback(i,t,a){this._$AK(i,a)}_$ET(i,t){let a=this.constructor.elementProperties.get(i),s=this.constructor._$Eu(i,a);if(s!==void 0&&a.reflect===!0){let h=(a.converter?.toAttribute!==void 0?a.converter:he).toAttribute(t,a.type);this._$Em=i,h==null?this.removeAttribute(s):this.setAttribute(s,h),this._$Em=null}}_$AK(i,t){let a=this.constructor,s=a._$Eh.get(i);if(s!==void 0&&this._$Em!==s){let h=a.getPropertyOptions(s),u=typeof h.converter==`function`?{fromAttribute:h.converter}:h.converter?.fromAttribute!==void 0?h.converter:he;this._$Em=s;let v=u.fromAttribute(t,h.type);this[s]=v??this._$Ej?.get(s)??v,this._$Em=null}}requestUpdate(i,t,a,s=!1,h){if(i!==void 0){let u=this.constructor;if(s===!1&&(h=this[i]),a??=u.getPropertyOptions(i),!((a.hasChanged??Be)(h,t)||a.useDefault&&a.reflect&&h===this._$Ej?.get(i)&&!this.hasAttribute(u._$Eu(i,a))))return;this.C(i,t,a)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(i,t,{useDefault:a,reflect:s,wrapped:h},u){a&&!(this._$Ej??=new Map).has(i)&&(this._$Ej.set(i,u??t??this[i]),h!==!0||u!==void 0)||(this._$AL.has(i)||(this.hasUpdated||a||(t=void 0),this._$AL.set(i,t)),s===!0&&this._$Em!==i&&(this._$Eq??=new Set).add(i))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let i=this.scheduleUpdate();return i!=null&&await i,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,h]of this._$Ep)this[s]=h;this._$Ep=void 0}let a=this.constructor.elementProperties;if(a.size>0)for(let[s,h]of a){let{wrapped:u}=h,v=this[s];u!==!0||this._$AL.has(s)||v===void 0||this.C(s,void 0,h,v)}}let i=!1,t=this._$AL;try{i=this.shouldUpdate(t),i?(this.willUpdate(t),this._$EO?.forEach(a=>a.hostUpdate?.()),this.update(t)):this._$EM()}catch(a){throw i=!1,this._$EM(),a}i&&this._$AE(t)}willUpdate(i){}_$AE(i){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(i)),this.updated(i)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(i){return!0}update(i){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(i){}firstUpdated(i){}};O.elementStyles=[],O.shadowRootOptions={mode:`open`},O[me(`elementProperties`)]=new Map,O[me(`finalized`)]=new Map,Si?.({ReactiveElement:O}),(Me.reactiveElementVersions??=[]).push(`2.1.2`);var st=globalThis;var Wt=e=>e;var Le=st.trustedTypes;var Zt=Le?Le.createPolicy(`lit-html`,{createHTML:e=>e}):void 0;var to=`$lit$`;var j=`lit$${Math.random().toFixed(9).slice(2)}$`;var oo=`?`+j;var Ci=`<${oo}>`;var ee=document;var fe=()=>ee.createComment(``);var ve=e=>e===null||typeof e!=`object`&&typeof e!=`function`;var lt=Array.isArray;var _i=e=>lt(e)||typeof e?.[Symbol.iterator]==`function`;var tt=`[ 	
\f\r]`;var ue=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;var Jt=/-->/g;var Xt=/>/g;var Y=RegExp(`>|${tt}(?:([^\\s"'>=/]+)(${tt}*=${tt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,`g`);var Yt=/'/g;var Qt=/"/g;var ro=/^(?:script|style|textarea|title)$/i;var pt=e=>(i,...t)=>({_$litType$:e,strings:i,values:t});var n=pt(1);var y=pt(2);var te=Symbol.for(`lit-noChange`);var m=Symbol.for(`lit-nothing`);var eo=new WeakMap;var Q=ee.createTreeWalker(ee,129);function io(e,i){if(!lt(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return Zt!==void 0?Zt.createHTML(i):i}var zi=(e,i)=>{let t=e.length-1,a=[],s,h=i===2?`<svg>`:i===3?`<math>`:``,u=ue;for(let v=0;v<t;v++){let f=e[v],b,$,w=-1,I=0;for(;I<f.length&&(u.lastIndex=I,$=u.exec(f),$!==null);)I=u.lastIndex,u===ue?$[1]===`!--`?u=Jt:$[1]!==void 0?u=Xt:$[2]!==void 0?(ro.test($[2])&&(s=RegExp(`</`+$[2],`g`)),u=Y):$[3]!==void 0&&(u=Y):u===Y?$[0]===`>`?(u=s??ue,w=-1):$[1]===void 0?w=-2:(w=u.lastIndex-$[2].length,b=$[1],u=$[3]===void 0?Y:$[3]===`"`?Qt:Yt):u===Qt||u===Yt?u=Y:u===Jt||u===Xt?u=ue:(u=Y,s=void 0);let F=u===Y&&e[v+1].startsWith(`/>`)?` `:``;h+=u===ue?f+Ci:w>=0?(a.push(b),f.slice(0,w)+to+f.slice(w)+j+F):f+j+(w===-2?v:F)}return[io(e,h+(e[t]||`<?>`)+(i===2?`</svg>`:i===3?`</math>`:``)),a]};var ge=class e{constructor({strings:i,_$litType$:t},a){let s;this.parts=[];let h=0,u=0,v=i.length-1,f=this.parts,[b,$]=zi(i,t);if(this.el=e.createElement(b,a),Q.currentNode=this.el.content,t===2||t===3){let w=this.el.content.firstChild;w.replaceWith(...w.childNodes)}for(;(s=Q.nextNode())!==null&&f.length<v;){if(s.nodeType===1){if(s.hasAttributes())for(let w of s.getAttributeNames())if(w.endsWith(to)){let I=$[u++],F=s.getAttribute(w).split(j),we=/([.?@])?(.*)/.exec(I);f.push({type:1,index:h,name:we[2],strings:F,ctor:we[1]===`.`?rt:we[1]===`?`?it:we[1]===`@`?at:ne}),s.removeAttribute(w)}else w.startsWith(j)&&(f.push({type:6,index:h}),s.removeAttribute(w));if(ro.test(s.tagName)){let w=s.textContent.split(j),I=w.length-1;if(I>0){s.textContent=Le?Le.emptyScript:``;for(let F=0;F<I;F++)s.append(w[F],fe()),Q.nextNode(),f.push({type:2,index:++h});s.append(w[I],fe())}}}else if(s.nodeType===8)if(s.data===oo)f.push({type:2,index:h});else{let w=-1;for(;(w=s.data.indexOf(j,w+1))!==-1;)f.push({type:7,index:h}),w+=j.length-1}h++}}static createElement(i,t){let a=ee.createElement(`template`);return a.innerHTML=i,a}};function ae(e,i,t=e,a){if(i===te)return i;let s=a!==void 0?t._$Co?.[a]:t._$Cl,h=ve(i)?void 0:i._$litDirective$;return s?.constructor!==h&&(s?._$AO?.(!1),h===void 0?s=void 0:(s=new h(e),s._$AT(e,t,a)),a!==void 0?(t._$Co??=[])[a]=s:t._$Cl=s),s!==void 0&&(i=ae(e,s._$AS(e,i.values),s,a)),i}var ot=class{constructor(i,t){this._$AV=[],this._$AN=void 0,this._$AD=i,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(i){let{el:{content:t},parts:a}=this._$AD,s=(i?.creationScope??ee).importNode(t,!0);Q.currentNode=s;let h=Q.nextNode(),u=0,v=0,f=a[0];for(;f!==void 0;){if(u===f.index){let b;f.type===2?b=new be(h,h.nextSibling,this,i):f.type===1?b=new f.ctor(h,f.name,f.strings,this,i):f.type===6&&(b=new nt(h,this,i)),this._$AV.push(b),f=a[++v]}u!==f?.index&&(h=Q.nextNode(),u++)}return Q.currentNode=ee,s}p(i){let t=0;for(let a of this._$AV)a!==void 0&&(a.strings!==void 0?(a._$AI(i,a,t),t+=a.strings.length-2):a._$AI(i[t])),t++}};var be=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(i,t,a,s){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=i,this._$AB=t,this._$AM=a,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let i=this._$AA.parentNode,t=this._$AM;return t!==void 0&&i?.nodeType===11&&(i=t.parentNode),i}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(i,t=this){i=ae(this,i,t),ve(i)?i===m||i==null||i===``?(this._$AH!==m&&this._$AR(),this._$AH=m):i!==this._$AH&&i!==te&&this._(i):i._$litType$!==void 0?this.$(i):i.nodeType!==void 0?this.T(i):_i(i)?this.k(i):this._(i)}O(i){return this._$AA.parentNode.insertBefore(i,this._$AB)}T(i){this._$AH!==i&&(this._$AR(),this._$AH=this.O(i))}_(i){this._$AH!==m&&ve(this._$AH)?this._$AA.nextSibling.data=i:this.T(ee.createTextNode(i)),this._$AH=i}$(i){let{values:t,_$litType$:a}=i,s=typeof a==`number`?this._$AC(i):(a.el===void 0&&(a.el=ge.createElement(io(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===s)this._$AH.p(t);else{let h=new ot(s,this),u=h.u(this.options);h.p(t),this.T(u),this._$AH=h}}_$AC(i){let t=eo.get(i.strings);return t===void 0&&eo.set(i.strings,t=new ge(i)),t}k(i){lt(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,a,s=0;for(let h of i)s===t.length?t.push(a=new e(this.O(fe()),this.O(fe()),this,this.options)):a=t[s],a._$AI(h),s++;s<t.length&&(this._$AR(a&&a._$AB.nextSibling,s),t.length=s)}_$AR(i=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);i!==this._$AB;){let a=Wt(i).nextSibling;Wt(i).remove(),i=a}}setConnected(i){this._$AM===void 0&&(this._$Cv=i,this._$AP?.(i))}};var ne=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(i,t,a,s,h){this.type=1,this._$AH=m,this._$AN=void 0,this.element=i,this.name=t,this._$AM=s,this.options=h,a.length>2||a[0]!==``||a[1]!==``?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=m}_$AI(i,t=this,a,s){let h=this.strings,u=!1;if(h===void 0)i=ae(this,i,t,0),u=!ve(i)||i!==this._$AH&&i!==te,u&&(this._$AH=i);else{let v=i,f,b;for(i=h[0],f=0;f<h.length-1;f++)b=ae(this,v[a+f],t,f),b===te&&(b=this._$AH[f]),u||=!ve(b)||b!==this._$AH[f],b===m?i=m:i!==m&&(i+=(b??``)+h[f+1]),this._$AH[f]=b}u&&!s&&this.j(i)}j(i){i===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,i??``)}};var rt=class extends ne{constructor(){super(...arguments),this.type=3}j(i){this.element[this.name]=i===m?void 0:i}};var it=class extends ne{constructor(){super(...arguments),this.type=4}j(i){this.element.toggleAttribute(this.name,!!i&&i!==m)}};var at=class extends ne{constructor(i,t,a,s,h){super(i,t,a,s,h),this.type=5}_$AI(i,t=this){if((i=ae(this,i,t,0)??m)===te)return;let a=this._$AH,s=i===m&&a!==m||i.capture!==a.capture||i.once!==a.once||i.passive!==a.passive,h=i!==m&&(a===m||s);s&&this.element.removeEventListener(this.name,this,a),h&&this.element.addEventListener(this.name,this,i),this._$AH=i}handleEvent(i){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,i):this._$AH.handleEvent(i)}};var nt=class{constructor(i,t,a){this.element=i,this.type=6,this._$AN=void 0,this._$AM=t,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(i){ae(this,i)}};var Ei=st.litHtmlPolyfillSupport;Ei?.(ge,be),(st.litHtmlVersions??=[]).push(`3.3.3`);var ao=(e,i,t)=>{let a=t?.renderBefore??i,s=a._$litPart$;if(s===void 0){let h=t?.renderBefore??null;a._$litPart$=s=new be(i.insertBefore(fe(),h),h,void 0,t??{})}return s._$AI(e),s};var dt=globalThis;var V=class extends O{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let i=super.createRenderRoot();return this.renderOptions.renderBefore??=i.firstChild,i}update(i){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(i),this._$Do=ao(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return te}};V._$litElement$=!0,V.finalized=!0,dt.litElementHydrateSupport?.({LitElement:V});var Ai=dt.litElementPolyfillSupport;Ai?.({LitElement:V});(dt.litElementVersions??=[]).push(`4.2.2`);var no=ie;var g=X(`(max-width: ${ie.compact})`);var U=X(`(max-width: ${ie.medium})`);var se=X(`(max-width: ${ie.expanded})`);var so=X(`(max-width: ${ie.wide})`);var ct=l`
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
`;var mt=l`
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
`;var ht=l`
  :where(button, input, select, textarea, a, [tabindex]):focus-visible {
    outline: 2px solid color-mix(in srgb, var(--kanonis-color-focus) 82%, white);
    outline-offset: 3px;
  }
`;var ut=l`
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
`;var le=l`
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
`;var Ti=l`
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
`;var M=l`
  .surface {
    background: var(--kanonis-gradient-surface, var(--kanonis-color-bg-surface));
    border: 1px solid var(--kanonis-color-border-default);
    border-top-color: var(--kanonis-color-border-highlight, var(--kanonis-color-border-default));
    border-radius: var(--kanonis-radius-lg);
    box-shadow: var(--kanonis-shadow-panel, var(--kanonis-shadow-sm));
  }
`;var ke=l`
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
`;var c=[ct,mt,ht,ut];var pe=[ct,mt,ht,ut,le];var P=[ct,mt,ht,ut,le,Ti,ke];var Mi={attribute:!0,type:String,converter:he,reflect:!1,hasChanged:Be};var Bi=(e=Mi,i,t)=>{let{kind:a,metadata:s}=t,h=globalThis.litPropertyMetadata.get(s);if(h===void 0&&globalThis.litPropertyMetadata.set(s,h=new Map),a===`setter`&&((e=Object.create(e)).wrapped=!0),h.set(t.name,e),a===`accessor`){let{name:u}=t;return{set(v){let f=i.get.call(this);i.set.call(this,v),this.requestUpdate(u,f,e,!0,v)},init(v){return v!==void 0&&this.C(u,void 0,e,v),v}}}if(a===`setter`){let{name:u}=t;return function(v){let f=this[u];i.call(this,v),this.requestUpdate(u,f,e,!0,v)}}throw Error(`Unsupported decorator location: `+a)};function r(e){return(i,t)=>typeof t==`object`?Bi(e,i,t):((a,s,h)=>{let u=s.hasOwnProperty(h);return s.constructor.createProperty(h,a),u?Object.getOwnPropertyDescriptor(s,h):void 0})(e,i,t)}function K(e){return r($(P$1({},e),{state:!0,attribute:!1}))}var W=(e,i,t)=>(t.configurable=!0,t.enumerable=!0,Reflect.decorate&&typeof i!=`object`&&Object.defineProperty(e,i,t),t);function z(e,i){return(t,a,s)=>{let h=u=>u.renderRoot?.querySelector(e)??null;if(i){let{get:u,set:v}=typeof a==`object`?t:s??(()=>{let f=Symbol();return{get(){return this[f]},set(b){this[f]=b}}})();return W(t,a,{get(){let f=u.call(this);return f===void 0&&(f=h(this),(f!==null||this.hasUpdated)&&v.call(this,f)),f}})}return W(t,a,{get(){return h(this)}})}}function q(e){return(i,t)=>{let{slot:a,selector:s}=e??{},h=`slot`+(a?`[name=${a}]`:`:not([name])`);return W(i,t,{get(){let v=(this.renderRoot?.querySelector(h))?.assignedElements(e)??[];return s===void 0?v:v.filter(f=>f.matches(s))}})}}var d=class extends V{emit(i,t){let a=new CustomEvent(i,{detail:t,bubbles:!0,composed:!0});return this.dispatchEvent(a),a}};function p(e,i){customElements.get(e)||customElements.define(e,i)}var lo=(()=>{class e extends d{constructor(){super(...arguments),this.label=`Actions`}static{this.styles=[pe,l`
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
    `]}render(){return n`<div role="group" aria-label=${this.label} part="group"><slot></slot></div>`}}return WI([r()],e.prototype,`label`,void 0),e})();var De=(e,i,t)=>{let a=i.form??e.closest(`form`);t===`submit`&&a?.requestSubmit(),t===`reset`&&a?.reset()};var po=(()=>{class e extends d{static{this.formAssociated=!0}static{this.styles=[pe,l`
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
    `]}constructor(){super(),this.size=`medium`,this.disabled=!1,this.label=``,this.type=`button`,this.internals=this.attachInternals()}formDisabledCallback(t){this.disabled=t}click(){this.shadowRoot?.querySelector(`button`)?.click()}render(){return n`<button
      part="button"
      type="button"
      ?disabled=${this.disabled}
      aria-label=${this.label||m}
      @click=${()=>De(this,this.internals,this.type)}
    >
      <slot></slot>
    </button>`}}return WI([r({reflect:!0})],e.prototype,`size`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`disabled`,void 0),WI([r()],e.prototype,`label`,void 0),WI([r()],e.prototype,`type`,void 0),e})();var co=(()=>{class e extends d{static{this.formAssociated=!0}static{this.styles=[pe,G,l`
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
    `]}constructor(){super(),this.variant=`primary`,this.size=`medium`,this.disabled=!1,this.loading=!1,this.fullWidth=!1,this.type=`button`,this.href=``,this.target=``,this.rel=``,this.internals=this.attachInternals()}formDisabledCallback(t){this.disabled=t}click(){this.shadowRoot?.querySelector(`button, a`)?.click()}render(){let t=n`<span class="prefix" part="prefix"
        >${this.loading?n`<span class="spinner" aria-hidden="true"></span>`:n`<slot name="prefix"></slot>`}</span
      ><span part="label"><slot></slot></span><slot name="suffix"></slot>`;return this.href?n`<a
        part="button"
        href=${this.disabled||this.loading?m:this.href}
        target=${this.target||m}
        rel=${this.rel||(this.target===`_blank`?`noopener noreferrer`:m)}
        aria-disabled=${this.disabled||this.loading?`true`:m}
        aria-busy=${this.loading?`true`:m}
        @click=${a=>{(this.disabled||this.loading)&&a.preventDefault()}}
      >${t}</a>`:n`<button
      part="button"
      type="button"
      ?disabled=${this.disabled||this.loading}
      aria-busy=${this.loading?`true`:m}
      @click=${()=>De(this,this.internals,this.type)}
    >
      ${t}
    </button>`}}return WI([r({reflect:!0})],e.prototype,`variant`,void 0),WI([r({reflect:!0})],e.prototype,`size`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`disabled`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`loading`,void 0),WI([r({type:Boolean,attribute:`full-width`,reflect:!0})],e.prototype,`fullWidth`,void 0),WI([r()],e.prototype,`type`,void 0),WI([r()],e.prototype,`href`,void 0),WI([r()],e.prototype,`target`,void 0),WI([r()],e.prototype,`rel`,void 0),e})();var mo={plus:y`<path d="M12 5v14M5 12h14" />`,search:y`<circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" />`,refresh:y`<path d="M20 11a8 8 0 1 0-2 5.5M20 4v7h-7" />`,"chevron-left":y`<path d="m15 18-6-6 6-6" />`,"chevron-right":y`<path d="m9 18 6-6-6-6" />`,"chevron-down":y`<path d="m6 9 6 6 6-6" />`,home:y`<path d="m3 11 9-8 9 8v9a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z" />`,table:y`<rect x="3" y="4" width="18" height="16" rx="1" /><path
      d="M3 9h18M8 4v16M15 4v16"
    />`,calendar:y`<rect x="3" y="5" width="18" height="16" rx="2" /><path
      d="M16 3v4M8 3v4M3 10h18"
    />`,settings:y`<circle cx="12" cy="12" r="3" /><path
      d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"
    />`,upload:y`<path d="M12 16V3m0 0L7 8m5-5 5 5M4 15v5h16v-5" />`,user:y`<circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" />`,close:y`<path d="m6 6 12 12M18 6 6 18" />`,check:y`<path d="m5 12 4 4L19 6" />`,alert:y`<path d="M12 3 2.5 20h19ZM12 9v4m0 3h.01" />`,info:y`<circle cx="12" cy="12" r="9" /><path d="M12 11v6m0-10h.01" />`,menu:y`<path d="M4 7h16M4 12h16M4 17h16" />`,wallet:y`<path
    d="M3 6h16a2 2 0 0 1 2 2v10H5a2 2 0 0 1-2-2Zm0 0 3-3h12v3m-1 5h4v4h-4a2 2 0 1 1 0-4Z"
  />`,chart:y`<path d="M4 20V10m6 10V4m6 16v-7m4 7H2" />`,database:y`<ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7" />`,network:y`<circle cx="12" cy="5" r="2.5" /><circle cx="5" cy="18" r="2.5" /><circle cx="19" cy="18" r="2.5" /><path d="m10.8 7.2-4.6 8.6m7-8.6 4.6 8.6M7.5 18h9" />`,book:y`<path d="M4 4.5A3.5 3.5 0 0 1 7.5 4H12v16H7.5A3.5 3.5 0 0 0 4 23Zm16 0A3.5 3.5 0 0 0 16.5 4H12v16h4.5a3.5 3.5 0 0 1 3.5 3Z" />`,history:y`<path d="M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5M12 7v5l3 2" />`,code:y`<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-5 3 2-16" />`,globe:y`<circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.4 3 14.6 0 18M12 3c-3 3.4-3 14.6 0 18" />`,"sign-out":y`<path d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5m5-4 4-4-4-4m4 4H9" />`,edit:y`<path d="M4 20h4L19 9l-4-4L4 16v4Zm9-13 4 4M14 5l2-2 4 4-2 2" />`,trash:y`<path d="M4 7h16M9 7V4h6v3m3 0-1 14H7L6 7m4 4v6m4-6v6" />`,"arrow-right":y`<path d="M5 12h14m-5-5 5 5-5 5" />`};p(`kanonis-icon`,(()=>{class e extends d{constructor(){super(...arguments),this.name=`info`,this.label=``}static{this.styles=[c,l`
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
      ${mo[this.name]??mo.info}
    </svg>`}}return WI([r()],e.prototype,`name`,void 0),WI([r()],e.prototype,`label`,void 0),e})());p(`kanonis-button`,co);p(`kanonis-icon-button`,po);p(`kanonis-button-group`,lo);var Pe=(()=>{class e extends d{constructor(){super(...arguments),this.columns=[],this.rows=[],this.caption=``,this.label=`Data table`,this.description=``,this.emptyMessage=`No results`,this.rowKey=`id`,this.selectedKey=``,this.selectable=!1,this.busy=!1,this.focusableOverflow=!0,this.loadingLabel=`Loading data`,this.announcementDelay=750,this.page=1,this.pageSize=0,this.totalRows=0,this.density=`comfortable`,this.sortKey=``,this.sortDirection=`ascending`,this.announcement=``}static{this.styles=[c,ke,G,l`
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
    `]}disconnectedCallback(){super.disconnectedCallback(),this.announcementTimer&&globalThis.clearTimeout(this.announcementTimer)}willUpdate(){this.page=Math.min(this.pageCount(),Math.max(1,Math.floor(this.page)||1))}updated(t){if(t.has(`busy`)){if(this.announcementTimer&&globalThis.clearTimeout(this.announcementTimer),!this.busy){t.get(`busy`)===!0&&(this.announcement=`${this.label} loaded`);return}this.announcement=``,this.announcementTimer=globalThis.setTimeout(()=>{this.busy&&(this.announcement=this.loadingLabel)},this.announcementDelay)}}announce(t){this.announcement=``,globalThis.setTimeout(()=>this.announcement=t,20)}sort(t){if(!t.sortable||this.busy)return;let a=String(t.key);this.sortDirection=this.sortKey===a&&this.sortDirection===`ascending`?`descending`:`ascending`,this.sortKey=a,this.announce(`${t.label} sorted ${this.sortDirection}`),this.emit(`kanonis-sort`,{key:a,direction:this.sortDirection})}sortedRows(){let t=this.rows.map((u,v)=>({row:u,index:v}));if(!this.sortKey)return t;let a=this.sortDirection===`ascending`?1:-1,s=this.sortKey,h=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`});return t.sort((u,v)=>{let f=u.row[s],b=v.row[s];return f==null?b==null?0:1:b==null?-1:(typeof f==`number`&&typeof b==`number`?f-b:h.compare(String(f),String(b)))*a})}select(t,a){if(!this.selectable||this.busy)return;let s=String(t[this.rowKey]??a);this.selectedKey=s,this.emit(`kanonis-row-select`,{row:t,index:a,key:s})}rowKeydown(t,a,s){!this.selectable||this.busy||t.target!==t.currentTarget||(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),this.select(a,s))}rowClick(t,a,s){let h=t.composedPath(),u=h.slice(0,h.indexOf(t.currentTarget)).some(v=>v instanceof Element&&v.matches(`button, a, input, select, textarea, [role="button"], [role="link"], [contenteditable], [tabindex]`));!t.defaultPrevented&&!u&&this.select(a,s)}pageCount(){return this.pageSize>0?Math.max(1,Math.ceil((this.totalRows||this.rows.length)/this.pageSize)):1}visibleRows(t){if(!(this.pageSize>0)||this.totalRows>this.rows.length)return t;let a=(Math.max(1,this.page)-1)*this.pageSize;return t.slice(a,a+this.pageSize)}changePage(t){if(this.busy)return;let a=Math.min(this.pageCount(),Math.max(1,t));a!==this.page&&(this.page=a,this.announce(`${this.label}, page ${a} of ${this.pageCount()}`),this.emit(`kanonis-page-change`,{page:a}))}render(){let t=this.visibleRows(this.sortedRows()),a=this.caption||this.label,s=this.pageCount(),h=this.totalRows||this.rows.length,u=t.length?(this.page-1)*this.pageSize+1:0,v=Math.min(h,u+t.length-1);return n`<div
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
          ${t.length?t.map(({row:f,index:b})=>n`<tr
                      data-interactive=${this.selectable?!0:m}
                      data-selected=${String(f[this.rowKey]??b)===this.selectedKey?!0:m}
                      tabindex=${this.selectable?`0`:m}
                      @click=${$=>this.rowClick($,f,b)}
                      @keydown=${$=>this.rowKeydown($,f,b)}
                    >
                      ${this.columns.map($=>{let w=f[String($.key)],I=$.format?.(w,f)??w??`—`,F=$.numeric?`numeric`:$.align??`start`;return $.rowHeader?n`<th scope="row" class=${F}>${I}</th>`:n`<td class=${F}>${I}</td>`})}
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
    </div>`}}return WI([r({attribute:!1})],e.prototype,`columns`,void 0),WI([r({attribute:!1})],e.prototype,`rows`,void 0),WI([r()],e.prototype,`caption`,void 0),WI([r()],e.prototype,`label`,void 0),WI([r()],e.prototype,`description`,void 0),WI([r()],e.prototype,`emptyMessage`,void 0),WI([r()],e.prototype,`rowKey`,void 0),WI([r()],e.prototype,`selectedKey`,void 0),WI([r({type:Boolean})],e.prototype,`selectable`,void 0),WI([r({type:Boolean})],e.prototype,`busy`,void 0),WI([r({type:Boolean,attribute:`focusable-overflow`})],e.prototype,`focusableOverflow`,void 0),WI([r({attribute:`loading-label`})],e.prototype,`loadingLabel`,void 0),WI([r({type:Number,attribute:`announcement-delay`})],e.prototype,`announcementDelay`,void 0),WI([r({type:Number})],e.prototype,`page`,void 0),WI([r({type:Number,attribute:`page-size`})],e.prototype,`pageSize`,void 0),WI([r({type:Number,attribute:`total-rows`})],e.prototype,`totalRows`,void 0),WI([r({reflect:!0})],e.prototype,`density`,void 0),WI([r({attribute:`sort-key`})],e.prototype,`sortKey`,void 0),WI([r({attribute:`sort-direction`})],e.prototype,`sortDirection`,void 0),WI([K()],e.prototype,`announcement`,void 0),e})();p(`kanonis-data-table`,Pe);var uo=(()=>{class e extends d{constructor(){super(...arguments),this.name=``,this.src=``,this.size=`medium`}static{this.styles=[c,l`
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
    `]}initials(){return this.name.trim().split(/\s+/).slice(0,2).map(t=>t[0]??``).join(``)||`?`}render(){return n`<span class="avatar" part="avatar" role="img" aria-label=${this.name||`User`}
      >${this.src?n`<img src=${this.src} alt="" />`:this.initials()}</span
    >`}}return WI([r()],e.prototype,`name`,void 0),WI([r()],e.prototype,`src`,void 0),WI([r({reflect:!0})],e.prototype,`size`,void 0),e})();var fo=(()=>{class e extends d{constructor(){super(...arguments),this.tone=`neutral`}static{this.styles=[c,l`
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
    `]}render(){return n`<span class="badge" part="badge"><slot></slot></span>`}}return WI([r({reflect:!0})],e.prototype,`tone`,void 0),e})();var vo=(()=>{class e extends d{constructor(){super(...arguments),this.padding=`normal`,this.hasHeader=!1,this.hasFooter=!1}static{this.styles=[c,M,l`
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
    `]}syncSlots(){let t=a=>(this.shadowRoot?.querySelector(`slot[name='${a}']`)?.assignedNodes({flatten:!0})??[]).some(s=>s.nodeType===Node.ELEMENT_NODE||!!s.textContent?.trim());this.hasHeader=t(`header`)||t(`actions`),this.hasFooter=t(`footer`)}render(){return n`<article class="card surface" part="card">
      <div class="header" part="header" ?hidden=${!this.hasHeader}>
        <slot name="header" @slotchange=${this.syncSlots}></slot
        ><slot name="actions" @slotchange=${this.syncSlots}></slot>
      </div>
      <div class="body" part="body"><slot></slot></div>
      <div class="footer" part="footer" ?hidden=${!this.hasFooter}>
        <slot name="footer" @slotchange=${this.syncSlots}></slot>
      </div>
    </article>`}}return WI([r({reflect:!0})],e.prototype,`padding`,void 0),WI([K()],e.prototype,`hasHeader`,void 0),WI([K()],e.prototype,`hasFooter`,void 0),e})();var go=(()=>{class e extends d{constructor(){super(...arguments),this.label=``,this.language=``,this.wrap=!1}static{this.styles=[c,l`
      :host { display: block; min-width: 0; }
      figure { margin: 0; overflow: hidden; border: 1px solid var(--kanonis-color-border-default); border-radius: var(--kanonis-radius-lg); background: var(--kanonis-color-bg-inverse); color: var(--kanonis-color-text-inverse); }
      figcaption { display: flex; justify-content: space-between; gap: var(--kanonis-space-3); padding: var(--kanonis-space-2) var(--kanonis-space-4); border-bottom: 1px solid color-mix(in srgb, currentColor 16%, transparent); color: color-mix(in srgb, currentColor 72%, transparent); font-size: var(--kanonis-font-size-xs); }
      pre { max-width: 100%; margin: 0; padding: var(--kanonis-space-4); overflow: auto; font-family: var(--kanonis-font-mono); font-size: var(--kanonis-font-size-sm); line-height: var(--kanonis-line-height-normal); tab-size: 2; }
      :host([wrap]) pre { white-space: pre-wrap; overflow-wrap: anywhere; }
      pre:focus-visible { outline: 2px solid var(--kanonis-color-focus); outline-offset: -2px; }
    `]}render(){let t=this.label||(this.language?`${this.language} code`:`Code`);return n`<figure part="block">
      ${this.label||this.language?n`<figcaption part="caption"><span>${this.label}</span><span>${this.language}</span></figcaption>`:m}
      <pre part="content" tabindex="0" aria-label=${t}><code><slot></slot></code></pre>
    </figure>`}}return WI([r()],e.prototype,`label`,void 0),WI([r()],e.prototype,`language`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`wrap`,void 0),e})();var bo=(()=>{class e extends d{constructor(){super(...arguments),this.items=[],this.columns=2}static{this.styles=[c,l`
      :host { display: block; }
      dl { display: grid; grid-template-columns: repeat(var(--kanonis-description-columns, 2), minmax(0, 1fr)); gap: var(--kanonis-space-4); margin: 0; }
      div { min-width: 0; padding: var(--kanonis-space-3); border: 1px solid var(--kanonis-color-border-subtle); border-radius: var(--kanonis-radius-md); background: var(--kanonis-color-bg-surface-subtle); }
      dt { color: var(--kanonis-color-text-muted); font-size: var(--kanonis-font-size-xs); font-weight: var(--kanonis-font-weight-semibold); letter-spacing: var(--kanonis-letter-spacing-wide); text-transform: uppercase; }
      dd { margin: var(--kanonis-space-1) 0 0; color: var(--kanonis-color-text-primary); font-weight: var(--kanonis-font-weight-medium); overflow-wrap: anywhere; }
      @media ${g} { dl { grid-template-columns: 1fr; } }
    `]}render(){return n`<dl part="list" style=${`--kanonis-description-columns:${Math.max(1,Math.min(this.columns,4))}`}>
      ${this.items.map(t=>n`<div part="item"><dt part="term">${t.term}</dt><dd part="value">${t.value}</dd></div>`)}
    </dl>`}}return WI([r({attribute:!1})],e.prototype,`items`,void 0),WI([r({type:Number,reflect:!0})],e.prototype,`columns`,void 0),e})();var ko=(()=>{class e extends d{constructor(){super(...arguments),this.label=``,this.value=``,this.detail=``,this.tone=`neutral`}static{this.styles=[c,M,l`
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
    </article>`}}return WI([r()],e.prototype,`label`,void 0),WI([r()],e.prototype,`value`,void 0),WI([r()],e.prototype,`detail`,void 0),WI([r({reflect:!0})],e.prototype,`tone`,void 0),e})();var yo=(()=>{class e extends d{constructor(){super(...arguments),this.heading=``,this.eyebrow=``,this.description=``}static{this.styles=[c,M,l`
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
    </section>`}}return WI([r()],e.prototype,`heading`,void 0),WI([r()],e.prototype,`eyebrow`,void 0),WI([r()],e.prototype,`description`,void 0),e})();var xo=(()=>{class e extends d{constructor(){super(...arguments),this.tone=`neutral`}static{this.styles=[c,l`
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
    ></span>`}}return WI([r({reflect:!0})],e.prototype,`tone`,void 0),e})();p(`kanonis-badge`,fo);p(`kanonis-status-badge`,xo);p(`kanonis-avatar`,uo);p(`kanonis-card`,vo);p(`kanonis-code-block`,go);p(`kanonis-description-list`,bo);p(`kanonis-panel`,yo);p(`kanonis-metric`,ko);var wo=(()=>{class e extends d{constructor(){super(...arguments),this.label=`Actions`,this.collapseAtCompact=!1,this.hasOverflow=!1,this.reflowQueued=!1,this.autoOverflow=new Set}static{this.styles=[c,l`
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
    `]}firstUpdated(){typeof ResizeObserver<`u`&&(this.observer=new ResizeObserver(()=>this.reflow()),this.observer.observe(this)),this.reflow()}disconnectedCallback(){this.observer?.disconnect(),super.disconnectedCallback()}reflow(){this.reflowQueued||(this.reflowQueued=!0,globalThis.setTimeout(()=>{this.reflowQueued=!1;let t=this.collapseAtCompact&&globalThis.matchMedia?.(`(max-width: ${no.compact})`).matches;for(let h of this.autoOverflow)h.slot=``,h.removeAttribute(`data-auto-overflow`);this.autoOverflow.clear();for(let h of this.children)if(h instanceof HTMLElement&&h.hasAttribute(`data-overflow`)){let u=t?`overflow`:``;h.slot!==u&&(h.slot=u)}let a=[...this.children].filter(h=>h instanceof HTMLElement&&h.slot!==`overflow`&&h.getAttribute(`data-priority`)!==`primary`).reverse();for(;this.actionContainer.scrollWidth>this.actionContainer.clientWidth&&a.length;){let h=a.shift();if(!h)break;h.slot=`overflow`,h.setAttribute(`data-auto-overflow`,``),this.autoOverflow.add(h)}let s=this.querySelector(`[slot="overflow"]`)!==null;this.hasOverflow!==s&&(this.hasOverflow=s)}))}render(){return n`<div class="actions" role="toolbar" aria-label=${this.label}>
        <slot @slotchange=${this.reflow}></slot>
      </div>
      <details ?data-has-overflow=${this.hasOverflow}>
        <summary aria-label="More actions">•••</summary>
        <div class="overflow"><slot name="overflow" @slotchange=${this.reflow}></slot></div>
      </details>`}}return WI([r()],e.prototype,`label`,void 0),WI([r({type:Boolean,reflect:!0,attribute:`collapse-at-compact`})],e.prototype,`collapseAtCompact`,void 0),WI([z(`.actions`)],e.prototype,`actionContainer`,void 0),WI([K()],e.prototype,`hasOverflow`,void 0),e})();var $o=(()=>{class e extends d{constructor(){super(...arguments),this.name=`Kanonis`,this.symbolOnly=!1}static{this.styles=[c,l`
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
      ${this.symbolOnly?m:n`<span>${this.name}</span>`}`}}return WI([r()],e.prototype,`name`,void 0),WI([r({type:Boolean})],e.prototype,`symbolOnly`,void 0),e})();var Ko=(()=>{class e extends d{constructor(){super(...arguments),this.value=``,this.label=``,this.selected=!1,this.dismissible=!1,this.disabled=!1}static{this.styles=[c,l`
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
    `]}select(){this.disabled||(this.selected=!this.selected,this.emit(`kanonis-change`,{value:this.value,selected:this.selected}))}dismiss(t){t.stopPropagation(),this.disabled||this.emit(`kanonis-dismiss`,{value:this.value,reason:`button`})}render(){return n`<span class="chip">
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
    </span>`}}return WI([r()],e.prototype,`value`,void 0),WI([r()],e.prototype,`label`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`selected`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`dismissible`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`disabled`,void 0),e})();var So=(()=>{class e extends d{constructor(){super(...arguments),this.variant=`empty`,this.label=``}static{this.styles=[c,l`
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
    `]}render(){let t={empty:n`<path class="line" d="M42 48h76v62H42zM58 34h44l10 14H48zM62 75h36" />`,search:n`<circle class="line" cx="72" cy="68" r="30" /><path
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
      ${t}
    </svg>`}}return WI([r()],e.prototype,`variant`,void 0),WI([r()],e.prototype,`label`,void 0),e})();var Co=(()=>{class e extends d{constructor(){super(...arguments),this.label=`Input group`}static{this.styles=[c,l`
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
    </div>`}}return WI([r()],e.prototype,`label`,void 0),e})();var _o=(()=>{class e extends d{constructor(){super(...arguments),this.message=``,this.politeness=`polite`}static{this.styles=[c,ke]}render(){return n`<span
      class="visually-hidden"
      role=${this.politeness===`assertive`?`alert`:`status`}
      aria-live=${this.politeness}
      aria-atomic="true"
      >${this.message}<slot></slot
    ></span>`}}return WI([r()],e.prototype,`message`,void 0),WI([r()],e.prototype,`politeness`,void 0),e})();var zo=(()=>{class e extends d{constructor(){super(...arguments),this.value=``,this.label=``,this.dragging=!1}static{this.styles=[c,M,l`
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
    `]}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`listitem`)}move(t){this.emit(`kanonis-reorder-request`,{value:this.value,direction:t})}render(){return n`<article class="item surface">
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
    </article>`}}return WI([r({reflect:!0})],e.prototype,`value`,void 0),WI([r()],e.prototype,`label`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`dragging`,void 0),e})();[`a[href]`,`button:not(:disabled)`,`input:not(:disabled)`,`select:not(:disabled)`,`textarea:not(:disabled)`,`[tabindex]:not([tabindex="-1"])`,`kanonis-button:not([disabled])`,`kanonis-icon-button:not([disabled])`,`kanonis-input:not([disabled])`,`kanonis-select:not([disabled])`].join(`,`);function Eo(e,i={}){let t=i.document??globalThis.document;if(!t?.body)return;let a=i.assertive?`kanonis-assertive-announcer`:`kanonis-polite-announcer`,s=t.getElementById(a);s||(s=t.createElement(`div`),s.id=a,s.setAttribute(`role`,i.assertive?`alert`:`status`),s.setAttribute(`aria-live`,i.assertive?`assertive`:`polite`),s.setAttribute(`aria-atomic`,`true`),Object.assign(s.style,{position:`fixed`,width:`1px`,height:`1px`,overflow:`hidden`,clipPath:`inset(50%)`,whiteSpace:`nowrap`}),t.body.append(s)),s.textContent=``,globalThis.setTimeout(()=>{s&&(s.textContent=e)},20),globalThis.setTimeout(()=>{s?.textContent===e&&(s.textContent=``)},i.clearAfter??5e3)}var Ao=(()=>{class e extends d{constructor(){super(...arguments),this.label=`Reorder items`,this.request=t=>{t.stopPropagation();let a=this.items.findIndex(s=>s.value===t.detail.value);this.move(a,a+t.detail.direction)}}static{this.styles=[c,l`
      :host {
        display: grid;
        gap: var(--kanonis-space-2);
      }
      .list {
        display: grid;
        gap: var(--kanonis-space-2);
      }
    `]}firstUpdated(){this.addEventListener(`kanonis-reorder-request`,this.request),this.configure()}disconnectedCallback(){this.removeEventListener(`kanonis-reorder-request`,this.request),super.disconnectedCallback()}configure(){for(let t of this.items)t.draggable=!0,t.ondragstart=a=>{this.dragged=t,t.dragging=!0,a.dataTransfer?.setData(`text/plain`,t.value)},t.ondragend=()=>{t.dragging=!1,this.dragged=void 0},t.ondragover=a=>a.preventDefault(),t.ondrop=a=>{a.preventDefault(),!(!this.dragged||this.dragged===t)&&this.move(this.items.indexOf(this.dragged),this.items.indexOf(t))}}move(t,a){if(t<0||a<0||a>=this.items.length||t===a)return;let s=this.items[t],h=this.items[a];if(!s||!h)return;a>t?h.after(s):h.before(s);let u=this.items.map(f=>f.value),v={value:s.value,fromIndex:t,toIndex:a,values:u};Eo(`${s.label||s.value} moved to position ${a+1} of ${this.items.length}`,{document:this.ownerDocument}),s.shadowRoot?.querySelector(`button`)?.focus(),this.emit(`kanonis-reorder`,v),this.requestUpdate()}render(){return n`<div class="list" role="list" aria-label=${this.label}>
      <slot @slotchange=${this.configure}></slot>
    </div>`}}return WI([r()],e.prototype,`label`,void 0),WI([q({selector:`kanonis-reorder-item`})],e.prototype,`items`,void 0),e})();var To=(()=>{class e extends d{constructor(){super(...arguments),this.value=``,this.selected=!1,this.disabled=!1,this.label=``}static{this.styles=[c,l`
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
    </button>`}}return WI([r()],e.prototype,`value`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`selected`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`disabled`,void 0),WI([r()],e.prototype,`label`,void 0),e})();var Mo=(()=>{class e extends d{constructor(){super(...arguments),this.value=``,this.label=`Options`,this.selectRequested=t=>{t.stopPropagation(),this.select(t.detail.value)}}static{this.styles=[c,l`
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
    `]}firstUpdated(){this.addEventListener(`kanonis-segment-request`,this.selectRequested),this.sync()}disconnectedCallback(){this.removeEventListener(`kanonis-segment-request`,this.selectRequested),super.disconnectedCallback()}sync(){let t=this.segments.filter(a=>!a.disabled);!this.value&&t[0]&&(this.value=t[0].value);for(let a of this.segments)a.selected=a.value===this.value}select(t,a=!1){let s=this.segments.find(h=>h.value===t&&!h.disabled);!s||t===this.value||(this.value=t,this.sync(),a&&s.shadowRoot?.querySelector(`button`)?.focus(),this.emit(`kanonis-change`,{value:t}))}keydown(t){let a=this.segments.filter(u=>!u.disabled);if(!a.length)return;let s=Math.max(0,a.findIndex(u=>u.value===this.value)),h;if(t.key===`Home`)h=0;else if(t.key===`End`)h=a.length-1;else if(t.key===`ArrowRight`||t.key===`ArrowDown`)h=(s+1)%a.length;else if(t.key===`ArrowLeft`||t.key===`ArrowUp`)h=(s-1+a.length)%a.length;else return;t.preventDefault(),this.select(a[h]?.value??``,!0)}render(){return n`<div
      class="group"
      role="radiogroup"
      aria-label=${this.label}
      @keydown=${this.keydown}
    >
      <slot @slotchange=${this.sync}></slot>
    </div>`}}return WI([r()],e.prototype,`value`,void 0),WI([r()],e.prototype,`label`,void 0),WI([q({selector:`kanonis-segment`})],e.prototype,`segments`,void 0),e})();var Bo=(()=>{class e extends d{constructor(){super(...arguments),this.label=`Run`,this.menuLabel=`Related actions`,this.open=!1,this.disabled=!1}static{this.styles=[c,l`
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
    `]}primary(){this.disabled||this.emit(`kanonis-activate`,void 0)}toggle(){this.disabled||(this.open=!this.open,this.emit(`kanonis-menu-toggle`,{open:this.open}))}keydown(t){t.key===`Escape`&&this.open&&(t.preventDefault(),this.open=!1,this.shadowRoot?.querySelector(`.toggle`)?.focus())}render(){return n`<div class="group" role="group" aria-label=${this.label} @keydown=${this.keydown}>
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
            </div>`:m}`}}return WI([r()],e.prototype,`label`,void 0),WI([r({attribute:`menu-label`})],e.prototype,`menuLabel`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`open`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`disabled`,void 0),e})();p(`kanonis-live-region`,_o);p(`kanonis-segmented-control`,Mo);p(`kanonis-segment`,To);p(`kanonis-action-bar`,wo);p(`kanonis-split-button`,Bo);p(`kanonis-input-group`,Co);p(`kanonis-chip`,Ko);p(`kanonis-illustration`,So);p(`kanonis-brand-mark`,$o);p(`kanonis-reorder-list`,Ao);p(`kanonis-reorder-item`,zo);var C=l`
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
`;var Lo=(()=>{class e extends d{constructor(){super(...arguments),this.heading=``,this.dismissible=!1}static{this.styles=[c,C,l`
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
    </aside>`}}return WI([r()],e.prototype,`heading`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`dismissible`,void 0),e})();var Li=l`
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
`;var Do=(()=>{class e extends d{constructor(){super(...arguments),this.open=!1,this.commands=[],this.placeholder=`Search commands`,this.closeLabel=`Close command palette`,this.query=``,this.activeIndex=0}static{this.styles=[c,C,Li,l`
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
    `]}filteredCommands(){let t=this.query.trim().toLocaleLowerCase();return this.commands.filter(a=>!t||`${a.label} ${a.description??``}`.toLocaleLowerCase().includes(t))}keydown(t){let a=this.filteredCommands();t.key===`Escape`?(t.preventDefault(),this.open=!1):t.key===`ArrowDown`||t.key===`ArrowUp`?(t.preventDefault(),a.length&&(this.activeIndex=(this.activeIndex+(t.key===`ArrowDown`?1:-1)+a.length)%a.length)):t.key===`Enter`&&a[this.activeIndex]&&this.select(a[this.activeIndex])}select(t){this.emit(`kanonis-command-select`,{id:t.id}),this.open=!1}render(){let t=this.filteredCommands();return n`<button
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
          ${t.length?t.map((a,s)=>n`<li
                      data-active=${s===this.activeIndex?``:m}
                      @click=${()=>this.select(a)}
                    >
                      <span class="copy"
                        ><strong>${a.label}</strong
                        >${a.description?n`<span class="description">${a.description}</span>`:m}</span
                      >${a.shortcut?n`<kbd>${a.shortcut}</kbd>`:m}
                    </li>`):n`<li class="muted">No matching commands</li>`}
        </ul>
      </section>`}}return WI([r({type:Boolean,reflect:!0})],e.prototype,`open`,void 0),WI([r({attribute:!1})],e.prototype,`commands`,void 0),WI([r()],e.prototype,`placeholder`,void 0),WI([r()],e.prototype,`closeLabel`,void 0),WI([K()],e.prototype,`query`,void 0),WI([K()],e.prototype,`activeIndex`,void 0),e})();var Po=(()=>{class e extends d{constructor(){super(...arguments),this.label=`More actions`,this.open=!1}static{this.styles=[c,C,l`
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
    </div>`}}return WI([r()],e.prototype,`label`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`open`,void 0),e})();var Io=(()=>{class e extends d{constructor(){super(...arguments),this.items=[]}static{this.styles=[c,C,l`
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
      ${this.items.map(t=>n`<dt>${t.label}</dt>
            <dd>${t.value}</dd>`)}
    </dl>`}}return WI([r({attribute:!1})],e.prototype,`items`,void 0),e})();var Ro=(()=>{class e extends d{constructor(){super(...arguments),this.query=``,this.placeholder=`Search everything`,this.label=`Global search`}static{this.styles=[c,C,l`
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
      @submit=${t=>{t.preventDefault(),this.submit()}}
    >
      <input
        type="search"
        .value=${this.query}
        placeholder=${this.placeholder}
        @input=${t=>this.query=t.target.value}
      /><button type="submit">Search</button>
    </form>`}}return WI([r()],e.prototype,`query`,void 0),WI([r()],e.prototype,`placeholder`,void 0),WI([r()],e.prototype,`label`,void 0),e})();var Fo=(()=>{class e extends d{constructor(){super(...arguments),this.label=`Navigation`,this.open=!0}static{this.styles=[c,C,l`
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
      @toggle=${t=>this.open=t.target.open}
    >
      <summary>${this.label}<span aria-hidden="true">⌄</span></summary>
      <div class="content"><slot></slot></div>
    </details>`}}return WI([r()],e.prototype,`label`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`open`,void 0),e})();var qo=(()=>{class e extends d{constructor(){super(...arguments),this.notifications=[],this.open=!1,this.label=`Notifications`}static{this.styles=[c,C,l`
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
    `]}markRead(t){this.emit(`kanonis-notification-read`,{id:t})}render(){let t=this.notifications.filter(a=>!a.read).length;return n`<div class="center">
      <button
        aria-expanded=${this.open}
        aria-label=${this.label}
        @click=${()=>this.open=!this.open}
      >
        🔔${t?n`<span class="badge">${t}</span>`:m}</button
      >${this.open?n`<section class="panel surface" aria-label=${this.label}>${this.notifications.length?this.notifications.map(a=>n`<article class="notification" ?data-read=${a.read} @click=${()=>this.markRead(a.id)}><strong>${a.title}</strong>${a.time?n`<span class="muted"> · ${a.time}</span>`:m}${a.body?n`<p>${a.body}</p>`:m}</article>`):n`<p class="muted">No notifications</p>`}</section>`:m}
    </div>`}}return WI([r({attribute:!1})],e.prototype,`notifications`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`open`,void 0),WI([r()],e.prototype,`label`,void 0),e})();var Ie=class extends d{static{this.styles=[c,l`
      :host {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--kanonis-space-2);
        min-width: 0;
      }
    `]}render(){return n`<slot></slot>`}};var No=(()=>{class e extends d{constructor(){super(...arguments),this.heading=``,this.description=``,this.status=``}static{this.styles=[c,C,l`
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
    </header>`}}return WI([r()],e.prototype,`heading`,void 0),WI([r()],e.prototype,`description`,void 0),WI([r()],e.prototype,`status`,void 0),e})();var Oo=(()=>{class e extends d{constructor(){super(...arguments),this.tenants=[],this.value=``,this.label=`Workspace`}static{this.styles=[c,C,l`
      select {
        width: 100%;
        min-height: var(--kanonis-control-height-md);
        padding: 0 var(--kanonis-space-3);
        border: 1px solid var(--kanonis-color-border-default);
        border-radius: var(--kanonis-radius-md);
        background: var(--kanonis-color-bg-surface-subtle);
        color: var(--kanonis-color-text-primary);
      }
    `]}change(t){this.value=t.target.value,this.emit(`kanonis-tenant-change`,{id:this.value})}render(){return n`<label class="surface" style="display:grid;gap:.25rem;padding:.5rem .75rem"
      ><span class="muted">${this.label}</span
      ><select aria-label=${this.label} .value=${this.value} @change=${this.change}>
        ${this.tenants.map(t=>n`<option value=${t.id}>${t.label}</option>`)}
      </select></label
    >`}}return WI([r({attribute:!1})],e.prototype,`tenants`,void 0),WI([r()],e.prototype,`value`,void 0),WI([r()],e.prototype,`label`,void 0),e})();var Ho=(()=>{class e extends d{constructor(){super(...arguments),this.name=`User`,this.label=`Open user menu`,this.open=!1}static{this.styles=[c,C,l`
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
    </div>`}}return WI([r()],e.prototype,`name`,void 0),WI([r()],e.prototype,`label`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`open`,void 0),e})();var jo=(()=>{class e extends d{constructor(){super(...arguments),this.tabs=[],this.value=``}static{this.styles=[c,C,l`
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
    `]}select(t){this.value=t,this.emit(`kanonis-tab-change`,{id:t})}close(t,a){a.stopPropagation(),this.emit(`kanonis-tab-close`,{id:t})}render(){return n`<nav class="surface" role="tablist" aria-label="Workspace tabs">
      ${this.tabs.map(t=>n`<div class="tab" role="tab" tabindex="0" aria-selected=${t.id===this.value} @click=${()=>this.select(t.id)}>${t.label}${t.closable?n`<button class="close" type="button" aria-label=${`Close ${t.label}`} @click=${a=>this.close(t.id,a)}>×</button>`:m}</div>`)}
    </nav>`}}return WI([r({attribute:!1})],e.prototype,`tabs`,void 0),WI([r()],e.prototype,`value`,void 0),e})();p(`kanonis-command-palette`,Do);p(`kanonis-global-search`,Ro);p(`kanonis-tenant-switcher`,Oo);p(`kanonis-user-menu`,Ho);p(`kanonis-workspace-tabs`,jo);p(`kanonis-navigation-group`,Fo);p(`kanonis-context-menu`,Po);p(`kanonis-quick-actions`,Ie);p(`kanonis-record-header`,No);p(`kanonis-detail-list`,Io);p(`kanonis-notification-center`,qo);p(`kanonis-banner`,Lo);var A=l`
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
`;var Vo=(()=>{class e extends d{constructor(){super(...arguments),this.items=[]}static{this.styles=[c,A,l`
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
      ${this.items.map(t=>n`<li>
            <strong>${t.actor}</strong
            >${t.time?n`<span class="time">${t.time}</span>`:m}
            <p>${t.body}</p>
          </li>`)}
    </ul>`}}return WI([r({attribute:!1})],e.prototype,`items`,void 0),e})();var Uo=(()=>{class e extends d{constructor(){super(...arguments),this.status=`draft`,this.states=[`draft`,`pending`,`approved`]}static{this.styles=[c,A,l`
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
    `]}render(){let t=this.status===`rejected`?1:this.states.indexOf(this.status);return n`<div class="flow surface" aria-label="Approval status">
      ${this.states.map((a,s)=>n`<span class="state" ?data-current=${s===t}><span class="dot"></span>${a}</span>${s<this.states.length-1?n`<span class="connector"></span>`:m}`)}${this.status===`rejected`?n`<span class="state" data-current><span class="dot"></span>rejected</span>`:m}
    </div>`}}return WI([r()],e.prototype,`status`,void 0),e})();var Go=(()=>{class e extends d{constructor(){super(...arguments),this.changes=[]}static{this.styles=[c,A,l`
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
        ${this.changes.map(t=>n`<tr>
              <th scope="row">${t.field}</th>
              <td class="before">${t.before}</td>
              <td class="after">${t.after}</td>
            </tr>`)}
      </tbody>
    </table>`}}return WI([r({attribute:!1})],e.prototype,`changes`,void 0),e})();var Re=(()=>{class e extends d{constructor(){super(...arguments),this.label=`Date`,this.value=``,this.min=``,this.max=``}static{this.styles=[c,A,l`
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
    `]}change(t){this.value=t.target.value,this.emit(`kanonis-change`,{value:this.value})}render(){return n`<label
      >${this.label}<input
        type="date"
        .value=${this.value}
        min=${this.min||m}
        max=${this.max||m}
        @change=${this.change}
    /></label>`}}return WI([r()],e.prototype,`label`,void 0),WI([r()],e.prototype,`value`,void 0),WI([r()],e.prototype,`min`,void 0),WI([r()],e.prototype,`max`,void 0),e})();var Wo=(()=>{class e extends d{constructor(){super(...arguments),this.items=[],this.label=`Items`,this.addLabel=`Add item`}static{this.styles=[c,A,l`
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
    `]}add(){this.items=[...this.items,{id:`item-${Date.now()}`,label:``,value:``}],this.emit(`kanonis-items-change`,this.items)}removeItem(t){this.items=this.items.filter(a=>a.id!==t),this.emit(`kanonis-items-change`,this.items)}change(t,a){this.items=this.items.map(s=>s.id===t?$(P$1({},s),{value:a}):s),this.emit(`kanonis-items-change`,this.items)}render(){return n`<section class="array" aria-label=${this.label}>
      ${this.items.map(t=>n`<div class="row">
            <label
              >${t.label||`Value`}<input
                .value=${t.value??``}
                @input=${a=>this.change(t.id,a.target.value)} /></label
            ><button
              type="button"
              aria-label="Remove item"
              @click=${()=>this.removeItem(t.id)}
            >
              ×
            </button>
          </div>`)}
      <div class="footer">
        <span class="muted">${this.items.length} item${this.items.length===1?``:`s`}</span
        ><button type="button" @click=${this.add}>${this.addLabel}</button>
      </div>
    </section>`}}return WI([r({attribute:!1})],e.prototype,`items`,void 0),WI([r()],e.prototype,`label`,void 0),WI([r()],e.prototype,`addLabel`,void 0),e})();var Fe=(()=>{class e extends d{constructor(){super(...arguments),this.label=`Choose or drop files`,this.hint=``,this.accept=``,this.multiple=!1,this.disabled=!1,this.busy=!1,this.maxFiles=1,this.files=[],this.dragDepth=0,this.dragging=!1}static{this.styles=[c,G,l`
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
    `]}focus(t){this.input?.focus(t)}open(){!this.disabled&&!this.busy&&this.input?.click()}accepts(t){return this.accept.trim()?this.accept.split(`,`).some(a=>{let s=a.trim().toLowerCase(),h=t.type.toLowerCase(),u=t.name.toLowerCase();return s.startsWith(`.`)?u.endsWith(s):s.endsWith(`/*`)?h.startsWith(s.slice(0,-1)):h===s}):!0}select(t){let a=t.filter(f=>this.accepts(f)),s=t.filter(f=>!this.accepts(f)),h=this.multiple?Math.max(1,this.maxFiles):1,u=a.slice(0,h),v=a.slice(h);this.files=u,u.length&&this.emit(`kanonis-files`,{files:u}),s.length&&this.emit(`kanonis-file-reject`,{files:s,reason:`type`}),v.length&&this.emit(`kanonis-file-reject`,{files:v,reason:`limit`})}changed(){this.select([...this.input.files??[]])}dragEnter(t){t.preventDefault(),!(this.disabled||this.busy)&&(this.dragDepth+=1,this.dragging=!0)}dragOver(t){t.preventDefault(),t.dataTransfer&&(t.dataTransfer.dropEffect=this.disabled||this.busy?`none`:`copy`)}dragLeave(t){t.preventDefault(),this.dragDepth=Math.max(0,this.dragDepth-1),this.dragDepth||(this.dragging=!1)}drop(t){t.preventDefault(),this.dragDepth=0,this.dragging=!1,!(this.disabled||this.busy)&&this.select([...t.dataTransfer?.files??[]])}render(){let t=this.disabled||this.busy;return n`<label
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
        ?disabled=${t}
        @change=${this.changed}
      />
      <span class="icon" part="icon" aria-hidden="true">
        ${this.busy?n`<span class="spinner"></span>`:n`<slot name="icon">⇧</slot>`}
      </span>
      <strong part="label">${this.label}</strong>
      ${this.hint?n`<small part="hint">${this.hint}</small>`:m}
    </label>`}}return WI([z(`input`)],e.prototype,`input`,void 0),WI([r()],e.prototype,`label`,void 0),WI([r()],e.prototype,`hint`,void 0),WI([r()],e.prototype,`accept`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`multiple`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`disabled`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`busy`,void 0),WI([r({type:Number,attribute:`max-files`})],e.prototype,`maxFiles`,void 0),WI([r({attribute:!1})],e.prototype,`files`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`dragging`,void 0),e})();var qe=class extends Fe{};var Zo=(()=>{class e extends d{constructor(){super(...arguments),this.heading=``,this.description=``,this.columns=2}static{this.styles=[c,A,l`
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
    </section>`}}return WI([r()],e.prototype,`heading`,void 0),WI([r()],e.prototype,`description`,void 0),WI([r({type:Number})],e.prototype,`columns`,void 0),e})();var Ne=(()=>{class e extends d{constructor(){super(...arguments),this.label=``,this.max=100,this.showValue=!1,this.tone=`accent`}static{this.styles=[c,l`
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
    `]}percentage(){return Math.round(Math.max(0,Math.min(this.value??0,this.max))/Math.max(1,this.max)*100)}render(){let t=this.value!==void 0&&Number.isFinite(this.value);return n`${this.label||this.showValue?n`<div class="header">
              <span>${this.label}</span
              >${this.showValue&&t?n`<span class="value">${this.percentage()}%</span>`:m}
            </div>`:m}<progress
        part="progress"
        aria-label=${this.label||`Progress`}
        max=${Math.max(1,this.max)}
        value=${t?Math.max(0,Math.min(this.value,this.max)):m}
      ></progress>`}}return WI([r()],e.prototype,`label`,void 0),WI([r({type:Number})],e.prototype,`value`,void 0),WI([r({type:Number})],e.prototype,`max`,void 0),WI([r({type:Boolean,attribute:`show-value`})],e.prototype,`showValue`,void 0),WI([r({reflect:!0})],e.prototype,`tone`,void 0),e})();var Jo=(()=>{class e extends Ne{constructor(){super(...arguments),this.status=`Processing`}render(){return n`<div aria-label=${this.status}>
      <strong>${this.status}</strong>${super.render()}
    </div>`}}return WI([r()],e.prototype,`status`,void 0),e})();var Xo=(()=>{class e extends d{constructor(){super(...arguments),this.steps=[],this.value=``}static{this.styles=[c,A,l`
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
    `]}select(t){this.value=t,this.emit(`kanonis-step-change`,{id:t})}render(){return n`<nav aria-label="Progress">
      <ol>
        ${this.steps.map((t,a)=>n`<li ?data-active=${t.id===this.value}>
              <button type="button" @click=${()=>this.select(t.id)}>
                <span class="number">${a+1}</span>${t.label}
              </button>
            </li>`)}
      </ol>
    </nav>`}}return WI([r({attribute:!1})],e.prototype,`steps`,void 0),WI([r()],e.prototype,`value`,void 0),e})();var Yo=(()=>{class e extends d{constructor(){super(...arguments),this.tasks=[]}static{this.styles=[c,A,l`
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
    `]}toggle(t){this.tasks=this.tasks.map(a=>a.id===t?$(P$1({},a),{completed:!a.completed}):a),this.emit(`kanonis-task-change`,this.tasks)}render(){return n`<ul class="surface" aria-label="Tasks">
      ${this.tasks.map(t=>n`<li ?data-completed=${t.completed}>
            <input
              type="checkbox"
              .checked=${t.completed??!1}
              aria-label=${`Complete ${t.title}`}
              @change=${()=>this.toggle(t.id)}
            /><span class="copy"
              ><strong>${t.title}</strong
              >${t.detail?n`<span class="detail">${t.detail}</span>`:m}</span
            >
          </li>`)}
    </ul>`}}return WI([r({attribute:!1})],e.prototype,`tasks`,void 0),e})();var Oe=class extends Re{render(){return n`<label
      >${this.label}<input
        type="time"
        .value=${this.value}
        @change=${i=>{this.value=i.target.value,this.emit(`kanonis-change`,{value:this.value})}}
    /></label>`}};var Qo=(()=>{class e extends d{constructor(){super(...arguments),this.items=[]}static{this.styles=[c,A,l`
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
      ${this.items.map(t=>n`<li>
            <span class="dot"></span>
            <div>
              <strong>${t.title}</strong
              >${t.time?n`<span class="time">${t.time}</span>`:m}${t.body?n`<p>${t.body}</p>`:m}
            </div>
          </li>`)}
    </ol>`}}return WI([r({attribute:!1})],e.prototype,`items`,void 0),e})();p(`kanonis-form-section`,Zo);p(`kanonis-field-array`,Wo);p(`kanonis-date-picker`,Re);p(`kanonis-time-picker`,Oe);p(`kanonis-file-upload`,qe);p(`kanonis-stepper`,Xo);p(`kanonis-approval-flow`,Uo);p(`kanonis-task-list`,Yo);p(`kanonis-timeline`,Qo);p(`kanonis-activity-feed`,Vo);p(`kanonis-job-status`,Jo);p(`kanonis-change-summary`,Go);var T=l`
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
`;var er=(()=>{class e extends d{constructor(){super(...arguments),this.entries=[]}static{this.styles=[c,T,l`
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
        ${this.entries.map(t=>n`<tr>
              <td>
                <strong>${t.actor}</strong
                >${t.target?n`<small>${t.target}</small>`:m}
              </td>
              <td>
                ${t.action}${t.detail?n`<small>${t.detail}</small>`:m}
              </td>
              <td>${t.time??`—`}</td>
            </tr>`)}
      </tbody>
    </table>`}}return WI([r({attribute:!1})],e.prototype,`entries`,void 0),e})();var tr=(()=>{class e extends d{constructor(){super(...arguments),this.heading=`Tip`,this.message=`Here is something useful to know.`}static{this.styles=[c,T,l`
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
    </aside>`}}return WI([r()],e.prototype,`heading`,void 0),WI([r()],e.prototype,`message`,void 0),e})();var He=(()=>{class e extends d{constructor(){super(...arguments),this.label=`Code`,this.value=``,this.language=`text`}static{this.styles=[c,T,l`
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
    `]}input(t){this.value=t.target.value,this.emit(`kanonis-input`,{value:this.value})}render(){return n`<label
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
    >`}}return WI([r()],e.prototype,`label`,void 0),WI([r()],e.prototype,`value`,void 0),WI([r()],e.prototype,`language`,void 0),e})();var or=(()=>{class e extends d{constructor(){super(...arguments),this.leftLabel=`Before`,this.rightLabel=`After`}static{this.styles=[c,T,l`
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
    </section>`}}return WI([r()],e.prototype,`leftLabel`,void 0),WI([r()],e.prototype,`rightLabel`,void 0),e})();var rr=(()=>{class e extends d{constructor(){super(...arguments),this.lines=[]}static{this.styles=[c,T,l`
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
${this.lines.map(t=>n`<span class="line" ?data-added=${t.type===`added`} ?data-removed=${t.type===`removed`}>${t.type===`added`?`＋`:t.type===`removed`?`－`:` `} ${t.text}</span>`)}</pre>`}}return WI([r({attribute:!1})],e.prototype,`lines`,void 0),e})();var ir=(()=>{class e extends d{constructor(){super(...arguments),this.heading=`Need help?`,this.description=`Find answers and guidance for this workspace.`}static{this.styles=[c,T,l`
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
    </aside>`}}return WI([r()],e.prototype,`heading`,void 0),WI([r()],e.prototype,`description`,void 0),e})();var ar=(()=>{class e extends He{constructor(){super(...arguments),this.invalidMessage=``}render(){let t=this.invalidMessage;try{this.value.trim()&&JSON.parse(this.value)}catch{t=t||`Invalid JSON`}return n`${super.render()}${t?n`<p role="alert" style="color:var(--kanonis-color-danger);font-size:var(--kanonis-font-size-sm)">${t}</p>`:m}`}}return WI([r()],e.prototype,`invalidMessage`,void 0),e})();var nr=(()=>{class e extends d{constructor(){super(...arguments),this.heading=`Scheduled maintenance`,this.message=`Some features may be temporarily unavailable.`,this.until=``}static{this.styles=[c,T,l`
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
    </aside>`}}return WI([r()],e.prototype,`heading`,void 0),WI([r()],e.prototype,`message`,void 0),WI([r()],e.prototype,`until`,void 0),e})();var sr=(()=>{class e extends d{constructor(){super(...arguments),this.roles=[],this.permissions=[],this.value={}}static{this.styles=[c,T,l`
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
    `]}toggle(t,a,s){this.value=$(P$1({},this.value),{[`${t}:${a}`]:s}),this.emit(`kanonis-permission-change`,this.value)}render(){return n`<div class="frame surface">
      <table aria-label="Permissions">
        <thead>
          <tr>
            <th>Permission</th>
            ${this.roles.map(t=>n`<th>${t.label}</th>`)}
          </tr>
        </thead>
        <tbody>
          ${this.permissions.map(t=>n`<tr>
                <th scope="row">${t.label}</th>
                ${this.roles.map(a=>n`<td><input type="checkbox" aria-label=${`${a.label}: ${t.label}`} .checked=${this.value[`${a.id}:${t.id}`]??!1} @change=${s=>this.toggle(a.id,t.id,s.target.checked)} /></td>`)}
              </tr>`)}
        </tbody>
      </table>
    </div>`}}return WI([r({attribute:!1})],e.prototype,`roles`,void 0),WI([r({attribute:!1})],e.prototype,`permissions`,void 0),WI([r({attribute:!1})],e.prototype,`value`,void 0),e})();var lr=(()=>{class e extends d{constructor(){super(...arguments),this.label=`Member`,this.tone=`neutral`}static{this.styles=[c,l`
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
    `]}render(){return n`<span class="badge">${this.label}</span>`}}return WI([r()],e.prototype,`label`,void 0),WI([r({reflect:!0})],e.prototype,`tone`,void 0),e})();var pr=(()=>{class e extends d{constructor(){super(...arguments),this.open=!1,this.steps=[],this.index=0}static{this.styles=[c,T,l`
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
    `]}move(t){this.index=Math.min(Math.max(0,this.index+t),Math.max(0,this.steps.length-1)),this.emit(`kanonis-tour-change`,{index:this.index})}render(){let t=this.steps[this.index];return t?n`<section class="tour surface" role="dialog" aria-label="Product tour">
          <span class="muted">Step ${this.index+1} of ${this.steps.length}</span>
          <h2>${t.heading}</h2>
          <p>${t.body}</p>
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
        </section>`:m}}return WI([r({type:Boolean,reflect:!0})],e.prototype,`open`,void 0),WI([r({attribute:!1})],e.prototype,`steps`,void 0),WI([r({type:Number})],e.prototype,`index`,void 0),e})();p(`kanonis-audit-log`,er);p(`kanonis-permission-matrix`,sr);p(`kanonis-role-badge`,lr);p(`kanonis-diff-viewer`,rr);p(`kanonis-code-editor`,He);p(`kanonis-json-editor`,ar);p(`kanonis-maintenance-notice`,nr);p(`kanonis-help-panel`,ir);p(`kanonis-tour`,pr);p(`kanonis-coachmark`,tr);p(`kanonis-compare-view`,or);var N=l`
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
`;var dr=(()=>{class e extends d{constructor(){super(...arguments),this.count=0,this.selectedLabel=`selected`,this.clearLabel=`Clear selection`}static{this.styles=[c,N,l`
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
    </section>`}}return WI([r({type:Number})],e.prototype,`count`,void 0),WI([r()],e.prototype,`selectedLabel`,void 0),WI([r()],e.prototype,`clearLabel`,void 0),e})();var cr=(()=>{class e extends d{constructor(){super(...arguments),this.columns=[],this.label=`Columns`}static{this.styles=[c,N,l`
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
    `]}toggle(t,a){this.columns=this.columns.map(s=>s.key===t?$(P$1({},s),{visible:a}):s),this.emit(`kanonis-columns-change`,this.columns)}render(){return n`<section class="surface" aria-label=${this.label}>
      ${this.columns.map(t=>n`<label><input type="checkbox" .checked=${t.visible!==!1} @change=${a=>this.toggle(t.key,a.target.checked)} />${t.label}</label>`)}
    </section>`}}return WI([r({attribute:!1})],e.prototype,`columns`,void 0),WI([r()],e.prototype,`label`,void 0),e})();var mr=(()=>{class e extends d{constructor(){super(...arguments),this.label=``,this.value=``,this.placeholder=`Choose an option`,this.options=[],this.disabled=!1,this.open=!1,this.activeIndex=-1}static{this.styles=[c,le,l`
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
    `]}filtered(){let t=this.value.trim().toLocaleLowerCase();return this.options.filter(a=>!t||a.label.toLocaleLowerCase().includes(t))}inputChanged(t){this.value=t.target.value,this.open=!0,this.activeIndex=this.filtered().length?0:-1,this.emit(`kanonis-combobox-input`,{value:this.value})}keydown(t){let a=this.filtered();if(t.key===`Escape`){this.open=!1;return}if(t.key===`ArrowDown`||t.key===`ArrowUp`){if(t.preventDefault(),!a.length)return;let s=t.key===`ArrowDown`?1:-1;this.activeIndex=(this.activeIndex+s+a.length)%a.length;return}if(t.key===`Enter`&&this.open&&this.activeIndex>=0){t.preventDefault();let s=a[this.activeIndex];s&&this.choose(s)}}choose(t){t.disabled||(this.value=t.label,this.open=!1,this.emit(`kanonis-change`,{value:t.value}))}render(){let t=this.filtered();return n`<label class="field"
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
      />${this.open?n`<div role="listbox">${t.length?t.map((a,s)=>n`<div id=${`combo-option-${s}`} role="option" aria-selected=${a.label===this.value} ?data-active=${s===this.activeIndex} @mousedown=${h=>h.preventDefault()} @click=${()=>this.choose(a)}>${a.label}</div>`):n`<span class="muted">No matches</span>`}</div>`:m}</label
    >`}}return WI([r()],e.prototype,`label`,void 0),WI([r()],e.prototype,`value`,void 0),WI([r()],e.prototype,`placeholder`,void 0),WI([r({attribute:!1})],e.prototype,`options`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`disabled`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`open`,void 0),WI([K()],e.prototype,`activeIndex`,void 0),e})();var je=class extends Pe{};var hr=(()=>{class e extends d{constructor(){super(...arguments),this.fields=[],this.rules=[],this.operators=[`contains`,`equals`,`starts with`,`is empty`],this.addLabel=`Add filter`,this.clearLabel=`Clear filters`}static{this.styles=[c,le,N]}emitChange(){this.emit(`kanonis-filter-change`,this.rules)}updateRule(t,a){this.rules=this.rules.map((s,h)=>h===t?P$1(P$1({},s),a):s),this.emitChange()}add(){let t=this.fields[0]?.key??``;this.rules=[...this.rules,{field:t,operator:this.operators[0]??`contains`,value:``}],this.emitChange()}removeRule(t){this.rules=this.rules.filter((a,s)=>s!==t),this.emitChange()}clear(){this.rules=[],this.emitChange()}render(){return n`<section class="surface" aria-label="Filters">
      <div class="rules">
        ${this.rules.length?this.rules.map((t,a)=>n`<div class="rule">
                    <select
                      aria-label="Filter field"
                      .value=${t.field}
                      @change=${s=>this.updateRule(a,{field:s.target.value})}
                    >
                      ${this.fields.map(s=>n`<option value=${s.key}>${s.label}</option>`)}
                    </select>
                    <select
                      aria-label="Filter operator"
                      .value=${t.operator}
                      @change=${s=>this.updateRule(a,{operator:s.target.value})}
                    >
                      ${this.operators.map(s=>n`<option value=${s}>${s}</option>`)}
                    </select>
                    <input
                      aria-label="Filter value"
                      .value=${t.value}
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
    </section>`}}return WI([r({attribute:!1})],e.prototype,`fields`,void 0),WI([r({attribute:!1})],e.prototype,`rules`,void 0),WI([r({attribute:!1})],e.prototype,`operators`,void 0),WI([r()],e.prototype,`addLabel`,void 0),WI([r()],e.prototype,`clearLabel`,void 0),e})();var ur=(()=>{class e extends d{constructor(){super(...arguments),this.views=[],this.current=``,this.saveLabel=`Save view`,this.deleteLabel=`Delete view`}static{this.styles=[c,N,l`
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
    `]}select(t){this.current=t.target.value,this.emit(`kanonis-view-change`,{id:this.current})}render(){return n`<section class="surface" aria-label="Saved views">
      <select .value=${this.current} @change=${this.select}>
        <option value="">Choose a view</option>
        ${this.views.map(t=>n`<option value=${t.id}>${t.label}</option>`)}
      </select>
      <button type="button" @click=${()=>this.emit(`kanonis-view-save`,void 0)}>
        ${this.saveLabel}
      </button>
      ${this.current?n`<button type="button" @click=${()=>this.emit(`kanonis-view-delete`,{id:this.current})}>${this.deleteLabel}</button>`:m}
    </section>`}}return WI([r({attribute:!1})],e.prototype,`views`,void 0),WI([r()],e.prototype,`current`,void 0),WI([r()],e.prototype,`saveLabel`,void 0),WI([r()],e.prototype,`deleteLabel`,void 0),e})();var fr=(()=>{class e extends d{constructor(){super(...arguments),this.errors=[],this.heading=`Please correct these errors`}static{this.styles=[c,l`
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
            ${this.errors.map(t=>n`<li><a href=${`#${t.id}`}>${t.message}</a></li>`)}
          </ul>
        </section>`:m}}return WI([r({attribute:!1})],e.prototype,`errors`,void 0),WI([r()],e.prototype,`heading`,void 0),e})();var vr=(()=>{class e extends d{constructor(){super(...arguments),this.query=``,this.placeholder=`Search records`,this.label=`View toolbar`}static{this.styles=[c,N,l`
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
    `]}updateQuery(t){this.query=t.target.value,this.emit(`kanonis-query-change`,{query:this.query})}render(){return n`<section class="surface" aria-label=${this.label}>
      <label class="query"
        ><span class="kanonis-visually-hidden">${this.placeholder}</span
        ><input
          type="search"
          .value=${this.query}
          placeholder=${this.placeholder}
          @input=${this.updateQuery}
      /></label>
      <div class="actions"><slot></slot><slot name="actions"></slot></div>
    </section>`}}return WI([r()],e.prototype,`query`,void 0),WI([r()],e.prototype,`placeholder`,void 0),WI([r()],e.prototype,`label`,void 0),e})();p(`kanonis-data-grid`,je);p(`kanonis-filter-builder`,hr);p(`kanonis-view-toolbar`,vr);p(`kanonis-column-manager`,cr);p(`kanonis-bulk-actions`,dr);p(`kanonis-saved-view`,ur);p(`kanonis-combobox`,mr);p(`kanonis-validation-summary`,fr);var gr=(()=>{class e extends d{constructor(){super(...arguments),this.tone=`info`,this.heading=``,this.dismissible=!1}static{this.styles=[c,l`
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
    </div>`}}return WI([r({reflect:!0})],e.prototype,`tone`,void 0),WI([r()],e.prototype,`heading`,void 0),WI([r({type:Boolean})],e.prototype,`dismissible`,void 0),e})();var br=(()=>{class e extends d{constructor(){super(...arguments),this.heading=`Nothing here yet`,this.description=``}static{this.styles=[c,M,l`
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
    </div>`}}return WI([r()],e.prototype,`heading`,void 0),WI([r()],e.prototype,`description`,void 0),e})();var kr=(()=>{class e extends d{constructor(){super(...arguments),this.label=`Loading`}static{this.styles=[c,M,G,l`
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
    </div>`}}return WI([r()],e.prototype,`label`,void 0),e})();var yr=(()=>{class e extends d{constructor(){super(...arguments),this.shape=`text`,this.width=`100%`,this.height=`1rem`}static{this.styles=[c,l`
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
    `]}updated(){this.style.setProperty(`--skeleton-width`,this.width),this.style.setProperty(`--skeleton-height`,this.height)}render(){return n`<span class="skeleton" part="skeleton" aria-hidden="true"></span>`}}return WI([r({reflect:!0})],e.prototype,`shape`,void 0),WI([r()],e.prototype,`width`,void 0),WI([r()],e.prototype,`height`,void 0),e})();var xr=(()=>{class e extends d{constructor(){super(...arguments),this.position=`top-end`,this.label=`Notifications`}static{this.styles=[c,l`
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
    `]}render(){return n`<section part="region" aria-label=${this.label}><slot></slot></section>`}}return WI([r({reflect:!0})],e.prototype,`position`,void 0),WI([r()],e.prototype,`label`,void 0),e})();var wr=(()=>{class e extends d{constructor(){super(...arguments),this.open=!0,this.tone=`info`,this.heading=``,this.duration=5e3,this.dismissible=!0,this.closeLabel=`Dismiss notification`}static{this.styles=[c,l`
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
    `]}disconnectedCallback(){this.clearTimer(),super.disconnectedCallback()}close(t=`programmatic`){this.open&&(this.open=!1,this.clearTimer(),this.emit(`kanonis-toast-close`,{reason:t}))}clearTimer(){this.timer&&clearTimeout(this.timer),this.timer=void 0}schedule(){this.clearTimer(),this.open&&this.duration>0&&(this.timer=setTimeout(()=>this.close(`timeout`),this.duration))}updated(){this.schedule()}render(){let t=this.tone===`danger`||this.tone===`warning`;return n`<div
      class="toast"
      part="toast"
      role=${t?`alert`:`status`}
      aria-live=${t?`assertive`:`polite`}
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
    </div>`}}return WI([r({type:Boolean,reflect:!0})],e.prototype,`open`,void 0),WI([r({reflect:!0})],e.prototype,`tone`,void 0),WI([r()],e.prototype,`heading`,void 0),WI([r({type:Number})],e.prototype,`duration`,void 0),WI([r({type:Boolean})],e.prototype,`dismissible`,void 0),WI([r({attribute:`close-label`})],e.prototype,`closeLabel`,void 0),e})();p(`kanonis-alert`,gr);p(`kanonis-empty-state`,br);p(`kanonis-loading-state`,kr);p(`kanonis-progress`,Ne);p(`kanonis-skeleton`,yr);p(`kanonis-toast`,wr);p(`kanonis-toast-region`,xr);var Ve=l`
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
`;var $r=(()=>{class e extends d{static{this.formAssociated=!0}static{this.styles=[P,l`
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
    `]}constructor(){super(),this.name=``,this.value=`on`,this.checked=!1,this.indeterminate=!1,this.disabled=!1,this.required=!1,this.helpText=``,this.internals=this.attachInternals()}formDisabledCallback(t){this.disabled=t}formResetCallback(){this.checked=this.hasAttribute(`checked`),this.syncForm()}syncForm(){this.internals.setFormValue(this.checked&&!this.disabled?this.value:null),this.internals.setValidity(this.required&&!this.checked?{valueMissing:!0}:{},this.required&&!this.checked?`Select this option`:``)}toggle(){this.checked=!this.checked,this.indeterminate=!1,this.syncForm(),this.emit(`kanonis-change`,{checked:this.checked,value:this.value})}keydown(t){t.key===` `&&(t.preventDefault(),this.toggle())}updated(){this.syncForm()}render(){return n`<label
      class="wrap ${this.disabled?`disabled`:``}"
      @click=${t=>{t.preventDefault(),this.disabled||this.toggle()}}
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
    >`}}return WI([r()],e.prototype,`name`,void 0),WI([r()],e.prototype,`value`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`checked`,void 0),WI([r({type:Boolean})],e.prototype,`indeterminate`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`disabled`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`required`,void 0),WI([r()],e.prototype,`helpText`,void 0),e})();var Kr=(()=>{class e extends d{constructor(){super(...arguments),this.label=``,this.helpText=``,this.error=``,this.required=!1}static{this.styles=[c,l`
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
      >${this.error?n`<span class="error" part="error">${this.error}</span>`:this.helpText?n`<span class="help" part="help">${this.helpText}</span>`:m}`}}return WI([r()],e.prototype,`label`,void 0),WI([r()],e.prototype,`helpText`,void 0),WI([r()],e.prototype,`error`,void 0),WI([r({type:Boolean})],e.prototype,`required`,void 0),e})();var ye=(()=>{class e extends d{static{this.formAssociated=!0}static{this.styles=[P,Ve]}constructor(){super(),this.label=``,this.name=``,this.value=``,this.type=`text`,this.placeholder=``,this.autocomplete=``,this.disabled=!1,this.required=!1,this.readonly=!1,this.helpText=``,this.error=``,this.size=`medium`,this.internals=this.attachInternals()}focus(t){this.control?.focus(t)}formDisabledCallback(t){this.disabled=t}formResetCallback(){this.value=this.getAttribute(`value`)??``,this.syncForm()}checkValidity(){return this.control?.checkValidity()??!0}reportValidity(){return this.control?.reportValidity()??!0}syncForm(){if(this.internals.setFormValue(this.disabled?null:this.value),this.control){let t=this.control.validity;this.internals.setValidity(t,t.valid?``:this.control.validationMessage,this.control)}}onInput(t){this.value=t.target.value,this.syncForm(),this.emit(`kanonis-input`,{value:this.value})}onChange(){this.syncForm(),this.emit(`kanonis-change`,{value:this.value})}updated(){this.syncForm()}render(){let t=`help`,a=`error`,s=this.error?a:this.helpText?t:m;return n`<label class="field"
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
      >${this.error?n`<p id=${a} class="error" part="error">${this.error}</p>`:this.helpText?n`<p id=${t} class="help" part="help">${this.helpText}</p>`:m}</label
    >`}}return WI([z(`input`)],e.prototype,`control`,void 0),WI([r()],e.prototype,`label`,void 0),WI([r()],e.prototype,`name`,void 0),WI([r()],e.prototype,`value`,void 0),WI([r()],e.prototype,`type`,void 0),WI([r()],e.prototype,`placeholder`,void 0),WI([r()],e.prototype,`autocomplete`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`disabled`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`required`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`readonly`,void 0),WI([r({type:Number})],e.prototype,`minlength`,void 0),WI([r({type:Number})],e.prototype,`maxlength`,void 0),WI([r()],e.prototype,`helpText`,void 0),WI([r()],e.prototype,`error`,void 0),WI([r({reflect:!0})],e.prototype,`size`,void 0),e})();var Sr=(()=>{class e extends ye{constructor(){super(...arguments),this.type=`search`,this.clearLabel=`Clear search`}clear(){this.value=``,this.syncForm(),this.emit(`kanonis-input`,{value:``}),this.emit(`kanonis-change`,{value:``}),this.focus()}render(){return n`<label class="field"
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
          @input=${t=>this.onSearchInput(t)}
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
    >`}onSearchInput(t){this.value=t.target.value,this.syncForm(),this.emit(`kanonis-input`,{value:this.value})}onSearchChange(){this.syncForm(),this.emit(`kanonis-change`,{value:this.value})}static{this.styles=[ye.styles,l`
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
    `]}}return WI([r({attribute:`clear-label`})],e.prototype,`clearLabel`,void 0),e})();var Cr=(()=>{class e extends d{static{this.formAssociated=!0}static{this.styles=[P,Ve,l`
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
    `]}constructor(){super(),this.label=``,this.name=``,this.value=``,this.placeholder=``,this.options=[],this.disabled=!1,this.required=!1,this.helpText=``,this.error=``,this.size=`medium`,this.internals=this.attachInternals()}focus(t){this.control?.focus(t)}formDisabledCallback(t){this.disabled=t}formResetCallback(){this.value=this.getAttribute(`value`)??``,this.syncForm()}updated(){this.syncForm()}syncForm(){this.internals.setFormValue(this.disabled?null:this.value),this.control&&this.internals.setValidity(this.control.validity,this.control.validationMessage,this.control)}changed(t){this.value=t.target.value,this.syncForm(),this.emit(`kanonis-change`,{value:this.value})}render(){return n`<label class="field"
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
          ${this.placeholder?n`<option value="" disabled>${this.placeholder}</option>`:m}${this.options.map(t=>n`<option value=${t.value} ?disabled=${t.disabled} ?selected=${t.value===this.value}>${t.label}</option>`)}</select
        ><span class="chevron" aria-hidden="true">⌄</span></span
      >${this.error?n`<p class="error" part="error">${this.error}</p>`:this.helpText?n`<p class="help" part="help">${this.helpText}</p>`:m}</label
    >`}}return WI([z(`select`)],e.prototype,`control`,void 0),WI([r()],e.prototype,`label`,void 0),WI([r()],e.prototype,`name`,void 0),WI([r()],e.prototype,`value`,void 0),WI([r()],e.prototype,`placeholder`,void 0),WI([r({attribute:!1})],e.prototype,`options`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`disabled`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`required`,void 0),WI([r()],e.prototype,`helpText`,void 0),WI([r()],e.prototype,`error`,void 0),WI([r({reflect:!0})],e.prototype,`size`,void 0),e})();var Ue=(e,i)=>e?n`<p id="error" class="error" part="error">${e}</p>`:i?n`<p id="help" class="help" part="help">${i}</p>`:m;var _r=(()=>{class e extends d{constructor(){super(...arguments),this.value=``,this.checked=!1,this.disabled=!1,this.activate=()=>{this.disabled||this.emit(`kanonis-radio-activate`,{value:this.value})},this.keydown=t=>{t.key!==` `&&t.key!==`Enter`||(t.preventDefault(),this.activate())}}static{this.styles=[c,l`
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
      ><span part="label"><slot></slot></span>`}}return WI([r()],e.prototype,`value`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`checked`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`disabled`,void 0),e})();var zr=(()=>{class e extends d{static{this.formAssociated=!0}static{this.styles=[P,l`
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
    `]}constructor(){super(),this.radios=[],this.label=``,this.name=``,this.value=``,this.required=!1,this.disabled=!1,this.helpText=``,this.error=``,this.internals=this.attachInternals()}formDisabledCallback(t){this.disabled=t}formResetCallback(){this.value=this.getAttribute(`value`)??``,this.sync()}syncRadios(){this.radios=[...this.assignedRadios],this.value||(this.value=this.radios.find(t=>t.checked)?.value??``),this.sync()}sync(){let t=this.radios.filter(s=>!s.disabled&&!this.disabled);this.radios.forEach(s=>{s.checked=s.value===this.value,s.tabIndex=!this.disabled&&!s.disabled&&(s.checked||!this.value&&s===t[0])?0:-1}),this.internals.setFormValue(this.disabled||!this.value?null:this.value);let a=this.required&&!this.value;this.internals.setValidity(a?{valueMissing:!0}:{},a?`Choose an option`:``)}select(t,a=!1){let s=this.radios.find(h=>h.value===t);!s||s.disabled||this.disabled||t===this.value||(this.value=t,this.sync(),this.emit(`kanonis-change`,{value:t}),a&&s.focus())}activated(t){this.select(t.detail.value)}keydown(t){if(![`ArrowDown`,`ArrowRight`,`ArrowUp`,`ArrowLeft`].includes(t.key))return;let a=this.radios.filter(u=>!u.disabled);if(!a.length)return;t.preventDefault();let s=Math.max(0,a.findIndex(u=>u.value===this.value)),h=t.key===`ArrowDown`||t.key===`ArrowRight`?1:-1;this.select(a[(s+h+a.length)%a.length].value,!0)}updated(){this.sync()}render(){return n`<div class="field">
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
      ${Ue(this.error,this.helpText)}
    </div>`}}return WI([q({selector:`kanonis-radio`})],e.prototype,`assignedRadios`,void 0),WI([K()],e.prototype,`radios`,void 0),WI([r()],e.prototype,`label`,void 0),WI([r()],e.prototype,`name`,void 0),WI([r()],e.prototype,`value`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`required`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`disabled`,void 0),WI([r()],e.prototype,`helpText`,void 0),WI([r()],e.prototype,`error`,void 0),e})();var Er=(()=>{class e extends d{static{this.formAssociated=!0}static{this.styles=[P,l`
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
    `]}constructor(){super(),this.label=``,this.name=``,this.value=`0`,this.min=0,this.max=100,this.step=1,this.disabled=!1,this.showValue=!1,this.helpText=``,this.internals=this.attachInternals()}focus(t){this.control?.focus(t)}formDisabledCallback(t){this.disabled=t}formResetCallback(){this.value=this.getAttribute(`value`)??String(this.min),this.syncForm()}syncForm(){this.internals.setFormValue(this.disabled?null:this.value)}input(t){this.value=t.target.value,this.syncForm(),this.emit(`kanonis-input`,{value:this.value})}change(){this.emit(`kanonis-change`,{value:this.value})}updated(){this.syncForm()}render(){return n`<label class="field">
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
    </label>`}}return WI([z(`input`)],e.prototype,`control`,void 0),WI([r()],e.prototype,`label`,void 0),WI([r()],e.prototype,`name`,void 0),WI([r()],e.prototype,`value`,void 0),WI([r({type:Number})],e.prototype,`min`,void 0),WI([r({type:Number})],e.prototype,`max`,void 0),WI([r({type:Number})],e.prototype,`step`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`disabled`,void 0),WI([r({type:Boolean,attribute:`show-value`})],e.prototype,`showValue`,void 0),WI([r()],e.prototype,`helpText`,void 0),e})();var Ar=(()=>{class e extends d{static{this.formAssociated=!0}static{this.styles=[P,l`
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
    `]}constructor(){super(),this.name=``,this.value=`on`,this.checked=!1,this.disabled=!1,this.required=!1,this.helpText=``,this.internals=this.attachInternals()}focus(t){this.control?.focus(t)}formDisabledCallback(t){this.disabled=t}formResetCallback(){this.checked=this.hasAttribute(`checked`),this.syncForm()}syncForm(){this.internals.setFormValue(this.checked&&!this.disabled?this.value:null);let t=this.required&&!this.checked;this.internals.setValidity(t?{valueMissing:!0}:{},t?`Enable this option`:``)}changed(t){this.checked=t.target.checked,this.syncForm(),this.emit(`kanonis-change`,{checked:this.checked,value:this.value})}updated(){this.syncForm()}render(){return n`<label>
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
    </label>`}}return WI([z(`input`)],e.prototype,`control`,void 0),WI([r()],e.prototype,`name`,void 0),WI([r()],e.prototype,`value`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`checked`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`disabled`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`required`,void 0),WI([r()],e.prototype,`helpText`,void 0),e})();var Tr=(()=>{class e extends d{static{this.formAssociated=!0}static{this.styles=[P,l`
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
    `]}constructor(){super(),this.label=``,this.name=``,this.value=``,this.placeholder=``,this.rows=4,this.disabled=!1,this.required=!1,this.readonly=!1,this.helpText=``,this.error=``,this.internals=this.attachInternals()}focus(t){this.control?.focus(t)}formDisabledCallback(t){this.disabled=t}formResetCallback(){this.value=this.getAttribute(`value`)??``,this.syncForm()}checkValidity(){return this.control?.checkValidity()??!0}reportValidity(){return this.control?.reportValidity()??!0}syncForm(){this.internals.setFormValue(this.disabled?null:this.value),this.control&&this.internals.setValidity(this.control.validity,this.control.validity.valid?``:this.control.validationMessage,this.control)}input(t){this.value=t.target.value,this.syncForm(),this.emit(`kanonis-input`,{value:this.value})}change(){this.syncForm(),this.emit(`kanonis-change`,{value:this.value})}updated(){this.syncForm()}render(){let t=this.error?`error`:this.helpText?`help`:m;return n`<label class="field">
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
        aria-describedby=${t}
        @input=${this.input}
        @change=${this.change}
      ></textarea>
      ${Ue(this.error,this.helpText)}
    </label>`}}return WI([z(`textarea`)],e.prototype,`control`,void 0),WI([r()],e.prototype,`label`,void 0),WI([r()],e.prototype,`name`,void 0),WI([r()],e.prototype,`value`,void 0),WI([r()],e.prototype,`placeholder`,void 0),WI([r({type:Number})],e.prototype,`rows`,void 0),WI([r({type:Number})],e.prototype,`minlength`,void 0),WI([r({type:Number})],e.prototype,`maxlength`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`disabled`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`required`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`readonly`,void 0),WI([r()],e.prototype,`helpText`,void 0),WI([r()],e.prototype,`error`,void 0),e})();p(`kanonis-input`,ye);p(`kanonis-search-input`,Sr);p(`kanonis-select`,Cr);p(`kanonis-checkbox`,$r);p(`kanonis-form-field`,Kr);p(`kanonis-textarea`,Tr);p(`kanonis-switch`,Ar);p(`kanonis-range`,Er);p(`kanonis-radio-group`,zr);p(`kanonis-radio`,_r);var Mr=(()=>{class e extends d{constructor(){super(...arguments),this.summary=``,this.open=!1,this.disabled=!1}static{this.styles=[c,M,l`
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
    `]}beforeToggle(t){this.disabled&&t.preventDefault()}toggled(t){if(this.disabled)return;let a=t.currentTarget.open;a!==this.open&&(this.open=a,this.emit(`kanonis-disclosure-change`,{open:this.open}))}render(){return n`<details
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
    </details>`}}return WI([r()],e.prototype,`summary`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`open`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`disabled`,void 0),e})();var Br=(()=>{class e extends d{constructor(){super(...arguments),this.value=``,this.label=``,this.disabled=!1,this.active=!1}static{this.styles=[c,l`
      :host {
        display: block;
      }
    `]}updated(){this.setAttribute(`role`,`tabpanel`),this.setAttribute(`aria-label`,this.label),this.tabIndex=0,this.toggleAttribute(`hidden`,!this.active)}render(){return n`<div part="panel"><slot></slot></div>`}}return WI([r()],e.prototype,`value`,void 0),WI([r()],e.prototype,`label`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`disabled`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`active`,void 0),e})();var Di=0;var Lr=(()=>{class e extends d{constructor(){super(...arguments),this.value=``,this.label=`Sections`,this.tabs=[],this.instanceId=`kanonis-tabs-${++Di}`}static{this.styles=[c,l`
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
    `]}syncTabs(){this.tabs=[...this.assignedTabs];let t=this.tabs.filter(a=>!a.disabled);t.some(a=>a.value===this.value)||(this.value=t[0]?.value??``),this.syncTabState()}syncTabState(){this.tabs.forEach(t=>{t.active=t.value===this.value})}updated(t){t.has(`value`)&&this.syncTabState()}select(t,a=!1){t.disabled||t.value===this.value||(this.value=t.value,this.emit(`kanonis-tab-change`,{value:t.value}),a&&this.updateComplete.then(()=>this.shadowRoot?.querySelector(`button[data-value="${CSS.escape(t.value)}"]`)?.focus()))}keydown(t){let a=this.tabs.filter(u=>!u.disabled);if(!a.length)return;let s=Math.max(0,a.findIndex(u=>u.value===this.value)),h;(t.key===`ArrowRight`||t.key===`ArrowDown`)&&(h=(s+1)%a.length),(t.key===`ArrowLeft`||t.key===`ArrowUp`)&&(h=(s-1+a.length)%a.length),t.key===`Home`&&(h=0),t.key===`End`&&(h=a.length-1),h!==void 0&&(t.preventDefault(),this.select(a[h],!0))}render(){return n`<div
        class="tablist"
        part="tablist"
        role="tablist"
        aria-label=${this.label}
        @keydown=${this.keydown}
      >
        ${this.tabs.map((t,a)=>n`<button
              id=${`${this.instanceId}-tab-${a}`}
              part="tab"
              type="button"
              role="tab"
              data-value=${t.value}
              aria-selected=${String(t.value===this.value)}
              tabindex=${t.value===this.value?0:-1}
              ?disabled=${t.disabled}
              @click=${()=>this.select(t)}
            >
              ${t.label}
            </button>`)}
      </div>
      <div class="panels" part="panels"><slot @slotchange=${this.syncTabs}></slot></div>`}}return WI([r({reflect:!0})],e.prototype,`value`,void 0),WI([r()],e.prototype,`label`,void 0),WI([q({selector:`kanonis-tab`})],e.prototype,`assignedTabs`,void 0),WI([K()],e.prototype,`tabs`,void 0),e})();p(`kanonis-theme-toggle`,(()=>{class e extends d{constructor(){super(...arguments),this.theme=`dark`,this.lightLabel=`Switch to light theme`,this.darkLabel=`Switch to dark theme`,this.storageKey=``}static{this.styles=[c,l`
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
    `]}connectedCallback(){if(super.connectedCallback(),!!this.storageKey)try{let t=localStorage.getItem(this.storageKey);(t===`light`||t===`dark`)&&(this.theme=t)}catch{}}updated(t){if(!(!t.has(`theme`)&&!t.has(`storageKey`))&&(this.ownerDocument.documentElement.dataset.kanonisTheme=this.theme,!!this.storageKey))try{localStorage.setItem(this.storageKey,this.theme)}catch{}}toggle(){this.theme=this.theme===`dark`?`light`:`dark`,this.emit(`kanonis-theme-change`,{theme:this.theme})}render(){let t=this.theme===`dark`?this.lightLabel:this.darkLabel;return n`<button
      part="button"
      type="button"
      aria-label=${t}
      title=${t}
      @click=${this.toggle}
    >
      <span class="glyph" aria-hidden="true">${this.theme===`dark`?`☀`:`☾`}</span>
    </button>`}}return WI([r({reflect:!0})],e.prototype,`theme`,void 0),WI([r({attribute:`light-label`})],e.prototype,`lightLabel`,void 0),WI([r({attribute:`dark-label`})],e.prototype,`darkLabel`,void 0),WI([r({attribute:`storage-key`})],e.prototype,`storageKey`,void 0),e})());p(`kanonis-tabs`,Lr);p(`kanonis-tab`,Br);p(`kanonis-disclosure`,Mr);var Pr=(()=>{class e extends d{constructor(){super(...arguments),this.size=`normal`,this.flush=!1}static{this.styles=[c,l`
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
    `]}render(){return n`<slot></slot>`}}return WI([r({reflect:!0})],e.prototype,`size`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`flush`,void 0),e})();var Ir=(()=>{class e extends d{constructor(){super(...arguments),this.open=!1,this.modal=!1,this.heading=`Details`,this.closeLabel=`Close details`,this.returnFocus=null}static{this.styles=[c,l`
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
    `]}updated(t){t.has(`open`)&&(this.open?(this.returnFocus=this.ownerDocument.activeElement instanceof HTMLElement?this.ownerDocument.activeElement:null,this.panel.focus({preventScroll:!0})):(this.returnFocus?.focus({preventScroll:!0}),this.returnFocus=null))}close(){this.emit(`kanonis-close`,void 0)}handleKeydown(t){if(t.key===`Escape`){t.preventDefault(),this.close();return}if(t.key!==`Tab`||!this.modal)return;let s=[...this.shadowRoot.querySelectorAll(`.close`),...this.querySelectorAll(`button:not(:disabled),a[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex="-1"]),kanonis-button:not([disabled]),kanonis-icon-button:not([disabled]),kanonis-input:not([disabled]),kanonis-select:not([disabled]),kanonis-checkbox:not([disabled])`)].filter(v=>!v.hidden&&v.getAttribute(`aria-hidden`)!==`true`);if(!s.length){t.preventDefault(),this.panel.focus();return}let h=this.shadowRoot?.activeElement instanceof HTMLElement?this.shadowRoot.activeElement:this.ownerDocument.activeElement,u=s.indexOf(h);(u<0||t.shiftKey&&u===0||!t.shiftKey&&u===s.length-1)&&(t.preventDefault(),(t.shiftKey?s.at(-1):s[0])?.focus())}render(){return n`<div aria-hidden=${this.open?`false`:`true`} @keydown=${this.handleKeydown}>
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
    </div>`}}return WI([r({type:Boolean,reflect:!0})],e.prototype,`open`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`modal`,void 0),WI([r()],e.prototype,`heading`,void 0),WI([r({attribute:`close-label`})],e.prototype,`closeLabel`,void 0),WI([z(`aside`)],e.prototype,`panel`,void 0),e})();var de=l`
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
`;var Rr=(()=>{class e extends d{constructor(){super(...arguments),this.columns=`3`,this.mediumColumns=`2`,this.compactColumns=`1`,this.gap=`4`,this.responsive=!0}static{this.styles=[c,de,l`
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
      @media ${se} {
        :host([responsive]) {
          grid-template-columns: repeat(var(--medium-columns, 2), minmax(0, 1fr));
        }
      }
      @media ${g} {
        :host([responsive]) {
          grid-template-columns: repeat(var(--compact-columns, 1), minmax(0, 1fr));
        }
      }
    `]}updated(t){t.has(`mediumColumns`)&&this.style.setProperty(`--medium-columns`,this.mediumColumns),t.has(`compactColumns`)&&this.style.setProperty(`--compact-columns`,this.compactColumns)}render(){return n`<slot></slot>`}}return WI([r({reflect:!0})],e.prototype,`columns`,void 0),WI([r({reflect:!0,attribute:`medium-columns`})],e.prototype,`mediumColumns`,void 0),WI([r({reflect:!0,attribute:`compact-columns`})],e.prototype,`compactColumns`,void 0),WI([r({reflect:!0})],e.prototype,`gap`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`responsive`,void 0),e})();var Fr=(()=>{class e extends d{constructor(){super(...arguments),this.gap=`3`,this.align=`center`,this.justify=`start`,this.wrap=!0,this.collapseAtCompact=!1}static{this.styles=[c,de,l`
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
    `]}render(){return n`<slot></slot>`}}return WI([r({reflect:!0})],e.prototype,`gap`,void 0),WI([r({reflect:!0})],e.prototype,`align`,void 0),WI([r({reflect:!0})],e.prototype,`justify`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`wrap`,void 0),WI([r({type:Boolean,reflect:!0,attribute:`collapse-at-compact`})],e.prototype,`collapseAtCompact`,void 0),e})();var qr=(()=>{class e extends d{constructor(){super(...arguments),this.collapsed=!1}static{this.styles=[c,B,l`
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
      @media ${se} {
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
    `]}render(){return n`<slot></slot>`}}return WI([r({type:Boolean,reflect:!0})],e.prototype,`collapsed`,void 0),e})();var Nr=(()=>{class e extends d{constructor(){super(...arguments),this.eyebrow=``,this.heading=``,this.description=``}static{this.styles=[c,l`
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
    </header>`}}return WI([r()],e.prototype,`eyebrow`,void 0),WI([r()],e.prototype,`heading`,void 0),WI([r()],e.prototype,`description`,void 0),e})();var Or=(()=>{class e extends d{constructor(){super(...arguments),this.scrollable=!1}static{this.styles=[c,B,l`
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
    `]}render(){return n`<slot></slot>`}}return WI([r({type:Boolean,reflect:!0})],e.prototype,`scrollable`,void 0),e})();var Hr=(()=>{class e extends d{constructor(){super(...arguments),this.orientation=`horizontal`}static{this.styles=[c,B,l`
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
    `]}render(){return n`<slot></slot>`}}return WI([r({reflect:!0})],e.prototype,`orientation`,void 0),e})();var jr=(()=>{class e extends d{constructor(){super(...arguments),this.sticky=!1}static{this.styles=[c,B,l`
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
    `]}render(){return n`<slot></slot>`}}return WI([r({type:Boolean,reflect:!0})],e.prototype,`sticky`,void 0),e})();var Vr=(()=>{class e extends d{constructor(){super(...arguments),this.split=`50/50`}static{this.styles=[c,B,l`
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
    `]}render(){return n`<slot></slot>`}}return WI([r({reflect:!0})],e.prototype,`split`,void 0),e})();var Ur=(()=>{class e extends d{constructor(){super(...arguments),this.focusableOverflow=!0,this.changing=!1}static{this.styles=[c,B,l`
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
    </div>`}}return WI([r({type:Boolean,attribute:`focusable-overflow`})],e.prototype,`focusableOverflow`,void 0),WI([K()],e.prototype,`changing`,void 0),e})();var Gr=(()=>{class e extends d{constructor(){super(...arguments),this.position=`center`,this.collapsed=!1}static{this.styles=[c,B,l`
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
    `]}render(){return n`<slot></slot>`}}return WI([r({reflect:!0})],e.prototype,`position`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`collapsed`,void 0),e})();var Pi=l`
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
`;var Ge=class extends d{static{this.styles=[c,B,Pi,l`
      :host {
        display: block;
        flex: 1 1 auto;
      }
    `]}render(){return n`<slot></slot>`}};var Wr=(()=>{class e extends d{constructor(){super(...arguments),this.gap=`4`,this.align=`stretch`}static{this.styles=[c,de,l`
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
    `]}render(){return n`<slot></slot>`}}return WI([r({reflect:!0})],e.prototype,`gap`,void 0),WI([r({reflect:!0})],e.prototype,`align`,void 0),e})();var Zr=(()=>{class e extends d{constructor(){super(...arguments),this.heading=``}static{this.styles=[c,l`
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
    </header>`}}return WI([r()],e.prototype,`heading`,void 0),e})();var We=class extends d{static{this.styles=[c,l`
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
      <div class="pane-area"><slot></slot></div>`}};p(`kanonis-workspace`,We);p(`kanonis-workspace-header`,Zr);p(`kanonis-pane-window`,Ur);p(`kanonis-pane-stack`,Vr);p(`kanonis-stack`,Wr);p(`kanonis-inline`,Fr);p(`kanonis-grid`,Rr);p(`kanonis-container`,Pr);p(`kanonis-page-header`,Nr);p(`kanonis-detail-sidebar`,Ir);p(`kanonis-pane-group`,Hr);p(`kanonis-pane`,Gr);p(`kanonis-scrollable-pane`,Ge);p(`kanonis-pane-header`,jr);p(`kanonis-pane-content`,Or);p(`kanonis-inspector-pane`,qr);var Jr=(()=>{class e extends d{constructor(){super(...arguments),this.href=``,this.current=!1,this.disabled=!1,this.separator=`/`}static{this.styles=[c,l`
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
          ></a>`:n`<span><slot></slot></span>`}${this.current?m:n`<span class="separator" aria-hidden="true">${this.separator}</span>`}`}}return WI([r()],e.prototype,`href`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`current`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`disabled`,void 0),WI([r()],e.prototype,`separator`,void 0),e})();var Xr=(()=>{class e extends d{constructor(){super(...arguments),this.label=`Breadcrumb`}static{this.styles=[c,l`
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
    </nav>`}}return WI([r()],e.prototype,`label`,void 0),e})();var Yr=(()=>{class e extends d{constructor(){super(...arguments),this.value=``,this.href=``,this.supportingText=``,this.selected=!1,this.disabled=!1}static{this.styles=[c,l`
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
    `]}updated(){this.setAttribute(`role`,`listitem`)}activate(t){if(this.disabled){t.preventDefault();return}this.emit(`kanonis-list-activate`,{value:this.value})}render(){let t=n`<span class="leading"><slot name="leading"></slot></span
      ><span class="content"
        ><span class="primary"><slot></slot></span>${this.supportingText?n`<span class="supporting">${this.supportingText}</span>`:m}</span
      ><span class="trailing"><slot name="trailing"></slot></span>`;return this.href?n`<a
        class="item"
        part="item"
        href=${this.href}
        aria-current=${this.selected?`page`:m}
        aria-disabled=${this.disabled?`true`:m}
        @click=${this.activate}
        >${t}</a
      >`:this.value?n`<button
        class="item"
        part="item"
        type="button"
        ?disabled=${this.disabled}
        aria-pressed=${String(this.selected)}
        @click=${this.activate}
      >
        ${t}
      </button>`:n`<div class="item" part="item">${t}</div>`}}return WI([r()],e.prototype,`value`,void 0),WI([r()],e.prototype,`href`,void 0),WI([r({attribute:`supporting-text`})],e.prototype,`supportingText`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`selected`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`disabled`,void 0),e})();var Qr=(()=>{class e extends d{constructor(){super(...arguments),this.label=`List`,this.divided=!1}static{this.styles=[c,l`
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
    `]}render(){return n`<div part="list" role="list" aria-label=${this.label}><slot></slot></div>`}}return WI([r()],e.prototype,`label`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`divided`,void 0),e})();var ei=(()=>{class e extends d{constructor(){super(...arguments),this.page=1,this.pages=1,this.siblingCount=1,this.label=`Pagination`,this.previousLabel=`Previous page`,this.nextLabel=`Next page`,this.pageLabel=`Page`,this.disabled=!1}static{this.styles=[c,l`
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
    `]}get tokens(){let t=Math.max(1,this.pages);if(t<=7+this.siblingCount*2)return Array.from({length:t},(h,u)=>u+1);let a=Math.max(2,this.page-this.siblingCount),s=Math.min(t-1,this.page+this.siblingCount);return[1,...a>2?[`ellipsis-start`]:[],...Array.from({length:s-a+1},(h,u)=>a+u),...s<t-1?[`ellipsis-end`]:[],t]}select(t){let a=Math.min(Math.max(1,t),Math.max(1,this.pages));this.disabled||a===this.page||(this.page=a,this.emit(`kanonis-page-change`,{page:a}))}render(){return n`<nav part="navigation" aria-label=${this.label}>
      <button
        type="button"
        part="previous"
        aria-label=${this.previousLabel}
        ?disabled=${this.disabled||this.page<=1}
        @click=${()=>this.select(this.page-1)}
      >
        ‹
      </button>
      ${this.tokens.map(t=>typeof t==`number`?n`<button
              type="button"
              part="page"
              aria-label=${`${this.pageLabel} ${t}`}
              aria-current=${t===this.page?`page`:m}
              ?disabled=${this.disabled}
              @click=${()=>this.select(t)}
            >
              ${t}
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
    </nav>`}}return WI([r({type:Number,reflect:!0})],e.prototype,`page`,void 0),WI([r({type:Number,reflect:!0})],e.prototype,`pages`,void 0),WI([r({type:Number,attribute:`sibling-count`})],e.prototype,`siblingCount`,void 0),WI([r()],e.prototype,`label`,void 0),WI([r({attribute:`previous-label`})],e.prototype,`previousLabel`,void 0),WI([r({attribute:`next-label`})],e.prototype,`nextLabel`,void 0),WI([r({attribute:`page-label`})],e.prototype,`pageLabel`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`disabled`,void 0),e})();var ti=(()=>{class e extends d{constructor(){super(...arguments),this.contentMode=`scroll`,this.sidebarCollapsed=!1,this.collapseSidebarLabel=`Collapse sidebar`,this.expandSidebarLabel=`Expand sidebar`,this.hasHeader=!1,this.hasSidebar=!1}static{this.styles=[c,l`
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
    `]}updated(t){t.has(`sidebarCollapsed`)&&this.sidebarCollapsed&&this.querySelector(`[slot="sidebar"]`)?.contains(this.ownerDocument.activeElement)&&this.shadowRoot?.querySelector(`.sidebar-toggle`)?.focus()}handleSidebarSlot(t){this.hasSidebar=t.currentTarget.assignedElements().length>0}toggleSidebar(){this.sidebarCollapsed=!this.sidebarCollapsed,this.emit(`kanonis-sidebar-toggle`,{collapsed:this.sidebarCollapsed})}handleHeaderSlot(t){this.hasHeader=t.currentTarget.assignedElements().length>0}render(){return n`<aside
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
      </section>`}}return WI([r({attribute:`content-mode`,reflect:!0})],e.prototype,`contentMode`,void 0),WI([r({attribute:`sidebar-collapsed`,type:Boolean,reflect:!0})],e.prototype,`sidebarCollapsed`,void 0),WI([r({attribute:`collapse-sidebar-label`})],e.prototype,`collapseSidebarLabel`,void 0),WI([r({attribute:`expand-sidebar-label`})],e.prototype,`expandSidebarLabel`,void 0),WI([K()],e.prototype,`hasHeader`,void 0),WI([K()],e.prototype,`hasSidebar`,void 0),e})();var oi=(()=>{class e extends d{constructor(){super(...arguments),this.value=``,this.href=``,this.active=!1,this.disabled=!1}static{this.styles=[c,l`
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
    `]}activate(t){if(this.disabled){t.preventDefault();return}this.emit(`kanonis-activate`,{value:this.value})}render(){let t=n`<span class="icon"><slot name="icon"></slot></span
      ><span class="label"><slot></slot></span>`;return this.href?n`<a
          class="item"
          part="item"
          href=${this.href}
          aria-current=${this.active?`page`:m}
          aria-disabled=${this.disabled?`true`:m}
          @click=${this.activate}
          >${t}</a
        >`:n`<button
          class="item"
          part="item"
          type="button"
          ?disabled=${this.disabled}
          aria-current=${this.active?`page`:m}
          @click=${this.activate}
        >
          ${t}
        </button>`}}return WI([r()],e.prototype,`value`,void 0),WI([r()],e.prototype,`href`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`active`,void 0),WI([r({type:Boolean})],e.prototype,`disabled`,void 0),e})();var ri=(()=>{class e extends d{constructor(){super(...arguments),this.label=`Primary navigation`,this.collapsed=!1}static{this.styles=[c,l`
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
      <div class="footer" part="footer"><slot name="footer"></slot></div>`}}return WI([r()],e.prototype,`label`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`collapsed`,void 0),e})();p(`kanonis-app-shell`,ti);p(`kanonis-sidebar`,ri);p(`kanonis-sidebar-item`,oi);p(`kanonis-breadcrumbs`,Xr);p(`kanonis-breadcrumb`,Jr);p(`kanonis-pagination`,ei);p(`kanonis-list`,Qr);p(`kanonis-list-item`,Yr);var xe=(()=>{class e extends d{constructor(){super(...arguments),this.open=!1,this.heading=``,this.description=``,this.dismissible=!0,this.closeLabel=`Close`,this.returnFocus=null}static{this.styles=[c,l`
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
    `]}show(){this.open=!0}close(t=`programmatic`){!this.open&&!this.dialog?.open||(this.open=!1,this.dialog?.open&&this.dialog.close(),this.emit(`kanonis-close`,{reason:t}),this.returnFocus?.focus(),this.returnFocus=null)}updated(t){!t.has(`open`)||!this.dialog||(this.open&&!this.dialog.open?(this.returnFocus=this.ownerDocument.activeElement,typeof this.dialog.showModal==`function`?this.dialog.showModal():this.dialog.setAttribute(`open`,``),queueMicrotask(()=>{(this.querySelector(`[autofocus]`)??this.shadowRoot?.querySelector(`.close,button,[tabindex]`))?.focus()})):!this.open&&this.dialog.open&&(typeof this.dialog.close==`function`?this.dialog.close():this.dialog.removeAttribute(`open`)))}cancel(t){t.preventDefault(),this.dismissible&&this.close(`escape`)}backdrop(t){t.target===t.currentTarget&&this.dismissible&&this.close(`backdrop`)}render(){return n`<dialog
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
    </dialog>`}}return WI([z(`dialog`)],e.prototype,`dialog`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`open`,void 0),WI([r()],e.prototype,`heading`,void 0),WI([r()],e.prototype,`description`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`dismissible`,void 0),WI([r({attribute:`close-label`})],e.prototype,`closeLabel`,void 0),e})();var ii=(()=>{class e extends xe{constructor(){super(...arguments),this.position=`end`}static{this.styles=[xe.styles,l`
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
    `]}}return WI([r({reflect:!0})],e.prototype,`position`,void 0),e})();var ai=(()=>{class e extends d{constructor(){super(...arguments),this.value=``,this.disabled=!1,this.tone=`default`,this.select=()=>{this.disabled||this.emit(`kanonis-menu-select`,{value:this.value})},this.keydown=t=>{t.key!==`Enter`&&t.key!==` `||(t.preventDefault(),this.select())}}static{this.styles=[c,l`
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
    `]}connectedCallback(){super.connectedCallback(),this.addEventListener(`click`,this.select),this.addEventListener(`keydown`,this.keydown)}disconnectedCallback(){this.removeEventListener(`click`,this.select),this.removeEventListener(`keydown`,this.keydown),super.disconnectedCallback()}updated(){this.setAttribute(`role`,`menuitem`),this.setAttribute(`aria-disabled`,String(this.disabled)),this.hasAttribute(`tabindex`)||(this.tabIndex=-1)}render(){return n`<span class="icon"><slot name="icon"></slot></span><slot></slot>`}}return WI([r()],e.prototype,`value`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`disabled`,void 0),WI([r({reflect:!0})],e.prototype,`tone`,void 0),e})();var ni=(()=>{class e extends d{constructor(){super(...arguments),this.open=!1,this.label=`Menu`,this.placement=`end`,this.outside=t=>{this.open&&!t.composedPath().includes(this)&&this.setOpen(!1)},this.selected=()=>{this.setOpen(!1)}}static{this.styles=[c,l`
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
    `]}connectedCallback(){super.connectedCallback(),this.ownerDocument.addEventListener(`pointerdown`,this.outside),this.addEventListener(`kanonis-menu-select`,this.selected)}disconnectedCallback(){this.ownerDocument.removeEventListener(`pointerdown`,this.outside),this.removeEventListener(`kanonis-menu-select`,this.selected),super.disconnectedCallback()}setOpen(t,a=!1){this.open!==t&&(this.open=t,this.emit(`kanonis-menu-toggle`,{open:t}),t&&a&&this.updateComplete.then(()=>this.items.find(s=>!s.disabled)?.focus()),t||this.trigger?.focus())}keydown(t){let a=this.items.filter(u=>!u.disabled);if(t.key===`Escape`){t.preventDefault(),this.setOpen(!1);return}if(![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(t.key)||!a.length)return;t.preventDefault();let s=a.indexOf(this.ownerDocument.activeElement);a[t.key===`Home`?0:t.key===`End`?a.length-1:t.key===`ArrowDown`?(s+1)%a.length:(s-1+a.length)%a.length]?.focus()}render(){return n`<button
        class="trigger"
        part="trigger"
        type="button"
        aria-haspopup="menu"
        aria-expanded=${String(this.open)}
        aria-label=${this.label}
        @click=${()=>this.setOpen(!this.open,!this.open)}
        @keydown=${t=>{(t.key===`ArrowDown`||t.key===`ArrowUp`)&&(t.preventDefault(),this.setOpen(!0,!0))}}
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
      </div>`}}return WI([z(`.trigger`)],e.prototype,`trigger`,void 0),WI([q({selector:`kanonis-menu-item`})],e.prototype,`items`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`open`,void 0),WI([r()],e.prototype,`label`,void 0),WI([r({reflect:!0})],e.prototype,`placement`,void 0),e})();var si=(()=>{class e extends d{constructor(){super(...arguments),this.content=``,this.open=!1,this.placement=`top`}static{this.styles=[c,l`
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
      ><span class="tooltip" part="tooltip" role="tooltip">${this.content}</span>`}}return WI([r()],e.prototype,`content`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`open`,void 0),WI([r({reflect:!0})],e.prototype,`placement`,void 0),e})();p(`kanonis-dialog`,xe);p(`kanonis-drawer`,ii);p(`kanonis-menu`,ni);p(`kanonis-menu-item`,ai);p(`kanonis-tooltip`,si);var li=(()=>{class e extends d{constructor(){super(...arguments),this.columns=4}static{this.styles=[c,M,l`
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
      @media ${se} {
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
    </section>`}}return WI([r({type:Number})],e.prototype,`columns`,void 0),e})();var pi=(()=>{class e extends d{constructor(){super(...arguments),this.columns=4}static{this.styles=[c,l`
      :host {
        display: grid;
        grid-template-columns: repeat(var(--columns, 4), minmax(0, 1fr));
        gap: var(--kanonis-space-4);
      }
      @media ${so} {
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
    `]}updated(){this.style.setProperty(`--columns`,String(Math.max(1,Math.min(6,this.columns))))}render(){return n`<slot></slot>`}}return WI([r({type:Number})],e.prototype,`columns`,void 0),e})();p(`kanonis-filter-bar`,li);p(`kanonis-kpi-grid`,pi);var di=(()=>{class e extends d{constructor(){super(...arguments),this.label=``,this.value=``,this.href=``,this.expanded=!1,this.active=!1,this.disabled=!1,this.hasChildren=!1}static{this.styles=[c,l`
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
  `]}syncChildren(t){this.hasChildren=t.currentTarget.assignedNodes({flatten:!0}).some(a=>a.nodeType===Node.ELEMENT_NODE||!!a.textContent?.trim())}activate(t){if(this.disabled){t.preventDefault();return}this.hasChildren&&!this.href&&(this.expanded=!this.expanded),this.emit(`kanonis-tree-activate`,{value:this.value})}keydown(t){t.key===`ArrowRight`&&this.hasChildren&&!this.expanded&&(t.preventDefault(),this.expanded=!0),t.key===`ArrowLeft`&&this.expanded&&(t.preventDefault(),this.expanded=!1)}render(){let t=n`<span class=${`indicator ${this.hasChildren?``:`empty`}`} aria-hidden="true">›</span><slot name="icon"></slot><span>${this.label||n`<slot name="label"></slot>`}</span>`;return n`<div role="treeitem" aria-expanded=${this.hasChildren?String(this.expanded):void 0} aria-selected=${String(this.active)} part="item" @keydown=${this.keydown}>
      <div class="row" part="row">${this.href?n`<a href=${this.href} @click=${this.activate}>${t}</a>`:n`<button type="button" ?disabled=${this.disabled} @click=${this.activate}>${t}</button>`}</div>
      <div class="children" role="group" part="children" ?hidden=${!this.expanded}><slot @slotchange=${this.syncChildren}></slot></div>
    </div>`}}return WI([r()],e.prototype,`label`,void 0),WI([r()],e.prototype,`value`,void 0),WI([r()],e.prototype,`href`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`expanded`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`active`,void 0),WI([r({type:Boolean,reflect:!0})],e.prototype,`disabled`,void 0),WI([K()],e.prototype,`hasChildren`,void 0),e})();p(`kanonis-tree`,(()=>{class e extends d{constructor(){super(...arguments),this.label=`Navigation tree`}static{this.styles=[c,l`
    :host { display: block; }
    [role='tree'] { display: grid; gap: var(--kanonis-space-1); }
  `]}render(){return n`<div role="tree" aria-label=${this.label} part="tree"><slot></slot></div>`}}return WI([r()],e.prototype,`label`,void 0),e})());p(`kanonis-tree-item`,di);p(`kanonis-drop-zone`,Fe);Bs(Nt,{providers:[{provide:T$1,useExisting:R},bu(Ot,Fu(),Ou(),Nu()),PI(LI([Ht])),Lv(()=>g$1(a).initialize()),QE()]}).catch(e=>console.error(e));export{Yv as $,Jk as A,qr$1 as At,QP as B,Ge$2 as C,mE as Ct,Hf as D,qP as Dt,HE as E,qE as Et,Nm as F,vr$2 as Ft,UE as G,Qf as H,Op as I,wg as It,WE as J,VE as K,Ov as L,xv as Lt,KE as M,ti$1 as Mt,Kv as N,ty as Nt,I as O,qf as Ot,Mo$2 as P,uc as Pt,Yk as Q,P$1 as R,zE as Rt,De$2 as S,ls$1 as St,Gl as T,pE as Tt,RE as U,Qc as V,Ri$1 as W,Xv as X,Xf as Y,Yf as Z,Ae$2 as _,kf as _t,Ds as a,ao$2 as at,BE as b,lc as bt,qe$1 as c,eE as ct,a as d,g$1 as dt,ZP as et,h as f,gE as ft,Ad as g,jf as gt,$g as h,iE as ht,T$1 as i,ac as it,Jv as j,rc as jt,Ir$2 as k,ql as kt,ys as l,ee$1 as lt,$f as m,hu$1 as mt,N$1 as n,Zk as nt,Go$1 as o,cc as ot,$ as p,hE as pt,Vf as q,R as r,_ as rt,Ss as s,ch as st,E as t,Zf as tt,f as u,ep as ut,Af as v,ki$2 as vt,Gf as w,oe$1 as wt,Bf as x,lh as xt,Ai$2 as y,kp as yt,PE as z,zf as zt};