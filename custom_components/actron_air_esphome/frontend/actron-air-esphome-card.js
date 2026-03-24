(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=globalThis,t=e.ShadowRoot&&(e.ShadyCSS===void 0||e.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,n=Symbol(),r=new WeakMap,i=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==n)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,n=this.t;if(t&&e===void 0){let t=n!==void 0&&n.length===1;t&&(e=r.get(n)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&r.set(n,e))}return e}toString(){return this.cssText}},a=e=>new i(typeof e==`string`?e:e+``,void 0,n),o=(e,...t)=>new i(e.length===1?e[0]:t.reduce(((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1]),e[0]),e,n),s=(n,r)=>{if(t)n.adoptedStyleSheets=r.map((e=>e instanceof CSSStyleSheet?e:e.styleSheet));else for(let t of r){let r=document.createElement(`style`),i=e.litNonce;i!==void 0&&r.setAttribute(`nonce`,i),r.textContent=t.cssText,n.appendChild(r)}},c=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return a(t)})(e):e,{is:l,defineProperty:u,getOwnPropertyDescriptor:d,getOwnPropertyNames:ee,getOwnPropertySymbols:te,getPrototypeOf:ne}=Object,f=globalThis,p=f.trustedTypes,re=p?p.emptyScript:``,ie=f.reactiveElementPolyfillSupport,m=(e,t)=>e,h={toAttribute(e,t){switch(t){case Boolean:e=e?re:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},g=(e,t)=>!l(e,t),_={attribute:!0,type:String,converter:h,reflect:!1,useDefault:!1,hasChanged:g};Symbol.metadata??=Symbol(`metadata`),f.litPropertyMetadata??=new WeakMap;var v=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=_){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&u(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??_}static _$Ei(){if(this.hasOwnProperty(m(`elementProperties`)))return;let e=ne(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(m(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(m(`properties`))){let e=this.properties,t=[...ee(e),...te(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(c(e))}else e!==void 0&&t.push(c(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise((e=>this.enableUpdating=e)),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach((e=>e(this)))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return s(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach((e=>e.hostConnected?.()))}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach((e=>e.hostDisconnected?.()))}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?h:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?h:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n){if(e!==void 0){let r=this.constructor,i=this[e];if(n??=r.getPropertyOptions(e),!((n.hasChanged??g)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(r._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach((e=>e.hostUpdate?.())),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach((e=>e.hostUpdated?.())),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach((e=>this._$ET(e,this[e]))),this._$EM()}updated(e){}firstUpdated(e){}};v.elementStyles=[],v.shadowRootOptions={mode:`open`},v[m(`elementProperties`)]=new Map,v[m(`finalized`)]=new Map,ie?.({ReactiveElement:v}),(f.reactiveElementVersions??=[]).push(`2.1.1`);var y=globalThis,b=y.trustedTypes,ae=b?b.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,x=`$lit$`,S=`lit$${Math.random().toFixed(9).slice(2)}$`,C=`?`+S,oe=`<${C}>`,w=document,T=()=>w.createComment(``),E=e=>e===null||typeof e!=`object`&&typeof e!=`function`,D=Array.isArray,se=e=>D(e)||typeof e?.[Symbol.iterator]==`function`,O=`[ 	
\f\r]`,k=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,A=/-->/g,j=/>/g,M=RegExp(`>|${O}(?:([^\\s"'>=/]+)(${O}*=${O}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),N=/'/g,P=/"/g,F=/^(?:script|style|textarea|title)$/i,I=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),L=Symbol.for(`lit-noChange`),R=Symbol.for(`lit-nothing`),z=new WeakMap,B=w.createTreeWalker(w,129);function V(e,t){if(!D(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return ae===void 0?t:ae.createHTML(t)}var ce=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=k;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===k?c[1]===`!--`?o=A:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=M):(F.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=M):o=j:o===M?c[0]===`>`?(o=i??k,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?M:c[3]===`"`?P:N):o===P||o===N?o=M:o===A||o===j?o=k:(o=M,i=void 0);let d=o===M&&e[t+1].startsWith(`/>`)?` `:``;a+=o===k?n+oe:l>=0?(r.push(s),n.slice(0,l)+x+n.slice(l)+S+d):n+S+(l===-2?t:d)}return[V(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},H=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=ce(t,n);if(this.el=e.createElement(l,r),B.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=B.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(x)){let t=u[o++],n=i.getAttribute(e).split(S),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?ue:r[1]===`?`?de:r[1]===`@`?fe:G}),i.removeAttribute(e)}else e.startsWith(S)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(F.test(i.tagName)){let e=i.textContent.split(S),t=e.length-1;if(t>0){i.textContent=b?b.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],T()),B.nextNode(),c.push({type:2,index:++a});i.append(e[t],T())}}}else if(i.nodeType===8)if(i.data===C)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(S,e+1))!==-1;)c.push({type:7,index:a}),e+=S.length-1}a++}}static createElement(e,t){let n=w.createElement(`template`);return n.innerHTML=e,n}};function U(e,t,n=e,r){if(t===L)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=E(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=U(e,i._$AS(e,t.values),i,r)),t}var le=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??w).importNode(t,!0);B.currentNode=r;let i=B.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new W(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new pe(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=B.nextNode(),a++)}return B.currentNode=w,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},W=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=R,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=U(this,e,t),E(e)?e===R||e==null||e===``?(this._$AH!==R&&this._$AR(),this._$AH=R):e!==this._$AH&&e!==L&&this._(e):e._$litType$===void 0?e.nodeType===void 0?se(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==R&&E(this._$AH)?this._$AA.nextSibling.data=e:this.T(w.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=H.createElement(V(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new le(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=z.get(e.strings);return t===void 0&&z.set(e.strings,t=new H(e)),t}k(t){D(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(T()),this.O(T()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=e.nextSibling;e.remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},G=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=R,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=R}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=U(this,e,t,0),a=!E(e)||e!==this._$AH&&e!==L,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=U(this,r[n+o],t,o),s===L&&(s=this._$AH[o]),a||=!E(s)||s!==this._$AH[o],s===R?e=R:e!==R&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===R?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},ue=class extends G{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===R?void 0:e}},de=class extends G{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==R)}},fe=class extends G{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=U(this,e,t,0)??R)===L)return;let n=this._$AH,r=e===R&&n!==R||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==R&&(n===R||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},pe=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){U(this,e)}},me=y.litHtmlPolyfillSupport;me?.(H,W),(y.litHtmlVersions??=[]).push(`3.3.1`);var he=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new W(t.insertBefore(T(),e),e,void 0,n??{})}return i._$AI(e),i},K=globalThis,q=class extends v{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=he(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return L}};q._$litElement$=!0,q.finalized=!0,K.litElementHydrateSupport?.({LitElement:q});var ge=K.litElementPolyfillSupport;ge?.({LitElement:q}),(K.litElementVersions??=[]).push(`4.2.1`);var J=e=>(t,n)=>{n===void 0?customElements.define(e,t):n.addInitializer((()=>{customElements.define(e,t)}))},_e={attribute:!0,type:String,converter:h,reflect:!1,hasChanged:g},ve=(e=_e,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e)}}throw Error(`Unsupported decorator location: `+r)};function Y(e){return(t,n)=>typeof n==`object`?ve(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function ye(e){return Y({...e,state:!0,attribute:!1})}const X={setpointTemperature:`setpoint_temperature`,power:`power`,cool:`cool`,heat:`heat`,autoMode:`auto_mode`,run:`run`,fanLow:`fan_low`,fanMid:`fan_mid`,fanHigh:`fan_high`,fanCont:`fan_cont`,timer:`timer`,inside:`inside`,mode:`mode`,fan:`fan`,tempUp:`temp_up`,tempDown:`temp_down`,timerButton:`timer`,timerUp:`timer_up`,timerDown:`timer_down`},be=[`Zone 1`,`Zone 2`,`Zone 3`,`Zone 4`,`Zone 5`,`Zone 6`,`Zone 7`,`Zone 8`],xe=o`
  :host {
    --actron-card-bg: #e8e4d9;
    --actron-lcd-bg-start: #a8b5a0;
    --actron-lcd-bg-end: #8a9982;
    --actron-lcd-border: #666;
    --actron-lcd-text-active: #1a2e1a;
    --actron-lcd-text-inactive: #6a7a6a;
    --actron-button-bg: #f5f5f0;
    --actron-button-border: #999;
    --actron-button-text: #333;
    --actron-button-hover: #e8e8e3;
    --actron-power-bg: #d0d0d0;
    --actron-set-temp-bg: #888;
    --actron-zone-active: #d4e4d4;
    --actron-logo-colour: #1a3a5c;
  }

  ha-card {
    background: var(--actron-card-bg);
    border-radius: 8px;
    padding: 10px;
    box-shadow: 2px 2px 8px rgba(0, 0, 0, 0.3);
  }

  .card-content {
    display: grid;
    grid-template-columns: repeat(8, 1fr);
    grid-template-rows: auto;
    grid-gap: 6px;
    grid-template-areas:
      'lcd lcd lcd lcd lcd lcd lcd power'
      'fan fan logo logo logo logo mode mode'
      '. . . . . . . .'
      'temp-up temp-up set-temp set-temp timer timer timer-up timer-up'
      'temp-down temp-down set-temp set-temp . . timer-down timer-down'
      'zones zones zones zones zones zones zones zones';
  }

  /* Zones Container */
  .zones {
    grid-area: zones;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    grid-gap: 6px;
    margin-top: 6px;
  }

  .zones.zones-many {
    grid-template-columns: repeat(4, 1fr);
  }

  /* LCD Display */
  .lcd {
    grid-area: lcd;
    background: linear-gradient(180deg, var(--actron-lcd-bg-start) 0%, var(--actron-lcd-bg-end) 100%);
    border: 2px solid var(--actron-lcd-border);
    border-radius: 4px;
    padding: 8px 12px;
    min-height: 80px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .lcd-temp {
    font-family: monospace;
    font-size: 36px;
    font-weight: bold;
    color: var(--actron-lcd-text-active);
    text-align: left;
  }

  .lcd-status {
    display: flex;
    gap: 12px;
    font-size: 10px;
    font-weight: bold;
    justify-content: flex-end;
  }

  .lcd-status span {
    color: var(--actron-lcd-text-inactive);
  }

  .lcd-status span.active {
    color: var(--actron-lcd-text-active);
  }

  .lcd-indicators {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
  }

  .lcd-indicators span {
    font-size: 9px;
    font-weight: bold;
    color: var(--actron-lcd-text-inactive);
  }

  .lcd-indicators span.active {
    color: var(--actron-lcd-text-active);
  }

  /* Power Button */
  .power {
    grid-area: power;
    align-self: start;
  }

  .power button {
    background: var(--actron-power-bg);
    border: none;
    border-radius: 4px;
    box-shadow: 1px 1px 3px rgba(0, 0, 0, 0.3);
    height: 50px;
    width: 100%;
    cursor: pointer;
    font-size: 10px;
    font-weight: bold;
    color: var(--actron-button-text);
    line-height: 1.2;
  }

  .power button:hover {
    background: var(--actron-button-hover);
  }

  /* Mode Button */
  .mode {
    grid-area: mode;
  }

  /* Logo */
  .logo {
    grid-area: logo;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    font-weight: bold;
    color: var(--actron-logo-colour);
  }

  /* Fan Control */
  .fan {
    grid-area: fan;
  }

  /* Control Buttons */
  .control-btn {
    background: var(--actron-button-bg);
    border: 1px solid var(--actron-button-border);
    border-radius: 3px;
    height: 40px;
    width: 100%;
    cursor: pointer;
    font-size: 9px;
    font-weight: bold;
    color: var(--actron-button-text);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    line-height: 1.3;
  }

  .control-btn:hover {
    background: var(--actron-button-hover);
  }

  /* Temperature Buttons */
  .temp-up {
    grid-area: temp-up;
  }

  .temp-down {
    grid-area: temp-down;
  }

  .temp-btn {
    background: var(--actron-button-bg);
    border: 1px solid var(--actron-button-border);
    border-radius: 3px;
    height: 30px;
    width: 100%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .temp-btn:hover {
    background: var(--actron-button-hover);
  }

  .temp-btn ha-icon {
    --mdc-icon-size: 20px;
  }

  .temp-btn.up ha-icon {
    color: #cc3333;
  }

  .temp-btn.down ha-icon {
    color: #3333aa;
  }

  /* Set Temp Label */
  .set-temp {
    grid-area: set-temp;
  }

  .set-temp-label {
    background: var(--actron-set-temp-bg);
    border-radius: 3px;
    height: 65px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    font-size: 10px;
    font-weight: bold;
    color: #222;
    line-height: 2;
    text-align: center;
  }

  /* Timer */
  .timer {
    grid-area: timer;
  }

  .timer-btn {
    background: var(--actron-button-bg);
    border: 1px solid var(--actron-button-border);
    border-radius: 3px;
    height: 35px;
    width: 55px;
    cursor: pointer;
    font-size: 12px;
    font-weight: bold;
    color: var(--actron-button-text);
  }

  .timer-btn:hover {
    background: var(--actron-button-hover);
  }

  /* Timer Up/Down */
  .timer-up {
    grid-area: timer-up;
  }

  .timer-down {
    grid-area: timer-down;
  }

  .timer-arrow {
    background: var(--actron-button-bg);
    border: 1px solid var(--actron-button-border);
    border-radius: 3px;
    height: 30px;
    width: 100%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .timer-arrow:hover {
    background: var(--actron-button-hover);
  }

  .timer-arrow ha-icon {
    --mdc-icon-size: 20px;
    color: #888;
  }

  /* Zone Buttons */
  .zone-btn {
    background: var(--actron-button-bg);
    border: 1px solid var(--actron-button-border);
    border-radius: 3px;
    height: 40px;
    width: 100%;
    cursor: pointer;
    display: grid;
    grid-template-columns: 1fr 2fr;
    align-items: center;
    padding: 0 8px;
  }

  .zone-btn:hover {
    background: var(--actron-button-hover);
  }

  .zone-btn.active {
    background: var(--actron-zone-active);
  }

  .zone-btn .zone-num {
    font-size: 14px;
    font-weight: bold;
    color: var(--actron-button-text);
    text-align: left;
  }

  .zone-btn .zone-name {
    font-size: 14px;
    color: var(--actron-button-text);
    text-align: right;
  }
`;function Z(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a}var Q=class extends q{setConfig(e){this._config=e}_climateEntityChanged(e){if(!this._config||!this.hass)return;let t=e.detail.value,n=new CustomEvent(`config-changed`,{detail:{config:{...this._config,climate_entity:t}},bubbles:!0,composed:!0});this.dispatchEvent(n)}render(){return!this.hass||!this._config?I``:I`
      <div class="card-config">
        <div class="field">
          <ha-selector
            .hass=${this.hass}
            .selector=${{entity:{domain:`climate`}}}
            .value=${this._config.climate_entity||``}
            .label=${`Climate Entity`}
            .required=${!0}
            @value-changed=${this._climateEntityChanged}
          ></ha-selector>
        </div>

        <div class="note">
          <small>Zone names and zone count are configured in the integration settings (Settings → Devices & Services → Actron Air ESPHome → Configure).</small>
        </div>
      </div>
    `}static{this.styles=o`
    .card-config {
      padding: 16px;
    }

    .field {
      margin-bottom: 16px;
    }

    .note {
      margin-top: 16px;
      padding: 8px;
      background: var(--secondary-background-color, #f5f5f5);
      border-radius: 4px;
    }

    .note small {
      color: var(--secondary-text-color, #666);
      font-size: 12px;
    }
  `}};Z([Y({attribute:!1})],Q.prototype,`hass`,void 0),Z([ye()],Q.prototype,`_config`,void 0),Q=Z([J(`actron-air-esphome-card-editor`)],Q),customElements.get(`actron-air-esphome-card-editor`)||customElements.define(`actron-air-esphome-card-editor`,Q),console.info(`%c ACTRON-AIR-ESPHOME-CARD %c 1.0.3 `,`color: white; background: #1a3a5c; font-weight: bold;`,`color: #1a3a5c; background: white; font-weight: bold;`),window.customCards=window.customCards||[],window.customCards.push({type:`actron-air-esphome-card`,name:`Actron Air ESPHome Card`,description:`Control card for Actron Air systems via ESPHome`});var $=class extends q{static async getConfigElement(){return document.createElement(`actron-air-esphome-card-editor`)}static getStubConfig(){return{}}setConfig(e){if(!e.climate_entity)throw Error(`Please select a climate entity`);this._config={...e}}getCardSize(){return 5}_getClimateEntity(){return this.hass.states[this._config.climate_entity]}_getEntityPrefix(){return this._getClimateEntity()?.attributes?.entity_prefix}_getZoneCount(){return this._getClimateEntity()?.attributes?.zone_count??0}shouldUpdate(e){if(e.has(`_config`))return!0;let t=e.get(`hass`);if(!t)return!0;let n=[this._config.climate_entity],r=this._getEntityPrefix();if(r){n.push(`sensor.${r}_${X.setpointTemperature}`,`switch.${r}_${X.power}`,`binary_sensor.${r}_${X.cool}`,`binary_sensor.${r}_${X.heat}`,`binary_sensor.${r}_${X.autoMode}`,`binary_sensor.${r}_${X.run}`,`binary_sensor.${r}_${X.fanLow}`,`binary_sensor.${r}_${X.fanMid}`,`binary_sensor.${r}_${X.fanHigh}`,`binary_sensor.${r}_${X.fanCont}`,`binary_sensor.${r}_${X.inside}`,`binary_sensor.${r}_${X.timer}`);let e=this._getZoneCount();for(let t=1;t<=e;t++)n.push(`binary_sensor.${r}_zone_${t}`)}return n.some(e=>t.states[e]!==this.hass.states[e])}_getState(){let e=this._getEntityPrefix()||``,t=(t,n)=>{let r=`${t}.${e}_${n}`;return this.hass.states[r]?.state||`unknown`},n=(e,n)=>t(e,n)===`on`,r=`off`;n(`binary_sensor`,X.cool)?r=`cool`:n(`binary_sensor`,X.heat)?r=`heat`:n(`binary_sensor`,X.autoMode)&&(r=`auto`);let i=`off`;n(`binary_sensor`,X.fanHigh)?i=`high`:n(`binary_sensor`,X.fanMid)?i=`mid`:n(`binary_sensor`,X.fanLow)&&(i=`low`);let a=this._getZoneCount(),o=[];for(let e=1;e<=a;e++)o.push(n(`binary_sensor`,`zone_${e}`));let s=`sensor.${e}_${X.setpointTemperature}`,c=this.hass.states[s]?.state,l=c?parseFloat(c):0;return{power:n(`switch`,X.power),temperature:l,mode:r,fanSpeed:i,fanContinuous:n(`binary_sensor`,X.fanCont),run:n(`binary_sensor`,X.run),timer:n(`binary_sensor`,X.timer),inside:n(`binary_sensor`,X.inside),zones:o}}_handlePowerToggle(){let e=this._getEntityPrefix();if(!e)return;let t=`switch.${e}_${X.power}`;this.hass.callService(`switch`,`toggle`,{entity_id:t})}_handleButtonPress(e){let t=this._getEntityPrefix();if(!t)return;let n=`button.${t}_${e}`;this.hass.callService(`button`,`press`,{entity_id:n})}_handleZoneToggle(e){let t=this._getEntityPrefix();if(!t)return;let n=`switch.${t}_zone_${e}`;this.hass.callService(`switch`,`toggle`,{entity_id:n})}_renderLcd(e){return I`
      <div class="lcd">
        <div class="lcd-temp">${e.temperature?e.temperature.toFixed(1):`--`}&deg;</div>
        <div class="lcd-status">
          <span class="${e.power?`active`:``}">ON</span>
          <span class="${e.power?``:`active`}">OFF</span>
          <span class="${e.inside?`active`:``}">ROOM</span>
        </div>
        <div class="lcd-indicators">
          <span class="${e.fanContinuous?`active`:``}">CONT</span>
          <span class="${e.fanSpeed===`high`?`active`:``}">HIGH</span>
          <span class="${e.fanSpeed===`mid`?`active`:``}">MID</span>
          <span class="${e.fanSpeed===`low`?`active`:``}">LOW</span>
          <span class="${e.mode===`cool`?`active`:``}">COOL</span>
          <span class="${e.mode===`auto`?`active`:``}">AUTO</span>
          <span class="${e.mode===`heat`?`active`:``}">HEAT</span>
          <span class="${e.run?`active`:``}">RUN</span>
          <span class="${e.timer?`active`:``}">TIMER</span>
        </div>
      </div>
    `}_renderZones(e){let t=this._getZoneCount(),n=[],r=this._getClimateEntity()?.attributes?.zone_names||{};for(let i=0;i<t;i++){let t=i+1,a=e.zones[i]||!1,o=r[String(t)]||be[i];n.push(I`
        <button
          class="zone-btn ${a?`active`:``}"
          @click=${()=>this._handleZoneToggle(t)}
        >
          <span class="zone-num">${t}</span>
          <span class="zone-name">${o}</span>
        </button>
      `)}return I`<div class="${t>4?`zones zones-many`:`zones`}">${n}</div>`}render(){if(!this._config||!this.hass)return I``;if(!this._getClimateEntity())return I`
        <ha-card>
          <div style="padding: 16px; color: var(--primary-text-color, #333);">
            <p><strong>Climate entity not found:</strong> ${this._config.climate_entity}</p>
            <p>Ensure the Actron Air ESPHome integration is configured.</p>
          </div>
        </ha-card>
      `;let e=this._getState();return I`
      <ha-card>
        <div class="card-content">
          ${this._renderLcd(e)}

          <div class="power">
            <button @click=${this._handlePowerToggle}>
              ON<br />───<br />OFF
            </button>
          </div>

          <div class="mode">
            <button
              class="control-btn"
              @click=${()=>this._handleButtonPress(X.mode)}
            >
              AUTO<br />HEAT / COOL
            </button>
          </div>

          <div class="logo">≋ ActronAir</div>

          <div class="fan">
            <button
              class="control-btn"
              @click=${()=>this._handleButtonPress(X.fan)}
            >
              FAN<br />CONTROL
            </button>
          </div>

          <div class="temp-up">
            <button
              class="temp-btn up"
              @click=${()=>this._handleButtonPress(X.tempUp)}
            >
              <ha-icon icon="mdi:triangle"></ha-icon>
            </button>
          </div>

          <div class="temp-down">
            <button
              class="temp-btn down"
              @click=${()=>this._handleButtonPress(X.tempDown)}
            >
              <ha-icon icon="mdi:triangle-down"></ha-icon>
            </button>
          </div>

          <div class="set-temp">
            <div class="set-temp-label">
              SET<br /><br />TEMP
            </div>
          </div>

          <div class="timer">
            <button
              class="timer-btn"
              @click=${()=>this._handleButtonPress(X.timerButton)}
            >
              TIMER
            </button>
          </div>

          <div class="timer-up">
            <button
              class="timer-arrow"
              @click=${()=>this._handleButtonPress(X.timerUp)}
            >
              <ha-icon icon="mdi:triangle"></ha-icon>
            </button>
          </div>

          <div class="timer-down">
            <button
              class="timer-arrow"
              @click=${()=>this._handleButtonPress(X.timerDown)}
            >
              <ha-icon icon="mdi:triangle-down"></ha-icon>
            </button>
          </div>

          ${this._renderZones(e)}
        </div>
      </ha-card>
    `}static{this.styles=xe}};Z([Y({attribute:!1})],$.prototype,`hass`,void 0),Z([ye()],$.prototype,`_config`,void 0),$=Z([J(`actron-air-esphome-card`)],$),customElements.get(`actron-air-esphome-card`)||customElements.define(`actron-air-esphome-card`,$);