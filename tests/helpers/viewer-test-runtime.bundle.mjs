var eo=1;var no=3,Ne=0,io=1,Se=2;var so=1,zs=2;var un=5;var Me=100;var kn=200,Oe=201,Vs=202;var zi=204,Vi=205;var ks=208;var bs=0,Ts=1,Es=2,yi=3,As=4,ws=5,Cs=6,Ps=7,ki=0,ro=1,oo=2;var Hs=1,Gs=2,Ws=3,Xs=4,qs=5,Ys=6,Zs=7,Rs="attached",ao="detached",Js=300,lo=301,Ks=302;var co=306,xe=1e3,Pe=1001,Is=1002,Ls=1003;var Hi=1006;var uo=1008;var ho=1009;var $s=1015;var Hn=1023;var fo=2200,po=2201,mo=2202,An=2300,Si=2301,mi=2302,Ds=2303,Re=2400,Ie=2401,wn=2402,Gi=2500,_o=2501;var Qs=0;var Gn="",ht="srgb",Ns="srgb-linear",Os="linear",_i="srgb";var gi=7680;var go=519;var xo=35044,le=35048;var tn=2e3,Fs=2001;function jo(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ta(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Mi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}var Cr={},bi=null;function vo(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function rt(...i){i=vo(i);let t="THREE."+i.shift();if(bi)bi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ot(...i){i=vo(i);let t="THREE."+i.shift();if(bi)bi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function en(...i){let t=i.join(" ");t in Cr||(Cr[t]=!0,rt(...i))}var ea={[bs]:Ts,[Es]:Cs,[As]:Ps,[yi]:ws,[Ts]:bs,[Cs]:Es,[Ps]:As,[ws]:yi},te=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pr=1234567,Tn=Math.PI/180,Cn=180/Math.PI;function be(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gt[i&255]+gt[i>>8&255]+gt[i>>16&255]+gt[i>>24&255]+"-"+gt[t&255]+gt[t>>8&255]+"-"+gt[t>>16&15|64]+gt[t>>24&255]+"-"+gt[e&63|128]+gt[e>>8&255]+"-"+gt[e>>16&255]+gt[e>>24&255]+gt[n&255]+gt[n>>8&255]+gt[n>>16&255]+gt[n>>24&255]).toLowerCase()}function q(i,t,e){return Math.max(t,Math.min(e,i))}function js(i,t){return(i%t+t)%t}function na(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ia(i,t,e){return i!==t?(e-i)/(t-i):0}function En(i,t,e){return(1-e)*i+e*t}function sa(i,t,e,n){return En(i,t,1-Math.exp(-e*n))}function ra(i,t=1){return t-Math.abs(js(i,t*2)-t)}function oa(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function aa(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function la(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ca(i,t){return i+Math.random()*(t-i)}function ua(i){return i*(.5-Math.random())}function ha(i){i!==void 0&&(Pr=i);let t=Pr+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function fa(i){return i*Tn}function da(i){return i*Cn}function pa(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ma(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function _a(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ga(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*u,a*c);break;default:rt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function vt(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Wn={DEG2RAD:Tn,RAD2DEG:Cn,generateUUID:be,clamp:q,euclideanModulo:js,mapLinear:na,inverseLerp:ia,lerp:En,damp:sa,pingpong:ra,smoothstep:oa,smootherstep:aa,randInt:la,randFloat:ca,randFloatSpread:ua,seededRandom:ha,degToRad:fa,radToDeg:da,isPowerOfTwo:pa,ceilPowerOfTwo:ma,floorPowerOfTwo:_a,setQuaternionFromProperEuler:ga,normalize:vt,denormalize:je},K=class i{static{i.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=q(this.x,t.x,e.x),this.y=q(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=q(this.x,t,e),this.y=q(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(q(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(q(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},j=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],m=r[o+3];if(h!==m||l!==f||c!==d||u!==p){let _=l*f+c*d+u*p+h*m;_<0&&(f=-f,d=-d,p=-p,m=-m,_=-_);let v=1-a;if(_<.9995){let g=Math.acos(_),S=Math.sin(g);v=Math.sin(v*g)/S,a=Math.sin(a*g)/S,l=l*v+f*a,c=c*v+d*a,u=u*v+p*a,h=h*v+m*a}else{l=l*v+f*a,c=c*v+d*a,u=u*v+p*a,h=h*v+m*a;let g=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=g,c*=g,u*=g,h*=g}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+u*h+l*d-c*f,t[e+1]=l*p+u*f+c*h-a*d,t[e+2]=c*p+u*d+a*f-l*h,t[e+3]=u*p-a*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(q(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},x=class i{static{i.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rr.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rr.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=q(this.x,t.x,e.x),this.y=q(this.y,t.y,e.y),this.z=q(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=q(this.x,t,e),this.y=q(this.y,t,e),this.z=q(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(q(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ns.copy(this).projectOnVector(t),this.sub(ns)}reflect(t){return this.sub(ns.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(q(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ns=new x,Rr=new j,k=class i{static{i.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],m=s[0],_=s[3],v=s[6],g=s[1],S=s[4],M=s[7],b=s[2],T=s[5],w=s[8];return r[0]=o*m+a*g+l*b,r[3]=o*_+a*S+l*T,r[6]=o*v+a*M+l*w,r[1]=c*m+u*g+h*b,r[4]=c*_+u*S+h*T,r[7]=c*v+u*M+h*w,r[2]=f*m+d*g+p*b,r[5]=f*_+d*S+p*T,r[8]=f*v+d*M+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,p=e*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=h*m,t[1]=(s*c-u*n)*m,t[2]=(a*n-s*o)*m,t[3]=f*m,t[4]=(u*e-s*l)*m,t[5]=(s*r-a*e)*m,t[6]=d*m,t[7]=(n*l-c*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return en("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(is.makeScale(t,e)),this}rotate(t){return en("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(is.makeRotation(-t)),this}translate(t,e){return en("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(is.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},is=new k,Ir=new k().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lr=new k().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xa(){let i={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_i&&(s.r=jt(s.r),s.g=jt(s.g),s.b=jt(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_i&&(s.r=nn(s.r),s.g=nn(s.g),s.b=nn(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gn?Os:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return en("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return en("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ns]:{primaries:t,whitePoint:n,transfer:Os,toXYZ:Ir,fromXYZ:Lr,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:t,whitePoint:n,transfer:_i,toXYZ:Ir,fromXYZ:Lr,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}}),i}var Dt=xa();function jt(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nn(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var He,Ti=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{He===void 0&&(He=Mi("canvas")),He.width=t.width,He.height=t.height;let s=He.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=He}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=jt(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(jt(e[n]/255)*255):e[n]=jt(e[n]);return{data:e,width:t.width,height:t.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},va=0,Ei=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:va++}),this.uuid=be(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ss(s[o].image)):r.push(ss(s[o]))}else r=ss(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ss(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ti.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var ya=0,rs=new x,Wt=class i extends te{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Pe,s=Pe,r=Hi,o=uo,a=Hn,l=ho,c=i.DEFAULT_ANISOTROPY,u=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ya++}),this.uuid=be(),this.name="",this.source=new Ei(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new k,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(rs).x}get height(){return this.source.getSize(rs).y}get depth(){return this.source.getSize(rs).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){rt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){rt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Js)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xe:t.x=t.x-Math.floor(t.x);break;case Pe:t.x=t.x<0?0:1;break;case Is:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xe:t.y=t.y-Math.floor(t.y);break;case Pe:t.y=t.y<0?0:1;break;case Is:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Js;Wt.DEFAULT_ANISOTROPY=1;var dt=class i{static{i.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],m=l[2],_=l[6],v=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-m)<.01&&Math.abs(p-_)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+m)<.1&&Math.abs(p+_)<.1&&Math.abs(c+d+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(d+1)/2,b=(v+1)/2,T=(u+f)/4,w=(h+m)/4,A=(p+_)/4;return S>M&&S>b?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=T/n,r=w/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=A/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=w/r,s=A/r),this.set(n,s,r,e),this}let g=Math.sqrt((_-p)*(_-p)+(h-m)*(h-m)+(f-u)*(f-u));return Math.abs(g)<.001&&(g=1),this.x=(_-p)/g,this.y=(h-m)/g,this.z=(f-u)/g,this.w=Math.acos((c+d+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=q(this.x,t.x,e.x),this.y=q(this.y,t.y,e.y),this.z=q(this.z,t.z,e.z),this.w=q(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=q(this.x,t,e),this.y=q(this.y,t,e),this.z=q(this.z,t,e),this.w=q(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(q(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Y=class i{static{i.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,u,h,f,d,p,m,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,f,d,p,m,_)}set(t,e,n,s,r,o,a,l,c,u,h,f,d,p,m,_){let v=this.elements;return v[0]=t,v[4]=e,v[8]=n,v[12]=s,v[1]=r,v[5]=o,v[9]=a,v[13]=l,v[2]=c,v[6]=u,v[10]=h,v[14]=f,v[3]=d,v[7]=p,v[11]=m,v[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ge.setFromMatrixColumn(t,0).length(),r=1/Ge.setFromMatrixColumn(t,1).length(),o=1/Ge.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,p=a*u,m=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+p*c,e[5]=f-m*c,e[9]=-a*l,e[2]=m-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,p=c*u,m=c*h;e[0]=f+m*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-p,e[6]=m+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,p=c*u,m=c*h;e[0]=f-m*a,e[4]=-o*h,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*u,e[9]=m-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,d=o*h,p=a*u,m=a*h;e[0]=l*u,e[4]=p*c-d,e[8]=f*c+m,e[1]=l*h,e[5]=m*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,m=a*c;e[0]=l*u,e[4]=m-f*h,e[8]=p*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+p,e[10]=f-m*h}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,m=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+m,e[5]=o*u,e[9]=d*h-p,e[2]=p*h-d,e[6]=a*u,e[10]=m*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sa,t,Ma)}lookAt(t,e,n){let s=this.elements;return Pt.subVectors(t,e),Pt.lengthSq()===0&&(Pt.z=1),Pt.normalize(),he.crossVectors(n,Pt),he.lengthSq()===0&&(Math.abs(n.z)===1?Pt.x+=1e-4:Pt.z+=1e-4,Pt.normalize(),he.crossVectors(n,Pt)),he.normalize(),Kn.crossVectors(Pt,he),s[0]=he.x,s[4]=Kn.x,s[8]=Pt.x,s[1]=he.y,s[5]=Kn.y,s[9]=Pt.y,s[2]=he.z,s[6]=Kn.z,s[10]=Pt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],m=n[6],_=n[10],v=n[14],g=n[3],S=n[7],M=n[11],b=n[15],T=s[0],w=s[4],A=s[8],C=s[12],R=s[1],N=s[5],L=s[9],I=s[13],O=s[2],B=s[6],W=s[10],J=s[14],X=s[3],Q=s[7],st=s[11],et=s[15];return r[0]=o*T+a*R+l*O+c*X,r[4]=o*w+a*N+l*B+c*Q,r[8]=o*A+a*L+l*W+c*st,r[12]=o*C+a*I+l*J+c*et,r[1]=u*T+h*R+f*O+d*X,r[5]=u*w+h*N+f*B+d*Q,r[9]=u*A+h*L+f*W+d*st,r[13]=u*C+h*I+f*J+d*et,r[2]=p*T+m*R+_*O+v*X,r[6]=p*w+m*N+_*B+v*Q,r[10]=p*A+m*L+_*W+v*st,r[14]=p*C+m*I+_*J+v*et,r[3]=g*T+S*R+M*O+b*X,r[7]=g*w+S*N+M*B+b*Q,r[11]=g*A+S*L+M*W+b*st,r[15]=g*C+S*I+M*J+b*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],p=t[3],m=t[7],_=t[11],v=t[15],g=l*d-c*f,S=a*d-c*h,M=a*f-l*h,b=o*d-c*u,T=o*f-l*u,w=o*h-a*u;return e*(m*g-_*S+v*M)-n*(p*g-_*b+v*T)+s*(p*S-m*b+v*w)-r*(p*M-m*T+_*w)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],p=t[12],m=t[13],_=t[14],v=t[15],g=e*a-n*o,S=e*l-s*o,M=e*c-r*o,b=n*l-s*a,T=n*c-r*a,w=s*c-r*l,A=u*m-h*p,C=u*_-f*p,R=u*v-d*p,N=h*_-f*m,L=h*v-d*m,I=f*v-d*_,O=g*I-S*L+M*N+b*R-T*C+w*A;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/O;return t[0]=(a*I-l*L+c*N)*B,t[1]=(s*L-n*I-r*N)*B,t[2]=(m*w-_*T+v*b)*B,t[3]=(f*T-h*w-d*b)*B,t[4]=(l*R-o*I-c*C)*B,t[5]=(e*I-s*R+r*C)*B,t[6]=(_*M-p*w-v*S)*B,t[7]=(u*w-f*M+d*S)*B,t[8]=(o*L-a*R+c*A)*B,t[9]=(n*R-e*L-r*A)*B,t[10]=(p*T-m*M+v*g)*B,t[11]=(h*M-u*T-d*g)*B,t[12]=(a*C-o*N-l*A)*B,t[13]=(e*N-n*C+s*A)*B,t[14]=(m*S-p*b-_*g)*B,t[15]=(u*b-h*S+f*g)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,p=r*h,m=o*u,_=o*h,v=a*h,g=l*c,S=l*u,M=l*h,b=n.x,T=n.y,w=n.z;return s[0]=(1-(m+v))*b,s[1]=(d+M)*b,s[2]=(p-S)*b,s[3]=0,s[4]=(d-M)*T,s[5]=(1-(f+v))*T,s[6]=(_+g)*T,s[7]=0,s[8]=(p+S)*w,s[9]=(_-g)*w,s[10]=(1-(f+m))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ge.set(s[0],s[1],s[2]).length(),a=Ge.set(s[4],s[5],s[6]).length(),l=Ge.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Bt.copy(this);let c=1/o,u=1/a,h=1/l;return Bt.elements[0]*=c,Bt.elements[1]*=c,Bt.elements[2]*=c,Bt.elements[4]*=u,Bt.elements[5]*=u,Bt.elements[6]*=u,Bt.elements[8]*=h,Bt.elements[9]*=h,Bt.elements[10]*=h,e.setFromRotationMatrix(Bt),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=tn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,m;if(l)p=r/(o-r),m=o*r/(o-r);else if(a===tn)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Fs)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=tn,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,m;if(l)p=1/(o-r),m=o/(o-r);else if(a===tn)p=-2/(o-r),m=-(o+r)/(o-r);else if(a===Fs)p=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ge=new x,Bt=new Y,Sa=new x(0,0,0),Ma=new x(1,1,1),he=new x,Kn=new x,Pt=new x,Dr=new Y,Nr=new j,lt=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(q(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-q(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(q(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-q(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(q(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-q(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Dr.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dr,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nr.setFromEuler(this),this.setFromQuaternion(Nr,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};lt.DEFAULT_ORDER="XYZ";var Ai=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ba=0,Or=new x,We=new j,Zt=new Y,$n=new x,vn=new x,Ta=new x,Ea=new j,Fr=new x(1,0,0),Ur=new x(0,1,0),Br=new x(0,0,1),zr={type:"added"},Aa={type:"removed"},Xe={type:"childadded",child:null},os={type:"childremoved",child:null},Nt=class i extends te{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ba++}),this.uuid=be(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new x,e=new lt,n=new j,s=new x(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Y},normalMatrix:{value:new k}}),this.matrix=new Y,this.matrixWorld=new Y,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ai,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return We.setFromAxisAngle(t,e),this.quaternion.multiply(We),this}rotateOnWorldAxis(t,e){return We.setFromAxisAngle(t,e),this.quaternion.premultiply(We),this}rotateX(t){return this.rotateOnAxis(Fr,t)}rotateY(t){return this.rotateOnAxis(Ur,t)}rotateZ(t){return this.rotateOnAxis(Br,t)}translateOnAxis(t,e){return Or.copy(t).applyQuaternion(this.quaternion),this.position.add(Or.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fr,t)}translateY(t){return this.translateOnAxis(Ur,t)}translateZ(t){return this.translateOnAxis(Br,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zt.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$n.copy(t):$n.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zt.lookAt(vn,$n,this.up):Zt.lookAt($n,vn,this.up),this.quaternion.setFromRotationMatrix(Zt),s&&(Zt.extractRotation(s.matrixWorld),We.setFromRotationMatrix(Zt),this.quaternion.premultiply(We.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zr),Xe.child=t,this.dispatchEvent(Xe),Xe.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Aa),os.child=t,this.dispatchEvent(os),os.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zt.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zr),Xe.child=t,this.dispatchEvent(Xe),Xe.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vn,t,Ta),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vn,Ea,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Nt.DEFAULT_UP=new x(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var yo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fe={h:0,s:0,l:0},Qn={h:0,s:0,l:0};function as(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var H=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ht){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Dt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Dt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Dt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Dt.workingColorSpace){if(t=js(t,1),e=q(e,0,1),n=q(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=as(o,r,t+1/3),this.g=as(o,r,t),this.b=as(o,r,t-1/3)}return Dt.colorSpaceToWorking(this,s),this}setStyle(t,e=ht){function n(r){r!==void 0&&parseFloat(r)<1&&rt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:rt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);rt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ht){let n=yo[t.toLowerCase()];return n!==void 0?this.setHex(n,e):rt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jt(t.r),this.g=jt(t.g),this.b=jt(t.b),this}copyLinearToSRGB(t){return this.r=nn(t.r),this.g=nn(t.g),this.b=nn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ht){return Dt.workingToColorSpace(xt.copy(this),t),Math.round(q(xt.r*255,0,255))*65536+Math.round(q(xt.g*255,0,255))*256+Math.round(q(xt.b*255,0,255))}getHexString(t=ht){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Dt.workingColorSpace){Dt.workingToColorSpace(xt.copy(this),e);let n=xt.r,s=xt.g,r=xt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Dt.workingColorSpace){return Dt.workingToColorSpace(xt.copy(this),e),t.r=xt.r,t.g=xt.g,t.b=xt.b,t}getStyle(t=ht){Dt.workingToColorSpace(xt.copy(this),t);let e=xt.r,n=xt.g,s=xt.b;return t!==ht?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fe),this.setHSL(fe.h+t,fe.s+e,fe.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fe),t.getHSL(Qn);let n=En(fe.h,Qn.h,e),s=En(fe.s,Qn.s,e),r=En(fe.l,Qn.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xt=new H;H.NAMES=yo;var Rn=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new lt,this.environmentIntensity=1,this.environmentRotation=new lt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},zt=new x,Jt=new x,ls=new x,Kt=new x,qe=new x,Ye=new x,Vr=new x,cs=new x,us=new x,hs=new x,fs=new dt,ds=new dt,ps=new dt,ge=class i{constructor(t=new x,e=new x,n=new x){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zt.subVectors(t,e),s.cross(zt);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zt.subVectors(s,e),Jt.subVectors(n,e),ls.subVectors(t,e);let o=zt.dot(zt),a=zt.dot(Jt),l=zt.dot(ls),c=Jt.dot(Jt),u=Jt.dot(ls),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,p=(o*u-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Kt)===null?!1:Kt.x>=0&&Kt.y>=0&&Kt.x+Kt.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Kt)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kt.x),l.addScaledVector(o,Kt.y),l.addScaledVector(a,Kt.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return fs.setScalar(0),ds.setScalar(0),ps.setScalar(0),fs.fromBufferAttribute(t,e),ds.fromBufferAttribute(t,n),ps.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(fs,r.x),o.addScaledVector(ds,r.y),o.addScaledVector(ps,r.z),o}static isFrontFacing(t,e,n,s){return zt.subVectors(n,e),Jt.subVectors(t,e),zt.cross(Jt).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zt.subVectors(this.c,this.b),Jt.subVectors(this.a,this.b),zt.cross(Jt).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;qe.subVectors(s,n),Ye.subVectors(r,n),cs.subVectors(t,n);let l=qe.dot(cs),c=Ye.dot(cs);if(l<=0&&c<=0)return e.copy(n);us.subVectors(t,s);let u=qe.dot(us),h=Ye.dot(us);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(qe,o);hs.subVectors(t,r);let d=qe.dot(hs),p=Ye.dot(hs);if(p>=0&&d<=p)return e.copy(r);let m=d*c-l*p;if(m<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Ye,a);let _=u*p-d*h;if(_<=0&&h-u>=0&&d-p>=0)return Vr.subVectors(r,s),a=(h-u)/(h-u+(d-p)),e.copy(s).addScaledVector(Vr,a);let v=1/(_+m+f);return o=m*v,a=f*v,e.copy(n).addScaledVector(qe,o).addScaledVector(Ye,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kt=class{constructor(t=new x(1/0,1/0,1/0),e=new x(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vt.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vt.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vt.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vt):Vt.fromBufferAttribute(r,o),Vt.applyMatrix4(t.matrixWorld),this.expandByPoint(Vt);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jn.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jn.copy(n.boundingBox)),jn.applyMatrix4(t.matrixWorld),this.union(jn)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vt),Vt.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yn),ti.subVectors(this.max,yn),Ze.subVectors(t.a,yn),Je.subVectors(t.b,yn),Ke.subVectors(t.c,yn),de.subVectors(Je,Ze),pe.subVectors(Ke,Je),Ae.subVectors(Ze,Ke);let e=[0,-de.z,de.y,0,-pe.z,pe.y,0,-Ae.z,Ae.y,de.z,0,-de.x,pe.z,0,-pe.x,Ae.z,0,-Ae.x,-de.y,de.x,0,-pe.y,pe.x,0,-Ae.y,Ae.x,0];return!ms(e,Ze,Je,Ke,ti)||(e=[1,0,0,0,1,0,0,0,1],!ms(e,Ze,Je,Ke,ti))?!1:(ei.crossVectors(de,pe),e=[ei.x,ei.y,ei.z],ms(e,Ze,Je,Ke,ti))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vt).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vt).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($t[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$t[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$t[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$t[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$t[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$t[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$t[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$t[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($t),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$t=[new x,new x,new x,new x,new x,new x,new x,new x],Vt=new x,jn=new kt,Ze=new x,Je=new x,Ke=new x,de=new x,pe=new x,Ae=new x,yn=new x,ti=new x,ei=new x,we=new x;function ms(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){we.fromArray(i,r);let a=s.x*Math.abs(we.x)+s.y*Math.abs(we.y)+s.z*Math.abs(we.z),l=t.dot(we),c=e.dot(we),u=n.dot(we);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var at=new x,ni=new K,wa=0,ft=class extends te{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wa++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xo,this.updateRanges=[],this.gpuType=$s,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ni.fromBufferAttribute(this,e),ni.applyMatrix3(t),this.setXY(e,ni.x,ni.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)at.fromBufferAttribute(this,e),at.applyMatrix3(t),this.setXYZ(e,at.x,at.y,at.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)at.fromBufferAttribute(this,e),at.applyMatrix4(t),this.setXYZ(e,at.x,at.y,at.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)at.fromBufferAttribute(this,e),at.applyNormalMatrix(t),this.setXYZ(e,at.x,at.y,at.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)at.fromBufferAttribute(this,e),at.transformDirection(t),this.setXYZ(e,at.x,at.y,at.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=je(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=vt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=je(e,this.array)),e}setX(t,e){return this.normalized&&(e=vt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=je(e,this.array)),e}setY(t,e){return this.normalized&&(e=vt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=je(e,this.array)),e}setZ(t,e){return this.normalized&&(e=vt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=je(e,this.array)),e}setW(t,e){return this.normalized&&(e=vt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=vt(e,this.array),n=vt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=vt(e,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=vt(e,this.array),n=vt(n,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var wi=class extends ft{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ci=class extends ft{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var sn=class extends ft{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ca=new kt,Sn=new x,_s=new x,ee=class{constructor(t=new x,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ca.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sn.subVectors(t,this.center);let e=Sn.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Sn,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_s.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sn.copy(t.center).add(_s)),this.expandByPoint(Sn.copy(t.center).sub(_s))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pa=0,Lt=new Y,gs=new Nt,$e=new x,Rt=new kt,Mn=new kt,ut=new x,Ot=class i extends te{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pa++}),this.uuid=be(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jo(t)?Ci:wi)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new k().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Lt.makeRotationFromQuaternion(t),this.applyMatrix4(Lt),this}rotateX(t){return Lt.makeRotationX(t),this.applyMatrix4(Lt),this}rotateY(t){return Lt.makeRotationY(t),this.applyMatrix4(Lt),this}rotateZ(t){return Lt.makeRotationZ(t),this.applyMatrix4(Lt),this}translate(t,e,n){return Lt.makeTranslation(t,e,n),this.applyMatrix4(Lt),this}scale(t,e,n){return Lt.makeScale(t,e,n),this.applyMatrix4(Lt),this}lookAt(t){return gs.lookAt(t),gs.updateMatrix(),this.applyMatrix4(gs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($e).negate(),this.translate($e.x,$e.y,$e.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new sn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kt);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new x(-1/0,-1/0,-1/0),new x(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Rt.setFromBufferAttribute(r),this.morphTargetsRelative?(ut.addVectors(this.boundingBox.min,Rt.min),this.boundingBox.expandByPoint(ut),ut.addVectors(this.boundingBox.max,Rt.max),this.boundingBox.expandByPoint(ut)):(this.boundingBox.expandByPoint(Rt.min),this.boundingBox.expandByPoint(Rt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ee);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new x,1/0);return}if(t){let n=this.boundingSphere.center;if(Rt.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Mn.setFromBufferAttribute(a),this.morphTargetsRelative?(ut.addVectors(Rt.min,Mn.min),Rt.expandByPoint(ut),ut.addVectors(Rt.max,Mn.max),Rt.expandByPoint(ut)):(Rt.expandByPoint(Mn.min),Rt.expandByPoint(Mn.max))}Rt.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ut.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ut));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ut.fromBufferAttribute(a,c),l&&($e.fromBufferAttribute(t,c),ut.add($e)),s=Math.max(s,n.distanceToSquared(ut))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new x,l[A]=new x;let c=new x,u=new x,h=new x,f=new K,d=new K,p=new K,m=new x,_=new x;function v(A,C,R){c.fromBufferAttribute(n,A),u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,R),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,R),u.sub(c),h.sub(c),d.sub(f),p.sub(f);let N=1/(d.x*p.y-p.x*d.y);isFinite(N)&&(m.copy(u).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(N),_.copy(h).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(N),a[A].add(m),a[C].add(m),a[R].add(m),l[A].add(_),l[C].add(_),l[R].add(_))}let g=this.groups;g.length===0&&(g=[{start:0,count:t.count}]);for(let A=0,C=g.length;A<C;++A){let R=g[A],N=R.start,L=R.count;for(let I=N,O=N+L;I<O;I+=3)v(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let S=new x,M=new x,b=new x,T=new x;function w(A){b.fromBufferAttribute(s,A),T.copy(b);let C=a[A];S.copy(C),S.sub(b.multiplyScalar(b.dot(C))).normalize(),M.crossVectors(T,C);let N=M.dot(l[A])<0?-1:1;o.setXYZW(A,S.x,S.y,S.z,N)}for(let A=0,C=g.length;A<C;++A){let R=g[A],N=R.start,L=R.count;for(let I=N,O=N+L;I<O;I+=3)w(t.getX(I+0)),w(t.getX(I+1)),w(t.getX(I+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ft(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new x,r=new x,o=new x,a=new x,l=new x,c=new x,u=new x,h=new x;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),m=t.getX(f+1),_=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,_),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ut.fromBufferAttribute(t,e),ut.normalize(),t.setXYZ(e,ut.x,ut.y,ut.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let m=0,_=l.length;m<_;m++){a.isInterleavedBufferAttribute?d=l[m]*a.data.stride+a.offset:d=l[m]*u;for(let v=0;v<u;v++)f[p++]=c[d++]}return new ft(f,u,h)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xs=new x,Ra=new x,Ia=new k,Pi=class{constructor(t=new x(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=xs.subVectors(n,e).cross(Ra.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(xs),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ia.getNormalMatrix(t),s=this.coplanarPoint(xs).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},La=0,Le=class extends te{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:La++}),this.uuid=be(),this.name="",this.type="Material",this.blending=so,this.side=Ne,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zi,this.blendDst=Vi,this.blendEquation=Me,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=go,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gi,this.stencilZFail=gi,this.stencilZPass=gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){rt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){rt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new H().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Pi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new K().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Qt=new x,vs=new x,ii=new x,si=new x,In=class{constructor(t=new x,e=new x(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qt)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qt.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qt.copy(this.origin).addScaledVector(this.direction,e),Qt.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vs.copy(t).add(e).multiplyScalar(.5),ii.copy(e).sub(t).normalize(),si.copy(this.origin).sub(vs);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ii),a=si.dot(this.direction),l=-si.dot(ii),c=si.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*l-a,f=o*a-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let m=1/u;h*=m,f*=m,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(vs).addScaledVector(ii,f),d}intersectSphere(t,e){if(t.radius<0)return null;Qt.subVectors(t.center,this.origin);let n=Qt.dot(this.direction),s=Qt.dot(Qt)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qt)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,m=e.y-o.y,_=e.z-o.z,v=n.x-o.x,g=n.y-o.y,S=n.z-o.z,M=Math.abs(l),b=Math.abs(c),T=Math.abs(u),w,A,C,R,N,L,I,O,B,W,J,X;if(M>=b&&M>=T?(C=l,L=h,B=p,X=v,l>=0?(w=c,A=u,R=f,N=d,I=m,O=_,W=g,J=S):(w=u,A=c,R=d,N=f,I=_,O=m,W=S,J=g)):b>=T?(C=c,L=f,B=m,X=g,c>=0?(w=u,A=l,R=d,N=h,I=_,O=p,W=S,J=v):(w=l,A=u,R=h,N=d,I=p,O=_,W=v,J=S)):(C=u,L=d,B=_,X=S,u>=0?(w=l,A=c,R=h,N=f,I=p,O=m,W=v,J=g):(w=c,A=l,R=f,N=h,I=m,O=p,W=g,J=v)),C===0)return null;let Q=w/C,st=A/C,et=1/C,mt=R-Q*L,nt=N-st*L,bt=I-Q*B,It=O-st*B,Tt=W-Q*X,Et=J-st*X,At=Tt*It-Et*bt,Ft=mt*Et-nt*Tt,Ut=bt*nt-It*mt;if(s){if(At<0||Ft<0||Ut<0)return null}else if((At<0||Ft<0||Ut<0)&&(At>0||Ft>0||Ut>0))return null;let Ht=At+Ft+Ut;if(Ht===0)return null;let wt=et*(At*L+Ft*B+Ut*X);return(Ht>0?wt<0:wt>0)?null:this.at(wt/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class extends Le{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new H(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lt,this.combine=ki,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},kr=new Y,Ce=new In,ri=new ee,Hr=new x,oi=new x,ai=new x,li=new x,ys=new x,ci=new x,Gr=new x,ui=new x,ne=class extends Nt{constructor(t=new Ot,e=new ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ci.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(ys.fromBufferAttribute(h,t),o?ci.addScaledVector(ys,u):ci.addScaledVector(ys.sub(e),u))}e.add(ci)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ri.copy(n.boundingSphere),ri.applyMatrix4(r),Ce.copy(t.ray).recast(t.near),!(ri.containsPoint(Ce.origin)===!1&&(Ce.intersectSphere(ri,Hr)===null||Ce.origin.distanceToSquared(Hr)>(t.far-t.near)**2))&&(kr.copy(r).invert(),Ce.copy(t.ray).applyMatrix4(kr),!(n.boundingBox!==null&&Ce.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ce)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=f.length;p<m;p++){let _=f[p],v=o[_.materialIndex],g=Math.max(_.start,d.start),S=Math.min(a.count,Math.min(_.start+_.count,d.start+d.count));for(let M=g,b=S;M<b;M+=3){let T=a.getX(M),w=a.getX(M+1),A=a.getX(M+2);s=hi(this,v,t,n,c,u,h,T,w,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let _=p,v=m;_<v;_+=3){let g=a.getX(_),S=a.getX(_+1),M=a.getX(_+2);s=hi(this,o,t,n,c,u,h,g,S,M),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,m=f.length;p<m;p++){let _=f[p],v=o[_.materialIndex],g=Math.max(_.start,d.start),S=Math.min(l.count,Math.min(_.start+_.count,d.start+d.count));for(let M=g,b=S;M<b;M+=3){let T=M,w=M+1,A=M+2;s=hi(this,v,t,n,c,u,h,T,w,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let _=p,v=m;_<v;_+=3){let g=_,S=_+1,M=_+2;s=hi(this,o,t,n,c,u,h,g,S,M),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function Da(i,t,e,n,s,r,o,a){let l;if(t.side===io?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ne,a),l===null)return null;ui.copy(a),ui.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ui);return c<e.near||c>e.far?null:{distance:c,point:ui.clone(),object:i}}function hi(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,oi),i.getVertexPosition(l,ai),i.getVertexPosition(c,li);let u=Da(i,t,e,n,oi,ai,li,Gr);if(u){let h=new x;ge.getBarycoord(Gr,oi,ai,li,h),s&&(u.uv=ge.getInterpolatedAttribute(s,a,l,c,h,new K)),r&&(u.uv1=ge.getInterpolatedAttribute(r,a,l,c,h,new K)),o&&(u.normal=ge.getInterpolatedAttribute(o,a,l,c,h,new x),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new x,materialIndex:0};ge.getNormal(oi,ai,li,f.normal),u.face=f,u.barycoord=h}return u}var bn=new dt,Wr=new dt,Xr=new dt,Na=new dt,qr=new Y,fi=new x,Ss=new ee,Yr=new Y,Ms=new In,Ln=class extends ne{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rs,this.bindMatrix=new Y,this.bindMatrixInverse=new Y,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new kt),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,fi),this.boundingBox.expandByPoint(fi)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ee),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,fi),this.boundingSphere.expandByPoint(fi)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(s),t.ray.intersectsSphere(Ss)!==!1&&(Yr.copy(s).invert(),Ms.copy(t.ray).applyMatrix4(Yr),!(this.boundingBox!==null&&Ms.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ms)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new dt,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Rs?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ao?this.bindMatrixInverse.copy(this.bindMatrix).invert():rt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Wr.fromBufferAttribute(s.attributes.skinIndex,t),Xr.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(bn.copy(e),e.set(0,0,0,0)):(bn.set(...e,1),e.set(0,0,0)),bn.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Xr.getComponent(r);if(o!==0){let a=Wr.getComponent(r);qr.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Na.copy(bn).applyMatrix4(qr),o)}}return e.isVector4&&(e.w=bn.w),e.applyMatrix4(this.bindMatrixInverse)}},rn=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ie=class extends Wt{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ls,u=Ls,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zr=new Y,Oa=new Y,Dn=class i{constructor(t=[],e=[]){this.uuid=be(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){rt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Y)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Y;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Oa;Zr.multiplyMatrices(a,e[r]),Zr.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ie(e,t,t,Hn,$s);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(rt("Skeleton: No bone found with UUID:",r),o=new rn),this.bones.push(o),this.boneInverses.push(new Y().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}};function tr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Jr(s))s.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Jr(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function yt(i){let t={};for(let e=0;e<i.length;e++){let n=tr(i[e]);for(let s in n)t[s]=n[s]}return t}function Jr(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Fa(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}var Ua=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ba=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends Le{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ua,this.fragmentShader=Ba,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=tr(t.uniforms),this.uniformsGroups=Fa(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new H().setHex(s.value);break;case"v2":this.uniforms[n].value=new K().fromArray(s.value);break;case"v3":this.uniforms[n].value=new x().fromArray(s.value);break;case"v4":this.uniforms[n].value=new dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new k().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Y().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}};var on=class extends Le{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new H(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qs,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},On=class extends on{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new K(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return q(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new H(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new H(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new H(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Fn=class extends Le{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new H(16777215),this.specular=new H(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qs,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lt,this.combine=ki,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function _e(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function xi(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function za(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Kr(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)s[o++]=i[a+l]}return s}function Va(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}var ye=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ri=class extends ye{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Re,endingEnd:Re}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ie:r=t,a=2*e-n;break;case wn:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ie:o=t,l=2*n-e;break;case wn:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),m=p*p,_=m*p,v=-f*_+2*f*m-f*p,g=(1+f)*_+(-1.5-2*f)*m+(-.5+f)*p+1,S=(-1-d)*_+(1.5+d)*m+.5*p,M=d*_-d*m;for(let b=0;b!==a;++b)r[b]=v*o[u+b]+g*o[c+b]+S*o[l+b]+M*o[h+b];return r}},Un=class extends ye{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Ii=class extends ye{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Li=class extends ye{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-e)/(s-e),m=1-p;for(let _=0;_!==a;++_)r[_]=o[c+_]*m+o[l+_]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let m=o[c+p],_=o[l+p],v=d*f+p*2,g=h[v],S=h[v+1],M=t*f+p*2,b=u[M],T=u[M+1],w=Ha(n,e,g,b,s);r[p]=So(w,m,S,T,_)}return r}};function So(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ka(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ha(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=So(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=ka(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ct=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_e(e,this.TimeBufferType),this.values=_e(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_e(t.times,Array),values:_e(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),xi(t.settings)&&(n.settings={inTangents:_e(t.settings.inTangents,Array),outTangents:_e(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ii(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Un(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ri(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Li(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case An:e=this.InterpolantFactoryMethodDiscrete;break;case Si:e=this.InterpolantFactoryMethodLinear;break;case mi:e=this.InterpolantFactoryMethodSmooth;break;case Ds:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return rt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return An;case this.InterpolantFactoryMethodLinear:return Si;case this.InterpolantFactoryMethodSmooth:return mi;case this.InterpolantFactoryMethodBezier:return Ds}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;xi(this.settings)&&($r(this.settings.inTangents,t),$r(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ot("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ot("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ot("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&ta(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ot("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===mi,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let m=e[h+p];if(m!==e[f+p]||m!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,xi(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $r(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ct.prototype.ValueTypeName="";Ct.prototype.TimeBufferType=Float32Array;Ct.prototype.ValueBufferType=Float32Array;Ct.prototype.DefaultInterpolation=Si;var se=class extends Ct{constructor(t,e,n){super(t,e,n)}};se.prototype.ValueTypeName="bool";se.prototype.ValueBufferType=Array;se.prototype.DefaultInterpolation=An;se.prototype.InterpolantFactoryMethodLinear=void 0;se.prototype.InterpolantFactoryMethodSmooth=void 0;var Bn=class extends Ct{constructor(t,e,n,s){super(t,e,n,s)}};Bn.prototype.ValueTypeName="color";var an=class extends Ct{constructor(t,e,n,s){super(t,e,n,s)}};an.prototype.ValueTypeName="number";var Di=class extends ye{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)j.slerpFlat(r,0,o,c-a,o,c,l);return r}},ln=class extends Ct{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Di(this.times,this.values,this.getValueSize(),t)}};ln.prototype.ValueTypeName="quaternion";ln.prototype.InterpolantFactoryMethodSmooth=void 0;var re=class extends Ct{constructor(t,e,n){super(t,e,n)}};re.prototype.ValueTypeName="string";re.prototype.ValueBufferType=Array;re.prototype.DefaultInterpolation=An;re.prototype.InterpolantFactoryMethodLinear=void 0;re.prototype.InterpolantFactoryMethodSmooth=void 0;var oe=class extends Ct{constructor(t,e,n,s){super(t,e,n,s)}};oe.prototype.ValueTypeName="vector";var ae=class{constructor(t="",e=-1,n=[],s=Gi){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=be(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Wa(n[o]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(Ct.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=za(l);l=Kr(l,1,u),c=Kr(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new an(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Ga(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return an;case"vector":case"vector2":case"vector3":case"vector4":return oe;case"color":return Bn;case"quaternion":return ln;case"bool":case"boolean":return se;case"string":return re}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Wa(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Ga(i.type);if(i.times===void 0){let n=[],s=[];Va(i.keys,n,s,"value"),i.times=n,i.values=s}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),xi(i.settings)&&(e.settings={inTangents:_e(i.settings.inTangents,Float32Array),outTangents:_e(i.settings.outTangents,Float32Array)}),e}var vi={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Qr(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Qr(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Qr(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ni=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mo=new Ni,cn=class{constructor(t){this.manager=t!==void 0?t:Mo,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};cn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qe=new WeakMap,Oi=class extends cn{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=vi.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=Qe.get(o);h===void 0&&(h=[],Qe.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=Mi("img");function l(){u(),e&&e(this);let h=Qe.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Qe.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),vi.remove(`image:${t}`);let f=Qe.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}Qe.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),vi.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var De=class extends cn{constructor(t){super(t)}load(t,e,n,s){let r=new Wt,o=new Oi(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var di=new x,pi=new j,Gt=new x,Fi=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Y,this.projectionMatrix=new Y,this.projectionMatrixInverse=new Y,this.coordinateSystem=tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(di,pi,Gt),Gt.x===1&&Gt.y===1&&Gt.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(di,pi,Gt.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(di,pi,Gt),Gt.x===1&&Gt.y===1&&Gt.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(di,pi,Gt.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},me=new x,jr=new K,to=new K,zn=class extends Fi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cn*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Tn*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cn*2*Math.atan(Math.tan(Tn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){me.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(me.x,me.y).multiplyScalar(-t/me.z),me.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(me.x,me.y).multiplyScalar(-t/me.z)}getViewSize(t,e){return this.getViewBounds(t,jr,to),e.subVectors(to,jr)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Tn*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ui=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,r,o;switch(e){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,s=this.valueSize,r=t*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=e}else{o+=e;let a=e/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,s=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,s,l,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,s);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let r=n,o=s;r!==o;++r)e[r]=e[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,s){j.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,r){let o=this._workIndex*r;j.multiplyQuaternionsFlat(t,o,t,e,t,n),j.slerpFlat(t,e,t,e,t,o,s)}_lerp(t,e,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=e+a;t[l]=t[l]*o+t[n+a]*s}}_lerpAdditive(t,e,n,s,r){for(let o=0;o!==r;++o){let a=e+o;t[a]=t[a]+t[n+o]*s}}},er="\\[\\]\\.:\\/",Xa=new RegExp("["+er+"]","g"),nr="[^"+er+"]",qa="[^"+er.replace("\\.","")+"]",Ya=/((?:WC+[\/:])*)/.source.replace("WC",nr),Za=/(WCOD+)?/.source.replace("WCOD",qa),Ja=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nr),Ka=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nr),$a=new RegExp("^"+Ya+Za+Ja+Ka+"$"),Qa=["material","materials","bones","map"],Us=class{constructor(t,e,n){let s=n||tt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},tt=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xa,"")}static parseTrackName(t){let e=$a.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qa.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tt.Composite=Us;tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tt.prototype.GetterByBindingType=[tt.prototype._getValue_direct,tt.prototype._getValue_array,tt.prototype._getValue_arrayElement,tt.prototype._getValue_toArray];tt.prototype.SetterByBindingTypeAndVersioning=[[tt.prototype._setValue_direct,tt.prototype._setValue_direct_setNeedsUpdate,tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_array,tt.prototype._setValue_array_setNeedsUpdate,tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_arrayElement,tt.prototype._setValue_arrayElement_setNeedsUpdate,tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_fromArray,tt.prototype._setValue_fromArray_setNeedsUpdate,tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bi=class{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;let r=e.tracks,o=r.length,a=new Array(o),l={endingStart:Re,endingEnd:Re};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=po,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let s=this._clip.duration,r=t._clip.duration,o=r/s,a=s/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let o=this._updateTime(e),a=this._updateWeight(t);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case _o:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case Gi:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(s,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,s=this.time+t,r=this._loopCount,o=n===mo;if(t===0)return r===-1?s:o&&(r&1)===1?e-s:s;if(n===fo){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=e||s<0){let a=Math.floor(s/e);s-=e*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return e-s}return s}_setEndings(t,e,n){let s=this._interpolantSettings;n?(s.endingStart=Ie,s.endingEnd=Ie):(t?s.endingStart=this.zeroSlopeAtStart?Ie:Re:s.endingStart=wn,e?s.endingEnd=this.zeroSlopeAtEnd?Ie:Re:s.endingEnd=wn)}_scheduleFading(t,e,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=e,a[1]=r+t,l[1]=n,this}},ja=new Float32Array(1),Vn=class extends te{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,s=t._clip.tracks,r=s.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let f=s[h],d=f.name,p=u[d];if(p!==void 0)++p.referenceCount,o[h]=p;else{if(p=o[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let m=e&&e._propertyBindings[h].binding.parsedPath;p=new Ui(tt.create(n,d,m),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),o[h]=p}a[h].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,s=t._clip.uuid,r=this._actionsByClip[s];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,s,n)}let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let s=this._actions,r=this._actionsByClip,o=r[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=o;else{let a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=s.length,s.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=t._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),t._byClipCacheIndex=null;let h=a.actionByRoot,f=(t._localRoot||this._root).uuid;delete h[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[e];o===void 0&&(o={},s[e]=o),o[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new Un(new Float32Array(2),new Float32Array(2),1,ja),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,r=e[s];t.__cacheIndex=s,e[s]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let s=e||this._root,r=s.uuid,o=typeof t=="string"?ae.findByName(s,t):t,a=o!==null?o.uuid:t,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Gi),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new Bi(this,o,e,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(t,e){let n=e||this._root,s=n.uuid,r=typeof t=="string"?ae.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,s=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(s,t,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,e[u]=h,e.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[e];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Bs=class i{static{i.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");var tl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,el=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,nl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,il=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rl=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ol=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,al=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ll=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,cl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ul=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fl=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,dl=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,pl=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ml=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,_l=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ml=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,bl=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Tl=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,El=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Al=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rl="gl_FragColor = linearToOutputTexel( gl_FragColor );",Il=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ll=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Dl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Nl=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ol=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fl=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ul=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kl=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Hl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wl=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xl=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,ql=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Yl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zl=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kl=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$l=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ql=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,jl=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,tc=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ec=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nc=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ic=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ac=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,uc=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_c=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,gc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,vc=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,yc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bc=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Tc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ec=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ac=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pc=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Rc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ic=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Oc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fc=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Uc=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Bc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,zc=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Vc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kc=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Hc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gc=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Wc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yc=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zc=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Jc=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Kc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$c=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Qc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,jc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eu=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iu=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,su=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ru=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ou=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,au=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,lu=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,cu=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,uu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fu=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,du=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pu=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,mu=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_u=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gu=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xu=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,vu=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yu=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Su=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Mu=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bu=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tu=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Eu=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Au=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wu=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cu=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Pu=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ru=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Iu=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lu=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Du=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Z={alphahash_fragment:tl,alphahash_pars_fragment:el,alphamap_fragment:nl,alphamap_pars_fragment:il,alphatest_fragment:sl,alphatest_pars_fragment:rl,aomap_fragment:ol,aomap_pars_fragment:al,batching_pars_vertex:ll,batching_vertex:cl,begin_vertex:ul,beginnormal_vertex:hl,bsdfs:fl,iridescence_fragment:dl,bumpmap_pars_fragment:pl,clipping_planes_fragment:ml,clipping_planes_pars_fragment:_l,clipping_planes_pars_vertex:gl,clipping_planes_vertex:xl,color_fragment:vl,color_pars_fragment:yl,color_pars_vertex:Sl,color_vertex:Ml,common:bl,cube_uv_reflection_fragment:Tl,defaultnormal_vertex:El,displacementmap_pars_vertex:Al,displacementmap_vertex:wl,emissivemap_fragment:Cl,emissivemap_pars_fragment:Pl,colorspace_fragment:Rl,colorspace_pars_fragment:Il,envmap_fragment:Ll,envmap_common_pars_fragment:Dl,envmap_pars_fragment:Nl,envmap_pars_vertex:Ol,envmap_physical_pars_fragment:ql,envmap_vertex:Fl,fog_vertex:Ul,fog_pars_vertex:Bl,fog_fragment:zl,fog_pars_fragment:Vl,gradientmap_pars_fragment:kl,lightmap_pars_fragment:Hl,lights_lambert_fragment:Gl,lights_lambert_pars_fragment:Wl,lights_pars_begin:Xl,lights_toon_fragment:Yl,lights_toon_pars_fragment:Zl,lights_phong_fragment:Jl,lights_phong_pars_fragment:Kl,lights_physical_fragment:$l,lights_physical_pars_fragment:Ql,lights_fragment_begin:jl,lights_fragment_maps:tc,lights_fragment_end:ec,lightprobes_pars_fragment:nc,logdepthbuf_fragment:ic,logdepthbuf_pars_fragment:sc,logdepthbuf_pars_vertex:rc,logdepthbuf_vertex:oc,map_fragment:ac,map_pars_fragment:lc,map_particle_fragment:cc,map_particle_pars_fragment:uc,metalnessmap_fragment:hc,metalnessmap_pars_fragment:fc,morphinstance_vertex:dc,morphcolor_vertex:pc,morphnormal_vertex:mc,morphtarget_pars_vertex:_c,morphtarget_vertex:gc,normal_fragment_begin:xc,normal_fragment_maps:vc,normal_pars_fragment:yc,normal_pars_vertex:Sc,normal_vertex:Mc,normalmap_pars_fragment:bc,clearcoat_normal_fragment_begin:Tc,clearcoat_normal_fragment_maps:Ec,clearcoat_pars_fragment:Ac,iridescence_pars_fragment:wc,opaque_fragment:Cc,packing:Pc,premultiplied_alpha_fragment:Rc,project_vertex:Ic,dithering_fragment:Lc,dithering_pars_fragment:Dc,roughnessmap_fragment:Nc,roughnessmap_pars_fragment:Oc,shadowmap_pars_fragment:Fc,shadowmap_pars_vertex:Uc,shadowmap_vertex:Bc,shadowmask_pars_fragment:zc,skinbase_vertex:Vc,skinning_pars_vertex:kc,skinning_vertex:Hc,skinnormal_vertex:Gc,specularmap_fragment:Wc,specularmap_pars_fragment:Xc,tonemapping_fragment:qc,tonemapping_pars_fragment:Yc,transmission_fragment:Zc,transmission_pars_fragment:Jc,uv_pars_fragment:Kc,uv_pars_vertex:$c,uv_vertex:Qc,worldpos_vertex:jc,background_vert:tu,background_frag:eu,backgroundCube_vert:nu,backgroundCube_frag:iu,cube_vert:su,cube_frag:ru,depth_vert:ou,depth_frag:au,distance_vert:lu,distance_frag:cu,equirect_vert:uu,equirect_frag:hu,linedashed_vert:fu,linedashed_frag:du,meshbasic_vert:pu,meshbasic_frag:mu,meshlambert_vert:_u,meshlambert_frag:gu,meshmatcap_vert:xu,meshmatcap_frag:vu,meshnormal_vert:yu,meshnormal_frag:Su,meshphong_vert:Mu,meshphong_frag:bu,meshphysical_vert:Tu,meshphysical_frag:Eu,meshtoon_vert:Au,meshtoon_frag:wu,points_vert:Cu,points_frag:Pu,shadow_vert:Ru,shadow_frag:Iu,sprite_vert:Lu,sprite_frag:Du},F={common:{diffuse:{value:new H(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new k},alphaMap:{value:null},alphaMapTransform:{value:new k},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new k}},envmap:{envMap:{value:null},envMapRotation:{value:new k},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new k}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new k}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new k},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new k},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new k},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new k}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new k}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new k}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new x},probesMax:{value:new x},probesResolution:{value:new x}},points:{diffuse:{value:new H(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new k},alphaTest:{value:0},uvTransform:{value:new k}},sprite:{diffuse:{value:new H(16777215)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new k},alphaMap:{value:null},alphaMapTransform:{value:new k},alphaTest:{value:0}}},bo={basic:{uniforms:yt([F.common,F.specularmap,F.envmap,F.aomap,F.lightmap,F.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:yt([F.common,F.specularmap,F.envmap,F.aomap,F.lightmap,F.emissivemap,F.bumpmap,F.normalmap,F.displacementmap,F.fog,F.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:yt([F.common,F.specularmap,F.envmap,F.aomap,F.lightmap,F.emissivemap,F.bumpmap,F.normalmap,F.displacementmap,F.fog,F.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:yt([F.common,F.envmap,F.aomap,F.lightmap,F.emissivemap,F.bumpmap,F.normalmap,F.displacementmap,F.roughnessmap,F.metalnessmap,F.fog,F.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:yt([F.common,F.aomap,F.lightmap,F.emissivemap,F.bumpmap,F.normalmap,F.displacementmap,F.gradientmap,F.fog,F.lights,{emissive:{value:new H(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:yt([F.common,F.bumpmap,F.normalmap,F.displacementmap,F.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:yt([F.points,F.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:yt([F.common,F.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:yt([F.common,F.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:yt([F.common,F.bumpmap,F.normalmap,F.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:yt([F.sprite,F.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new k},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new k}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:yt([F.common,F.displacementmap,{referencePosition:{value:new x},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:yt([F.lights,F.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};bo.physical={uniforms:yt([bo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new k},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new k},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new k},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new k},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new k},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new k},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new k},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new k},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new k},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new k},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new k},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new k}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var Nu=new k;Nu.set(-1,0,0,0,1,0,0,0,1);var a_={[Hs]:"LINEAR_TONE_MAPPING",[Gs]:"REINHARD_TONE_MAPPING",[Ws]:"CINEON_TONE_MAPPING",[Xs]:"ACES_FILMIC_TONE_MAPPING",[Ys]:"AGX_TONE_MAPPING",[Zs]:"NEUTRAL_TONE_MAPPING",[qs]:"CUSTOM_TONE_MAPPING"};var l_=new Float32Array(16),c_=new Float32Array(9),u_=new Float32Array(4);var h_={[Hs]:"Linear",[Gs]:"Reinhard",[Ws]:"Cineon",[Xs]:"ACESFilmic",[Ys]:"AgX",[Zs]:"Neutral",[qs]:"Custom"};var f_={[eo]:"SHADOWMAP_TYPE_PCF",[no]:"SHADOWMAP_TYPE_VSM"};var d_={[lo]:"ENVMAP_TYPE_CUBE",[Ks]:"ENVMAP_TYPE_CUBE",[co]:"ENVMAP_TYPE_CUBE_UV"};var p_={[Ks]:"ENVMAP_MODE_REFRACTION"};var m_={[ki]:"ENVMAP_BLENDING_MULTIPLY",[ro]:"ENVMAP_BLENDING_MIX",[oo]:"ENVMAP_BLENDING_ADD"};var Ou=new k;Ou.set(-1,0,0,0,1,0,0,0,1);var __=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function ir(i,t=[]){let e=i.skeleton.bones,n=i.geometry.getAttribute("skinIndex"),s=i.geometry.getAttribute("skinWeight");if(!n||!s)return new Set(e.map((l,c)=>c));let r=new Set,o=new Map(e.map((l,c)=>[l,c])),a=l=>{for(;l!==void 0&&!r.has(l);)r.add(l),l=o.get(e[l].parent)};for(let l=0;l<n.count;l++)for(let c=0;c<Math.min(n.itemSize,s.itemSize);c++){if(s.getComponent(l,c)<=0)continue;let u=n.getComponent(l,c);if(!Number.isInteger(u)||u<0||u>=e.length)throw Error("Invalid wearable skin joint");a(u)}for(let l of t){let c=e.findIndex(u=>String(u.userData?.studioSourceName||u.name).toLowerCase()===l.toLowerCase());c>=0&&a(c)}return r}function To(i){let t=i.skinning??i.skin,e=Array.isArray(t)?t.map(s=>Array.isArray(s)?s:(s?.joints??[]).map((r,o)=>[r,s.weights?.[o]??0])):void 0;if(e?.some(s=>s.some(([r,o])=>r&&o>0)))return{...i,skinning:e,skin:e};let n=Array.isArray(i.hitbox)&&i.hitbox.length===i.position?.length?i.hitbox:[];if(n.length&&n.every(s=>typeof s=="string"&&s)){let s=n.map(r=>[[r,1]]);return{...i,skinning:s,skin:s,byHitbox:!0}}return{...i,...e?{skinning:e,skin:e}:{}}}function sr(i,t=0){if(!i.length)return null;let e=t%3;i.sort((s,r)=>s[e]-r[e]);let n=i.length>>1;return{p:i[n],axis:e,left:sr(i.slice(0,n),t+1),right:sr(i.slice(n+1),t+1)}}function rr(i,t,e=1/0){if(!i)return e;let n=t.reduce((a,l,c)=>a+(l-i.p[c])**2,0);e=Math.min(e,n);let s=t[i.axis]-i.p[i.axis],r=s<0?"left":"right",o=s<0?"right":"left";return e=rr(i[r],t,e),s*s<e&&(e=rr(i[o],t,e)),e}var Wi=class{constructor(t,e){this.models=t,this.toSource=e.clone().invert()}prepare(){if(this.frames)return;this.frames=new Map;let t=[],e=new x;for(let n of this.models)n.scene.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.getAttribute("position"),o=Math.max(1,Math.ceil(r.count/4e3));for(let a=0;a<r.count;a+=o)t.push(e.fromBufferAttribute(r,a).applyMatrix4(this.toSource).toArray());if(s.isSkinnedMesh){let a=ir(s);s.skeleton.bones.forEach((l,c)=>{if(!a.has(c))return;let u=l.userData.studioSourceName||l.name;this.frames.has(u)||this.frames.set(u,this.toSource.clone().multiply(s.skeleton.boneInverses[c].clone().invert()).multiply(new Y().makeScale(.0254,.0254,.0254)))})}});this.tree=sr(t),this.models=null}fit(t){let e=Object.values(t??{}).filter(s=>!s.bone&&!s.skinning?.some(r=>r?.length)&&s.position?.length);if(!e.length||(this.prepare(),!this.tree))return;let n=new x;for(let s of e){let r=Math.max(1,Math.ceil(s.position.length/64)),o=s.position.filter((l,c)=>c%r===0),a;for(let[l,c]of this.frames){let u=0;for(let h of o)u+=Math.sqrt(rr(this.tree,n.fromArray(h).applyMatrix4(c).toArray()));u/=o.length,(!a||u<a.error)&&(a={bone:l,error:u})}a&&a.error<6&&(s.bone=a.bone)}}};function Fu(i,t,e){let n=t.clone().invert(),s=new Map,r=new WeakMap;for(let l of i)if(l.isSkinnedMesh){let c=ir(l);l.skeleton.bones.forEach((u,h)=>{if(c.has(h))for(let f of new Set([u.userData.studioSourceName||u.name,u.name]))s.has(f.toLowerCase())||s.set(f.toLowerCase(),{bone:u,inverse:l.skeleton.boneInverses[h]})})}let o={traverse:l=>i.forEach(l)},a=new Wi([{scene:o}],t);return{skin(l,c){let u=l.clone().applyMatrix4(t),h=new x,f=0;for(let[d,p]of c){if(!(p>0))continue;let m=s.get(d.toLowerCase()),_=m?u.clone().applyMatrix4(m.inverse).applyMatrix4(m.bone.matrixWorld).applyMatrix4(n):e.skin(l,[[d,1]]);h.addScaledVector(_,p),f+=p}return f?h.divideScalar(f):l.clone()},snapshotData(l){if(r.has(l))return r.get(l);let c={...l};return c.byHitbox&&!c.skinning.every(([[u]])=>s.has(u.toLowerCase())||e?.bone?.(u))&&(delete c.skinning,delete c.skin),a.fit({snapshot:c}),r.set(l,c),c}}}var Fe=(i,t)=>typeof i=="number"?i:i?.m_nType==="PF_TYPE_LITERAL"?i.m_flLiteralValue??t:t;function Uu(i){let t=i.find(n=>n?.m_bReplaceTextureWithGradient&&n.m_Gradient?.m_Stops?.length);if(!t)return null;let e=t.m_TextureControls||{};return{stops:t.m_Gradient.m_Stops.map(n=>({at:n.m_flPosition??0,color:(n.m_Color||[255,255,255,255]).slice(0,4)})).sort((n,s)=>n.at-s.at),turns:(Math.round(Fe(e.m_flFinalTextureUVRotation,0)/90)%4+4)%4,offset:[Fe(e.m_flFinalTextureOffsetU,0),Fe(e.m_flFinalTextureOffsetV,0)]}}function Eo(i){return i?.m_nType==="PF_TYPE_COLLECTION_AGE"&&i.m_nMapType==="PF_MAP_TYPE_MULT"?{at:0,rate:i.m_flMultFactor??0}:{at:Fe(i,0),rate:0}}var Bu={SPRITECARD_TEXTURE_PP_SCALE_SHADER_EXTRA_DATA1:39,SPRITECARD_TEXTURE_PP_SCALE_SHADER_EXTRA_DATA2:40};function zu(i,t){let e=i.find(({index:a})=>!t.has(a));if(!e)return null;let{input:n}=e,s=n.m_TextureControls||{};if(n.m_nTextureBlendMode&&n.m_nTextureBlendMode!=="SPRITECARD_TEXTURE_BLEND_MULTIPLY")return null;let r=Eo(s.m_flFinalTextureOffsetU),o=Eo(s.m_flFinalTextureOffsetV);return{path:n.m_hTexture,luma:n.m_nTextureChannels==="SPRITECARD_TEXTURE_CHANNEL_MIX_A_RGBALPHA",blend:Fe(n.m_flTextureBlend,1),scale:[Fe(s.m_flFinalTextureScaleU,1),Fe(s.m_flFinalTextureScaleV,1)],offset:[r.at,o.at],rate:[r.rate,o.rate],random:s.m_bRandomizeOffsets===!0,field:Bu[s.m_nPerParticleScale]??null}}function Ao(i={}){let t=Array.isArray(i.m_vecTexturesInput)?i.m_vecTexturesInput:[],e=t.map((o,a)=>({input:o||{},index:a})).filter(({input:o})=>o.m_bEnabled!==!1).filter(({input:o})=>typeof o.m_hTexture=="string"&&o.m_hTexture.length>0).filter(({input:o})=>o.m_nTextureType!=="SPRITECARD_TEXTURE_UVDISTORTION"),n=e[0],s=n?.input.m_hTexture||(t.length?null:i.m_hTexture||null),r=e.find(({input:o,index:a})=>a!==n?.index&&(/\/alpha\//i.test(o.m_hTexture)||/SPRITECARD_TEXTURE_(?:ALPHA|MASK)/i.test(o.m_nTextureType||"")||/SPRITECARD_TEXTURE_CHANNEL_MIX_(?:A|RALPHA|GALPHA|BALPHA)$/i.test(o.m_nTextureChannels||"")));return{path:s,gradient:Uu(t),multiply:zu(e,new Set([n?.index,r?.index])),channel:n?.input.m_nTextureChannels||null,maskPath:r?.input.m_hTexture||null,alphaFromLuma:!!s&&/\/alpha\//i.test(s),tiled:!!s&&!r&&/(?:^|\/)tile(?:\/|_)[^/]*$|\/tile\//i.test(s),alphaChannelFromLuma:!!s&&n?.input.m_nTextureChannels==="SPRITECARD_TEXTURE_CHANNEL_MIX_A"&&(/\/lens_flare\//i.test(s)||/\/(?:combined_flare|anam_white_bloom)\.vtex$/i.test(s))}}function wo(i,t){return/(?:^|\/)tinker_cosmic_weapon_blob\.vmat(?:_c)?$/i.test(String(i||""))?{tint:t?.vectors?.g_vSpecularColor??[.75,.56,1],metalness:0,roughness:.55,clearcoat:0,opacity:.65}:{tint:t?.vectors?.g_vColorTint??[1,1,1],metalness:.35,roughness:.16,clearcoat:1,opacity:.9}}function or(i,t){return typeof i=="number"&&Number.isFinite(i)?i:i&&i.m_nType==="PF_TYPE_LITERAL"&&typeof i.m_flLiteralValue=="number"&&Number.isFinite(i.m_flLiteralValue)?i.m_flLiteralValue:t}function ar(i,t){return i&&typeof i=="object"?{...i,m_nType:"PF_TYPE_LITERAL",m_flLiteralValue:t}:t}function Co(i,t){if(!i||typeof i!="object")return i;let n=String(t||"").replaceAll("\\","/").toLowerCase().split("/").pop().replace(/\.vpcf(?:_c)?$/,"");if(!n.startsWith("tinker_cosmic_")||i._class!=="C_OP_RenderSprites")return i;let s=i.m_vecTexturesInput?.find(d=>d?.m_hTexture)?.m_hTexture?.split("/").at(-1)?.toLowerCase()||"",r,o,a=1/0,l=1,c=!1;if(n==="tinker_cosmic_weapon_ambient_blob"&&s==="primitive_circle_solid.vtex")r=1.05,o=.48,l=.48,c=!0;else if(n==="tinker_cosmic_shoulder_ambient_flare"&&/^(?:pro_flares|combined_flare|anam_white_bloom)\.vtex$/.test(s))r=1.05,o=.72,l=.54;else if(n==="tinker_cosmic_weapon_ambient_light"||n==="tinker_cosmic_offhand_ambient_light"){if(i.m_nOutputBlendMode==="PARTICLE_OUTPUT_BLEND_MODE_MOD2X")return i;r=1.25,o=.7,l=.8}else if(n==="tinker_cosmic_shoulder_ambient_rays"||n==="tinker_cosmic_shoulder_ambient_rays_b")r=1.35,o=.8,l=.72;else if(n==="tinker_cosmic_shoulder_ambient_glow")r=1.35,o=.8;else if(n==="tinker_cosmic_shoulder_ambient_triangle"&&s==="aircraft_white.vtex")r=1.2,o=.5,a=1.5,l=.65;else return i;let u={...i},h=or(i.m_flOverbrightFactor,1);u.m_flOverbrightFactor=ar(i.m_flOverbrightFactor,Math.min(r,h));let f=or(i.m_flRadiusScale,1);if(u.m_flRadiusScale=ar(i.m_flRadiusScale,Math.min(f*o,a)),l!==1){let d=or(i.m_flAlphaScale,1);u.m_flAlphaScale=ar(i.m_flAlphaScale,d*l)}return c&&(u.studioSoftDisc=!0),u}var qi=class extends ne{constructor(t,e,n=!1,s=!1,r=1e4){let o=new Ot;super(o,e),this.isMarchingCubes=!0;let a=this,l=new Float32Array(36),c=new Float32Array(36),u=new Float32Array(36);this.enableUvs=n,this.enableColors=s,this.init=function(g){this.resolution=g,this.isolation=80,this.size=g,this.size2=this.size*this.size,this.size3=this.size2*this.size,this.halfsize=this.size/2,this.delta=2/this.size,this.yd=this.size,this.zd=this.size2,this.field=new Float32Array(this.size3),this.normal_cache=new Float32Array(this.size3*3),this.palette=new Float32Array(this.size3*3),this.count=0;let S=r*3;this.positionArray=new Float32Array(S*3);let M=new ft(this.positionArray,3);M.setUsage(le),o.setAttribute("position",M),this.normalArray=new Float32Array(S*3);let b=new ft(this.normalArray,3);if(b.setUsage(le),o.setAttribute("normal",b),this.enableUvs){this.uvArray=new Float32Array(S*2);let T=new ft(this.uvArray,2);T.setUsage(le),o.setAttribute("uv",T)}if(this.enableColors){this.colorArray=new Float32Array(S*3);let T=new ft(this.colorArray,3);T.setUsage(le),o.setAttribute("color",T)}o.boundingSphere=new ee(new x,1)};function h(g,S,M){return g+(S-g)*M}function f(g,S,M,b,T,w,A,C,R,N){let L=(M-A)/(C-A),I=a.normal_cache;l[S+0]=b+L*a.delta,l[S+1]=T,l[S+2]=w,c[S+0]=h(I[g+0],I[g+3],L),c[S+1]=h(I[g+1],I[g+4],L),c[S+2]=h(I[g+2],I[g+5],L),u[S+0]=h(a.palette[R*3+0],a.palette[N*3+0],L),u[S+1]=h(a.palette[R*3+1],a.palette[N*3+1],L),u[S+2]=h(a.palette[R*3+2],a.palette[N*3+2],L)}function d(g,S,M,b,T,w,A,C,R,N){let L=(M-A)/(C-A),I=a.normal_cache;l[S+0]=b,l[S+1]=T+L*a.delta,l[S+2]=w;let O=g+a.yd*3;c[S+0]=h(I[g+0],I[O+0],L),c[S+1]=h(I[g+1],I[O+1],L),c[S+2]=h(I[g+2],I[O+2],L),u[S+0]=h(a.palette[R*3+0],a.palette[N*3+0],L),u[S+1]=h(a.palette[R*3+1],a.palette[N*3+1],L),u[S+2]=h(a.palette[R*3+2],a.palette[N*3+2],L)}function p(g,S,M,b,T,w,A,C,R,N){let L=(M-A)/(C-A),I=a.normal_cache;l[S+0]=b,l[S+1]=T,l[S+2]=w+L*a.delta;let O=g+a.zd*3;c[S+0]=h(I[g+0],I[O+0],L),c[S+1]=h(I[g+1],I[O+1],L),c[S+2]=h(I[g+2],I[O+2],L),u[S+0]=h(a.palette[R*3+0],a.palette[N*3+0],L),u[S+1]=h(a.palette[R*3+1],a.palette[N*3+1],L),u[S+2]=h(a.palette[R*3+2],a.palette[N*3+2],L)}function m(g){let S=g*3;a.normal_cache[S]===0&&(a.normal_cache[S+0]=a.field[g-1]-a.field[g+1],a.normal_cache[S+1]=a.field[g-a.yd]-a.field[g+a.yd],a.normal_cache[S+2]=a.field[g-a.zd]-a.field[g+a.zd])}function _(g,S,M,b,T){let w=b+1,A=b+a.yd,C=b+a.zd,R=w+a.yd,N=w+a.zd,L=b+a.yd+a.zd,I=w+a.yd+a.zd,O=0,B=a.field[b],W=a.field[w],J=a.field[A],X=a.field[R],Q=a.field[C],st=a.field[N],et=a.field[L],mt=a.field[I];B<T&&(O|=1),W<T&&(O|=2),J<T&&(O|=8),X<T&&(O|=4),Q<T&&(O|=16),st<T&&(O|=32),et<T&&(O|=128),mt<T&&(O|=64);let nt=Vu[O];if(nt===0)return 0;let bt=a.delta,It=g+bt,Tt=S+bt,Et=M+bt;nt&1&&(m(b),m(w),f(b*3,0,T,g,S,M,B,W,b,w)),nt&2&&(m(w),m(R),d(w*3,3,T,It,S,M,W,X,w,R)),nt&4&&(m(A),m(R),f(A*3,6,T,g,Tt,M,J,X,A,R)),nt&8&&(m(b),m(A),d(b*3,9,T,g,S,M,B,J,b,A)),nt&16&&(m(C),m(N),f(C*3,12,T,g,S,Et,Q,st,C,N)),nt&32&&(m(N),m(I),d(N*3,15,T,It,S,Et,st,mt,N,I)),nt&64&&(m(L),m(I),f(L*3,18,T,g,Tt,Et,et,mt,L,I)),nt&128&&(m(C),m(L),d(C*3,21,T,g,S,Et,Q,et,C,L)),nt&256&&(m(b),m(C),p(b*3,24,T,g,S,M,B,Q,b,C)),nt&512&&(m(w),m(N),p(w*3,27,T,It,S,M,W,st,w,N)),nt&1024&&(m(R),m(I),p(R*3,30,T,It,Tt,M,X,mt,R,I)),nt&2048&&(m(A),m(L),p(A*3,33,T,g,Tt,M,J,et,A,L)),O<<=4;let At,Ft,Ut,Ht=0,wt=0;for(;Xi[O+wt]!=-1;)At=O+wt,Ft=At+1,Ut=At+2,v(l,c,u,3*Xi[At],3*Xi[Ft],3*Xi[Ut]),wt+=3,Ht++;return Ht}function v(g,S,M,b,T,w){let A=a.count*3;if(a.positionArray[A+0]=g[b],a.positionArray[A+1]=g[b+1],a.positionArray[A+2]=g[b+2],a.positionArray[A+3]=g[T],a.positionArray[A+4]=g[T+1],a.positionArray[A+5]=g[T+2],a.positionArray[A+6]=g[w],a.positionArray[A+7]=g[w+1],a.positionArray[A+8]=g[w+2],a.material.flatShading===!0){let C=(S[b+0]+S[T+0]+S[w+0])/3,R=(S[b+1]+S[T+1]+S[w+1])/3,N=(S[b+2]+S[T+2]+S[w+2])/3;a.normalArray[A+0]=C,a.normalArray[A+1]=R,a.normalArray[A+2]=N,a.normalArray[A+3]=C,a.normalArray[A+4]=R,a.normalArray[A+5]=N,a.normalArray[A+6]=C,a.normalArray[A+7]=R,a.normalArray[A+8]=N}else a.normalArray[A+0]=S[b+0],a.normalArray[A+1]=S[b+1],a.normalArray[A+2]=S[b+2],a.normalArray[A+3]=S[T+0],a.normalArray[A+4]=S[T+1],a.normalArray[A+5]=S[T+2],a.normalArray[A+6]=S[w+0],a.normalArray[A+7]=S[w+1],a.normalArray[A+8]=S[w+2];if(a.enableUvs){let C=a.count*2;a.uvArray[C+0]=g[b+0],a.uvArray[C+1]=g[b+2],a.uvArray[C+2]=g[T+0],a.uvArray[C+3]=g[T+2],a.uvArray[C+4]=g[w+0],a.uvArray[C+5]=g[w+2]}a.enableColors&&(a.colorArray[A+0]=M[b+0],a.colorArray[A+1]=M[b+1],a.colorArray[A+2]=M[b+2],a.colorArray[A+3]=M[T+0],a.colorArray[A+4]=M[T+1],a.colorArray[A+5]=M[T+2],a.colorArray[A+6]=M[w+0],a.colorArray[A+7]=M[w+1],a.colorArray[A+8]=M[w+2]),a.count+=3}this.addBall=function(g,S,M,b,T,w){let A=Math.sign(b);b=Math.abs(b);let C=w!=null,R=new H(g,S,M);if(C)try{R=w instanceof H?w:Array.isArray(w)?new H(Math.min(Math.abs(w[0]),1),Math.min(Math.abs(w[1]),1),Math.min(Math.abs(w[2]),1)):new H(w)}catch{R=new H(g,S,M)}let N=this.size*Math.sqrt(b/T),L=M*this.size,I=S*this.size,O=g*this.size,B=Math.floor(L-N);B<1&&(B=1);let W=Math.floor(L+N);W>this.size-1&&(W=this.size-1);let J=Math.floor(I-N);J<1&&(J=1);let X=Math.floor(I+N);X>this.size-1&&(X=this.size-1);let Q=Math.floor(O-N);Q<1&&(Q=1);let st=Math.floor(O+N);st>this.size-1&&(st=this.size-1);let et,mt,nt,bt,It,Tt,Et,At,Ft,Ut,Ht;for(nt=B;nt<W;nt++)for(It=this.size2*nt,At=nt/this.size-M,Ft=At*At,mt=J;mt<X;mt++)for(bt=It+this.size*mt,Et=mt/this.size-S,Ut=Et*Et,et=Q;et<st;et++)if(Tt=et/this.size-g,Ht=b/(1e-6+Tt*Tt+Ut+Ft)-T,Ht>0){this.field[bt+et]+=Ht*A;let wt=Math.sqrt((et-O)*(et-O)+(mt-I)*(mt-I)+(nt-L)*(nt-L))/N,es=1-wt*wt*wt*(wt*(wt*6-15)+10);this.palette[(bt+et)*3+0]+=R.r*es,this.palette[(bt+et)*3+1]+=R.g*es,this.palette[(bt+et)*3+2]+=R.b*es}},this.addPlaneX=function(g,S){let M=this.size,b=this.yd,T=this.zd,w=this.field,A,C,R,N,L,I,O,B=M*Math.sqrt(g/S);for(B>M&&(B=M),A=0;A<B;A++)if(I=A/M,N=I*I,L=g/(1e-4+N)-S,L>0)for(C=0;C<M;C++)for(O=A+C*b,R=0;R<M;R++)w[T*R+O]+=L},this.addPlaneY=function(g,S){let M=this.size,b=this.yd,T=this.zd,w=this.field,A,C,R,N,L,I,O,B,W=M*Math.sqrt(g/S);for(W>M&&(W=M),C=0;C<W;C++)if(I=C/M,N=I*I,L=g/(1e-4+N)-S,L>0)for(O=C*b,A=0;A<M;A++)for(B=O+A,R=0;R<M;R++)w[T*R+B]+=L},this.addPlaneZ=function(g,S){let M=this.size,b=this.yd,T=this.zd,w=this.field,A,C,R,N,L,I,O,B,W=M*Math.sqrt(g/S);for(W>M&&(W=M),R=0;R<W;R++)if(I=R/M,N=I*I,L=g/(1e-4+N)-S,L>0)for(O=T*R,C=0;C<M;C++)for(B=O+C*b,A=0;A<M;A++)w[B+A]+=L},this.setCell=function(g,S,M,b){let T=this.size2*M+this.size*S+g;this.field[T]=b},this.getCell=function(g,S,M){let b=this.size2*M+this.size*S+g;return this.field[b]},this.blur=function(g=1){let S=this.field,M=S.slice(),b=this.size,T=this.size2;for(let w=0;w<b;w++)for(let A=0;A<b;A++)for(let C=0;C<b;C++){let R=T*C+b*A+w,N=M[R],L=1;for(let I=-1;I<=1;I+=2){let O=I+w;if(!(O<0||O>=b))for(let B=-1;B<=1;B+=2){let W=B+A;if(!(W<0||W>=b))for(let J=-1;J<=1;J+=2){let X=J+C;if(X<0||X>=b)continue;let Q=T*X+b*W+O,st=M[Q];L++,N+=g*(st-N)/L}}}S[R]=N}},this.reset=function(){for(let g=0;g<this.size3;g++)this.normal_cache[g*3]=0,this.field[g]=0,this.palette[g*3]=this.palette[g*3+1]=this.palette[g*3+2]=0},this.update=function(){this.count=0;let g=this.size-2;for(let S=1;S<g;S++){let M=this.size2*S,b=(S-this.halfsize)/this.halfsize;for(let T=1;T<g;T++){let w=M+this.size*T,A=(T-this.halfsize)/this.halfsize;for(let C=1;C<g;C++){let R=(C-this.halfsize)/this.halfsize,N=w+C;_(R,A,b,N,this.isolation)}}}this.geometry.setDrawRange(0,this.count),o.getAttribute("position").needsUpdate=!0,o.getAttribute("normal").needsUpdate=!0,this.enableUvs&&(o.getAttribute("uv").needsUpdate=!0),this.enableColors&&(o.getAttribute("color").needsUpdate=!0),this.count/3>r&&console.warn("THREE.MarchingCubes: Geometry buffers too small for rendering. Please create an instance with a higher poly count.")},this.init(t)}},Vu=new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),Xi=new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]);var y={Position:0,LifeDuration:1,PositionPrevious:2,Radius:3,Roll:4,RollSpeed:5,Color:6,Alpha:7,CreationTime:8,SequenceNumber:9,TrailLength:10,ParticleId:11,Yaw:12,SecondSequenceNumber:13,HitboxIndex:14,HitboxOffsetPosition:15,AlphaAlternate:16,ScratchVector:17,ScratchFloat:18,NoneDisabled:19,Pitch:20,Normal:21,GlowRgb:22,GlowAlpha:23,ScratchFloat1:26,ScratchFloat2:27,ScratchVector2:30,ForceScale:34,ManualAnimationFrame:38,ShaderExtraData1:39,ShaderExtraData2:40},Yt=new Set([y.Roll,y.RollSpeed,y.Yaw,y.Pitch]),D=(i,t)=>i===void 0?t:typeof i=="number"?i:y[String(i).replace(/^PARTICLE_ATTRIBUTE_/,"")]??t,Oo=new Y().compose(new x,new j().setFromEuler(new lt(-Math.PI/2,0,-Math.PI/2,"YXZ")),new x(.0254,.0254,.0254)),$=(i,t)=>{let e=Math.imul(i^2654435769,2246822507)^Math.imul(t+1663821227,3266489909);return e^=e>>>15,e=Math.imul(e,739982445),e^=e>>>12,e=Math.imul(e,695872825),e^=e>>>15,(e>>>0)/4294967296},z=Math.random,P=(i,t,e)=>i+(t-i)*e,V=i=>Math.min(1,Math.max(0,i)),Mt=(i,t,e)=>e===t?i>=e?1:0:(i-t)/(e-t),pt=(i,t,e,n,s)=>P(n,s,V(Mt(i,t,e))),Yn=(i,t)=>i<=0?0:i>=1?1:i/((1/t-2)*(1-i)+1);function Fo(i,t,e){if(e==="PF_BIAS_TYPE_EXPONENTIAL"){let s=t>=0?1-V(t):20-V(t+1)*19;return s<=0||i>=1?1:i<=0?0:Math.pow(i,Math.min(s,20))}if(e!=="PF_BIAS_TYPE_STANDARD"&&e!=="PF_BIAS_TYPE_GAIN")return 0;let n=V((t+1)*.5);return n<=0?0:n>=1?1:e==="PF_BIAS_TYPE_GAIN"?i<.5?Yn(i+i,n)*.5:1-Yn(2-i-i,n)*.5:Yn(i,n)}var ku=(i,t,e)=>P(t,e,i===1?z():Math.pow(z(),i)),U=(i,t=[0,0,0])=>new x(...Array.isArray(i)?i:t);function Ki(){for(;;){let i=new x(z()*2-1,z()*2-1,z()*2-1),t=i.lengthSq();if(t<=1&&t>1e-8)return{v:i.clone().normalize(),fraction:Math.cbrt(t)}}}var St=new Uint8Array(512);{let i=[...Array(256).keys()];for(let t=255;t>0;t--){let e=Math.floor($(t,7)*(t+1));[i[t],i[e]]=[i[e],i[t]]}for(let t=0;t<512;t++)St[t]=i[t&255]}var lr=i=>i*i*i*(i*(i*6-15)+10),Te=(i,t,e,n)=>{let s=(i&15)<8?t:e,r=(i&15)<4?e:(i&15)===12||(i&15)===14?t:n;return(i&1?-s:s)+(i&2?-r:r)};function ji(i,t,e){let n=Math.floor(i)&255,s=Math.floor(t)&255,r=Math.floor(e)&255;i-=Math.floor(i),t-=Math.floor(t),e-=Math.floor(e);let o=lr(i),a=lr(t),l=lr(e),c=St[n]+s,u=St[c]+r,h=St[c+1]+r,f=St[n+1]+s,d=St[f]+r,p=St[f+1]+r;return P(P(P(Te(St[u],i,t,e),Te(St[d],i-1,t,e),o),P(Te(St[h],i,t-1,e),Te(St[p],i-1,t-1,e),o),a),P(P(Te(St[u+1],i,t,e-1),Te(St[d+1],i-1,t,e-1),o),P(Te(St[h+1],i,t-1,e-1),Te(St[p+1],i-1,t-1,e-1),o),a),l)}var pn=i=>ji(i.x,i.y,i.z),ts=(i,t)=>i<<t|i>>>32-t,Uo=(i,t,e)=>Math.imul(ts(Math.imul(i+(t<<10)+(e<<20)|0,3432918353)&2147483647,15),461845907)&2147483647,Hu=(i,t,e)=>{let n=Math.imul(ts(Uo(i,t,e),13),5)+3864292196|0,s=Math.imul((n^n>>16)&2147483647,78818869);return((s^s>>16)&65535)/65535},Gu=(i,t,e)=>{let n=Math.imul(ts(Uo(i,t,e),13)&2147483647,78818869);return n^=n>>16,new x((n&255)*2/255-1,(n>>8&255)*2/255-1,(n>>16&255)*2/255-1)};function Bo(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),o=i-n,a=t-s,l=Hu,c=(u,h)=>P(l(n,u,h),l(n+1,u,h),o);return(P(P(c(s,r),c(s+1,r),a),P(c(s,r+1),c(s+1,r+1),a),e-r)-.5)*2}function Po(i){let t=Math.floor(i.x),e=Math.floor(i.y),n=Math.floor(i.z),s=i.x-t,r=i.y-e,o=Gu,a=(l,c)=>o(t,l,c).lerp(o(t+1,l,c),s);return a(e,n).lerp(a(e+1,n),r).lerp(a(e,n+1).lerp(a(e+1,n+1),r),i.z-n)}var zo=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)),cr=new Float32Array(zo("hpDrvsYwY79DAHC9xZLqvtWUXD8HQNy+HzFuvwvRoT4aMEi+2zBiv+pcyb72l42+LSEvPrXDe78D0Ki+2IMJvTIecb/+t36/wvbzvrTkcTz5D2E/ibRVP4i96L4EkLI+DvcVv/RTSL/8b62+aVd5P7HBwrwL0GY+S1p9vylaObznbxK+5dEBPzeIVr8NAL2+oigcv7sqRL8D0KA+QifcPsWPGT8E5Fe/ZHm3PTJxZ7/9T3q/ti6dvj/EZr/+fzQ/S3UBPQiqfj8GaHO/pDNMP1piJb79uxa//MJPP0ZfAb8K+K0+N6ZvP8Dt6b0GaKs+pn5ePjljeL8GoOE+kNkZPzVeNr/4MwS/ea9KPsmwej8CoFo+c7lBO6z/fz/xR4m+1qppv4FdrT0AWM2+1ehFvk0Tcr/7602/SpgpP0PhIz8GoAG/TBe6PphqYr/8jyA/kujdvvNzLz8CuE0/L744v7x61T79oxu/GM4lPxDplz77Hzw/Jhk5P4F6477+Jxc/nmA3v0JD174IIB2/KA4gvfAXf78ArGI/L24zPmoWeL/4MzQ/iITvPbTofb8FUMy+UTIBv6xTZbz8/1w/GmvfvvFiUb/51yY/9MPIPTi+fr/w3ww+uRwjP5waRL/0bwe+cD8Yv4RJFT/6Yy6/aykgv9b+1j77czm/s3obv6j+yb78G0A/kdOfvsDsMj/8U2Y/oFDPPalnbb8IdHa/aypvvwPQKD35h7W+EHVTvwfOkb775wG/kj26vsHlbb8BwDG+CagQvtfeez/5Dx2/nE3fvs45mL0AOGY/RBdgv4gw9r7Xv2s9ll2APgH2kT0IyHc/jYA6Pk28Tz/7P3M/2Awwv2cnK7/518K+OwFJP6ZICr/3P7i+La/MPgA5WT/6tyc/hBHTvmDMlrsEPGk/B1wHvm2Qfb/4b44+5IRZPjyhQz8CuHE/huMxv7Wobz4CDDO/3/zOPsCWZz/4/6G+Sn+3PtZzsj35224/OWHyvj8eUj/6Rw+/v/Q2Pd14f78F3Dc/7pgaPz//Pb0D7Es/uAR4vydPOT75LzA++pnqvvoNYz8UQAG+FR4ov1UV0r4GoDE/6N5/P/ikk7zUf9Y8Cd74vk58Pb8A5DC/EEFxP1Pqqr4iALg8ms6WvkccXj//P04/vARjP5II1b7ij2K+chRMv/RwFj8hIC++HSIev/pHQ7/2X5e+VhHmPnaJWr/8bwG/8G6FPWLbfr8EPDk/zht/PwAAAAD9v6o9SdWGPvKUtT0I5Ha/qaBivouKeL8FUMQ+IjcDv4oDOD/+8yw/d78WP6MF0D75v0O/hshNv7a/F7+EgHy9ADZcPyBd/D4c8Bm+cCi0vnanWz8HfDo/fQYEP5utUL/3H+k+9YP6vUjidb/582U/220Hv2stWD/rjyC+DtoHP4atOb8BFCM/5bg/v/vmfr78UyK/Bp1AvrqGFT/7B3k/4WJ5P5xsYz7O/yu9SWcYPzCgM7/4pwy/Hed2vQKAf7/6X4a+SUhEvkpESL//k3O/x2IHPxqoGL/6l0A/0LQcP6q6Iz/52xq/Yf9hP59aTT4IAN4+6q9vv0TAIb3517I+attwPxwj+b0QIKM+qJDrvexpRz39S36/kPilvr2Lb7/+18m+L/1vv/Tglr4VkEY+h/tkP4fd374IINU9VaJcv4AQKb7+7/i+vQB7v69BD77n3w4+1qvIvLbzdT8EAH+/eSMzv3vZNj9JgJq8DeAJP4bHSr/+7/A+n66ePqKXcb/8x7I+YJIGPyS0Rb/5vw8/OgdLv/KYiT4CSBE/n48yP3ye1779oyM/HeU8v28sLD/r/5y94BLIvusaZb//H/e+lu0Xv1Z/RD4E5Es/SfbgPpiKZb8MIPw9weasPkYmNL8EPGG/kZknv1ngPz/tnxc+4dH2vn1YM78FwDw/LIEgPwYPQz/0T4C+hNgdP25Qezz5h0m/Ghk0vlpke7//r7o+OzhkPwEwpr7wF6u+yqdbPzBl4D4OiJi+2QlzP8x7hD7w3zw+RPvYPe6zZr8IPHg/8u2Fvol6cT8FqB2/rpsuvzpBB78AdBi/QpRPv0GcAz8H8Ka+6q8nvjtyfD/pfyk+rI4Yv5c7Y74CoEo/FTkkvt8zer8EBCc/hpDbvrxBJD8HQFS/l1civ4oG+b78GzC/3gS/vd7Gfr/2X5e+whh9P1m/Gb4dAVy7Fhc7P7Cq/r767wm/cytIv+UKH78XgIa9BOgnvx/ZQL/Uf5a9cXVYP8V00b4PgMA+XkohvyDSA78HmC2/NIFSPsKHej96/5+8ETUVP8uAQz8KMNy+qmEvP558Or8AAAAAQzt3vqtbdb8BbAi/HOw9P2E0qzz+myu/iII9P+YGo74E6B8/BvI8v5f+Cb8QsPY+ij53v0NYDb38p4O+woj9PtwsTj8GuAw/75ASvzE/Tz/sT2K+soQJv8GrVT/zH2I+bVVmv/9YyD36z9q+CoS9vjj2/D79o2c/dR02P1zjEz/xD/s+Sbk7PtUIOb/603a/SYUNP+fITr/+17G+3bXEvdCbfj/0p8W+RIliv9MzvT4JOJw+6j1VvzBJDb+1/0E9E4KtPgBVJD8FpGU/ritOP3mVAT/+J7c+Ql0kva+xfz8CKBK/4A/vPn46Gr/9n08/iIEOPpHTe78DJCI/fO2BvsFVrr4GgHa/5snlvrsLWD8IPAw/IO1bv1CK3r4FqJm+YDyTPkUpdT98f0M9ZRnCPqGGSz8G2Ec/Z/IdPjbnfL/NH9O9wr4Jv2x3Sz/yz+y+MdPuvidPOb7+X2E/I/QzvhfYe78VcE8+gUNkv5+wRD4N4NW+sU8wvwx3Hr8FGPY+v2D3PVjjfL8HJCG/i8OZvR+/ez/5E2k/jo8WPs7edb/9a1m/mng7P0rrKz8T8Bs+AP5NP1M+jD74Nwy/tW3IPlX6ab8OwIY+kzoRvxR7SD8CuNE+NBNcPsIxKz7+13m/hh+8Ph09Sr/+70y/uOWjvnqoaT8BFB+/acQoP3i4Jb/+ewC/sTBkPq5KMr8IWHO/NpAyv/SGE7/9ZwU/ti0aP4aOQb/xZ8g+9KftvXIxfj/9n1M+Wf1hPuIGeL/4N+i++uw8PxmOKz9AwNo9Wi5LPrlTMr8IBHY/qaLIvuAvYr/4Mww/vhKoPdEHf7/5D6k+4llOv+zZ+z4JiMG+FAV+v4Mw9z1WgO88wjDQPg4WXr8EcBM/1jlKP3/AGz/J/8Q93CoIvyY3irsEyFi/nuwOP4Elt70AAFQ/2XxIv6pHuj4DmAq/FlF7Px+gO76lv1c9FvzGvp+taz84oMW9oaMBv4DvNr0IrFy/Bi4Dv4ogWr8bEFG+JT4PP0D3rT4AxE0/XwoHP/OsWL/w3ww+Er08vsnlc78ChEs/SwYAPuIjer//H0+/4Lwkv9S6LT8L0PY+EhGOvgQ9dD/0N8E+N1Efv9W0N78O2OU+PdO7Pvfn4r37622/U5X2PcUafj8L0AY+tqB7vwYS1D35nxy+le5uvTp3f7//l9u+bNAHPlezej/+Y0E/ox2nPg4UcD/5Z64+Ic1YPlMGej/3ryw+dSJ1P8sSnbwKSJO+QZyHvBDpfz/6s0c/nN2KvmnJUz/5L2C/YM1ZP01p5b4DQJ0+q3btPcyZGT8BTH2/eF6SPo/ecL8CSAm/qYOkvg6Cjr4DQHG/0SHYvnAjQT//B0Q/wW8rPwPqPb9YAFO9ArtaPtwrc78I6Do/aqMeP9V1QL8EAK++3iFlvkeS4D4C8He//Bibvn4bcr/xR7k+m//3PZEmer/6Y1K/Di0CPtI6Qj8BFHu/EhIxP4wUMj8MWIo+l+Z2Pqirdz8PKJu+jGdUv0mC2D4N4M0+IeX3vo/hPb8HKDE/+83cvrcJR7/8Uzq/G/RVP9wSWb4IsAQ/SG+YPqHYbj8G1A8/aysiP8zRQ7/rbzm+IXdVvy436L70v7S+Uia9vsjuVj/7rzu//UsOP6UuyT4C8Eu/Eydbv7By6Dz6KwQ/tYuJPWtgfz/674k+61d2v8L2U73+74g+Fyg9vx75oz0G1Cu/zqpDv7mq7D7/ywE/BFQYPkFlQD/9Z3k/wRwdvgvvor75n3w/XvXgvnrCRj8BiDc/").buffer),Yi=zo("QpNq1Vlz7xmrrwlyjeJ2gCnQBDi0+CtS9tte9YWD3meggqiR7iYXBuxDYwJG6FDRAQNEQWbSDUk3/LuqFiQ0tXWjLk+m4JRLcV+cudykM46hI877LYjFvoQg2n8/G4ld8hS9bLd6i7/5/VdiRQCQQBjWYXSeKmsPNdRTb5jwSu0+Tc2VGpeyzFuw6jGayyHdfYalfFYnJTyWnbNtbiyfmQVkCs8oumDXj6LmuGU2rvdMO/HfwFRoTqmSih4wVekTHVx+Ecf6H1G84RxwWAu2rdOBwqwOeMinhwyx4+WbyT1pw8H06zoIxHv+EBIyeUfzWjnKd/8vB8bkFdnY54xIIntsyUAoSxjdiW6/jglF5lMH9zM2c4W0+G10PmP7N1n9QWrkp4OEOo9hZqPKleoMda5eeUogcRQ8n7bMHfR2A7L/JgZyJF0ehtVa9dFY6KJ9VKZGiNDnG0edUEwAquHLsCGhxID87PYCigH6xU3z2vITpETUDu2QPy5nsbxV3wig3gTY2yMPLBd+f2Ti6yWoZTEWC0k9h2+3SGC571ISMpu6mRHpkpxrBf4KwMaUz2gNfDBfgXjOx1H5W5bSd/B6wlwiHM2v47PcjJhPGsMvQq2p8TW4u5Fw7taTYqvlyJcZQ0692YLgOaw7KSsQaZ6lFS04jYvXvlYqNCdXtR+awdNhQWAZehrbVZT7ZgCMgojVijzsNLKDc7eQTpOoJy2pRjmSQ4782Bw2Vt7CyDAFzX3WOLX/xJsl2pnQQvJJ+M49PvaxAsVrophZKQagXgjJJuvkpV1v70rneS+m3Z1ATfQdaZZ7vr/hdoUqClS5n3yE8LQsAQkTY/4Mz7pH6rgLFBDBi69iO3EbquZbuy6c+WzDq3IOvFLA6Rgg8VekWiuj9Vwo1zfiDwNwnvqsFuOJI4CR96F3UNm9UQc/ynjfU7MEasflXzUyIbZIjxfzSxKtjafGzDqu7RGB7n8fZbAkHm7RIsuH6ESVMYZ+1E9MdWjS0+D9ZNxtdFgNl5pFFTNn"),Vo=new Float32Array(1),Wu=new Uint32Array(Vo.buffer),Zi=i=>(Vo[0]=i,Wu[0]),Ro=i=>{let t=Yi[512+i]*3;return new x(cr[t],cr[t+1],cr[t+2])};function ur(i){let t=Zi(i.x+32768)&65535,e=Zi(i.y+32768)&65535,n=Zi(i.z+32768)&65535,s=t>>8,r=e>>8,o=n>>8,a=(t&255)/256,l=Yi[s]+r&255,c=Yi[s+1&255]+r&255,u=(v,g)=>Yi[256+(v+g&255)]+o&255,h=u(l,0),f=u(l,1),d=u(c,0),p=u(c,1),m=(v,g,S)=>Ro(v+S&255).lerp(Ro(g+S&255),a),_=(e&255)/256;return m(h,d,0).lerp(m(f,p,0),_).lerp(m(h,d,1).lerp(m(f,p,1),_),(n&255)/256)}function Xu(i){let t=ur(i),e=i.clone().add(new x(43.256,-67.89,1338.2)),n=ur(e),s=ur(e.add(new x(-129.856,-967.23,2338.98)));return new x(s.y-n.z,t.z-s.x,n.x-t.y)}function qu(i,t,e){let n=Zi(e)|0,s=Math.floor(i.x),r=Math.floor(i.y),o=Math.floor(i.z),a=new x,l=1/0;for(let c=-1;c<=1;c++)for(let u=-1;u<=1;u++)for(let h=-1;h<=1;h++){let f=Math.imul(s+c+(r+u<<10)+(o+h<<20)|0,3432918353)&2147483647;f=Math.imul(ts(f,15),461845907)&2147483647^n,f=Math.imul((f>>19|f<<13)&2147483647,78818869),f^=f>>16;let d=(f&255)/255*t+c-(i.x-s),p=(f>>8&255)/255*t+u-(i.y-r),m=(f>>16&255)/255*t+h-(i.z-o),_=d*d+p*p+m*m;_<l&&(l=_,a.set(d,p,m))}return a}var pr=class i{constructor(t){this.pos=new x,this.prev=new x,this.vel=new x,this.force=new x,this.age=0,this.life=t.life,this.alpha=t.alpha,this.alpha2=1,this.color=t.color.clone(),this.radius=t.radius,this.trail=.1,this.rot=new x(0,0,t.roll),this.rotSpeed=new x(0,0,t.rollSpeed),this.normal=new x(0,0,1),this.seq=t.seq,this.seq2=0,this.created=0,this.forceScale=1,this.extra1=0,this.extra2=0,this.s=[0,0,0],this.sv=new x,this.sv2=new x,this.hbo=new x,this.id=0,this.uid=0,this.index=0,this.dead=!1,this.initial=null,this.bone=null,this.surface=null,this.snap=-1,this.snapFrom=null,this.orient=null}get nage(){return this.age/Math.max(1e-4,this.life)}getS(t){switch(t){case y.LifeDuration:return this.life;case y.Radius:return this.radius;case y.Roll:return this.rot.z;case y.RollSpeed:return this.rotSpeed.z;case y.Alpha:return this.alpha;case y.CreationTime:return this.created;case y.SequenceNumber:return this.seq;case y.TrailLength:return this.trail;case y.ParticleId:return this.id;case y.Yaw:return this.rot.x;case y.SecondSequenceNumber:return this.seq2;case y.AlphaAlternate:return this.alpha2;case y.ScratchFloat:return this.s[0];case y.ScratchFloat1:return this.s[1];case y.ScratchFloat2:return this.s[2];case y.Pitch:return this.rot.y;case y.ForceScale:return this.forceScale;case y.ShaderExtraData1:return this.extra1;case y.ShaderExtraData2:return this.extra2;default:return 0}}setS(t,e){switch(t){case y.LifeDuration:this.life=e;break;case y.Radius:this.radius=e;break;case y.Roll:this.rot.z=e;break;case y.RollSpeed:this.rotSpeed.z=e;break;case y.Alpha:this.alpha=e;break;case y.CreationTime:this.created=e;break;case y.SequenceNumber:this.seq=Math.round(e);break;case y.TrailLength:this.trail=e;break;case y.Yaw:this.rot.x=e;break;case y.SecondSequenceNumber:this.seq2=Math.round(e);break;case y.AlphaAlternate:this.alpha2=e;break;case y.ScratchFloat:this.s[0]=e;break;case y.ScratchFloat1:this.s[1]=e;break;case y.ScratchFloat2:this.s[2]=e;break;case y.Pitch:this.rot.y=e;break;case y.ForceScale:this.forceScale=e;break;case y.ShaderExtraData1:this.extra1=e;break;case y.ShaderExtraData2:this.extra2=e;break}}getV(t){switch(t){case y.Position:return this.pos;case y.PositionPrevious:return this.prev;case y.Color:return this.color;case y.Normal:return this.normal;case y.ScratchVector:return this.sv;case y.ScratchVector2:return this.sv2;case y.HitboxOffsetPosition:return this.hbo;default:return new x}}setV(t,e){let n=this.getV(t);t===y.Normal&&e.lengthSq()===0||n.copy(e)}initS(t){return this.initial?this.initial.getS(t):this.getS(t)}initV(t){return this.initial?this.initial.getV(t):this.getV(t)}snapshot(){let t=Object.assign(Object.create(i.prototype),this);return t.pos=this.pos.clone(),t.prev=this.prev.clone(),t.color=this.color.clone(),t.normal=this.normal.clone(),t.rot=this.rot.clone(),t.rotSpeed=this.rotSpeed.clone(),t.hbo=this.hbo.clone(),t.initial=null,t}};function _t(i,t,e,n,s=0){switch(n){case"PARTICLE_SET_SCALE_INITIAL_VALUE":return i.initS(t)*e;case"PARTICLE_SET_ADD_TO_INITIAL_VALUE":return i.initS(t)+e;case"PARTICLE_SET_SCALE_CURRENT_VALUE":return i.getS(t)*e;case"PARTICLE_SET_ADD_TO_CURRENT_VALUE":return i.getS(t)+e;case"PARTICLE_SET_RAMP_CURRENT_VALUE":return i.getS(t)+e*s;default:return e}}function _n(i,t,e,n,s=0,r=!1){let o=i.getV(t).clone(),a=r?o:i.initV(t).clone();switch(n){case"PARTICLE_SET_SCALE_INITIAL_VALUE":return a.multiply(e);case"PARTICLE_SET_ADD_TO_INITIAL_VALUE":return a.add(e);case"PARTICLE_SET_SCALE_CURRENT_VALUE":return o.multiply(e);case"PARTICLE_SET_ADD_TO_CURRENT_VALUE":return o.add(e);case"PARTICLE_SET_RAMP_CURRENT_VALUE":return o.addScaledVector(e,s);default:return e.clone()}}var $i=new Set([y.Position,y.PositionPrevious,y.Color,y.HitboxOffsetPosition,y.ScratchVector,y.Normal,y.GlowRgb,y.ScratchVector2]);function E(i,t=0){if(i==null)return()=>t;if(typeof i=="number")return()=>i;if(typeof i!="object")return()=>t;let e=Zu(i);switch(i.m_nType){case"PF_TYPE_LITERAL":{let n=i.m_flLiteralValue??0;return()=>n}case"PF_TYPE_RANDOM_UNIFORM":case"PF_TYPE_RANDOM_BIASED":{let n=i.m_flRandomMin??0,s=i.m_flRandomMax??0,r=i.m_nRandomMode==="PF_RANDOM_MODE_VARYING",o=E.salt=(E.salt||0)+1,a=i.m_nType==="PF_TYPE_RANDOM_BIASED",l=i.m_flBiasParameter??0,c=i.m_nBiasType||"PF_BIAS_TYPE_STANDARD",u=i.m_bHasRandomSignFlip;return h=>{let f=r||!h?z():$(h.uid+h.sys.seed,o);a&&(f=Fo(f,l,c));let d=P(n,s,f);return u&&(r||!h?z():$(h.uid+h.sys.seed,o+37))<.5?-d:d}}case"PF_TYPE_PARTICLE_FLOAT":case"PF_TYPE_PARTICLE_INITIAL_FLOAT":{let n=D(i.m_nScalarAttribute,y.Radius),s=Yt.has(n)?180/Math.PI:1;return r=>e(r?r.getS(n)*s:0)}case"PF_TYPE_PARTICLE_VECTOR_COMPONENT":{let n=D(i.m_nVectorAttribute,y.Color),s=Math.min(2,i.m_nVectorComponent??0);return r=>e(r?r.getV(n).getComponent(s):0)}case"PF_TYPE_PARTICLE_SPEED":return(n,s)=>e(n&&s?n.pos.distanceTo(n.prev)/(s.prevDt||s.sim.dt||s.sim.maxStep):0);case"PF_TYPE_PARTICLE_NOISE":{let n=Yu(i);return(s,r)=>e(n(s,r))}case"PF_TYPE_PARTICLE_AGE":return n=>e(n?n.age:0);case"PF_TYPE_PARTICLE_AGE_NORMALIZED":return n=>e(n?n.nage:0);case"PF_TYPE_COLLECTION_AGE":return(n,s)=>e(s?s.age:0);case"PF_TYPE_CONTROL_POINT_COMPONENT":{let n=i.m_nControlPoint??0,s=i.m_nVectorComponent??0;return(r,o)=>e(o?o.cp(n).pos.getComponent(Math.min(2,s)):0)}case"PF_TYPE_CONTROL_POINT_SPEED":{let n=i.m_nControlPoint??0;return(s,r)=>e(r?r.cpStep(n).length()/(r.sim.dt||.1):0)}case"PF_TYPE_CONTROL_POINT_CHANGE_AGE":{let n=i.m_nControlPoint??0;return(s,r)=>e(r?r.cpChangeAge(n):0)}case"PF_TYPE_ENDCAP_AGE":return(n,s)=>e(s&&s.endedAt!==void 0?s.age-s.endedAt:0);case"PF_TYPE_SNAPSHOT_COUNT":{let n=i.m_nControlPoint??0;return(s,r)=>e(r?.snapshot(n)?.count??0)}case"PF_TYPE_PARTICLE_NUMBER":{let n=i.m_bReverseOrder===!0;return(s,r)=>e(s?n&&r?r.count-s.index:s.index:0)}case"PF_TYPE_PARTICLE_NUMBER_NORMALIZED":{let n=i.m_bReverseOrder===!0;return(s,r)=>{if(!s||!r)return e(0);let o=Math.max(1,r.count-(r.sim.version>=12?1:0));return e(V((n?r.count-1-s.index:s.index)/o))}}default:return()=>i.m_flLiteralValue??t}}function Yu(i){let t=D(i.m_nNoiseInputVectorAttribute,y.Position),e=i.m_nControlPoint??0,n=i.m_flNoiseOutputMin??0,s=i.m_flNoiseOutputMax??1,r=(i.m_flNoiseScale??.1)*.1,o=U(i.m_vecNoiseOffsetRate).multiplyScalar(.1),a=i.m_flNoiseOffset??0,l=Math.min(4,Math.max(1,i.m_nNoiseOctaves??1)),c=[1,1.5,1.75,1.875][l-1],u=i.m_nNoiseModifier;return(h,f)=>{let d=(h?h.getV(t):f?f.cp(e).pos:new x).clone().addScalar(1).multiplyScalar(r).addScaledVector(o,f?.age??0).addScalar(a),p=0;for(let m=0,_=1;m<l;m++,_*=2)p+=Bo(d.x*_,d.y*_,d.z*_)/_;return p/=c,u==="PF_NOISE_MODIFIER_LINES"?p=Math.sin(3*Math.PI*p)**2:u==="PF_NOISE_MODIFIER_CLUMPS"?p=2.5*Math.abs(p)-.5:u==="PF_NOISE_MODIFIER_RINGS"?p=(Math.abs(Math.sin(Math.PI*p))+.25)/1.25:p=p*.5+.5,P(n,s,V(p))}}function Zu(i){switch(i.m_nMapType){case"PF_MAP_TYPE_MULT":{let t=i.m_flMultFactor??0;return e=>e*t}case"PF_MAP_TYPE_REMAP":{let[t,e,n,s]=[i.m_flInput0??0,i.m_flInput1??0,i.m_flOutput0??0,i.m_flOutput1??0];return t>e&&([t,e,n,s]=[e,t,s,n]),r=>t===e?r>=e?s:n:pt(r,t,e,n,s)}case"PF_MAP_TYPE_REMAP_BIASED":{let t=i.m_flInput0??0,e=i.m_flInput1??0,n=i.m_flOutput0??0,s=i.m_flOutput1??0,r=i.m_flBiasParameter??0,o=i.m_nBiasType||"PF_BIAS_TYPE_STANDARD";return a=>P(n,s,Fo(V(Mt(a,t,e)),r,o))}case"PF_MAP_TYPE_NOTCHED":{let t=i.m_flNotchedRangeMin??0,e=i.m_flNotchedRangeMax??1,n=i.m_flNotchedOutputInside??1,s=i.m_flNotchedOutputOutside??0;return r=>r>=t&&r<=e?n:s}case"PF_MAP_TYPE_CURVE":return Ju(i.m_Curve,i.m_nInputMode==="PF_INPUT_MODE_LOOPED");default:return t=>t}}function Ju(i,t){let e=i?.m_spline||[];if(!e.length)return o=>o;let n=i.m_vDomainMins?.[0]??0,s=i.m_vDomainMaxs?.[0]??0,r=s-n;return o=>{if(t&&r>0&&(o=n+((o-n)%r+r)%r),o<=e[0].x)return e[0].y;let a=e[e.length-1];if(o>=a.x)return a.y;let l=0;for(;e[l+1].x<o;)l++;let c=e[l],u=e[l+1],h=u.x-c.x;if(h<=0)return u.y;let f=(o-c.x)/h,d=f*f,p=d*f;return(2*p-3*d+1)*c.y+(p-2*d+f)*h*(c.m_flSlopeOutgoing??0)+(-2*p+3*d)*u.y+(p-d)*h*(u.m_flSlopeIncoming??0)}}function G(i,t=[0,0,0]){if(i==null){let e=U(t);return()=>e}if(Array.isArray(i)){let e=U(i);return()=>e}switch(i.m_nType){case"PVEC_TYPE_LITERAL":{let e=U(i.m_vLiteralValue);return()=>e}case"PVEC_TYPE_PARTICLE_VECTOR":case"PVEC_TYPE_PARTICLE_INITIAL_VECTOR":{let e=D(i.m_nVectorAttribute,y.Position),n=U(i.m_vVectorAttributeScale,[1,1,1]),s=i.m_nType==="PVEC_TYPE_PARTICLE_INITIAL_VECTOR";return r=>r?(s&&r.initial?r.initial:r).getV(e).clone().multiply(n):new x}case"PVEC_TYPE_CP_VALUE":{let e=i.m_nControlPoint??0,n=U(i.m_vCPValueScale,[1,1,1]);return(s,r)=>r.cp(e).pos.clone().multiply(n)}case"PVEC_TYPE_CP_DELTA":{let e=i.m_nControlPoint??0,n=i.m_nDeltaControlPoint??0,s=U(i.m_vCPValueScale,[1,1,1]);return(r,o)=>o.cp(e).pos.clone().sub(o.cp(n).pos).multiply(s)}case"PVEC_TYPE_CP_RELATIVE_POSITION":{let e=i.m_nControlPoint??0,n=U(i.m_vCPRelativePosition);return(s,r)=>n.clone().applyMatrix4(r.cp(e).matrix())}case"PVEC_TYPE_CP_RELATIVE_DIR":{let e=i.m_nControlPoint??0,n=U(i.m_vCPRelativeDir,[1,0,0]);return(s,r)=>n.clone().applyQuaternion(r.cp(e).quat)}case"PVEC_TYPE_LITERAL_COLOR":{let e=i.m_LiteralColor||[255,255,255],n=new x(e[0]/255,e[1]/255,e[2]/255);return()=>n}case"PVEC_TYPE_RANDOM_UNIFORM":case"PVEC_TYPE_RANDOM_UNIFORM_OFFSET":{let e=U(i.m_vRandomMin),n=U(i.m_vRandomMax),s=i.m_nType==="PVEC_TYPE_RANDOM_UNIFORM_OFFSET"?U(i.m_vLiteralValue):new x,r=E.salt=(E.salt||0)+3;return o=>{let a=l=>o?$(o.uid+o.sys.seed,r+l):z();return new x(P(e.x,n.x,a(0)),P(e.y,n.y,a(1)),P(e.z,n.z,a(2))).add(s)}}case"PVEC_TYPE_FLOAT_COMPONENTS":{let e=E(i.m_FloatComponentX),n=E(i.m_FloatComponentY),s=E(i.m_FloatComponentZ);return(r,o)=>new x(e(r,o),n(r,o),s(r,o))}case"PVEC_TYPE_FLOAT_INTERP_CLAMPED":case"PVEC_TYPE_FLOAT_INTERP_OPEN":case"PVEC_TYPE_FLOAT_INTERP_GRADIENT":{let e=E(i.m_FloatInterp),n=i.m_flInterpInput0??0,s=i.m_flInterpInput1??1,r=U(i.m_vInterpOutput0),o=U(i.m_vInterpOutput1,[1,1,1]),a=(c,u)=>{let h=s===n?0:(e(c,u)-n)/(s-n);return i.m_nType==="PVEC_TYPE_FLOAT_INTERP_OPEN"?h:V(h)};if(i.m_nType!=="PVEC_TYPE_FLOAT_INTERP_GRADIENT")return(c,u)=>r.clone().lerp(o,a(c,u));let l=(i.m_Gradient?.m_Stops||[]).map(c=>({at:c.m_flPosition??0,c:new x(...(c.m_Color||[255,255,255]).slice(0,3)).divideScalar(255)})).sort((c,u)=>c.at-u.at);return l.length?(c,u)=>{let h=a(c,u);if(h<=l[0].at)return l[0].c.clone();for(let f=1;f<l.length;f++)if(h<=l[f].at){let d=l[f-1],p=l[f];return d.c.clone().lerp(p.c,p.at>d.at?(h-d.at)/(p.at-d.at):1)}return l[l.length-1].c.clone()}:()=>new x(1,1,1)}case"PVEC_TYPE_CLOSEST_CAMERA_POSITION":return(e,n)=>(n?.sim.root.eye??new x).clone();default:{let e=U(i.m_vLiteralValue,t);return()=>e}}}function it(i,t=0){let e=i&&typeof i=="object"?i.m_nControlPoint??t:t;return n=>n.cp(e).matrix()}var Ku=i=>i.m_nOpEndCapState==="PARTICLE_ENDCAP_ENDCAP_ON",$u=i=>({PARTICLE_ENDCAP_ENDCAP_ON:!0,PARTICLE_ENDCAP_ENDCAP_OFF:!1})[i.m_nOpEndCapState]??null;function Ji(i){let t=i.m_flOpStartFadeInTime??0,e=i.m_flOpEndFadeInTime??0,n=i.m_flOpStartFadeOutTime??0,s=i.m_flOpEndFadeOutTime??0,r=i.m_flOpFadeOscillatePeriod??0,o=E(i.m_flOpStrength,1),a=!t&&!e&&!n&&!s,l=Math.max(e,t),c=Math.max(n,l),u=Math.max(s,c);return h=>{let f=o(null,h);if(a||f<=0)return f;let d=h.age;if(r>0&&(d=d/r%1),t>d||s>0&&s<d)return 0;let p=1;return l>d&&l>t&&(p=Math.min(p,(d-t)/(l-t))),d>c&&u>c&&(p=Math.min(p,(u-d)/(u-c))),Math.max(0,f)*p}}function Qu(i){let t=[y.Position,y.PositionPrevious];switch(i._class){case"C_INIT_InitFloat":return[D(i.m_nOutputField,y.Radius)];case"C_INIT_InitVec":return[D(i.m_nOutputField,y.Color)];case"C_INIT_SetAttributeToScalarExpression":return[D(i.m_nOutputField,y.Radius)];case"C_INIT_SetVectorAttributeToVectorExpression":return[D(i.m_nOutputField,y.Normal)];case"C_INIT_VelocityFromNormal":case"C_INIT_InitialVelocityFromHitbox":case"C_INIT_InitialRepulsionVelocity":return[y.PositionPrevious];case"C_INIT_LifespanFromVelocity":return[y.LifeDuration];case"C_INIT_RemapInitialDirectionToCPToVector":return[D(i.m_nFieldOutput,y.Position)];case"C_INIT_RandomNamedModelMeshGroup":case"C_INIT_SetHitboxToClosest":case"C_INIT_ColorLitPerParticle":return[];case"C_INIT_RandomColor":return[D(i.m_nFieldOutput,y.Color)];case"C_INIT_RandomSequence":return[y.SequenceNumber];case"C_INIT_RandomYawFlip":return[y.Yaw];case"C_INIT_InitialVelocityNoise":return[y.PositionPrevious];case"C_INIT_NormalAlignToCP":return[y.Normal];case"C_INIT_RemapParticleCountToScalar":case"C_INIT_DistanceToCPInit":return[D(i.m_nFieldOutput,y.Radius)];case"C_INIT_CreationNoise":case"C_INIT_InheritFromParentParticles":case"C_INIT_RemapInitialCPDirectionToRotation":return[D(i.m_nFieldOutput,i._class==="C_INIT_CreationNoise"?y.Radius:y.Roll)];case"C_INIT_Orient2DRelToCP":return[D(i.m_nFieldOutput,y.Yaw)];case"C_INIT_RemapCPOrientationToRotations":return[y.Roll,y.Yaw,y.Pitch];case"C_INIT_InitFromCPSnapshot":{let e=D(i.m_nAttributeToWrite??i.m_nAttributeToRead,y.Position);return e===y.Position?t:[e]}case"C_INIT_CreateSequentialPath":case"C_INIT_CreateSequentialPathV2":case"C_INIT_CreateAlongPath":return[...t,y.HitboxOffsetPosition];case"C_INIT_GlobalScale":return[...t,y.Radius,y.HitboxOffsetPosition];case"C_INIT_CreateFromCPs":return[...t,y.LifeDuration];case"C_INIT_SequenceLifeTime":return[y.LifeDuration];case"C_INIT_AgeNoise":return[y.CreationTime];case"C_INIT_VelocityFromCP":case"C_INIT_VelocityRadialRandom":return[y.PositionPrevious];case"C_INIT_MoveBetweenPoints":return[y.PositionPrevious,y.LifeDuration];case"C_INIT_RemapScalarToVector":case"C_INIT_RemapTransformToVector":return[D(i.m_nFieldOutput,y.Position),y.PositionPrevious];case"C_INIT_InitFloatCollection":return[D(i.m_nOutputField,y.Radius)];case"C_INIT_RandomVectorComponent":case"C_INIT_RemapInitialDirectionToTransformToVector":return[D(i.m_nFieldOutput,y.Position)];case"C_INIT_RemapInitialTransformDirectionToRotation":return[D(i.m_nFieldOutput,y.Yaw)];case"C_INIT_RemapTransformOrientationToRotations":return i.m_bWriteNormal?[y.Normal]:[y.Roll,y.Yaw,y.Pitch];default:return t}}var Ve={C_INIT_InitFloat(i){let t=D(i.m_nOutputField,y.Radius),e=E(i.m_InputValue),n=i.m_nSetMethod,s=E(i.m_InputStrength,1);return(r,o)=>{let a=e(r,o);Yt.has(t)&&!/SCALE/.test(n||"")&&(a*=Math.PI/180);let l=_t(r,t,a,n);r.setS(t,P(r.getS(t),l,s(r,o)))}},C_INIT_InitVec(i){let t=D(i.m_nOutputField,y.Color),e=G(i.m_InputValue);return(n,s)=>n.setV(t,e(n,s))},C_INIT_RandomColor(i){let t=i.m_ColorMin||[255,255,255],e=i.m_ColorMax||[255,255,255],n=D(i.m_nFieldOutput,y.Color);return s=>{let r=z();s.setV(n,new x(P(t[0],e[0],r)/255,P(t[1],e[1],r)/255,P(t[2],e[2],r)/255))}},C_INIT_CreateWithinSphere:i=>Io(i,it(i.m_TransformInput,i.m_nControlPointNumber??0)),C_INIT_CreateWithinSphereTransform:i=>Io(i,it(i.m_TransformInput,0)),C_INIT_InitialVelocityNoise(i){if(i.m_bDisableOperator)return null;let t=G(i.m_vecOutputMin,[0,0,0]),e=G(i.m_vecOutputMax,[1,1,1]),n=E(i.m_flNoiseScale,.1),s=E(i.m_flNoiseScaleLoc,.01),r=E(i.m_flOffset,0),o=i.m_bLocalSpace,a=it(i.m_TransformInput,i.m_nControlPointNumber??0);return(l,c)=>{let u=s(l,c),h=(l.created+r(l,c))*n(l,c),f=l.pos.clone().multiplyScalar(u).addScalar(h),d=[pn(f),pn(f.clone().add(new x(100000.5,300000.25,9000001))),pn(f.clone().add(new x(110000.25,310000.75,91e5)))],p=t(l,c),m=e(l,c),_=new x(...[0,1,2].map(v=>d[v]*(m.getComponent(v)-p.getComponent(v))*.5+p.getComponent(v)+(m.getComponent(v)-p.getComponent(v))*.5));o&&_.applyMatrix3(new k().setFromMatrix4(a(c))),l.vel.add(_)}},C_INIT_RandomNamedModelSequence(i){let t=i.m_names||[];return e=>{t.length&&(e.seqName=t[Math.floor(z()*t.length)%t.length],e.seqStart=0)}},C_INIT_RandomSequence(i){let t=i.m_nSequenceMin??0,e=i.m_nSequenceMax??0;return n=>{n.seq=e>t?Math.min(t+Math.floor(z()*(e-t+1)),e):t}},C_INIT_RandomYawFlip(i){let t=i.m_flPercent??.5;return e=>{z()<t&&(e.rot.x+=Math.PI)}},C_INIT_RingWave(i){let t=E(i.m_flInitialRadius),e=E(i.m_flThickness),n=E(i.m_flParticlesPerOrbit,-1),s=E(i.m_flInitialSpeedMin),r=E(i.m_flInitialSpeedMax),o=i.m_bEvenDistribution,a=it(i.m_TransformInput,i.m_nControlPointNumber??0),l=E(i.m_flRoll),c=E(i.m_flPitch),u=E(i.m_flYaw),h=Math.PI/180,f=0,d=[i.m_flPitch,i.m_flRoll].some(_=>(typeof _=="number"?_:_?.m_flLiteralValue??0)!==0),p=!!i.m_TransformInput||d,m=i.m_bXYVelocityOnly!==!1;return(_,v)=>{let g=Math.max(1,n(_,v)===-1?v.max:n(_,v)),S=o?(f=(f+1)%g)/g*Math.PI*2:z()*Math.PI*2,M=new x(Math.cos(S),Math.sin(S),0).multiplyScalar(t(_,v)).add(Ki().v.multiplyScalar(e(_,v)));M.applyEuler(new lt(l(_,v)*h,c(_,v)*h,u(_,v)*h));let b=a(v),T=new x().setFromMatrixPosition(b);_.pos.copy(p?M.applyMatrix4(b):M.add(T));let w=_.pos.clone().sub(T);m&&(w.z=0),w.normalize(),_.vel.add(w.multiplyScalar(P(s(_,v),r(_,v),z())))}},C_INIT_PositionWarp(i){let t=G(i.m_vecWarpMin,[1,1,1]),e=G(i.m_vecWarpMax,[1,1,1]),n=i.m_nControlPointNumber??0,s=i.m_nScaleControlPointNumber??-1,r=i.m_flWarpTime??0,o=i.m_flWarpStartTime??0,a=i.m_bInvertWarp;return(l,c)=>{let u=t(l,c).clone(),h=e(l,c).clone();a&&([u,h]=[h,u]),s>=0&&(u.multiply(c.cp(s).pos),h.multiply(c.cp(s).pos));let f=r===0?new x(P(u.x,h.x,z()),P(u.y,h.y,z()),P(u.z,h.z,z())):u.lerp(h,V((l.created-o)/r)),d=c.cp(n).matrix(),p=d.clone().invert();l.pos.applyMatrix4(p).multiply(f).applyMatrix4(d)}},C_INIT_NormalAlignToCP(i){let t=it(i.m_transformInput,i.m_nControlPointNumber??0);return(e,n)=>e.normal.set(1,0,0).transformDirection(t(n))},C_INIT_RemapParticleCountToScalar(i){let t=i.m_nInputMin??0,e=i.m_nInputMax??1,n=i.m_flOutputMin??0,s=i.m_flOutputMax??1,r=D(i.m_nFieldOutput,y.Radius),o=i.m_bActiveRange,a=i.m_nSetMethod;return l=>{o&&(l.uid<t||l.uid>e)||l.setS(r,_t(l,r,pt(l.uid,t,e,n,s),a))}},C_INIT_DistanceToCPInit(i){let t=E(i.m_flInputMin),e=E(i.m_flInputMax,128),n=E(i.m_flOutputMin),s=E(i.m_flOutputMax,1),r=i.m_nStartCP??0,o=D(i.m_nFieldOutput,y.Radius),a=i.m_nSetMethod,l=i.m_bActiveRange;return(c,u)=>{let h=u.cp(r).pos.distanceTo(c.pos),f=t(c,u),d=e(c,u);l&&(h<f||h>d)||c.setS(o,_t(c,o,pt(h,f,d,n(c,u),s(c,u)),a))}},C_INIT_CreateFromParentParticles(i){let t=i.m_bRandomDistribution,e=i.m_flVelocityScale??0;return(n,s)=>{let r=s.parent?.sim?.particles;if(!r?.length)return;let o=r[t?Math.floor(z()*r.length):n.uid%r.length];n.pos.copy(o.pos),n.vel.copy(o.vel).multiplyScalar(e)}},C_INIT_InitSkinnedPositionFromCPSnapshot(i){let t=i.m_nSnapshotControlPointNumber??0,e=i.m_bRandom===!0;return(n,s)=>{let r=s.snapshot(t);if(!r||!r.count){n.dead=!0,s.sim.lib.unsupported.add("C_INIT_InitSkinnedPositionFromCPSnapshot: position snapshot unavailable");return}let o=e?Math.floor(z()*r.count):n.uid%r.count;n.snap=o,n.snapFrom=r,n.pos.copy(r.point(o)),n.prev.copy(n.pos)}},C_INIT_InitFromCPSnapshot(i){let t=i.m_nControlPointNumber??0,e=i.m_bRandom,n=D(i.m_nAttributeToRead,y.Position),s=D(i.m_nAttributeToWrite,n),r=Number.isInteger(i.m_nLocalSpaceCP)&&i.m_nLocalSpaceCP>=0?i.m_nLocalSpaceCP:-1,o={[y.Color]:"color",[y.Radius]:"radius",[y.Normal]:"normal",[y.Alpha]:"alpha"}[n];return(a,l)=>{let c=l.snapshot(t);if(!c)return;if(n!==y.Position){let f=o&&c.data[o];if(!f?.length)return;let d=f[a.snap>=0?a.snap%f.length:a.uid%f.length];Array.isArray(d)?a.setV(s,new x(...d)):a.setS(s,d);return}let u=e?Math.floor(z()*c.count):a.uid%c.count;if(a.snap=u,a.snapFrom=c,r>=0&&(c.rawData.byHitbox||!c.rawData.skinning?.some(f=>f?.length))){a.pos.copy(new x(...c.rawData.position[u]).applyMatrix4(l.cp(r).matrix())),a.prev.copy(a.pos);return}a.pos.copy(c.point(u,l.cp(t).matrix())),a.prev.copy(a.pos),c.data.bone&&l.model&&(a.bone=l.model.bone(c.boneName()))}},C_INIT_CreateOnModel(i){return(t,e)=>{let n=e.model;if(!n)return;let s=n.surface?.();if(s){t.surface=s,t.pos.copy(s()),t.prev.copy(t.pos);return}let r=n.bones[Math.floor(z()*n.bones.length)];r&&(t.bone=r,t.pos.copy(n.bonePosition(r)).add(Ki().v.multiplyScalar(4)))}}};function Io(i,t){let e=E(i.m_fRadiusMin),n=E(i.m_fRadiusMax),s=E(i.m_fSpeedMin),r=E(i.m_fSpeedMax),o=i.m_fSpeedRandExp??1,a=G(i.m_LocalCoordinateSystemSpeedMin),l=G(i.m_LocalCoordinateSystemSpeedMax),c=U(i.m_vecDistanceBiasAbs),u=G(i.m_vecDistanceBias,[1,1,1]),h=i.m_bLocalCoords;return(f,d)=>{let p=t(d),m=new x().setFromMatrixPosition(p),_=new k().setFromMatrix4(p),{v,fraction:g}=Ki();c.x&&(v.x=Math.abs(v.x)),c.y&&(v.y=Math.abs(v.y)),c.z&&(v.z=Math.abs(v.z)),v.multiply(u(f,d)).normalize();let S=e(f,d),M=n(f,d),b=(M-S)*g+S,T=v.clone().multiplyScalar(b);f.pos.copy(h?T.applyMatrix3(_).add(m):m.clone().add(T));let w=ku(o,s(f,d),r(f,d)),A=a(f,d),C=l(f,d),R=new x(P(A.x,C.x,z()),P(A.y,C.y,z()),P(A.z,C.z,z())).applyMatrix3(_);f.vel.copy((h?v.clone().applyMatrix3(_):v).multiplyScalar(w)).add(R)}}var gn=0,ju=i=>new j().setFromEuler(new lt(i.z*Math.PI/180,i.x*Math.PI/180,i.y*Math.PI/180,"ZYX")),ko=(i,t,e)=>new j().setFromEuler(new lt(e,i,t,"ZYX"));function Be(i,t,e=i?.m_nStartControlPointNumber??0,n=i?.m_nEndControlPointNumber??0){let s=t.cp(e).pos.clone().add(U(i?.m_vStartPointOffset)),r=t.cp(n).pos.clone().add(U(i?.m_vEndOffset)),o=i?.m_nMidControlPointNumber??-1,a=U(i?.m_vMidPointOffset);if(o>-1)return[s,t.cp(o).pos.clone().multiplyScalar(2).addScaledVector(s.clone().add(r),-.5).add(a),r];let l=s.clone().lerp(r,i?.m_flMidPoint??.5),c=i?.m_flBulge??0,u=i?.m_nBulgeControl??0;if(u){let h=Ar(t.cp(u===2?n:e)),f=r.clone().sub(s),d=f.length();l.addScaledVector(h,d>1e-6?d*c*(1-Math.abs(f.dot(h)/d)):0)}else l.add(new x(P(-c,c,$(t.seed,201)),P(-c,c,$(t.seed,202)),P(-c,c,$(t.seed,203))));return[s,l.add(a),r]}var ce=([i,t,e],n)=>i.clone().lerp(t,n).lerp(t.clone().lerp(e,n),n),qn=i=>Math.min(63,Math.max(0,i)),Ar=i=>new x(1,0,0).applyQuaternion(i.quat),Xt=i=>new x().setFromMatrixPosition(i),hr=i=>new x(P(-i,i,z()),P(-i,i,z()),P(-i,i,z())),mr=i=>i?new x(i[0]/255,i[1]/255,i[2]/255):new x(1,1,1),mn=11920929e-14,fr=(i,t)=>t<=0?0:t>=1?1:Yn(i,t);function Ho(i){let t=1-2*(i.y*i.y+i.z*i.z),e=2*(i.x*i.y+i.w*i.z),n=2*(i.x*i.z-i.w*i.y),s=Math.hypot(t,e);return s>.001?new x(Math.atan2(-n,s),Math.atan2(e,t),Math.atan2(2*(i.y*i.z+i.w*i.x),1-2*(i.x*i.x+i.y*i.y))):new x(Math.atan2(-n,s),Math.atan2(-2*(i.x*i.y-i.w*i.z),1-2*(i.x*i.x+i.z*i.z)),0)}var th=i=>{let t=Math.hypot(i.x,i.y);return t<=.001?new x(i.z>0?-Math.PI/2:Math.PI/2,0,0):new x(Math.atan2(-i.z,t),Math.atan2(i.y,i.x),0)},eh=(i,t)=>{for(let e=i;e;e=e.parent)if(e.own.has(t)||e.attachmentPoints.has(t))return!0;return i.sim.root.cps.has(t)},qt=(i,t)=>eh(i,t)?i.cp(t).pos.clone():new x,Ee=(i,t,e)=>i.override(t,e,i.cp(t).quat);function nh(i){for(let t of i.def.m_Renderers||[]){if(t.m_bDisableOperator)continue;let e=i.lib.textures?.[t.m_vecTexturesInput?.[0]?.m_hTexture||t.m_hTexture]?.sequences;if(e?.length)return e.map(n=>n.frames.reduce((s,r)=>s+r.time,0))}return null}Object.assign(Ve,{C_INIT_CreateSequentialPath(i){let t=i.m_PathParams,e=t?.m_nStartControlPointNumber??0,n=t?.m_nEndControlPointNumber??0,s=i.m_flNumToAssign??100,r=i.m_bLoop!==!1,o=i.m_bCPPairs,a=i.m_bSaveOffset,l=i.m_fMaxDistance??0,c=s<=1?0:1/(s-1),u=o&&n-e>1&&s>1,h=0,f=-1,d=o?e:0,p=u?(n-e)*c:c,m=u?(n-e)*c:0;return(_,v)=>{let g=e,S=n;o&&((Math.trunc(d)>n||Math.trunc(d)<e)&&(r?d=e:(m=-m,p=-p,f=-f,d+=2*m,h+=2*p)),g=Math.trunc(d),S=g===n?g:g+1),(h>1.0000001||h<0)&&(r||o?h+=f:(p=-p,f=-f,h+=2*p)),_.pos.copy(ce(Be(t,v,g,S),h)).add(hr(l)),_.prev.copy(_.pos),_.pathT=h,a&&_.hbo.set(h,g,S),h+=p,d+=m}},C_INIT_CreateSequentialPathV2(i){let t=i.m_PathParams,e=t?.m_nStartControlPointNumber??0,n=t?.m_nEndControlPointNumber??0,s=E(i.m_fMaxDistance),r=E(i.m_flNumToAssign,100),o=i.m_bLoop!==!1,a=i.m_bSaveOffset,l=n>=e?1:-1,c=i.m_bCPPairs?Math.abs(n-e):1,u=i.m_bCPPairs&&c>1,h=0,f=0,d=NaN;return(p,m)=>{let _=r(null,m);_!==d&&(d=_,f=_>1?1/(_-1):0,u&&(f*=c));let v=m.cp(e).pos,g=m.cp(n).pos,S=!(u&&o)||Math.max(Math.abs(v.x-g.x),Math.abs(v.y-g.y),Math.abs(v.z-g.z))>.001,M=h,b=e,T=n;u&&(b=e+Math.trunc(M)*l,T=b+l,M-=Math.trunc(M),l*(l+b-n)>=1&&(T=n,b=n-l,M=1)),p.pos.copy(ce(Be(t,m,b,T),M)),a&&p.hbo.set(M,b,T),p.pos.add(hr(s(p,m))),p.prev.copy(p.pos);let w=h;if(h+=f,f>0&&(Math.abs(h-c)<1e-5?h=c:Math.abs(h)<1e-5&&(h=0)),h>c||h<0){let A=f<=0?-h:h-c;o?h=S&&w===c?0:A:(f>=0&&(A=c-A),h=A,f=-f)}}},C_INIT_CreateAlongPath(i){let t=i.m_PathParams,e=t?.m_nStartControlPointNumber??0,n=t?.m_nEndControlPointNumber??0,s=i.m_bUseRandomCPs,r=i.m_bSaveOffset,o=E(i.m_fMaxDistance??i.m_flMaxDistance),a=i.m_fT===void 0?null:typeof i.m_fT=="object"&&!i.m_fT.m_nType?E({m_flRandomMin:0,m_flRandomMax:1,m_nRandomMode:"PF_RANDOM_MODE_VARYING",...i.m_fT,m_nType:"PF_TYPE_RANDOM_UNIFORM"}):E(i.m_fT,0);return(l,c)=>{let u=e,h=n;s&&(h=e+1+Math.trunc(z()*(n-e)),u=h-1);let f=Be(t,c,u,h),d=a?a(l,c):z();l.pos.copy(ce(f,d)).add(hr(o(l,c))),r&&l.hbo.set(d,u,h)}},C_INIT_SequenceLifeTime(i){let t=i.m_flFramerate??30,e;return(n,s)=>{if(e===void 0&&(e=nh(s.sim)),!t||!e)return;let r=e[n.seq]??0;n.life=r>0?r/t:1}},C_INIT_RemapScalarToVector(i){let t=D(i.m_nFieldInput,y.CreationTime),e=D(i.m_nFieldOutput,y.Position),n=i.m_flInputMin??0,s=i.m_flInputMax??1,r=U(i.m_vecOutputMin),o=U(i.m_vecOutputMax,[1,1,1]),a=i.m_flStartTime??-1,l=i.m_flEndTime??-1,c=i.m_nSetMethod,u=i.m_nControlPointNumber??0,h=i.m_bLocalCoords!==!1,f=i.m_flRemapBias??.5;return(d,p)=>{if(!$i.has(e)||a>=0&&l>=0&&(d.created<a||d.created>l))return;let m=V(Mt(d.getS(t),n,s));f!==.5&&f>0&&(m=Math.pow(m,Math.log(f)/Math.log(.5)));let _=r.clone().lerp(o,m);h&&(e===y.Position||e===y.PositionPrevious||e===y.HitboxOffsetPosition)?_.applyMatrix4(p.cp(u).matrix()):h&&(e===y.Normal||e===y.ScratchVector||e===y.ScratchVector2)&&_.applyQuaternion(p.cp(u).quat),d.setV(e,_n(d,e,_,c,p.sim.dt,!0))}},C_INIT_AgeNoise(i){let t=i.m_bAbsVal,e=i.m_bAbsValInv,n=i.m_flOffset??0,s=i.m_flAgeMin??0,r=i.m_flAgeMax??1,o=i.m_flNoiseScale??1,a=i.m_flNoiseScaleLoc??1,l=U(i.m_vecOffsetLoc);return c=>{let u=c.pos.clone().add(l).multiplyScalar(a).addScalar((c.created+n)*o),h=Bo(u.x,u.y,u.z),f=t?1:.5,d=t?Math.abs(h):h;e&&(d=1-d);let p=V(s+(1-f)*(r-s)+f*(r-s)*d)*c.life;c.age+=p,c.created-=p}},C_INIT_VelocityFromCP(i){let t=!i.m_velocityInput&&i.m_nControlPoint!==void 0,e=i.m_nControlPoint??0,n=i.m_nControlPointCompare??-1,s=i.m_nControlPointLocal??-1,r=t?(u,h)=>n>=0&&n<=63?h.cp(e).pos.clone().sub(h.cp(n).pos):h.cp(e).pos.clone():G(i.m_velocityInput??{m_nType:"PVEC_TYPE_CP_VALUE",m_nControlPoint:0}),o=i.m_transformInput,a=o&&o.m_nType!=="PT_TYPE_INVALID"?it(o):t&&s>=0?it(null,s):null,l=i.m_flVelocityScale??1,c=i.m_bDirectionOnly;return(u,h)=>{let f=r(u,h).clone();c&&f.normalize(),f.multiplyScalar(l),a&&f.applyMatrix3(new k().setFromMatrix4(a(h))),u.vel.add(f)}},C_INIT_VelocityRadialRandom(i){let t=G(i.m_vecLocalCoordinateSystemSpeedScale,[1,1,1]),e=E(i.m_fSpeedMin),n=E(i.m_fSpeedMax),s=i.m_nControlPointNumber??0,r=i.m_bIgnoreDelta;return(o,a)=>{let l=P(e(o,a),n(o,a),z());r&&a.sim.dt>0&&(l/=a.sim.dt),o.vel.add(o.pos.clone().sub(a.cp(s).pos).normalize().multiplyScalar(l).multiply(t(o,a)))}},C_INIT_GlobalScale(i){let t=i.m_flScale??1,e=i.m_nScaleControlPointNumber??-1,n=i.m_nControlPointNumber??0,s=i.m_bScaleRadius!==!1,r=i.m_bScalePosition!==!1,o=i.m_bScaleVelocity!==!1;return(a,l)=>{let c=t;if(e>=0){let u=qt(l,e).x;if(u===0)return;c*=u}if(c!==1){if(s&&(a.radius*=c),r){let u=l.cp(n).pos;a.pos.sub(u).multiplyScalar(c).add(u)}o&&a.vel.multiplyScalar(c)}}},C_INIT_CreateFromCPs(i){let t=i.m_nIncrement??1,e=i.m_nMinCP??0,n=E(i.m_nDynamicCPCount,-1);return(s,r)=>{let o=r.sim.version<2?63:i.m_nMaxCP??0,a=Math.trunc(n(s,r)),l=Math.trunc((o-e)/t)+1,c=Math.max(1,a>0?a:t<=0||o<e?1:l),u=s.uid%c,h=e+u*Math.max(1,t);h>o&&(h=t>0&&o>=e?e+u%l*t:e),s.pos.copy(r.cp(h).pos),s.vel.set(0,0,0)}},C_INIT_InitFloatCollection(i){let t=D(i.m_nOutputField,y.Radius),e=E(i.m_InputValue);return(n,s)=>n.setS(t,e(null,s))},C_INIT_RemapTransformToVector(i){let t=D(i.m_nFieldOutput,y.Position),e=U(i.m_vInputMin),n=U(i.m_vInputMax),s=U(i.m_vOutputMin),r=U(i.m_vOutputMax),o=it(i.m_TransformInput,0),a=(i.m_LocalSpaceTransform?.m_nType??"PT_TYPE_INVALID")!=="PT_TYPE_INVALID"?it(i.m_LocalSpaceTransform,0):null,l=i.m_flStartTime??-1,c=i.m_flEndTime??-1,u=i.m_nSetMethod,h=i.m_bOffset,f=i.m_bAccelerate,d=i.m_flRemapBias??.5,p=new Set([y.Color,y.Alpha,y.AlphaAlternate,y.GlowRgb,y.GlowAlpha]);return(m,_)=>{if(l!==-1&&c!==-1&&(m.created<l||m.created>=c))return;let v=Xt(o(_)),g=s.clone(),S=r.clone();if(a){let T=new j().setFromRotationMatrix(a(_));g.applyQuaternion(T),S.applyQuaternion(T)}let M=new x(...[0,1,2].map(T=>pt(v.getComponent(T),e.getComponent(T),n.getComponent(T),g.getComponent(T),S.getComponent(T))));d!==.5&&M.set(fr(V(M.x),d),fr(V(M.y),d),fr(V(M.z),d)),M=_n(m,t,M,u,_.sim.dt,!0);let b=_.sim.dt;p.has(t)?m.setV(t,M.clampScalar(0,1)):f&&!h?m.setV(t,M.multiplyScalar(b)):h?(M.add(m.getV(t)),m.prev.add(M),m.setV(t,f?M.multiplyScalar(1+b):M)):m.setV(t,M)}},C_INIT_RandomVectorComponent(i){let t=D(i.m_nFieldOutput,y.Position),e=i.m_flMin??0,n=i.m_flMax??0,s=Math.min(2,Math.max(0,i.m_nComponent??0));return r=>{let o=r.getV(t).clone();s>=0&&s<=2&&o.setComponent(s,P(e,n,z())),r.setV(t,o)}},C_INIT_RemapInitialDirectionToTransformToVector(i){let t=it(i.m_TransformInput,0),e=D(i.m_nFieldOutput,y.Position),n=i.m_flScale??1,s=i.m_bNormalize,r=U(i.m_vecOffsetAxis),o=(i.m_flOffsetRot??0)*Math.PI/180,a=Math.sin(o),l=Math.cos(o),c=1-l,u=[new x((1-r.x*r.x)*l+r.x*r.x,r.x*r.y*c-r.z*a,r.x*r.z*c+r.y*a),new x(r.y*r.x*c+r.z*a,(1-r.y*r.y)*l+r.y*r.y,r.y*r.z*c-r.x*a),new x(r.x*r.z*c-r.y*a,r.y*r.z*c+r.x*a,(1-r.z*r.z)*l+r.z*r.z)];return(h,f)=>{let d=h.pos.clone().sub(Xt(t(f))),p=new x(d.dot(u[0]),d.dot(u[1]),d.dot(u[2]));s&&(p.z+=mn,p.normalize()),h.setV(e,p.multiplyScalar(n))}},C_INIT_RemapInitialTransformDirectionToRotation(i){let t=it(i.m_TransformInput,0),e=D(i.m_nFieldOutput,y.Yaw),n=(i.m_flOffsetRot??0)*Math.PI/180,s=Math.min(2,Math.max(0,i.m_nComponent??1));return(r,o)=>{let a=new j().setFromRotationMatrix(t(o)),l=new x(1,0,0).applyQuaternion(a),c=o.sim.version;r.setS(e,c>=7?n-(s>=0&&s<=2?Ho(a).getComponent(s):0):n+Math.atan2(l.y,l.x)+(c<4?Math.PI:0))}},C_INIT_RemapTransformOrientationToRotations(i){let t=ct.C_OP_RemapTransformOrientationToRotations(i);return(e,n)=>t([e],0,n,1)},C_INIT_RandomSecondSequence(i){let t=i.m_nSequenceMin??0,e=i.m_nSequenceMax??0;return n=>{n.seq2=t+Math.floor(z()*(e-t+1))}},C_INIT_RemapCPtoVector(i){let t=ct.C_OP_RemapCPtoVector(i),e=Ji(i);return(n,s)=>t([n],0,s,e(s))},C_INIT_CreateWithinBox(i){let t=G(i.m_vecMin),e=G(i.m_vecMax),n=i.m_nControlPointNumber??0,s=i.m_bLocalSpace;return(r,o)=>{let a=t(r,o),l=e(r,o),c=new x(P(a.x,l.x,z()),P(a.y,l.y,z()),P(a.z,l.z,z()));s&&c.applyQuaternion(o.cp(n).quat),r.pos.copy(o.cp(n).pos).add(c),r.prev.copy(r.pos)}},C_INIT_InheritVelocity:()=>()=>{},C_INIT_InitFromParentKilled(i){return Ve.C_INIT_CreateFromParentParticles({m_bRandomDistribution:!0})},C_INIT_CreateInEpitrochoid(i){let t=i.m_nComponent1??0,e=i.m_nComponent2??1,n=it(i.m_TransformInput,i.m_nControlPointNumber??0),s=E(i.m_flParticleDensity,.1),r=E(i.m_flOffset,4),o=E(i.m_flRadius1,40),a=E(i.m_flRadius2,24),l=i.m_bUseCount,c=i.m_bUseLocalCoords,u=i.m_bOffsetExistingPos;return(h,f)=>{let d=o(h,f),p=a(h,f)||1,m=r(h,f),_=l?h.uid*s(h,f):z()*Math.PI*2*Math.max(1,Math.abs(p)),v=new x;t>=0&&t<=2&&v.setComponent(t,(d+p)*Math.cos(_)-m*Math.cos((d+p)/p*_)),e>=0&&e<=2&&v.setComponent(e,(d+p)*Math.sin(_)-m*Math.sin((d+p)/p*_));let g=n(f);c&&v.applyMatrix3(new k().setFromMatrix4(g)),u?h.pos.add(v):h.pos.setFromMatrixPosition(g).add(v),h.prev.copy(h.pos)}},C_INIT_CreateSpiralSphere(i){let t=i.m_nControlPointNumber??0,e=Math.max(1,i.m_nDensity??1),n=i.m_flInitialRadius??1,s=i.m_flInitialSpeedMin??0,r=i.m_flInitialSpeedMax??0;return(o,a)=>{let l=o.uid%e,c=1-2*(l+.5)/e,u=Math.sqrt(Math.max(0,1-c*c)),h=Math.PI*(1+Math.sqrt(5))*l,f=new x(u*Math.cos(h),u*Math.sin(h),c);o.pos.copy(a.cp(t).pos).addScaledVector(f,n),o.prev.copy(o.pos),o.vel.addScaledVector(f,P(s,r,z()))}},C_INIT_CreateOnModelAtHeight(i){let t=i.m_nHeightCP??i.m_nControlPointNumber??0,e=E(i.m_flDesiredHeight,0),n=String(i.m_HitboxSetName??"default").toLowerCase(),s=G(i.m_vecHitBoxScale,[1,1,1]),r=i.m_bForceZ!==!1;return(o,a)=>{let l=a.model;if(!l)return;let c=l.hitboxes?.[n];if(c?.length){let u=c[Math.floor(z()*c.length)],h=s(o,a),f=new x;for(let d=0;d<3;d++){let p=(u.min[d]+u.max[d])/2,m=(u.max[d]-u.min[d])/2*h.getComponent(d);f.setComponent(d,p+(z()*2-1)*m)}o.pos.copy(l.boneLocal(u.bone,f))}else{if(!l.bones?.length)return;o.pos.copy(l.bonePosition(l.bones[Math.floor(z()*l.bones.length)]))}r&&(o.pos.z=a.cp(t).pos.z+e(o,a)),o.prev.copy(o.pos)}},C_INIT_SetRigidAttachment(i){let t=i.m_nControlPointNumber??0,e=i.m_bLocalSpace!==!1;return(n,s)=>{n.rigid=e?n.pos.clone().applyMatrix4(s.cp(t).matrix().invert()):n.pos.clone().sub(s.cp(t).pos)}},C_INIT_RadiusFromCPObject:()=>i=>{i.radius=1},C_INIT_PositionPlaceOnGround(i){let t=E(i.m_flOffset);return(e,n)=>{e.pos.z=gn+t(e,n),e.prev.z=e.pos.z}},C_INIT_CreationNoise(i){let t=D(i.m_nFieldOutput,y.Radius),e=i.m_flOutputMin??0,n=i.m_flOutputMax??1,s=i.m_flNoiseScale??.1,r=i.m_flNoiseScaleLoc??.001,o=i.m_bAbsVal,a=i.m_bAbsValInv,l=i.m_flOffset??0;return c=>{let u=ji(c.pos.x*r+(c.created+l)*s,c.pos.y*r,c.pos.z*r);o||a?(u=Math.abs(u),a&&(u=1-u)):u=(u+1)/2;let h=P(e,n,V(u));Yt.has(t)&&(h*=Math.PI/180),c.setS(t,h)}},C_INIT_VelocityRandom(i){let t=E(i.m_fSpeedMin),e=E(i.m_fSpeedMax),n=G(i.m_LocalCoordinateSystemSpeedMin),s=G(i.m_LocalCoordinateSystemSpeedMax),r=it(i.m_TransformInput,i.m_nControlPointNumber??0);return(o,a)=>{let l=new k().setFromMatrix4(r(a)),c=n(o,a),u=s(o,a),h=Ki().v.multiplyScalar(P(t(o,a),e(o,a),z())).add(new x(P(c.x,u.x,z()),P(c.y,u.y,z()),P(c.z,u.z,z())).applyMatrix3(l));o.vel.add(h),o.prev.addScaledVector(h,-(a.prevDt||a.sim.maxStep))}},C_INIT_MoveBetweenPoints(i){let t=E(i.m_flSpeedMin),e=E(i.m_flSpeedMax),n=E(i.m_flEndSpread),s=E(i.m_flStartOffset),r=E(i.m_flEndOffset),o=i.m_nEndControlPointNumber??1;return(a,l)=>{let c=n(a,l),u=new x(P(-c,c,z()),P(-c,c,z()),P(-c,c,z())).add(l.cp(o).pos).sub(a.pos),h=u.length(),f=P(t(a,l),e(a,l),z());if(h<1e-6||f<=0)return;u.divideScalar(h);let d=s(a,l),p=Math.max(h-d-r(a,l),0);a.pos.addScaledVector(u,d),a.life=p/f,a.vel.copy(u).multiplyScalar(f),a.prev.copy(a.pos).addScaledVector(u,-f*(l.prevDt||l.sim.maxStep))}},C_INIT_RemapInitialCPDirectionToRotation(i){let t=i.m_nCP??0,e=D(i.m_nFieldOutput,y.Roll),n=(i.m_flOffsetRot??0)*Math.PI/180,s=i.m_nComponent??0;return(r,o)=>{let a=new x(...[[1,0,0],[0,1,0],[0,0,1]][s]).applyQuaternion(o.cp(t).quat);r.setS(e,Math.atan2(a.y,a.x)+n)}},C_INIT_NormalOffset(i){let t=U(i.m_OffsetMin),e=U(i.m_OffsetMax),n=i.m_bLocalCoords,s=i.m_nControlPointNumber??0,r=i.m_bNormalize;return(o,a)=>{let l=new x(P(t.x,e.x,z()),P(t.y,e.y,z()),P(t.z,e.z,z()));n&&l.applyQuaternion(a.cp(s).quat),o.normal.add(l),r&&o.normal.normalize()}},C_INIT_Orient2DRelToCP(i){let t=ct.C_OP_Orient2DRelToCP(i);return(e,n)=>t([e],0,n,1)},C_INIT_RemapCPOrientationToRotations(i){let t=ct.C_OP_RemapCPOrientationToRotations(i);return(e,n)=>t([e],0,n,1)},C_INIT_InheritFromParentParticles(i){let t=D(i.m_nFieldOutput,y.Color),e=i.m_flScale??1,n=i.m_bRandomDistribution,s=i.m_nIncrement??1;return(r,o)=>{let a=o.parent?.sim?.particles;if(!a?.length)return;let l=a[n?Math.floor(z()*a.length):r.uid*s%a.length];t===y.Position||t===y.Color||t===y.Normal?r.setV(t,l.getV(t).clone().multiplyScalar(t===y.Position?1:e)):r.setS(t,l.getS(t)*e)}}});Ve.C_INIT_PositionOffset=i=>{let t=G(i.m_OffsetMin),e=G(i.m_OffsetMax),n=i.m_bLocalCoords,s=i.m_bProportional,r=it(i.m_TransformInput,i.m_nControlPointNumber??0);return(o,a)=>{let l=t(o,a),c=e(o,a),u=new x(P(l.x,c.x,z()),P(l.y,c.y,z()),P(l.z,c.z,z()));s&&u.multiplyScalar(o.radius),n&&u.applyMatrix3(new k().setFromMatrix4(r(a))),o.pos.add(u)}};function ze(i){let t=i.clone().normalize(),e;Math.abs(t.x)<1e-6&&Math.abs(t.y)<1e-6?e=new x(0,-1,0):e=t.clone().cross(new x(0,0,1)).normalize();let n=e.clone().cross(t),s=e.clone().negate();return new j().setFromRotationMatrix(new Y().makeBasis(t,s,n))}var ct={C_OP_Decay:()=>i=>{for(let t of i)t.age>t.life&&(t.dead=!0)},C_OP_DecayMaintainCount(i){let t=i.m_nParticlesToMaintain??100,e=i.m_bKillNewest;return n=>{let s=n.filter(r=>!r.dead);if(!(s.length<=t)){s.sort((r,o)=>e?r.age-o.age:o.age-r.age);for(let r of s.slice(0,s.length-t))r.dead=!0}}},C_OP_RadiusDecay(i){let t=i.m_flMinRadius??1;return e=>{for(let n of e)n.radius<t&&(n.dead=!0)}},C_OP_BasicMovement(i){let t=G(i.m_Gravity),e=E(i.m_fDrag);return(n,s,r)=>{for(let c of r.sim.forces){if(!r.sim.runs(c))continue;let u=c.strength(r);u>0&&c.fn(n,s,r,u)}let o=t(null,r).clone().multiplyScalar(s*s),a=V(Math.min(e(null,r),.9999999)),l=Math.exp(Math.log(1-a)/(1/30)*s);r.prevDt>0&&(l*=s/r.prevDt);for(let c of n){let u=o.clone().add(c.force.clone().multiplyScalar(s*s)).multiplyScalar(c.forceScale).add(c.pos.clone().sub(c.prev).multiplyScalar(l));c.vel.copy(u).divideScalar(s),c.force.set(0,0,0),c.prev.copy(c.pos),c.pos.add(u)}}},C_OP_FadeInSimple(i){let t=i.m_flFadeInTime??.25,e=D(i.m_nFieldOutput,y.Alpha);return n=>{if(!(t<=0))for(let s of n)s.nage<=t&&s.setS(e,s.nage/t*s.initS(y.Alpha))}},C_OP_FadeOutSimple(i){let t=i.m_flFadeOutTime??.25,e=D(i.m_nFieldOutput,y.Alpha);return n=>{if(!(t<=0))for(let s of n){let r=1-s.nage;r<=t&&s.setS(e,r/t*s.initS(y.Alpha))}}},C_OP_FadeOut(i){let t=i.m_flFadeOutTimeMin??.25,e=i.m_flFadeOutTimeMax??.25,n=i.m_bProportional!==!1,s=i.m_bEaseInAndOut!==!1;return r=>{for(let o of r){let a=P(t,e,$(o.uid,91)),l=n?1-o.nage:o.life-o.age;if(a>0&&l<=a){let c=V(l/a);s&&(c=c*c*(3-2*c)),o.alpha=c*o.initS(y.Alpha)}}}},C_OP_InterpolateRadius(i){let t=i.m_flStartTime??0,e=i.m_flEndTime??1,n=E(i.m_flStartScale,1),s=E(i.m_flEndScale,1),r=i.m_bEaseInAndOut,o=i.m_flBias||.5;return(a,l,c)=>{if(!(e<=t))for(let u of a){if(u.life<=0)continue;let h=u.nage;if(h<t||h>e+l/u.life)continue;let f=V(Mt(h,t,e));r?f=f*f*(3-2*f):o!==.5&&(f=Yn(f,o));let d=n(u,c),p=s(u,c);u.radius=u.initS(y.Radius)*Math.min(Math.max(P(d,p,f),Math.min(d,p)),Math.max(d,p))}}},C_OP_ColorInterpolate(i){let t=i.m_ColorFade||[255,255,255],e=new x(t[0]/255,t[1]/255,t[2]/255),n=i.m_flFadeStartTime??0,s=i.m_flFadeEndTime??1,r=D(i.m_nFieldOutput,y.Color),o=i.m_bEaseInOut!==!1;return(a,l,c,u)=>{for(let h of a){let f=h.nage;if(f<n||f>s)continue;let d=V(Mt(f,n,s));o&&(d=d*d*(3-2*d));let p=h.initV(y.Color).clone();h.setV(r,p.clone().lerp(p.clone().lerp(e,d),u))}}},C_OP_PositionLock(i){let t=it(i.m_TransformInput,i.m_nControlPointNumber??0),e=i.m_flStartTime_min??1,n=i.m_flStartTime_max??1,s=i.m_flEndTime_min??1,r=i.m_flEndTime_max??1,o=i.m_bLockRot,a=null;return(l,c,u,h)=>{let f=t(u),d=new x().setFromMatrixPosition(f);a||(a=f.clone());let p=new x().setFromMatrixPosition(a),m=d.clone().sub(p),_=o?f.clone().multiply(a.clone().invert()):null;if(a=f.clone(),!(m.lengthSq()===0&&!o))for(let v of l){let g=1;if(e<1){let b=P(e,n,$(v.uid,21)),T=P(s,r,$(v.uid,22));g=v.nage<=b?1:1-V(Mt(v.nage,b,T))}let S=h*g;if(S<=0)continue;let M=c>0?Math.min(v.age,c)/c:1;if(o){let b=v.pos.clone().applyMatrix4(_),T=v.prev.clone().applyMatrix4(_);v.pos.lerp(b,S*M),v.prev.lerp(T,S*M)}else{let b=m.clone().multiplyScalar(M*S);v.pos.add(b),v.prev.add(b)}}}},C_OP_VectorNoise(i){let t=D(i.m_nFieldOutput,y.Color),e=U(i.m_vecOutputMin),n=U(i.m_vecOutputMax,[1,1,1]),s=i.m_fl4NoiseScale??.1,r=i.m_flNoiseAnimationTimeScale??0,o=i.m_bAdditive,a=n.clone().sub(e).multiplyScalar(.5),l=a.clone().add(e);return(c,u,h,f)=>{let d=r*h.age;for(let p of c){let m=p.pos.clone().multiplyScalar(s);m.x+=d;let _=m.clone().add(new x(100000.5,300000.25,9000001)),v=_.clone().add(new x(110000.25,310000.75,91e5)),g=new x(pn(m),pn(_),pn(v)).multiply(a).add(l);if(!o){p.setV(t,g);continue}g.multiplyScalar(u*f),p.getV(t).add(g),t===y.Position&&p.prev.add(g)}}},C_OP_RampScalarLinear(i){let t=i.m_RateMin??0,e=i.m_RateMax??0,n=i.m_flStartTime_min??0,s=i.m_flStartTime_max??0,r=i.m_flEndTime_min??1,o=i.m_flEndTime_max??1,a=D(i.m_nField,y.Radius);return(l,c,u,h)=>{for(let f of l){let d=P(n,s,$(f.uid,11)),p=P(r,o,$(f.uid,12));if(f.nage<d||f.nage>=p)continue;let m=f.getS(a)+P(t,e,$(f.uid,13))*c*h;a===y.Alpha&&(m=V(m)),a===y.Radius&&(m=Math.max(0,m)),f.setS(a,m)}}},C_OP_RampScalarLinearSimple(i){let t=i.m_Rate??0,e=i.m_flStartTime??0,n=i.m_flEndTime??1,s=D(i.m_nField,y.Radius);return(r,o,a,l)=>{for(let c of r)c.nage>e&&c.nage<n&&c.setS(s,c.getS(s)+t*o*l)}},C_OP_RampScalarSpline(i){let t=i.m_RateMin??0,e=i.m_RateMax??0,n=D(i.m_nField,y.Radius),s=i.m_bEaseOut;return(r,o,a,l)=>{for(let c of r)c.setS(n,c.getS(n)+P(t,e,$(c.uid,14))*o*l*(s?2*(1-c.nage):2*c.nage))}},C_OP_SpinUpdate:()=>(i,t,e,n)=>{for(let s of i)s.rot.addScaledVector(s.rotSpeed,t*n)},C_OP_OscillateVector(i){let t=D(i.m_nField,y.Position),e=U(i.m_RateMin),n=U(i.m_RateMax),s=U(i.m_FrequencyMin,[1,1,1]),r=U(i.m_FrequencyMax,[1,1,1]),o=E(i.m_flOscMult,2),a=E(i.m_flOscAdd,.5),l=i.m_bProportional!==!1,c=i.m_bOffset&&t===y.Position;return(u,h,f,d)=>{for(let p of u){let m=o(p,f),_=a(p,f),v=new x;for(let g=0;g<3;g++){let S=P(e.getComponent(g),n.getComponent(g),$(p.uid,30+g)),M=P(s.getComponent(g),r.getComponent(g),$(p.uid,40+g)),b=l?p.nage*M*m+_:M*(m*f.age+_);v.setComponent(g,S*d*h*Math.sin(Math.PI*b))}p.getV(t).add(v),t===y.Color&&p.color.clampScalar(0,1),c&&p.prev.add(v)}}},C_OP_OscillateScalarSimple(i){let t=i.m_Rate??0,e=i.m_Frequency??1,n=D(i.m_nField,y.Alpha),s=i.m_flOscMult??2,r=i.m_flOscAdd??.5;return(o,a,l,c)=>{let u=t*a*c*Math.sin(Math.PI*e*(s*l.age+r));for(let h of o){let f=h.getS(n)+u;n===y.Alpha&&(f=V(f)),h.setS(n,f)}}},C_OP_NormalLock(i){let t=i.m_nControlPointNumber??0,e=null;return(n,s,r,o)=>{let a=r.cp(t).quat.clone(),l=e&&a.clone().multiply(e.clone().invert());if(e=a,!(!l||Math.abs(l.w)>1-1e-12))for(let c of n)c.normal.applyQuaternion(new j().slerp(l,o*(s>0?Math.min(c.age,s)/s:1))).normalize()}},C_OP_AttractToControlPoint(i){let t=it(i.m_TransformInput,i.m_nControlPointNumber??0),e=E(i.m_fForceAmount,100),n=E(i.m_fForceAmountMin),s=i.m_bApplyMinForce,r=i.m_fFalloffPower??2,o=U(i.m_vecComponentScale,[1,1,1]);return(a,l,c,u)=>{let h=Xt(t(c)),f=o.clone().multiplyScalar(u);for(let d of a){let p=h.clone().sub(d.pos),m=p.length();if(m<1e-6)continue;let _=e(d,c);s&&(_=Math.max(_,n(d,c))),d.force.add(p.divideScalar(m).multiplyScalar(_/Math.pow(m,r)).multiply(f))}}},C_OP_DistanceToCP(i){let t=E(i.m_flInputMin),e=E(i.m_flInputMax,128),n=E(i.m_flOutputMin),s=E(i.m_flOutputMax,1),r=i.m_nStartCP??0,o=D(i.m_nFieldOutput,y.Radius),a=i.m_nSetMethod;return(l,c,u)=>{for(let h of l){let f=u.cp(r).pos.distanceTo(h.pos);h.setS(o,_t(h,o,pt(f,t(h,u),e(h,u),n(h,u),s(h,u)),a))}}},C_OP_SetFloatAttributeToVectorExpression(i){let t=G(i.m_vInput1),e=G(i.m_vInput2),n=D(i.m_nOutputField,y.ScratchFloat),s=i.m_nExpression;return(r,o,a)=>{for(let l of r){let c=t(l,a),u=e(l,a);l.setS(n,s==="VECTOR_FLOAT_EXPRESSION_DISTANCE"?c.distanceTo(u):s==="VECTOR_FLOAT_EXPRESSION_DOTPRODUCT"?c.dot(u):c.length())}}},C_OP_SnapshotSkinToBones(i){let t=i.m_flLifeTimeFadeStart??0,e=i.m_flLifeTimeFadeEnd??0,n=i.m_nControlPointNumber??0;return(s,r,o)=>{let a=o.snapshot(n);if(!a&&!s.some(l=>l.snapFrom)){for(let l of s){if(!l.surface)continue;let c=e>t?1-V(Mt(l.nage,t,e)):1;if(c<=0)continue;let u=l.surface().clone().sub(l.pos).multiplyScalar(c);l.pos.add(u),l.prev.add(u)}return}for(let l of s){if(l.snap<0)continue;let c=e>t?1-V(Mt(l.nage,t,e)):1;if(c<=0)continue;let h=(l.snapFrom||a).point(l.snap).sub(l.pos).multiplyScalar(c);l.pos.add(h),l.prev.add(h)}}},C_OP_SnapshotRigidSkinToBones(i){return ct.C_OP_SnapshotSkinToBones(i)},C_OP_LockToBone(i){let t=i.m_flLifeTimeFadeStart??0,e=i.m_flLifeTimeFadeEnd??0;return(n,s,r)=>{let o=r.model;if(o)for(let a of n){if(!a.bone)continue;let l=o.boneMatrix(a.bone);if(!a.boneLocal){a.boneLocal=a.pos.clone().applyMatrix4(l.clone().invert());continue}let c=e>t?1-V(Mt(a.nage,t,e)):1,h=a.boneLocal.clone().applyMatrix4(l).sub(a.pos).multiplyScalar(c);a.pos.add(h),a.prev.add(h)}}},C_OP_MovementRigidAttachToCP(i){let t=i.m_nControlPointNumber??0,e=i.m_nScaleControlPoint??-1,n=i.m_nScaleCPField??0,s=i.m_bOffsetLocal!==!1;return(r,o,a)=>{let l=a.cp(t).matrix(),c=a.cp(t).pos,u=e>=0?n<3?a.cp(e).pos.getComponent(n):0:1;for(let h of r){if(h.bone&&a.model){let f=a.model.boneMatrix(h.bone);if(h.boneLast){let d=f.clone().multiply(h.boneLast.clone().invert());h.pos.applyMatrix4(d),h.prev.applyMatrix4(d)}h.boneLast=f;continue}h.rigid??=h.prev.clone(),h.prev.copy(h.pos),h.pos.copy(h.rigid).multiplyScalar(u),s?h.pos.applyMatrix4(l):h.pos.add(c)}}},C_OP_RemapAverageScalarValuetoCP(i){let t=D(i.m_nField,y.Alpha),e=i.m_nOutControlPointNumber??1,n=i.m_nOutVectorField??0,s=i.m_flInputMin??0,r=i.m_flInputMax??1,o=i.m_flOutputMin??0,a=i.m_flOutputMax??1;return(l,c,u)=>{let h=0;for(let d of l)h+=d.getS(t);let f=u.cp(e).pos.clone();f.setComponent(n,pt(l.length?h/l.length:0,s,r,o,a)),Ee(u,e,f)}},C_OP_SetSingleControlPointPosition(i){let t=i.m_transformInput,e=t&&(t.m_nType??"PT_TYPE_INVALID")==="PT_TYPE_INVALID",n=i.m_nCP1??1,s=G(i.m_vecCP1Pos,[128,0,0]),r=i.m_bSetOnce,o=i.m_bUseWorldLocation||e,a=t&&!e?t.m_nControlPoint??0:i.m_nHeadLocation??0,l=!1;return(c,u,h)=>{if(r&&l)return;let f=s(null,h).clone();o||f.add(h.cp(a).pos),h.setCP(n,f),l=!0}},C_OP_SetControlPointPositions(i){let t=[[i.m_nCP1??1,i.m_vecCP1Pos??[128,0,0]],[i.m_nCP2??2,i.m_vecCP2Pos??[0,128,0]],[i.m_nCP3??3,i.m_vecCP3Pos??[-128,0,0]],[i.m_nCP4??4,i.m_vecCP4Pos??[0,-128,0]]],e=i.m_bSetOnce,n=i.m_bUseWorldLocation,s=i.m_nHeadLocation??0,r=!1;return(o,a,l)=>{if(e&&r)return;let c=n?new Y:l.cp(s).matrix();for(let[u,h]of t)l.setCP(u,U(h).applyMatrix4(c));r=!0}},C_OP_SetControlPointOrientation(i){let t=i.m_nCP??1,e=U(i.m_vecRotation),n=i.m_bUseWorldLocation,s=i.m_nHeadLocation??0;return(r,o,a)=>{let l=new j().setFromEuler(new lt(e.z*Math.PI/180,e.x*Math.PI/180,e.y*Math.PI/180,"ZYX"));a.parentTurns?.has(t)||(n||l.premultiply(a.cp(s).quat),a.setCPRotation(t,l))}},C_OP_SetParentControlPointsToChildCP(i){let t=i.m_nChildControlPoint??0,e=i.m_nNumControlPoints??1,n=i.m_nFirstSourcePoint??0,s=i.m_nChildGroupID??0,r=i.m_bSetOrientation;return(o,a,l)=>{let c=l.sim.children.filter(u=>u.groupId===s);for(let u=0;u<Math.min(e,c.length);u++){let h=l.cp(n+u);c[u].state.override(t,h.pos,r?h.quat:null,!0)}}},C_OP_SetPerChildControlPoint(i){let t=i.m_nFirstControlPoint??0,e=i.m_nChildGroupID??0,n=i.m_bSetOrientation,s=i.m_bNumBasedOnParticleCount,r;return(o,a,l)=>{if(r===void 0){let h=(l.sim.def.m_Operators||[]).find(f=>f._class==="C_OP_PositionLock"&&f.m_bLockRot&&!f.m_bDisableOperator);r=h?h.m_TransformInput?.m_nControlPoint??h.m_nControlPointNumber??0:null}let c=l.sim.children.filter(h=>h.groupId===e),u=s?Math.min(c.length,o.length):c.length;for(let h=0;h<u;h++){let f=o[h%Math.max(1,o.length)];if(!f)break;c[h].state.override(t,f.pos,n?r!==null?l.cp(r).quat.clone():ze(f.normal):null)}}},C_OP_SetControlPointFromObjectScale(i){let t=i.m_nCPOutput??1;return(e,n,s)=>s.setCP(t,new x(1,1,1))},C_OP_FadeAndKill(i){let t=i.m_flStartFadeInTime??0,e=i.m_flEndFadeInTime??.5,n=i.m_flStartFadeOutTime??.5,s=i.m_flEndFadeOutTime??1,r=i.m_flStartAlpha??1,o=i.m_flEndAlpha??0;return a=>{for(let l of a){let c=l.nage,u=l.initS(y.Alpha);if(c>=1){l.dead=!0;continue}c<e&&e>t?l.alpha=u*P(r,1,V(Mt(c,t,e))):c>n&&s>n&&(l.alpha=u*P(1,o,V(Mt(c,n,s))))}}},C_OP_FadeIn(i){let t=i.m_flFadeInTimeMin??.25,e=i.m_flFadeInTimeMax??.25,n=i.m_bProportional!==!1;return s=>{for(let r of s){let o=P(t,e,$(r.uid,93)),a=n?r.nage:r.age;a<o&&(r.alpha=a/o*r.initS(y.Alpha))}}},C_OP_Spin(i){let t=(i.m_nSpinRateDegrees??0)*Math.PI/180,e=(i.m_nSpinRateMinDegrees??0)*Math.PI/180,n=i.m_fSpinRateStopTime??0;return(s,r,o,a)=>{for(let l of s){let c=t;n>0&&(c=Math.max(e,t*(1-V(l.age/n)))),l.rot.z+=c*r*a}}},C_OP_SpinYaw(i){let t=(i.m_nSpinRateDegrees??0)*Math.PI/180;return(e,n,s,r)=>{for(let o of e)o.rot.x+=t*n*r}},C_OP_OscillateScalar(i){let t=i.m_RateMin??0,e=i.m_RateMax??0,n=i.m_FrequencyMin??1,s=i.m_FrequencyMax??1,r=D(i.m_nField,y.Alpha),o=i.m_bProportional!==!1,a=i.m_flOscMult??2,l=i.m_flOscAdd??.5,c=i.m_flStartTime_min??0,u=i.m_flStartTime_max??0,h=i.m_flEndTime_min??1,f=i.m_flEndTime_max??1;return(d,p,m,_)=>{for(let v of d){let g=P(c,u,$(v.uid,51)),S=P(h,f,$(v.uid,52));if(v.nage<g||v.nage>S)continue;let M=P(n,s,$(v.uid,53)),b=o?v.nage*M*a+l:M*(a*m.age+l),T=v.getS(r)+P(t,e,$(v.uid,54))*_*p*Math.sin(Math.PI*b);r===y.Alpha&&(T=V(T)),v.setS(r,T)}}},C_OP_SetFloat(i){let t=E(i.m_InputValue),e=D(i.m_nOutputField,y.Radius),n=i.m_nSetMethod,s=E(i.m_Lerp,1);return(r,o,a)=>{for(let l of r){let c=t(l,a);Yt.has(e)&&!/SCALE/.test(n||"")&&(c*=Math.PI/180),l.setS(e,P(l.getS(e),_t(l,e,c,n),s(l,a)))}}},C_OP_Noise(i){let t=D(i.m_nFieldOutput,y.Radius),e=i.m_flOutputMin??0,n=i.m_flOutputMax??1,s=i.m_fl4NoiseScale??.1,r=i.m_bAdditive,o=i.m_flNoiseAnimationTimeScale??0;return(a,l,c,u)=>{for(let h of a){let f=(ji(h.pos.x*s+o*c.age,h.pos.y*s,h.pos.z*s)+1)/2,d=P(e,n,V(f));Yt.has(t)&&(d*=Math.PI/180),h.setS(t,r?h.getS(t)+d*l*u:P(h.getS(t),d,u))}}},C_OP_InheritFromParentParticles(i){let t=Ve.C_INIT_InheritFromParentParticles(i);return(e,n,s)=>{for(let r of e)t(r,s)}},C_OP_SetToCP(i){let t=i.m_nControlPointNumber??0,e=U(i.m_vecOffset),n=i.m_bOffsetLocal;return(s,r,o)=>{let a=o.cp(t),l=n?e.clone().applyQuaternion(a.quat):e;for(let c of s)c.pos.copy(a.pos).add(l),c.prev.copy(c.pos)}},C_OP_RemapCPOrientationToRotations(i){let t=i.m_TransformInput?.m_nControlPoint??i.m_nCP??0,e=ju(U(i.m_vecRotation));return(n,s,r)=>{let o=r.cp(t).quat.clone().multiply(e),a=new lt().setFromQuaternion(o,"ZYX");for(let l of n)l.orient=o.clone(),l.rot.set(a.z,a.y,a.x)}},C_OP_RemapCPtoScalar(i){let t=i.m_nCPInput??0,e=i.m_nField??0,n=i.m_flInputMin??0,s=i.m_flInputMax??1,r=i.m_flOutputMin??0,o=i.m_flOutputMax??1,a=D(i.m_nFieldOutput,y.Radius),l=i.m_nSetMethod,c=i.m_flStartTime??-1,u=i.m_flEndTime??-1;return(h,f,d)=>{let p=d.cp(t).pos.getComponent(Math.min(2,e)),m=pt(p,n,s,r,o);Yt.has(a)&&(m*=Math.PI/180);for(let _ of h)c>=0&&u>c&&(_.nage<c||_.nage>u)||_.setS(a,_t(_,a,m,l))}},C_OP_StopAfterCPDuration(i){let t=E(i.m_flDuration,1),e=i.m_bDestroyImmediately;return(n,s,r)=>{if(!(r.age<t(null,r))&&(r.sim.root.stopEmission(),e))for(let o of n)o.dead=!0}},C_OP_MovementPlaceOnGround(i){let t=E(i.m_flOffset);return(e,n,s)=>{for(let r of e){let o=gn+t(r,s);r.prev.z+=o-r.pos.z,r.pos.z=o}}},C_OP_LerpScalar(i){let t=D(i.m_nFieldOutput,y.Radius),e=E(i.m_flOutput),n=i.m_flStartTime??0,s=i.m_flEndTime??1;return(r,o,a)=>{for(let l of r){if(l.nage<n)continue;let c=e(l,a);Yt.has(t)&&(c*=Math.PI/180),l.setS(t,P(l.initS(t),c,V(Mt(l.nage,n,s))))}}},C_OP_MaxVelocity(i){let t=i.m_flMaxVelocity??0;return(e,n)=>{if(!(t<=0||n<=0))for(let s of e){let r=s.pos.clone().sub(s.prev),o=r.length()/n;o>t&&s.prev.copy(s.pos).sub(r.multiplyScalar(t/o))}}},C_OP_ClampScalar(i){let t=D(i.m_nFieldOutput,y.Radius),e=E(i.m_flOutputMin),n=E(i.m_flOutputMax,1);return(s,r,o)=>{for(let a of s)a.setS(t,Math.min(Math.max(a.getS(t),e(a,o)),n(a,o)))}},C_OP_ClampVector(i){let t=D(i.m_nFieldOutput,y.Position),e=G(i.m_vecOutputMin,[0,0,0]),n=G(i.m_vecOutputMax,[1,1,1]);return(s,r,o)=>{for(let a of s)a.setV(t,a.getV(t).clone().clamp(e(a,o),n(a,o)))}},C_OP_AlphaDecay(i){let t=i.m_flMinAlpha??0;return e=>{for(let n of e)n.alpha<=t&&n.age>0&&(n.dead=!0)}},C_OP_EnableChildrenFromParentParticleCount:()=>()=>{},C_OP_RepeatedTriggerChildGroup(i){let t=i.m_nChildGroupID??0,e=E(i.m_flClusterRefireTime,1),n=E(i.m_flClusterCooldown,0),s=0;return(r,o,a)=>{if(s+=o,!(s<e(null,a)+n(null,a))){s=0;for(let l of a.sim.children)if(l.groupId===t)for(let c of l.all()){c.stopped=!1;for(let u of c.emitters)u.fn.reset?.()}}}},C_OP_PinParticleToCP(i){let t=i.m_nControlPoint??0,e=G(i.m_vecOffset),n=i.m_bOffsetLocal,s=i.m_nParticleSelection||"PARTICLE_SELECTION_FIRST",r=E(i.m_nParticleNumber,0);return(o,a,l)=>{if(!o.length)return;let c=s==="PARTICLE_SELECTION_LAST"?o[o.length-1]:s==="PARTICLE_SELECTION_NUMBER"?o[Math.min(o.length-1,Math.max(0,Math.floor(r(null,l))))]:o[0],u=l.cp(t),h=e(c,l).clone();n&&h.applyQuaternion(u.quat),c.pos.copy(u.pos).add(h),c.prev.copy(c.pos)}},C_OP_InheritFromParentParticlesV2(i){return ct.C_OP_InheritFromParentParticles(i)},C_OP_OscillateVectorSimple(i){return ct.C_OP_OscillateVector({...i,m_RateMin:i.m_Rate,m_RateMax:i.m_Rate,m_FrequencyMin:i.m_Frequency??[1,1,1],m_FrequencyMax:i.m_Frequency??[1,1,1],m_bProportional:!1})},C_OP_RemapDirectionToCPToVector(i){let t=i.m_nCP??0,e=D(i.m_nFieldOutput,y.Normal),n=i.m_flScale??1,s=i.m_bNormalize;return(r,o,a)=>{let l=a.cp(t).pos;for(let c of r){let u=l.clone().sub(c.pos);s&&u.normalize(),c.setV(e,u.multiplyScalar(n))}}},C_OP_DifferencePreviousParticle(i){let t=D(i.m_nFieldInput,y.Radius),e=D(i.m_nFieldOutput,y.Radius),n=i.m_flInputMin??0,s=i.m_flInputMax??1,r=i.m_flOutputMin??0,o=i.m_flOutputMax??1,a=i.m_nSetMethod,l=i.m_bActiveRange;return c=>{for(let u=1;u<c.length;u++){let h=c[u].getS(t)-c[u-1].getS(t);l&&(h<n||h>s)||c[u].setS(e,_t(c[u],e,pt(h,n,s,r,o),a))}}},C_OP_PercentageBetweenCPs(i){let t=D(i.m_nFieldOutput,y.Alpha),e=i.m_flInputMin??0,n=i.m_flInputMax??1,s=i.m_flOutputMin??0,r=i.m_flOutputMax??1,o=i.m_nStartCP??0,a=i.m_nEndCP??1,l=i.m_nSetMethod,c=i.m_bActiveRange,u=i.m_bRadialCheck!==!1;return(h,f,d)=>{let p=d.cp(o).pos,m=d.cp(a).pos,_=m.clone().sub(p),v=Math.max(1e-6,_.lengthSq());for(let g of h){let S=u?g.pos.distanceTo(p)/Math.sqrt(v):g.pos.clone().sub(p).dot(_)/v;c&&(S<e||S>n)||g.setS(t,_t(g,t,pt(S,e,n,s,r),l))}}},C_OP_WorldTraceConstraint(i){let t=E(i.m_flCollisionRadius??i.m_flRadiusScale,0),e=E(i.m_flBounceAmount,0),n=E(i.m_flSlideAmount,0);return(s,r,o)=>{let a=!1;for(let l of s){let c=gn+t(l,o);if(l.pos.z>=c)continue;let u=l.pos.z-l.prev.z;l.pos.z=c,l.prev.z=c+u*e(l,o);let h=n(l,o);l.prev.x=P(l.pos.x,l.prev.x,h),l.prev.y=P(l.pos.y,l.prev.y,h),a=!0}return a}},C_OP_DistanceCull(i){let t=i.m_nControlPointNumber??0,e=i.m_flDistance??0,n=i.m_bCullInside,s=U(i.m_vecPointOffset);return(r,o,a)=>{let l=a.cp(t).pos.clone().add(s);for(let c of r)c.pos.distanceTo(l)>e!==!!n&&(c.dead=!0)}},C_OP_MovementLoopInsideSphere(i){let t=i.m_nCP??0,e=i.m_flDistance??100,n=U(i.m_vecScale,[1,1,1]);return(s,r,o)=>{if(e<=0)return;let a=o.cp(t).pos;for(let l of s){let c=l.pos.clone().sub(a).multiply(n),u=c.length();if(u<=e)continue;let h=c.multiplyScalar(-2*e/u);l.pos.add(h),l.prev.add(h)}}},C_OP_MovementRotateParticleAroundAxis(i){let t=U(i.m_vecRotAxis,[0,0,1]).normalize(),e=E(i.m_flRotRate,180),n=i.m_TransformInput?.m_nControlPoint??i.m_nCP??0,s=i.m_bLocalSpace;return(r,o,a,l)=>{let c=a.cp(n),u=s?t.clone().applyQuaternion(c.quat):t,h=new j().setFromAxisAngle(u,e(null,a)*Math.PI/180*o*l);for(let f of r)f.pos.sub(c.pos).applyQuaternion(h).add(c.pos),f.prev.sub(c.pos).applyQuaternion(h).add(c.pos)}},C_OP_RemapCPtoVector(i){let t=i.m_nCPInput??0,e=D(i.m_nFieldOutput,y.Color),n=U(i.m_vInputMin),s=U(i.m_vInputMax,[1,1,1]),r=U(i.m_vOutputMin),o=U(i.m_vOutputMax,[1,1,1]),a=i.m_nSetMethod;return(l,c,u,h=1)=>{let f=u.cp(t).pos,d=new x(...[0,1,2].map(p=>pt(f.getComponent(p),n.getComponent(p),s.getComponent(p),r.getComponent(p),o.getComponent(p))));for(let p of l){let m=/INITIAL/.test(a||"")?p.initV(e):p.getV(e),_=/SCALE/.test(a||"")?m.clone().multiply(d):/ADD/.test(a||"")?m.clone().add(d):d.clone();p.setV(e,p.getV(e).clone().lerp(_,Math.min(1,h)))}}},C_OP_DampenToCP(i){let t=i.m_nControlPointNumber??0,e=i.m_flRange??100,n=i.m_flScale??1;return(s,r,o)=>{let a=o.cp(t).pos;for(let l of s){let c=l.pos.distanceTo(a);if(c>e)continue;let u=Math.pow(c/e,n),h=l.pos.clone().sub(l.prev).multiplyScalar(u);l.prev.copy(l.pos).sub(h)}}},C_OP_MaintainSequentialPath(i){let t=i.m_PathParams,e=Math.max(1,i.m_flNumToAssign??100),n=i.m_bLoop!==!1;return(s,r,o)=>{s.forEach((a,l)=>{let c=a.pathT??(e>1?l%e/(n?e:e-1):0);a.pos.copy(ce(Be(t,o),c)),a.prev.copy(a.pos)})}},C_OP_Orient2DRelToCP(i){let t=i.m_nCP??0,e=(i.m_flRotOffset??0)*Math.PI/180,n=i.m_flSpinStrength??1,s=D(i.m_nFieldOutput,y.Yaw);return(r,o,a)=>{let l=a.cp(t).pos;for(let c of r){let u=l.clone().sub(c.pos);c.setS(s,P(c.getS(s),Math.atan2(u.y,u.x)+e,n))}}},C_OP_SetControlPointToCenter(i){let t=i.m_nCP1??1,e=U(i.m_vecCP1Pos);return(n,s,r)=>{if(!n.length)return;let o=new x;for(let a of n)o.add(a.pos);r.setCP(t,o.divideScalar(n.length).add(e))}},C_OP_SetChildControlPoints(i){let t=i.m_nChildGroupID??0,e=i.m_nFirstControlPoint??0,n=i.m_nNumControlPoints??1,s=i.m_nFirstSourcePoint??0,r=i.m_bSetOrientation;return(o,a,l)=>{let c=l.sim.children.filter(u=>u.groupId===t);for(let u of c)for(let h=0;h<n;h++){let f=o[s+h];f&&u.state.override(e+h,f.pos,r?ze(f.normal):null)}}},C_OP_RemapNamedModelSequenceOnceTimed(i){let t=i.m_inNames||[],e=i.m_outNames||[],n=i.m_flRemapTime??0;return s=>{for(let r of s){if(r.seqRemapped||r.age<n)continue;let o=t.indexOf(r.seqName);o>=0&&e[o]&&(r.seqName=e[o],r.seqStart=n),r.seqRemapped=!0}}},C_OP_SetControlPointsToModelParticles(i){let t=i.m_nFirstControlPoint??0,e=i.m_nNumControlPoints??1,n=i.m_nFirstSourcePoint??0,s=i.m_bAttachment!==!1?i.m_AttachmentName:null;return(r,o,a)=>{for(let l=0;l<e;l++){let c=r[n+l];if(!c)continue;let u=s&&a.sim.modelAttachment?.(c,s);if(!u){a.setCP(t+l,c.pos);continue}let h=new x,f=new j;u.decompose(h,f,new x),a.setCP(t+l,h),a.setCPRotation(t+l,f)}}},C_OP_SetControlPointsToParticle(i){let t=i.m_nFirstControlPoint??1,e=i.m_nNumControlPoints??1,n=i.m_nFirstSourcePoint??0,s=i.m_bSetOrientation;return(r,o,a)=>{for(let l=0;l<e;l++){let c=r[n+l];c&&(a.setCP(t+l,c.pos),s&&a.setCPRotation(t+l,ze(c.normal)))}}},C_OP_RotateVector(i){let t=D(i.m_nFieldOutput,y.Normal),e=U(i.m_vecRotAxisMin,[0,0,1]),n=U(i.m_vecRotAxisMax,[0,0,1]),s=i.m_flRotRateMin??180,r=i.m_flRotRateMax??180,o=i.m_bNormalize;return(a,l,c,u)=>{for(let h of a){let f=e.clone().lerp(n,$(h.uid,61)).normalize(),d=new j().setFromAxisAngle(f,P(s,r,$(h.uid,62))*Math.PI/180*l*u),p=h.getV(t).applyQuaternion(d);o&&p.normalize()}}},C_OP_SetVec(i){let t=G(i.m_InputValue),e=D(i.m_nOutputField,y.Color),n=i.m_nSetMethod,s=E(i.m_Lerp,1);return(r,o,a,l=1)=>{for(let c of r){let u=_n(c,e,t(c,a),n,o),h=s(c,a)*Math.min(1,l);c.setV(e,h>=1?u:c.getV(e).clone().lerp(u,h))}}},C_OP_EndCapTimedDecay(i){let t=i.m_flDecayTime??1;return(e,n,s)=>{if(s.endedAt!==void 0&&s.age-s.endedAt>=t)for(let r of e)r.dead=!0}},C_OP_LerpEndCapScalar(i){let t=D(i.m_nFieldOutput,y.Alpha),e=i.m_flOutput??1,n=i.m_flLerpTime??1;return(s,r,o)=>{if(o.endedAt===void 0)return;let a=n>0?V((o.age-o.endedAt)/n):1;for(let l of s)l.capFrom??=l.getS(t),l.setS(t,P(l.capFrom,e,a))}},C_OP_RemapSpeedtoCP(i){let t=i.m_nInControlPointNumber??0,e=i.m_nOutControlPointNumber??-1,n=i.m_nField??0,s=i.m_flInputMin??0,r=i.m_flInputMax??1,o=i.m_flOutputMin??0,a=i.m_flOutputMax??1,l=i.m_bUseDeltaV,c=null,u=new x;return(h,f,d)=>{if(e<0||n<0||n>2||f<=0)return;let p=d.cp(t).pos,m=c?p.clone().sub(c).divideScalar(f):new x;c=p.clone();let _=l?m.distanceTo(u):m.length();u=m;let v=d.cp(e).pos.clone();v.setComponent(n,s===r?_<s?o:a:pt(_,s,r,o,a)),d.setCP(e,v)}},C_OP_RemapSpeed:()=>()=>{},C_OP_SelectivelyEnableChildren:()=>()=>{},C_OP_RenderDeferredLight:()=>()=>{}};Object.assign(ct,{C_OP_RandomForce(i){let t=U(i.m_MinForce),e=U(i.m_MaxForce);return(n,s,r,o)=>{for(let a of n)a.force.add(new x(P(t.x,e.x,z()),P(t.y,e.y,z()),P(t.z,e.z,z())).multiplyScalar(o))}},C_OP_TwistAroundAxis(i){let t=i.m_fForceAmount??0,e=U(i.m_TwistAxis,[0,0,1]),n=i.m_bLocalSpace;return(s,r,o,a)=>{let l=o.cp(o.sim.version>=3?i.m_nControlPointNumber??0:0),c=e.clone();n&&c.applyQuaternion(l.quat),c.lengthSq()>0?c.normalize():c.set(0,0,1);for(let u of s){let h=u.pos.clone().sub(l.pos);if(h.lengthSq()<=1e-12)continue;h.normalize();let f=1-h.dot(c);f*f<=1e-12||u.force.add(h.cross(c).multiplyScalar(t*a))}}},C_OP_CurlNoiseForce(i){let t=i.m_nNoiseType??(i.m_useCurl?"PARTICLE_DIR_NOISE_CURL":null),e=G(i.m_vecNoiseFreq,[.02,.02,.02]),n=G(i.m_vecNoiseScale,[1e3,1e3,1e3]),s=G(i.m_vecOffset),r=G(i.m_vecOffsetRate),o=E(i.m_flWorleySeed),a=E(i.m_flWorleyJitter,.875);return(l,c,u,h)=>{for(let f of l){let d=s(f,u).clone().addScaledVector(r(f,u),u.age).add(f.pos.clone().multiply(e(f,u))),p=t==="PARTICLE_DIR_NOISE_CURL"?Xu(d):t==="PARTICLE_DIR_NOISE_WORLEY_BASIC"?qu(d,a(f,u),o(f,u)):Po(d);f.force.add(p.multiply(n(f,u)).multiplyScalar(h))}}},C_OP_TurbulenceForce(i){let t=[[1,1],[0,.5],[0,.25],[0,.125]].map(([e,n],s)=>[i[`m_flNoiseCoordScale${s}`]??e,U(i[`m_vecNoiseAmount${s}`],[n,n,n])]);return e=>{for(let n of e)for(let[s,r]of t)n.force.add(Po(n.pos.clone().multiplyScalar(s)).multiply(r))}},C_OP_LocalAccelerationForce(i){let t=i.m_nCP??-1,e=G(i.m_vecAccel);return(n,s,r,o)=>{for(let a of n){let l=e(a,r).clone();t>=0&&l.applyQuaternion(r.cp(t).quat),a.force.add(l.multiplyScalar(o))}}},C_OP_PerParticleForce(i){let t=E(i.m_flForceScale,1),e=G(i.m_vForce),n=i.m_nCP??-1;return(s,r,o,a)=>{for(let l of s){let c=e(l,o).clone();n>=0&&c.applyQuaternion(o.cp(n).quat),l.force.add(c.multiplyScalar(t(l,o)*a))}}}});Object.assign(ct,{C_OP_PlanarConstraint(i){let t=U(i.m_PointOnPlane),e=U(i.m_PlaneNormal,[0,0,1]).normalize(),n=i.m_bGlobalOrigin,s=i.m_nControlPointNumber??0;return(r,o,a)=>{let l=n?t:t.clone().add(a.cp(s).pos),c=!1;for(let u of r){let h=u.pos.clone().sub(l).dot(e);if(h>=0)continue;u.pos.addScaledVector(e,-h);let f=u.prev.clone().sub(l).dot(e);f<0&&u.prev.addScaledVector(e,-f),c=!0}return c}},C_OP_ConstrainDistanceToPath(i){let t=i.m_PathParameters,e=i.m_fMinDistance??0,n=i.m_flMaxDistance0??100,s=(c,u)=>c===void 0||c<0?u:c,r=s(i.m_flMaxDistance1,n),o=s(i.m_flMaxDistanceMid,(n+r)/2),a=i.m_flTravelTime??10,l=i.m_nManualTField;return(c,u,h)=>{for(let f of c){let d=V(l>=0?f.getS(l):a>0?f.age/a:1),p=ce(Be(t,h),d),m=d<.5?P(n,o,d*2):P(o,r,d*2-1),_=f.pos.clone().sub(p),v=_.length(),g=Math.max(e,Math.min(v,m));v>1e-6&&v!==g&&f.pos.copy(p).addScaledVector(_,g/v)}}},C_OP_SetCPOrientationToPointAtCP(i){let t=i.m_nInputCP??0,e=i.m_nOutputCP??0,n=E(i.m_flInterpolation,1),s=i.m_b2DOrientation,r=i.m_bPointAway;return(o,a,l)=>{let c=l.cp(e),u=l.cp(t).pos.clone().sub(c.pos);s&&(u.z=0),!(u.lengthSq()<1e-8)&&(r&&u.negate(),l.override(e,c.pos,c.quat.clone().slerp(ze(u.normalize()),V(n(null,l)))))}},C_OP_OrientTo2dDirection(i){let t=D(i.m_nFieldOutput,y.Yaw),e=(i.m_flRotOffset??0)*Math.PI/180,n=i.m_flSpinStrength??1;return s=>{for(let r of s){let o=r.pos.x-r.prev.x,a=r.pos.y-r.prev.y;o*o+a*a>1e-10&&r.setS(t,P(r.getS(t),Math.atan2(a,o)+e,n))}}},C_OP_ForceControlPointStub:()=>()=>{},C_OP_ExternalWindForce:()=>()=>{},C_OP_ConstrainDistance(i){let t=E(i.m_fMinDistance),e=E(i.m_fMaxDistance,100),n=it(i.m_TransformInput,i.m_nControlPointNumber??0),s=G(i.m_CenterOffset),r=i.m_bGlobalCenter;return(o,a,l)=>{let c=r?s(null,l).clone():s(null,l).clone().applyMatrix4(n(l)),u=t(null,l),h=e(null,l),f=h<0?1/0:h,d=!1;for(let p of o){let m=p.pos.clone().sub(c),_=m.lengthSq();_>=u*u&&_<=f*f||_===0||(p.pos.copy(c).addScaledVector(m,(_<u*u?u:f)/Math.sqrt(_)),d=!0)}return d}},C_OP_RopeSpringConstraint(i){let t=E(i.m_flRestLength,1),e=E(i.m_flMinDistance,.9),n=E(i.m_flMaxDistance,1.1),s=E(i.m_flInitialRestingLength,-1),r=i.m_flAdjustmentScale??15,o;return(a,l,c)=>{if(a.length<2)return!0;let u=s(null,c);if(u<0){if(o===void 0){let p=0;for(let m=1;m<a.length;m++)p+=a[m].prev.distanceTo(a[m-1].prev);o=p/a.length}u=o}if(u*=t(null,c),l>.1)return!0;let h=e(null,c)*u,f=n(null,c)*u,d=l*r;for(let p=1;p<a.length;p++){let m=a[p-1],_=a[p],v=_.pos.clone().sub(m.pos),g=v.length(),S=g>f?f:g<h?h:null;if(S===null)continue;let M=v.multiplyScalar((S-g)/Math.max(g,1e-6)*d),b=m.forceScale===0;_.forceScale===0?b||m.pos.sub(M):b?_.pos.add(M):(m.pos.addScaledVector(M,-.5),_.pos.addScaledVector(M,.5))}return!0}}});Object.assign(ct,{C_OP_SetControlPointRotation(i){let t=G(i.m_vecRotAxis,[0,0,1]),e=E(i.m_flRotRate,180),n=i.m_nCP??0,s=i.m_nLocalCP??-1;return(r,o,a)=>{let l=t(null,a),c=l.x===0?new x(0,0,1):l.clone().normalize();s>-1&&c.applyQuaternion(a.cp(s).quat),a.setCPRotation(n,a.cp(n).quat.clone().multiply(new j().setFromAxisAngle(c,e(null,a)*Math.PI/180*o)).normalize())}},C_OP_SetRandomControlPointPosition(i){let t=i.m_nCP1??1,e=U(i.m_vecCPMinPos),n=U(i.m_vecCPMaxPos),s=i.m_bUseWorldLocation,r=i.m_nHeadLocation??0,o=i.m_bOrient,a=E(i.m_flReRandomRate,-1),l=E(i.m_flInterpolation,1),c=()=>new x(P(e.x,n.x,z()),P(e.y,n.y,z()),P(e.z,n.z,z())),u=null,h=-1/0;return(f,d,p)=>{u||(u=c());let m=a(null,p),_=h===-1/0?1:l(null,p);p.age>=h+m&&(u=c(),h=m<0?1/0:p.age),Ee(p,t,p.cp(t).pos.clone().lerp(s?u.clone():u.clone().applyMatrix4(p.cp(r).matrix()),_)),o&&p.setCPRotation(t,ze(Ar(p.cp(r))))}},C_OP_HSVShiftToCP(i){let t=i.m_nColorCP??60,e=i.m_nColorGemEnableCP??61,n=i.m_nOutputCP??62,s=Lo(mr(i.m_DefaultHSVColor));return(r,o,a)=>{if(qt(a,e).x<=0){Ee(a,n,new x);return}let l=Lo(qt(a,t).divideScalar(255)),c=(l.x-s.x)/360;c<0&&(c+=1),Ee(a,n,new x(s.y>0&&s.z>0?c:0,(s.y>0?l.y/s.y:1)-1,(s.z>0?l.z/s.z:1)-1))}},C_OP_RemapCPtoCP(i){let t=i.m_nInputControlPoint??0,e=i.m_nOutputControlPoint??0,n=Math.min(2,i.m_nInputField??0),s=Math.min(2,i.m_nOutputField??0),r=i.m_flInputMin??0,o=i.m_flInputMax??1,a=i.m_flOutputMin??0,l=i.m_flOutputMax??1,c=i.m_flInterpRate??0,u=i.m_bDerivative,h=null;return(f,d,p)=>{if(n<0||s<0)return;let m=p.cp(t).pos.getComponent(n),_=m;u&&(_=h===null||d<=0?0:(m-h)/d,h=m);let v=qt(p,e),g=pt(_,r,o,a,l);v.setComponent(s,c>0?P(v.getComponent(s),g,V(c*d)):g),Ee(p,e,v)}},C_OP_DistanceBetweenCPsToCP(i){let t=i.m_flInputMin??0,e=i.m_flInputMax??128,n=i.m_flOutputMin??0,s=i.m_flOutputMax??1,r=i.m_nStartCP??0,o=i.m_nEndCP??1,a=i.m_nOutputCP??2,l=Math.min(2,Math.max(0,i.m_nOutputCPField??0));return(c,u,h)=>{let f=qt(h,a);l>=0&&l<=2&&f.setComponent(l,pt(h.cp(r).pos.distanceTo(h.cp(o).pos),t,e,n,s)),Ee(h,a,f)}},C_OP_SetControlPointToVectorExpression(i){let t=i.m_nOutputCP??2,e=G(i.m_vInput1),n=G(i.m_vInput2),s=E(i.m_flLerp),r={ADD:(o,a)=>o.add(a),SUBTRACT:(o,a)=>o.sub(a),MUL:(o,a)=>o.multiply(a),DIVIDE:(o,a)=>o.divide(a),INPUT_1:o=>o,MIN:(o,a)=>o.min(a),MAX:(o,a)=>o.max(a),CROSSPRODUCT:(o,a)=>o.cross(a),LERP:(o,a,l)=>o.lerp(a,s(null,l))}[String(i.m_nExpression??"VECTOR_EXPRESSION_ADD").replace("VECTOR_EXPRESSION_","")]||(()=>new x);return(o,a,l)=>Ee(l,t,r(e(null,l).clone(),n(null,l).clone(),l))},C_OP_RampCPLinearRandom(i){let t=i.m_nOutControlPointNumber??1,e=U(i.m_vecRateMin),n=U(i.m_vecRateMax);return(s,r,o)=>{let a=new x(P(e.x,n.x,$(o.seed,211)),P(e.y,n.y,$(o.seed,212)),P(e.z,n.z,$(o.seed,213)));Ee(o,t,qt(o,t).addScaledVector(a,r))}}});function Lo(i){let t=Math.max(i.x,i.y,i.z),e=t-Math.min(i.x,i.y,i.z),n=t===0?0:e/t;if(n===0)return new x(0,0,t);let s=60*(i.x===t?(i.y-i.z)/e:i.y===t?(i.z-i.x)/e+2:(i.x-i.y)/e+4);return s<0&&(s+=360),new x(s,n,t)}function Do(i,t,e,n){if(n)return 1/((t.distanceTo(e)+mn)/(i.distanceTo(t)+mn));let s=e.clone().sub(t),r=s.lengthSq();return r<1e-5?0:s.dot(i.clone().sub(t))/r}var hn=(i,t,e)=>i===y.Alpha||i===y.AlphaAlternate?[V(t),V(e)]:[t,e];Object.assign(ct,{C_OP_RemapControlPointDirectionToVector(i){let t=D(i.m_nFieldOutput,y.Position),e=i.m_flScale??1,n=i.m_nControlPointNumber??0;return(s,r,o)=>{let a=Ar(o.cp(n)).multiplyScalar(e);for(let l of s)l.setV(t,a)}},C_OP_CycleScalar(i){let t=D(i.m_nDestField,y.Alpha),e=i.m_flStartValue??0,n=i.m_flEndValue??1,s=i.m_flCycleTime??1,r=i.m_bDoNotRepeatCycle,o=i.m_bSynchronizeParticles,a=i.m_nCPScale??-1,l=i.m_nCPFieldMin??0,c=i.m_nCPFieldMax??0,u=i.m_nSetMethod,h=(r?.5:1)/Math.max(mn,s),f=r?s:1/0,d=(p,m)=>m>=0&&m<=2?p.getComponent(m):0;return(p,m,_,v)=>{let g=e,S=n;if(a>=0){let M=_.cp(a).pos;l>=0&&(g*=d(M,l)),c>=0&&(S*=d(M,c))}for(let M of p){let b=Math.min(o?_.age:M.age,f)*h;b-=Math.floor(b),M.setS(t,P(M.getS(t),_t(M,t,g+(S-g)*2*Math.min(b,1-b),u,m),v))}}},C_OP_LockToSavedSequentialPath(i){let t=i.m_PathParams,e=qn(t?.m_nStartControlPointNumber??0),n=qn(t?.m_nEndControlPointNumber??0),s=i.m_bCPPairs,r=s?Math.max(n-e,1):1,o=[];return(a,l,c)=>{let u=Array.from({length:r},(h,f)=>Be(t,c,s?e+f:e,s?e+f+1:n));u.forEach((h,f)=>{o[f]??=h});for(let h of a){let f=Math.min(r-1,Math.max(0,Math.trunc(h.hbo.y-e))),d=ce(u[f],h.hbo.x).sub(ce(o[f],h.hbo.x)).multiplyScalar(l>0?Math.min(h.age,l)/l:1);h.pos.add(d),h.prev.add(d)}u.forEach((h,f)=>{o[f]=h})}},C_OP_LockToSavedSequentialPathV2(i){let t=i.m_PathParams,e=qn(t?.m_nStartControlPointNumber??0),n=qn(t?.m_nEndControlPointNumber??0),s=i.m_bCPPairs&&Math.abs(n-e)>1,r=new Map;return(o,a,l)=>{let c=new Map;for(let u of o){let h=qn(Math.trunc(u.hbo.y));c.has(h)||(c.set(h,Be(t,l,h,s?Math.trunc(u.hbo.z):n)),r.has(h)||r.set(h,c.get(h)));let f=ce(c.get(h),u.hbo.x).sub(ce(r.get(h),u.hbo.x)).multiplyScalar(a>0?Math.min(u.age,a)/a:1);u.pos.add(f),u.prev.add(f)}r=c}},C_OP_NormalizeVector(i){let t=D(i.m_nFieldOutput,y.Position),e=i.m_flScale??1;return n=>{for(let s of n){let r=s.getV(t).clone();r.z+=mn,s.setV(t,r.normalize().multiplyScalar(e))}}},C_OP_RemapVelocityToVector(i){let t=D(i.m_nFieldOutput,y.Position),e=i.m_flScale??1,n=i.m_bNormalize;return t===y.Position||t===y.PositionPrevious?null:(s,r,o)=>{let a=e/Math.max(1e-20,o.prevDt);for(let l of s){let c=l.pos.clone().sub(l.prev);n?c.lengthSq()>0&&l.setV(t,c.normalize().multiplyScalar(e)):l.setV(t,c.multiplyScalar(a))}}},C_OP_RemapTransformOrientationToRotations(i){let t=it(i.m_TransformInput,0),e=U(i.m_vecRotation).multiplyScalar(Math.PI/180),n=i.m_bUseQuat,s=i.m_bWriteNormal,r=ko(e.y,e.z,e.x);return(o,a,l)=>{let c=new j().setFromRotationMatrix(t(l)),u,h;if(n){let f=r.clone().multiply(c);u=Ho(f),h=new x(1,0,0).applyQuaternion(f)}else u=th(new x(1,0,0).applyQuaternion(c)).add(e),h=new x(Math.cos(u.x)*Math.cos(u.y),Math.cos(u.x)*Math.sin(u.y),-Math.sin(u.x));for(let f of o)s?f.setV(y.Normal,h):(f.setS(y.Pitch,u.x),f.setS(y.Yaw,u.y),f.setS(y.Roll,u.z))}},C_OP_RemapTransformOrientationToYaw(i){let t=it(i.m_TransformInput,0),e=D(i.m_nFieldOutput,y.Yaw),n=(i.m_flRotOffset??0)*Math.PI/180,s=i.m_flSpinStrength??1;return(r,o,a,l)=>{let c=new x(1,0,0).applyQuaternion(new j().setFromRotationMatrix(t(a))),u=Math.atan2(c.y,c.x)+Math.PI+n;for(let h of r){let f=h.getS(e);h.setS(e,f+(u-f)*l*s)}}},C_OP_EndCapDecay:()=>(i,t,e)=>{if(e.endedAt===void 0)return;let n=e.age-e.endedAt;for(let s of i)(s.life<=0||s.life<=n)&&(s.dead=!0)},C_OP_ColorInterpolateRandom(i){let t=mr(i.m_ColorFadeMin),e=mr(i.m_ColorFadeMax),n=i.m_flFadeStartTime??0,s=i.m_flFadeEndTime??1,r=D(i.m_nFieldOutput,y.Color),o=i.m_bEaseInOut!==!1;return a=>{if(s!==n)for(let l of a){let c=o?new x(P(t.x,e.x,$(l.uid,103)),P(t.y,e.y,$(l.uid,107)),P(t.z,e.z,$(l.uid,109))):t.clone().lerp(e,$(l.uid,103)),u=V(Mt(l.nage,n,s));o&&(u=u*u*(3-2*u)),l.setV(r,l.initV(r).clone().lerp(c,u))}}},C_OP_DistanceToTransform(i){let t=D(i.m_nFieldOutput,y.Radius),e=E(i.m_flInputMin),n=E(i.m_flInputMax,128),s=E(i.m_flOutputMin),r=E(i.m_flOutputMax,1),o=it(i.m_TransformStart,0),a=i.m_nSetMethod,l=i.m_bActiveRange,c=i.m_bAdditive,u=G(i.m_vecComponentScale,[1,1,1]);return(h,f,d,p)=>{let m=Xt(o(d));for(let _=0;_<h.length;_+=4){let v=h.slice(_,_+4),g=[],S=v.map(M=>{let b=e(M,d)**2,T=n(M,d)**2,w=M.pos.clone().sub(m).multiply(u(M,d)).lengthSq(),[A,C]=hn(t,s(M,d),r(M,d));return g.push(!l||w<=T&&b<=w),P(A,C,V((w-b)/(T===b?1:T-b)))});g.some(Boolean)&&v.forEach((M,b)=>{let T=M.getS(t),w=(_t(M,t,S[b],a,f)-T)*(g[b]?p:0);M.setS(t,c?T+(T+w):T+w)})}}},C_OP_RemapScalar(i){let t=D(i.m_nFieldInput,y.Alpha),e=D(i.m_nFieldOutput,y.Radius),n=i.m_flInputMin??0,s=i.m_flInputMax??1,[r,o]=hn(e,i.m_flOutputMin??0,i.m_flOutputMax??1),a=i.m_bOldCode;return(l,c,u,h)=>{let f=Math.min(h,1);for(let d of l){let p=d.getS(t),m=n===s?p>=s?o:r:a?pt(p,n,s,r,o):r+(o-r)*(Math.max(n,Math.min(s,p))-n)/(s-n);d.setS(e,P(d.getS(e),m,f))}}},C_OP_RestartAfterDuration(i){let t=i.m_flDurationMin??0,e=i.m_flDurationMax??1,n=i.m_nCP??-1,s=i.m_nCPField??0,r=i.m_nChildGroupID??0,o=i.m_bOnlyChildren,a=-1,l=0,c=(u,h)=>n<0||s<0?u:u*h.cp(n).pos.getComponent(Math.min(2,s));return(u,h,f)=>{if(f.restartAt===void 0){if(!o){f.restartAt=f.age+c(P(t,e,z()),f);return}if(a<0&&(a=P(t,e,z()),l=f.age),!(f.age<=l+c(a,f))){for(let d of f.sim.children)d.groupId===r&&(d.state.restartAt=d.state.age);l=f.age,a=P(t,e,z())}}}},C_OP_LerpEndCapVector(i){let t=D(i.m_nFieldOutput,y.Position),e=U(i.m_vecOutput),n=i.m_flLerpTime??1,s=-1;return(r,o,a,l)=>{if(a.endedAt===void 0)return;if(s<0){s=a.age;for(let u of r)u.initial?.setV(t,u.getV(t))}let c=(a.age-s)/(n+mn);if(!(c>1))for(let u of r)u.setV(t,u.initV(t).clone().lerp(e,c*l))}},C_OP_PlaneCull(i){let t=i.m_nPlaneControlPoint??0,e=G(i.m_vecPlaneDirection,[0,0,1]),n=i.m_flPlaneOffset??0,s=i.m_bLocalSpace;return(r,o,a)=>{let l=e(null,a).clone();if(l.lengthSq()===0)return;s&&l.applyQuaternion(a.cp(t).quat),l.normalize();let c=a.cp(t).pos.clone().addScaledVector(l,-n);for(let u of r)l.dot(u.pos.clone().sub(c))<0&&(u.dead=!0)}},C_OP_RemapParticleCountToScalar(i){let t=E(i.m_nInputMin),e=E(i.m_nInputMax,1),n=E(i.m_flOutputMin),s=E(i.m_flOutputMax,1),r=D(i.m_nFieldOutput,y.Radius),o=i.m_nSetMethod,a=i.m_bActiveRange;return(l,c,u,h)=>{let f=Math.trunc(t(null,u)),d=Math.trunc(e(null,u)),[p,m]=hn(r,n(null,u),s(null,u));for(let _ of l)a&&(_.index<f||_.index>=d)||_.setS(r,P(_.getS(r),_t(_,r,pt(_.index,f,d,p,m),o,c),h))}},C_OP_PercentageBetweenTransforms(i){let t=D(i.m_nFieldOutput,y.Radius),e=i.m_flInputMin??0,n=i.m_flInputMax??1,[s,r]=hn(t,i.m_flOutputMin??0,i.m_flOutputMax??1),o=it(i.m_TransformStart,0),a=it(i.m_TransformEnd,0),l=i.m_nSetMethod,c=i.m_bActiveRange,u=i.m_bRadialCheck!==!1;return(h,f,d)=>{let p=Xt(o(d)),m=Xt(a(d));for(let _ of h){let v=Do(_.pos,p,m,u);c&&!(e<=v&&v<=n)||_.setS(t,_t(_,t,P(s,r,V((v-e)/(n===e?1:n-e))),l,f))}}},C_OP_PercentageBetweenTransformsVector(i){let t=D(i.m_nFieldOutput,y.Color),e=i.m_flInputMin??0,n=i.m_flInputMax??1,s=U(i.m_vecOutputMin),r=U(i.m_vecOutputMax,[1,1,1]),o=it(i.m_TransformStart,0),a=it(i.m_TransformEnd,0),l=i.m_nSetMethod,c=i.m_bActiveRange,u=i.m_bRadialCheck!==!1;return(h,f,d)=>{let p=Xt(o(d)),m=Xt(a(d));for(let _ of h){let v=Do(_.pos,p,m,u);c&&!(e<=v&&v<=n)||_.setV(t,_n(_,t,s.clone().lerp(r,V((v-e)/(n===e?1:n-e))),l,f))}}},C_OP_SetAttributeToScalarExpression(i){let t=E(i.m_flInput1,1),e=E(i.m_flInput2,0),n=D(i.m_nOutputField,y.Radius),s=i.m_nSetMethod,r=String(i.m_nExpression??"SCALAR_EXPRESSION_ADD").replace("SCALAR_EXPRESSION_",""),o={ADD:(l,c)=>l+c,SUBTRACT:(l,c)=>l-c,MUL:(l,c)=>l*c,DIVIDE:(l,c)=>c===0?0:l/c,INPUT_1:l=>l,MIN:Math.min,MAX:Math.max,MOD:(l,c)=>l%c,EQUAL:(l,c)=>l===c?1:0,GT:(l,c)=>l>c?1:0,LT:(l,c)=>l<c?1:0}[r]||(()=>0),a=["EQUAL","GT","LT"].includes(r);return(l,c,u,h)=>{for(let f of l){let d=o(t(f,u),e(f,u));f.setS(n,_t(f,n,a?d:d*h,s,c))}}},C_OP_DistanceBetweenTransforms(i){let t=D(i.m_nFieldOutput,y.Radius),e=E(i.m_flInputMin),n=E(i.m_flInputMax,128),s=E(i.m_flOutputMin),r=E(i.m_flOutputMax,1),o=it(i.m_TransformStart,0),a=it(i.m_TransformEnd,0),l=i.m_nSetMethod;return(c,u,h,f)=>{let d=Xt(o(h)).distanceTo(Xt(a(h)));for(let p of c){let m=e(p,h),_=n(p,h),v=P(s(p,h),r(p,h),V((d-m)/(_===m?1:_-m)));p.setS(t,P(p.getS(t),_t(p,t,v,l,u),f))}}},C_OP_DistanceBetweenCPs(i){return ct.C_OP_DistanceBetweenTransforms({...i,m_TransformStart:{m_nControlPoint:i.m_nStartCP??0},m_TransformEnd:{m_nControlPoint:i.m_nEndCP??1}})},C_OP_LerpToOtherAttribute(i){let t=D(i.m_nFieldInput,y.Position),e=D(i.m_nFieldOutput,y.Position),n=E(i.m_flInterpolation,1),s=$i.has(t);return s!==$i.has(e)?null:(r,o,a,l)=>{for(let c of r){let u=V(n(c,a)*l);s?c.setV(e,c.getV(e).clone().lerp(c.getV(t),u)):c.setS(e,P(c.getS(e),c.getS(t),u))}}},C_OP_ReinitializeScalarEndCap(i){let t=D(i.m_nFieldOutput,y.Radius),[e,n]=hn(t,i.m_flOutputMin??0,i.m_flOutputMax??1),s=!1;return(r,o,a,l)=>{if(!(s||a.endedAt===void 0)){s=!0;for(let c of r)c.setS(t,P(c.getS(t),P(e,n,z()),l))}}},C_OP_RemapParticleCountOnScalarEndCap(i){let t=D(i.m_nFieldOutput,y.Radius),e=i.m_nInputMin??0,n=i.m_nInputMax??1,[s,r]=hn(t,i.m_flOutputMin??0,i.m_flOutputMax??1),o=i.m_bBackwards,a=i.m_nSetMethod,l=!1;return(c,u,h,f)=>{if(l||h.endedAt===void 0)return;l=!0;let d=c.length,p=Math.min(d,Math.max(0,o?d-n-1:e)),m=Math.min(d,Math.max(0,o?d-e:n));for(let _=p;_<m;_++){let v=c[_];v.setS(t,P(v.getS(t),_t(v,t,pt(_,p,o?m-1:m,o?r:s,o?s:r),a,u),f))}}},C_OP_LerpVector(i){let t=D(i.m_nFieldOutput,y.Position),e=U(i.m_vecOutput),n=i.m_flStartTime??0,s=i.m_flEndTime??1,r=i.m_nSetMethod,o=/INITIAL/.test(r||"");return(a,l,c,u)=>{for(let h of a){let f=_n(h,t,e,r,l);h.setV(t,(o?h.initV(t):h.getV(t)).clone().lerp(f,V(Mt(h.nage,n,s))*u))}}}});var ih={ADD:(i,t)=>i+t,SUBTRACT:(i,t)=>i-t,MUL:(i,t)=>i*t,DIVIDE:(i,t)=>t===0?0:i/t,INPUT_1:i=>i,MIN:Math.min,MAX:Math.max,MOD:(i,t)=>t===0?0:i%t,EQUAL:(i,t)=>i===t?1:0,GT:(i,t)=>i>t?1:0,LT:(i,t)=>i<t?1:0},sh={ADD:(i,t)=>i.add(t),SUBTRACT:(i,t)=>i.sub(t),MUL:(i,t)=>i.multiply(t),DIVIDE:(i,t)=>i.set(t.x?i.x/t.x:0,t.y?i.y/t.y:0,t.z?i.z/t.z:0),INPUT_1:i=>i,MIN:(i,t)=>i.min(t),MAX:(i,t)=>i.max(t),CROSSPRODUCT:(i,t)=>i.cross(t),LERP:(i,t,e)=>i.lerp(t,e)};function Go(i){let t=G(i.m_vInput1),e=G(i.m_vInput2),n=E(i.m_flLerp),s=sh[String(i.m_nExpression??"ADD").replace("VECTOR_EXPRESSION_","")]??(u=>u),r=D(i.m_nOutputField,y.Normal),o=i.m_nSetMethod,a=r===y.Color||r===y.GlowRgb,l=new x,c=new x(1,1,1);return(u,h,f,d,p)=>{let m=_n(u,r,s(t(u,h).clone(),e(u,h),n(u,h)).multiplyScalar(f),o,d,p);a&&m.clamp(l,c),i.m_bNormalizedOutput&&m.normalize(),u.setV(r,m)}}Object.assign(Ve,{C_INIT_SetAttributeToScalarExpression(i){let t=E(i.m_flInput1),e=E(i.m_flInput2),n=D(i.m_nOutputField,y.Radius),s=i.m_nSetMethod,r=ih[String(i.m_nExpression??"ADD").replace("SCALAR_EXPRESSION_","")]??(()=>0);return(o,a)=>{let l=r(t(o,a),e(o,a));o.setS(n,_t(o,n,Yt.has(n)&&!/SCALE/.test(s||"")?l*Math.PI/180:l,s))}},C_INIT_SetVectorAttributeToVectorExpression(i){let t=Go(i);return(e,n)=>t(e,n,1,0,!0)},C_INIT_VelocityFromNormal(i){let t=i.m_fSpeedMin??0,e=i.m_fSpeedMax??0,n=i.m_bIgnoreDt===!0;return(s,r)=>s.vel.addScaledVector(s.normal,P(t,e,z())/(n?r.prevDt||r.sim.dt||r.sim.maxStep:1))},C_INIT_LifespanFromVelocity(i){let t=i.m_flMaxTraceLength??1024;return e=>{let n=e.vel.length();if(n<.001||e.vel.z>=0)return;let s=(e.pos.z-gn)/-e.vel.z;s>0&&s*n<=t&&(e.life=s)}},C_INIT_RemapInitialDirectionToCPToVector(i){return Ve.C_INIT_RemapInitialDirectionToTransformToVector({...i,m_TransformInput:{m_nControlPoint:i.m_nCP??0}})},C_INIT_InitialVelocityFromHitbox(i){let t=i.m_flVelocityMin??0,e=i.m_flVelocityMax??0;return(n,s)=>{let r=n.bone&&s.model?s.model.bonePosition(n.bone):null;if(!r)return;let o=n.pos.clone().sub(r);o.lengthSq()>1e-6&&n.vel.addScaledVector(o.normalize(),P(t,e,z()))}},C_INIT_PositionOffsetToCP(i){let t=i.m_nControlPointNumberStart??0,e=i.m_nControlPointNumberEnd??1;return(n,s)=>{n.pos.add(s.cp(e).pos).sub(s.cp(t).pos)}},C_INIT_CreateOnGrid(i){let t=[E(i.m_nXCount),E(i.m_nYCount),E(i.m_nZCount)],e=[E(i.m_nXSpacing),E(i.m_nYSpacing),E(i.m_nZSpacing)],n=i.m_nControlPointNumber??0,s=i.m_bLocalSpace!==!1,r=i.m_bCenter!==!1;return(o,a)=>{let l=t.map(f=>Math.max(1,Math.floor(f(o,a)))),c=o.uid%(l[0]*l[1]*l[2]),u=[c%l[0],Math.floor(c/l[0])%l[1],Math.floor(c/(l[0]*l[1]))],h=new x(...u.map((f,d)=>(f-(r?(l[d]-1)/2:0))*e[d](o,a)));s&&h.applyQuaternion(a.cp(n).quat),o.pos.copy(a.cp(n).pos).add(h)}},C_INIT_InitialRepulsionVelocity(i){let t=i.m_nControlPointNumber??0,e=U(i.m_vecOutputMin),n=U(i.m_vecOutputMax,[1,1,1]);return(s,r)=>{if(!i.m_bInherit)return;let o=qt(r,t+1).x;s.vel.add(e.clone().lerp(n,o).multiply(qt(r,t)))}},C_INIT_RandomNamedModelMeshGroup:()=>()=>{},C_INIT_SetHitboxToClosest:()=>()=>{},C_INIT_ColorLitPerParticle:()=>()=>{}});var Ue=()=>()=>{};Object.assign(ct,{C_OP_SetVectorAttributeToVectorExpression(i){let t=Go(i);return(e,n,s,r)=>{for(let o of e)t(o,s,r,n,!1)}},C_OP_RemapCPOrientationToYaw(i){return ct.C_OP_RemapTransformOrientationToYaw({...i,m_TransformInput:{m_nControlPoint:i.m_nCP??0}})},C_OP_ColorAdjustHSL(i){let t=E(i.m_flHueAdjust),e=E(i.m_flSaturationAdjust),n=E(i.m_flLightnessAdjust),s=new H,r={};return(o,a,l,c)=>{for(let u of o){let h=u.initV(y.Color);s.setRGB(h.x,h.y,h.z).getHSL(r),s.setHSL(((r.h+t(u,l)/360)%1+1)%1,V(r.s+e(u,l)),V(r.l+n(u,l))),u.color.lerp(new x(s.r,s.g,s.b),Math.min(1,c))}}},C_OP_RampScalarSplineSimple(i){let t=i.m_Rate??0,e=i.m_flStartTime??0,n=i.m_flEndTime??1,s=D(i.m_nField,y.Radius),r=i.m_bEaseOut===!0,o=Yt.has(s)?Math.PI/180:1;return(a,l,c,u)=>{for(let h of a){let f=h.nage;if(h.life<=0||f<e||f>=n)continue;let d=V((f-e)/(n-e||1e-6));r&&(d=Math.min(d,1-d)*2),h.setS(s,h.getS(s)+d*d*(3-2*d)*t*o*l*u)}}},C_OP_VelocityMatchingForce(i){let t=i.m_flDirScale??.25,e=i.m_flSpdScale??.25;return(n,s,r,o)=>{if(n.length<2)return;let a=new x,l=0,c=n.map(u=>u.pos.clone().sub(u.prev));for(let u of c)a.add(u),l+=u.length();l/=n.length,!(a.lengthSq()<1e-12)&&(a.normalize(),n.forEach((u,h)=>{let f=c[h].length();if(f<1e-6)return;let d=c[h].clone().divideScalar(f).lerp(a,V(t*o)).normalize().multiplyScalar(P(f,l,V(e*o)));u.prev.copy(u.pos).sub(d)}))}},C_OP_ParentVortices(i){let t=i.m_flForceScale??0,e=U(i.m_vecTwistAxis,[0,0,1]).normalize();return(n,s,r,o)=>{for(let a of r.parent?.sim.particles??[])for(let l of n){let c=l.pos.clone().sub(a.pos),u=a.radius*a.radius,h=c.lengthSq();h>=u||h<1e-8||l.force.addScaledVector(c.cross(e).normalize(),(1-h/u)*t*a.alpha*o)}}},C_OP_CalculateVectorAttribute(i){let t=U(i.m_vStartValue),e=D(i.m_nFieldInput1,y.Position),n=i.m_flInputScale1??1,s=D(i.m_nFieldInput2,y.Position),r=i.m_flInputScale2??0,o=D(i.m_nFieldOutput,y.Normal),a=U(i.m_vFinalOutputScale,[1,1,1]),l=[[i.m_nControlPointInput1,i.m_flControlPointScale1??-1],[i.m_nControlPointInput2,i.m_flControlPointScale2??0]].map(([c,u])=>[Number(c?.m_controlPointNameString??c?.m_nControlPoint??c)||0,u]);return(c,u,h)=>{let f=t.clone();for(let[d,p]of l)p&&f.addScaledVector(qt(h,d),p);for(let d of c){let p=f.clone().addScaledVector(d.getV(e),n).addScaledVector(d.getV(s),r).multiply(a);o===y.Normal&&p.normalize(),d.setV(o,p)}}},C_OP_RemapVisibilityScalar(i){let t=D(i.m_nFieldOutput,y.Radius),e=pt(1,i.m_flInputMin??0,i.m_flInputMax??1,i.m_flOutputMin??0,i.m_flOutputMax??1);return(n,s,r,o)=>{for(let a of n)a.setS(t,P(a.getS(t),e,Math.min(1,o)))}},C_OP_RemapCPVelocityToVector(i){let t=i.m_nControlPoint??0,e=D(i.m_nFieldOutput,y.Position),n=i.m_flScale??1;return(s,r,o)=>{let a=o.cpStep(t);i.m_bNormalize?a.normalize():a.divideScalar(r),a.multiplyScalar(n);for(let l of s)l.setV(e,a)}},C_OP_SetCPOrientationToDirection(i){let t=i.m_nInputControlPoint??0,e=i.m_nOutputControlPoint??0;return(n,s,r)=>{let o=r.cpStep(t);r.setCPRotation(e,ze(o.lengthSq()<1e-6?o.set(1,0,0):o))}},C_OP_SetCPOrientationToGroundNormal(i){let t=i.m_nOutputCP??0;return(e,n,s)=>s.setCPRotation(t,ze(Mr))},C_OP_SetFloatCollection(i){let t=E(i.m_InputValue),e=D(i.m_nOutputField,y.Radius),n=i.m_nSetMethod,s=E(i.m_Lerp,1);return(r,o,a,l)=>{let c=t(null,a)*l;Yt.has(e)&&!/SCALE/.test(n||"")&&(c*=Math.PI/180);let u=V(s(null,a)*l);for(let h of r)h.setS(e,P(h.getS(e),_t(h,e,c,n,o),u))}},C_OP_LerpToInitialPosition(i){let t=i.m_nControlPointNumber??0,e=E(i.m_flInterpolation,1),n=E(i.m_flScale,1),s=D(i.m_nCacheField,-1);return(r,o,a,l)=>{let c=a.cp(t);for(let u of r){u.home??=(s===y.ScratchVector||s===y.ScratchVector2?u.getV(s):u.initV(y.Position).clone().applyMatrix4(c.matrix().invert())).clone();let h=u.home.clone().multiplyScalar(n(u,a)).applyMatrix4(c.matrix()),f=u.pos.clone();u.pos.lerp(h,V(e(u,a)*l)),u.prev.add(u.pos).sub(f)}}},C_OP_PointVectorAtNextParticle(i){let t=D(i.m_nFieldOutput,y.Normal),e=E(i.m_flInterpolation,1),n=i.m_bPrevious?-1:1;return(s,r,o)=>{if(s.length<2)return;let a=n<0?0:s.length-1;s.forEach((l,c)=>{c!==a&&l.setV(t,l.getV(t).clone().lerp(s[c+n].pos.clone().sub(l.pos).normalize(),e(l,o)))}),s[a].setV(t,s[a-n].getV(t).clone())}},C_OP_RemapCrossProductOfTwoVectorsToVector(i){let t=G(i.m_InputVec1),e=G(i.m_InputVec2),n=D(i.m_nFieldOutput,y.Position);return(s,r,o)=>{for(let a of s){let l=t(a,o).clone().cross(e(a,o));i.m_bNormalize&&l.normalize(),a.setV(n,l)}}},C_OP_PercentageBetweenCPsVector(i){return ct.C_OP_PercentageBetweenTransformsVector({...i,m_TransformStart:{m_nControlPoint:i.m_nStartCP??0},m_TransformEnd:{m_nControlPoint:i.m_nEndCP??1}})},C_OP_SetPerChildControlPointFromAttribute(i){let t=i.m_nChildGroupID??0,e=i.m_nFirstControlPoint??0,n=i.m_nNumControlPoints??1,s=i.m_nParticleIncrement??1,r=i.m_nFirstSourcePoint??0,o=D(i.m_nAttributeToRead,y.NoneDisabled),a=i.m_nCPField??0;return(l,c,u)=>{if(o===y.NoneDisabled)return;let h=r,f=Math.min(i.m_bNumBasedOnParticleCount?l.length:n,l.length-r);for(let d of u.sim.children){if(f<=0||!l[h])return;if(!(t&&d.groupId!==t)){if($i.has(o))d.state.override(e,l[h].getV(o),null);else{let p=qt(d.state,e);p.setComponent(Math.min(2,a),l[h].getS(o)),d.state.override(e,p,null)}f--,h+=s}}}},C_OP_MovementSkinnedPositionFromCPSnapshot(i){let t=i.m_nSnapshotControlPointNumber??1,e=E(i.m_flInterpolation,1),n=E(i.m_nSnapShotStartPoint),s=E(i.m_nSnapShotIncrement,1),r=i.m_nIndexType==="SNAPSHOT_INDEX_DIRECT",o=E(i.m_flReadIndex);return(a,l,c,u)=>{let h=c.snapshot(t);if(!h?.count)return;let f=Math.floor(n(null,c)),d=Math.floor(s(null,c));a.forEach((p,m)=>{let _=r?Math.floor(o(p,c)):f+m*d,v=h.point((_%h.count+h.count)%h.count,c.cp(t).matrix());p.prev.copy(p.pos),p.pos.lerp(v,V(e(p,c)*u))})}},C_OP_MovementMoveAlongSkinnedCPSnapshot(i){let t=i.m_nSnapshotControlPointNumber??1,e=E(i.m_flInterpolation,1),n=E(i.m_flTValue);return(s,r,o,a)=>{let l=o.snapshot(t);if(!l?.count)return;let c=o.cp(t).matrix();for(let u of s){let h=V(n(u,o))*(l.count-1),f=Math.min(l.count-1,Math.floor(h)),d=l.point(f,c).clone().lerp(l.point(Math.min(l.count-1,f+1),c),h-f);u.prev.copy(u.pos),u.pos.lerp(d,V(e(u,o)*a))}}},C_OP_CollideWithSelf(i){let t=E(i.m_flRadiusScale,1);return(e,n,s)=>{let r=!1;for(let o=0;o<e.length;o++)for(let a=o+1;a<e.length;a++){let l=e[o],c=e[a],u=c.pos.clone().sub(l.pos),h=l.radius*t(l,s)+c.radius*t(c,s)-u.length();h<=0||u.lengthSq()<1e-8||(u.normalize().multiplyScalar(h/2),l.pos.sub(u),c.pos.add(u),r=!0)}return r}},C_OP_WorldCollideConstraint:()=>i=>{let t=!1;for(let e of i)e.pos.z<gn&&(e.pos.z=gn,t=!0);return t},C_OP_ControlpointLight:Ue,C_OP_DecayOffscreen:Ue,C_OP_SetControlPointToPlayer:Ue,C_OP_ModelCull:Ue,C_OP_ModelDampenMovement:Ue,C_OP_ExternalGameImpulseForce:Ue,C_OP_SequenceFromModel:Ue});var rh={C_OP_MaintainEmitter(i){let t=E(i.m_nParticlesToMaintain,100),e=E(i.m_flStartTime),n=E(i.m_flEmissionRate,0),s=0;return{reset(){s=0},emit(r,o,a){if(o.age<e(null,o))return;let l=Math.min(Math.floor(t(null,o)),o.max)-o.sim.particles.length;if(l<=0)return;let c=n(null,o);if(c>0){s+=c*r;let u=Math.floor(s);s-=u,l=Math.min(l,u)}for(let u=0;u<l;u++)a(0)}}},C_OP_ContinuousEmitter(i){let t=E(i.m_flEmissionDuration),e=E(i.m_flStartTime),n=E(i.m_flEmitRate,100),s=0,r=0,o=!1;return{reset(){s=0,r=0,o=!1},emit(a,l,c){if(o)return;let u=l.age-l.start,h=e(null,l),f=t(null,l),d=u-a,p=u;if(!(h>p)){if(f&&(d=Math.max(h,d),p=Math.min(h+f,p)),p>d){s+=Math.max(0,n(null,l))*(p-d);let m=Math.floor(s+.001),_=m-r;if(_>0){r=m;let v=(p-d)/_;for(let g=0;g<_;g++)c(u-Math.min(d+(g+1)*v,p))}}f&&u>h+f&&(o=!0)}}}},C_OP_InstantaneousEmitter(i){let t=E(i.m_nParticlesToEmit,100),e=E(i.m_flStartTime),n=i.m_nSnapshotControlPoint??-1,s=!1;return{reset(){s=!1},emit(r,o,a){if(s)return;let l=e(null,o),c=o.age-o.start;if(c<l)return;s=!0;let u=n>=0&&o.snapshot(n)?o.snapshot(n).count:Math.floor(t(null,o));u=Math.min(u,o.max);for(let h=0;h<u;h++)a(c-l)}}},C_OP_NoiseEmitter(i){let t=E(i.m_flEmissionDuration),e=E(i.m_flStartTime),n=E(i.m_flNoiseScale,.1),s=E(i.m_flOutputMin),r=E(i.m_flOutputMax,100),o=i.m_flOffset??0,a=1,l=0,c=!1;return{reset(){a=1,l=0,c=!1},emit(u,h,f){if(c)return;let d=h.age-h.start,p=e(null,h),m=t(null,h),_=d-u,v=d;if(!(p>v)){if(m&&(_=Math.max(p,_),v=Math.min(p+m,v)),v>_){let g=(d+o)*n(null,h),S=ji(g,g,g),M=s(null,h),b=r(null,h),T=Math.max(0,M+.5*(b-M)+.5*(b-M)*S);a+=T*(v-_);let w=Math.floor(a),A=w-l;if(A>0){l=w;let C=(v-_)/A;for(let R=0;R<A;R++)f(d-Math.min(_+(R+1)*C,v))}}m&&d>p+m&&(c=!0)}}}}},dn=class{constructor(){this.pos=new x,this.quat=new j}matrix(){return new Y().compose(this.pos,this.quat,new x(1,1,1))}},_r=class{constructor(t,e){this.sim=t,this.parent=e,this.own=new Map,this.attachmentPoints=new Map,this.age=0,this.start=0,this.prevDt=0,this.seed=Math.floor(z()*1e6)}get max(){return this.sim.maxParticles}get count(){return Math.max(this.sim.particles.length,this.sim.batchEnd||0)}watch(t){this.watched??=new Map;let e=this.watched.get(t);if(!e){let n=this.cp(t).pos.clone();e={from:n,to:n.clone(),changed:this.age},this.watched.set(t,e)}return e}cpStep(t){let e=this.watch(t);return e.to.clone().sub(e.from)}cpChangeAge(t){return this.age-this.watch(t).changed}follow(){if(this.watched)for(let[t,e]of this.watched)e.from.copy(e.to),e.to.copy(this.cp(t).pos),e.from.distanceToSquared(e.to)>1e-8&&(e.changed=this.age)}get model(){return this.sim.root.model}cp(t){return this.own.get(t)||this.attachmentPoints.get(t)||(this.parent?this.parent.cp(t):this.sim.root.cps.get(t)||this.sim.root.cps.get(0)||new dn)}setCP(t,e){let n=this.own.get(t)||new dn;n.pos.copy(e),this.own.set(t,n)}setCPRotation(t,e){let n=this.own.get(t)||Object.assign(new dn,{pos:this.cp(t).pos.clone()});n.quat.copy(e),this.own.set(t,n)}override(t,e,n,s=!1){let r=this.own.get(t)||new dn;r.pos.copy(e),n&&r.quat.copy(n),this.own.set(t,r),s&&n&&(this.parentTurns||=new Set).add(t)}snapshot(t){return this.parent?.snapshotOn(t)||this.snapshotOn(t)||this.sim.snapshot||this.parent?.snapshot(t)||null}snapshotOn(t){return this.parent?.snapshotOn(t)||(this.sim.snapshot&&this.sim.snapshotCP===t?this.sim.snapshot:null)}},gr=class i{constructor(t,e,n=null,s=null){this.def=t,this.lib=e,this.root=n||this,this.children=[],this.particles=[],this.emitted=0,n||(this.cps=new Map,this.model=null),this.state=new _r(this,s),this.maxParticles=Math.min(Number.isFinite(t.m_nMaxParticles)&&t.m_nMaxParticles>0?t.m_nMaxParticles:1e3,2e3);let r=t.m_ConstantColor||[255,255,255,255];this.constants={color:new x(r[0]/255,r[1]/255,r[2]/255),alpha:(r[3]??255)/255,radius:t.m_flConstantRadius??5,life:t.m_flConstantLifespan??1,roll:(t.m_flConstantRotation??0)*Math.PI/180,rollSpeed:(t.m_flConstantRotationSpeed??0)*Math.PI/180,seq:t.m_nConstantSequenceNumber??0},this.maxStep=t.m_flMaximumTimeStep??.1,this.preSim=t.m_flPreSimulationTime??0,this.groupId=t.m_nGroupID??0;let o=(a,l)=>(a||[]).filter(c=>!c.m_bDisableOperator).map(c=>{let u=l[c._class];if(!u)return e.unsupported.add(c._class),null;let h=u(c);return h?{fn:h,strength:Ji(c),endcap:$u(c)}:null}).filter(Boolean);this.pre=o(t.m_PreEmissionOperators,ct),this.emitters=o(t.m_Emitters,rh),this.version=t.m_nBehaviorVersion??0,this.firstMultiple=t.m_nFirstMultipleOverride_BackwardCompat??-1,this.inits=(t.m_Initializers||[]).map((a,l)=>{if(a.m_bDisableOperator||Ku(a))return null;let c=Ve[a._class];if(!c)return e.unsupported.add(a._class),null;let u=c(a);return u?{fn:u,index:l,fields:Qu(a),strength:a.m_flOpStrength!==void 0?Ji(a):null}:null}).filter(Boolean),this.forces=o(t.m_ForceGenerators,ct),this.ops=o(t.m_Operators,ct),this.constraints=o(t.m_Constraints,ct),this.passes=this.constraints.length?Math.max(1,...(t.m_Operators||[]).filter(a=>a._class==="C_OP_BasicMovement"&&!a.m_bDisableOperator).map(a=>a.m_nMaxConstraintPasses??3)):1,this.renderers=(t.m_Renderers||[]).filter(a=>!a.m_bDisableOperator).map(a=>{let l=e.renderer(a,this);return l&&(l.colorScale=xh(a)),l&&a.m_flOpStrength!==void 0&&(l.strength=Ji(a)),l}).filter(Boolean),this.snapshot=t.m_hSnapshot?e.snapshot(t.m_hSnapshot):null,this.snapshot&&(this.snapshot.sim=this),this.snapshotCP=t.m_nSnapshotControlPoint??0;for(let a of t.m_Children||[]){if(a.m_bEndCap||a.m_bDisableChild)continue;let l=e.system(a.m_ChildRef);if(!l)continue;let c=new i(l,e,this.root,this.state);c.delay=a.m_flDelay??0,this.children.push(c)}this.delay=0,this.stopped=!1}stopEmission(){for(let t of this.all())t.stopped||(t.stopped=!0,t.state.endedAt=t.state.age)}get finished(){return this.stopped&&this.count()===0}dispose(){for(let t of this.all())for(let e of t.renderers)e.dispose()}emit(t){if(this.particles.length>=this.maxParticles)return;let e=new pr(this.constants);e.sys=this.state,e.uid=this.emitted++,e.id=e.uid,e.index=this.particles.length,e.pos.copy(this.state.cp(0).pos),e.created=this.state.age-t,e.age=t;let n=new Set([y.CreationTime]);for(let s of this.inits)if(!(this.version<6&&(this.firstMultiple<0||s.index<this.firstMultiple)&&s.fields.length&&s.fields.every(r=>n.has(r)))&&!(s.strength&&s.strength(this.state)<=0)){if(s.fn(e,this.state),e.dead)return;for(let r of s.fields)n.add(r)}e.prev.copy(e.pos).addScaledVector(e.vel,-(this.state.prevDt||this.dt||this.maxStep)),e.initial=e.snapshot(),this.particles.push(e)}update(t,e=!0){let n=this.studioColorTarget;if(n||this.studioColorMix){let r=1-Math.exp(-t*20);this.studioColorMix=Wn.lerp(this.studioColorMix??0,n?1:0,r),n&&(this.studioColor??=new x(...n)).lerp(qo.fromArray(n),r),!n&&this.studioColorMix<.001&&(this.studioColorMix=0,this.studioColor=null)}if(this.delay>0&&(this.delay-=t,this.delay>0))return;if(e&&this.preSim>0&&!this.preSimDone){this.preSimDone=!0;for(let r=0;r<this.preSim;r+=this.maxStep)this.step(this.maxStep)}let s=Math.min(t,this.maxStep*10);for(;s>1e-6;){let r=Math.min(s,this.maxStep);s-=r,this.step(r)}for(let r of this.children)r.update(t,e)}step(t){let e=this.state;this.dt=t,e.age+=t,e.follow();for(let n of this.particles)n.age=e.age-n.created;for(let n of this.pre){if(!this.runs(n))continue;let s=n.strength(e);s>0&&n.fn(this.particles,t,e,s)}if(!this.stopped){for(let n of this.emitters)if(this.runs(n)){let s=[];n.fn.emit(t,e,r=>s.push(r)),this.batchEnd=Math.min(this.maxParticles,this.particles.length+s.length);for(let r of s)this.emit(r);this.batchEnd=0}}for(let n of this.ops){if(!this.runs(n))continue;let s=n.strength(e);s>0&&n.fn(this.particles,t,e,s)}this.constrain(t),this.particles.some(n=>n.dead)&&(this.particles=this.particles.filter(n=>!n.dead)),this.particles.forEach((n,s)=>{n.index=s}),e.prevDt=t,e.restartAt!==void 0&&e.age>e.restartAt&&this.restart()}runs(t){return t.endcap===null||t.endcap===this.stopped}constrain(t){let e=this.constraints.length,n=new Array(e).fill(!1);for(let s=0;s<this.passes;s++){let r=!1;for(let o=0;o<e;o++){if(n[o])continue;n[o]=!0;let a=this.constraints[o];!this.runs(a)||a.strength(this.state)<=0||a.fn(this.particles,t,this.state)&&(r=!0,n.fill(!1),n[o]=!0)}if(!r)break}}restart(){let t=this.state;if(t.restartAt=void 0,!this.stopped){t.start=t.age;for(let e of this.emitters)e.fn.reset();for(let e of this.children)e.restart()}}render(t,e){this.root===this&&(this.eye=new x().setFromMatrixPosition(t.matrixWorld).applyMatrix4(e));for(let n of this.renderers){let s=n.batch?.mesh.material.uniforms.studioGemMix;s&&(s.value=this.studioColorMix??0),n.update(n.strength&&n.strength(this.state)<=0?[]:this.particles,this.state,t,e)}for(let n of this.children)n.render(t,e)}*all(){yield this;for(let t of this.children)yield*t.all()}count(){let t=this.particles.length;for(let e of this.children)t+=e.count();return t}},oh=`
attribute vec4 color; attribute vec4 uvA; attribute vec4 uvB; attribute float blend; attribute vec4 layer;
varying vec4 vColor; varying vec2 vUvA; varying vec2 vUvB; varying float vBlend; varying vec2 vCard; varying vec2 vLayer;
void main() { vCard = uv; vColor = color; vUvA = mix(uvA.xy, uvA.zw, uv); vUvB = mix(uvB.xy, uvB.zw, uv); vBlend = blend; vLayer = uv * layer.zw + layer.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,ah=`
uniform sampler2D map; uniform sampler2D alphaMask; uniform bool useAlphaMask; uniform bool studioRefract; uniform float refractShade; uniform bool alphaFromLuma; uniform bool alphaChannelFromLuma; uniform bool studioSoftDisc; uniform float overbright; uniform float addSelf; uniform bool studioRecolor; uniform float studioGemMix; uniform bool saturateColor; uniform int mode; uniform bool blendFrames; uniform int channels;
uniform sampler2D tSceneDepth; uniform vec2 uSceneSize; uniform float uNear, uFar, uFeather; uniform bool uSoft;
uniform bool useGradient; uniform sampler2D gradientMap; uniform int gradientTurns; uniform vec2 gradientOffset; uniform vec3 globalTint;
uniform bool useLayer; uniform bool layerLuma; uniform sampler2D layerMap; uniform float layerBlend;
varying vec4 vColor; varying vec2 vUvA; varying vec2 vUvB; varying float vBlend; varying vec2 vCard; varying vec2 vLayer;
// m_nTextureChannels: which of the texture's channels give the alpha (the game's spritecard; as
// ValveResourceFormat masks a first layer). A glow on black with a solid alpha, read as RGBA_RGBALPHA,
// has its alpha in its brightness: read as RGBA, it drew a square (Primeval Abomination's dark halo,
// a black card behind Primal Beast). Mixes that take no alpha of their own (RGB, the masks, one
// colour channel) keep the texture's: an alpha of 1 there drew the noise trail on the same tail's
// ball as a solid grey strip.
vec4 channelMix(vec4 t) {
  float l = dot(t.rgb, vec3(0.299, 0.587, 0.114));
  if (channels == 2) return vec4(vec3(1.0), alphaChannelFromLuma ? l : t.a);
  if (channels == 6) return vec4(t.rgb, l);
  if (channels == 7 || channels == 8) return vec4(vec3(1.0), l);
  if (channels == 9) return vec4(t.rrr, t.a);
  if (channels == 10) return vec4(t.ggg, t.a);
  if (channels == 11) return vec4(t.bbb, t.a);
  if (channels == 12) return t.rrrr;
  if (channels == 13) return t.gggg;
  if (channels == 14) return t.bbbb;
  return t;
}
float viewDepth(float d) { float z = d * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
void main() {
  // A refracting card (a puddle, rain on the river) bends what lies behind it by its normal map. Without
  // the scene behind as a texture it is shaded instead, through mod2x: lit on one side of each ripple,
  // dark on the other, a little darker overall where it is wet; flat, it changes nothing.
  if (studioRefract) {
    vec4 nt = texture2D(map, vUvA); vec2 n = nt.rg * 2.0 - 1.0; float ra = nt.a * vColor.a;
    float shade = clamp(0.5 + (n.x + n.y) * refractShade, 0.0, 1.0) - 0.04;
    gl_FragColor = vec4(vec3(mix(0.5, shade, ra)), ra); return;
  }
  vec4 t = texture2D(map, vUvA); if (blendFrames) t = mix(t, texture2D(map, vUvB), vBlend); if (studioRecolor) t.rgb = vec3(max(t.r, max(t.g, t.b))); t = channelMix(t);
  t.rgb = mix(t.rgb, vec3(max(t.r, max(t.g, t.b))), studioGemMix);
  vec3 c = vColor.rgb * t.rgb * globalTint; float a = t.a * vColor.a;
  // A gradient layer (sprite-textures.js gradientLayer): the card times the gradient at its UV turned
  // and moved as the layer says. A card blended by its alpha loses its alpha where the gradient is dark.
  if (useGradient) {
    vec2 q = gradientTurns == 1 ? vec2(1.0 - vCard.y, vCard.x) : gradientTurns == 2 ? 1.0 - vCard : gradientTurns == 3 ? vec2(vCard.y, 1.0 - vCard.x) : vCard;
    vec4 g = texture2D(gradientMap, vec2(clamp(q.x + gradientOffset.x, 0.0, 1.0), 0.5));
    c *= g.rgb; if (mode == 0) a *= max(g.r, max(g.g, g.b));
  }
  // A layer multiplied in part way (sprite-textures.js multiplyLayer), colour and alpha alike.
  if (useLayer) { vec4 l = texture2D(layerMap, vLayer); if (layerLuma) l.a = max(l.r, max(l.g, l.b)); c *= mix(vec3(1.0), l.rgb, layerBlend); a *= mix(1.0, l.a, layerBlend); }
  // The alpha-cloud resources use grayscale coverage even with opaque PNG alpha.
  // Explicit mask layers must be combined with the colour layer, not displayed
  // as their own opaque sprite quads.
  if (alphaFromLuma) a = min(a, dot(t.rgb, vec3(0.299, 0.587, 0.114)) * vColor.a);
  if (useAlphaMask) {
    vec4 maskSample = texture2D(alphaMask, vUvA);
    a *= min(maskSample.a, dot(maskSample.rgb, vec3(0.299, 0.587, 0.114)));
  }
  // Cosmic weapon: the native sprite uses caustic UV zoom / distortion for its
  // falloff. Without that stage the texture is a flat bright disk; approximate
  // the missing coverage in the preview only (other sprites unaffected).
  if (studioSoftDisc) a *= 1.0 - smoothstep(0.20, 0.50, length(vUvA - vec2(0.5)));
  // Depth feathering: the card fades where it meets what lies behind it (a glow on an item lights its
  // outline and leaves the item seen through it, as in the game).
  if (uSoft && uFeather > 0.0) a *= clamp((viewDepth(texture2D(tSceneDepth, gl_FragCoord.xy / uSceneSize).x) - viewDepth(gl_FragCoord.z)) / uFeather, 0.0, 1.0);
  if (mode == 5) { vec3 m = mix(vec3(0.5), mix(vec3(0.5), c, vColor.rgb), vec3(a)); gl_FragColor = vec4(clamp(m, 0.0, 1.0), a); return; }
  c *= overbright; if (saturateColor) c = clamp(c, 0.0, 1.0); c *= addSelf;
  if (mode != 1) a = min(a, 1.0);
  gl_FragColor = vec4(c * a, mode == 1 ? 0.0 : a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,lh={tSceneDepth:{value:null},uSceneSize:{value:new K(1,1)},uNear:{value:.1},uFar:{value:100},uSoft:{value:!1}},ch=6,uh=["RGB","RGBA","A","RGB_A","RGB_ALPHAMASK","RGB_RGBMASK","RGBA_RGBALPHA","A_RGBALPHA","RGB_A_RGBALPHA","R","G","B","RALPHA","GALPHA","BALPHA"].map(i=>`SPRITECARD_TEXTURE_CHANNEL_MIX_${i}`);function hh(i){let t=new Uint8Array(256);for(let n=0;n<64;n++){let s=n/63,r=i.findIndex(c=>c.at>=s),o=r<0?i[i.length-1]:i[Math.max(r-1,0)],a=r<0?o:i[r],l=a.at>o.at?(s-o.at)/(a.at-o.at):0;for(let c=0;c<4;c++)t[n*4+c]=Math.round((o.color[c]??255)*(1-l)+(a.color[c]??255)*l)}let e=new ie(t,64,1,Hn);return e.colorSpace=ht,e.minFilter=e.magFilter=Hi,e.wrapS=e.wrapT=Pe,e.needsUpdate=!0,e}function fh(i,t){let e=i.texture,n=t.m_nOutputBlendMode==="PARTICLE_OUTPUT_BLEND_MODE_ADD"?1:t.m_nOutputBlendMode==="PARTICLE_OUTPUT_BLEND_MODE_MOD2X"?5:0,s=/ON_/.test(t.m_nFeatheringMode||"")?E(t.m_flFeatheringMaxDist,ch)(null,null)*.0254:0,r=new Nn({vertexShader:oh,fragmentShader:ah,transparent:!0,depthWrite:!1,side:Se,uniforms:{studioRefract:{value:t.studioRefract===!0},refractShade:{value:.6*Math.min(1,Math.abs(t.m_flRefractAmount??.1))},studioGemMix:{value:0},studioRecolor:{value:t.m_bStudioRecolor===!0},map:{value:e},alphaMask:{value:i.maskTexture||e},useAlphaMask:{value:!!i.maskTexture},alphaFromLuma:{value:!!i.alphaFromLuma},alphaChannelFromLuma:{value:!!i.alphaChannelFromLuma},studioSoftDisc:{value:t.studioSoftDisc===!0||!!i.tiled},overbright:{value:E(t.m_flOverbrightFactor,1)(null,null)},addSelf:{value:1+E(t.m_flAddSelfAmount,0)(null,null)},saturateColor:{value:t.m_bSaturateColorPreAlphaBlend!==!1},mode:{value:n},blendFrames:{value:t.m_bBlendFramesSeq0!==!1},...lh,uFeather:{value:s},channels:{value:uh.indexOf(i.channel??"SPRITECARD_TEXTURE_CHANNEL_MIX_RGBA")},useGradient:{value:!!i.gradient},gradientMap:{value:i.gradient?hh(i.gradient.stops):null},gradientTurns:{value:i.gradient?.turns??0},gradientOffset:{value:new K(...i.gradient?.offset??[0,0])},globalTint:{value:new x(1,1,1)},useLayer:{value:!!i.multiply},layerLuma:{value:!!i.multiply?.luma},layerMap:{value:i.multiply?.texture??null},layerBlend:{value:i.multiply?.blend??0}}});return n===5?Object.assign(r,{blending:un,blendSrc:ks,blendDst:Vs,blendEquation:Me,blendSrcAlpha:kn,blendDstAlpha:Oe,blendEquationAlpha:Me}):Object.assign(r,{blending:un,blendSrc:Oe,blendDst:Vi,blendEquation:Me,premultipliedAlpha:!0}),r}var dr=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4),Wo=[0,0,1,1];function dh(i,t,e){if(!i)return Wo;let n=i.field===null?1:t.getS(i.field)||1,s=t.uid+t.sys.seed,r=e?.age??0;return[i.offset[0]+i.rate[0]*r+(i.random?$(s,91):0),i.offset[1]+i.rate[1]*r+(i.random?$(s,92):0),1/((i.scale[0]||1)*n),1/((i.scale[1]||1)*n)]}var Jn=class{constructor(t,e,n,s){this.linear=n.m_bGammaCorrectVertexColors!==!1&&n.m_nOutputBlendMode!=="PARTICLE_OUTPUT_BLEND_MODE_MOD2X",this.capacity=s;let r=new Ot;this.pos=new Float32Array(s*12),this.uv=new Float32Array(s*8),this.col=new Float32Array(s*16),this.ua=new Float32Array(s*16),this.ub=new Float32Array(s*16),this.bl=new Float32Array(s*4),this.ly=new Float32Array(s*16);let o=new Uint32Array(s*6);for(let a=0;a<s;a++)o.set([a*4,a*4+1,a*4+2,a*4,a*4+2,a*4+3],a*6);r.setIndex(new ft(o,1));for(let[a,l,c]of[["position",this.pos,3],["uv",this.uv,2],["color",this.col,4],["uvA",this.ua,4],["uvB",this.ub,4],["blend",this.bl,1],["layer",this.ly,4]])r.setAttribute(a,new ft(l,c).setUsage(le));for(let a=0;a<s;a++)this.uv.set([0,1,0,0,1,0,1,1],a*8);r.setDrawRange(0,0),this.mesh=new ne(r,fh(e,n)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,t.add(this.mesh),this.n=0,this.maps=[e.texture,e.maskTexture,e.multiply?.texture].filter(a=>a?.isTexture)}begin(){this.n=0}quad(t,e,n,s,r,o=Wo){if(this.n>=this.capacity||!Number.isFinite(r)||!t.every(l=>Number.isFinite(l.x+l.y+l.z))||!(Array.isArray(e[0])?e.flat():e).every(Number.isFinite)||!n.every(Number.isFinite)||!s.every(Number.isFinite))return;let a=this.n++;for(let l=0;l<4;l++){this.pos.set([t[l].x,t[l].y,t[l].z],a*12+l*3);let c=Array.isArray(e[0])?e[l]:e;this.col.set(this.linear?[dr(c[0]),dr(c[1]),dr(c[2]),c[3]]:c,a*16+l*4),this.ua.set(n,a*16+l*4),this.ub.set(s,a*16+l*4),this.bl[a*4+l]=r,this.ly.set(o,a*16+l*4)}}end(){let t=this.mesh.geometry;t.setDrawRange(0,this.maps.every(e=>e.image)?this.n*6:0);for(let e of["position","color","uvA","uvB","blend","layer"])t.attributes[e].needsUpdate=!0}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}};function Xo(i,t,e,n){let s=i?.sequences;if(!s?.length)return null;let r=s[t.seq%s.length];if(!r?.frames.length)return null;if(r.frames.length<2)return{a:r.frames[0].uv,b:r.frames[0].uv,fa:r.frames[0],fb:r.frames[0],t:0};let o=r.frames.reduce((c,u)=>c+u.time,0)||r.frames.length,a=(n==="ANIMATION_TYPE_FIT_LIFETIME"?t.nage:t.age)*e,l=o*(r.clamp?V(a):a-Math.floor(a));Number.isFinite(l)||(l=0);for(let c=0;c<r.frames.length;c++){let u=r.frames[c];if(l<u.time||c===r.frames.length-1){let h=r.clamp?Math.min(c+1,r.frames.length-1):(c+1)%r.frames.length;return{a:u.uv,b:r.frames[h].uv,fa:u,fb:r.frames[h],t:u.time>0?V(l/u.time):0}}l-=u.time}return null}var ph="materials/particle/particle_glow_05.vtex",mh="materials/particle/particle_glow_01.vtex",_h="materials/particle/smoke1/smoke1.vtex",No=i=>/smoke/.test(i)?_h:mh,Qi=[0,0,1,1],gh=new x(0,0,1);function wr(i,t){let e=new k().setFromMatrix4(t.clone().multiply(i.matrixWorld)),n=new x(1,0,0).applyMatrix3(e).normalize(),s=new x(0,1,0).applyMatrix3(e).normalize(),r=new x().setFromMatrixPosition(i.matrixWorld).applyMatrix4(t);return{right:n,up:s,eye:r}}var xh=i=>{if(!i.m_vecColorScale)return null;let t=G(i.m_vecColorScale,[1,1,1]);return(e,n)=>t(e,n)},qo=new x,xn=(i,t,e)=>{let{studioColor:n,studioColorMix:s}=e.sim,r=n?qo.copy(t.color).lerp(n,s):t.color;if(!i)return[r.x,r.y,r.z];let o=i(t,e);return[r.x*o.x,r.y*o.y,r.z*o.z]},xr=class{constructor(t,e,n){this.r=t,this.lib=e;let s=e.materials?.[t.m_hMaterial],r=wo(t.m_hMaterial,s);this.material=new On({color:new H().setRGB(...r.tint.slice(0,3)),vertexColors:!0,roughness:r.roughness,metalness:r.metalness,clearcoat:r.clearcoat,transparent:!0,opacity:r.opacity,side:Se});let o=s?.textures?.g_tNormal;o&&e.textures?.[o]&&(this.material.normalMap=e.texture({m_hTexture:o}).texture),this.surface=new qi(28,this.material,!1,!0,16e3),this.surface.frustumCulled=!1,e.group.add(this.surface),e.unsupported.add("C_OP_RenderBlobs: approximate metaball surface")}update(t,e){this.surface.reset();let n=t.filter(l=>l.alpha>1/255);if(this.surface.visible=!!n.length,!n.length)return;let s=new kt;for(let l of n)s.expandByPoint(l.pos);let r=Math.max(this.r.m_cutoffRadius??13,...n.map(l=>l.radius)),o=s.getCenter(new x),a=Math.max(32,s.getSize(new x).length()+r*4);this.surface.position.copy(o),this.surface.scale.setScalar(a/2);for(let l of n.slice(0,256)){let c=l.pos.clone().sub(o).divideScalar(a).addScalar(.5),u=Math.max(this.r.m_renderRadius??4,l.radius*.5)/a,h=xn(this.colorScale,l,e);this.surface.addBall(c.x,c.y,c.z,u*u*92,12,new H().setRGB(...h))}this.material.opacity=Math.min(1,Math.max(...n.map(l=>l.alpha))),this.surface.update()}dispose(){this.lib.group.remove(this.surface),this.surface.geometry.dispose(),this.material.dispose()}};function Yo(i){let t=i.VisibilityInputs;if(!t||t.m_flDistanceInputMin===void 0&&t.m_flDistanceInputMax===void 0)return null;let e=t.m_flDistanceInputMin??0,n=t.m_flDistanceInputMax??0,s=t.m_flAlphaScaleMin??0,r=t.m_flAlphaScaleMax??1;return n>e?o=>pt(o,e,n,s,r):null}var Zo=(i,t)=>i.m_bTintByGlobalLight&&typeof t.options.globalLight=="function"?t.options.globalLight:null;function Jo(i,t,e,n){if(!i||!e.length)return;let s=n.clone().sub(e[0].pos);s.lengthSq()<1e-8||t.mesh.material.uniforms.globalTint.value.copy(i(s.normalize()))}var Zn=class{dispose(){this.batch.dispose()}constructor(t,e,n){let s=e.texture(t);this.info=s.info,this.batch=new Jn(e.group,s,t,n.maxParticles),this.rate=t.m_flAnimationRate??.1,this.type=t.m_nAnimationType,this.layer=s.multiply??null,this.orient=t.m_nOrientationType,this.radiusScale=E(t.m_flRadiusScale,1),this.alphaScale=E(t.m_flAlphaScale,1),this.minSize=E(t.m_flMinSize,0)(),this.maxSize=E(t.m_flMaxSize,5e3)(),this.fadeStart=E(t.m_flStartFadeSize,1e8)(),this.fadeEnd=E(t.m_flEndFadeSize,2e8)(),this.dotStart=t.m_flStartFadeDot??1,this.dotEnd=t.m_flEndFadeDot??2,this.seen=e.options.distanceFade?Yo(t):null,this.light=Zo(t,e)}update(t,e,n,s){let r=this.batch,{right:o,up:a,eye:l}=wr(n,s);r.begin(),Jo(this.light,r,t,l);for(let c of t){let u=l.distanceTo(c.pos),h=c.radius*this.radiusScale(c,e),f=1;if(h>this.fadeStart*u){if(h>=this.fadeEnd*u)continue;f=1-Mt(h,this.fadeStart*u,this.fadeEnd*u)}this.seen&&(f*=this.seen(u)),h=Math.min(Math.max(h,this.minSize*u),this.maxSize*u);let d=this.orient==="PARTICLE_ORIENTATION_ALIGN_TO_PARTICLE_NORMAL"?c.normal:this.orient==="PARTICLE_ORIENTATION_WORLD_Z_ALIGNED"?gh:null;if(d&&this.dotEnd<this.dotStart){let L=Math.abs(d.clone().normalize().dot(l.clone().sub(c.pos).normalize()));f*=V((L-this.dotEnd)/(this.dotStart-this.dotEnd))}let p=c.alpha*this.alphaScale(c,e)*f;if(h<=0||p<1/255)continue;let m,_;if(this.orient==="PARTICLE_ORIENTATION_ALIGN_TO_PARTICLE_NORMAL"){let L=c.normal.clone().normalize(),I=Math.abs(L.z)>.1?new x(0,-1,0):new x(0,0,1);_=L.clone().cross(I).normalize(),m=_.clone().cross(L)}else this.orient==="PARTICLE_ORIENTATION_WORLD_Z_ALIGNED"?(m=new x(0,-1,0),_=new x(1,0,0)):(m=o.clone(),_=a.clone());let v=Math.cos(c.rot.z),g=Math.sin(c.rot.z),S=m.clone().multiplyScalar(v).addScaledVector(_,g).multiplyScalar(h),M=_.clone().multiplyScalar(v).addScaledVector(m,-g).multiplyScalar(h),b=c.pos.clone(),T=Xo(this.info,c,this.rate,this.type),w=Qi,A=Qi;if(T){let L=J=>{let[X,Q,st,et]=J.uv,[mt,nt,bt,It]=J.crop||J.uv,Tt=st-X||1,Et=et-Q||1;return[(mt-X)/Tt,(nt-Q)/Et,(bt-X)/Tt,(It-Q)/Et]},I=L(T.fa),O=L(T.fb),B=[Math.min(I[0],O[0]),Math.min(I[1],O[1]),Math.max(I[2],O[2]),Math.max(I[3],O[3])],W=J=>{let[X,Q,st,et]=J.uv;return[X+B[0]*(st-X),Q+B[1]*(et-Q),X+B[2]*(st-X),Q+B[3]*(et-Q)]};b.addScaledVector(S,B[2]+B[0]-1).addScaledVector(M,1-B[1]-B[3]),S.multiplyScalar(B[2]-B[0]),M.multiplyScalar(B[3]-B[1]),w=W(T.fa),A=W(T.fb)}let[C,R,N]=xn(this.colorScale,c,e);r.quad([b.clone().sub(S).sub(M),b.clone().sub(S).add(M),b.clone().add(S).add(M),b.clone().add(S).sub(M)],[C*f,R*f,N*f,p],w,A,T?T.t:0,dh(this.layer,c,e))}r.end()}},vr=class{dispose(){this.batch.dispose()}constructor(t,e,n){let s=e.texture(t);this.info=s.info,this.batch=new Jn(e.group,s,t,n.maxParticles),this.min=t.m_flMinLength??0,this.max=t.m_flMaxLength??2e3,this.radiusScale=E(t.m_flRadiusScale,1),this.alphaScale=E(t.m_flAlphaScale,1),this.tail=E(t.m_flTailAlphaScale,1),this.head=E(t.m_flHeadAlphaScale,1),this.ignoreDT=t.m_bIgnoreDT,this.lengthScale=t.m_flLengthScale??1,this.fadeIn=t.m_flLengthFadeInTime??0,this.ratio=t.m_flConstrainRadiusToLengthRatio??1,this.shift=t.m_flForwardShift??0;let r=t.m_vecTexturesInput?.[0]?.m_TextureControls;this.flipV=r&&E(r.m_flFinalTextureScaleV,1)()<0,this.rate=t.m_flAnimationRate??.1,this.type=t.m_nAnimationType,this.seen=e.options.distanceFade?Yo(t):null,this.light=Zo(t,e)}update(t,e,n,s){let r=this.batch,{eye:o}=wr(n,s);r.begin(),Jo(this.light,r,t,o);let a=this.ignoreDT||!e.sim.dt?1:1/e.sim.dt;for(let l of t){let c=l.prev.clone().sub(l.pos),u=c.length();if(u<1e-6)continue;let h=c.divideScalar(u),f=this.lengthScale*l.trail*u*a;if(this.fadeIn>0&&(f*=Math.min(1,l.age/this.fadeIn)),f=Math.min(this.max,Math.max(this.min,f)),f<=0)continue;let d=Math.min(l.radius*this.radiusScale(l,e),this.ratio*f),p=l.alpha*l.alpha2*this.alphaScale(l,e)*(this.seen?this.seen(o.distanceTo(l.pos)):1);if(d<=0||p<1/255)continue;let m=l.pos.clone().addScaledVector(h,f*(.5-this.shift)),_=h.clone().multiplyScalar(f/2),v=h.clone().cross(o.clone().sub(l.pos));v.lengthSq()<1e-8&&(v=h.clone().cross(new x(0,0,1))),v.normalize().multiplyScalar(d);let g=Xo(this.info,l,this.rate,this.type),S=g?g.a:Qi,M=g?g.b:Qi;this.flipV&&(S=[S[0],S[3],S[2],S[1]],M=[M[0],M[3],M[2],M[1]]);let b=xn(this.colorScale,l,e),T=[...b,p*this.head(l,e)],w=[...b,p*this.tail(l,e)];r.quad([m.clone().sub(v).sub(_),m.clone().sub(v).add(_),m.clone().add(v).add(_),m.clone().add(v).sub(_)],[T,w,w,T],S,M,g?g.t:0)}r.end()}},yr=class{dispose(){this.batch.dispose()}constructor(t,e,n){let s=e.texture(t);this.batch=new Jn(e.group,s,t,n.maxParticles),this.radiusScale=E(t.m_flRadiusScale,1),this.alphaScale=E(t.m_flAlphaScale,1),this.vWorld=t.m_flTextureVWorldSize??10,this.vScroll=t.m_flTextureVScrollRate??0,this.info=s.info}update(t,e,n,s){let r=this.batch,{eye:o}=wr(n,s);if(r.begin(),t.length<2)return r.end();let a=[...t].sort((c,u)=>c.uid-u.uid),l=e.age*this.vScroll/this.vWorld;for(let c=0;c<a.length-1;c++){let u=a[c],h=a[c+1],f=h.pos.clone().sub(u.pos),d=f.length();if(d<1e-4)continue;f.divideScalar(d);let p=f.clone().cross(o.clone().sub(u.pos)).normalize().multiplyScalar(u.radius*this.radiusScale(u,e)),m=f.clone().cross(o.clone().sub(h.pos)).normalize().multiplyScalar(h.radius*this.radiusScale(h,e)),_=l+d/this.vWorld;r.quad([u.pos.clone().sub(p),h.pos.clone().sub(m),h.pos.clone().add(m),u.pos.clone().add(p)],[...xn(this.colorScale,u,e),(u.alpha+h.alpha)/2*this.alphaScale(u,e)],[0,_,1,l],[0,_,1,l],0),l=_}r.end()}},fn=8,Sr=class i{static create(t,e,n){let s=String(t.m_hMaterial??"").replace(/_c$/,""),r=e.materials?.[s+"_c"]??e.materials?.[s],o=r?.textures?.g_tColor;if(!o)return null;let a=[o,o+"_c",o.replace(/_c$/,"")].find(c=>e.textures[c]),l=a&&e.texture({m_hTexture:a}).texture;return l?new i(t,e,n,r,l):null}constructor(t,e,n,s,r){this.lib=e,this.overbright=s.floats?.g_flOverbrightFactor;let o=this.overbright!==void 0,a=o||s.floats?.g_flOpacityScale!==void 0;this.tint=U(s.vectors?.g_vColorTint?.slice(0,3),[1,1,1]),this.opacity=s.floats?.g_flOpacityScale??1,this.radiusScale=E(t.m_flRadiusScale,1),this.alphaScale=E(t.m_flAlphaScale,1),this.byPath=t.m_nTextureRepetitionMode==="TEXTURE_REPETITION_PATH",this.caps=t.m_bDrawCableCaps===!0,this.repeats=E(t.m_flTextureRepeatsPerSegment,1),this.around=E(t.m_flTextureRepeatsCircumference,1),this.offU=E(t.m_flColorMapOffsetU,0),this.offV=E(t.m_flColorMapOffsetV,0);let l={map:r.clone(),vertexColors:!0,side:Se,transparent:a,depthWrite:!a};l.map.needsUpdate=!0,l.map.wrapS=l.map.wrapT=xe,this.map=l.map,this.source=r,this.material=o?new ve({...l,blending:zs,side:Ne,toneMapped:!1}):new on({...l,roughness:.35,metalness:0}),this.mesh=new ne(new Ot,this.material),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.visible=!1,e.group.add(this.mesh),this.size=0}dispose(){this.lib.group.remove(this.mesh),this.mesh.geometry.dispose(),this.material.dispose(),this.map.dispose()}room(t){if(t<=this.size)return;this.size=t;let e=fn+1,n=new Ot,s=[];for(let[r,o]of[["position",3],["normal",3],["uv",2],["color",4]])n.setAttribute(r,new ft(new Float32Array(t*e*o),o).setUsage(le));for(let r=0;r<t-1;r++)for(let o=0;o<fn;o++){let a=r*e+o,l=a+e;s.push(a,a+1,l,l,a+1,l+1)}n.setIndex(s),this.mesh.geometry.dispose(),this.mesh.geometry=n}update(t,e){let n=this.radiusScale(null,e),s=t.length;if(this.mesh.visible=s>1&&n!==0,!this.mesh.visible)return;this.source.image&&this.map.image!==this.source.image&&(this.map.image=this.source.image,this.map.needsUpdate=!0);let r=s>40?2:4,o=(s-1)*r+1;this.room(o);let{position:a,normal:l,uv:c,color:u}=this.mesh.geometry.attributes,h=this.repeats(null,e)/(this.byPath?Math.max(1,s-1+(this.caps?2:0)):1),f=this.around(null,e),d=this.offU(null,e),p=this.offV(null,e),m=this.overbright??1,_=t.map(C=>V(C.alpha*this.alphaScale(C,e))*this.opacity),v=t.map(C=>{let R=new H().setRGB(...xn(this.colorScale,C,e),ht);return[R.r*this.tint.x*m,R.g*this.tint.y*m,R.b*this.tint.z*m]}),g=C=>t[Math.min(s-1,Math.max(0,C))].pos,S=(C,R,N,L,I)=>.5*(2*R+(N-C)*I+(2*C-5*R+4*N-L)*I*I+(3*R-C-3*N+L)*I*I*I),M=[];for(let C=0;C<o;C++){let R=Math.min(s-2,Math.floor(C/r)),N=C/r-R,[L,I,O,B]=[g(R-1),g(R),g(R+1),g(R+2)];M.push(new x(S(L.x,I.x,O.x,B.x,N),S(L.y,I.y,O.y,B.y,N),S(L.z,I.z,O.z,B.z,N)))}let b=null,T=new x(1,0,0),w=new x,A=new x;for(let C=0,R=0;C<o;C++){let N=M[Math.min(o-1,C+1)].clone().sub(M[Math.max(0,C-1)]);N.lengthSq()>1e-10&&T.copy(N).normalize(),b||(b=Math.abs(T.z)<.9?new x(0,0,1):new x(1,0,0)),b.addScaledVector(T,-b.dot(T)),b.lengthSq()<1e-8&&b.set(T.y,T.z,T.x).addScaledVector(T,-T.y*T.x-T.z*T.y-T.x*T.z),b.normalize(),w.crossVectors(T,b);let L=Math.min(s-2,Math.floor(C/r)),I=C/r-L,O=P(t[L].radius,t[L+1].radius,I)*n,B=P(_[L],_[L+1],I),W=v[L],J=v[L+1];for(let X=0;X<=fn;X++,R++){let Q=X/fn*2*Math.PI;A.copy(b).multiplyScalar(Math.cos(Q)).addScaledVector(w,Math.sin(Q)),a.setXYZ(R,M[C].x+A.x*O,M[C].y+A.y*O,M[C].z+A.z*O),l.setXYZ(R,A.x,A.y,A.z),c.setXY(R,X/fn*f+d,C/r*h+p),u.setXYZW(R,P(W[0],J[0],I),P(W[1],J[1],I),P(W[2],J[2],I),B)}}for(let C of[a,l,c,u])C.needsUpdate=!0;this.mesh.geometry.setDrawRange(0,(o-1)*fn*6)}},vh=Oo.clone().invert(),Mr=new x(0,0,1),br=class{constructor(t,e,n){this.lib=e,this.list=(t.m_ModelList||[]).map(s=>s.m_model).filter(Boolean),this.activity=t.m_ActivityName||null,this.animated=t.m_bAnimated,this.orientZ=t.m_bOrientZ,this.override=t.m_hOverrideMaterial?t.m_hOverrideMaterial.split("/").pop().replace(/\.vmat$/,""):null,this.rate=(t.m_flAnimationRate??30)/30,this.instances=new Map,this.free=[],this.alphaField=(t.m_MaterialVars||[]).find(s=>s.m_strVariable==="$ALPHA")?.m_nVariableField??y.Alpha}update(t,e){let n=new Set;for(let s of t){let r=this.instances.get(s);if(!r){let h=this.list[s.uid%Math.max(1,this.list.length)],f=this.free.findIndex(d=>d.path===h);f>=0&&(r=this.free.splice(f,1)[0],r.scene.visible=!0,r.mixer?.setTime(0),this.instances.set(s,r))}if(!r){let h=this.list[s.uid%Math.max(1,this.list.length)],f=this.lib.models.get(h,this.activity,e.sim.def._path,this.override);if(!f)continue;let d=this.animated&&f.clip?new Vn(f.scene):null;d&&d.clipAction(f.clip).play(),f.scene.matrixAutoUpdate=!1,this.lib.group.add(f.scene),r={path:h,scene:f.scene,mixer:d,clip:f.clip,clips:f.clips||[],attachments:f.attachments||{},materials:f.materials||[]},this.instances.set(s,r)}if(r.mixer&&s.seqName&&r.seqName!==s.seqName){let h=s.seqName.toLowerCase(),f=r.clips.find(d=>d.name.toLowerCase()===h)||r.clips.find(d=>d.name.toLowerCase().endsWith(h));f&&f!==r.clip&&(r.mixer.stopAllAction(),r.mixer.clipAction(f).play(),r.clip=f),r.seqName=s.seqName}let[o,a,l]=xn(this.colorScale,s,e);for(let h of r.materials){h.userData.studioParticleBaseColor??=h.color.clone(),h.userData.studioParticleBaseOpacity??=h.opacity;let f=h.userData.studioParticleBaseColor;h.color.setRGB(f.r*o,f.g*a,f.b*l),h.transparent&&(h.opacity=h.userData.studioParticleBaseOpacity*V(s.getS(this.alphaField)))}n.add(s);let c=this.orientZ?new j().setFromUnitVectors(Mr,s.normal&&s.normal.lengthSq()>1e-8?s.normal.clone().normalize():Mr):s.orient||ko(s.rot.y,s.rot.x,s.rot.z),u=Math.max(1e-4,s.radius);r.scene.matrix.compose(s.pos,c,new x(u,u,u)).multiply(vh),r.scene.matrixWorldNeedsUpdate=!0,r.scene.visible=s.alpha>.01,r.mixer&&r.mixer.setTime(Math.max(0,s.age-(s.seqName&&s.seqStart||0))*this.rate)}e.sim.modelAttachment=(s,r)=>{let o=this.instances.get(s),a=o?.attachments?.[r];if(!a)return null;let l=null;if(o.scene.updateMatrixWorld(!0),o.scene.traverse(u=>{!l&&u.isBone&&u.name.toLowerCase()===a.bones[0].toLowerCase()&&(l=u)}),!l)return null;let c=new Y().compose(new x(...a.offsets[0]).multiplyScalar(.0254),new j(...a.rotations[0]),new x(1,1,1));return this.lib.group.matrixWorld.clone().invert().multiply(l.matrixWorld).multiply(c)};for(let[s,r]of this.instances)n.has(s)||(this.instances.delete(s),r.scene.visible=!1,this.free.length<256?this.free.push(r):this.drop(r))}drop(t){this.lib.group.remove(t.scene);for(let e of t.materials)e.dispose()}dispose(){for(let t of[...this.instances.values(),...this.free])this.drop(t);this.instances.clear(),this.free=[]}},Tr=class{constructor({systems:t,textures:e,snapshots:n,url:s,models:r=null,options:o={}}){this.models=r,this.options=o,this.systems=t,this.textures=e,this.snapshots=n,this.url=s,this.cache=new Map,this.images=new Map,this.unsupported=new Set,this.aliases=new Map,this.group=new Pn,this.group.matrixAutoUpdate=!1,this.group.matrix.copy(Oo),this.loader=new De;for(let[a,l]of Object.entries(t||{}))l&&!l._path&&Object.defineProperty(l,"_path",{value:a})}system(t){let e=t.replace(/\.vpcf$/,"");return this.systems[e]||null}add({systems:t={},textures:e={},snapshots:n={}}){for(let[s,r]of Object.entries(t))this.systems[s]||(r&&!r._path&&Object.defineProperty(r,"_path",{value:s}),this.systems[s]=r);for(let[s,r]of Object.entries(e))this.textures[s]||=r;for(let[s,r]of Object.entries(n))this.snapshots[s]||=r}texture(t){let e=Ao(t),n=e.path;if(!n&&(!Array.isArray(t.m_vecTexturesInput)||t.m_vecTexturesInput.length===0)&&(n=t.m_hTexture||ph),!n)return{texture:null,info:null};!this.textures[n]&&t.m_nOutputBlendMode!=="PARTICLE_OUTPUT_BLEND_MODE_MOD2X"&&(n=this.textures[No(n)]?No(n):n);let s=t.m_nOutputBlendMode==="PARTICLE_OUTPUT_BLEND_MODE_MOD2X",r=s?`${n}#raw`:n;if(!this.cache.has(r)){let c=this.textures[n],u=c?this.url(c.file):null,h=u&&(s?"raw:":"srgb:")+u,f=h?this.images.get(h):null;h&&!f&&(f=this.loader.load(u,this.options.onTexture),f.colorSpace=s?Gn:ht,f.flipY=!1,f.wrapS=f.wrapT=xe,this.images.set(h,f)),this.cache.set(r,{texture:f,info:c})}let o=this.cache.get(r),a=e.maskPath&&e.maskPath!==n&&this.textures[e.maskPath]?this.texture({m_hTexture:e.maskPath}):null,l=e.multiply&&e.multiply.path!==n&&this.textures[e.multiply.path]?{...e.multiply,texture:this.texture({m_hTexture:e.multiply.path}).texture}:null;return{...o,multiply:l,gradient:e.gradient,channel:e.channel,tiled:e.tiled,alphaFromLuma:e.alphaFromLuma,alphaChannelFromLuma:e.alphaChannelFromLuma,maskTexture:a?.texture||null}}renderer(t,e){let n=Co(t,e?.def?._path);if(n._class==="C_OP_RenderBlobs")return new xr(n,this,e);if(n._class==="C_OP_RenderProjected"){let s=this.materials?.[n.m_hProjectedMaterial],r=s?.textures?.g_tColor;return!r||!this.textures[r]?(this.unsupported.add("C_OP_RenderProjected: material unavailable"),null):(this.unsupported.add("C_OP_RenderProjected: approximate ground projection"),new Zn({...n,m_hTexture:r,m_nOrientationType:"PARTICLE_ORIENTATION_WORLD_Z_ALIGNED",m_nOutputBlendMode:"PARTICLE_OUTPUT_BLEND_MODE_ADD"},this,e))}if(n._class==="C_OP_RenderModels")return this.models?new br(n,this,e):null;if(n._class==="C_OP_RenderCables"){let s=Sr.create(n,this,e);return s||this.unsupported.add("C_OP_RenderCables: material unavailable"),s}if(!this.texture(n).texture)return null;switch(n._class){case"C_OP_RenderSprites":return n.m_bRefract?this.options.refract?new Zn({...n,m_nOutputBlendMode:"PARTICLE_OUTPUT_BLEND_MODE_MOD2X",studioRefract:!0},this,e):null:new Zn(n,this,e);case"C_OP_RenderTrails":return new vr(n,this,e);case"C_OP_RenderRopes":return new yr(n,this,e);case"C_OP_RenderDeferredLight":return null;default:return this.unsupported.add(n._class),null}}snapshot(t){let e=this.snapshots[this.aliases.get(t)??t];return e?.position?.length?new Er(e,null):null}dispose(){this.group.traverse(t=>{t.geometry?.dispose(),t.material?.dispose()});for(let t of this.images.values())t.dispose()}},yh=[[/Right/,"Left"],[/Left/,"Right"],[/right/,"left"],[/left/,"right"],[/_R(?=_|\d|$)/,"_L"],[/_L(?=_|\d|$)/,"_R"],[/_r(?=_|\d|$)/,"_l"],[/_l(?=_|\d|$)/,"_r"]],Sh=i=>{for(let[t,e]of yh)if(t.test(i))return i.replace(t,e);return null},Er=class{constructor(t,e){this.rawData=t,this.sim=e,this.count=t.position?.length||0}get data(){return this.sim?.root.model?.snapshotData?.(this.rawData)||this.rawData}boneName(){if(this.bone!==void 0)return this.bone;let t=this.sim.root.model,e=this.data.bone,n=e&&Sh(e),s=t?.bone(e),r=n&&t?.bone(n);if(!s||!r)return this.bone=e;let o=this.sim.state.cp(0).pos;return this.bone=t.bonePosition(r).distanceTo(o)<t.bonePosition(s).distanceTo(o)?n:e}point(t,e){let n=this.sim.root.model,s=new x(...this.data.position[t]),r=this.data.skinning?.[t];return n&&r?.length?n.skin(s,r):n&&this.data.bone?n.boneLocal(this.boneName(),s):e?s.applyMatrix4(e):s.applyMatrix4(this.sim.state.cp(0).matrix())}};function Mh(i,t,e,n,s,r,o,a){let l=e.filter(p=>p.activity),c=new Set((l[0]?.modifiers??[]).filter(p=>l.every(m=>m.modifiers?.includes(p)))),u=p=>!(p.modifiers??[]).some(m=>!c.has(m)),h=p=>p.modifiers?.length>0&&e.some(m=>m.activity===p.activity&&!u(m)&&m.modifiers.some(_=>p.modifiers.includes(_))),f=(p,m)=>p.tracks.flatMap(_=>{let v=tt.parseTrackName(_.name),g=t.studioTrackNodes?.get(v.nodeName)||t.scene.getObjectByName(v.nodeName)||t.scene.getObjectByProperty("uuid",v.nodeName);if(!g||m&&s.has(r(g)))return[];let S=o(g);if(!S)return[];let M=_.clone();return M.name=S.uuid+_.name.slice(_.name.lastIndexOf(".")),[M]});for(let p of t.animations){let m=e.find(g=>g.name===p.name),_=new Set;if(i.has(p.name)&&_.add(p.name),m?.activity&&u(m))for(let g of n)g.activity===m.activity&&i.has(g.name)&&!h(g)&&_.add(g.name);a&&t.animations.length===1&&!/bind_?pose|^@/i.test(p.name)&&i.has(a)&&_.add(a);let v=g=>f(p,g);for(let g of _){let S=i.get(g),M=new Set(S.tracks.map(b=>b.name));S.tracks.push(...v(!0).filter(b=>!M.has(b.name))),S.resetDuration()}if(!i.has(p.name)){let g=v(!1);g.length&&i.set(p.name,new ae(p.name,p.duration,g))}}let d=t.animations.find(p=>e.some(m=>m.name===p.name&&m.activity==="ACT_DOTA_IDLE"&&u(m)));if(d)for(let p of n){let m=i.get(p.name);if(!m||p.additive||!p.activity||e.some(v=>v.name===p.name||v.activity===p.activity))continue;let _=new Set(m.tracks.map(v=>v.name));m.tracks.push(...f(d,!0).filter(v=>!_.has(v.name)).map(v=>v.trim(0,m.duration)))}}var ue=new ie(new Uint8Array([0,0,0,255]),1,1);ue.needsUpdate=!0;var Ko=new ie(new Uint8Array([128,128,255,255]),1,1);Ko.needsUpdate=!0;var bh=["vec3 heroAlbedo = heroBase;","vec3 heroAlbedo = heroBase + heroDetailColor * heroDetail;","vec3 heroAlbedo = heroBase + heroDetailColor * heroDetail;","vec3 heroAlbedo = heroBase * mix(vec3(1.0), 2.0 * heroDetailColor, clamp(heroDetail, 0.0, 1.0));"],Th=["outgoingLight = mix(heroLit, heroAlbedo, heroMasks.g);","outgoingLight = mix(heroLit, heroAlbedo, heroMasks.g);","outgoingLight = mix(heroLit, heroAlbedo, clamp(heroDetailTex.a * heroDetail + heroMasks.g, 0.0, 1.0));","outgoingLight = mix(heroLit, heroAlbedo, heroMasks.g);"],ke=i=>new H().setRGB(...i,ht),Eh=new k().setFromMatrix4(new Y().makeRotationFromEuler(new lt(-Math.PI/2,0,-Math.PI/2,"YXZ")).invert());function Ah(i,t,e,n,s=null){let r=new Fn({map:i.color?t(i.color,!0):null,normalMap:i.normal?t(i.normal):null,normalScale:new K(1,-1),alphaMap:i.opacity?t(i.opacity):null,alphaTest:i.alphaTest||0,transparent:!!(i.translucent||i.additive||i.opacity&&!i.alphaTest),depthWrite:!(i.translucent||i.additive||i.opacity&&!i.alphaTest),side:i.oneSided?Ne:Se,shadowSide:Se});i.baseColor?.length>=3&&(r.color.setRGB(...i.baseColor.slice(0,3)),r.opacity=i.baseColor[3]??1),i.cloak>=1?r.visible=!1:i.cloak>0&&Object.assign(r,{transparent:!0,opacity:1-i.cloak,depthWrite:!1}),i.additive&&Object.assign(r,{blending:un,blendEquation:Me,blendSrc:zi,blendDst:Oe,blendSrcAlpha:kn,blendDstAlpha:Oe});let o={...n,tExponent:{value:i.exponent?t(i.exponent):ue},tMetal:{value:i.metal&&i.partialMasks?t(i.metal):ue},tMasks:{value:i.masks?t(i.masks):ue},tSpec:{value:i.specular?t(i.specular):ue},tDetail:{value:i.detail?t(i.detail,!0):ue},tFresnel:{value:i.fresnel?t(i.fresnel):Ko},uTime:e,uDetailScale:{value:new K(...i.detailScale?.length===2?i.detailScale:[1,1])},uDetailScroll:{value:new K(...i.detailScroll||[0,0])},uDetailBlend:{value:i.detailMode?i.detailBlend??1:0},uDetailTint:{value:ke(i.detailTint||[1,1,1])},uRimColor:{value:ke(i.rimColor?.length===3?i.rimColor:[1,1,1]).multiplyScalar(i.rimScale??0)},uSpecColor:{value:ke(i.specColor?.length===3?i.specColor:[1,1,1])},uSpecExponent:{value:i.specExponent??16},uSpecScale:{value:i.specScale??1},tDiffuseWarp:{value:i.diffuseWarp?t(i.diffuseWarp):ue},uDiffuseWarp:{value:i.diffuseWarp?1:0},tCube:{value:i.cube&&s?s(i.cube):null},uCubeScale:{value:i.cubeScale??0},uToSource:{value:Eh},tTintMask:{value:i.tintMask?t(i.tintMask):ue},uTint:{value:ke(i.tint?.length===3?i.tint:[1,1,1])},tTintLookup:{value:i.tintLookup?t(i.tintLookup,!0):ue},uTintCycle:{value:new x(...i.tintCycle?.length===3?i.tintCycle:[0,0,0])},uFull1:{value:new dt(...i.blendToFull?.length===8?i.blendToFull.slice(0,4):[0,0,0,0])},uFull2:{value:new dt(...i.blendToFull?.length===8?i.blendToFull.slice(4):[0,0,0,0])}},a=!!i.previewLighting&&!i.detailGem&&!i.specGem&&!!(i.masks||i.additive);o.uGlowTint={value:new H(1,1,1)},o.uGlowMix={value:0};let l=!!(i.cube&&s),c=i.previewLighting&&i.expectsReflectionCube;o.uMetalness={value:l?1:i.metalnessWithoutCube??(c?.45:1)},o.uPreviewLighting={value:i.previewLighting&&(!i.masks||i.partialMasks)?1:0},r.customProgramCacheKey=()=>JSON.stringify([!!i.color,!!i.exponent,!!i.normal,i.detailMode,l,!!i.cubeByMetalness,!!i.warpSelectsRow,!!i.warpBeforeShadow,!!i.unlit,a,!!i.workshopMasks,!!i.partialMasks,!!i.selfIllum,!!i.masks,!!i.specular,!!(i.tint&&i.tintMask),!!(i.tintCycle&&i.tintLookup)]),r.userData.hero=o,(i.detailGem||i.specGem||a)&&(r.userData.gem=(f,d=1)=>{let p=f?new H(f):null;i.detailGem&&o.uDetailTint.value.lerp(p||ke(i.detailTint||[1,1,1]),d),i.specGem&&o.uSpecColor.value.lerp(p||ke(i.specGem),d),a&&(p&&(p.multiplyScalar(1/Math.max(p.r,p.g,p.b,1e-4)),o.uGlowMix.value===0?o.uGlowTint.value.copy(p):o.uGlowTint.value.lerp(p,d)),o.uGlowMix.value=Wn.lerp(o.uGlowMix.value,p?1:0,d),!p&&o.uGlowMix.value<.001&&(o.uGlowMix.value=0))}),i.specGem&&o.uSpecColor.value.copy(ke(i.specGem)),o.uPaintTone={value:Array.from({length:9},()=>new dt(0,0,0,0))},o.uPaintTo={value:Array.from({length:9},()=>new dt(0,0,0,.5))},o.uPaintMat={value:Array.from({length:9},()=>new dt(-1,-1,-1,-1))},o.uPaintDetail={value:Array.from({length:9},()=>-1)},o.uPaintDark={value:Array.from({length:9},()=>new x(0,0,0))},o.tHandPaint={value:null},o.uHandOn={value:0};let u=null,h=f=>{f!==u&&(u=f,f?new De().load(f,d=>{if(f!==u)return d.dispose();o.tHandPaint.value?.dispose(),d.flipY=!1,d.wrapS=d.wrapT=xe,o.tHandPaint.value=d}):(o.tHandPaint.value?.dispose(),o.tHandPaint.value=null)),o.uHandOn.value=o.tHandPaint.value?1:0};return r.userData.paint=f=>{h(f?.art??null);for(let d=0;d<9;d++){let p=f?.tones?.[d],m=f?.mats?.[d];p?o.uPaintTone.value[d].set(p[0],p[1],p[2],p[3]):o.uPaintTone.value[d].set(0,0,0,0),m?o.uPaintMat.value[d].set(m[0],m[1],m[2],m[3]):o.uPaintMat.value[d].set(-1,-1,-1,-1),o.uPaintDetail.value[d]=m?.[4]??-1;let _=f?.tos?.[d];o.uPaintTo.value[d].set(_?.[0]??0,_?.[1]??0,_?.[2]??0,_?.[3]??.5);let v=f?.darks?.[d];o.uPaintDark.value[d].set(v?.[0]??0,v?.[1]??0,v?.[2]??0)}},r.onBeforeCompile=f=>{Object.assign(f.uniforms,o),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
#define USE_PACKED_NORMALMAP
uniform sampler2D tExponent, tMetal, tMasks, tSpec, tDetail, tFresnel, tDiffuseWarp; uniform float uTime, uDetailBlend, uSpecExponent, uSpecScale, uDiffuseWarp, uCubeScale; uniform vec2 uDetailScale, uDetailScroll;
uniform float uMetalness, uPreviewLighting;
uniform mat3 uToSource;${l?`
uniform samplerCube tCube;`:""}
uniform float uGlowMix; uniform vec3 uGlowTint;
uniform sampler2D tHandPaint; uniform float uHandOn;
uniform vec4 uPaintTone[9], uPaintMat[9]; uniform float uPaintDetail[9]; uniform vec4 uPaintTo[9]; uniform vec3 uPaintDark[9];
uniform sampler2D tTintMask, tTintLookup; uniform vec3 uTint, uTintCycle;
vec3 paintHsv(vec3 c) {
  vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
  vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
  vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
  float d = q.x - min(q.w, q.y);
  return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + 1e-10)), d / (q.x + 1e-10), q.x);
}
vec3 paintRgb(vec3 c) {
  vec3 p = abs(fract(c.xxx + vec3(1.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0);
  return c.z * mix(vec3(1.0), clamp(p - 1.0, 0.0, 1.0), c.y);
}
// how much a pixel's own colour is in each zone, softly at the borders (paint_recipe.rs zone_weights)
void paintWeights(vec3 linear, out float w[9]) {
  vec3 hsv = paintHsv(pow(max(linear, vec3(0.0)), vec3(1.0 / 2.2)));
  float dark = 1.0 - smoothstep(0.15, 0.25, hsv.z);
  float grey = (1.0 - dark) * (1.0 - smoothstep(0.12, 0.24, hsv.y));
  float hue = 1.0 - dark - grey, h = hsv.x;
  float a0 = smoothstep(0.017, 0.067, h), a1 = smoothstep(0.085, 0.135, h), a2 = smoothstep(0.165, 0.215, h),
    a3 = smoothstep(0.425, 0.475, h), a4 = smoothstep(0.505, 0.555, h), a5 = smoothstep(0.695, 0.745, h), a6 = smoothstep(0.895, 0.945, h);
  w[0] = dark; w[1] = grey; w[2] = hue * (1.0 - a0 + a6); w[3] = hue * (a0 - a1); w[4] = hue * (a1 - a2);
  w[5] = hue * (a2 - a3); w[6] = hue * (a3 - a4); w[7] = hue * (a4 - a5); w[8] = hue * (a5 - a6);
}
vec3 studioPaint(vec3 linear, vec2 uv, int zone) {
  vec4 tone = uPaintTone[zone];
  if (tone.w < 0.5) return linear;
  bool forced = tone.w > 7.5;
  float mode = forced ? tone.w - 8.0 : tone.w;
  vec3 own = pow(max(linear, vec3(0.0)), vec3(1.0 / 2.2));
  if (mode > 5.5) {
    // a set in three colours (paint_recipe.rs trio_pixel): coloured pixels take the accent at
    // their own brightness, the rest go from the dark colour to the light one
    vec4 light = uPaintTo[zone];
    vec3 was = paintHsv(own);
    float coloured = smoothstep(0.22, 0.48, was.y) * smoothstep(0.04, 0.14, was.z);
    float lum = clamp((dot(own, vec3(0.299, 0.587, 0.114)) - (light.w - 0.35)) / 0.7, 0.0, 1.0);
    vec3 hot = paintRgb(vec3(tone.xy, min(1.0, was.z * tone.z)));
    return pow(mix(mix(uPaintDark[zone], light.rgb, lum), hot, coloured), vec3(2.2));
  }
  if (mode > 4.5) {
    // a gradient map: the pixel's brightness between the zone's colour and its light one
    vec4 light = uPaintTo[zone];
    float lum = smoothstep(light.w - 0.2, light.w + 0.2, dot(own, vec3(0.299, 0.587, 0.114)));
    return pow(mix(paintRgb(tone.xyz), light.rgb, lum), vec3(2.2));
  }
  vec3 hsv = paintHsv(own);
  vec3 t = tone.xyz, next;
  if ((mode > 2.5 && mode < 3.5) || (forced && hsv.y < 0.1)) next = vec3(t.x, t.y, min(1.0, hsv.z * t.z));
  else if (hsv.y < 0.1) return linear;
  else if (mode < 1.5) next = vec3(t.x, min(1.0, hsv.y * t.y), min(1.0, hsv.z * t.z));
  else if (mode < 2.5) next = vec3(t.x, hsv.y, hsv.z);
  else next = vec3(fract(t.x + (fract(uv.x) + fract(uv.y)) * 0.5), max(hsv.y, 0.6), min(1.0, hsv.z * max(t.z, 0.5) * 1.2));
  return pow(paintRgb(next), vec3(2.2));
}
uniform vec4 uFull1, uFull2;
uniform vec3 uRimColor, uSpecColor, uDetailTint, uLightDir, uLightColor, uAmbientDir, uAmbientColor, uAmbientTint, uShadowColor, uUp;`).replace("#include <opaque_fragment>",`${i.color?"":"vec2 vMapUv = vec2(0.0);"}
vec4 heroMasks = texture2D(tMasks, vMapUv), heroSpec = texture2D(tSpec, vMapUv);
${i.partialMasks?`// from the exported model alone: self-illumination, specular and metalness are there, one to a
// picture; the detail is left out, the rim follows the specular, tint and exponent stand at their usual
heroMasks = vec4(0.0, heroMasks.g, heroSpec.r * 0.5, 0.0);
heroSpec = vec4(heroSpec.r, texture2D(tMetal, vMapUv).b, 1.0, 1.0);`:""}
${i.workshopMasks?`// the game's own masks, in the Workshop's layout: masks 1 R detail, G diffuse warp, B metalness,
// A self-illumination; masks 2 R specular, G rim, B tint, A exponent. hero.vfx has no self-illumination
// combo: it always mixes towards the albedo by masks 1 A (Invoker Kid's orbs light their faces that way)
vec4 heroRaw1 = ${i.masks?"heroMasks":"vec4(0.0)"}, heroRaw2 = ${i.specular?"heroSpec":"vec4(0.0)"};
heroMasks = vec4(heroRaw1.r, heroRaw1.a, heroRaw2.g, heroRaw1.g);
heroSpec = vec4(heroRaw2.r, heroRaw1.b, heroRaw2.b, heroRaw2.a);
// each at least its g_fl*BlendToFull, as hero.vfx takes them (Vengeful Spirit's weapon is detailed all over)
heroMasks = max(heroMasks, uFull1); heroSpec = max(heroSpec, uFull2);`:""}
vec4 heroDetailTex = texture2D(tDetail, vMapUv * uDetailScale + fract(uDetailScroll * uTime));
// the recolour: each zone's paint and material by how much of the pixel is in it
// the player's drawing goes into the texture first: the zones, paint and material see it
if (uHandOn > 0.5) {
  vec4 hand = texture2D(tHandPaint, vMapUv);
  diffuseColor.rgb = pow(mix(pow(max(diffuseColor.rgb, vec3(0.0)), vec3(1.0 / 2.2)), hand.rgb, hand.a), vec3(2.2));
}
float heroW[9];
paintWeights(diffuseColor.rgb, heroW);
vec3 heroOwnColor = diffuseColor.rgb, heroPainted = vec3(0.0);
float heroMetal = 0.0, heroShine = 0.0, heroRim = 0.0, heroDetailOwn = 0.0, heroGloss = 0.0, heroGlossSet = 0.0;
for (int z = 0; z < 9; z++) {
  float wz = heroW[z];
  if (wz < 0.001) continue;
  vec4 pm = uPaintMat[z];
  heroPainted += wz * studioPaint(heroOwnColor, vMapUv, z);
  heroMetal += wz * (pm.x >= 0.0 ? pm.x : heroSpec.g);
  heroShine += wz * (pm.z >= 0.0 ? pm.z : heroSpec.r);
  heroRim += wz * (pm.w >= 0.0 ? pm.w : heroMasks.b);
  heroDetailOwn += wz * (uPaintDetail[z] >= 0.0 ? uPaintDetail[z] : heroMasks.r);
  heroGloss += pm.y >= 0.0 ? wz * pm.y : 0.0; heroGlossSet += pm.y >= 0.0 ? wz : 0.0;
}
diffuseColor.rgb = heroPainted;
heroSpec.g = heroMetal; heroSpec.r = heroShine; heroMasks.b = heroRim; heroMasks.r = heroDetailOwn;
${i.tintMask?"vec4 heroTintRaw = texture2D(tTintMask, vMapUv); float heroTintMask = max(heroTintRaw.r, max(heroTintRaw.g, heroTintRaw.b));":"float heroTintMask = 0.0;"}
${i.tint&&i.tintMask?"diffuseColor.rgb *= mix(vec3(1.0), uTint, heroTintMask);":""}
${i.tintCycle&&i.tintLookup?`{
  float heroFacing = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
  float heroCycle = fract(uTime * uTintCycle.x + (vMapUv.x + vMapUv.y) * 0.5 + uTintCycle.y * (1.0 - heroFacing));
  vec3 heroLook = paintHsv(pow(max(texture2D(tTintLookup, vec2(heroCycle, 0.5)).rgb, vec3(0.0)), vec3(1.0 / 2.2)));
  vec3 heroOwn = paintHsv(pow(max(diffuseColor.rgb, vec3(0.0)), vec3(1.0 / 2.2)));
  float heroWeight = smoothstep(0.15, 0.45, heroOwn.y) * mix(1.0, heroTintMask, step(0.5, uTintCycle.z));
  vec3 heroCycled = pow(paintRgb(vec3(heroLook.x, heroOwn.y * clamp(heroLook.y * 1.5, 0.0, 1.0), heroOwn.z)), vec3(2.2));
  diffuseColor.rgb = mix(diffuseColor.rgb, heroCycled, heroWeight);
}`:""}
vec3 heroBase = diffuseColor.rgb, heroV = normalize(vViewPosition), heroR = reflect(-heroV, normal);
vec4 heroWarp = texture2D(tFresnel, vec2(clamp(dot(normal, heroV), 0.0, 1.0), 0.5));
float heroDetail = heroMasks.r * uDetailBlend, heroNL = dot(normal, uLightDir), heroExponent = uSpecExponent * (heroGloss + (1.0 - heroGlossSet) * ${i.exponent?"texture2D(tExponent, vMapUv).r":i.partialMasks?"0.45":i.normal?"texture2D(normalMap, vNormalMapUv).b":"1.0"});
vec3 heroDetailColor = heroDetailTex.rgb * uDetailTint;
${a&&i.detailMode===2?"heroDetailColor = mix(heroDetailColor, max(heroDetailColor.r, max(heroDetailColor.g, heroDetailColor.b)) * uGlowTint, uGlowMix);":""}
${bh[i.detailMode]??"vec3 heroAlbedo = heroBase + heroDetailColor * heroDetail;"}
float heroShadow = 1.0;
#if NUM_DIR_LIGHT_SHADOWS > 0
heroShadow = getShadow(directionalShadowMap[0], directionalLightShadows[0].shadowMapSize, directionalLightShadows[0].shadowIntensity, directionalLightShadows[0].shadowBias, directionalLightShadows[0].shadowRadius, vDirectionalShadowCoord[0]);
#endif
float heroHalf = heroNL * 0.5 + 0.5;
// the warp's row is the warp mask too (hero.vfx samples it at u = lighting, v = masks 1 G)
float heroWarped = uDiffuseWarp${i.warpSelectsRow?"":" * heroMasks.a"};
vec3 heroRamp = mix(vec3(heroHalf), texture2D(tDiffuseWarp, vec2(heroHalf, heroMasks.a)).rgb, heroWarped);
// the game warps the light with its shadow in it. The two ends are its own; a soft edge goes straight
// from one to the other, or the ramp's dark middle draws a line along every shadow
heroRamp = mix(${i.warpBeforeShadow?"vec3(0.0)":"texture2D(tDiffuseWarp, vec2(0.0, heroMasks.a)).rgb * heroWarped"}, heroRamp, heroShadow);
vec3 heroDiffuse = heroRamp * uLightColor + clamp(dot(uAmbientDir, normal), 0.0, 1.0) * uAmbientColor + (1.0 - heroShadow) * uShadowColor;
// Keep the native metal mask. Without the game's lighting stages, dielectric
// highlights need a bounded gain, and near-zero exponents gloss entire limbs.
float dielectricPreview = uPreviewLighting * (1.0 - heroSpec.g);
float previewExponent = mix(heroExponent, max(heroExponent, 5.0), dielectricPreview);
float previewGain = mix(uSpecScale, min(uSpecScale, 0.65), dielectricPreview);
vec3 heroSpecular = clamp(heroNL, 0.0, 1.0) * pow(max(dot(uLightDir, heroR), 0.001), previewExponent) * uLightColor * previewGain * heroSpec.r * mix(heroBase, uSpecColor, heroSpec.b) * max(heroWarp.b, heroSpec.g);
vec3 heroLit = mix(heroAlbedo * heroDiffuse + heroSpecular, heroSpecular, heroSpec.g * uMetalness) + heroMasks.b * uRimColor * uAmbientTint * max(dot(normal, uUp), 0.0) * heroWarp.r;
${l?`heroLit += textureCube(tCube, uToSource * inverseTransformDirection(heroR, viewMatrix)).rgb * uCubeScale * ${i.cubeByMetalness?"heroSpec.g":"heroSpec.r * max(heroWarp.b, heroSpec.g) * mix(heroBase, uSpecColor, heroSpec.b)"};`:""}
${i.unlit?"outgoingLight = heroBase + heroDetailColor * heroDetail;":Th[i.detailMode]??"outgoingLight = mix(heroLit, heroAlbedo, clamp(heroDetailTex.a * heroDetail + heroMasks.g, 0.0, 1.0));"}
${a?`vec3 paintedGlow = ${i.additive?"outgoingLight":"heroAlbedo"};
outgoingLight += (max(paintedGlow.r, max(paintedGlow.g, paintedGlow.b)) * uGlowTint - paintedGlow) * uGlowMix * ${i.additive?"1.0":"heroMasks.g"};`:""}
#include <opaque_fragment>`)},r}var $o=1,Qo=.5;function wh(i,t){let e=!1;for(let n of i.tracks){if(!(n instanceof oe))continue;let s=tt.parseTrackName(n.name),r=s.propertyName==="position"?t.get(s.nodeName):null;if(!r)continue;let{times:o,values:a}=n,l=1/0,c=-1/0,u=1/0,h=-1/0;for(let p=0;p<a.length;p+=3)l=Math.min(l,a[p]),c=Math.max(c,a[p]),u=Math.min(u,a[p+2]),h=Math.max(h,a[p+2]);let f=o.length,d=new Float32Array(a);if(Math.hypot(c-l,h-u)<$o){let p=(l+c)/2-r.x,m=(u+h)/2-r.z;if(Math.hypot(p,m)<$o)continue;for(let _=0;_<f;_++)d[_*3]-=p,d[_*3+2]-=m;n.values=d,e=!0;continue}for(let p=0,m=0,_=0,v=0,g=0;g<f;g++){for(;m<f&&o[m]<=o[g]+Qo;)_+=a[m*3],v+=a[m*3+2],m++;for(;o[p]<o[g]-Qo;)_-=a[p*3],v-=a[p*3+2],p++;let S=m-p;d[g*3]=a[g*3]-_/S+r.x,d[g*3+2]=a[g*3+2]-v/S+r.z}n.values=d,e=!0}return e}function Ch(i){let t=new Map,e=s=>s.children.reduce((r,o)=>r+e(o),s.isBone?1:0),n=s=>{let r={x:s.position.x,z:s.position.z};t.set(s.uuid,r),t.set(s.name,r)};return i.traverse(s=>{if(!s.isBone||s.parent?.isBone)return;n(s);let r=e(s);for(let o of s.children)o.isBone&&e(o)>r/2&&n(o)}),t}var U_={Scene:Rn,Bone:rn,BufferGeometry:Ot,Float32BufferAttribute:sn,SkinnedMesh:Ln,MeshBasicMaterial:ve,Skeleton:Dn,Matrix4:Y,Vector3:x,PerspectiveCamera:zn,Texture:Wt,AnimationClip:ae,VectorKeyframeTrack:oe};export{Tr as Library,gr as Simulation,Wi as SnapshotFitter,U_ as THREE,Ah as heroMaterial,wh as holdRootMotion,Mh as mergeWearableClips,To as normalizeSnapshot,Ch as rootBones,Fu as snapshotBinding};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
