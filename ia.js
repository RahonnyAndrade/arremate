(()=>{var St=()=>{};var Ot=function(e){let t=[],n=0;for(let s=0;s<e.length;s++){let i=e.charCodeAt(s);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=i&63|128):(i&64512)===55296&&s+1<e.length&&(e.charCodeAt(s+1)&64512)===56320?(i=65536+((i&1023)<<10)+(e.charCodeAt(++s)&1023),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=i&63|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=i&63|128)}return t},jn=function(e){let t=[],n=0,s=0;for(;n<e.length;){let i=e[n++];if(i<128)t[s++]=String.fromCharCode(i);else if(i>191&&i<224){let r=e[n++];t[s++]=String.fromCharCode((i&31)<<6|r&63)}else if(i>239&&i<365){let r=e[n++],o=e[n++],a=e[n++],c=((i&7)<<18|(r&63)<<12|(o&63)<<6|a&63)-65536;t[s++]=String.fromCharCode(55296+(c>>10)),t[s++]=String.fromCharCode(56320+(c&1023))}else{let r=e[n++],o=e[n++];t[s++]=String.fromCharCode((i&15)<<12|(r&63)<<6|o&63)}}return t.join("")},ne={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(e,t){if(!Array.isArray(e))throw Error("encodeByteArray takes an array as a parameter");this.init_();let n=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let i=0;i<e.length;i+=3){let r=e[i],o=i+1<e.length,a=o?e[i+1]:0,c=i+2<e.length,l=c?e[i+2]:0,u=r>>2,d=(r&3)<<4|a>>4,p=(a&15)<<2|l>>6,m=l&63;c||(m=64,o||(p=64)),s.push(n[u],n[d],n[p],n[m])}return s.join("")},encodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(e):this.encodeByteArray(Ot(e),t)},decodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(e):jn(this.decodeStringToByteArray(e,t))},decodeStringToByteArray(e,t){this.init_();let n=t?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let i=0;i<e.length;){let r=n[e.charAt(i++)],a=i<e.length?n[e.charAt(i)]:0;++i;let l=i<e.length?n[e.charAt(i)]:64;++i;let d=i<e.length?n[e.charAt(i)]:64;if(++i,r==null||a==null||l==null||d==null)throw new Ce;let p=r<<2|a>>4;if(s.push(p),l!==64){let m=a<<4&240|l>>2;if(s.push(m),d!==64){let E=l<<6&192|d;s.push(E)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let e=0;e<this.ENCODED_VALS.length;e++)this.byteToCharMap_[e]=this.ENCODED_VALS.charAt(e),this.charToByteMap_[this.byteToCharMap_[e]]=e,this.byteToCharMapWebSafe_[e]=this.ENCODED_VALS_WEBSAFE.charAt(e),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]]=e,e>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)]=e,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)]=e)}}},Ce=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},zn=function(e){let t=Ot(e);return ne.encodeByteArray(t,!0)},Oe=function(e){return zn(e).replace(/\./g,"")},It=function(e){try{return ne.decodeString(e,!0)}catch(t){console.error("base64Decode failed: ",t)}return null};function M(e){return vt(void 0,e)}function vt(e,t){if(!(t instanceof Object))return t;switch(t.constructor){case Date:let n=t;return new Date(n.getTime());case Object:e===void 0&&(e={});break;case Array:e=[];break;default:return t}for(let n in t)!t.hasOwnProperty(n)||!qn(n)||(e[n]=vt(e[n],t[n]));return e}function qn(e){return e!=="__proto__"}function q(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var Kn=()=>q().__FIREBASE_DEFAULTS__,Yn=()=>{if(typeof process>"u"||typeof process.env>"u")return;let e=process.env.__FIREBASE_DEFAULTS__;if(e)return JSON.parse(e)},Jn=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,Xn=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,Rt=new Set;function Re(e){Rt.has(e)||(Rt.add(e),console.warn(`[@firebase/util] ${e}`))}function Qn(e){if(typeof e!="string")return!1;let t=Xn.exec(e);if(!t)return!1;let n=Number(t[1]);return n>=1&&n<=65535}function Zn(e){var n;if(!e||typeof e!="object"||Array.isArray(e))return;let t=e;if("forceEnvironment"in t&&(Re("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete t.forceEnvironment),"emulatorHosts"in t){let s=typeof location<"u"&&location?location.hostname:(n=document.location)==null?void 0:n.hostname;if(!s||!Jn.test(s))Re(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${s||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete t.emulatorHosts;else if(!t.emulatorHosts||typeof t.emulatorHosts!="object"||Array.isArray(t.emulatorHosts))delete t.emulatorHosts;else{for(let i of Object.keys(t.emulatorHosts)){let r=t.emulatorHosts[i];Qn(r)||(Re(`Ignoring \`emulatorHosts.${i}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(r)}' is not a loopback host, so '${i}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete t.emulatorHosts[i])}Object.keys(t.emulatorHosts).length===0&&delete t.emulatorHosts}}return Object.keys(t).length>0?t:void 0}var es=()=>{if(typeof document>"u")return;let e;try{e=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let t=e&&It(e[1]);return t?Zn(JSON.parse(t)):void 0},ts=()=>{try{return St()||Kn()||Yn()||es()}catch(e){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`);return}};var Ie=()=>{var e;return(e=ts())==null?void 0:e.config};var D=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((t,n)=>{this.resolve=t,this.reject=n})}wrapCallback(t){return(n,s)=>{n?this.reject(n):this.resolve(s),typeof t=="function"&&(this.promise.catch(()=>{}),t.length===1?t(n):t(n,s))}}};function kt(){let e=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof e=="object"&&e.id!==void 0}function K(){try{return typeof indexedDB=="object"}catch{return!1}}function Dt(){return new Promise((e,t)=>{try{let n=!0,s="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(s);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(s),e(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var r;t(((r=i.error)==null?void 0:r.message)||"")}}catch(n){t(n)}})}var ns="FirebaseError",S=class e extends Error{constructor(t,n,s){super(n),this.code=t,this.customData=s,this.name=ns,Object.setPrototypeOf(this,e.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,B.prototype.create)}},B=class{constructor(t,n,s){this.service=t,this.serviceName=n,this.errors=s}create(t,...n){let s=n[0]||{},i=`${this.service}/${t}`,r=this.errors[t],o=r?ss(r,s):"Error",a=`${this.serviceName}: ${o} (${i}).`;return new S(i,a,s)}};function ss(e,t){try{let n=0,s="";for(;n<e.length;){let i=e.indexOf("{$",n);if(i===-1){s+=e.substring(n);break}let r=e.indexOf("}",i+2);if(r===-1){s+=e.substring(n);break}let o=e.substring(i+2,r),a=t[o];s+=e.substring(n,i)+(a!=null?String(a):`<${o}?>`),n=r+1}return s}catch{return e}}function se(e,t){if(e===t)return!0;let n=Object.keys(e),s=Object.keys(t);for(let i of n){if(!s.includes(i))return!1;let r=e[i],o=t[i];if(Ct(r)&&Ct(o)){if(!se(r,o))return!1}else if(r!==o)return!1}for(let i of s)if(!n.includes(i))return!1;return!0}function Ct(e){return e!==null&&typeof e=="object"}var is=1e3,rs=2,os=14400*1e3,as=.5;function Nt(e,t=is,n=rs){let s=t*Math.pow(n,e),i=Math.round(as*s*(Math.random()-.5)*2);return Math.min(os,s+i)}function ie(e){return e&&e._delegate?e._delegate:e}var T=class{constructor(t,n,s){this.name=t,this.instanceFactory=n,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(t){return this.instantiationMode=t,this}setMultipleInstances(t){return this.multipleInstances=t,this}setServiceProps(t){return this.serviceProps=t,this}setInstanceCreatedCallback(t){return this.onInstanceCreated=t,this}};var $="[DEFAULT]";var ve=class{constructor(t,n){this.name=t,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(t){let n=this.normalizeInstanceIdentifier(t);if(!this.instancesDeferred.has(n)){let s=new D;if(this.instancesDeferred.set(n,s),this.isInitialized(n)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:n});i&&s.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(t){let n=this.normalizeInstanceIdentifier(t==null?void 0:t.identifier),s=(t==null?void 0:t.optional)??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(i){if(s)return null;throw i}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(t){if(t.name!==this.name)throw Error(`Mismatching Component ${t.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=t,!!this.shouldAutoInitialize()){if(ls(t))try{this.getOrInitializeService({instanceIdentifier:$})}catch{}for(let[n,s]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(n);try{let r=this.getOrInitializeService({instanceIdentifier:i});s.resolve(r)}catch{}}}}clearInstance(t=$){this.instancesDeferred.delete(t),this.instancesOptions.delete(t),this.instances.delete(t)}async delete(){let t=Array.from(this.instances.values());await Promise.all([...t.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...t.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(t=$){return this.instances.has(t)}getOptions(t=$){return this.instancesOptions.get(t)||{}}initialize(t={}){let{options:n={}}=t,s=this.normalizeInstanceIdentifier(t.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:s,options:n});for(let[r,o]of this.instancesDeferred.entries()){let a=this.normalizeInstanceIdentifier(r);s===a&&o.resolve(i)}return i}onInit(t,n){let s=this.normalizeInstanceIdentifier(n),i=this.onInitCallbacks.get(s)??new Set;i.add(t),this.onInitCallbacks.set(s,i);let r=this.instances.get(s);return r&&t(r,s),()=>{i.delete(t)}}invokeOnInitCallbacks(t,n){let s=this.onInitCallbacks.get(n);if(s)for(let i of s)try{i(t,n)}catch{}}getOrInitializeService({instanceIdentifier:t,options:n={}}){let s=this.instances.get(t);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:cs(t),options:n}),this.instances.set(t,s),this.instancesOptions.set(t,n),this.invokeOnInitCallbacks(s,t),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,t,s)}catch{}return s||null}normalizeInstanceIdentifier(t=$){return this.component?this.component.multipleInstances?t:$:t}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function cs(e){return e===$?void 0:e}function ls(e){return e.instantiationMode==="EAGER"}var re=class{constructor(t){this.name=t,this.providers=new Map}addComponent(t){let n=this.getProvider(t.name);if(n.isComponentSet())throw new Error(`Component ${t.name} has already been registered with ${this.name}`);n.setComponent(t)}addOrOverwriteComponent(t){this.getProvider(t.name).isComponentSet()&&this.providers.delete(t.name),this.addComponent(t)}getProvider(t){if(this.providers.has(t))return this.providers.get(t);let n=new ve(t,this);return this.providers.set(t,n),n}getProviders(){return Array.from(this.providers.values())}};var Lt;(function(e){e.LAZY="LAZY",e.EAGER="EAGER",e.EXPLICIT="EXPLICIT"})(Lt||(Lt={}));var Pt;(function(e){e.PUBLIC="PUBLIC",e.PRIVATE="PRIVATE",e.VERSION="VERSION"})(Pt||(Pt={}));var us=[],_;(function(e){e[e.DEBUG=0]="DEBUG",e[e.VERBOSE=1]="VERBOSE",e[e.INFO=2]="INFO",e[e.WARN=3]="WARN",e[e.ERROR=4]="ERROR",e[e.SILENT=5]="SILENT"})(_||(_={}));var ds={debug:_.DEBUG,verbose:_.VERBOSE,info:_.INFO,warn:_.WARN,error:_.ERROR,silent:_.SILENT},fs=_.INFO,hs={[_.DEBUG]:"log",[_.VERBOSE]:"log",[_.INFO]:"info",[_.WARN]:"warn",[_.ERROR]:"error"},ps=(e,t,...n)=>{if(t<e.logLevel)return;let s=new Date().toISOString(),i=hs[t];if(i)console[i](`[${s}]  ${e.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${t})`)},x=class{constructor(t){this.name=t,this._logLevel=fs,this._logHandler=ps,this._userLogHandler=null,us.push(this)}get logLevel(){return this._logLevel}set logLevel(t){if(!(t in _))throw new TypeError(`Invalid value "${t}" assigned to \`logLevel\``);this._logLevel=t}setLogLevel(t){this._logLevel=typeof t=="string"?ds[t]:t}get logHandler(){return this._logHandler}set logHandler(t){if(typeof t!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=t}get userLogHandler(){return this._userLogHandler}set userLogHandler(t){this._userLogHandler=t}debug(...t){this._userLogHandler&&this._userLogHandler(this,_.DEBUG,...t),this._logHandler(this,_.DEBUG,...t)}log(...t){this._userLogHandler&&this._userLogHandler(this,_.VERBOSE,...t),this._logHandler(this,_.VERBOSE,...t)}info(...t){this._userLogHandler&&this._userLogHandler(this,_.INFO,...t),this._logHandler(this,_.INFO,...t)}warn(...t){this._userLogHandler&&this._userLogHandler(this,_.WARN,...t),this._logHandler(this,_.WARN,...t)}error(...t){this._userLogHandler&&this._userLogHandler(this,_.ERROR,...t),this._logHandler(this,_.ERROR,...t)}};var ms=(e,t)=>t.some(n=>e instanceof n),Mt,xt;function gs(){return Mt||(Mt=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Es(){return xt||(xt=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Ft=new WeakMap,De=new WeakMap,Ut=new WeakMap,ke=new WeakMap,Le=new WeakMap;function _s(e){let t=new Promise((n,s)=>{let i=()=>{e.removeEventListener("success",r),e.removeEventListener("error",o)},r=()=>{n(R(e.result)),i()},o=()=>{s(e.error),i()};e.addEventListener("success",r),e.addEventListener("error",o)});return t.then(n=>{n instanceof IDBCursor&&Ft.set(n,e)}).catch(()=>{}),Le.set(t,e),t}function bs(e){if(De.has(e))return;let t=new Promise((n,s)=>{let i=()=>{e.removeEventListener("complete",r),e.removeEventListener("error",o),e.removeEventListener("abort",o)},r=()=>{n(),i()},o=()=>{s(e.error||new DOMException("AbortError","AbortError")),i()};e.addEventListener("complete",r),e.addEventListener("error",o),e.addEventListener("abort",o)});De.set(e,t)}var Ne={get(e,t,n){if(e instanceof IDBTransaction){if(t==="done")return De.get(e);if(t==="objectStoreNames")return e.objectStoreNames||Ut.get(e);if(t==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return R(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t==="done"||t==="store")?!0:t in e}};function Ht(e){Ne=e(Ne)}function ys(e){return e===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(t,...n){let s=e.call(oe(this),t,...n);return Ut.set(s,t.sort?t.sort():[t]),R(s)}:Es().includes(e)?function(...t){return e.apply(oe(this),t),R(Ft.get(this))}:function(...t){return R(e.apply(oe(this),t))}}function ws(e){return typeof e=="function"?ys(e):(e instanceof IDBTransaction&&bs(e),ms(e,gs())?new Proxy(e,Ne):e)}function R(e){if(e instanceof IDBRequest)return _s(e);if(ke.has(e))return ke.get(e);let t=ws(e);return t!==e&&(ke.set(e,t),Le.set(t,e)),t}var oe=e=>Le.get(e);function $t(e,t,{blocked:n,upgrade:s,blocking:i,terminated:r}={}){let o=indexedDB.open(e,t),a=R(o);return s&&o.addEventListener("upgradeneeded",c=>{s(R(o.result),c.oldVersion,c.newVersion,R(o.transaction),c)}),n&&o.addEventListener("blocked",c=>n(c.oldVersion,c.newVersion,c)),a.then(c=>{r&&c.addEventListener("close",()=>r()),i&&c.addEventListener("versionchange",l=>i(l.oldVersion,l.newVersion,l))}).catch(()=>{}),a}var As=["get","getKey","getAll","getAllKeys","count"],Ts=["put","add","delete","clear"],Pe=new Map;function Bt(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t=="string"))return;if(Pe.get(t))return Pe.get(t);let n=t.replace(/FromIndex$/,""),s=t!==n,i=Ts.includes(n);if(!(n in(s?IDBIndex:IDBObjectStore).prototype)||!(i||As.includes(n)))return;let r=async function(o,...a){let c=this.transaction(o,i?"readwrite":"readonly"),l=c.store;return s&&(l=l.index(a.shift())),(await Promise.all([l[n](...a),i&&c.done]))[0]};return Pe.set(t,r),r}Ht(e=>({...e,get:(t,n,s)=>Bt(t,n)||e.get(t,n,s),has:(t,n)=>!!Bt(t,n)||e.has(t,n)}));var xe=class{constructor(t){this.container=t}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(Ss(n)){let s=n.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(n=>n).join(" ")}};function Ss(e){let t=e.getComponent();return(t==null?void 0:t.type)==="VERSION"}var Fe="@firebase/app",Gt="0.16.8";var O=new x("@firebase/app"),Rs="@firebase/app-compat",Cs="@firebase/analytics-compat",Os="@firebase/analytics",Is="@firebase/app-check-compat",vs="@firebase/app-check",ks="@firebase/auth",Ds="@firebase/auth-compat",Ns="@firebase/crashlytics",Ls="@firebase/database",Ps="@firebase/data-connect",Ms="@firebase/database-compat",xs="@firebase/functions",Fs="@firebase/functions-compat",Us="@firebase/installations",Hs="@firebase/installations-compat",Bs="@firebase/messaging",$s="@firebase/messaging-compat",Gs="@firebase/performance",Vs="@firebase/performance-compat",Ws="@firebase/remote-config",js="@firebase/remote-config-compat",zs="@firebase/storage",qs="@firebase/storage-compat",Ks="@firebase/firestore",Ys="@firebase/ai",Js="@firebase/firestore-compat",Xs="firebase";var Ue="[DEFAULT]",Qs={[Fe]:"fire-core",[Rs]:"fire-core-compat",[Os]:"fire-analytics",[Cs]:"fire-analytics-compat",[vs]:"fire-app-check",[Is]:"fire-app-check-compat",[ks]:"fire-auth",[Ds]:"fire-auth-compat",[Ns]:"fire-cls",[Ls]:"fire-rtdb",[Ps]:"fire-data-connect",[Ms]:"fire-rtdb-compat",[xs]:"fire-fn",[Fs]:"fire-fn-compat",[Us]:"fire-iid",[Hs]:"fire-iid-compat",[Bs]:"fire-fcm",[$s]:"fire-fcm-compat",[Gs]:"fire-perf",[Vs]:"fire-perf-compat",[Ws]:"fire-rc",[js]:"fire-rc-compat",[zs]:"fire-gcs",[qs]:"fire-gcs-compat",[Ks]:"fire-fst",[Js]:"fire-fst-compat",[Ys]:"fire-vertex","fire-js":"fire-js",[Xs]:"fire-js-all"};var ce=new Map,Zs=new Map,He=new Map;function Vt(e,t){try{e.container.addComponent(t)}catch(n){O.debug(`Component ${t.name} failed to register with FirebaseApp ${e.name}`,n)}}function F(e){let t=e.name;if(He.has(t))return O.debug(`There were multiple attempts to register component ${t}.`),!1;He.set(t,e);for(let n of ce.values())Vt(n,e);for(let n of Zs.values())Vt(n,e);return!0}function J(e,t){let n=e.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),e.container.getProvider(t)}function qt(e){return e==null?!1:e.settings!==void 0}var ei={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},N=new B("app","Firebase",ei);var Be=class{constructor(t,n,s){this._isDeleted=!1,this._options={...t},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new T("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(t){this.checkDestroyed(),this._automaticDataCollectionEnabled=t}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(t){this._isDeleted=t}checkDestroyed(){if(this.isDeleted)throw N.create("app-deleted",{appName:this._name})}};function We(e,t={}){let n=e;typeof t!="object"&&(t={name:t});let s={name:Ue,automaticDataCollectionEnabled:!0,...t},i=s.name;if(typeof i!="string"||!i)throw N.create("bad-app-name",{appName:String(i)});if(n||(n=Ie()),!n)throw N.create("no-options");let r=ce.get(i);if(r)if(se(n,r.options)){if(se(s,r.config))return r;throw N.create("duplicate-app",{appName:i,mismatchedParam:"config",oldValue:JSON.stringify(r.config),newValue:JSON.stringify(s)})}else throw N.create("duplicate-app",{appName:i,mismatchedParam:"options",oldValue:JSON.stringify(r.options),newValue:JSON.stringify(n)});let o=new re(i);for(let c of He.values())o.addComponent(c);let a=new Be(n,s,o);return ce.set(i,a),a}function le(e=Ue){let t=ce.get(e);if(!t&&e===Ue&&Ie())return We();if(!t)throw N.create("no-app",{appName:e});return t}function C(e,t,n){let s=Qs[e]??e;n&&(s+=`-${n}`);let i=s.match(/\s|\//),r=t.match(/\s|\//);if(i||r){let o=[`Unable to register library "${s}" with version "${t}":`];i&&o.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&r&&o.push("and"),r&&o.push(`version name "${t}" contains illegal characters (whitespace or "/")`),O.warn(o.join(" "));return}F(new T(`${s}-version`,()=>({library:s,version:t}),"VERSION"))}var ti="firebase-heartbeat-database",ni=1,Y="firebase-heartbeat-store",Me=null;function Kt(){return Me||(Me=$t(ti,ni,{upgrade:(e,t)=>{switch(t){case 0:try{e.createObjectStore(Y)}catch(n){console.warn(n)}}}}).catch(e=>{throw N.create("idb-open",{originalErrorMessage:e.message})})),Me}async function si(e){try{let n=(await Kt()).transaction(Y),s=await n.objectStore(Y).get(Yt(e));return await n.done,s}catch(t){if(t instanceof S)O.warn(t.message);else{let n=N.create("idb-get",{originalErrorMessage:t==null?void 0:t.message});O.warn(n.message)}}}async function Wt(e,t){try{let s=(await Kt()).transaction(Y,"readwrite");await s.objectStore(Y).put(t,Yt(e)),await s.done}catch(n){if(n instanceof S)O.warn(n.message);else{let s=N.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});O.warn(s.message)}}}function Yt(e){return`${e.name}!${e.options.appId}`}var ii=1024,ri=30,$e=class{constructor(t){this.container=t,this._heartbeatsCache=null;let n=this.container.getProvider("app").getImmediate();this._storage=new Ge(n),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var t,n;try{let i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=jt();if(((t=this._heartbeatsCache)==null?void 0:t.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(o=>o.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:i}),this._heartbeatsCache.heartbeats.length>ri){let o=ai(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){O.warn(s)}}async getHeartbeatsHeader(){var t;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((t=this._heartbeatsCache)==null?void 0:t.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let n=jt(),{heartbeatsToSend:s,unsentEntries:i}=oi(this._heartbeatsCache.heartbeats),r=Oe(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=n,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(n){return O.warn(n),""}}};function jt(){return new Date().toISOString().substring(0,10)}function oi(e,t=ii){let n=[],s=e.slice();for(let i of e){let r=n.find(o=>o.agent===i.agent);if(r){if(r.dates.push(i.date),zt(n)>t){r.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),zt(n)>t){n.pop();break}s=s.slice(1)}return{heartbeatsToSend:n,unsentEntries:s}}var Ge=class{constructor(t){this.app=t,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return K()?Dt().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let n=await si(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(t){if(await this._canUseIndexedDBPromise){let s=await this.read();return Wt(this.app,{lastSentHeartbeatDate:t.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:t.heartbeats})}else return}async add(t){if(await this._canUseIndexedDBPromise){let s=await this.read();return Wt(this.app,{lastSentHeartbeatDate:t.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...t.heartbeats]})}else return}};function zt(e){return Oe(JSON.stringify({version:2,heartbeats:e})).length}function ai(e){if(e.length===0)return-1;let t=0,n=e[0].date;for(let s=1;s<e.length;s++)e[s].date<n&&(n=e[s].date,t=s);return t}function ci(e){F(new T("platform-logger",t=>new xe(t),"PRIVATE")),F(new T("heartbeat",t=>new $e(t),"PRIVATE")),C(Fe,Gt,e),C(Fe,Gt,"esm2020"),C("fire-js","")}var Ve="firebase-js-sdk-policy",li=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"],ae,Jt=!1;function Xt(e){if(!li.some(n=>e.startsWith(n)&&(e.length===n.length||e.charAt(n.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${e}`);return e}function ui(){if(ae===void 0){ae=null;let e=typeof window<"u"?window.trustedTypes:void 0;if(e!=null&&e.createPolicy)try{ae=e.createPolicy(Ve,{createScriptURL:Xt})}catch{Jt=!0}}return ae}function Qt(e,t){Xt(t);let n=ui();if(n){e.src=n.createScriptURL(t);return}try{e.src=t}catch(s){throw Jt&&O.error(`Unable to load ${t} because this page requires Trusted Types for scripts but does not allow the "${Ve}" Trusted Types policy. To fix this, add "${Ve}" to the trusted-types directive of the page's Content-Security-Policy.`),s}}ci("");var di="firebase",fi="13.5.1";C(di,fi,"app");var ze=new Map,on={activated:!1,tokenObservers:[]},hi={initialized:!1,enabled:!1};function g(e){return ze.get(e)||{...on}}function pi(e,t){return ze.set(e,t),ze.get(e)}function me(){return hi}var an="https://content-firebaseappcheck.googleapis.com/v1";var mi="exchangeRecaptchaEnterpriseToken",gi="exchangeDebugToken",Zt={RETRIAL_MIN_WAIT:30*1e3,RETRIAL_MAX_WAIT:960*1e3},cn=60*1e3,Ei=1440*60*1e3;var qe=class{constructor(t,n,s,i,r){if(this.operation=t,this.retryPolicy=n,this.getWaitDuration=s,this.lowerBound=i,this.upperBound=r,this.generation=0,this.running=!1,this.timeoutId=null,this.dueAt=null,this.nextErrorWaitInterval=i,i>r)throw new Error("Proactive refresh lower bound greater than upper bound!")}start(){this.stop(),this.nextErrorWaitInterval=this.lowerBound,this.running=!0,this.schedule(!0,this.generation)}stop(){this.running=!1,this.generation++,this.timeoutId!==null&&(clearTimeout(this.timeoutId),this.timeoutId=null),this.dueAt=null}isRunning(){return this.running}reschedule(){!this.running||this.timeoutId===null||(clearTimeout(this.timeoutId),this.timeoutId=null,this.dueAt=null,this.schedule(!0,this.generation))}syncTimer(t){if(!this.running||this.timeoutId===null||this.dueAt===null)return;t!==void 0&&t>this.dueAt&&(this.dueAt=t),clearTimeout(this.timeoutId);let n=this.dueAt-Date.now();if(n<=0){this.timeoutId=null,this.dueAt=null,this.run(this.generation);return}let s=this.generation;this.timeoutId=setTimeout(()=>{this.timeoutId=null,this.dueAt=null,this.run(s)},n)}isCurrentRun(t){return this.running&&t===this.generation}schedule(t,n){if(!this.isCurrentRun(n))return;let s=this.getNextRun(t);this.isCurrentRun(n)&&(this.dueAt=Date.now()+s,this.timeoutId=setTimeout(()=>{this.timeoutId=null,this.dueAt=null,this.run(n)},s))}async run(t){if(this.isCurrentRun(t))try{await this.operation(()=>this.isCurrentRun(t)),this.schedule(!0,t)}catch(n){if(!this.isCurrentRun(t))return;this.retryPolicy(n)?this.schedule(!1,t):t===this.generation&&this.stop()}}getNextRun(t){if(t)return this.nextErrorWaitInterval=this.lowerBound,this.getWaitDuration();{let n=this.nextErrorWaitInterval;return this.nextErrorWaitInterval*=2,this.nextErrorWaitInterval>this.upperBound&&(this.nextErrorWaitInterval=this.upperBound),Math.max(n,this.getWaitDuration(n))}}};var _i={"already-initialized":"You have already called initializeAppCheck() for FirebaseApp {$appName} with different options. To avoid this error, call initializeAppCheck() with the same options as when it was originally called. This will return the already initialized instance.","use-before-activation":"App Check is being used before initializeAppCheck() is called for FirebaseApp {$appName}. Call initializeAppCheck() before instantiating other Firebase services.","fetch-network-error":"Fetch failed to connect to a network. Check Internet connection. Original error: {$originalErrorMessage}.","fetch-parse-error":"Fetch client could not parse response. Original error: {$originalErrorMessage}.","fetch-status-error":"Fetch server returned an HTTP error status. HTTP status: {$httpStatus}.","storage-open":"Error thrown when opening storage. Original error: {$originalErrorMessage}.","storage-get":"Error thrown when reading from storage. Original error: {$originalErrorMessage}.","storage-set":"Error thrown when writing to storage. Original error: {$originalErrorMessage}.","recaptcha-error":"ReCAPTCHA error.","initial-throttle":"{$httpStatus} error. Attempts allowed again after {$time}",throttled:"Requests throttled due to previous {$httpStatus} error. Attempts allowed again after {$time}","exchange-timeout":"Timed out after {$timeoutMillis} ms waiting for an App Check token.","app-deleted":"This App Check instance was deleted with deleteApp()."},b=new B("appCheck","AppCheck",_i);function Ke(e=!1){var n;let t=e?(n=self.grecaptcha)==null?void 0:n.enterprise:self.grecaptcha;return typeof(t==null?void 0:t.ready)=="function"?t:void 0}function fe(e){return typeof(e==null?void 0:e.render)=="function"&&typeof(e==null?void 0:e.execute)=="function"}function Xe(e){if(!g(e).activated)throw b.create("use-before-activation",{appName:e.name})}function Q(){return b.create("exchange-timeout",{timeoutMillis:cn})}function X(e){if(e!=null&&e.aborted)throw Q()}function ge(){return{document:typeof document<"u"?document:void 0,navigator:typeof navigator<"u"?navigator:void 0,window:typeof window<"u"?window:void 0,self:typeof self<"u"?self:void 0,location:typeof location<"u"?location:void 0,isBrowserExtension:kt()}}function bi(e){var n;let t=(n=e.location)==null?void 0:n.protocol;return t==="http:"||t==="https:"||!!e.isBrowserExtension||!!e.navigator&&"connection"in e.navigator}function Qe(e=ge()){var t;return((t=e.document)==null?void 0:t.visibilityState)==="hidden"}function Z(e=ge()){var t;return((t=e.navigator)==null?void 0:t.onLine)===!1&&bi(e)}function en(e=ge()){return Qe(e)||Z(e)}function yi(e){if(e.window&&typeof e.window.addEventListener=="function"&&typeof e.window.removeEventListener=="function")return e.window;if(e.self&&typeof e.self.addEventListener=="function"&&typeof e.self.removeEventListener=="function")return e.self}function wi(e,t=ge()){let n=[];if(t.document&&typeof t.document.addEventListener=="function"&&typeof t.document.removeEventListener=="function"){let i=t.document;i.addEventListener("visibilitychange",e),n.push(()=>{i.removeEventListener("visibilitychange",e)})}let s=yi(t);return s&&(s.addEventListener("online",e),s.addEventListener("offline",e),n.push(()=>{s.removeEventListener("online",e),s.removeEventListener("offline",e)})),()=>{for(let i of n)i()}}function ln(e){let t=Math.round(e/1e3),n=Math.floor(t/(3600*24)),s=Math.floor((t-n*3600*24)/3600),i=Math.floor((t-n*3600*24-s*3600)/60),r=t-n*3600*24-s*3600-i*60,o="";return n&&(o+=ue(n)+"d:"),s&&(o+=ue(s)+"h:"),o+=ue(i)+"m:"+ue(r)+"s",o}function ue(e){return e===0?"00":e>=10?e.toString():"0"+e}async function Ze({url:e,body:t},n,s){let i={"Content-Type":"application/json"},r=n.getImmediate({optional:!0});if(r){let p=await r.getHeartbeatsHeader();p&&(i["X-Firebase-Client"]=p)}let o={method:"POST",body:JSON.stringify(t),headers:i,signal:s};X(s);let a;try{a=await fetch(e,o)}catch(p){throw b.create("fetch-network-error",{originalErrorMessage:p==null?void 0:p.message})}if(a.status!==200)throw b.create("fetch-status-error",{httpStatus:a.status});let c;try{c=await a.json()}catch(p){throw b.create("fetch-parse-error",{originalErrorMessage:p==null?void 0:p.message})}let l=c.ttl.match(/^([\d.]+)(s)$/);if(!l||!l[2]||isNaN(Number(l[1])))throw b.create("fetch-parse-error",{originalErrorMessage:`ttl field (timeToLive) is not in standard Protobuf Duration format: ${c.ttl}`});let u=Number(l[1])*1e3,d=Date.now();return{token:c.token,expireTimeMillis:d+u,issuedAtTimeMillis:d}}function Ai(e,t){let{projectId:n,appId:s,apiKey:i}=e.options;return{url:`${an}/projects/${n}/apps/${s}:${mi}?key=${i}`,body:{recaptcha_enterprise_token:t}}}function un(e,t){let{projectId:n,appId:s,apiKey:i}=e.options;return{url:`${an}/projects/${n}/apps/${s}:${gi}?key=${i}`,body:{debug_token:t}}}var Ti="firebase-app-check-database",Si=1,ee="firebase-app-check-store",dn="debug-token",de=null;function fn(){return de||(de=new Promise((e,t)=>{try{let n=indexedDB.open(Ti,Si);n.onsuccess=s=>{e(s.target.result)},n.onerror=s=>{var i;t(b.create("storage-open",{originalErrorMessage:(i=s.target.error)==null?void 0:i.message}))},n.onupgradeneeded=s=>{let i=s.target.result;s.oldVersion===0&&i.createObjectStore(ee,{keyPath:"compositeKey"})}}catch(n){t(b.create("storage-open",{originalErrorMessage:n==null?void 0:n.message}))}}),de)}function Ri(e){return pn(mn(e))}function Ci(e,t){return hn(mn(e),t)}function Oi(e){return hn(dn,e)}function Ii(){return pn(dn)}async function hn(e,t){let s=(await fn()).transaction(ee,"readwrite"),r=s.objectStore(ee).put({compositeKey:e,value:t});return new Promise((o,a)=>{r.onsuccess=l=>{o()};let c=l=>{var u;a(b.create("storage-set",{originalErrorMessage:(u=l.target.error)==null?void 0:u.message}))};s.onerror=c,s.onabort=c})}async function pn(e){let n=(await fn()).transaction(ee,"readonly"),i=n.objectStore(ee).get(e);return new Promise((r,o)=>{i.onsuccess=c=>{let l=c.target.result;r(l?l.value:void 0)};let a=c=>{var l;o(b.create("storage-get",{originalErrorMessage:(l=c.target.error)==null?void 0:l.message}))};n.onerror=a,n.onabort=a})}function mn(e){return`${e.options.appId}-${e.name}`}var U=new x("@firebase/app-check");async function et(e){if(K()){let t;try{t=await Ri(e)}catch(n){U.warn(`Failed to read token from IndexedDB. Error: ${n}`)}return t}}function vi(e,t){return K()?Ci(e,t).catch(n=>{U.warn(`Failed to write token to IndexedDB. Error: ${n}`)}):Promise.resolve()}async function ki(e){let t;try{t=await Ii()}catch{}if(t)return t;{let n=crypto.randomUUID(),s=`To use this token for app debugging, register it with your project.

Firebase App Check debug token: ${n}

`,i=e==null?void 0:e.options.appId,r=e==null?void 0:e.options.projectId;return r&&i?s+=`You can do so in the Firebase Console:
https://console.firebase.google.com/project/${r}/appcheck/apps?selectedAppId=${i}

Or using the Firebase CLI:
firebase appcheck:debugtokens:create ${n} --project ${r} --app ${i}

`:s+=`You will need to add it to your app's App Check settings in the Firebase Console for it to work.

`,s+=`Note: To keep your project secure, please revoke and delete this token using the
Firebase Console or the CLI (\`firebase appcheck:debugtokens:delete\`) when you finish debugging.

Warning: This debug token is a secret and should not be shared or uploaded to source code.

Debug Token Guide: https://firebase.google.com/docs/app-check/web/debug-provider
Firebase CLI install instructions: https://firebase.google.com/docs/cli
`,console.log(s),Oi(n).catch(o=>U.warn(`Failed to persist debug token to IndexedDB. Error: ${o}`)),n}}function tt(){return me().enabled}async function nt(){let e=me();if(e.enabled&&e.token)return e.token.promise;throw Error(`
            Can't get debug token in production mode.
        `)}function Di(e){let t=q(),n=me();if(n.initialized=!0,typeof t.FIREBASE_APPCHECK_DEBUG_TOKEN!="string"&&t.FIREBASE_APPCHECK_DEBUG_TOKEN!==!0)return;n.enabled=!0;let s=new D;n.token=s,typeof t.FIREBASE_APPCHECK_DEBUG_TOKEN=="string"?s.resolve(t.FIREBASE_APPCHECK_DEBUG_TOKEN):s.resolve(ki(e))}var Ni={error:"UNKNOWN_ERROR"};function Li(e){return ne.encodeString(JSON.stringify(e),!1)}function Ee(e,t,{fromExchange:n}){var i;let s=g(e);s.deleted||(s.token=t,s.wasLastFailureWhenHiddenOrOffline=!1,n&&(s.allowRequestsAfter=void 0),wn(e,{token:t.token}),(i=s.tokenRefresher)==null||i.reschedule())}function gn(e){var t,n;if(e instanceof S&&(e.code==="appCheck/throttled"||e.code==="appCheck/initial-throttle")){let s=(t=e.customData)==null?void 0:t.allowRequestsAfter;return{httpStatus:Number((n=e.customData)==null?void 0:n.httpStatus),allowRequestsAfter:typeof s=="number"?s:void 0}}}function En(e){let t=gn(e);return t!==void 0&&(t.httpStatus===403||t.httpStatus===404)}function Pi(e,t){let{token:n}=g(e);wn(e,n&&A(n)?{token:n.token,internalError:t}:G(t))}function L(){return b.create("app-deleted")}function tn(e,t){let{app:n}=e,s=g(n),i=en(),r=new D,o=new AbortController,a=()=>{clearTimeout(c),s.inFlightExchange===u&&(s.inFlightExchange=void 0)},c=setTimeout(()=>{a(),r.reject(Q()),o.abort()},cn),l=()=>{a(),r.reject(L()),o.abort()},u={promise:r.promise.catch(d=>{var p,m;if(a(),!s.deleted){let E=gn(d);(E==null?void 0:E.allowRequestsAfter)!==void 0&&(s.allowRequestsAfter=E.allowRequestsAfter);let k=En(d);Pi(n,d),s.deleted||((u.onlineDuringExchange||i&&!en())&&!k&&!Z()&&((p=s.tokenRefresher)!=null&&p.isRunning())?(s.wasLastFailureWhenHiddenOrOffline=!1,s.tokenRefresher.start()):(E==null?void 0:E.allowRequestsAfter)!==void 0&&((m=s.tokenRefresher)==null||m.syncTimer(E.allowRequestsAfter+1)))}throw d}).finally(a),cancel:l};return s.inFlightExchange=u,(async()=>{try{let d=await t(o.signal);if(o.signal.aborted||s.deleted)return;a();let p=vi(n,d);if(Ee(n,d,{fromExchange:!0}),s.deleted){r.reject(L());return}let m=s.pendingWriteCancels??(s.pendingWriteCancels=new Set);m.add(l);try{await p}finally{m.delete(l)}if(o.signal.aborted||s.deleted){r.reject(L());return}r.resolve(d)}catch(d){r.reject(d)}})(),u.promise}async function _n(e,t=!1,n=!1){var c,l;let s=e.app;Xe(s);let i=g(s);if(i.deleted)return G(L());i.tokenRefresher&&he(e);let r=i.token,o;if(r&&!A(r)&&(i.token=void 0,r=void 0),!r&&!t){if(i.cachedTokenPromise)await i.cachedTokenPromise,r=i.token&&A(i.token)?i.token:void 0;else if(!i.inFlightExchange){let u=await et(s);if(i.deleted)return G(L());i.token&&A(i.token)?r=i.token:u&&A(u)&&(Ee(s,u,{fromExchange:!1}),r=u)}}if(i.deleted)return G(L());if(!t&&r&&A(r))return{token:r.token};try{let u=(c=i.inFlightExchange)==null?void 0:c.promise;if(!u)if(tt()){let d=await nt();if(i.deleted)return G(L());u=((l=i.inFlightExchange)==null?void 0:l.promise)??tn(e,p=>Ze(un(s,d),e.heartbeatServiceProvider,p))}else u=tn(e,d=>i.provider.getToken(!1,d));r=await u}catch(u){u.code==="appCheck/throttled"||u.code==="appCheck/initial-throttle"?U.warn(u.message):n&&!i.deleted&&U.error(u),o=u}if(i.deleted)return G(L());if(!o&&r)return{token:r.token};let a=i.token&&A(i.token)?i.token:r;return a&&A(a)?{token:a.token,internalError:o}:G(o)}async function Mi(e){let t=e.app;Xe(t);let{provider:n,deleted:s}=g(t);if(s)throw L();if(tt()){let i=await nt(),r=un(t,i);r.body.limited_use=!0;let{token:o}=await Ze(r,e.heartbeatServiceProvider);return{token:o}}else{let{token:i}=await n.getToken(!0);return{token:i}}}function bn(e,t,n,s){let{app:i}=e,r=g(i);if(r.deleted)return;let o={next:n,error:s,type:t};if(r.tokenObservers=[...r.tokenObservers,o],r.token&&A(r.token)){let a=r.token;Promise.resolve().then(()=>{r.deleted||!r.tokenObservers.includes(o)||(n({token:a.token}),he(e))}).catch(()=>{})}Promise.resolve(r.cachedTokenPromise).then(()=>he(e))}function yn(e,t){var i;let n=g(e),s=n.tokenObservers.filter(r=>r.next!==t);s.length===0&&((i=n.tokenRefresher)!=null&&i.isRunning())&&n.tokenRefresher.stop(),n.tokenObservers=s}function xi(e){let t=g(e.app);t.deleted||t.eventListenersCleanup||(t.eventListenersCleanup=wi(n=>{let s=g(e.app),i=(n==null?void 0:n.type)==="online"?"online":(n==null?void 0:n.type)==="visibilitychange"&&!Qe()?"visible":void 0;i==="online"&&s.inFlightExchange&&(s.inFlightExchange.onlineDuringExchange=!0),s.tokenRefresher&&he(e,{trigger:i})}))}function he(e,{trigger:t}={}){var r;let{app:n}=e,s=g(n);if(s.deleted)return;if(!(!!s.isTokenAutoRefreshEnabled&&s.tokenObservers.length>0)){(r=s.tokenRefresher)!=null&&r.isRunning()&&s.tokenRefresher.stop();return}if(s.tokenRefresher||(s.tokenRefresher=Ui(e)),Z()){s.tokenRefresher.isRunning()&&s.tokenRefresher.stop();return}s.tokenRefresher.isRunning()?t&&!s.inFlightExchange&&(t==="online"||s.wasLastFailureWhenHiddenOrOffline?(s.wasLastFailureWhenHiddenOrOffline=!1,s.tokenRefresher.start()):s.tokenRefresher.syncTimer()):(s.wasLastFailureWhenHiddenOrOffline=!1,s.tokenRefresher.start())}function Fi(e){var n,s,i;let t=g(e);if(t.deleted=!0,t.token=void 0,t.cachedTokenPromise=void 0,(n=t.eventListenersCleanup)==null||n.call(t),t.eventListenersCleanup=void 0,(s=t.tokenRefresher)!=null&&s.isRunning()&&t.tokenRefresher.stop(),t.tokenRefresher=void 0,(i=t.inFlightExchange)==null||i.cancel(),t.pendingWriteCancels){for(let r of[...t.pendingWriteCancels])r();t.pendingWriteCancels.clear()}}function je(e){let t=e.issuedAtTimeMillis+(e.expireTimeMillis-e.issuedAtTimeMillis)*.5+3e5,n=e.expireTimeMillis-300*1e3;return Math.min(t,n)}function Ui(e){let{app:t}=e;return new qe(async n=>{let s=g(t),i=()=>{var a;return s.deleted||!n()?!0:Z()?((a=s.tokenRefresher)==null||a.stop(),!0):!!(s.token&&A(s.token)&&je(s.token)>Date.now())};if(i())return;if(!s.inFlightExchange){if(s.cachedTokenPromise){if(await s.cachedTokenPromise,i())return}else{let a=s.token,c=await et(t);if(i())return;if(c&&A(c)){let l=je(c)>Date.now();if((!s.token||!A(s.token)||l&&s.token===a&&c.expireTimeMillis>s.token.expireTimeMillis)&&(Ee(t,c,{fromExchange:!1}),l||i()))return}}if(s.allowRequestsAfter!==void 0&&Date.now()<=s.allowRequestsAfter)return}let r=await _n(e,!0);if(s.deleted||!n())return;let o=r.error??r.internalError;if(o)throw o},n=>{let s=g(t);return Z()?(s.wasLastFailureWhenHiddenOrOffline=!1,!1):(s.wasLastFailureWhenHiddenOrOffline=En(n)?!1:Qe(),!0)},n=>{let s=g(t),i=s.allowRequestsAfter!==void 0?Math.max(0,s.allowRequestsAfter+1-Date.now()):0;if(n!==void 0)return Math.max(n,i);let r=s.token?Math.max(0,je(s.token)-Date.now()):0;return Math.max(i,r)},Zt.RETRIAL_MIN_WAIT,Zt.RETRIAL_MAX_WAIT)}function wn(e,t){let n=g(e).tokenObservers;for(let s of n)try{if(s.type==="EXTERNAL"&&t.error!=null)s.error(t.error);else{if(s.type==="INTERNAL"&&(t.error!=null||t.internalError!=null))continue;s.next(t)}}catch{}}function A(e){return e.expireTimeMillis-Date.now()>0}function G(e){return{token:Li(Ni),error:e}}var Ye=class{constructor(t,n){this.app=t,this.heartbeatServiceProvider=n}_delete(){let{tokenObservers:t}=g(this.app);for(let n of t)yn(this.app,n.next);return Fi(this.app),Promise.resolve()}};function Hi(e,t){return new Ye(e,t)}function Bi(e){return{getToken:t=>_n(e,t),getLimitedUseToken:()=>Mi(e),addTokenListener:t=>bn(e,"INTERNAL",t),removeTokenListener:t=>yn(e.app,t)}}var $i="@firebase/app-check",Gi="0.14.0";var Vi="https://www.google.com/recaptcha/api.js",Wi="https://www.google.com/recaptcha/enterprise.js",ji="https://www.gstatic.com/recaptcha/",Je=new WeakMap;function zi(e,t){return An(e,t,!0)}function An(e,t,n,s=!1){let i=new D;i.promise.catch(()=>{});let r=g(e);r.reCAPTCHAState={initialized:i,siteKey:t,isEnterprise:n,successCount:0,errorCount:0,initFailed:!1};let o,a,c,l=()=>{Je.delete(i),a&&c&&(a.removeEventListener("error",c),c=void 0)},u=E=>{var k;l(),((k=g(e).reCAPTCHAState)==null?void 0:k.initialized)===i&&(E&&(o==null||o.remove()),a==null||a.remove()),o=void 0,a=void 0,qi(e,i)};Je.set(i,()=>u(!0));let d=Ki(e),p=Ke(n);if(s?fe(p):!!p)nn(e,t,n,p,d,i,l,()=>u(!0));else{let E=n?Wi+"?render=explicit":Vi,k=new Set(Array.from(document.scripts));o=Xi(E,()=>{var At,Tt;if(((At=g(e).reCAPTCHAState)==null?void 0:At.initialized)!==i||(Tt=g(e).reCAPTCHAState)!=null&&Tt.initFailed){l();return}let j=Ke(n);if(!j){u(!0);return}fe(j)||(a=Array.from(document.scripts).find(Se=>!k.has(Se)&&Se!==o&&Se.src.startsWith(ji)),a&&(c=()=>{u(!0)},a.addEventListener("error",c,{once:!0}))),nn(e,t,n,j,d,i,l,()=>u(!0))},()=>{u(!1)})}return i.promise}function qi(e,t){let n=g(e).reCAPTCHAState;(n==null?void 0:n.initialized)===t&&(n.initFailed=!0),t.reject(b.create("recaptcha-error"))}function nn(e,t,n,s,i,r,o,a){s.ready(()=>{let c=g(e).reCAPTCHAState;if((c==null?void 0:c.initialized)!==r||c.initFailed)return;let l=fe(s)?s:Ke(n)??s;if(!fe(l)){a();return}try{Ji(e,t,l,i),o(),r.resolve(l)}catch(u){U.warn(`Failed to render reCAPTCHA widget: ${(u==null?void 0:u.message)||u}`),a()}})}function sn(e,t,n){return t?t.aborted?(e.catch(()=>{}),Promise.reject(Q())):new Promise((s,i)=>{let r=()=>{i(Q()),n==null||n()};t.addEventListener("abort",r,{once:!0}),e.then(o=>{t.removeEventListener("abort",r),s(o)},o=>{t.removeEventListener("abort",r),i(o)})}):e}function Ki(e){let t=`fire_app_check_${e.name}`;if(!document.getElementById(t)){let n=document.createElement("div");n.id=t,n.style.display="none",(document.body||document.documentElement).appendChild(n)}return t}async function Yi(e,t){Xe(e),X(t);let n=g(e).reCAPTCHAState;n.initFailed&&n.siteKey&&(An(e,n.siteKey,!!n.isEnterprise,!0).catch(()=>{}),n=g(e).reCAPTCHAState);let s=n.initialized,i=await sn(s.promise,t,()=>{var u;(u=Je.get(s))==null||u()});X(t);let r=g(e).reCAPTCHAState,o=r.successCount??0,a=r.errorCount??0,c=await sn(new Promise((u,d)=>{let p=g(e).reCAPTCHAState;i.ready(()=>{if(t!=null&&t.aborted){d(Q());return}try{i.execute(p.widgetId,{action:"fire_app_check"}).then(u,m=>{d(b.create("recaptcha-error"))})}catch{d(b.create("recaptcha-error"))}})}),t);X(t);let l=g(e).reCAPTCHAState;if(((l==null?void 0:l.successCount)??0)<=o||((l==null?void 0:l.errorCount)??0)!==a)throw l&&!l.hasWarnedOnRejectedToken&&(l.hasWarnedOnRejectedToken=!0,U.warn("reCAPTCHA did not report a successful attestation for this request; skipping the App Check token exchange.")),b.create("recaptcha-error");return l&&(l.hasWarnedOnRejectedToken=!1),c}function Ji(e,t,n,s){let i=n.render(s,{sitekey:t,size:"invisible",callback:()=>{let o=g(e).reCAPTCHAState;o&&(o.successCount=(o.successCount??0)+1)},"error-callback":()=>{let o=g(e).reCAPTCHAState;o&&(o.errorCount=(o.errorCount??0)+1)}}),r=g(e);r.reCAPTCHAState={...r.reCAPTCHAState,widgetId:i}}function Xi(e,t,n){let s=document.createElement("script");return Qt(s,e),s.onload=t,s.onerror=()=>{s.remove(),n()},document.head.appendChild(s),s}var pe=class e{constructor(t){this._siteKey=t,this._throttleData=null}async getToken(t=!1,n){var r,o;Zi(this._throttleData);let s=await Yi(this._app,n);X(n);let i;try{let a=Ai(this._app,s);t&&(a.body.limited_use=!0),i=await Ze(a,this._heartbeatServiceProvider,n)}catch(a){throw!(n!=null&&n.aborted)&&((r=a.code)!=null&&r.includes("fetch-status-error"))?(this._throttleData=Qi(Number((o=a.customData)==null?void 0:o.httpStatus),this._throttleData),b.create("initial-throttle",{time:ln(this._throttleData.allowRequestsAfter-Date.now()),httpStatus:this._throttleData.httpStatus,allowRequestsAfter:this._throttleData.allowRequestsAfter})):a}return n!=null&&n.aborted||(this._throttleData=null),i}initialize(t){this._app=t,this._heartbeatServiceProvider=J(t,"heartbeat"),zi(t,this._siteKey).catch(()=>{})}isEqual(t){return t instanceof e?this._siteKey===t._siteKey:!1}};function Qi(e,t){if(e===404||e===403)return{backoffCount:1,allowRequestsAfter:Date.now()+Ei,httpStatus:e};{let n=t?t.backoffCount:0,s=Nt(n,1e3,2);return{backoffCount:n+1,allowRequestsAfter:Date.now()+s,httpStatus:e}}}function Zi(e){if(e&&Date.now()-e.allowRequestsAfter<=0)throw b.create("throttled",{time:ln(e.allowRequestsAfter-Date.now()),httpStatus:e.httpStatus,allowRequestsAfter:e.allowRequestsAfter})}function Tn(e=le(),t){var i;e=ie(e);let n=J(e,"app-check");if(me().initialized||Di(e),tt()&&nt().then(r=>{console.log(`Firebase App Check debug token: ${r}`)}),n.isInitialized()){let r=n.getImmediate(),o=n.getOptions();if(o&&!!o.isTokenAutoRefreshEnabled==!!t.isTokenAutoRefreshEnabled&&((i=o.provider)!=null&&i.isEqual(t.provider)))return r;throw b.create("already-initialized",{appName:e.name})}er(e,t.provider,t.isTokenAutoRefreshEnabled);let s=n.initialize({options:t});return xi(s),g(e).isTokenAutoRefreshEnabled&&bn(s,"INTERNAL",()=>{}),s}function er(e,t,n=!1){let s=pi(e,{...on});s.activated=!0,s.provider=t;let i=et(e).then(r=>(!s.deleted&&!s.token&&r&&A(r)&&Ee(e,r,{fromExchange:!1}),r)).finally(()=>{s.cachedTokenPromise===i&&(s.cachedTokenPromise=void 0)});s.cachedTokenPromise=i,s.isTokenAutoRefreshEnabled=n&&e.automaticDataCollectionEnabled,!e.automaticDataCollectionEnabled&&n&&U.warn("`isTokenAutoRefreshEnabled` is true but `automaticDataCollectionEnabled` was set to false during `initializeApp()`. This blocks automatic token refresh."),s.provider.initialize(e)}var tr="app-check",rn="app-check-internal";function nr(){F(new T(tr,e=>{let t=e.getProvider("app").getImmediate(),n=e.getProvider("heartbeat");return Hi(t,n)},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider(rn).initialize()})),F(new T(rn,e=>{let t=e.getProvider("app-check").getImmediate();return Bi(t)},"PUBLIC").setInstantiationMode("EXPLICIT")),C($i,Gi)}nr();var Sn="@firebase/ai",at="3.2.0";var z="AI",sr="global",ir="firebasevertexai.googleapis.com",be="v1beta",Rn=at,rr="gl-js",or="hybrid",ar=180*1e3,cr="gemini-3.5-flash-lite";var h=class e extends S{constructor(t,n,s){let i=z,r=`${i}/${t}`,o=`${i}: ${n} (${r})`;super(t,o),this.code=t,this.customErrorData=s,Error.captureStackTrace&&Error.captureStackTrace(this,e),Object.setPrototypeOf(this,e.prototype),this.toString=()=>o}};var Cn=["user","model","function","system"];var Nn={HARM_SEVERITY_NEGLIGIBLE:"HARM_SEVERITY_NEGLIGIBLE",HARM_SEVERITY_LOW:"HARM_SEVERITY_LOW",HARM_SEVERITY_MEDIUM:"HARM_SEVERITY_MEDIUM",HARM_SEVERITY_HIGH:"HARM_SEVERITY_HIGH",HARM_SEVERITY_UNSUPPORTED:"HARM_SEVERITY_UNSUPPORTED"};var w={STOP:"STOP",MAX_TOKENS:"MAX_TOKENS",SAFETY:"SAFETY",RECITATION:"RECITATION",OTHER:"OTHER",BLOCKLIST:"BLOCKLIST",PROHIBITED_CONTENT:"PROHIBITED_CONTENT",SPII:"SPII",MALFORMED_FUNCTION_CALL:"MALFORMED_FUNCTION_CALL",IMAGE_SAFETY:"IMAGE_SAFETY",IMAGE_PROHIBITED_CONTENT:"IMAGE_PROHIBITED_CONTENT",IMAGE_OTHER:"IMAGE_OTHER",NO_IMAGE:"NO_IMAGE",IMAGE_RECITATION:"IMAGE_RECITATION",LANGUAGE:"LANGUAGE",UNEXPECTED_TOOL_CALL:"UNEXPECTED_TOOL_CALL",TOO_MANY_TOOL_CALLS:"TOO_MANY_TOOL_CALLS",MISSING_THOUGHT_SIGNATURE:"MISSING_THOUGHT_SIGNATURE",MALFORMED_RESPONSE:"MALFORMED_RESPONSE"};var I={PREFER_ON_DEVICE:"prefer_on_device",ONLY_ON_DEVICE:"only_on_device",ONLY_IN_CLOUD:"only_in_cloud",PREFER_IN_CLOUD:"prefer_in_cloud"},ct={ON_DEVICE:"on_device",IN_CLOUD:"in_cloud"};var f={ERROR:"error",REQUEST_ERROR:"request-error",RESPONSE_ERROR:"response-error",FETCH_ERROR:"fetch-error",SESSION_CLOSED:"session-closed",INVALID_CONTENT:"invalid-content",API_NOT_ENABLED:"api-not-enabled",ALREADY_INITIALIZED:"already-initialized",INVALID_SCHEMA:"invalid-schema",NO_API_KEY:"no-api-key",NO_APP_ID:"no-app-id",NO_MODEL:"no-model",NO_PROJECT_ID:"no-project-id",PARSE_FAILED:"parse-failed",UNSUPPORTED:"unsupported",DEVICE_MODEL_NOT_INITIALIZED:"device-model-not-initialized"};var P={AGENT_PLATFORM:"AGENT_PLATFORM",GOOGLE_AI:"GOOGLE_AI"};var ye=class{constructor(t){this.backendType=t}},W=class extends ye{constructor(){super(P.GOOGLE_AI)}_getModelPath(t,n){return`/${be}/projects/${t}/${n}`}_getTemplatePath(t,n){return`/${be}/projects/${t}/templates/${n}`}},we=class extends ye{constructor(t){super(P.AGENT_PLATFORM),this.location=sr,t&&(this.location=t)}_getModelPath(t,n){return`/${be}/projects/${t}/locations/${this.location}/${n}`}_getTemplatePath(t,n){return`/${be}/projects/${t}/locations/${this.location}/templates/${n}`}};function lr(e){if(e instanceof W)return`${z}/googleai`;if(e instanceof we)return`${z}/agentplatform/${e.location}`;throw new h(f.ERROR,`Invalid backend: ${JSON.stringify(e.backendType)}`)}function ur(e){let t=e.split("/");if(t[0]!==z)throw new h(f.ERROR,`Invalid instance identifier, unknown prefix '${t[0]}'`);switch(t[1]){case"agentplatform":let s=t[2];if(!s)throw new h(f.ERROR,`Invalid instance identifier, unknown location '${e}'`);return new we(s);case"googleai":return new W;default:throw new h(f.ERROR,`Invalid instance identifier string: '${e}'`)}}var y=new x("@firebase/ai"),H;(function(e){e.UNAVAILABLE="unavailable",e.DOWNLOADABLE="downloadable",e.DOWNLOADING="downloading",e.AVAILABLE="available"})(H||(H={}));var Ln={type:"text",languages:["en"]},st=[Ln,{type:"image"}],it=[Ln],Ae=class e{constructor(t,n,s){this.languageModelProvider=t,this.mode=n,this.downloadPromise=null,this.downloadRequested=!1,this.onDeviceParams={createOptions:{expectedInputs:st,expectedOutputs:it}},s&&(this.onDeviceParams=s,this.onDeviceParams.createOptions?(this.onDeviceParams.createOptions.expectedInputs||(this.onDeviceParams.createOptions.expectedInputs=st),this.onDeviceParams.createOptions.expectedOutputs||(this.onDeviceParams.createOptions.expectedOutputs=it)):this.onDeviceParams.createOptions={expectedInputs:st,expectedOutputs:it})}async isAvailable(t){return await this.getOnDeviceStatus(t)==="available"}async getOnDeviceStatus(t,n={}){var i;let s=await((i=this.languageModelProvider)==null?void 0:i.availability(this.onDeviceParams.createOptions));if(s===H.DOWNLOADABLE||s===H.DOWNLOADING){if(!this.downloadRequested)return y.debug("On-device model needs to be downloaded, but initializeDeviceModel() has not been called."),"not-initialized";if(this.downloadPromise){if(!n.waitForDownload)return"download-in-progress";y.debug("Waiting for download of LanguageModel to complete.");try{await this.downloadPromise}catch(r){throw new h(f.ERROR,r.message)}}}else if(s!==H.AVAILABLE)return y.debug(`On-device inference unavailable because availability is "${s}".`),"unavailable";return e.isOnDeviceRequest(t)?"available":(y.debug("On-device inference unavailable because request is incompatible."),"request-not-supported")}async generateContent(t){let n=await this.createSession(),s=await Promise.all(t.contents.map(e.toLanguageModelMessage)),i=await n.prompt(s,this.onDeviceParams.promptOptions);return e.toResponse(i)}async generateContentStream(t){let n=await this.createSession(),s=await Promise.all(t.contents.map(e.toLanguageModelMessage)),i=n.promptStreaming(s,this.onDeviceParams.promptOptions);return e.toStreamResponse(i)}async countTokens(t){throw new h(f.REQUEST_ERROR,"Count Tokens is not yet available for on-device model.")}static isOnDeviceRequest(t){if(t.contents.length===0)return y.debug("Empty prompt rejected for on-device inference."),!1;for(let n of t.contents){if(n.parts.some(s=>"functionResponse"in s))return y.debug("Content with a function response part rejected for on-device inference."),!1;for(let s of n.parts)if("inlineData"in s&&s.inlineData&&e.SUPPORTED_MIME_TYPES.indexOf(s.inlineData.mimeType)===-1)return y.debug(`Unsupported mime type "${s.inlineData.mimeType}" rejected for on-device inference.`),!1}return!0}async downloadIfAvailable(t){var s;let n=await((s=this.languageModelProvider)==null?void 0:s.availability(this.onDeviceParams.createOptions));return(n===H.DOWNLOADABLE||n===H.DOWNLOADING)&&this.download(t),n}download(t){var i;if(this.downloadPromise)return;let n={...this.onDeviceParams.createOptions};n&&!n.monitor&&t&&(n.monitor=r=>{r.addEventListener("downloadprogress",o=>{t(o.loaded)})}),this.downloadRequested=!0;let s=(i=this.languageModelProvider)==null?void 0:i.create(n);s==null||s.catch(()=>{this.downloadRequested=!1}),this.downloadPromise=(s==null?void 0:s.finally(()=>{this.downloadPromise=null}))??null}static async toLanguageModelMessage(t){let n=await Promise.all(t.parts.map(e.toLanguageModelMessageContent));return{role:e.toLanguageModelMessageRole(t.role),content:n}}static async toLanguageModelMessageContent(t){if("text"in t&&typeof t.text=="string")return{type:"text",value:t.text};if("inlineData"in t&&t.inlineData){let s=await(await fetch(`data:${t.inlineData.mimeType};base64,${t.inlineData.data}`)).blob();return{type:"image",value:await createImageBitmap(s)}}throw new h(f.REQUEST_ERROR,"Processing of this Part type is not currently supported.")}static toLanguageModelMessageRole(t){return t==="model"?"assistant":"user"}async createSession(){if(!this.languageModelProvider)throw new h(f.UNSUPPORTED,"Chrome AI requested for unsupported browser version.");let t=await this.languageModelProvider.create(this.onDeviceParams.createOptions);return this.oldSession&&this.oldSession.destroy(),this.oldSession=t,t}static toResponse(t){return{json:async()=>({candidates:[{content:{parts:[{text:t}]}}]})}}static toStreamResponse(t){let n=new TextEncoder;return{body:t.pipeThrough(new TransformStream({transform(s,i){let r=JSON.stringify({candidates:[{content:{role:"model",parts:[{text:s}]}}]});i.enqueue(n.encode(`data: ${r}

`))}}))}}};Ae.SUPPORTED_MIME_TYPES=["image/jpeg","image/png"];function dr(e,t,n){let i=(t||q()).LanguageModel;if(i&&e)return new Ae(i,e,n)}var lt=class{constructor(t,n,s,i,r){this.app=t,this.backend=n,this._authProvider=s,this._appCheckProvider=i,this.chromeAdapterFactory=r,this._auth=null,this._appCheck=null}get auth(){return!this._auth&&this._authProvider&&(this._auth=this._authProvider.getImmediate({optional:!0})),this._auth}get appCheck(){return!this._appCheck&&this._appCheckProvider&&(this._appCheck=this._appCheckProvider.getImmediate({optional:!0})),this._appCheck}_delete(){return Promise.resolve()}set options(t){this._options=t}get options(){return this._options}};function fr(e,{instanceIdentifier:t}){if(!t)throw new h(f.ERROR,"AIService instance identifier is undefined.");let n=ur(t),s=e.getProvider("app").getImmediate(),i=e.getProvider("auth-internal"),r=e.getProvider("app-check-internal");return new lt(s,n,i,r,dr)}function hr(e){var n,s,i,r,o,a;if((s=(n=e.app)==null?void 0:n.options)!=null&&s.apiKey)if((r=(i=e.app)==null?void 0:i.options)!=null&&r.projectId){if(!((a=(o=e.app)==null?void 0:o.options)!=null&&a.appId))throw new h(f.NO_APP_ID,'The "appId" field is empty in the local Firebase config. Firebase AI requires this field to contain a valid app ID.')}else throw new h(f.NO_PROJECT_ID,'The "projectId" field is empty in the local Firebase config. Firebase AI requires this field to contain a valid project ID.');else throw new h(f.NO_API_KEY,'The "apiKey" field is empty in the local Firebase config. Firebase AI requires this field to contain a valid API key.');let t={apiKey:e.app.options.apiKey,project:e.app.options.projectId,appId:e.app.options.appId,automaticDataCollectionEnabled:e.app.automaticDataCollectionEnabled,backend:e.backend};if(qt(e.app)&&e.app.settings.appCheckToken){let c=e.app.settings.appCheckToken;t.getAppCheckToken=()=>Promise.resolve({token:c})}else t.getAppCheckToken=async()=>{var l;let c=e.appCheck;if(c)return(l=e.options)!=null&&l.useLimitedUseAppCheckTokens?c.getLimitedUseToken():c.getToken()};return t.getAuthToken=async()=>{let c=e.auth;return c?c.getToken():null},t}var ut=class e{constructor(t,n){this._apiSettings=hr(t),this.model=e.normalizeModelName(n,this._apiSettings.backend.backendType)}static normalizeModelName(t,n){return n===P.GOOGLE_AI?e.normalizeGoogleAIModelName(t):e.normalizeVertexAIModelName(t)}static normalizeGoogleAIModelName(t){return`models/${t}`}static normalizeVertexAIModelName(t){let n;return t.includes("/")?t.startsWith("models/")?n=`publishers/google/${t}`:n=t:n=`publishers/google/models/${t}`,n}};var pr="Timeout has expired.",rt="AbortError",dt=class{constructor(t){this.params=t}toString(){let t=new URL(this.baseUrl);return t.pathname=this.pathname,t.search=this.queryParams.toString(),t.toString()}get pathname(){return this.params.templateId?`${this.params.apiSettings.backend._getTemplatePath(this.params.apiSettings.project,this.params.templateId)}:${this.params.task}`:`${this.params.apiSettings.backend._getModelPath(this.params.apiSettings.project,this.params.model)}:${this.params.task}`}get baseUrl(){var t;return((t=this.params.singleRequestOptions)==null?void 0:t.baseUrl)??`https://${ir}`}get queryParams(){let t=new URLSearchParams;return this.params.stream&&t.set("alt","sse"),t}};function mr(e){let t=[];return t.push(`${rr}/${Rn}`),t.push(`fire/${Rn}`),(e.params.apiSettings.inferenceMode===I.PREFER_ON_DEVICE||e.params.apiSettings.inferenceMode===I.PREFER_IN_CLOUD)&&t.push(or),t.join(" ")}async function gr(e){let t=new Headers;if(t.append("Content-Type","application/json"),t.append("x-goog-api-client",mr(e)),t.append("x-goog-api-key",e.params.apiSettings.apiKey),e.params.apiSettings.automaticDataCollectionEnabled&&t.append("X-Firebase-Appid",e.params.apiSettings.appId),e.params.apiSettings.getAppCheckToken){let n=await e.params.apiSettings.getAppCheckToken();n&&(t.append("X-Firebase-AppCheck",n.token),n.error&&y.warn(`Unable to obtain a valid App Check token: ${n.error.message}`))}if(e.params.apiSettings.getAuthToken){let n=await e.params.apiSettings.getAuthToken();n&&t.append("Authorization",`Firebase ${n.accessToken}`)}return t}async function gt(e,t){var l,u;let n=new dt(e),s,i=(l=e.singleRequestOptions)==null?void 0:l.signal,r=((u=e.singleRequestOptions)==null?void 0:u.timeout)!=null&&e.singleRequestOptions.timeout>=0?e.singleRequestOptions.timeout:ar,o=new AbortController,a=setTimeout(()=>{o.abort(new DOMException(pr,rt)),y.debug(`Aborting request to ${n} due to timeout (${r}ms)`)},r),c=AbortSignal.any(i?[i,o.signal]:[o.signal]);if(i&&i.aborted)throw clearTimeout(a),new DOMException(i.reason??"Aborted externally before fetch",rt);try{let d={method:"POST",headers:await gr(n),signal:c,body:t};if(s=await fetch(n.toString(),d),!s.ok){let p="",m;try{let E=await s.json();p=E.error.message,E.error.details&&(p+=` ${JSON.stringify(E.error.details)}`,m=E.error.details)}catch{}throw s.status===403&&m&&m.some(E=>E.reason==="SERVICE_DISABLED")&&m.some(E=>{var k,j;return(j=(k=E.links)==null?void 0:k[0])==null?void 0:j.description.includes("Google developers console API activation")})?new h(f.API_NOT_ENABLED,`The Firebase AI SDK requires the Firebase AI API ('firebasevertexai.googleapis.com') to be enabled in your Firebase project. Enable this API by visiting the Firebase Console at https://console.firebase.google.com/project/${n.params.apiSettings.project}/ailogic/ and clicking "Get started". If you enabled this API recently, wait a few minutes for the action to propagate to our systems and then retry.`,{status:s.status,statusText:s.statusText,errorDetails:m}):new h(f.FETCH_ERROR,`Error fetching from ${n}: [${s.status} ${s.statusText}] ${p}`,{status:s.status,statusText:s.statusText,errorDetails:m})}}catch(d){let p=d;throw d.code!==f.FETCH_ERROR&&d.code!==f.API_NOT_ENABLED&&d instanceof Error&&d.name!==rt&&(p=new h(f.ERROR,`Error fetching from ${n.toString()}: ${d.message}`),p.stack=d.stack),p}finally{clearTimeout(a)}return s}function _e(e){if(e.candidates&&e.candidates.length>0){if(e.candidates.length>1&&y.warn(`This response had ${e.candidates.length} candidates. Returning text from the first candidate only. Access response.candidates directly to use the other candidates.`),Mn(e.candidates[0]))throw new h(f.RESPONSE_ERROR,`Response error: ${V(e)}. Response body stored in error.response`,{response:e});return!0}else return!1}function v(e){return"type"in e&&e.type?e:e.text!==void 0?{...e,type:"text"}:e.inlineData!==void 0?{...e,type:"inlineData"}:e.functionCall!==void 0?{...e,type:"functionCall"}:e.functionResponse!==void 0?{...e,type:"functionResponse"}:e.fileData!==void 0?{...e,type:"fileData"}:e.executableCode!==void 0?{...e,type:"executableCode"}:e.codeExecutionResult!==void 0?{...e,type:"codeExecutionResult"}:e}function Te(e,t=ct.IN_CLOUD){var s,i;if((s=e.candidates)!=null&&s[0]&&!e.candidates[0].hasOwnProperty("index")&&(e.candidates[0].index=0),e.candidates)for(let r of e.candidates)(i=r.content)!=null&&i.parts&&(r.content.parts=r.content.parts.map(v));let n=Er(e);return n.inferenceSource=t,n}function Er(e){return e.text=()=>{if(_e(e))return On(e,t=>!("thought"in t&&t.thought));if(e.promptFeedback)throw new h(f.RESPONSE_ERROR,`Text not available. ${V(e)}`,{response:e});return""},e.thoughtSummary=()=>{if(_e(e)){let t=On(e,n=>!!("thought"in n&&n.thought));return t===""?void 0:t}else if(e.promptFeedback)throw new h(f.RESPONSE_ERROR,`Thought summary not available. ${V(e)}`,{response:e})},e.inlineDataParts=()=>{if(_e(e))return _r(e);if(e.promptFeedback)throw new h(f.RESPONSE_ERROR,`Data not available. ${V(e)}`,{response:e})},e.functionCalls=()=>{if(_e(e))return Pn(e);if(e.promptFeedback)throw new h(f.RESPONSE_ERROR,`Function call not available. ${V(e)}`,{response:e})},e}function On(e,t){var s,i,r,o;let n=[];if((i=(s=e.candidates)==null?void 0:s[0].content)!=null&&i.parts)for(let a of(o=(r=e.candidates)==null?void 0:r[0].content)==null?void 0:o.parts){let c=v(a);c.type==="text"&&t(c)&&n.push(c.text)}return n.length>0?n.join(""):""}function Pn(e){var n,s,i,r;if(!e)return;let t=[];if((s=(n=e.candidates)==null?void 0:n[0].content)!=null&&s.parts)for(let o of(r=(i=e.candidates)==null?void 0:i[0].content)==null?void 0:r.parts){let a=v(o);a.type==="functionCall"&&t.push(a.functionCall)}if(t.length>0)return t}function _r(e){var n,s,i,r;let t=[];if((s=(n=e.candidates)==null?void 0:n[0].content)!=null&&s.parts)for(let o of(r=(i=e.candidates)==null?void 0:i[0].content)==null?void 0:r.parts){let a=v(o);a.type==="inlineData"&&t.push(a)}if(t.length>0)return t}var br=[w.RECITATION,w.SAFETY,w.BLOCKLIST,w.PROHIBITED_CONTENT,w.SPII,w.MALFORMED_FUNCTION_CALL,w.IMAGE_SAFETY,w.IMAGE_PROHIBITED_CONTENT,w.IMAGE_OTHER,w.NO_IMAGE,w.IMAGE_RECITATION,w.LANGUAGE,w.UNEXPECTED_TOOL_CALL,w.TOO_MANY_TOOL_CALLS,w.MISSING_THOUGHT_SIGNATURE,w.MALFORMED_RESPONSE];function Mn(e){return!!e.finishReason&&br.some(t=>t===e.finishReason)}function V(e){var n,s,i;let t="";if((!e.candidates||e.candidates.length===0)&&e.promptFeedback)t+="Response was blocked",(n=e.promptFeedback)!=null&&n.blockReason&&(t+=` due to ${e.promptFeedback.blockReason}`),(s=e.promptFeedback)!=null&&s.blockReasonMessage&&(t+=`: ${e.promptFeedback.blockReasonMessage}`);else if((i=e.candidates)!=null&&i[0]){let r=e.candidates[0];Mn(r)&&(t+=`Candidate was blocked due to ${r.finishReason}`,r.finishMessage&&(t+=`: ${r.finishMessage}`))}return t}function Et(e){if(e!=null){if(typeof e=="string")return{role:"system",parts:[{type:"text",text:e}]};if(e.type==="text"||"text"in e&&typeof e.text=="string")return{role:"system",parts:[M(v(e))]};if(e.parts){let t=e.parts.map(n=>M(v(n)));return e.role?{...e,parts:t}:{role:"system",parts:t}}}}function te(e){let t=[];if(typeof e=="string")t=[{type:"text",text:e}];else for(let n of e)typeof n=="string"?t.push({type:"text",text:n}):t.push(M(v(n)));return yr(t)}function yr(e){let t={role:"user",parts:[]},n=!1,s=!1;for(let i of e)i.type==="functionResponse"||"functionResponse"in i?s=!0:n=!0,t.parts.push(i);if(n&&s)throw new h(f.INVALID_CONTENT,"Within a single message, FunctionResponse cannot be mixed with other type of Part in the request for sending chat message.");if(!n&&!s)throw new h(f.INVALID_CONTENT,"No Content is provided for sending chat message.");return t}function ot(e){let t;if(e.contents){let n=e;t={...n,contents:n.contents.map(s=>({...s,parts:s.parts?s.parts.map(v):[]}))}}else t={contents:[te(e)]};return e.systemInstruction&&(t.systemInstruction=Et(e.systemInstruction)),t}function wr(e){return e.parts&&Array.isArray(e.parts)?{...e,parts:e.parts.map(_t)}:e}function _t(e){let t;if("type"in e){let{type:n,...s}=e;t=s}else t=e;return t.functionResponse&&(t={...t,functionResponse:wr(t.functionResponse)}),t}function bt(e){return e.parts?{...e,parts:e.parts.map(_t)}:e}function xn(e){return e==null||typeof e=="string"?e:"parts"in e&&Array.isArray(e.parts)?bt(e):_t(e)}function Fn(e){let t={...e};return t.contents&&(t.contents=t.contents.map(bt)),t.systemInstruction&&(t.systemInstruction=xn(t.systemInstruction)),t}function Ar(e){let t={...e};return t.contents&&(t.contents=t.contents.map(bt)),t.systemInstruction&&(t.systemInstruction=xn(t.systemInstruction)),t}function Un(e){var t,n;if((t=e.safetySettings)==null||t.forEach(s=>{if(s.method)throw new h(f.UNSUPPORTED,"SafetySetting.method is not supported in the the Gemini Developer API. Please remove this property.")}),(n=e.generationConfig)!=null&&n.topK){let s=Math.round(e.generationConfig.topK);s!==e.generationConfig.topK&&(y.warn("topK in GenerationConfig has been rounded to the nearest integer to match the format for requests to the Gemini Developer API."),e.generationConfig.topK=s)}return e}function yt(e){return{candidates:e.candidates?Sr(e.candidates):void 0,promptFeedback:e.promptFeedback?Rr(e.promptFeedback):void 0,usageMetadata:e.usageMetadata}}function Tr(e,t){return{generateContentRequest:{model:t,...e}}}function Sr(e){let t=[],n;return t&&e.forEach(s=>{var o,a;let i;if(s.citationMetadata&&(i={citations:s.citationMetadata.citationSources}),s.safetyRatings&&(n=s.safetyRatings.map(c=>({...c,severity:c.severity??Nn.HARM_SEVERITY_UNSUPPORTED,probabilityScore:c.probabilityScore??0,severityScore:c.severityScore??0}))),(a=(o=s.content)==null?void 0:o.parts)!=null&&a.some(c=>"videoMetadata"in c&&c.videoMetadata))throw new h(f.UNSUPPORTED,"Part.videoMetadata is not supported in the Gemini Developer API. Please remove this property.");let r={index:s.index,content:s.content,finishReason:s.finishReason,finishMessage:s.finishMessage,safetyRatings:n,citationMetadata:i,groundingMetadata:s.groundingMetadata,urlContextMetadata:s.urlContextMetadata};t.push(r)}),t}function Rr(e){let t=[];return(e.safetyRatings??[]).forEach(s=>{t.push({category:s.category,probability:s.probability,severity:s.severity??Nn.HARM_SEVERITY_UNSUPPORTED,probabilityScore:s.probabilityScore??0,severityScore:s.severityScore??0,blocked:s.blocked})}),{blockReason:e.blockReason,safetyRatings:t,blockReasonMessage:e.blockReasonMessage}}var In=/^data\: (.*)(?:\n\n|\r\r|\r\n\r\n)/;async function Cr(e,t,n){let s=e.body.pipeThrough(new TextDecoderStream("utf8",{fatal:!0})),i=kr(s),[r,o]=i.tee(),{response:a,firstValue:c}=await Or(o,t,n);return{stream:vr(r,t,n),response:a,firstValue:c}}async function Or(e,t,n){let[s,i]=e.tee(),r=s.getReader(),{value:o}=await r.read();return{firstValue:o,response:Ir(i,t,n)}}async function Ir(e,t,n){let s=[],i=e.getReader();for(;;){let{done:r,value:o}=await i.read();if(r){let a=Dr(s);return t.backend.backendType===P.GOOGLE_AI&&(a=yt(a)),Te(a,n)}s.push(o)}}async function*vr(e,t,n){var i,r;let s=e.getReader();for(;;){let{value:o,done:a}=await s.read();if(a)break;let c;t.backend.backendType===P.GOOGLE_AI?c=Te(yt(o),n):c=Te(o,n);let l=(i=c.candidates)==null?void 0:i[0];!((r=l==null?void 0:l.content)!=null&&r.parts)&&!(l!=null&&l.finishReason)&&!(l!=null&&l.citationMetadata)&&!(l!=null&&l.urlContextMetadata)||(yield c)}}function kr(e){let t=e.getReader();return new ReadableStream({start(s){let i="";return r();function r(){return t.read().then(({value:o,done:a})=>{if(a){if(i.trim()){s.error(new h(f.PARSE_FAILED,"Failed to parse stream"));return}s.close();return}i+=o;let c=i.match(In),l;for(;c;){try{l=JSON.parse(c[1])}catch{s.error(new h(f.PARSE_FAILED,`Error parsing JSON response: "${c[1]}`));return}s.enqueue(l),i=i.substring(c[0].length),c=i.match(In)}return r()})}}})}function Dr(e){let t=e[e.length-1],n={promptFeedback:t==null?void 0:t.promptFeedback};for(let s of e)if(s.usageMetadata&&(n.usageMetadata={...n.usageMetadata,...s.usageMetadata}),s.candidates)for(let i of s.candidates){let r=i.index||0;n.candidates||(n.candidates=[]),n.candidates[r]||(n.candidates[r]={index:i.index}),n.candidates[r].citationMetadata=i.citationMetadata,n.candidates[r].finishReason=i.finishReason,n.candidates[r].finishMessage=i.finishMessage,n.candidates[r].safetyRatings=i.safetyRatings,n.candidates[r].groundingMetadata=i.groundingMetadata;let o=i.urlContextMetadata;if(typeof o=="object"&&o!==null&&Object.keys(o).length>0&&(n.candidates[r].urlContextMetadata=o),i.content){if(!i.content.parts)continue;n.candidates[r].content||(n.candidates[r].content={role:i.content.role||"user",parts:[]});for(let a of i.content.parts){if("text"in a&&a.text==="")continue;if(Object.keys(a).length===0)throw new h(f.INVALID_CONTENT,"Part should have at least one property, but there are none. This is likely caused by a malformed response from the backend.");let c=v({...a});Object.keys(c).length>0&&n.candidates[r].content.parts.push(c)}}}return n}var Nr=[f.FETCH_ERROR,f.ERROR,f.API_NOT_ENABLED];function ft(){return new h(f.API_NOT_ENABLED,"Local LanguageModel API not available in this environment.")}async function Hn(e,t,n,s,i){let r=async()=>({response:await s(),inferenceSource:ct.ON_DEVICE}),o=async()=>({response:await i(),inferenceSource:ct.IN_CLOUD}),a=async()=>n?n.isAvailable(e):!1;switch(t){case void 0:case I.ONLY_IN_CLOUD:return o();case I.ONLY_ON_DEVICE:{let c=n?await n.getOnDeviceStatus(e,{waitForDownload:!0}):"unavailable";switch(c){case"available":case"request-not-supported":return r();case"not-initialized":throw new h(f.DEVICE_MODEL_NOT_INITIALIZED,"The on-device model has not been downloaded. Call initializeDeviceModel() after a user interaction to start the download before making on-device requests.");case"unavailable":throw ft();case"download-in-progress":throw new h(f.ERROR,"On-device model download is still in progress.");default:{let l=c;throw new h(f.ERROR,`Unexpected on-device status: ${l}`)}}}case I.PREFER_ON_DEVICE:return await a()?r():o();case I.PREFER_IN_CLOUD:try{return await o()}catch(c){if(c instanceof h&&Nr.includes(c.code)&&await a())return r();throw c}default:throw new h(f.ERROR,`Unexpected inference mode: ${t}`)}}async function Lr(e,t,n,s){return n=Fn(n),e.backend.backendType===P.GOOGLE_AI&&(n=Un(n)),gt({task:"streamGenerateContent",model:t,apiSettings:e,stream:!0,singleRequestOptions:s},JSON.stringify(n))}async function Bn(e,t,n,s,i){let r=await Hn(n,e.inferenceMode,s,()=>s.generateContentStream(n),()=>Lr(e,t,n,i));return Cr(r.response,e,r.inferenceSource)}async function Pr(e,t,n,s){return n=Fn(n),e.backend.backendType===P.GOOGLE_AI&&(n=Un(n)),gt({model:t,task:"generateContent",apiSettings:e,stream:!1,singleRequestOptions:s},JSON.stringify(n))}async function $n(e,t,n,s,i){let r=await Hn(n,e.inferenceMode,s,()=>s.generateContent(n),()=>Pr(e,t,n,i)),o=await Mr(r.response,e);return{response:Te(o,r.inferenceSource)}}async function Mr(e,t){let n=await e.json();return t.backend.backendType===P.GOOGLE_AI?yt(n):n}var vn="SILENT_ERROR",kn=10,ht=class{constructor(t,n,s){this.params=n,this.requestOptions=s,this._history=[],this._sendPromise=Promise.resolve(),this._apiSettings=t}async getHistory(){return await this._sendPromise,M(this._history).map(t=>({...t,parts:t.parts?t.parts.map(v):[]}))}async _sendMessage(t,n){let s={};await this._sendPromise;let i=[];return this._sendPromise=this._sendPromise.then(async()=>{var c,l,u;let r,o=0,a=((c=this.requestOptions)==null?void 0:c.maxSequentialFunctionCalls)??kn;do{let d;if(r){o++;let E=await this._callFunctionsAsNeeded(r);d=te(E)}else d=te(t);let p=this._formatRequest(d,[...i]);i.push(d);let m=await this._callGenerateContent(p,n);if(m)if(s=m,r=this._getCallableFunctionCalls(m.response),m.response.candidates&&m.response.candidates.length>0){let E={parts:((l=m.response.candidates)==null?void 0:l[0].content.parts)||[],role:((u=m.response.candidates)==null?void 0:u[0].content.role)||"model"};i.push(M(E))}else{let E=V(m.response);E&&y.warn(`sendMessage() was unsuccessful. ${E}. Inspect response object for details.`)}else r=void 0}while(r&&o<a);r&&o>=a&&y.warn(`Automatic function calling exceeded the limit of ${a} function calls. Returning last model response.`)}),await this._sendPromise,this._history=this._history.concat(i),s}async _sendMessageStream(t,n){await this._sendPromise;let s=[],r=(async()=>{var u;let o,a=0,c=((u=this.requestOptions)==null?void 0:u.maxSequentialFunctionCalls)??kn,l;do{let d;if(o){a++;let m=await this._callFunctionsAsNeeded(o);d=te(m)}else d=te(t);let p=this._formatRequest(d,[...s]);if(s.push(d),l=await this._callGenerateContentStream(p,n),o=this._getCallableFunctionCalls(l.firstValue),o&&l.firstValue&&l.firstValue.candidates&&l.firstValue.candidates.length>0){let m={...l.firstValue.candidates[0].content};m.role||(m.role="model"),s.push(m)}}while(o&&a<c);return o&&a>=c&&y.warn(`Automatic function calling exceeded the limit of ${c} function calls. Returning last model response.`),{stream:l.stream,response:l.response}})();return this._sendPromise=this._sendPromise.then(async()=>r).catch(o=>{throw new Error(vn)}).then(o=>o.response).then(o=>{if(o.candidates&&o.candidates.length>0){this._history=this._history.concat(s);let a={...o.candidates[0].content};a.role||(a.role="model"),this._history.push(M(a))}else{let a=V(o);a&&y.warn(`sendMessageStream() was unsuccessful. ${a}. Inspect response object for details.`)}}).catch(o=>{o.message!==vn&&o.name!=="AbortError"&&y.error(o)}),r}_getCallableFunctionCalls(t){var i,r,o;let n=(r=(i=this.params)==null?void 0:i.tools)==null?void 0:r.find(a=>a.functionDeclarations);if(!(n!=null&&n.functionDeclarations))return;let s=Pn(t);if(s){for(let a of s)if(!((o=n.functionDeclarations)==null?void 0:o.some(l=>l.name===a.name&&typeof l.functionReference=="function")))return;return s}}async _callFunctionsAsNeeded(t){var r,o;let n=[],s=[],i=(o=(r=this.params)==null?void 0:r.tools)==null?void 0:o.find(a=>a.functionDeclarations);if(i&&i.functionDeclarations){for(let c of t){let l=i.functionDeclarations.find(u=>u.name===c.name);if(l!=null&&l.functionReference){let u=Promise.resolve(l.functionReference(c.args)).catch(d=>{let p=new h(f.ERROR,`Error in user-defined function "${l.name}": ${d.message}`);throw p.stack=d.stack,p});n.push({name:c.name,id:c.id,results:u}),s.push(u)}}await Promise.all(s);let a=[];for(let{name:c,id:l,results:u}of n){let d={name:c,response:await u};l&&(d.id=l),a.push({type:"functionResponse",functionResponse:d})}return a}else throw new h(f.REQUEST_ERROR,'No function declarations were provided in "tools".')}};var xr=["text","inlineData","functionCall","functionResponse","thought","thoughtSignature"],Fr={user:["text","inlineData","functionResponse"],function:["functionResponse"],model:["text","functionCall","thought","thoughtSignature"],system:["text"]},Dn={user:["model"],function:["model"],model:["user","function"],system:[]};function Ur(e){let t=null;for(let n of e){let{role:s,parts:i}=n;if(!t&&s!=="user")throw new h(f.INVALID_CONTENT,`First Content should be with role 'user', got ${s}`);if(!Cn.includes(s))throw new h(f.INVALID_CONTENT,`Each item should include role field. Got ${s} but valid roles are: ${JSON.stringify(Cn)}`);if(!Array.isArray(i))throw new h(f.INVALID_CONTENT,"Content should have 'parts' property with an array of Parts");if(i.length===0)throw new h(f.INVALID_CONTENT,"Each Content should have at least one part");let r={text:0,inlineData:0,functionCall:0,functionResponse:0,thought:0,thoughtSignature:0,fileData:0,executableCode:0,codeExecutionResult:0};for(let a of i){if(a.type)r[a.type]+=1;else for(let c of["text","inlineData","functionCall","functionResponse","fileData","executableCode","codeExecutionResult"])c in a&&(r[c]+=1);"thought"in a&&a.thought&&(r.thought+=1),"thoughtSignature"in a&&a.thoughtSignature&&(r.thoughtSignature+=1)}let o=Fr[s];for(let a of xr)if(!o.includes(a)&&r[a]>0)throw new h(f.INVALID_CONTENT,`Content with role '${s}' can't contain '${a}' part`);if(t&&!Dn[s].includes(t.role))throw new h(f.INVALID_CONTENT,`Content with role '${s}' can't follow '${t.role}'. Valid previous roles: ${JSON.stringify(Dn)}`);t=n}}var pt=class extends ht{constructor(t,n,s,i,r){var o;super(t,i,r),this.model=n,this.chromeAdapter=s,this.params=i,this.requestOptions=r,i!=null&&i.history&&(Ur(i.history),this._history=M(i.history)),((o=this.params)==null?void 0:o.systemInstruction)!=null&&(this.params={...this.params,systemInstruction:Et(this.params.systemInstruction)})}_formatRequest(t,n){var s,i,r,o,a;return{safetySettings:(s=this.params)==null?void 0:s.safetySettings,generationConfig:(i=this.params)==null?void 0:i.generationConfig,tools:(r=this.params)==null?void 0:r.tools,toolConfig:(o=this.params)==null?void 0:o.toolConfig,systemInstruction:(a=this.params)==null?void 0:a.systemInstruction,contents:[...this._history,...n,t]}}_callGenerateContent(t,n){return $n(this._apiSettings,this.model,t,this.chromeAdapter,{...this.requestOptions,...n})}_callGenerateContentStream(t,n){return Bn(this._apiSettings,this.model,t,this.chromeAdapter,{...this.requestOptions,...n})}async sendMessage(t,n){return this._sendMessage(t,n)}async sendMessageStream(t,n){return this._sendMessageStream(t,n)}};async function Hr(e,t,n,s){n=Ar(n);let i="";if(e.backend.backendType===P.GOOGLE_AI){let o=Tr(n,t);i=JSON.stringify(o)}else i=JSON.stringify(n);return(await gt({model:t,task:"countTokens",apiSettings:e,stream:!1,singleRequestOptions:s},i)).json()}async function Br(e,t,n,s){if(e.inferenceMode===I.ONLY_ON_DEVICE)throw new h(f.UNSUPPORTED,"countTokens() is not supported for on-device models.");return Hr(e,t,n,s)}var mt=class extends ut{constructor(t,n,s,i){super(t,n.model),this.chromeAdapter=i,this.generationConfig=n.generationConfig||{},$r(this.generationConfig),this.safetySettings=n.safetySettings||[],this.tools=n.tools,this.toolConfig=n.toolConfig,this.systemInstruction=Et(n.systemInstruction),this.requestOptions=s||{},i&&(this._apiSettings.inferenceMode=i.mode)}async initializeDeviceModel(t){let n=this._apiSettings.inferenceMode;if(!n||n===I.ONLY_IN_CLOUD)return;if(!this.chromeAdapter){if(n===I.ONLY_ON_DEVICE)throw ft();return}if(await this.chromeAdapter.downloadIfAvailable(t)===H.UNAVAILABLE){let i=ft();if(n===I.ONLY_ON_DEVICE)throw i;y.debug(i.message)}await this.chromeAdapter.downloadPromise}async generateContent(t,n){let s=ot(t);return $n(this._apiSettings,this.model,{generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,...s},this.chromeAdapter,{...this.requestOptions,...n})}async generateContentStream(t,n){let s=ot(t),{stream:i,response:r}=await Bn(this._apiSettings,this.model,{generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,...s},this.chromeAdapter,{...this.requestOptions,...n});return{stream:i,response:r}}startChat(t){return new pt(this._apiSettings,this.model,this.chromeAdapter,{tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,generationConfig:this.generationConfig,safetySettings:this.safetySettings,...t},this.requestOptions)}async countTokens(t,n){let s=ot(t);return Br(this._apiSettings,this.model,s,{...this.requestOptions,...n})}};function $r(e){var t,n;if(((t=e.thinkingConfig)==null?void 0:t.thinkingBudget)!=null&&((n=e.thinkingConfig)!=null&&n.thinkingLevel))throw new h(f.UNSUPPORTED,"Cannot set both thinkingBudget and thinkingLevel in a config.");if(e.responseSchema!=null&&e.responseJsonSchema!=null)throw new h(f.UNSUPPORTED,"Cannot set both responseSchema and responseJsonSchema in a config.");if((e.responseSchema!=null||e.responseJsonSchema!=null)&&e.responseMimeType!=="application/json"&&e.responseMimeType!=="text/x.enum")throw new h(f.UNSUPPORTED,'responseMimeType must be set to "application/json" or "text/x.enum" if responseSchema or responseJsonSchema are set.')}var Gr="audio-processor",Oo=`
  class AudioProcessor extends AudioWorkletProcessor {
    constructor(options) {
      super();
      this.targetSampleRate = options.processorOptions.targetSampleRate;
      // 'sampleRate' is a global variable available inside the AudioWorkletGlobalScope,
      // representing the native sample rate of the AudioContext.
      this.inputSampleRate = sampleRate;
    }

    /**
     * This method is called by the browser's audio engine for each block of audio data.
     * Input is a single input, with a single channel (input[0][0]).
     */
    process(inputs) {
      const input = inputs[0];
      if (input && input.length > 0 && input[0].length > 0) {
        const pcmData = input[0]; // Float32Array of raw audio samples.
        
        // Simple linear interpolation for resampling.
        const resampled = new Float32Array(Math.round(pcmData.length * this.targetSampleRate / this.inputSampleRate));
        const ratio = pcmData.length / resampled.length;
        for (let i = 0; i < resampled.length; i++) {
          resampled[i] = pcmData[Math.floor(i * ratio)];
        }

        // Convert Float32 (-1, 1) samples to Int16 (-32768, 32767)
        const resampledInt16 = new Int16Array(resampled.length);
        for (let i = 0; i < resampled.length; i++) {
          const sample = Math.max(-1, Math.min(1, resampled[i]));
          if (sample < 0) {
            resampledInt16[i] = sample * 32768;
          } else {
            resampledInt16[i] = sample * 32767;
          }
        }
        
        this.port.postMessage(resampledInt16);
      }
      // Return true to keep the processor alive and processing the next audio block.
      return true;
    }
  }

  // Register the processor with a name that can be used to instantiate it from the main thread.
  registerProcessor('${Gr}', AudioProcessor);
`;function Gn(e=le(),t){e=ie(e);let n=J(e,z),s=(t==null?void 0:t.backend)??new W,i=lr(s),r=n.getImmediate({identifier:i}),o=r.options;if(o){let a=t==null?void 0:t.useLimitedUseAppCheckTokens,c=!!o.useLimitedUseAppCheckTokens;if(a!=null&&!!a!==c)throw new h(f.ALREADY_INITIALIZED,`getAI() has already been called for app "${e.name}" and this backend with useLimitedUseAppCheckTokens: ${c}. This option cannot be changed after the AI instance has been initialized. Pass the desired options to the first getAI() call for this app and backend, or omit useLimitedUseAppCheckTokens to reuse the existing instance.`);return r}return r.options={useLimitedUseAppCheckTokens:(t==null?void 0:t.useLimitedUseAppCheckTokens)??!1},r}var Vr=["mode","onDeviceParams","inCloudParams"];function Vn(e,t,n){var a;let s=t,i;if(s.mode){for(let c of Object.keys(t))Vr.includes(c)||y.warn(`When a hybrid inference mode is specified (mode is currently set to ${s.mode}), "${c}" cannot be configured at the top level. Configuration for in-cloud and on-device must be done separately in inCloudParams and onDeviceParams. Configuration values set outside of inCloudParams and onDeviceParams will be ignored.`);i=s.inCloudParams||{model:cr}}else i=t;if(!i.model)throw new h(f.NO_MODEL,"Must provide a model name. Example: getGenerativeModel({ model: 'my-model-name' })");let r=(a=e.chromeAdapterFactory)==null?void 0:a.call(e,s.mode,typeof window>"u"?void 0:window,s.onDeviceParams),o=new mt(e,i,n,r);return o._apiSettings.inferenceMode=s.mode,o}function Wr(){F(new T(z,fr,"PUBLIC").setMultipleInstances(!0)),C(Sn,at),C(Sn,at,"esm2020")}Wr();var wt,Wn;window.IA=async({cfg:e,manual:t,historia:n,pergunta:s})=>{if(!wt||Wn!==e.chave){let o=We({apiKey:"AIzaSyCav-mmHXpWai5R_nH6SSx_9sHE3Rtl4JE",authDomain:"leiloes-99111.firebaseapp.com",projectId:"leiloes-99111",messagingSenderId:"829777253515",appId:"1:829777253515:web:a5a79d3cedd23bca1c308e"},"ia"+Date.now());Tn(o,{provider:new pe(e.chave),isTokenAutoRefreshEnabled:!1}),wt=Gn(o,{backend:new W}),Wn=e.chave}return(await Vn(wt,{model:e.modelo||"gemini-3.5-flash-lite",systemInstruction:t,generationConfig:{maxOutputTokens:700}}).generateContent({contents:[...n.map(o=>({role:o.eu?"user":"model",parts:[{text:o.t}]})),{role:"user",parts:[{text:s}]}]})).response.text()};})();
/*! Bundled license information:

@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/logger/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
@firebase/ai/dist/esm/index.esm.js:
@firebase/ai/dist/esm/index.esm.js:
@firebase/ai/dist/esm/index.esm.js:
@firebase/ai/dist/esm/index.esm.js:
@firebase/ai/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/component/dist/esm/index.esm.js:
@firebase/app/dist/esm/index.esm.js:
@firebase/app/dist/esm/index.esm.js:
@firebase/app/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2026 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

firebase/app/dist/esm/index.esm.js:
@firebase/app-check/dist/esm/index.esm.js:
@firebase/app-check/dist/esm/index.esm.js:
@firebase/app-check/dist/esm/index.esm.js:
@firebase/app-check/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app-check/dist/esm/index.esm.js:
@firebase/app-check/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/ai/dist/esm/index.esm.js:
@firebase/ai/dist/esm/index.esm.js:
@firebase/ai/dist/esm/index.esm.js:
@firebase/ai/dist/esm/index.esm.js:
@firebase/ai/dist/esm/index.esm.js:
@firebase/ai/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/ai/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/ai/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/ai/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2026 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/ai/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2026 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
*/
