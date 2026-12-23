var Kr=1;var $r=3,Ns=0,Qr=1,tn=2;var jr=1;var en=5;var de=100;var Pn=200,Ce=201,Os=202;var Di=204,Ni=205;var Fs=208;var xs=0,vs=1,ys=2,di=3,Ss=4,Ms=5,bs=6,Ts=7,Oi=0,ta=1,ea=2;var Us=1,Bs=2,zs=3,Vs=4,ks=5,Hs=6,Gs=7,Es="attached",na="detached",Ws=300,ia=301,Xs=302;var sa=306,Te=1e3,Se=1001,As=1002,ws=1003;var Fi=1006;var ra=1008;var aa=1009;var qs=1015;var In=1023;var oa=2200,la=2201,ca=2202,mn=2300,pi=2301,li=2302,Cs=2303,Me=2400,be=2401,_n=2402,Ui=2500,ua=2501;var Ys=0;var Ln="",ft="srgb",Rs="srgb-linear",Ps="linear",ci="srgb";var ui=7680;var ha=519;var fa=35044,pe=35048;var Xe=2e3,Is=2001;function Ga(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wa(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function mi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}var br={},_i=null;function da(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function rt(...i){i=da(i);let t="THREE."+i.shift();if(_i)_i("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function at(...i){i=da(i);let t="THREE."+i.shift();if(_i)_i("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function qe(...i){let t=i.join(" ");t in br||(br[t]=!0,rt(...i))}var Xa={[xs]:vs,[ys]:bs,[Ss]:Ts,[di]:Ms,[vs]:xs,[bs]:ys,[Ts]:Ss,[Ms]:di},Qt=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tr=1234567,dn=Math.PI/180,gn=180/Math.PI;function me(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pt[i&255]+pt[i>>8&255]+pt[i>>16&255]+pt[i>>24&255]+"-"+pt[t&255]+pt[t>>8&255]+"-"+pt[t>>16&15|64]+pt[t>>24&255]+"-"+pt[e&63|128]+pt[e>>8&255]+"-"+pt[e>>16&255]+pt[e>>24&255]+pt[n&255]+pt[n>>8&255]+pt[n>>16&255]+pt[n>>24&255]).toLowerCase()}function G(i,t,e){return Math.max(t,Math.min(e,i))}function Zs(i,t){return(i%t+t)%t}function qa(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ya(i,t,e){return i!==t?(e-i)/(t-i):0}function pn(i,t,e){return(1-e)*i+e*t}function Za(i,t,e,n){return pn(i,t,1-Math.exp(-e*n))}function Ja(i,t=1){return t-Math.abs(Zs(i,t*2)-t)}function Ka(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function $a(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Qa(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ja(i,t){return i+Math.random()*(t-i)}function to(i){return i*(.5-Math.random())}function eo(i){i!==void 0&&(Tr=i);let t=Tr+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function no(i){return i*dn}function io(i){return i*gn}function so(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ro(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ao(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function oo(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),u=a((t+n)/2),h=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*u,l*h,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*u,o*c);break;default:rt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function We(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function gt(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Dn={DEG2RAD:dn,RAD2DEG:gn,generateUUID:me,clamp:G,euclideanModulo:Zs,mapLinear:qa,inverseLerp:Ya,lerp:pn,damp:Za,pingpong:Ja,smoothstep:Ka,smootherstep:$a,randInt:Qa,randFloat:ja,randFloatSpread:to,seededRandom:eo,degToRad:no,radToDeg:io,isPowerOfTwo:so,ceilPowerOfTwo:ro,floorPowerOfTwo:ao,setQuaternionFromProperEuler:oo,normalize:gt,denormalize:We},$=class i{static{i.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=G(this.x,t.x,e.x),this.y=G(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=G(this.x,t,e),this.y=G(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(G(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Q=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],m=r[a+3];if(h!==m||l!==f||c!==d||u!==p){let _=l*f+c*d+u*p+h*m;_<0&&(f=-f,d=-d,p=-p,m=-m,_=-_);let v=1-o;if(_<.9995){let x=Math.acos(_),y=Math.sin(x);v=Math.sin(v*x)/y,o=Math.sin(o*x)/y,l=l*v+f*o,c=c*v+d*o,u=u*v+p*o,h=h*v+m*o}else{l=l*v+f*o,c=c*v+d*o,u=u*v+p*o,h=h*v+m*o;let x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+u*h+l*d-c*f,t[e+1]=l*p+u*f+c*h-o*d,t[e+2]=c*p+u*d+o*f-l*h,t[e+3]=u*p-o*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(G(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},g=class i{static{i.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Er.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Er.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=G(this.x,t.x,e.x),this.y=G(this.y,t.y,e.y),this.z=G(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=G(this.x,t,e),this.y=G(this.y,t,e),this.z=G(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $i.copy(this).projectOnVector(t),this.sub($i)}reflect(t){return this.sub($i.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(G(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$i=new g,Er=new Q,V=class i{static{i.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],m=s[0],_=s[3],v=s[6],x=s[1],y=s[4],M=s[7],b=s[2],T=s[5],w=s[8];return r[0]=a*m+o*x+l*b,r[3]=a*_+o*y+l*T,r[6]=a*v+o*M+l*w,r[1]=c*m+u*x+h*b,r[4]=c*_+u*y+h*T,r[7]=c*v+u*M+h*w,r[2]=f*m+d*x+p*b,r[5]=f*_+d*y+p*T,r[8]=f*v+d*M+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,p=e*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=h*m,t[1]=(s*c-u*n)*m,t[2]=(o*n-s*a)*m,t[3]=f*m,t[4]=(u*e-s*l)*m,t[5]=(s*r-o*e)*m,t[6]=d*m,t[7]=(n*l-c*e)*m,t[8]=(a*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return qe("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qi.makeScale(t,e)),this}rotate(t){return qe("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qi.makeRotation(-t)),this}translate(t,e){return qe("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qi.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qi=new V,Ar=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wr=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lo(){let i={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ci&&(s.r=$t(s.r),s.g=$t(s.g),s.b=$t(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ci&&(s.r=Ye(s.r),s.g=Ye(s.g),s.b=Ye(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ln?Ps:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qe("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qe("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Rs]:{primaries:t,whitePoint:n,transfer:Ps,toXYZ:Ar,fromXYZ:wr,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:t,whitePoint:n,transfer:ci,toXYZ:Ar,fromXYZ:wr,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),i}var Dt=lo();function $t(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ye(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var De,gi=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{De===void 0&&(De=mi("canvas")),De.width=t.width,De.height=t.height;let s=De.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=De}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$t(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($t(e[n]/255)*255):e[n]=$t(e[n]);return{data:e,width:t.width,height:t.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},co=0,xi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:co++}),this.uuid=me(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ji(s[a].image)):r.push(ji(s[a]))}else r=ji(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ji(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gi.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var uo=0,ts=new g,Gt=class i extends Qt{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Se,s=Se,r=Fi,a=ra,o=In,l=aa,c=i.DEFAULT_ANISOTROPY,u=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uo++}),this.uuid=me(),this.name="",this.source=new xi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $(0,0),this.repeat=new $(1,1),this.center=new $(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(ts).x}get height(){return this.source.getSize(ts).y}get depth(){return this.source.getSize(ts).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){rt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){rt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ws)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Te:t.x=t.x-Math.floor(t.x);break;case Se:t.x=t.x<0?0:1;break;case As:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Te:t.y=t.y-Math.floor(t.y);break;case Se:t.y=t.y<0?0:1;break;case As:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Ws;Gt.DEFAULT_ANISOTROPY=1;var ut=class i{static{i.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],m=l[2],_=l[6],v=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-m)<.01&&Math.abs(p-_)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+m)<.1&&Math.abs(p+_)<.1&&Math.abs(c+d+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(d+1)/2,b=(v+1)/2,T=(u+f)/4,w=(h+m)/4,E=(p+_)/4;return y>M&&y>b?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=w/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=E/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=w/r,s=E/r),this.set(n,s,r,e),this}let x=Math.sqrt((_-p)*(_-p)+(h-m)*(h-m)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(_-p)/x,this.y=(h-m)/x,this.z=(f-u)/x,this.w=Math.acos((c+d+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=G(this.x,t.x,e.x),this.y=G(this.y,t.y,e.y),this.z=G(this.z,t.z,e.z),this.w=G(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=G(this.x,t,e),this.y=G(this.y,t,e),this.z=G(this.z,t,e),this.w=G(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var X=class i{static{i.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,h,f,d,p,m,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,f,d,p,m,_)}set(t,e,n,s,r,a,o,l,c,u,h,f,d,p,m,_){let v=this.elements;return v[0]=t,v[4]=e,v[8]=n,v[12]=s,v[1]=r,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=u,v[10]=h,v[14]=f,v[3]=d,v[7]=p,v[11]=m,v[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ne.setFromMatrixColumn(t,0).length(),r=1/Ne.setFromMatrixColumn(t,1).length(),a=1/Ne.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=a*u,d=a*h,p=o*u,m=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+p*c,e[5]=f-m*c,e[9]=-o*l,e[2]=m-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,p=c*u,m=c*h;e[0]=f+m*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=d*o-p,e[6]=m+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,p=c*u,m=c*h;e[0]=f-m*o,e[4]=-a*h,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*u,e[9]=m-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,d=a*h,p=o*u,m=o*h;e[0]=l*u,e[4]=p*c-d,e[8]=f*c+m,e[1]=l*h,e[5]=m*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,m=o*c;e[0]=l*u,e[4]=m-f*h,e[8]=p*h+d,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*h+p,e[10]=f-m*h}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,m=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+m,e[5]=a*u,e[9]=d*h-p,e[2]=p*h-d,e[6]=o*u,e[10]=m*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ho,t,fo)}lookAt(t,e,n){let s=this.elements;return Rt.subVectors(t,e),Rt.lengthSq()===0&&(Rt.z=1),Rt.normalize(),se.crossVectors(n,Rt),se.lengthSq()===0&&(Math.abs(n.z)===1?Rt.x+=1e-4:Rt.z+=1e-4,Rt.normalize(),se.crossVectors(n,Rt)),se.normalize(),Gn.crossVectors(Rt,se),s[0]=se.x,s[4]=Gn.x,s[8]=Rt.x,s[1]=se.y,s[5]=Gn.y,s[9]=Rt.y,s[2]=se.z,s[6]=Gn.z,s[10]=Rt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],m=n[6],_=n[10],v=n[14],x=n[3],y=n[7],M=n[11],b=n[15],T=s[0],w=s[4],E=s[8],R=s[12],P=s[1],D=s[5],L=s[9],I=s[13],B=s[2],F=s[6],W=s[10],K=s[14],Z=s[3],j=s[7],st=s[11],et=s[15];return r[0]=a*T+o*P+l*B+c*Z,r[4]=a*w+o*D+l*F+c*j,r[8]=a*E+o*L+l*W+c*st,r[12]=a*R+o*I+l*K+c*et,r[1]=u*T+h*P+f*B+d*Z,r[5]=u*w+h*D+f*F+d*j,r[9]=u*E+h*L+f*W+d*st,r[13]=u*R+h*I+f*K+d*et,r[2]=p*T+m*P+_*B+v*Z,r[6]=p*w+m*D+_*F+v*j,r[10]=p*E+m*L+_*W+v*st,r[14]=p*R+m*I+_*K+v*et,r[3]=x*T+y*P+M*B+b*Z,r[7]=x*w+y*D+M*F+b*j,r[11]=x*E+y*L+M*W+b*st,r[15]=x*R+y*I+M*K+b*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],p=t[3],m=t[7],_=t[11],v=t[15],x=l*d-c*f,y=o*d-c*h,M=o*f-l*h,b=a*d-c*u,T=a*f-l*u,w=a*h-o*u;return e*(m*x-_*y+v*M)-n*(p*x-_*b+v*T)+s*(p*y-m*b+v*w)-r*(p*M-m*T+_*w)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],p=t[12],m=t[13],_=t[14],v=t[15],x=e*o-n*a,y=e*l-s*a,M=e*c-r*a,b=n*l-s*o,T=n*c-r*o,w=s*c-r*l,E=u*m-h*p,R=u*_-f*p,P=u*v-d*p,D=h*_-f*m,L=h*v-d*m,I=f*v-d*_,B=x*I-y*L+M*D+b*P-T*R+w*E;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/B;return t[0]=(o*I-l*L+c*D)*F,t[1]=(s*L-n*I-r*D)*F,t[2]=(m*w-_*T+v*b)*F,t[3]=(f*T-h*w-d*b)*F,t[4]=(l*P-a*I-c*R)*F,t[5]=(e*I-s*P+r*R)*F,t[6]=(_*M-p*w-v*y)*F,t[7]=(u*w-f*M+d*y)*F,t[8]=(a*L-o*P+c*E)*F,t[9]=(n*P-e*L-r*E)*F,t[10]=(p*T-m*M+v*x)*F,t[11]=(h*M-u*T-d*x)*F,t[12]=(o*R-a*D-l*E)*F,t[13]=(e*D-n*R+s*E)*F,t[14]=(m*y-p*b-_*x)*F,t[15]=(u*b-h*y+f*x)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,p=r*h,m=a*u,_=a*h,v=o*h,x=l*c,y=l*u,M=l*h,b=n.x,T=n.y,w=n.z;return s[0]=(1-(m+v))*b,s[1]=(d+M)*b,s[2]=(p-y)*b,s[3]=0,s[4]=(d-M)*T,s[5]=(1-(f+v))*T,s[6]=(_+x)*T,s[7]=0,s[8]=(p+y)*w,s[9]=(_-x)*w,s[10]=(1-(f+m))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ne.set(s[0],s[1],s[2]).length(),o=Ne.set(s[4],s[5],s[6]).length(),l=Ne.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ut.copy(this);let c=1/a,u=1/o,h=1/l;return Ut.elements[0]*=c,Ut.elements[1]*=c,Ut.elements[2]*=c,Ut.elements[4]*=u,Ut.elements[5]*=u,Ut.elements[6]*=u,Ut.elements[8]*=h,Ut.elements[9]*=h,Ut.elements[10]*=h,e.setFromRotationMatrix(Ut),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Xe,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,m;if(l)p=r/(a-r),m=a*r/(a-r);else if(o===Xe)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Is)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Xe,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,m;if(l)p=1/(a-r),m=a/(a-r);else if(o===Xe)p=-2/(a-r),m=-(a+r)/(a-r);else if(o===Is)p=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ne=new g,Ut=new X,ho=new g(0,0,0),fo=new g(1,1,1),se=new g,Gn=new g,Rt=new g,Cr=new X,Rr=new Q,lt=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(G(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-G(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(G(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-G(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(G(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-G(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cr.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cr,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rr.setFromEuler(this),this.setFromQuaternion(Rr,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};lt.DEFAULT_ORDER="XYZ";var vi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},po=0,Pr=new g,Oe=new Q,qt=new X,Wn=new g,ln=new g,mo=new g,_o=new Q,Ir=new g(1,0,0),Lr=new g(0,1,0),Dr=new g(0,0,1),Nr={type:"added"},go={type:"removed"},Fe={type:"childadded",child:null},es={type:"childremoved",child:null},Nt=class i extends Qt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:po++}),this.uuid=me(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new g,e=new lt,n=new Q,s=new g(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new X},normalMatrix:{value:new V}}),this.matrix=new X,this.matrixWorld=new X,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oe.setFromAxisAngle(t,e),this.quaternion.multiply(Oe),this}rotateOnWorldAxis(t,e){return Oe.setFromAxisAngle(t,e),this.quaternion.premultiply(Oe),this}rotateX(t){return this.rotateOnAxis(Ir,t)}rotateY(t){return this.rotateOnAxis(Lr,t)}rotateZ(t){return this.rotateOnAxis(Dr,t)}translateOnAxis(t,e){return Pr.copy(t).applyQuaternion(this.quaternion),this.position.add(Pr.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ir,t)}translateY(t){return this.translateOnAxis(Lr,t)}translateZ(t){return this.translateOnAxis(Dr,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qt.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wn.copy(t):Wn.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ln.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qt.lookAt(ln,Wn,this.up):qt.lookAt(Wn,ln,this.up),this.quaternion.setFromRotationMatrix(qt),s&&(qt.extractRotation(s.matrixWorld),Oe.setFromRotationMatrix(qt),this.quaternion.premultiply(Oe.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(at("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nr),Fe.child=t,this.dispatchEvent(Fe),Fe.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(go),es.child=t,this.dispatchEvent(es),es.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qt.multiply(t.parent.matrixWorld)),t.applyMatrix4(qt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nr),Fe.child=t,this.dispatchEvent(Fe),Fe.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ln,t,mo),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ln,_o,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Nt.DEFAULT_UP=new g(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xn=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var pa={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},re={h:0,s:0,l:0},Xn={h:0,s:0,l:0};function ns(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var k=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ft){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Dt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Dt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Dt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Dt.workingColorSpace){if(t=Zs(t,1),e=G(e,0,1),n=G(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ns(a,r,t+1/3),this.g=ns(a,r,t),this.b=ns(a,r,t-1/3)}return Dt.colorSpaceToWorking(this,s),this}setStyle(t,e=ft){function n(r){r!==void 0&&parseFloat(r)<1&&rt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:rt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);rt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ft){let n=pa[t.toLowerCase()];return n!==void 0?this.setHex(n,e):rt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$t(t.r),this.g=$t(t.g),this.b=$t(t.b),this}copyLinearToSRGB(t){return this.r=Ye(t.r),this.g=Ye(t.g),this.b=Ye(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ft){return Dt.workingToColorSpace(mt.copy(this),t),Math.round(G(mt.r*255,0,255))*65536+Math.round(G(mt.g*255,0,255))*256+Math.round(G(mt.b*255,0,255))}getHexString(t=ft){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Dt.workingColorSpace){Dt.workingToColorSpace(mt.copy(this),e);let n=mt.r,s=mt.g,r=mt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Dt.workingColorSpace){return Dt.workingToColorSpace(mt.copy(this),e),t.r=mt.r,t.g=mt.g,t.b=mt.b,t}getStyle(t=ft){Dt.workingToColorSpace(mt.copy(this),t);let e=mt.r,n=mt.g,s=mt.b;return t!==ft?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(re),this.setHSL(re.h+t,re.s+e,re.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(re),t.getHSL(Xn);let n=pn(re.h,Xn.h,e),s=pn(re.s,Xn.s,e),r=pn(re.l,Xn.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mt=new k;k.NAMES=pa;var vn=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new lt,this.environmentIntensity=1,this.environmentRotation=new lt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bt=new g,Yt=new g,is=new g,Zt=new g,Ue=new g,Be=new g,Or=new g,ss=new g,rs=new g,as=new g,os=new ut,ls=new ut,cs=new ut,ue=class i{constructor(t=new g,e=new g,n=new g){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bt.subVectors(t,e),s.cross(Bt);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bt.subVectors(s,e),Yt.subVectors(n,e),is.subVectors(t,e);let a=Bt.dot(Bt),o=Bt.dot(Yt),l=Bt.dot(is),c=Yt.dot(Yt),u=Yt.dot(is),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,p=(a*u-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zt)===null?!1:Zt.x>=0&&Zt.y>=0&&Zt.x+Zt.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Zt)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zt.x),l.addScaledVector(a,Zt.y),l.addScaledVector(o,Zt.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return os.setScalar(0),ls.setScalar(0),cs.setScalar(0),os.fromBufferAttribute(t,e),ls.fromBufferAttribute(t,n),cs.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(os,r.x),a.addScaledVector(ls,r.y),a.addScaledVector(cs,r.z),a}static isFrontFacing(t,e,n,s){return Bt.subVectors(n,e),Yt.subVectors(t,e),Bt.cross(Yt).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bt.subVectors(this.c,this.b),Yt.subVectors(this.a,this.b),Bt.cross(Yt).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ue.subVectors(s,n),Be.subVectors(r,n),ss.subVectors(t,n);let l=Ue.dot(ss),c=Be.dot(ss);if(l<=0&&c<=0)return e.copy(n);rs.subVectors(t,s);let u=Ue.dot(rs),h=Be.dot(rs);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Ue,a);as.subVectors(t,r);let d=Ue.dot(as),p=Be.dot(as);if(p>=0&&d<=p)return e.copy(r);let m=d*c-l*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Be,o);let _=u*p-d*h;if(_<=0&&h-u>=0&&d-p>=0)return Or.subVectors(r,s),o=(h-u)/(h-u+(d-p)),e.copy(s).addScaledVector(Or,o);let v=1/(_+m+f);return a=m*v,o=f*v,e.copy(n).addScaledVector(Ue,a).addScaledVector(Be,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vt=class{constructor(t=new g(1/0,1/0,1/0),e=new g(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zt.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zt.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zt.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,zt):zt.fromBufferAttribute(r,a),zt.applyMatrix4(t.matrixWorld),this.expandByPoint(zt);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qn.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qn.copy(n.boundingBox)),qn.applyMatrix4(t.matrixWorld),this.union(qn)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zt),zt.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cn),Yn.subVectors(this.max,cn),ze.subVectors(t.a,cn),Ve.subVectors(t.b,cn),ke.subVectors(t.c,cn),ae.subVectors(Ve,ze),oe.subVectors(ke,Ve),xe.subVectors(ze,ke);let e=[0,-ae.z,ae.y,0,-oe.z,oe.y,0,-xe.z,xe.y,ae.z,0,-ae.x,oe.z,0,-oe.x,xe.z,0,-xe.x,-ae.y,ae.x,0,-oe.y,oe.x,0,-xe.y,xe.x,0];return!us(e,ze,Ve,ke,Yn)||(e=[1,0,0,0,1,0,0,0,1],!us(e,ze,Ve,ke,Yn))?!1:(Zn.crossVectors(ae,oe),e=[Zn.x,Zn.y,Zn.z],us(e,ze,Ve,ke,Yn))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zt).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zt).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jt),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Jt=[new g,new g,new g,new g,new g,new g,new g,new g],zt=new g,qn=new Vt,ze=new g,Ve=new g,ke=new g,ae=new g,oe=new g,xe=new g,cn=new g,Yn=new g,Zn=new g,ve=new g;function us(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ve.fromArray(i,r);let o=s.x*Math.abs(ve.x)+s.y*Math.abs(ve.y)+s.z*Math.abs(ve.z),l=t.dot(ve),c=e.dot(ve),u=n.dot(ve);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ot=new g,Jn=new $,xo=0,dt=class extends Qt{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xo++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fa,this.updateRanges=[],this.gpuType=qs,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Jn.fromBufferAttribute(this,e),Jn.applyMatrix3(t),this.setXY(e,Jn.x,Jn.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ot.fromBufferAttribute(this,e),ot.applyMatrix3(t),this.setXYZ(e,ot.x,ot.y,ot.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ot.fromBufferAttribute(this,e),ot.applyMatrix4(t),this.setXYZ(e,ot.x,ot.y,ot.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ot.fromBufferAttribute(this,e),ot.applyNormalMatrix(t),this.setXYZ(e,ot.x,ot.y,ot.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ot.fromBufferAttribute(this,e),ot.transformDirection(t),this.setXYZ(e,ot.x,ot.y,ot.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=We(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=gt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=We(e,this.array)),e}setX(t,e){return this.normalized&&(e=gt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=We(e,this.array)),e}setY(t,e){return this.normalized&&(e=gt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=We(e,this.array)),e}setZ(t,e){return this.normalized&&(e=gt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=We(e,this.array)),e}setW(t,e){return this.normalized&&(e=gt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=gt(e,this.array),n=gt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=gt(e,this.array),n=gt(n,this.array),s=gt(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=gt(e,this.array),n=gt(n,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var yi=class extends dt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Si=class extends dt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ze=class extends dt{constructor(t,e,n){super(new Float32Array(t),e,n)}},vo=new Vt,un=new g,hs=new g,jt=class{constructor(t=new g,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vo.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;un.subVectors(t,this.center);let e=un.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(un,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(un.copy(t.center).add(hs)),this.expandByPoint(un.copy(t.center).sub(hs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},yo=0,Lt=new X,fs=new Nt,He=new g,Pt=new Vt,hn=new Vt,ct=new g,Wt=class i extends Qt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yo++}),this.uuid=me(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ga(t)?Si:yi)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new V().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Lt.makeRotationFromQuaternion(t),this.applyMatrix4(Lt),this}rotateX(t){return Lt.makeRotationX(t),this.applyMatrix4(Lt),this}rotateY(t){return Lt.makeRotationY(t),this.applyMatrix4(Lt),this}rotateZ(t){return Lt.makeRotationZ(t),this.applyMatrix4(Lt),this}translate(t,e,n){return Lt.makeTranslation(t,e,n),this.applyMatrix4(Lt),this}scale(t,e,n){return Lt.makeScale(t,e,n),this.applyMatrix4(Lt),this}lookAt(t){return fs.lookAt(t),fs.updateMatrix(),this.applyMatrix4(fs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(He).negate(),this.translate(He.x,He.y,He.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ze(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vt);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new g(-1/0,-1/0,-1/0),new g(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pt.setFromBufferAttribute(r),this.morphTargetsRelative?(ct.addVectors(this.boundingBox.min,Pt.min),this.boundingBox.expandByPoint(ct),ct.addVectors(this.boundingBox.max,Pt.max),this.boundingBox.expandByPoint(ct)):(this.boundingBox.expandByPoint(Pt.min),this.boundingBox.expandByPoint(Pt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jt);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new g,1/0);return}if(t){let n=this.boundingSphere.center;if(Pt.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];hn.setFromBufferAttribute(o),this.morphTargetsRelative?(ct.addVectors(Pt.min,hn.min),Pt.expandByPoint(ct),ct.addVectors(Pt.max,hn.max),Pt.expandByPoint(ct)):(Pt.expandByPoint(hn.min),Pt.expandByPoint(hn.max))}Pt.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ct.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ct));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ct.fromBufferAttribute(o,c),l&&(He.fromBufferAttribute(t,c),ct.add(He)),s=Math.max(s,n.distanceToSquared(ct))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new dt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let E=0;E<n.count;E++)o[E]=new g,l[E]=new g;let c=new g,u=new g,h=new g,f=new $,d=new $,p=new $,m=new g,_=new g;function v(E,R,P){c.fromBufferAttribute(n,E),u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,P),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,P),u.sub(c),h.sub(c),d.sub(f),p.sub(f);let D=1/(d.x*p.y-p.x*d.y);isFinite(D)&&(m.copy(u).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(D),_.copy(h).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(D),o[E].add(m),o[R].add(m),o[P].add(m),l[E].add(_),l[R].add(_),l[P].add(_))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let E=0,R=x.length;E<R;++E){let P=x[E],D=P.start,L=P.count;for(let I=D,B=D+L;I<B;I+=3)v(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new g,M=new g,b=new g,T=new g;function w(E){b.fromBufferAttribute(s,E),T.copy(b);let R=o[E];y.copy(R),y.sub(b.multiplyScalar(b.dot(R))).normalize(),M.crossVectors(T,R);let D=M.dot(l[E])<0?-1:1;a.setXYZW(E,y.x,y.y,y.z,D)}for(let E=0,R=x.length;E<R;++E){let P=x[E],D=P.start,L=P.count;for(let I=D,B=D+L;I<B;I+=3)w(t.getX(I+0)),w(t.getX(I+1)),w(t.getX(I+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new dt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new g,r=new g,a=new g,o=new g,l=new g,c=new g,u=new g,h=new g;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),m=t.getX(f+1),_=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),a.fromBufferAttribute(e,_),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ct.fromBufferAttribute(t,e),ct.normalize(),t.setXYZ(e,ct.x,ct.y,ct.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let m=0,_=l.length;m<_;m++){o.isInterleavedBufferAttribute?d=l[m]*o.data.stride+o.offset:d=l[m]*u;for(let v=0;v<u;v++)f[p++]=c[d++]}return new dt(f,u,h)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ds=new g,So=new g,Mo=new V,Mi=class{constructor(t=new g(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ds.subVectors(n,e).cross(So.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ds),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mo.getNormalMatrix(t),s=this.coplanarPoint(ds).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},bo=0,Ee=class extends Qt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bo++}),this.uuid=me(),this.name="",this.type="Material",this.blending=jr,this.side=Ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Di,this.blendDst=Ni,this.blendEquation=de,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new k(0,0,0),this.blendAlpha=0,this.depthFunc=di,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ha,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ui,this.stencilZFail=ui,this.stencilZPass=ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){rt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){rt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new k().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Mi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Kt=new g,ps=new g,Kn=new g,$n=new g,yn=class{constructor(t=new g,e=new g(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kt)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Kt.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kt.copy(this.origin).addScaledVector(this.direction,e),Kt.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ps.copy(t).add(e).multiplyScalar(.5),Kn.copy(e).sub(t).normalize(),$n.copy(this.origin).sub(ps);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Kn),o=$n.dot(this.direction),l=-$n.dot(Kn),c=$n.lengthSq(),u=Math.abs(1-a*a),h,f,d,p;if(u>0)if(h=a*l-o,f=a*o-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let m=1/u;h*=m,f*=m,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ps).addScaledVector(Kn,f),d}intersectSphere(t,e){if(t.radius<0)return null;Kt.subVectors(t.center,this.origin);let n=Kt.dot(this.direction),s=Kt.dot(Kt)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Kt)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,m=e.y-a.y,_=e.z-a.z,v=n.x-a.x,x=n.y-a.y,y=n.z-a.z,M=Math.abs(l),b=Math.abs(c),T=Math.abs(u),w,E,R,P,D,L,I,B,F,W,K,Z;if(M>=b&&M>=T?(R=l,L=h,F=p,Z=v,l>=0?(w=c,E=u,P=f,D=d,I=m,B=_,W=x,K=y):(w=u,E=c,P=d,D=f,I=_,B=m,W=y,K=x)):b>=T?(R=c,L=f,F=m,Z=x,c>=0?(w=u,E=l,P=d,D=h,I=_,B=p,W=y,K=v):(w=l,E=u,P=h,D=d,I=p,B=_,W=v,K=y)):(R=u,L=d,F=_,Z=y,u>=0?(w=l,E=c,P=h,D=f,I=p,B=m,W=v,K=x):(w=c,E=l,P=f,D=h,I=m,B=p,W=x,K=v)),R===0)return null;let j=w/R,st=E/R,et=1/R,ht=P-j*L,nt=D-st*L,St=I-j*F,It=B-st*F,Mt=W-j*Z,bt=K-st*Z,Tt=Mt*It-bt*St,Ot=ht*bt-nt*Mt,Ft=St*nt-It*ht;if(s){if(Tt<0||Ot<0||Ft<0)return null}else if((Tt<0||Ot<0||Ft<0)&&(Tt>0||Ot>0||Ft>0))return null;let kt=Tt+Ot+Ft;if(kt===0)return null;let Et=et*(Tt*L+Ot*F+Ft*Z);return(kt>0?Et<0:Et>0)?null:this.at(Et/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class extends Ee{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new k(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lt,this.combine=Oi,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Fr=new X,ye=new yn,Qn=new jt,Ur=new g,jn=new g,ti=new g,ei=new g,ms=new g,ni=new g,Br=new g,ii=new g,he=class extends Nt{constructor(t=new Wt,e=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ni.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(ms.fromBufferAttribute(h,t),a?ni.addScaledVector(ms,u):ni.addScaledVector(ms.sub(e),u))}e.add(ni)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qn.copy(n.boundingSphere),Qn.applyMatrix4(r),ye.copy(t.ray).recast(t.near),!(Qn.containsPoint(ye.origin)===!1&&(ye.intersectSphere(Qn,Ur)===null||ye.origin.distanceToSquared(Ur)>(t.far-t.near)**2))&&(Fr.copy(r).invert(),ye.copy(t.ray).applyMatrix4(Fr),!(n.boundingBox!==null&&ye.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ye)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,m=f.length;p<m;p++){let _=f[p],v=a[_.materialIndex],x=Math.max(_.start,d.start),y=Math.min(o.count,Math.min(_.start+_.count,d.start+d.count));for(let M=x,b=y;M<b;M+=3){let T=o.getX(M),w=o.getX(M+1),E=o.getX(M+2);s=si(this,v,t,n,c,u,h,T,w,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);for(let _=p,v=m;_<v;_+=3){let x=o.getX(_),y=o.getX(_+1),M=o.getX(_+2);s=si(this,a,t,n,c,u,h,x,y,M),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,m=f.length;p<m;p++){let _=f[p],v=a[_.materialIndex],x=Math.max(_.start,d.start),y=Math.min(l.count,Math.min(_.start+_.count,d.start+d.count));for(let M=x,b=y;M<b;M+=3){let T=M,w=M+1,E=M+2;s=si(this,v,t,n,c,u,h,T,w,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let _=p,v=m;_<v;_+=3){let x=_,y=_+1,M=_+2;s=si(this,a,t,n,c,u,h,x,y,M),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function To(i,t,e,n,s,r,a,o){let l;if(t.side===Qr?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ns,o),l===null)return null;ii.copy(o),ii.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ii);return c<e.near||c>e.far?null:{distance:c,point:ii.clone(),object:i}}function si(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,jn),i.getVertexPosition(l,ti),i.getVertexPosition(c,ei);let u=To(i,t,e,n,jn,ti,ei,Br);if(u){let h=new g;ue.getBarycoord(Br,jn,ti,ei,h),s&&(u.uv=ue.getInterpolatedAttribute(s,o,l,c,h,new $)),r&&(u.uv1=ue.getInterpolatedAttribute(r,o,l,c,h,new $)),a&&(u.normal=ue.getInterpolatedAttribute(a,o,l,c,h,new g),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new g,materialIndex:0};ue.getNormal(jn,ti,ei,f.normal),u.face=f,u.barycoord=h}return u}var fn=new ut,zr=new ut,Vr=new ut,Eo=new ut,kr=new X,ri=new g,_s=new jt,Hr=new X,gs=new yn,Sn=class extends he{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Es,this.bindMatrix=new X,this.bindMatrixInverse=new X,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vt),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ri),this.boundingBox.expandByPoint(ri)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jt),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ri),this.boundingSphere.expandByPoint(ri)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_s.copy(this.boundingSphere),_s.applyMatrix4(s),t.ray.intersectsSphere(_s)!==!1&&(Hr.copy(s).invert(),gs.copy(t.ray).applyMatrix4(Hr),!(this.boundingBox!==null&&gs.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ut,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Es?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===na?this.bindMatrixInverse.copy(this.bindMatrix).invert():rt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;zr.fromBufferAttribute(s.attributes.skinIndex,t),Vr.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(fn.copy(e),e.set(0,0,0,0)):(fn.set(...e,1),e.set(0,0,0)),fn.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Vr.getComponent(r);if(a!==0){let o=zr.getComponent(r);kr.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Eo.copy(fn).applyMatrix4(kr),a)}}return e.isVector4&&(e.w=fn.w),e.applyMatrix4(this.bindMatrixInverse)}},Ke=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},te=class extends Gt{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ws,u=ws,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gr=new X,Ao=new X,Mn=class i{constructor(t=[],e=[]){this.uuid=me(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){rt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new X)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new X;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Ao;Gr.multiplyMatrices(o,e[r]),Gr.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new te(e,t,t,In,qs);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(rt("Skeleton: No bone found with UUID:",r),a=new Ke),this.bones.push(a),this.boneInverses.push(new X().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}};function Js(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Wr(s))s.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Wr(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function xt(i){let t={};for(let e=0;e<i.length;e++){let n=Js(i[e]);for(let s in n)t[s]=n[s]}return t}function Wr(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function wo(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}var Co=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ro=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends Ee{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Co,this.fragmentShader=Ro,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=wo(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new k().setHex(s.value);break;case"v2":this.uniforms[n].value=new $().fromArray(s.value);break;case"v3":this.uniforms[n].value=new g().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new V().fromArray(s.value);break;case"m4":this.uniforms[n].value=new X().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}};var bi=class extends Ee{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new k(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new k(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ys,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Tn=class extends bi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return G(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new k(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new k(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new k(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},En=class extends Ee{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new k(16777215),this.specular=new k(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new k(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ys,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lt,this.combine=Oi,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ce(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function hi(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Po(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Xr(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=e[r]*t;for(let l=0;l!==t;++l)s[a++]=i[o+l]}return s}function Io(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=i[s++];while(r!==void 0)}var fe=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ti=class extends fe{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Me,endingEnd:Me}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case be:r=t,o=2*e-n;break;case _n:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case be:a=t,l=2*n-e;break;case _n:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),m=p*p,_=m*p,v=-f*_+2*f*m-f*p,x=(1+f)*_+(-1.5-2*f)*m+(-.5+f)*p+1,y=(-1-d)*_+(1.5+d)*m+.5*p,M=d*_-d*m;for(let b=0;b!==o;++b)r[b]=v*a[u+b]+x*a[c+b]+y*a[l+b]+M*a[h+b];return r}},An=class extends fe{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},Ei=class extends fe{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ai=class extends fe{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-e)/(s-e),m=1-p;for(let _=0;_!==o;++_)r[_]=a[c+_]*m+a[l+_]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let m=a[c+p],_=a[l+p],v=d*f+p*2,x=h[v],y=h[v+1],M=t*f+p*2,b=u[M],T=u[M+1],w=Do(n,e,x,b,s);r[p]=ma(w,m,y,T,_)}return r}};function ma(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Lo(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Do(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=ma(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Lo(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var At=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ce(e,this.TimeBufferType),this.values=ce(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ce(t.times,Array),values:ce(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),hi(t.settings)&&(n.settings={inTangents:ce(t.settings.inTangents,Array),outTangents:ce(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ei(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new An(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ti(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ai(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case mn:e=this.InterpolantFactoryMethodDiscrete;break;case pi:e=this.InterpolantFactoryMethodLinear;break;case li:e=this.InterpolantFactoryMethodSmooth;break;case Cs:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return rt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mn;case this.InterpolantFactoryMethodLinear:return pi;case this.InterpolantFactoryMethodSmooth:return li;case this.InterpolantFactoryMethodBezier:return Cs}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;hi(this.settings)&&(qr(this.settings.inTangents,t),qr(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){at("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){at("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Wa(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){at("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===li,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let m=e[h+p];if(m!==e[f+p]||m!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,hi(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qr(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}At.prototype.ValueTypeName="";At.prototype.TimeBufferType=Float32Array;At.prototype.ValueBufferType=Float32Array;At.prototype.DefaultInterpolation=pi;var ee=class extends At{constructor(t,e,n){super(t,e,n)}};ee.prototype.ValueTypeName="bool";ee.prototype.ValueBufferType=Array;ee.prototype.DefaultInterpolation=mn;ee.prototype.InterpolantFactoryMethodLinear=void 0;ee.prototype.InterpolantFactoryMethodSmooth=void 0;var wn=class extends At{constructor(t,e,n,s){super(t,e,n,s)}};wn.prototype.ValueTypeName="color";var $e=class extends At{constructor(t,e,n,s){super(t,e,n,s)}};$e.prototype.ValueTypeName="number";var wi=class extends fe{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Q.slerpFlat(r,0,a,c-o,a,c,l);return r}},Qe=class extends At{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new wi(this.times,this.values,this.getValueSize(),t)}};Qe.prototype.ValueTypeName="quaternion";Qe.prototype.InterpolantFactoryMethodSmooth=void 0;var ne=class extends At{constructor(t,e,n){super(t,e,n)}};ne.prototype.ValueTypeName="string";ne.prototype.ValueBufferType=Array;ne.prototype.DefaultInterpolation=mn;ne.prototype.InterpolantFactoryMethodLinear=void 0;ne.prototype.InterpolantFactoryMethodSmooth=void 0;var Ae=class extends At{constructor(t,e,n,s){super(t,e,n,s)}};Ae.prototype.ValueTypeName="vector";var ie=class{constructor(t="",e=-1,n=[],s=Ui){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=me(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(Oo(n[a]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(At.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=Po(l);l=Xr(l,1,u),c=Xr(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new $e(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],e,n));return a}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function No(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $e;case"vector":case"vector2":case"vector3":case"vector4":return Ae;case"color":return wn;case"quaternion":return Qe;case"bool":case"boolean":return ee;case"string":return ne}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Oo(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=No(i.type);if(i.times===void 0){let n=[],s=[];Io(i.keys,n,s,"value"),i.times=n,i.values=s}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),hi(i.settings)&&(e.settings={inTangents:ce(i.settings.inTangents,Float32Array),outTangents:ce(i.settings.outTangents,Float32Array)}),e}var fi={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Yr(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Yr(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Yr(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ci=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_a=new Ci,je=class{constructor(t){this.manager=t!==void 0?t:_a,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};je.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ge=new WeakMap,Ri=class extends je{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=fi.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let h=Ge.get(a);h===void 0&&(h=[],Ge.set(a,h)),h.push({onLoad:e,onError:s})}return a}let o=mi("img");function l(){u(),e&&e(this);let h=Ge.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Ge.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),fi.remove(`image:${t}`);let f=Ge.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}Ge.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),fi.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var we=class extends je{constructor(t){super(t)}load(t,e,n,s){let r=new Gt,a=new Ri(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var ai=new g,oi=new Q,Ht=new g,Pi=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new X,this.projectionMatrix=new X,this.projectionMatrixInverse=new X,this.coordinateSystem=Xe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ai,oi,Ht),Ht.x===1&&Ht.y===1&&Ht.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ai,oi,Ht.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ai,oi,Ht),Ht.x===1&&Ht.y===1&&Ht.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ai,oi,Ht.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},le=new g,Zr=new $,Jr=new $,Cn=class extends Pi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gn*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(dn*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gn*2*Math.atan(Math.tan(dn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){le.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(le.x,le.y).multiplyScalar(-t/le.z),le.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(le.x,le.y).multiplyScalar(-t/le.z)}getViewSize(t,e){return this.getViewBounds(t,Zr,Jr),e.subVectors(Jr,Zr)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(dn*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ii=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,r,a;switch(e){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,s=this.valueSize,r=t*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=e}else{a+=e;let o=e/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,s=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,s,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,s);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let r=n,a=s;r!==a;++r)e[r]=e[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,s){Q.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,r){let a=this._workIndex*r;Q.multiplyQuaternionsFlat(t,a,t,e,t,n),Q.slerpFlat(t,e,t,e,t,a,s)}_lerp(t,e,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=e+o;t[l]=t[l]*a+t[n+o]*s}}_lerpAdditive(t,e,n,s,r){for(let a=0;a!==r;++a){let o=e+a;t[o]=t[o]+t[n+a]*s}}},Ks="\\[\\]\\.:\\/",Fo=new RegExp("["+Ks+"]","g"),$s="[^"+Ks+"]",Uo="[^"+Ks.replace("\\.","")+"]",Bo=/((?:WC+[\/:])*)/.source.replace("WC",$s),zo=/(WCOD+)?/.source.replace("WCOD",Uo),Vo=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$s),ko=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$s),Ho=new RegExp("^"+Bo+zo+Vo+ko+"$"),Go=["material","materials","bones","map"],Ls=class{constructor(t,e,n){let s=n||tt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},tt=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fo,"")}static parseTrackName(t){let e=Ho.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Go.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;at("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tt.Composite=Ls;tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tt.prototype.GetterByBindingType=[tt.prototype._getValue_direct,tt.prototype._getValue_array,tt.prototype._getValue_arrayElement,tt.prototype._getValue_toArray];tt.prototype.SetterByBindingTypeAndVersioning=[[tt.prototype._setValue_direct,tt.prototype._setValue_direct_setNeedsUpdate,tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_array,tt.prototype._setValue_array_setNeedsUpdate,tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_arrayElement,tt.prototype._setValue_arrayElement_setNeedsUpdate,tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_fromArray,tt.prototype._setValue_fromArray_setNeedsUpdate,tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Li=class{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;let r=e.tracks,a=r.length,o=new Array(a),l={endingStart:Me,endingEnd:Me};for(let c=0;c!==a;++c){let u=r[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=la,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let s=this._clip.duration,r=t._clip.duration,a=r/s,o=s/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let a=this._updateTime(e),o=this._updateWeight(t);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case ua:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case Ui:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulate(s,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,s=this.time+t,r=this._loopCount,a=n===ca;if(t===0)return r===-1?s:a&&(r&1)===1?e-s:s;if(n===oa){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=e||s<0){let o=Math.floor(s/e);s-=e*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return e-s}return s}_setEndings(t,e,n){let s=this._interpolantSettings;n?(s.endingStart=be,s.endingEnd=be):(t?s.endingStart=this.zeroSlopeAtStart?be:Me:s.endingStart=_n,e?s.endingEnd=this.zeroSlopeAtEnd?be:Me:s.endingEnd=_n)}_scheduleFading(t,e,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=n,this}},Wo=new Float32Array(1),Rn=class extends Qt{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,s=t._clip.tracks,r=s.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let f=s[h],d=f.name,p=u[d];if(p!==void 0)++p.referenceCount,a[h]=p;else{if(p=a[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let m=e&&e._propertyBindings[h].binding.parsedPath;p=new Ii(tt.create(n,d,m),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[h]=p}o[h].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,s=t._clip.uuid,r=this._actionsByClip[s];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,s,n)}let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let s=this._actions,r=this._actionsByClip,a=r[e];if(a===void 0)a={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=a;else{let o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=s.length,s.push(t),a.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],u=t._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),t._byClipCacheIndex=null;let h=o.actionByRoot,f=(t._localRoot||this._root).uuid;delete h[f],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[e];a===void 0&&(a={},s[e]=a),a[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new An(new Float32Array(2),new Float32Array(2),1,Wo),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,r=e[s];t.__cacheIndex=s,e[s]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let s=e||this._root,r=s.uuid,a=typeof t=="string"?ie.findByName(s,t):t,o=a!==null?a.uuid:t,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Ui),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let u=new Li(this,a,e,n);return this._bindAction(u,c),this._addInactiveAction(u,o,r),u}existingAction(t,e){let n=e||this._root,s=n.uuid,r=typeof t=="string"?ie.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,s=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(s,t,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let u=c._cacheIndex,h=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,e[u]=h,e.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[e];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Ds=class i{static{i.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");var Xo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qo=`#ifdef USE_ALPHAHASH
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
#endif`,Yo=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zo=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jo=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ko=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$o=`#ifdef USE_AOMAP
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
#endif`,Qo=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jo=`#ifdef USE_BATCHING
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
#endif`,tl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,el=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,il=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sl=`#ifdef USE_IRIDESCENCE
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
#endif`,rl=`#ifdef USE_BUMPMAP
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
#endif`,al=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ol=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ll=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ul=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pl=`#define PI 3.141592653589793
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
} // validated`,ml=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_l=`vec3 transformedNormal = objectNormal;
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
#endif`,gl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sl="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ml=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bl=`#ifdef USE_ENVMAP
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
#endif`,Tl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,El=`#ifdef USE_ENVMAP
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
#endif`,Al=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wl=`#ifdef USE_ENVMAP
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
#endif`,Cl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Il=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ll=`#ifdef USE_GRADIENTMAP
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
}`,Dl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ol=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fl=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ul=`#ifdef USE_ENVMAP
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
#endif`,Bl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hl=`PhysicalMaterial material;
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
#endif`,Gl=`uniform sampler2D dfgLUT;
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
}`,Wl=`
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
#endif`,Xl=`#if defined( RE_IndirectDiffuse )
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
#endif`,ql=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yl=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Zl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$l=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ql=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ec=`#if defined( USE_POINTS_UV )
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
#endif`,nc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ic=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ac=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oc=`#ifdef USE_MORPHTARGETS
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
#endif`,lc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pc=`#ifdef USE_NORMALMAP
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
#endif`,mc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_c=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ec=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ac=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pc=`float getShadowMask() {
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
}`,Ic=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lc=`#ifdef USE_SKINNING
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
#endif`,Dc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nc=`#ifdef USE_SKINNING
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
#endif`,Oc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Uc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zc=`#ifdef USE_TRANSMISSION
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
#endif`,Vc=`#ifdef USE_TRANSMISSION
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
#endif`,kc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qc=`uniform sampler2D t2D;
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
}`,Yc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zc=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$c=`#include <common>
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
}`,Qc=`#if DEPTH_PACKING == 3200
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
}`,jc=`#define DISTANCE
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
}`,tu=`#define DISTANCE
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
}`,eu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iu=`uniform float scale;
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
}`,su=`uniform vec3 diffuse;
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
}`,ru=`#include <common>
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
}`,au=`uniform vec3 diffuse;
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
}`,ou=`#define LAMBERT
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
}`,lu=`#define LAMBERT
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
}`,cu=`#define MATCAP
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
}`,uu=`#define MATCAP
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
}`,hu=`#define NORMAL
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
}`,fu=`#define NORMAL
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
}`,du=`#define PHONG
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
}`,pu=`#define PHONG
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
}`,mu=`#define STANDARD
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
}`,_u=`#define STANDARD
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
}`,gu=`#define TOON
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
}`,xu=`#define TOON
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
}`,vu=`uniform float size;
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
}`,yu=`uniform vec3 diffuse;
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
}`,Su=`#include <common>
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
}`,Mu=`uniform vec3 color;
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
}`,bu=`uniform float rotation;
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
}`,Tu=`uniform vec3 diffuse;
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
}`,q={alphahash_fragment:Xo,alphahash_pars_fragment:qo,alphamap_fragment:Yo,alphamap_pars_fragment:Zo,alphatest_fragment:Jo,alphatest_pars_fragment:Ko,aomap_fragment:$o,aomap_pars_fragment:Qo,batching_pars_vertex:jo,batching_vertex:tl,begin_vertex:el,beginnormal_vertex:nl,bsdfs:il,iridescence_fragment:sl,bumpmap_pars_fragment:rl,clipping_planes_fragment:al,clipping_planes_pars_fragment:ol,clipping_planes_pars_vertex:ll,clipping_planes_vertex:cl,color_fragment:ul,color_pars_fragment:hl,color_pars_vertex:fl,color_vertex:dl,common:pl,cube_uv_reflection_fragment:ml,defaultnormal_vertex:_l,displacementmap_pars_vertex:gl,displacementmap_vertex:xl,emissivemap_fragment:vl,emissivemap_pars_fragment:yl,colorspace_fragment:Sl,colorspace_pars_fragment:Ml,envmap_fragment:bl,envmap_common_pars_fragment:Tl,envmap_pars_fragment:El,envmap_pars_vertex:Al,envmap_physical_pars_fragment:Ul,envmap_vertex:wl,fog_vertex:Cl,fog_pars_vertex:Rl,fog_fragment:Pl,fog_pars_fragment:Il,gradientmap_pars_fragment:Ll,lightmap_pars_fragment:Dl,lights_lambert_fragment:Nl,lights_lambert_pars_fragment:Ol,lights_pars_begin:Fl,lights_toon_fragment:Bl,lights_toon_pars_fragment:zl,lights_phong_fragment:Vl,lights_phong_pars_fragment:kl,lights_physical_fragment:Hl,lights_physical_pars_fragment:Gl,lights_fragment_begin:Wl,lights_fragment_maps:Xl,lights_fragment_end:ql,lightprobes_pars_fragment:Yl,logdepthbuf_fragment:Zl,logdepthbuf_pars_fragment:Jl,logdepthbuf_pars_vertex:Kl,logdepthbuf_vertex:$l,map_fragment:Ql,map_pars_fragment:jl,map_particle_fragment:tc,map_particle_pars_fragment:ec,metalnessmap_fragment:nc,metalnessmap_pars_fragment:ic,morphinstance_vertex:sc,morphcolor_vertex:rc,morphnormal_vertex:ac,morphtarget_pars_vertex:oc,morphtarget_vertex:lc,normal_fragment_begin:cc,normal_fragment_maps:uc,normal_pars_fragment:hc,normal_pars_vertex:fc,normal_vertex:dc,normalmap_pars_fragment:pc,clearcoat_normal_fragment_begin:mc,clearcoat_normal_fragment_maps:_c,clearcoat_pars_fragment:gc,iridescence_pars_fragment:xc,opaque_fragment:vc,packing:yc,premultiplied_alpha_fragment:Sc,project_vertex:Mc,dithering_fragment:bc,dithering_pars_fragment:Tc,roughnessmap_fragment:Ec,roughnessmap_pars_fragment:Ac,shadowmap_pars_fragment:wc,shadowmap_pars_vertex:Cc,shadowmap_vertex:Rc,shadowmask_pars_fragment:Pc,skinbase_vertex:Ic,skinning_pars_vertex:Lc,skinning_vertex:Dc,skinnormal_vertex:Nc,specularmap_fragment:Oc,specularmap_pars_fragment:Fc,tonemapping_fragment:Uc,tonemapping_pars_fragment:Bc,transmission_fragment:zc,transmission_pars_fragment:Vc,uv_pars_fragment:kc,uv_pars_vertex:Hc,uv_vertex:Gc,worldpos_vertex:Wc,background_vert:Xc,background_frag:qc,backgroundCube_vert:Yc,backgroundCube_frag:Zc,cube_vert:Jc,cube_frag:Kc,depth_vert:$c,depth_frag:Qc,distance_vert:jc,distance_frag:tu,equirect_vert:eu,equirect_frag:nu,linedashed_vert:iu,linedashed_frag:su,meshbasic_vert:ru,meshbasic_frag:au,meshlambert_vert:ou,meshlambert_frag:lu,meshmatcap_vert:cu,meshmatcap_frag:uu,meshnormal_vert:hu,meshnormal_frag:fu,meshphong_vert:du,meshphong_frag:pu,meshphysical_vert:mu,meshphysical_frag:_u,meshtoon_vert:gu,meshtoon_frag:xu,points_vert:vu,points_frag:yu,shadow_vert:Su,shadow_frag:Mu,sprite_vert:bu,sprite_frag:Tu},O={common:{diffuse:{value:new k(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new $(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new k(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new g},probesMax:{value:new g},probesResolution:{value:new g}},points:{diffuse:{value:new k(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new k(16777215)},opacity:{value:1},center:{value:new $(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},ga={basic:{uniforms:xt([O.common,O.specularmap,O.envmap,O.aomap,O.lightmap,O.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:xt([O.common,O.specularmap,O.envmap,O.aomap,O.lightmap,O.emissivemap,O.bumpmap,O.normalmap,O.displacementmap,O.fog,O.lights,{emissive:{value:new k(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:xt([O.common,O.specularmap,O.envmap,O.aomap,O.lightmap,O.emissivemap,O.bumpmap,O.normalmap,O.displacementmap,O.fog,O.lights,{emissive:{value:new k(0)},specular:{value:new k(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:xt([O.common,O.envmap,O.aomap,O.lightmap,O.emissivemap,O.bumpmap,O.normalmap,O.displacementmap,O.roughnessmap,O.metalnessmap,O.fog,O.lights,{emissive:{value:new k(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:xt([O.common,O.aomap,O.lightmap,O.emissivemap,O.bumpmap,O.normalmap,O.displacementmap,O.gradientmap,O.fog,O.lights,{emissive:{value:new k(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:xt([O.common,O.bumpmap,O.normalmap,O.displacementmap,O.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:xt([O.points,O.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:xt([O.common,O.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:xt([O.common,O.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:xt([O.common,O.bumpmap,O.normalmap,O.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:xt([O.sprite,O.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:xt([O.common,O.displacementmap,{referencePosition:{value:new g},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:xt([O.lights,O.fog,{color:{value:new k(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};ga.physical={uniforms:xt([ga.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new $(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new k(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new $},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new k(0)},specularColor:{value:new k(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new $},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var Eu=new V;Eu.set(-1,0,0,0,1,0,0,0,1);var $0={[Us]:"LINEAR_TONE_MAPPING",[Bs]:"REINHARD_TONE_MAPPING",[zs]:"CINEON_TONE_MAPPING",[Vs]:"ACES_FILMIC_TONE_MAPPING",[Hs]:"AGX_TONE_MAPPING",[Gs]:"NEUTRAL_TONE_MAPPING",[ks]:"CUSTOM_TONE_MAPPING"};var Q0=new Float32Array(16),j0=new Float32Array(9),t_=new Float32Array(4);var e_={[Us]:"Linear",[Bs]:"Reinhard",[zs]:"Cineon",[Vs]:"ACESFilmic",[Hs]:"AgX",[Gs]:"Neutral",[ks]:"Custom"};var n_={[Kr]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};var i_={[ia]:"ENVMAP_TYPE_CUBE",[Xs]:"ENVMAP_TYPE_CUBE",[sa]:"ENVMAP_TYPE_CUBE_UV"};var s_={[Xs]:"ENVMAP_MODE_REFRACTION"};var r_={[Oi]:"ENVMAP_BLENDING_MULTIPLY",[ta]:"ENVMAP_BLENDING_MIX",[ea]:"ENVMAP_BLENDING_ADD"};var Au=new V;Au.set(-1,0,0,0,1,0,0,0,1);var a_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function Qs(i,t=[]){let e=i.skeleton.bones,n=i.geometry.getAttribute("skinIndex"),s=i.geometry.getAttribute("skinWeight");if(!n||!s)return new Set(e.map((l,c)=>c));let r=new Set,a=new Map(e.map((l,c)=>[l,c])),o=l=>{for(;l!==void 0&&!r.has(l);)r.add(l),l=a.get(e[l].parent)};for(let l=0;l<n.count;l++)for(let c=0;c<Math.min(n.itemSize,s.itemSize);c++){if(s.getComponent(l,c)<=0)continue;let u=n.getComponent(l,c);if(!Number.isInteger(u)||u<0||u>=e.length)throw Error("Invalid wearable skin joint");o(u)}for(let l of t){let c=e.findIndex(u=>String(u.userData?.studioSourceName||u.name).toLowerCase()===l.toLowerCase());c>=0&&o(c)}return r}function xa(i){let t=i.skinning??i.skin,e=Array.isArray(t)?t.map(n=>Array.isArray(n)?n:(n?.joints??[]).map((s,r)=>[s,n.weights?.[r]??0])):void 0;return{...i,...e?{skinning:e,skin:e}:{}}}function js(i,t=0){if(!i.length)return null;let e=t%3;i.sort((s,r)=>s[e]-r[e]);let n=i.length>>1;return{p:i[n],axis:e,left:js(i.slice(0,n),t+1),right:js(i.slice(n+1),t+1)}}function tr(i,t,e=1/0){if(!i)return e;let n=t.reduce((o,l,c)=>o+(l-i.p[c])**2,0);e=Math.min(e,n);let s=t[i.axis]-i.p[i.axis],r=s<0?"left":"right",a=s<0?"right":"left";return e=tr(i[r],t,e),s*s<e&&(e=tr(i[a],t,e)),e}var zi=class{constructor(t,e){this.models=t,this.toSource=e.clone().invert()}prepare(){if(this.frames)return;this.frames=new Map;let t=[],e=new g;for(let n of this.models)n.scene.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.getAttribute("position"),a=Math.max(1,Math.ceil(r.count/4e3));for(let o=0;o<r.count;o+=a)t.push(e.fromBufferAttribute(r,o).applyMatrix4(this.toSource).toArray());if(s.isSkinnedMesh){let o=Qs(s);s.skeleton.bones.forEach((l,c)=>{if(!o.has(c))return;let u=l.userData.studioSourceName||l.name;this.frames.has(u)||this.frames.set(u,this.toSource.clone().multiply(s.skeleton.boneInverses[c].clone().invert()).multiply(new X().makeScale(.0254,.0254,.0254)))})}});this.tree=js(t),this.models=null}fit(t){let e=Object.values(t??{}).filter(s=>!s.bone&&!s.skinning?.some(r=>r?.length)&&s.position?.length);if(!e.length||(this.prepare(),!this.tree))return;let n=new g;for(let s of e){let r=Math.max(1,Math.ceil(s.position.length/64)),a=s.position.filter((l,c)=>c%r===0),o;for(let[l,c]of this.frames){let u=0;for(let h of a)u+=Math.sqrt(tr(this.tree,n.fromArray(h).applyMatrix4(c).toArray()));u/=a.length,(!o||u<o.error)&&(o={bone:l,error:u})}o&&o.error<6&&(s.bone=o.bone)}}};function wu(i,t,e){let n=t.clone().invert(),s=new Map,r=new WeakMap;for(let l of i)if(l.isSkinnedMesh){let c=Qs(l);l.skeleton.bones.forEach((u,h)=>{if(c.has(h))for(let f of new Set([u.userData.studioSourceName||u.name,u.name]))s.has(f.toLowerCase())||s.set(f.toLowerCase(),{bone:u,inverse:l.skeleton.boneInverses[h]})})}let a={traverse:l=>i.forEach(l)},o=new zi([{scene:a}],t);return{skin(l,c){let u=l.clone().applyMatrix4(t),h=new g,f=0;for(let[d,p]of c){if(!(p>0))continue;let m=s.get(d.toLowerCase()),_=m?u.clone().applyMatrix4(m.inverse).applyMatrix4(m.bone.matrixWorld).applyMatrix4(n):e.skin(l,[[d,1]]);h.addScaledVector(_,p),f+=p}return f?h.divideScalar(f):l.clone()},snapshotData(l){if(r.has(l))return r.get(l);let c={...l};return o.fit({snapshot:c}),r.set(l,c),c}}}var Re=(i,t)=>typeof i=="number"?i:i?.m_nType==="PF_TYPE_LITERAL"?i.m_flLiteralValue??t:t;function Cu(i){let t=i.find(n=>n?.m_bReplaceTextureWithGradient&&n.m_Gradient?.m_Stops?.length);if(!t)return null;let e=t.m_TextureControls||{};return{stops:t.m_Gradient.m_Stops.map(n=>({at:n.m_flPosition??0,color:(n.m_Color||[255,255,255,255]).slice(0,4)})).sort((n,s)=>n.at-s.at),turns:(Math.round(Re(e.m_flFinalTextureUVRotation,0)/90)%4+4)%4,offset:[Re(e.m_flFinalTextureOffsetU,0),Re(e.m_flFinalTextureOffsetV,0)]}}function va(i){return i?.m_nType==="PF_TYPE_COLLECTION_AGE"&&i.m_nMapType==="PF_MAP_TYPE_MULT"?{at:0,rate:i.m_flMultFactor??0}:{at:Re(i,0),rate:0}}var Ru={SPRITECARD_TEXTURE_PP_SCALE_SHADER_EXTRA_DATA1:39,SPRITECARD_TEXTURE_PP_SCALE_SHADER_EXTRA_DATA2:40};function Pu(i,t){let e=i.find(({index:o})=>!t.has(o));if(!e)return null;let{input:n}=e,s=n.m_TextureControls||{};if(n.m_nTextureBlendMode&&n.m_nTextureBlendMode!=="SPRITECARD_TEXTURE_BLEND_MULTIPLY")return null;let r=va(s.m_flFinalTextureOffsetU),a=va(s.m_flFinalTextureOffsetV);return{path:n.m_hTexture,luma:n.m_nTextureChannels==="SPRITECARD_TEXTURE_CHANNEL_MIX_A_RGBALPHA",blend:Re(n.m_flTextureBlend,1),scale:[Re(s.m_flFinalTextureScaleU,1),Re(s.m_flFinalTextureScaleV,1)],offset:[r.at,a.at],rate:[r.rate,a.rate],random:s.m_bRandomizeOffsets===!0,field:Ru[s.m_nPerParticleScale]??null}}function ya(i={}){let t=Array.isArray(i.m_vecTexturesInput)?i.m_vecTexturesInput:[],e=t.map((a,o)=>({input:a||{},index:o})).filter(({input:a})=>a.m_bEnabled!==!1).filter(({input:a})=>typeof a.m_hTexture=="string"&&a.m_hTexture.length>0).filter(({input:a})=>a.m_nTextureType!=="SPRITECARD_TEXTURE_UVDISTORTION"),n=e[0],s=n?.input.m_hTexture||(t.length?null:i.m_hTexture||null),r=e.find(({input:a,index:o})=>o!==n?.index&&(/\/alpha\//i.test(a.m_hTexture)||/SPRITECARD_TEXTURE_(?:ALPHA|MASK)/i.test(a.m_nTextureType||"")||/SPRITECARD_TEXTURE_CHANNEL_MIX_(?:A|RALPHA|GALPHA|BALPHA)$/i.test(a.m_nTextureChannels||"")));return{path:s,gradient:Cu(t),multiply:Pu(e,new Set([n?.index,r?.index])),channel:n?.input.m_nTextureChannels||null,maskPath:r?.input.m_hTexture||null,alphaFromLuma:!!s&&/\/alpha\//i.test(s),tiled:!!s&&!r&&/(?:^|\/)tile(?:\/|_)[^/]*$|\/tile\//i.test(s),alphaChannelFromLuma:!!s&&n?.input.m_nTextureChannels==="SPRITECARD_TEXTURE_CHANNEL_MIX_A"&&(/\/lens_flare\//i.test(s)||/\/(?:combined_flare|anam_white_bloom)\.vtex$/i.test(s))}}function Sa(i,t){return/(?:^|\/)tinker_cosmic_weapon_blob\.vmat(?:_c)?$/i.test(String(i||""))?{tint:t?.vectors?.g_vSpecularColor??[.75,.56,1],metalness:0,roughness:.55,clearcoat:0,opacity:.65}:{tint:t?.vectors?.g_vColorTint??[1,1,1],metalness:.35,roughness:.16,clearcoat:1,opacity:.9}}function er(i,t){return typeof i=="number"&&Number.isFinite(i)?i:i&&i.m_nType==="PF_TYPE_LITERAL"&&typeof i.m_flLiteralValue=="number"&&Number.isFinite(i.m_flLiteralValue)?i.m_flLiteralValue:t}function nr(i,t){return i&&typeof i=="object"?{...i,m_nType:"PF_TYPE_LITERAL",m_flLiteralValue:t}:t}function Ma(i,t){if(!i||typeof i!="object")return i;let n=String(t||"").replaceAll("\\","/").toLowerCase().split("/").pop().replace(/\.vpcf(?:_c)?$/,"");if(!n.startsWith("tinker_cosmic_")||i._class!=="C_OP_RenderSprites")return i;let s=i.m_vecTexturesInput?.find(d=>d?.m_hTexture)?.m_hTexture?.split("/").at(-1)?.toLowerCase()||"",r,a,o=1/0,l=1,c=!1;if(n==="tinker_cosmic_weapon_ambient_blob"&&s==="primitive_circle_solid.vtex")r=1.05,a=.48,l=.48,c=!0;else if(n==="tinker_cosmic_shoulder_ambient_flare"&&/^(?:pro_flares|combined_flare|anam_white_bloom)\.vtex$/.test(s))r=1.05,a=.72,l=.54;else if(n==="tinker_cosmic_weapon_ambient_light"||n==="tinker_cosmic_offhand_ambient_light"){if(i.m_nOutputBlendMode==="PARTICLE_OUTPUT_BLEND_MODE_MOD2X")return i;r=1.25,a=.7,l=.8}else if(n==="tinker_cosmic_shoulder_ambient_rays"||n==="tinker_cosmic_shoulder_ambient_rays_b")r=1.35,a=.8,l=.72;else if(n==="tinker_cosmic_shoulder_ambient_glow")r=1.35,a=.8;else if(n==="tinker_cosmic_shoulder_ambient_triangle"&&s==="aircraft_white.vtex")r=1.2,a=.5,o=1.5,l=.65;else return i;let u={...i},h=er(i.m_flOverbrightFactor,1);u.m_flOverbrightFactor=nr(i.m_flOverbrightFactor,Math.min(r,h));let f=er(i.m_flRadiusScale,1);if(u.m_flRadiusScale=nr(i.m_flRadiusScale,Math.min(f*a,o)),l!==1){let d=er(i.m_flAlphaScale,1);u.m_flAlphaScale=nr(i.m_flAlphaScale,d*l)}return c&&(u.studioSoftDisc=!0),u}var ki=class extends he{constructor(t,e,n=!1,s=!1,r=1e4){let a=new Wt;super(a,e),this.isMarchingCubes=!0;let o=this,l=new Float32Array(36),c=new Float32Array(36),u=new Float32Array(36);this.enableUvs=n,this.enableColors=s,this.init=function(x){this.resolution=x,this.isolation=80,this.size=x,this.size2=this.size*this.size,this.size3=this.size2*this.size,this.halfsize=this.size/2,this.delta=2/this.size,this.yd=this.size,this.zd=this.size2,this.field=new Float32Array(this.size3),this.normal_cache=new Float32Array(this.size3*3),this.palette=new Float32Array(this.size3*3),this.count=0;let y=r*3;this.positionArray=new Float32Array(y*3);let M=new dt(this.positionArray,3);M.setUsage(pe),a.setAttribute("position",M),this.normalArray=new Float32Array(y*3);let b=new dt(this.normalArray,3);if(b.setUsage(pe),a.setAttribute("normal",b),this.enableUvs){this.uvArray=new Float32Array(y*2);let T=new dt(this.uvArray,2);T.setUsage(pe),a.setAttribute("uv",T)}if(this.enableColors){this.colorArray=new Float32Array(y*3);let T=new dt(this.colorArray,3);T.setUsage(pe),a.setAttribute("color",T)}a.boundingSphere=new jt(new g,1)};function h(x,y,M){return x+(y-x)*M}function f(x,y,M,b,T,w,E,R,P,D){let L=(M-E)/(R-E),I=o.normal_cache;l[y+0]=b+L*o.delta,l[y+1]=T,l[y+2]=w,c[y+0]=h(I[x+0],I[x+3],L),c[y+1]=h(I[x+1],I[x+4],L),c[y+2]=h(I[x+2],I[x+5],L),u[y+0]=h(o.palette[P*3+0],o.palette[D*3+0],L),u[y+1]=h(o.palette[P*3+1],o.palette[D*3+1],L),u[y+2]=h(o.palette[P*3+2],o.palette[D*3+2],L)}function d(x,y,M,b,T,w,E,R,P,D){let L=(M-E)/(R-E),I=o.normal_cache;l[y+0]=b,l[y+1]=T+L*o.delta,l[y+2]=w;let B=x+o.yd*3;c[y+0]=h(I[x+0],I[B+0],L),c[y+1]=h(I[x+1],I[B+1],L),c[y+2]=h(I[x+2],I[B+2],L),u[y+0]=h(o.palette[P*3+0],o.palette[D*3+0],L),u[y+1]=h(o.palette[P*3+1],o.palette[D*3+1],L),u[y+2]=h(o.palette[P*3+2],o.palette[D*3+2],L)}function p(x,y,M,b,T,w,E,R,P,D){let L=(M-E)/(R-E),I=o.normal_cache;l[y+0]=b,l[y+1]=T,l[y+2]=w+L*o.delta;let B=x+o.zd*3;c[y+0]=h(I[x+0],I[B+0],L),c[y+1]=h(I[x+1],I[B+1],L),c[y+2]=h(I[x+2],I[B+2],L),u[y+0]=h(o.palette[P*3+0],o.palette[D*3+0],L),u[y+1]=h(o.palette[P*3+1],o.palette[D*3+1],L),u[y+2]=h(o.palette[P*3+2],o.palette[D*3+2],L)}function m(x){let y=x*3;o.normal_cache[y]===0&&(o.normal_cache[y+0]=o.field[x-1]-o.field[x+1],o.normal_cache[y+1]=o.field[x-o.yd]-o.field[x+o.yd],o.normal_cache[y+2]=o.field[x-o.zd]-o.field[x+o.zd])}function _(x,y,M,b,T){let w=b+1,E=b+o.yd,R=b+o.zd,P=w+o.yd,D=w+o.zd,L=b+o.yd+o.zd,I=w+o.yd+o.zd,B=0,F=o.field[b],W=o.field[w],K=o.field[E],Z=o.field[P],j=o.field[R],st=o.field[D],et=o.field[L],ht=o.field[I];F<T&&(B|=1),W<T&&(B|=2),K<T&&(B|=8),Z<T&&(B|=4),j<T&&(B|=16),st<T&&(B|=32),et<T&&(B|=128),ht<T&&(B|=64);let nt=Iu[B];if(nt===0)return 0;let St=o.delta,It=x+St,Mt=y+St,bt=M+St;nt&1&&(m(b),m(w),f(b*3,0,T,x,y,M,F,W,b,w)),nt&2&&(m(w),m(P),d(w*3,3,T,It,y,M,W,Z,w,P)),nt&4&&(m(E),m(P),f(E*3,6,T,x,Mt,M,K,Z,E,P)),nt&8&&(m(b),m(E),d(b*3,9,T,x,y,M,F,K,b,E)),nt&16&&(m(R),m(D),f(R*3,12,T,x,y,bt,j,st,R,D)),nt&32&&(m(D),m(I),d(D*3,15,T,It,y,bt,st,ht,D,I)),nt&64&&(m(L),m(I),f(L*3,18,T,x,Mt,bt,et,ht,L,I)),nt&128&&(m(R),m(L),d(R*3,21,T,x,y,bt,j,et,R,L)),nt&256&&(m(b),m(R),p(b*3,24,T,x,y,M,F,j,b,R)),nt&512&&(m(w),m(D),p(w*3,27,T,It,y,M,W,st,w,D)),nt&1024&&(m(P),m(I),p(P*3,30,T,It,Mt,M,Z,ht,P,I)),nt&2048&&(m(E),m(L),p(E*3,33,T,x,Mt,M,K,et,E,L)),B<<=4;let Tt,Ot,Ft,kt=0,Et=0;for(;Vi[B+Et]!=-1;)Tt=B+Et,Ot=Tt+1,Ft=Tt+2,v(l,c,u,3*Vi[Tt],3*Vi[Ot],3*Vi[Ft]),Et+=3,kt++;return kt}function v(x,y,M,b,T,w){let E=o.count*3;if(o.positionArray[E+0]=x[b],o.positionArray[E+1]=x[b+1],o.positionArray[E+2]=x[b+2],o.positionArray[E+3]=x[T],o.positionArray[E+4]=x[T+1],o.positionArray[E+5]=x[T+2],o.positionArray[E+6]=x[w],o.positionArray[E+7]=x[w+1],o.positionArray[E+8]=x[w+2],o.material.flatShading===!0){let R=(y[b+0]+y[T+0]+y[w+0])/3,P=(y[b+1]+y[T+1]+y[w+1])/3,D=(y[b+2]+y[T+2]+y[w+2])/3;o.normalArray[E+0]=R,o.normalArray[E+1]=P,o.normalArray[E+2]=D,o.normalArray[E+3]=R,o.normalArray[E+4]=P,o.normalArray[E+5]=D,o.normalArray[E+6]=R,o.normalArray[E+7]=P,o.normalArray[E+8]=D}else o.normalArray[E+0]=y[b+0],o.normalArray[E+1]=y[b+1],o.normalArray[E+2]=y[b+2],o.normalArray[E+3]=y[T+0],o.normalArray[E+4]=y[T+1],o.normalArray[E+5]=y[T+2],o.normalArray[E+6]=y[w+0],o.normalArray[E+7]=y[w+1],o.normalArray[E+8]=y[w+2];if(o.enableUvs){let R=o.count*2;o.uvArray[R+0]=x[b+0],o.uvArray[R+1]=x[b+2],o.uvArray[R+2]=x[T+0],o.uvArray[R+3]=x[T+2],o.uvArray[R+4]=x[w+0],o.uvArray[R+5]=x[w+2]}o.enableColors&&(o.colorArray[E+0]=M[b+0],o.colorArray[E+1]=M[b+1],o.colorArray[E+2]=M[b+2],o.colorArray[E+3]=M[T+0],o.colorArray[E+4]=M[T+1],o.colorArray[E+5]=M[T+2],o.colorArray[E+6]=M[w+0],o.colorArray[E+7]=M[w+1],o.colorArray[E+8]=M[w+2]),o.count+=3}this.addBall=function(x,y,M,b,T,w){let E=Math.sign(b);b=Math.abs(b);let R=w!=null,P=new k(x,y,M);if(R)try{P=w instanceof k?w:Array.isArray(w)?new k(Math.min(Math.abs(w[0]),1),Math.min(Math.abs(w[1]),1),Math.min(Math.abs(w[2]),1)):new k(w)}catch{P=new k(x,y,M)}let D=this.size*Math.sqrt(b/T),L=M*this.size,I=y*this.size,B=x*this.size,F=Math.floor(L-D);F<1&&(F=1);let W=Math.floor(L+D);W>this.size-1&&(W=this.size-1);let K=Math.floor(I-D);K<1&&(K=1);let Z=Math.floor(I+D);Z>this.size-1&&(Z=this.size-1);let j=Math.floor(B-D);j<1&&(j=1);let st=Math.floor(B+D);st>this.size-1&&(st=this.size-1);let et,ht,nt,St,It,Mt,bt,Tt,Ot,Ft,kt;for(nt=F;nt<W;nt++)for(It=this.size2*nt,Tt=nt/this.size-M,Ot=Tt*Tt,ht=K;ht<Z;ht++)for(St=It+this.size*ht,bt=ht/this.size-y,Ft=bt*bt,et=j;et<st;et++)if(Mt=et/this.size-x,kt=b/(1e-6+Mt*Mt+Ft+Ot)-T,kt>0){this.field[St+et]+=kt*E;let Et=Math.sqrt((et-B)*(et-B)+(ht-I)*(ht-I)+(nt-L)*(nt-L))/D,Ki=1-Et*Et*Et*(Et*(Et*6-15)+10);this.palette[(St+et)*3+0]+=P.r*Ki,this.palette[(St+et)*3+1]+=P.g*Ki,this.palette[(St+et)*3+2]+=P.b*Ki}},this.addPlaneX=function(x,y){let M=this.size,b=this.yd,T=this.zd,w=this.field,E,R,P,D,L,I,B,F=M*Math.sqrt(x/y);for(F>M&&(F=M),E=0;E<F;E++)if(I=E/M,D=I*I,L=x/(1e-4+D)-y,L>0)for(R=0;R<M;R++)for(B=E+R*b,P=0;P<M;P++)w[T*P+B]+=L},this.addPlaneY=function(x,y){let M=this.size,b=this.yd,T=this.zd,w=this.field,E,R,P,D,L,I,B,F,W=M*Math.sqrt(x/y);for(W>M&&(W=M),R=0;R<W;R++)if(I=R/M,D=I*I,L=x/(1e-4+D)-y,L>0)for(B=R*b,E=0;E<M;E++)for(F=B+E,P=0;P<M;P++)w[T*P+F]+=L},this.addPlaneZ=function(x,y){let M=this.size,b=this.yd,T=this.zd,w=this.field,E,R,P,D,L,I,B,F,W=M*Math.sqrt(x/y);for(W>M&&(W=M),P=0;P<W;P++)if(I=P/M,D=I*I,L=x/(1e-4+D)-y,L>0)for(B=T*P,R=0;R<M;R++)for(F=B+R*b,E=0;E<M;E++)w[F+E]+=L},this.setCell=function(x,y,M,b){let T=this.size2*M+this.size*y+x;this.field[T]=b},this.getCell=function(x,y,M){let b=this.size2*M+this.size*y+x;return this.field[b]},this.blur=function(x=1){let y=this.field,M=y.slice(),b=this.size,T=this.size2;for(let w=0;w<b;w++)for(let E=0;E<b;E++)for(let R=0;R<b;R++){let P=T*R+b*E+w,D=M[P],L=1;for(let I=-1;I<=1;I+=2){let B=I+w;if(!(B<0||B>=b))for(let F=-1;F<=1;F+=2){let W=F+E;if(!(W<0||W>=b))for(let K=-1;K<=1;K+=2){let Z=K+R;if(Z<0||Z>=b)continue;let j=T*Z+b*W+B,st=M[j];L++,D+=x*(st-D)/L}}}y[P]=D}},this.reset=function(){for(let x=0;x<this.size3;x++)this.normal_cache[x*3]=0,this.field[x]=0,this.palette[x*3]=this.palette[x*3+1]=this.palette[x*3+2]=0},this.update=function(){this.count=0;let x=this.size-2;for(let y=1;y<x;y++){let M=this.size2*y,b=(y-this.halfsize)/this.halfsize;for(let T=1;T<x;T++){let w=M+this.size*T,E=(T-this.halfsize)/this.halfsize;for(let R=1;R<x;R++){let P=(R-this.halfsize)/this.halfsize,D=w+R;_(P,E,b,D,this.isolation)}}}this.geometry.setDrawRange(0,this.count),a.getAttribute("position").needsUpdate=!0,a.getAttribute("normal").needsUpdate=!0,this.enableUvs&&(a.getAttribute("uv").needsUpdate=!0),this.enableColors&&(a.getAttribute("color").needsUpdate=!0),this.count/3>r&&console.warn("THREE.MarchingCubes: Geometry buffers too small for rendering. Please create an instance with a higher poly count.")},this.init(t)}},Iu=new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),Vi=new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]);var S={Position:0,LifeDuration:1,PositionPrevious:2,Radius:3,Roll:4,RollSpeed:5,Color:6,Alpha:7,CreationTime:8,SequenceNumber:9,TrailLength:10,ParticleId:11,Yaw:12,SecondSequenceNumber:13,HitboxIndex:14,HitboxOffsetPosition:15,AlphaAlternate:16,ScratchVector:17,ScratchFloat:18,NoneDisabled:19,Pitch:20,Normal:21,GlowRgb:22,GlowAlpha:23,ScratchFloat1:26,ScratchFloat2:27,ScratchVector2:30,ForceScale:34,ManualAnimationFrame:38,ShaderExtraData1:39,ShaderExtraData2:40},sn=new Set([S.Roll,S.RollSpeed,S.Yaw,S.Pitch]),N=(i,t)=>i===void 0?t:typeof i=="number"?i:S[String(i).replace(/^PARTICLE_ATTRIBUTE_/,"")]??t,Pa=new X().compose(new g,new Q().setFromEuler(new lt(-Math.PI/2,0,-Math.PI/2,"YXZ")),new g(.0254,.0254,.0254)),J=(i,t)=>{let e=Math.imul(i^2654435769,2246822507)^Math.imul(t+1663821227,3266489909);return e^=e>>>15,e=Math.imul(e,739982445),e^=e>>>12,e=Math.imul(e,695872825),e^=e>>>15,(e>>>0)/4294967296},z=Math.random,C=(i,t,e)=>i+(t-i)*e,H=i=>Math.min(1,Math.max(0,i)),wt=(i,t,e)=>e===t?i>=e?1:0:(i-t)/(e-t),_t=(i,t,e,n,s)=>C(n,s,H(wt(i,t,e))),Fn=(i,t)=>i/((1/t-2)*(1-i)+1);function Lu(i,t,e){if(e==="PF_BIAS_TYPE_EXPONENTIAL"){let s=t>=0?1-H(t):20-H(t+1)*19;return s<=0||i>=1?1:i<=0?0:Math.pow(i,Math.min(s,20))}if(e!=="PF_BIAS_TYPE_STANDARD"&&e!=="PF_BIAS_TYPE_GAIN")return 0;let n=H((t+1)*.5);return n<=0?0:n>=1?1:e==="PF_BIAS_TYPE_GAIN"?i<.5?Fn(i+i,n)*.5:1-Fn(2-i-i,n)*.5:Fn(i,n)}var Du=(i,t,e)=>C(t,e,i===1?z():Math.pow(z(),i)),U=(i,t=[0,0,0])=>new g(...Array.isArray(i)?i:t);function qi(){for(;;){let i=new g(z()*2-1,z()*2-1,z()*2-1),t=i.lengthSq();if(t<=1&&t>1e-8)return{v:i.clone().normalize(),fraction:Math.cbrt(t)}}}var vt=new Uint8Array(512);{let i=[...Array(256).keys()];for(let t=255;t>0;t--){let e=Math.floor(J(t,7)*(t+1));[i[t],i[e]]=[i[e],i[t]]}for(let t=0;t<512;t++)vt[t]=i[t&255]}var ir=i=>i*i*i*(i*(i*6-15)+10),_e=(i,t,e,n)=>{let s=(i&15)<8?t:e,r=(i&15)<4?e:(i&15)===12||(i&15)===14?t:n;return(i&1?-s:s)+(i&2?-r:r)};function Zi(i,t,e){let n=Math.floor(i)&255,s=Math.floor(t)&255,r=Math.floor(e)&255;i-=Math.floor(i),t-=Math.floor(t),e-=Math.floor(e);let a=ir(i),o=ir(t),l=ir(e),c=vt[n]+s,u=vt[c]+r,h=vt[c+1]+r,f=vt[n+1]+s,d=vt[f]+r,p=vt[f+1]+r;return C(C(C(_e(vt[u],i,t,e),_e(vt[d],i-1,t,e),a),C(_e(vt[h],i,t-1,e),_e(vt[p],i-1,t-1,e),a),o),C(C(_e(vt[u+1],i,t,e-1),_e(vt[d+1],i-1,t,e-1),a),C(_e(vt[h+1],i,t-1,e-1),_e(vt[p+1],i-1,t-1,e-1),a),o),l)}var an=i=>Zi(i.x,i.y,i.z),Ji=(i,t)=>i<<t|i>>>32-t,Ia=(i,t,e)=>Math.imul(Ji(Math.imul(i+(t<<10)+(e<<20)|0,3432918353)&2147483647,15),461845907)&2147483647,Nu=(i,t,e)=>{let n=Math.imul(Ji(Ia(i,t,e),13),5)+3864292196|0,s=Math.imul((n^n>>16)&2147483647,78818869);return((s^s>>16)&65535)/65535},Ou=(i,t,e)=>{let n=Math.imul(Ji(Ia(i,t,e),13)&2147483647,78818869);return n^=n>>16,new g((n&255)*2/255-1,(n>>8&255)*2/255-1,(n>>16&255)*2/255-1)};function Fu(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),a=i-n,o=t-s,l=Nu,c=(u,h)=>C(l(n,u,h),l(n+1,u,h),a);return(C(C(c(s,r),c(s+1,r),o),C(c(s,r+1),c(s+1,r+1),o),e-r)-.5)*2}function ba(i){let t=Math.floor(i.x),e=Math.floor(i.y),n=Math.floor(i.z),s=i.x-t,r=i.y-e,a=Ou,o=(l,c)=>a(t,l,c).lerp(a(t+1,l,c),s);return o(e,n).lerp(o(e+1,n),r).lerp(o(e,n+1).lerp(o(e+1,n+1),r),i.z-n)}var La=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)),sr=new Float32Array(La("hpDrvsYwY79DAHC9xZLqvtWUXD8HQNy+HzFuvwvRoT4aMEi+2zBiv+pcyb72l42+LSEvPrXDe78D0Ki+2IMJvTIecb/+t36/wvbzvrTkcTz5D2E/ibRVP4i96L4EkLI+DvcVv/RTSL/8b62+aVd5P7HBwrwL0GY+S1p9vylaObznbxK+5dEBPzeIVr8NAL2+oigcv7sqRL8D0KA+QifcPsWPGT8E5Fe/ZHm3PTJxZ7/9T3q/ti6dvj/EZr/+fzQ/S3UBPQiqfj8GaHO/pDNMP1piJb79uxa//MJPP0ZfAb8K+K0+N6ZvP8Dt6b0GaKs+pn5ePjljeL8GoOE+kNkZPzVeNr/4MwS/ea9KPsmwej8CoFo+c7lBO6z/fz/xR4m+1qppv4FdrT0AWM2+1ehFvk0Tcr/7602/SpgpP0PhIz8GoAG/TBe6PphqYr/8jyA/kujdvvNzLz8CuE0/L744v7x61T79oxu/GM4lPxDplz77Hzw/Jhk5P4F6477+Jxc/nmA3v0JD174IIB2/KA4gvfAXf78ArGI/L24zPmoWeL/4MzQ/iITvPbTofb8FUMy+UTIBv6xTZbz8/1w/GmvfvvFiUb/51yY/9MPIPTi+fr/w3ww+uRwjP5waRL/0bwe+cD8Yv4RJFT/6Yy6/aykgv9b+1j77czm/s3obv6j+yb78G0A/kdOfvsDsMj/8U2Y/oFDPPalnbb8IdHa/aypvvwPQKD35h7W+EHVTvwfOkb775wG/kj26vsHlbb8BwDG+CagQvtfeez/5Dx2/nE3fvs45mL0AOGY/RBdgv4gw9r7Xv2s9ll2APgH2kT0IyHc/jYA6Pk28Tz/7P3M/2Awwv2cnK7/518K+OwFJP6ZICr/3P7i+La/MPgA5WT/6tyc/hBHTvmDMlrsEPGk/B1wHvm2Qfb/4b44+5IRZPjyhQz8CuHE/huMxv7Wobz4CDDO/3/zOPsCWZz/4/6G+Sn+3PtZzsj35224/OWHyvj8eUj/6Rw+/v/Q2Pd14f78F3Dc/7pgaPz//Pb0D7Es/uAR4vydPOT75LzA++pnqvvoNYz8UQAG+FR4ov1UV0r4GoDE/6N5/P/ikk7zUf9Y8Cd74vk58Pb8A5DC/EEFxP1Pqqr4iALg8ms6WvkccXj//P04/vARjP5II1b7ij2K+chRMv/RwFj8hIC++HSIev/pHQ7/2X5e+VhHmPnaJWr/8bwG/8G6FPWLbfr8EPDk/zht/PwAAAAD9v6o9SdWGPvKUtT0I5Ha/qaBivouKeL8FUMQ+IjcDv4oDOD/+8yw/d78WP6MF0D75v0O/hshNv7a/F7+EgHy9ADZcPyBd/D4c8Bm+cCi0vnanWz8HfDo/fQYEP5utUL/3H+k+9YP6vUjidb/582U/220Hv2stWD/rjyC+DtoHP4atOb8BFCM/5bg/v/vmfr78UyK/Bp1AvrqGFT/7B3k/4WJ5P5xsYz7O/yu9SWcYPzCgM7/4pwy/Hed2vQKAf7/6X4a+SUhEvkpESL//k3O/x2IHPxqoGL/6l0A/0LQcP6q6Iz/52xq/Yf9hP59aTT4IAN4+6q9vv0TAIb3517I+attwPxwj+b0QIKM+qJDrvexpRz39S36/kPilvr2Lb7/+18m+L/1vv/Tglr4VkEY+h/tkP4fd374IINU9VaJcv4AQKb7+7/i+vQB7v69BD77n3w4+1qvIvLbzdT8EAH+/eSMzv3vZNj9JgJq8DeAJP4bHSr/+7/A+n66ePqKXcb/8x7I+YJIGPyS0Rb/5vw8/OgdLv/KYiT4CSBE/n48yP3ye1779oyM/HeU8v28sLD/r/5y94BLIvusaZb//H/e+lu0Xv1Z/RD4E5Es/SfbgPpiKZb8MIPw9weasPkYmNL8EPGG/kZknv1ngPz/tnxc+4dH2vn1YM78FwDw/LIEgPwYPQz/0T4C+hNgdP25Qezz5h0m/Ghk0vlpke7//r7o+OzhkPwEwpr7wF6u+yqdbPzBl4D4OiJi+2QlzP8x7hD7w3zw+RPvYPe6zZr8IPHg/8u2Fvol6cT8FqB2/rpsuvzpBB78AdBi/QpRPv0GcAz8H8Ka+6q8nvjtyfD/pfyk+rI4Yv5c7Y74CoEo/FTkkvt8zer8EBCc/hpDbvrxBJD8HQFS/l1civ4oG+b78GzC/3gS/vd7Gfr/2X5e+whh9P1m/Gb4dAVy7Fhc7P7Cq/r767wm/cytIv+UKH78XgIa9BOgnvx/ZQL/Uf5a9cXVYP8V00b4PgMA+XkohvyDSA78HmC2/NIFSPsKHej96/5+8ETUVP8uAQz8KMNy+qmEvP558Or8AAAAAQzt3vqtbdb8BbAi/HOw9P2E0qzz+myu/iII9P+YGo74E6B8/BvI8v5f+Cb8QsPY+ij53v0NYDb38p4O+woj9PtwsTj8GuAw/75ASvzE/Tz/sT2K+soQJv8GrVT/zH2I+bVVmv/9YyD36z9q+CoS9vjj2/D79o2c/dR02P1zjEz/xD/s+Sbk7PtUIOb/603a/SYUNP+fITr/+17G+3bXEvdCbfj/0p8W+RIliv9MzvT4JOJw+6j1VvzBJDb+1/0E9E4KtPgBVJD8FpGU/ritOP3mVAT/+J7c+Ql0kva+xfz8CKBK/4A/vPn46Gr/9n08/iIEOPpHTe78DJCI/fO2BvsFVrr4GgHa/5snlvrsLWD8IPAw/IO1bv1CK3r4FqJm+YDyTPkUpdT98f0M9ZRnCPqGGSz8G2Ec/Z/IdPjbnfL/NH9O9wr4Jv2x3Sz/yz+y+MdPuvidPOb7+X2E/I/QzvhfYe78VcE8+gUNkv5+wRD4N4NW+sU8wvwx3Hr8FGPY+v2D3PVjjfL8HJCG/i8OZvR+/ez/5E2k/jo8WPs7edb/9a1m/mng7P0rrKz8T8Bs+AP5NP1M+jD74Nwy/tW3IPlX6ab8OwIY+kzoRvxR7SD8CuNE+NBNcPsIxKz7+13m/hh+8Ph09Sr/+70y/uOWjvnqoaT8BFB+/acQoP3i4Jb/+ewC/sTBkPq5KMr8IWHO/NpAyv/SGE7/9ZwU/ti0aP4aOQb/xZ8g+9KftvXIxfj/9n1M+Wf1hPuIGeL/4N+i++uw8PxmOKz9AwNo9Wi5LPrlTMr8IBHY/qaLIvuAvYr/4Mww/vhKoPdEHf7/5D6k+4llOv+zZ+z4JiMG+FAV+v4Mw9z1WgO88wjDQPg4WXr8EcBM/1jlKP3/AGz/J/8Q93CoIvyY3irsEyFi/nuwOP4Elt70AAFQ/2XxIv6pHuj4DmAq/FlF7Px+gO76lv1c9FvzGvp+taz84oMW9oaMBv4DvNr0IrFy/Bi4Dv4ogWr8bEFG+JT4PP0D3rT4AxE0/XwoHP/OsWL/w3ww+Er08vsnlc78ChEs/SwYAPuIjer//H0+/4Lwkv9S6LT8L0PY+EhGOvgQ9dD/0N8E+N1Efv9W0N78O2OU+PdO7Pvfn4r37622/U5X2PcUafj8L0AY+tqB7vwYS1D35nxy+le5uvTp3f7//l9u+bNAHPlezej/+Y0E/ox2nPg4UcD/5Z64+Ic1YPlMGej/3ryw+dSJ1P8sSnbwKSJO+QZyHvBDpfz/6s0c/nN2KvmnJUz/5L2C/YM1ZP01p5b4DQJ0+q3btPcyZGT8BTH2/eF6SPo/ecL8CSAm/qYOkvg6Cjr4DQHG/0SHYvnAjQT//B0Q/wW8rPwPqPb9YAFO9ArtaPtwrc78I6Do/aqMeP9V1QL8EAK++3iFlvkeS4D4C8He//Bibvn4bcr/xR7k+m//3PZEmer/6Y1K/Di0CPtI6Qj8BFHu/EhIxP4wUMj8MWIo+l+Z2Pqirdz8PKJu+jGdUv0mC2D4N4M0+IeX3vo/hPb8HKDE/+83cvrcJR7/8Uzq/G/RVP9wSWb4IsAQ/SG+YPqHYbj8G1A8/aysiP8zRQ7/rbzm+IXdVvy436L70v7S+Uia9vsjuVj/7rzu//UsOP6UuyT4C8Eu/Eydbv7By6Dz6KwQ/tYuJPWtgfz/674k+61d2v8L2U73+74g+Fyg9vx75oz0G1Cu/zqpDv7mq7D7/ywE/BFQYPkFlQD/9Z3k/wRwdvgvvor75n3w/XvXgvnrCRj8BiDc/").buffer),Hi=La("QpNq1Vlz7xmrrwlyjeJ2gCnQBDi0+CtS9tte9YWD3meggqiR7iYXBuxDYwJG6FDRAQNEQWbSDUk3/LuqFiQ0tXWjLk+m4JRLcV+cudykM46hI877LYjFvoQg2n8/G4ld8hS9bLd6i7/5/VdiRQCQQBjWYXSeKmsPNdRTb5jwSu0+Tc2VGpeyzFuw6jGayyHdfYalfFYnJTyWnbNtbiyfmQVkCs8oumDXj6LmuGU2rvdMO/HfwFRoTqmSih4wVekTHVx+Ecf6H1G84RxwWAu2rdOBwqwOeMinhwyx4+WbyT1pw8H06zoIxHv+EBIyeUfzWjnKd/8vB8bkFdnY54xIIntsyUAoSxjdiW6/jglF5lMH9zM2c4W0+G10PmP7N1n9QWrkp4OEOo9hZqPKleoMda5eeUogcRQ8n7bMHfR2A7L/JgZyJF0ehtVa9dFY6KJ9VKZGiNDnG0edUEwAquHLsCGhxID87PYCigH6xU3z2vITpETUDu2QPy5nsbxV3wig3gTY2yMPLBd+f2Ti6yWoZTEWC0k9h2+3SGC571ISMpu6mRHpkpxrBf4KwMaUz2gNfDBfgXjOx1H5W5bSd/B6wlwiHM2v47PcjJhPGsMvQq2p8TW4u5Fw7taTYqvlyJcZQ0692YLgOaw7KSsQaZ6lFS04jYvXvlYqNCdXtR+awdNhQWAZehrbVZT7ZgCMgojVijzsNLKDc7eQTpOoJy2pRjmSQ4782Bw2Vt7CyDAFzX3WOLX/xJsl2pnQQvJJ+M49PvaxAsVrophZKQagXgjJJuvkpV1v70rneS+m3Z1ATfQdaZZ7vr/hdoUqClS5n3yE8LQsAQkTY/4Mz7pH6rgLFBDBi69iO3EbquZbuy6c+WzDq3IOvFLA6Rgg8VekWiuj9Vwo1zfiDwNwnvqsFuOJI4CR96F3UNm9UQc/ynjfU7MEasflXzUyIbZIjxfzSxKtjafGzDqu7RGB7n8fZbAkHm7RIsuH6ESVMYZ+1E9MdWjS0+D9ZNxtdFgNl5pFFTNn"),Da=new Float32Array(1),Uu=new Uint32Array(Da.buffer),Gi=i=>(Da[0]=i,Uu[0]),Ta=i=>{let t=Hi[512+i]*3;return new g(sr[t],sr[t+1],sr[t+2])};function rr(i){let t=Gi(i.x+32768)&65535,e=Gi(i.y+32768)&65535,n=Gi(i.z+32768)&65535,s=t>>8,r=e>>8,a=n>>8,o=(t&255)/256,l=Hi[s]+r&255,c=Hi[s+1&255]+r&255,u=(v,x)=>Hi[256+(v+x&255)]+a&255,h=u(l,0),f=u(l,1),d=u(c,0),p=u(c,1),m=(v,x,y)=>Ta(v+y&255).lerp(Ta(x+y&255),o),_=(e&255)/256;return m(h,d,0).lerp(m(f,p,0),_).lerp(m(h,d,1).lerp(m(f,p,1),_),(n&255)/256)}function Bu(i){let t=rr(i),e=i.clone().add(new g(43.256,-67.89,1338.2)),n=rr(e),s=rr(e.add(new g(-129.856,-967.23,2338.98)));return new g(s.y-n.z,t.z-s.x,n.x-t.y)}function zu(i,t,e){let n=Gi(e)|0,s=Math.floor(i.x),r=Math.floor(i.y),a=Math.floor(i.z),o=new g,l=1/0;for(let c=-1;c<=1;c++)for(let u=-1;u<=1;u++)for(let h=-1;h<=1;h++){let f=Math.imul(s+c+(r+u<<10)+(a+h<<20)|0,3432918353)&2147483647;f=Math.imul(Ji(f,15),461845907)&2147483647^n,f=Math.imul((f>>19|f<<13)&2147483647,78818869),f^=f>>16;let d=(f&255)/255*t+c-(i.x-s),p=(f>>8&255)/255*t+u-(i.y-r),m=(f>>16&255)/255*t+h-(i.z-a),_=d*d+p*p+m*m;_<l&&(l=_,o.set(d,p,m))}return o}var cr=class i{constructor(t){this.pos=new g,this.prev=new g,this.vel=new g,this.force=new g,this.age=0,this.life=t.life,this.alpha=t.alpha,this.alpha2=1,this.color=t.color.clone(),this.radius=t.radius,this.trail=.1,this.rot=new g(0,0,t.roll),this.rotSpeed=new g(0,0,t.rollSpeed),this.normal=new g(0,0,1),this.seq=t.seq,this.seq2=0,this.created=0,this.forceScale=1,this.extra1=0,this.extra2=0,this.s=[0,0,0],this.sv=new g,this.sv2=new g,this.hbo=new g,this.id=0,this.uid=0,this.index=0,this.dead=!1,this.initial=null,this.bone=null,this.surface=null,this.snap=-1,this.snapFrom=null,this.orient=null}get nage(){return this.age/Math.max(1e-4,this.life)}getS(t){switch(t){case S.LifeDuration:return this.life;case S.Radius:return this.radius;case S.Roll:return this.rot.z;case S.RollSpeed:return this.rotSpeed.z;case S.Alpha:return this.alpha;case S.CreationTime:return this.created;case S.SequenceNumber:return this.seq;case S.TrailLength:return this.trail;case S.ParticleId:return this.id;case S.Yaw:return this.rot.x;case S.SecondSequenceNumber:return this.seq2;case S.AlphaAlternate:return this.alpha2;case S.ScratchFloat:return this.s[0];case S.ScratchFloat1:return this.s[1];case S.ScratchFloat2:return this.s[2];case S.Pitch:return this.rot.y;case S.ForceScale:return this.forceScale;case S.ShaderExtraData1:return this.extra1;case S.ShaderExtraData2:return this.extra2;default:return 0}}setS(t,e){switch(t){case S.LifeDuration:this.life=e;break;case S.Radius:this.radius=e;break;case S.Roll:this.rot.z=e;break;case S.RollSpeed:this.rotSpeed.z=e;break;case S.Alpha:this.alpha=e;break;case S.CreationTime:this.created=e;break;case S.SequenceNumber:this.seq=Math.round(e);break;case S.TrailLength:this.trail=e;break;case S.Yaw:this.rot.x=e;break;case S.SecondSequenceNumber:this.seq2=Math.round(e);break;case S.AlphaAlternate:this.alpha2=e;break;case S.ScratchFloat:this.s[0]=e;break;case S.ScratchFloat1:this.s[1]=e;break;case S.ScratchFloat2:this.s[2]=e;break;case S.Pitch:this.rot.y=e;break;case S.ForceScale:this.forceScale=e;break;case S.ShaderExtraData1:this.extra1=e;break;case S.ShaderExtraData2:this.extra2=e;break}}getV(t){switch(t){case S.Position:return this.pos;case S.PositionPrevious:return this.prev;case S.Color:return this.color;case S.Normal:return this.normal;case S.ScratchVector:return this.sv;case S.ScratchVector2:return this.sv2;case S.HitboxOffsetPosition:return this.hbo;default:return new g}}setV(t,e){let n=this.getV(t);t===S.Normal&&e.lengthSq()===0||n.copy(e)}initS(t){return this.initial?this.initial.getS(t):this.getS(t)}initV(t){return this.initial?this.initial.getV(t):this.getV(t)}snapshot(){let t=Object.assign(Object.create(i.prototype),this);return t.pos=this.pos.clone(),t.prev=this.prev.clone(),t.color=this.color.clone(),t.normal=this.normal.clone(),t.rot=this.rot.clone(),t.rotSpeed=this.rotSpeed.clone(),t.hbo=this.hbo.clone(),t.initial=null,t}};function yt(i,t,e,n,s=0){switch(n){case"PARTICLE_SET_SCALE_INITIAL_VALUE":return i.initS(t)*e;case"PARTICLE_SET_ADD_TO_INITIAL_VALUE":return i.initS(t)+e;case"PARTICLE_SET_SCALE_CURRENT_VALUE":return i.getS(t)*e;case"PARTICLE_SET_ADD_TO_CURRENT_VALUE":return i.getS(t)+e;case"PARTICLE_SET_RAMP_CURRENT_VALUE":return i.getS(t)+e*s;default:return e}}function zn(i,t,e,n,s=0,r=!1){let a=i.getV(t).clone(),o=r?a:i.initV(t).clone();switch(n){case"PARTICLE_SET_SCALE_INITIAL_VALUE":return o.multiply(e);case"PARTICLE_SET_ADD_TO_INITIAL_VALUE":return o.add(e);case"PARTICLE_SET_SCALE_CURRENT_VALUE":return a.multiply(e);case"PARTICLE_SET_ADD_TO_CURRENT_VALUE":return a.add(e);case"PARTICLE_SET_RAMP_CURRENT_VALUE":return a.addScaledVector(e,s);default:return e.clone()}}var ur=new Set([S.Position,S.PositionPrevious,S.Color,S.HitboxOffsetPosition,S.ScratchVector,S.Normal,S.GlowRgb,S.ScratchVector2]);function A(i,t=0){if(i==null)return()=>t;if(typeof i=="number")return()=>i;if(typeof i!="object")return()=>t;let e=Vu(i);switch(i.m_nType){case"PF_TYPE_LITERAL":{let n=i.m_flLiteralValue??0;return()=>n}case"PF_TYPE_RANDOM_UNIFORM":case"PF_TYPE_RANDOM_BIASED":{let n=i.m_flRandomMin??0,s=i.m_flRandomMax??0,r=i.m_nRandomMode==="PF_RANDOM_MODE_VARYING",a=A.salt=(A.salt||0)+1,o=i.m_nType==="PF_TYPE_RANDOM_BIASED",l=i.m_flBiasParameter??0,c=i.m_nBiasType||"PF_BIAS_TYPE_STANDARD",u=i.m_bHasRandomSignFlip;return h=>{let f=r||!h?z():J(h.uid+h.sys.seed,a);o&&(f=Lu(f,l,c));let d=C(n,s,f);return u&&(r||!h?z():J(h.uid+h.sys.seed,a+37))<.5?-d:d}}case"PF_TYPE_PARTICLE_FLOAT":case"PF_TYPE_PARTICLE_INITIAL_FLOAT":{let n=N(i.m_nScalarAttribute,S.Radius);return s=>e(s?s.getS(n):0)}case"PF_TYPE_PARTICLE_AGE":return n=>e(n?n.age:0);case"PF_TYPE_PARTICLE_AGE_NORMALIZED":return n=>e(n?n.nage:0);case"PF_TYPE_COLLECTION_AGE":return(n,s)=>e(s?s.age:0);case"PF_TYPE_CONTROL_POINT_COMPONENT":{let n=i.m_nControlPoint??0,s=i.m_nVectorComponent??0;return(r,a)=>e(a?a.cp(n).pos.getComponent(Math.min(2,s)):0)}case"PF_TYPE_PARTICLE_NUMBER":return n=>e(n?n.uid:0);default:return()=>i.m_flLiteralValue??t}}function Vu(i){switch(i.m_nMapType){case"PF_MAP_TYPE_MULT":{let t=i.m_flMultFactor??0;return e=>e*t}case"PF_MAP_TYPE_REMAP":{let[t,e,n,s]=[i.m_flInput0??0,i.m_flInput1??0,i.m_flOutput0??0,i.m_flOutput1??0];return t>e&&([t,e,n,s]=[e,t,s,n]),r=>t===e?r>=e?s:n:_t(r,t,e,n,s)}case"PF_MAP_TYPE_CURVE":return ku(i.m_Curve,i.m_nInputMode==="PF_INPUT_MODE_LOOPED");default:return t=>t}}function ku(i,t){let e=i?.m_spline||[];if(!e.length)return a=>a;let n=i.m_vDomainMins?.[0]??0,s=i.m_vDomainMaxs?.[0]??0,r=s-n;return a=>{if(t&&r>0&&(a=n+((a-n)%r+r)%r),a<=e[0].x)return e[0].y;let o=e[e.length-1];if(a>=o.x)return o.y;let l=0;for(;e[l+1].x<a;)l++;let c=e[l],u=e[l+1],h=u.x-c.x;if(h<=0)return u.y;let f=(a-c.x)/h,d=f*f,p=d*f;return(2*p-3*d+1)*c.y+(p-2*d+f)*h*(c.m_flSlopeOutgoing??0)+(-2*p+3*d)*u.y+(p-d)*h*(u.m_flSlopeIncoming??0)}}function Y(i,t=[0,0,0]){if(i==null){let e=U(t);return()=>e}if(Array.isArray(i)){let e=U(i);return()=>e}switch(i.m_nType){case"PVEC_TYPE_LITERAL":{let e=U(i.m_vLiteralValue);return()=>e}case"PVEC_TYPE_PARTICLE_VECTOR":case"PVEC_TYPE_PARTICLE_INITIAL_VECTOR":{let e=N(i.m_nVectorAttribute,S.Position),n=U(i.m_vVectorAttributeScale,[1,1,1]),s=i.m_nType==="PVEC_TYPE_PARTICLE_INITIAL_VECTOR";return r=>r?(s&&r.initial?r.initial:r).getV(e).clone().multiply(n):new g}case"PVEC_TYPE_CP_VALUE":{let e=i.m_nControlPoint??0,n=U(i.m_vCPValueScale,[1,1,1]);return(s,r)=>r.cp(e).pos.clone().multiply(n)}case"PVEC_TYPE_CP_DELTA":{let e=i.m_nControlPoint??0,n=i.m_nDeltaControlPoint??0,s=U(i.m_vCPValueScale,[1,1,1]);return(r,a)=>a.cp(e).pos.clone().sub(a.cp(n).pos).multiply(s)}case"PVEC_TYPE_CP_RELATIVE_POSITION":{let e=i.m_nControlPoint??0,n=U(i.m_vCPRelativePosition);return(s,r)=>n.clone().applyMatrix4(r.cp(e).matrix())}case"PVEC_TYPE_CP_RELATIVE_DIR":{let e=i.m_nControlPoint??0,n=U(i.m_vCPRelativeDir,[1,0,0]);return(s,r)=>n.clone().applyQuaternion(r.cp(e).quat)}case"PVEC_TYPE_LITERAL_COLOR":{let e=i.m_LiteralColor||[255,255,255],n=new g(e[0]/255,e[1]/255,e[2]/255);return()=>n}case"PVEC_TYPE_RANDOM_UNIFORM":case"PVEC_TYPE_RANDOM_UNIFORM_OFFSET":{let e=U(i.m_vRandomMin),n=U(i.m_vRandomMax),s=i.m_nType==="PVEC_TYPE_RANDOM_UNIFORM_OFFSET"?U(i.m_vLiteralValue):new g,r=A.salt=(A.salt||0)+3;return a=>{let o=l=>a?J(a.uid+a.sys.seed,r+l):z();return new g(C(e.x,n.x,o(0)),C(e.y,n.y,o(1)),C(e.z,n.z,o(2))).add(s)}}case"PVEC_TYPE_FLOAT_COMPONENTS":{let e=A(i.m_FloatComponentX),n=A(i.m_FloatComponentY),s=A(i.m_FloatComponentZ);return(r,a)=>new g(e(r,a),n(r,a),s(r,a))}case"PVEC_TYPE_FLOAT_INTERP_CLAMPED":case"PVEC_TYPE_FLOAT_INTERP_OPEN":case"PVEC_TYPE_FLOAT_INTERP_GRADIENT":{let e=A(i.m_FloatInterp),n=i.m_flInterpInput0??0,s=i.m_flInterpInput1??1,r=U(i.m_vInterpOutput0),a=U(i.m_vInterpOutput1,[1,1,1]),o=(c,u)=>{let h=s===n?0:(e(c,u)-n)/(s-n);return i.m_nType==="PVEC_TYPE_FLOAT_INTERP_OPEN"?h:H(h)};if(i.m_nType!=="PVEC_TYPE_FLOAT_INTERP_GRADIENT")return(c,u)=>r.clone().lerp(a,o(c,u));let l=(i.m_Gradient?.m_Stops||[]).map(c=>({at:c.m_flPosition??0,c:new g(...(c.m_Color||[255,255,255]).slice(0,3)).divideScalar(255)})).sort((c,u)=>c.at-u.at);return l.length?(c,u)=>{let h=o(c,u);if(h<=l[0].at)return l[0].c.clone();for(let f=1;f<l.length;f++)if(h<=l[f].at){let d=l[f-1],p=l[f];return d.c.clone().lerp(p.c,p.at>d.at?(h-d.at)/(p.at-d.at):1)}return l[l.length-1].c.clone()}:()=>new g(1,1,1)}default:{let e=U(i.m_vLiteralValue,t);return()=>e}}}function it(i,t=0){let e=i&&typeof i=="object"?i.m_nControlPoint??t:t;return n=>n.cp(e).matrix()}var Hu=i=>i.m_nOpEndCapState==="PARTICLE_ENDCAP_ENDCAP_ON",Gu=i=>({PARTICLE_ENDCAP_ENDCAP_ON:!0,PARTICLE_ENDCAP_ENDCAP_OFF:!1})[i.m_nOpEndCapState]??null;function Wi(i){let t=i.m_flOpStartFadeInTime??0,e=i.m_flOpEndFadeInTime??0,n=i.m_flOpStartFadeOutTime??0,s=i.m_flOpEndFadeOutTime??0,r=i.m_flOpFadeOscillatePeriod??0,a=A(i.m_flOpStrength,1),o=!t&&!e&&!n&&!s,l=Math.max(e,t),c=Math.max(n,l),u=Math.max(s,c);return h=>{let f=a(null,h);if(o||f<=0)return f;let d=h.age;if(r>0&&(d=d/r%1),t>d||s>0&&s<d)return 0;let p=1;return l>d&&l>t&&(p=Math.min(p,(d-t)/(l-t))),d>c&&u>c&&(p=Math.min(p,(u-d)/(u-c))),Math.max(0,f)*p}}function Wu(i){let t=[S.Position,S.PositionPrevious];switch(i._class){case"C_INIT_InitFloat":return[N(i.m_nOutputField,S.Radius)];case"C_INIT_InitVec":return[N(i.m_nOutputField,S.Color)];case"C_INIT_RandomColor":return[N(i.m_nFieldOutput,S.Color)];case"C_INIT_RandomSequence":return[S.SequenceNumber];case"C_INIT_RandomYawFlip":return[S.Yaw];case"C_INIT_InitialVelocityNoise":return[S.PositionPrevious];case"C_INIT_NormalAlignToCP":return[S.Normal];case"C_INIT_RemapParticleCountToScalar":case"C_INIT_DistanceToCPInit":return[N(i.m_nFieldOutput,S.Radius)];case"C_INIT_CreationNoise":case"C_INIT_InheritFromParentParticles":case"C_INIT_RemapInitialCPDirectionToRotation":return[N(i.m_nFieldOutput,i._class==="C_INIT_CreationNoise"?S.Radius:S.Roll)];case"C_INIT_RemapCPOrientationToRotations":return[S.Roll,S.Yaw,S.Pitch];case"C_INIT_InitFromCPSnapshot":{let e=N(i.m_nAttributeToWrite??i.m_nAttributeToRead,S.Position);return e===S.Position?t:[e]}case"C_INIT_CreateSequentialPath":case"C_INIT_CreateSequentialPathV2":case"C_INIT_CreateAlongPath":return[...t,S.HitboxOffsetPosition];case"C_INIT_GlobalScale":return[...t,S.Radius,S.HitboxOffsetPosition];case"C_INIT_CreateFromCPs":return[...t,S.LifeDuration];case"C_INIT_SequenceLifeTime":return[S.LifeDuration];case"C_INIT_AgeNoise":return[S.CreationTime];case"C_INIT_VelocityFromCP":case"C_INIT_VelocityRadialRandom":return[S.PositionPrevious];case"C_INIT_RemapScalarToVector":case"C_INIT_RemapTransformToVector":return[N(i.m_nFieldOutput,S.Position),S.PositionPrevious];case"C_INIT_InitFloatCollection":return[N(i.m_nOutputField,S.Radius)];case"C_INIT_RandomVectorComponent":case"C_INIT_RemapInitialDirectionToTransformToVector":return[N(i.m_nFieldOutput,S.Position)];case"C_INIT_RemapInitialTransformDirectionToRotation":return[N(i.m_nFieldOutput,S.Yaw)];case"C_INIT_RemapTransformOrientationToRotations":return i.m_bWriteNormal?[S.Normal]:[S.Roll,S.Yaw,S.Pitch];default:return t}}var Vn={C_INIT_InitFloat(i){let t=N(i.m_nOutputField,S.Radius),e=A(i.m_InputValue),n=i.m_nSetMethod,s=A(i.m_InputStrength,1);return(r,a)=>{let o=e(r,a);sn.has(t)&&!/SCALE/.test(n||"")&&(o*=Math.PI/180);let l=yt(r,t,o,n);r.setS(t,C(r.getS(t),l,s(r,a)))}},C_INIT_InitVec(i){let t=N(i.m_nOutputField,S.Color),e=Y(i.m_InputValue);return(n,s)=>n.setV(t,e(n,s))},C_INIT_RandomColor(i){let t=i.m_ColorMin||[255,255,255],e=i.m_ColorMax||[255,255,255],n=N(i.m_nFieldOutput,S.Color);return s=>{let r=z();s.setV(n,new g(C(t[0],e[0],r)/255,C(t[1],e[1],r)/255,C(t[2],e[2],r)/255))}},C_INIT_CreateWithinSphere:i=>Ea(i,it(i.m_TransformInput,i.m_nControlPointNumber??0)),C_INIT_CreateWithinSphereTransform:i=>Ea(i,it(i.m_TransformInput,0)),C_INIT_InitialVelocityNoise(i){if(i.m_bDisableOperator)return null;let t=Y(i.m_vecOutputMin,[0,0,0]),e=Y(i.m_vecOutputMax,[1,1,1]),n=A(i.m_flNoiseScale,.1),s=A(i.m_flNoiseScaleLoc,.01),r=A(i.m_flOffset,0),a=i.m_bLocalSpace,o=it(i.m_TransformInput,i.m_nControlPointNumber??0);return(l,c)=>{let u=s(l,c),h=(l.created+r(l,c))*n(l,c),f=l.pos.clone().multiplyScalar(u).addScalar(h),d=[an(f),an(f.clone().add(new g(100000.5,300000.25,9000001))),an(f.clone().add(new g(110000.25,310000.75,91e5)))],p=t(l,c),m=e(l,c),_=new g(...[0,1,2].map(v=>d[v]*(m.getComponent(v)-p.getComponent(v))*.5+p.getComponent(v)+(m.getComponent(v)-p.getComponent(v))*.5));a&&_.applyMatrix3(new V().setFromMatrix4(o(c))),l.vel.add(_)}},C_INIT_RandomNamedModelSequence(i){let t=i.m_names||[];return e=>{t.length&&(e.seqName=t[Math.floor(z()*t.length)%t.length],e.seqStart=0)}},C_INIT_RandomSequence(i){let t=i.m_nSequenceMin??0,e=i.m_nSequenceMax??0;return n=>{n.seq=e>t?Math.min(t+Math.floor(z()*(e-t+1)),e):t}},C_INIT_RandomYawFlip(i){let t=i.m_flPercent??.5;return e=>{z()<t&&(e.rot.x+=Math.PI)}},C_INIT_RingWave(i){let t=A(i.m_flInitialRadius),e=A(i.m_flThickness),n=A(i.m_flParticlesPerOrbit,-1),s=A(i.m_flInitialSpeedMin),r=A(i.m_flInitialSpeedMax),a=i.m_bEvenDistribution,o=it(i.m_TransformInput,i.m_nControlPointNumber??0),l=A(i.m_flRoll),c=A(i.m_flPitch),u=A(i.m_flYaw),h=Math.PI/180,f=0,d=!!i.m_TransformInput,p=i.m_bXYVelocityOnly!==!1;return(m,_)=>{let v=Math.max(1,n(m,_)===-1?_.max:n(m,_)),x=a?(f=(f+1)%v)/v*Math.PI*2:z()*Math.PI*2,y=new g(Math.cos(x),Math.sin(x),0).multiplyScalar(t(m,_)).add(qi().v.multiplyScalar(e(m,_)));y.applyEuler(new lt(l(m,_)*h,c(m,_)*h,u(m,_)*h));let M=o(_),b=new g().setFromMatrixPosition(M);m.pos.copy(d?y.applyMatrix4(M):y.add(b));let T=m.pos.clone().sub(b);p&&(T.z=0),T.normalize(),m.vel.add(T.multiplyScalar(C(s(m,_),r(m,_),z())))}},C_INIT_PositionWarp(i){let t=Y(i.m_vecWarpMin,[1,1,1]),e=Y(i.m_vecWarpMax,[1,1,1]),n=i.m_nControlPointNumber??0,s=i.m_nScaleControlPointNumber??-1,r=i.m_flWarpTime??0,a=i.m_flWarpStartTime??0,o=i.m_bInvertWarp;return(l,c)=>{let u=t(l,c).clone(),h=e(l,c).clone();o&&([u,h]=[h,u]),s>=0&&(u.multiply(c.cp(s).pos),h.multiply(c.cp(s).pos));let f=r===0?new g(C(u.x,h.x,z()),C(u.y,h.y,z()),C(u.z,h.z,z())):u.lerp(h,H((l.created-a)/r)),d=c.cp(n).matrix(),p=d.clone().invert();l.pos.applyMatrix4(p).multiply(f).applyMatrix4(d)}},C_INIT_NormalAlignToCP(i){let t=it(i.m_transformInput,i.m_nControlPointNumber??0);return(e,n)=>e.normal.set(1,0,0).transformDirection(t(n))},C_INIT_RemapParticleCountToScalar(i){let t=i.m_nInputMin??0,e=i.m_nInputMax??1,n=i.m_flOutputMin??0,s=i.m_flOutputMax??1,r=N(i.m_nFieldOutput,S.Radius),a=i.m_bActiveRange,o=i.m_nSetMethod;return l=>{a&&(l.uid<t||l.uid>e)||l.setS(r,yt(l,r,_t(l.uid,t,e,n,s),o))}},C_INIT_DistanceToCPInit(i){let t=A(i.m_flInputMin),e=A(i.m_flInputMax,128),n=A(i.m_flOutputMin),s=A(i.m_flOutputMax,1),r=i.m_nStartCP??0,a=N(i.m_nFieldOutput,S.Radius),o=i.m_nSetMethod,l=i.m_bActiveRange;return(c,u)=>{let h=u.cp(r).pos.distanceTo(c.pos),f=t(c,u),d=e(c,u);l&&(h<f||h>d)||c.setS(a,yt(c,a,_t(h,f,d,n(c,u),s(c,u)),o))}},C_INIT_CreateFromParentParticles(i){let t=i.m_bRandomDistribution,e=i.m_flVelocityScale??0;return(n,s)=>{let r=s.parent?.sim?.particles;if(!r?.length)return;let a=r[t?Math.floor(z()*r.length):n.uid%r.length];n.pos.copy(a.pos),n.vel.copy(a.vel).multiplyScalar(e)}},C_INIT_InitSkinnedPositionFromCPSnapshot(i){let t=i.m_nSnapshotControlPointNumber??0,e=i.m_bRandom===!0;return(n,s)=>{let r=s.snapshot(t);if(!r||!r.count){n.dead=!0,s.sim.lib.unsupported.add("C_INIT_InitSkinnedPositionFromCPSnapshot: position snapshot unavailable");return}let a=e?Math.floor(z()*r.count):n.uid%r.count;n.snap=a,n.snapFrom=r,n.pos.copy(r.point(a)),n.prev.copy(n.pos)}},C_INIT_InitFromCPSnapshot(i){let t=i.m_nControlPointNumber??0,e=i.m_bRandom,n=N(i.m_nAttributeToRead,S.Position),s=N(i.m_nAttributeToWrite,n),r=Number.isInteger(i.m_nLocalSpaceCP)&&i.m_nLocalSpaceCP>=0?i.m_nLocalSpaceCP:-1,a={[S.Color]:"color",[S.Radius]:"radius",[S.Normal]:"normal",[S.Alpha]:"alpha"}[n];return(o,l)=>{let c=l.snapshot(t);if(!c)return;if(n!==S.Position){let f=a&&c.data[a];if(!f?.length)return;let d=f[o.snap>=0?o.snap%f.length:o.uid%f.length];Array.isArray(d)?o.setV(s,new g(...d)):o.setS(s,d);return}let u=e?Math.floor(z()*c.count):o.uid%c.count;if(o.snap=u,o.snapFrom=c,r>=0&&!c.rawData.skinning?.some(f=>f?.length)){o.pos.copy(new g(...c.rawData.position[u]).applyMatrix4(l.cp(r).matrix())),o.prev.copy(o.pos);return}o.pos.copy(c.point(u,l.cp(t).matrix())),o.prev.copy(o.pos),c.data.bone&&l.model&&(o.bone=l.model.bone(c.boneName()))}},C_INIT_CreateOnModel(i){return(t,e)=>{let n=e.model;if(!n)return;let s=n.surface?.();if(s){t.surface=s,t.pos.copy(s()),t.prev.copy(t.pos);return}let r=n.bones[Math.floor(z()*n.bones.length)];r&&(t.bone=r,t.pos.copy(n.bonePosition(r)).add(qi().v.multiplyScalar(4)))}}};function Ea(i,t){let e=A(i.m_fRadiusMin),n=A(i.m_fRadiusMax),s=A(i.m_fSpeedMin),r=A(i.m_fSpeedMax),a=i.m_fSpeedRandExp??1,o=Y(i.m_LocalCoordinateSystemSpeedMin),l=Y(i.m_LocalCoordinateSystemSpeedMax),c=U(i.m_vecDistanceBiasAbs),u=Y(i.m_vecDistanceBias,[1,1,1]),h=i.m_bLocalCoords;return(f,d)=>{let p=t(d),m=new g().setFromMatrixPosition(p),_=new V().setFromMatrix4(p),{v,fraction:x}=qi();c.x&&(v.x=Math.abs(v.x)),c.y&&(v.y=Math.abs(v.y)),c.z&&(v.z=Math.abs(v.z)),v.multiply(u(f,d)).normalize();let y=e(f,d),M=n(f,d),b=(M-y)*x+y,T=v.clone().multiplyScalar(b);f.pos.copy(h?T.applyMatrix3(_).add(m):m.clone().add(T));let w=Du(a,s(f,d),r(f,d)),E=o(f,d),R=l(f,d),P=new g(C(E.x,R.x,z()),C(E.y,R.y,z()),C(E.z,R.z,z())).applyMatrix3(_);f.vel.copy((h?v.clone().applyMatrix3(_):v).multiplyScalar(w)).add(P)}}var hr=0,Xu=i=>new Q().setFromEuler(new lt(i.z*Math.PI/180,i.x*Math.PI/180,i.y*Math.PI/180,"ZYX")),Na=(i,t,e)=>new Q().setFromEuler(new lt(e,i,t,"ZYX"));function qu(i,t,e){let n=e.cp(i?.m_nStartControlPointNumber??0).pos,s=e.cp(i?.m_nEndControlPointNumber??0).pos,r=i?.m_flMidPoint??.5,a=i?.m_flBulge??0,o=n.clone().lerp(s,t);if(a){let l=s.clone().sub(n),c=l.clone().cross(new g(0,0,1));c.lengthSq()<1e-6&&c.set(0,1,0),o.addScaledVector(c.normalize(),a*Math.sin(Math.PI*Math.min(1,t/Math.max(.001,r*2))))}return o}function Un(i,t,e=i?.m_nStartControlPointNumber??0,n=i?.m_nEndControlPointNumber??0){let s=t.cp(e).pos.clone().add(U(i?.m_vStartPointOffset)),r=t.cp(n).pos.clone().add(U(i?.m_vEndOffset)),a=i?.m_nMidControlPointNumber??-1,o=U(i?.m_vMidPointOffset);if(a>-1)return[s,t.cp(a).pos.clone().multiplyScalar(2).addScaledVector(s.clone().add(r),-.5).add(o),r];let l=s.clone().lerp(r,i?.m_flMidPoint??.5),c=i?.m_flBulge??0,u=i?.m_nBulgeControl??0;if(u){let h=Sr(t.cp(u===2?n:e)),f=r.clone().sub(s),d=f.length();l.addScaledVector(h,d>1e-6?d*c*(1-Math.abs(f.dot(h)/d)):0)}else l.add(new g(C(-c,c,J(t.seed,201)),C(-c,c,J(t.seed,202)),C(-c,c,J(t.seed,203))));return[s,l.add(o),r]}var Ie=([i,t,e],n)=>i.clone().lerp(t,n).lerp(t.clone().lerp(e,n),n),Nn=i=>Math.min(63,Math.max(0,i)),Sr=i=>new g(1,0,0).applyQuaternion(i.quat),Xt=i=>new g().setFromMatrixPosition(i),ar=i=>new g(C(-i,i,z()),C(-i,i,z()),C(-i,i,z())),fr=i=>i?new g(i[0]/255,i[1]/255,i[2]/255):new g(1,1,1),on=11920929e-14,or=(i,t)=>t<=0?0:t>=1?1:Fn(i,t);function Oa(i){let t=1-2*(i.y*i.y+i.z*i.z),e=2*(i.x*i.y+i.w*i.z),n=2*(i.x*i.z-i.w*i.y),s=Math.hypot(t,e);return s>.001?new g(Math.atan2(-n,s),Math.atan2(e,t),Math.atan2(2*(i.y*i.z+i.w*i.x),1-2*(i.x*i.x+i.y*i.y))):new g(Math.atan2(-n,s),Math.atan2(-2*(i.x*i.y-i.w*i.z),1-2*(i.x*i.x+i.z*i.z)),0)}var Yu=i=>{let t=Math.hypot(i.x,i.y);return t<=.001?new g(i.z>0?-Math.PI/2:Math.PI/2,0,0):new g(Math.atan2(-i.z,t),Math.atan2(i.y,i.x),0)},Zu=(i,t)=>{for(let e=i;e;e=e.parent)if(e.own.has(t)||e.attachmentPoints.has(t))return!0;return i.sim.root.cps.has(t)},On=(i,t)=>Zu(i,t)?i.cp(t).pos.clone():new g,Pe=(i,t,e)=>i.override(t,e,i.cp(t).quat);function Ju(i){for(let t of i.def.m_Renderers||[]){if(t.m_bDisableOperator)continue;let e=i.lib.textures?.[t.m_vecTexturesInput?.[0]?.m_hTexture||t.m_hTexture]?.sequences;if(e?.length)return e.map(n=>n.frames.reduce((s,r)=>s+r.time,0))}return null}Object.assign(Vn,{C_INIT_CreateSequentialPath(i){let t=i.m_PathParams,e=t?.m_nStartControlPointNumber??0,n=t?.m_nEndControlPointNumber??0,s=i.m_flNumToAssign??100,r=i.m_bLoop!==!1,a=i.m_bCPPairs,o=i.m_bSaveOffset,l=i.m_fMaxDistance??0,c=s<=1?0:1/(s-1),u=a&&n-e>1&&s>1,h=0,f=-1,d=a?e:0,p=u?(n-e)*c:c,m=u?(n-e)*c:0;return(_,v)=>{let x=e,y=n;a&&((Math.trunc(d)>n||Math.trunc(d)<e)&&(r?d=e:(m=-m,p=-p,f=-f,d+=2*m,h+=2*p)),x=Math.trunc(d),y=x===n?x:x+1),(h>1.0000001||h<0)&&(r||a?h+=f:(p=-p,f=-f,h+=2*p)),_.pos.copy(Ie(Un(t,v,x,y),h)).add(ar(l)),_.prev.copy(_.pos),_.pathT=h,o&&_.hbo.set(h,x,y),h+=p,d+=m}},C_INIT_CreateSequentialPathV2(i){let t=i.m_PathParams,e=t?.m_nStartControlPointNumber??0,n=t?.m_nEndControlPointNumber??0,s=A(i.m_fMaxDistance),r=A(i.m_flNumToAssign,100),a=i.m_bLoop!==!1,o=i.m_bSaveOffset,l=n>=e?1:-1,c=i.m_bCPPairs?Math.abs(n-e):1,u=i.m_bCPPairs&&c>1,h=0,f=0,d=NaN;return(p,m)=>{let _=r(null,m);_!==d&&(d=_,f=_>1?1/(_-1):0,u&&(f*=c));let v=m.cp(e).pos,x=m.cp(n).pos,y=!(u&&a)||Math.max(Math.abs(v.x-x.x),Math.abs(v.y-x.y),Math.abs(v.z-x.z))>.001,M=h,b=e,T=n;u&&(b=e+Math.trunc(M)*l,T=b+l,M-=Math.trunc(M),l*(l+b-n)>=1&&(T=n,b=n-l,M=1)),p.pos.copy(Ie(Un(t,m,b,T),M)),o&&p.hbo.set(M,b,T),p.pos.add(ar(s(p,m))),p.prev.copy(p.pos);let w=h;if(h+=f,f>0&&(Math.abs(h-c)<1e-5?h=c:Math.abs(h)<1e-5&&(h=0)),h>c||h<0){let E=f<=0?-h:h-c;a?h=y&&w===c?0:E:(f>=0&&(E=c-E),h=E,f=-f)}}},C_INIT_CreateAlongPath(i){let t=i.m_PathParams,e=t?.m_nStartControlPointNumber??0,n=t?.m_nEndControlPointNumber??0,s=i.m_bUseRandomCPs,r=i.m_bSaveOffset,a=A(i.m_fMaxDistance??i.m_flMaxDistance),o=i.m_fT===void 0?null:typeof i.m_fT=="object"&&!i.m_fT.m_nType?A({m_flRandomMin:0,m_flRandomMax:1,m_nRandomMode:"PF_RANDOM_MODE_VARYING",...i.m_fT,m_nType:"PF_TYPE_RANDOM_UNIFORM"}):A(i.m_fT,0);return(l,c)=>{let u=e,h=n;s&&(h=e+1+Math.trunc(z()*(n-e)),u=h-1);let f=Un(t,c,u,h),d=o?o(l,c):z();l.pos.copy(Ie(f,d)).add(ar(a(l,c))),r&&l.hbo.set(d,u,h)}},C_INIT_SequenceLifeTime(i){let t=i.m_flFramerate??30,e;return(n,s)=>{if(e===void 0&&(e=Ju(s.sim)),!t||!e)return;let r=e[n.seq]??0;n.life=r>0?r/t:1}},C_INIT_RemapScalarToVector(i){let t=N(i.m_nFieldInput,S.CreationTime),e=N(i.m_nFieldOutput,S.Position),n=i.m_flInputMin??0,s=i.m_flInputMax??1,r=U(i.m_vecOutputMin),a=U(i.m_vecOutputMax,[1,1,1]),o=i.m_flStartTime??-1,l=i.m_flEndTime??-1,c=i.m_nSetMethod,u=i.m_nControlPointNumber??0,h=i.m_bLocalCoords!==!1,f=i.m_flRemapBias??.5;return(d,p)=>{if(!ur.has(e)||o>=0&&l>=0&&(d.created<o||d.created>l))return;let m=H(wt(d.getS(t),n,s));f!==.5&&f>0&&(m=Math.pow(m,Math.log(f)/Math.log(.5)));let _=r.clone().lerp(a,m);h&&(e===S.Position||e===S.PositionPrevious||e===S.HitboxOffsetPosition)?_.applyMatrix4(p.cp(u).matrix()):h&&(e===S.Normal||e===S.ScratchVector||e===S.ScratchVector2)&&_.applyQuaternion(p.cp(u).quat),d.setV(e,zn(d,e,_,c,p.sim.dt,!0))}},C_INIT_AgeNoise(i){let t=i.m_bAbsVal,e=i.m_bAbsValInv,n=i.m_flOffset??0,s=i.m_flAgeMin??0,r=i.m_flAgeMax??1,a=i.m_flNoiseScale??1,o=i.m_flNoiseScaleLoc??1,l=U(i.m_vecOffsetLoc);return c=>{let u=c.pos.clone().add(l).multiplyScalar(o).addScalar((c.created+n)*a),h=Fu(u.x,u.y,u.z),f=t?1:.5,d=t?Math.abs(h):h;e&&(d=1-d);let p=H(s+(1-f)*(r-s)+f*(r-s)*d)*c.life;c.age+=p,c.created-=p}},C_INIT_VelocityFromCP(i){let t=!i.m_velocityInput&&i.m_nControlPoint!==void 0,e=i.m_nControlPoint??0,n=i.m_nControlPointCompare??-1,s=i.m_nControlPointLocal??-1,r=t?(u,h)=>n>=0&&n<=63?h.cp(e).pos.clone().sub(h.cp(n).pos):h.cp(e).pos.clone():Y(i.m_velocityInput??{m_nType:"PVEC_TYPE_CP_VALUE",m_nControlPoint:0}),a=i.m_transformInput,o=a&&a.m_nType!=="PT_TYPE_INVALID"?it(a):t&&s>=0?it(null,s):null,l=i.m_flVelocityScale??1,c=i.m_bDirectionOnly;return(u,h)=>{let f=r(u,h).clone();c&&f.normalize(),f.multiplyScalar(l),o&&f.applyMatrix3(new V().setFromMatrix4(o(h))),u.vel.add(f)}},C_INIT_VelocityRadialRandom(i){let t=Y(i.m_vecLocalCoordinateSystemSpeedScale,[1,1,1]),e=A(i.m_fSpeedMin),n=A(i.m_fSpeedMax),s=i.m_nControlPointNumber??0,r=i.m_bIgnoreDelta;return(a,o)=>{let l=C(e(a,o),n(a,o),z());r&&o.sim.dt>0&&(l/=o.sim.dt),a.vel.add(a.pos.clone().sub(o.cp(s).pos).normalize().multiplyScalar(l).multiply(t(a,o)))}},C_INIT_GlobalScale(i){let t=i.m_flScale??1,e=i.m_nScaleControlPointNumber??-1,n=i.m_nControlPointNumber??0,s=i.m_bScaleRadius!==!1,r=i.m_bScalePosition!==!1,a=i.m_bScaleVelocity!==!1;return(o,l)=>{let c=t;if(e>=0){let u=On(l,e).x;if(u===0)return;c*=u}if(c!==1){if(s&&(o.radius*=c),r){let u=l.cp(n).pos;o.pos.sub(u).multiplyScalar(c).add(u)}a&&o.vel.multiplyScalar(c)}}},C_INIT_CreateFromCPs(i){let t=i.m_nIncrement??1,e=i.m_nMinCP??0,n=A(i.m_nDynamicCPCount,-1);return(s,r)=>{let a=r.sim.version<2?63:i.m_nMaxCP??0,o=Math.trunc(n(s,r)),l=Math.trunc((a-e)/t)+1,c=Math.max(1,o>0?o:t<=0||a<e?1:l),u=s.uid%c,h=e+u*Math.max(1,t);h>a&&(h=t>0&&a>=e?e+u%l*t:e),s.pos.copy(r.cp(h).pos),s.vel.set(0,0,0)}},C_INIT_InitFloatCollection(i){let t=N(i.m_nOutputField,S.Radius),e=A(i.m_InputValue);return(n,s)=>n.setS(t,e(null,s))},C_INIT_RemapTransformToVector(i){let t=N(i.m_nFieldOutput,S.Position),e=U(i.m_vInputMin),n=U(i.m_vInputMax),s=U(i.m_vOutputMin),r=U(i.m_vOutputMax),a=it(i.m_TransformInput,0),o=(i.m_LocalSpaceTransform?.m_nType??"PT_TYPE_INVALID")!=="PT_TYPE_INVALID"?it(i.m_LocalSpaceTransform,0):null,l=i.m_flStartTime??-1,c=i.m_flEndTime??-1,u=i.m_nSetMethod,h=i.m_bOffset,f=i.m_bAccelerate,d=i.m_flRemapBias??.5,p=new Set([S.Color,S.Alpha,S.AlphaAlternate,S.GlowRgb,S.GlowAlpha]);return(m,_)=>{if(l!==-1&&c!==-1&&(m.created<l||m.created>=c))return;let v=Xt(a(_)),x=s.clone(),y=r.clone();if(o){let T=new Q().setFromRotationMatrix(o(_));x.applyQuaternion(T),y.applyQuaternion(T)}let M=new g(...[0,1,2].map(T=>_t(v.getComponent(T),e.getComponent(T),n.getComponent(T),x.getComponent(T),y.getComponent(T))));d!==.5&&M.set(or(H(M.x),d),or(H(M.y),d),or(H(M.z),d)),M=zn(m,t,M,u,_.sim.dt,!0);let b=_.sim.dt;p.has(t)?m.setV(t,M.clampScalar(0,1)):f&&!h?m.setV(t,M.multiplyScalar(b)):h?(M.add(m.getV(t)),m.prev.add(M),m.setV(t,f?M.multiplyScalar(1+b):M)):m.setV(t,M)}},C_INIT_RandomVectorComponent(i){let t=N(i.m_nFieldOutput,S.Position),e=i.m_flMin??0,n=i.m_flMax??0,s=Math.min(2,Math.max(0,i.m_nComponent??0));return r=>{let a=r.getV(t).clone();s>=0&&s<=2&&a.setComponent(s,C(e,n,z())),r.setV(t,a)}},C_INIT_RemapInitialDirectionToTransformToVector(i){let t=it(i.m_TransformInput,0),e=N(i.m_nFieldOutput,S.Position),n=i.m_flScale??1,s=i.m_bNormalize,r=U(i.m_vecOffsetAxis),a=(i.m_flOffsetRot??0)*Math.PI/180,o=Math.sin(a),l=Math.cos(a),c=1-l,u=[new g((1-r.x*r.x)*l+r.x*r.x,r.x*r.y*c-r.z*o,r.x*r.z*c+r.y*o),new g(r.y*r.x*c+r.z*o,(1-r.y*r.y)*l+r.y*r.y,r.y*r.z*c-r.x*o),new g(r.x*r.z*c-r.y*o,r.y*r.z*c+r.x*o,(1-r.z*r.z)*l+r.z*r.z)];return(h,f)=>{let d=h.pos.clone().sub(Xt(t(f))),p=new g(d.dot(u[0]),d.dot(u[1]),d.dot(u[2]));s&&(p.z+=on,p.normalize()),h.setV(e,p.multiplyScalar(n))}},C_INIT_RemapInitialTransformDirectionToRotation(i){let t=it(i.m_TransformInput,0),e=N(i.m_nFieldOutput,S.Yaw),n=(i.m_flOffsetRot??0)*Math.PI/180,s=Math.min(2,Math.max(0,i.m_nComponent??1));return(r,a)=>{let o=new Q().setFromRotationMatrix(t(a)),l=new g(1,0,0).applyQuaternion(o),c=a.sim.version;r.setS(e,c>=7?n-(s>=0&&s<=2?Oa(o).getComponent(s):0):n+Math.atan2(l.y,l.x)+(c<4?Math.PI:0))}},C_INIT_RemapTransformOrientationToRotations(i){let t=Ct.C_OP_RemapTransformOrientationToRotations(i);return(e,n)=>t([e],0,n,1)},C_INIT_RandomSecondSequence(i){let t=i.m_nSequenceMin??0,e=i.m_nSequenceMax??0;return n=>{n.seq2=t+Math.floor(z()*(e-t+1))}},C_INIT_RemapCPtoVector(i){let t=Ct.C_OP_RemapCPtoVector(i),e=Wi(i);return(n,s)=>t([n],0,s,e(s))},C_INIT_CreateWithinBox(i){let t=Y(i.m_vecMin),e=Y(i.m_vecMax),n=i.m_nControlPointNumber??0,s=i.m_bLocalSpace;return(r,a)=>{let o=t(r,a),l=e(r,a),c=new g(C(o.x,l.x,z()),C(o.y,l.y,z()),C(o.z,l.z,z()));s&&c.applyQuaternion(a.cp(n).quat),r.pos.copy(a.cp(n).pos).add(c),r.prev.copy(r.pos)}},C_INIT_InheritVelocity:()=>()=>{},C_INIT_InitFromParentKilled(i){return Vn.C_INIT_CreateFromParentParticles({m_bRandomDistribution:!0})},C_INIT_CreateInEpitrochoid(i){let t=i.m_nComponent1??0,e=i.m_nComponent2??1,n=it(i.m_TransformInput,i.m_nControlPointNumber??0),s=A(i.m_flParticleDensity,.1),r=A(i.m_flOffset,4),a=A(i.m_flRadius1,40),o=A(i.m_flRadius2,24),l=i.m_bUseCount,c=i.m_bUseLocalCoords,u=i.m_bOffsetExistingPos;return(h,f)=>{let d=a(h,f),p=o(h,f)||1,m=r(h,f),_=l?h.uid*s(h,f):z()*Math.PI*2*Math.max(1,Math.abs(p)),v=new g;t>=0&&t<=2&&v.setComponent(t,(d+p)*Math.cos(_)-m*Math.cos((d+p)/p*_)),e>=0&&e<=2&&v.setComponent(e,(d+p)*Math.sin(_)-m*Math.sin((d+p)/p*_));let x=n(f);c&&v.applyMatrix3(new V().setFromMatrix4(x)),u?h.pos.add(v):h.pos.setFromMatrixPosition(x).add(v),h.prev.copy(h.pos)}},C_INIT_CreateSpiralSphere(i){let t=i.m_nControlPointNumber??0,e=Math.max(1,i.m_nDensity??1),n=i.m_flInitialRadius??1,s=i.m_flInitialSpeedMin??0,r=i.m_flInitialSpeedMax??0;return(a,o)=>{let l=a.uid%e,c=1-2*(l+.5)/e,u=Math.sqrt(Math.max(0,1-c*c)),h=Math.PI*(1+Math.sqrt(5))*l,f=new g(u*Math.cos(h),u*Math.sin(h),c);a.pos.copy(o.cp(t).pos).addScaledVector(f,n),a.prev.copy(a.pos),a.vel.addScaledVector(f,C(s,r,z()))}},C_INIT_CreateOnModelAtHeight(i){let t=i.m_nHeightCP??i.m_nControlPointNumber??0,e=A(i.m_flDesiredHeight,0),n=String(i.m_HitboxSetName??"default").toLowerCase(),s=Y(i.m_vecHitBoxScale,[1,1,1]),r=i.m_bForceZ!==!1;return(a,o)=>{let l=o.model;if(!l)return;let c=l.hitboxes?.[n];if(c?.length){let u=c[Math.floor(z()*c.length)],h=s(a,o),f=new g;for(let d=0;d<3;d++){let p=(u.min[d]+u.max[d])/2,m=(u.max[d]-u.min[d])/2*h.getComponent(d);f.setComponent(d,p+(z()*2-1)*m)}a.pos.copy(l.boneLocal(u.bone,f))}else{if(!l.bones?.length)return;a.pos.copy(l.bonePosition(l.bones[Math.floor(z()*l.bones.length)]))}r&&(a.pos.z=o.cp(t).pos.z+e(a,o)),a.prev.copy(a.pos)}},C_INIT_SetRigidAttachment(i){let t=i.m_nControlPointNumber??0,e=i.m_bLocalSpace!==!1;return(n,s)=>{n.rigid=e?n.pos.clone().applyMatrix4(s.cp(t).matrix().invert()):n.pos.clone().sub(s.cp(t).pos)}},C_INIT_RadiusFromCPObject:()=>i=>{i.radius=1},C_INIT_PositionPlaceOnGround(i){let t=A(i.m_flOffset);return(e,n)=>{e.pos.z=hr+t(e,n),e.prev.z=e.pos.z}},C_INIT_CreationNoise(i){let t=N(i.m_nFieldOutput,S.Radius),e=i.m_flOutputMin??0,n=i.m_flOutputMax??1,s=i.m_flNoiseScale??.1,r=i.m_flNoiseScaleLoc??.001,a=i.m_bAbsVal,o=i.m_bAbsValInv,l=i.m_flOffset??0;return c=>{let u=Zi(c.pos.x*r+(c.created+l)*s,c.pos.y*r,c.pos.z*r);a||o?(u=Math.abs(u),o&&(u=1-u)):u=(u+1)/2;let h=C(e,n,H(u));sn.has(t)&&(h*=Math.PI/180),c.setS(t,h)}},C_INIT_VelocityRandom(i){let t=A(i.m_fSpeedMin),e=A(i.m_fSpeedMax),n=Y(i.m_LocalCoordinateSystemSpeedMin),s=Y(i.m_LocalCoordinateSystemSpeedMax),r=it(i.m_TransformInput,i.m_nControlPointNumber??0);return(a,o)=>{let l=new V().setFromMatrix4(r(o)),c=n(a,o),u=s(a,o),h=qi().v.multiplyScalar(C(t(a,o),e(a,o),z())).add(new g(C(c.x,u.x,z()),C(c.y,u.y,z()),C(c.z,u.z,z())).applyMatrix3(l));a.vel.add(h),a.prev.addScaledVector(h,-(o.prevDt||o.sim.maxStep))}},C_INIT_RemapInitialCPDirectionToRotation(i){let t=i.m_nCP??0,e=N(i.m_nFieldOutput,S.Roll),n=(i.m_flOffsetRot??0)*Math.PI/180,s=i.m_nComponent??0;return(r,a)=>{let o=new g(...[[1,0,0],[0,1,0],[0,0,1]][s]).applyQuaternion(a.cp(t).quat);r.setS(e,Math.atan2(o.y,o.x)+n)}},C_INIT_NormalOffset(i){let t=U(i.m_OffsetMin),e=U(i.m_OffsetMax),n=i.m_bLocalCoords,s=i.m_nControlPointNumber??0,r=i.m_bNormalize;return(a,o)=>{let l=new g(C(t.x,e.x,z()),C(t.y,e.y,z()),C(t.z,e.z,z()));n&&l.applyQuaternion(o.cp(s).quat),a.normal.add(l),r&&a.normal.normalize()}},C_INIT_RemapCPOrientationToRotations(i){let t=Ct.C_OP_RemapCPOrientationToRotations(i);return(e,n)=>t([e],0,n,1)},C_INIT_InheritFromParentParticles(i){let t=N(i.m_nFieldOutput,S.Color),e=i.m_flScale??1,n=i.m_bRandomDistribution,s=i.m_nIncrement??1;return(r,a)=>{let o=a.parent?.sim?.particles;if(!o?.length)return;let l=o[n?Math.floor(z()*o.length):r.uid*s%o.length];t===S.Position||t===S.Color||t===S.Normal?r.setV(t,l.getV(t).clone().multiplyScalar(t===S.Position?1:e)):r.setS(t,l.getS(t)*e)}}});Vn.C_INIT_PositionOffset=i=>{let t=Y(i.m_OffsetMin),e=Y(i.m_OffsetMax),n=i.m_bLocalCoords,s=i.m_bProportional,r=it(i.m_TransformInput,i.m_nControlPointNumber??0);return(a,o)=>{let l=t(a,o),c=e(a,o),u=new g(C(l.x,c.x,z()),C(l.y,c.y,z()),C(l.z,c.z,z()));s&&u.multiplyScalar(a.radius),n&&u.applyMatrix3(new V().setFromMatrix4(r(o))),a.pos.add(u)}};function Xi(i){let t=i.clone().normalize(),e;Math.abs(t.x)<1e-6&&Math.abs(t.y)<1e-6?e=new g(0,-1,0):e=t.clone().cross(new g(0,0,1)).normalize();let n=e.clone().cross(t),s=e.clone().negate();return new Q().setFromRotationMatrix(new X().makeBasis(t,s,n))}var Ct={C_OP_Decay:()=>i=>{for(let t of i)t.age>t.life&&(t.dead=!0)},C_OP_RadiusDecay(i){let t=i.m_flMinRadius??1;return e=>{for(let n of e)n.radius<t&&(n.dead=!0)}},C_OP_BasicMovement(i){let t=Y(i.m_Gravity),e=A(i.m_fDrag);return(n,s,r)=>{for(let c of r.sim.forces){if(!r.sim.runs(c))continue;let u=c.strength(r);u>0&&c.fn(n,s,r,u)}let a=t(null,r).clone().multiplyScalar(s*s),o=H(Math.min(e(null,r),.9999999)),l=Math.exp(Math.log(1-o)/(1/30)*s);r.prevDt>0&&(l*=s/r.prevDt);for(let c of n){let u=a.clone().add(c.force.clone().multiplyScalar(s*s)).multiplyScalar(c.forceScale).add(c.pos.clone().sub(c.prev).multiplyScalar(l));c.vel.copy(u).divideScalar(s),c.force.set(0,0,0),c.prev.copy(c.pos),c.pos.add(u)}}},C_OP_FadeInSimple(i){let t=i.m_flFadeInTime??.25,e=N(i.m_nFieldOutput,S.Alpha);return n=>{if(!(t<=0))for(let s of n)s.nage<=t&&s.setS(e,s.nage/t*s.initS(S.Alpha))}},C_OP_FadeOutSimple(i){let t=i.m_flFadeOutTime??.25,e=N(i.m_nFieldOutput,S.Alpha);return n=>{if(!(t<=0))for(let s of n){let r=1-s.nage;r<=t&&s.setS(e,r/t*s.initS(S.Alpha))}}},C_OP_FadeOut(i){let t=i.m_flFadeOutTimeMin??.25,e=i.m_flFadeOutTimeMax??.25,n=i.m_bProportional!==!1,s=i.m_bEaseInAndOut!==!1;return r=>{for(let a of r){let o=C(t,e,J(a.uid,91)),l=n?1-a.nage:a.life-a.age;if(o>0&&l<=o){let c=H(l/o);s&&(c=c*c*(3-2*c)),a.alpha=c*a.initS(S.Alpha)}}}},C_OP_InterpolateRadius(i){let t=i.m_flStartTime??0,e=i.m_flEndTime??1,n=A(i.m_flStartScale,1),s=A(i.m_flEndScale,1),r=i.m_bEaseInAndOut,a=i.m_flBias||.5;return(o,l,c)=>{if(!(e<=t))for(let u of o){if(u.life<=0)continue;let h=u.nage;if(h<t||h>e+l/u.life)continue;let f=H(wt(h,t,e));r?f=f*f*(3-2*f):a!==.5&&(f=Fn(f,a));let d=n(u,c),p=s(u,c);u.radius=u.initS(S.Radius)*Math.min(Math.max(C(d,p,f),Math.min(d,p)),Math.max(d,p))}}},C_OP_ColorInterpolate(i){let t=i.m_ColorFade||[255,255,255],e=new g(t[0]/255,t[1]/255,t[2]/255),n=i.m_flFadeStartTime??0,s=i.m_flFadeEndTime??1,r=N(i.m_nFieldOutput,S.Color),a=i.m_bEaseInOut!==!1;return(o,l,c,u)=>{for(let h of o){let f=h.nage;if(f<n||f>s)continue;let d=H(wt(f,n,s));a&&(d=d*d*(3-2*d));let p=h.initV(S.Color).clone();h.setV(r,p.clone().lerp(p.clone().lerp(e,d),u))}}},C_OP_PositionLock(i){let t=it(i.m_TransformInput,i.m_nControlPointNumber??0),e=i.m_flStartTime_min??1,n=i.m_flStartTime_max??1,s=i.m_flEndTime_min??1,r=i.m_flEndTime_max??1,a=i.m_bLockRot,o=null;return(l,c,u,h)=>{let f=t(u),d=new g().setFromMatrixPosition(f);o||(o=f.clone());let p=new g().setFromMatrixPosition(o),m=d.clone().sub(p),_=a?f.clone().multiply(o.clone().invert()):null;if(o=f.clone(),!(m.lengthSq()===0&&!a))for(let v of l){let x=1;if(e<1){let b=C(e,n,J(v.uid,21)),T=C(s,r,J(v.uid,22));x=v.nage<=b?1:1-H(wt(v.nage,b,T))}let y=h*x;if(y<=0)continue;let M=c>0?Math.min(v.age,c)/c:1;if(a){let b=v.pos.clone().applyMatrix4(_),T=v.prev.clone().applyMatrix4(_);v.pos.lerp(b,y*M),v.prev.lerp(T,y*M)}else{let b=m.clone().multiplyScalar(M*y);v.pos.add(b),v.prev.add(b)}}}},C_OP_VectorNoise(i){let t=N(i.m_nFieldOutput,S.Color),e=U(i.m_vecOutputMin),n=U(i.m_vecOutputMax,[1,1,1]),s=i.m_fl4NoiseScale??.1,r=i.m_flNoiseAnimationTimeScale??0,a=i.m_bAdditive,o=n.clone().sub(e).multiplyScalar(.5),l=o.clone().add(e);return(c,u,h,f)=>{let d=r*h.age;for(let p of c){let m=p.pos.clone().multiplyScalar(s);m.x+=d;let _=m.clone().add(new g(100000.5,300000.25,9000001)),v=_.clone().add(new g(110000.25,310000.75,91e5)),x=new g(an(m),an(_),an(v)).multiply(o).add(l);if(!a){p.setV(t,x);continue}x.multiplyScalar(u*f),p.getV(t).add(x),t===S.Position&&p.prev.add(x)}}},C_OP_RampScalarLinear(i){let t=i.m_RateMin??0,e=i.m_RateMax??0,n=i.m_flStartTime_min??0,s=i.m_flStartTime_max??0,r=i.m_flEndTime_min??1,a=i.m_flEndTime_max??1,o=N(i.m_nField,S.Radius);return(l,c,u,h)=>{for(let f of l){let d=C(n,s,J(f.uid,11)),p=C(r,a,J(f.uid,12));if(f.nage<d||f.nage>=p)continue;let m=f.getS(o)+C(t,e,J(f.uid,13))*c*h;o===S.Alpha&&(m=H(m)),o===S.Radius&&(m=Math.max(0,m)),f.setS(o,m)}}},C_OP_RampScalarLinearSimple(i){let t=i.m_Rate??0,e=i.m_flStartTime??0,n=i.m_flEndTime??1,s=N(i.m_nField,S.Radius);return(r,a,o,l)=>{for(let c of r)c.nage>e&&c.nage<n&&c.setS(s,c.getS(s)+t*a*l)}},C_OP_RampScalarSpline(i){let t=i.m_RateMin??0,e=i.m_RateMax??0,n=N(i.m_nField,S.Radius),s=i.m_bEaseOut;return(r,a,o,l)=>{for(let c of r)c.setS(n,c.getS(n)+C(t,e,J(c.uid,14))*a*l*(s?2*(1-c.nage):2*c.nage))}},C_OP_SpinUpdate:()=>(i,t,e,n)=>{for(let s of i)s.rot.addScaledVector(s.rotSpeed,t*n)},C_OP_OscillateVector(i){let t=N(i.m_nField,S.Position),e=U(i.m_RateMin),n=U(i.m_RateMax),s=U(i.m_FrequencyMin,[1,1,1]),r=U(i.m_FrequencyMax,[1,1,1]),a=A(i.m_flOscMult,2),o=A(i.m_flOscAdd,.5),l=i.m_bProportional!==!1,c=i.m_bOffset&&t===S.Position;return(u,h,f,d)=>{for(let p of u){let m=a(p,f),_=o(p,f),v=new g;for(let x=0;x<3;x++){let y=C(e.getComponent(x),n.getComponent(x),J(p.uid,30+x)),M=C(s.getComponent(x),r.getComponent(x),J(p.uid,40+x)),b=l?p.nage*M*m+_:M*(m*f.age+_);v.setComponent(x,y*d*h*Math.sin(Math.PI*b))}p.getV(t).add(v),t===S.Color&&p.color.clampScalar(0,1),c&&p.prev.add(v)}}},C_OP_OscillateScalarSimple(i){let t=i.m_Rate??0,e=i.m_Frequency??1,n=N(i.m_nField,S.Alpha),s=i.m_flOscMult??2,r=i.m_flOscAdd??.5;return(a,o,l,c)=>{let u=t*o*c*Math.sin(Math.PI*e*(s*l.age+r));for(let h of a){let f=h.getS(n)+u;n===S.Alpha&&(f=H(f)),h.setS(n,f)}}},C_OP_NormalLock(i){return()=>{}},C_OP_AttractToControlPoint(i){let t=it(i.m_TransformInput,i.m_nControlPointNumber??0),e=A(i.m_fForceAmount,100),n=A(i.m_fForceAmountMin),s=i.m_bApplyMinForce,r=i.m_fFalloffPower??2,a=U(i.m_vecComponentScale,[1,1,1]);return(o,l,c,u)=>{let h=Xt(t(c)),f=a.clone().multiplyScalar(u);for(let d of o){let p=h.clone().sub(d.pos),m=p.length();if(m<1e-6)continue;let _=e(d,c);s&&(_=Math.max(_,n(d,c))),d.force.add(p.divideScalar(m).multiplyScalar(_/Math.pow(m,r)).multiply(f))}}},C_OP_DistanceToCP(i){let t=A(i.m_flInputMin),e=A(i.m_flInputMax,128),n=A(i.m_flOutputMin),s=A(i.m_flOutputMax,1),r=i.m_nStartCP??0,a=N(i.m_nFieldOutput,S.Radius),o=i.m_nSetMethod;return(l,c,u)=>{for(let h of l){let f=u.cp(r).pos.distanceTo(h.pos);h.setS(a,yt(h,a,_t(f,t(h,u),e(h,u),n(h,u),s(h,u)),o))}}},C_OP_SetFloatAttributeToVectorExpression(i){let t=Y(i.m_vInput1),e=Y(i.m_vInput2),n=N(i.m_nOutputField,S.ScratchFloat),s=i.m_nExpression;return(r,a,o)=>{for(let l of r){let c=t(l,o),u=e(l,o);l.setS(n,s==="VECTOR_FLOAT_EXPRESSION_DISTANCE"?c.distanceTo(u):s==="VECTOR_FLOAT_EXPRESSION_DOTPRODUCT"?c.dot(u):c.length())}}},C_OP_SnapshotSkinToBones(i){let t=i.m_flLifeTimeFadeStart??0,e=i.m_flLifeTimeFadeEnd??0,n=i.m_nControlPointNumber??0;return(s,r,a)=>{let o=a.snapshot(n);if(!o&&!s.some(l=>l.snapFrom)){for(let l of s){if(!l.surface)continue;let c=e>t?1-H(wt(l.nage,t,e)):1;if(c<=0)continue;let u=l.surface().clone().sub(l.pos).multiplyScalar(c);l.pos.add(u),l.prev.add(u)}return}for(let l of s){if(l.snap<0)continue;let c=e>t?1-H(wt(l.nage,t,e)):1;if(c<=0)continue;let h=(l.snapFrom||o).point(l.snap).sub(l.pos).multiplyScalar(c);l.pos.add(h),l.prev.add(h)}}},C_OP_SnapshotRigidSkinToBones(i){return Ct.C_OP_SnapshotSkinToBones(i)},C_OP_LockToBone(i){let t=i.m_flLifeTimeFadeStart??0,e=i.m_flLifeTimeFadeEnd??0;return(n,s,r)=>{let a=r.model;if(a)for(let o of n){if(!o.bone)continue;let l=a.boneMatrix(o.bone);if(!o.boneLocal){o.boneLocal=o.pos.clone().applyMatrix4(l.clone().invert());continue}let c=e>t?1-H(wt(o.nage,t,e)):1,h=o.boneLocal.clone().applyMatrix4(l).sub(o.pos).multiplyScalar(c);o.pos.add(h),o.prev.add(h)}}},C_OP_MovementRigidAttachToCP(i){let t=i.m_nControlPointNumber??0,e=i.m_nScaleControlPoint??-1,n=i.m_nScaleCPField??0,s=i.m_bOffsetLocal!==!1;return(r,a,o)=>{let l=o.cp(t).matrix(),c=o.cp(t).pos,u=e>=0?n<3?o.cp(e).pos.getComponent(n):0:1;for(let h of r){if(h.bone&&o.model){let f=o.model.boneMatrix(h.bone);if(h.boneLast){let d=f.clone().multiply(h.boneLast.clone().invert());h.pos.applyMatrix4(d),h.prev.applyMatrix4(d)}h.boneLast=f;continue}h.rigid??=h.prev.clone(),h.prev.copy(h.pos),h.pos.copy(h.rigid).multiplyScalar(u),s?h.pos.applyMatrix4(l):h.pos.add(c)}}},C_OP_RemapAverageScalarValuetoCP(i){let t=N(i.m_nField,S.Alpha),e=i.m_nOutControlPointNumber??1,n=i.m_nOutVectorField??0,s=i.m_flInputMin??0,r=i.m_flInputMax??1,a=i.m_flOutputMin??0,o=i.m_flOutputMax??1;return(l,c,u)=>{let h=0;for(let d of l)h+=d.getS(t);let f=u.cp(e).pos.clone();f.setComponent(n,_t(l.length?h/l.length:0,s,r,a,o)),Pe(u,e,f)}},C_OP_SetSingleControlPointPosition(i){let t=i.m_transformInput,e=t&&(t.m_nType??"PT_TYPE_INVALID")==="PT_TYPE_INVALID",n=i.m_nCP1??1,s=Y(i.m_vecCP1Pos,[128,0,0]),r=i.m_bSetOnce,a=i.m_bUseWorldLocation||e,o=t&&!e?t.m_nControlPoint??0:i.m_nHeadLocation??0,l=!1;return(c,u,h)=>{if(r&&l)return;let f=s(null,h).clone();a||f.add(h.cp(o).pos),h.setCP(n,f),l=!0}},C_OP_SetControlPointPositions(i){let t=[[i.m_nCP1??1,i.m_vecCP1Pos??[128,0,0]],[i.m_nCP2??2,i.m_vecCP2Pos??[0,128,0]],[i.m_nCP3??3,i.m_vecCP3Pos??[-128,0,0]],[i.m_nCP4??4,i.m_vecCP4Pos??[0,-128,0]]],e=i.m_bSetOnce,n=i.m_bUseWorldLocation,s=i.m_nHeadLocation??0,r=!1;return(a,o,l)=>{if(e&&r)return;let c=n?new X:l.cp(s).matrix();for(let[u,h]of t)l.setCP(u,U(h).applyMatrix4(c));r=!0}},C_OP_SetControlPointOrientation(i){let t=i.m_nCP??1,e=U(i.m_vecRotation),n=i.m_bUseWorldLocation,s=i.m_nHeadLocation??0;return(r,a,o)=>{let l=new Q().setFromEuler(new lt(e.z*Math.PI/180,e.x*Math.PI/180,e.y*Math.PI/180,"ZYX"));o.parentTurns?.has(t)||(n||l.premultiply(o.cp(s).quat),o.setCPRotation(t,l))}},C_OP_SetParentControlPointsToChildCP(i){let t=i.m_nChildControlPoint??0,e=i.m_nNumControlPoints??1,n=i.m_nFirstSourcePoint??0,s=i.m_nChildGroupID??0,r=i.m_bSetOrientation;return(a,o,l)=>{let c=l.sim.children.filter(u=>u.groupId===s);for(let u=0;u<Math.min(e,c.length);u++){let h=l.cp(n+u);c[u].state.override(t,h.pos,r?h.quat:null,!0)}}},C_OP_SetPerChildControlPoint(i){let t=i.m_nFirstControlPoint??0,e=i.m_nChildGroupID??0,n=i.m_bSetOrientation,s=i.m_bNumBasedOnParticleCount,r;return(a,o,l)=>{if(r===void 0){let h=(l.sim.def.m_Operators||[]).find(f=>f._class==="C_OP_PositionLock"&&f.m_bLockRot&&!f.m_bDisableOperator);r=h?h.m_TransformInput?.m_nControlPoint??h.m_nControlPointNumber??0:null}let c=l.sim.children.filter(h=>h.groupId===e),u=s?Math.min(c.length,a.length):c.length;for(let h=0;h<u;h++){let f=a[h%Math.max(1,a.length)];if(!f)break;c[h].state.override(t,f.pos,n?r!==null?l.cp(r).quat.clone():Xi(f.normal):null)}}},C_OP_SetControlPointFromObjectScale(i){let t=i.m_nCPOutput??1;return(e,n,s)=>s.setCP(t,new g(1,1,1))},C_OP_FadeAndKill(i){let t=i.m_flStartFadeInTime??0,e=i.m_flEndFadeInTime??.5,n=i.m_flStartFadeOutTime??.5,s=i.m_flEndFadeOutTime??1,r=i.m_flStartAlpha??1,a=i.m_flEndAlpha??0;return o=>{for(let l of o){let c=l.nage,u=l.initS(S.Alpha);if(c>=1){l.dead=!0;continue}c<e&&e>t?l.alpha=u*C(r,1,H(wt(c,t,e))):c>n&&s>n&&(l.alpha=u*C(1,a,H(wt(c,n,s))))}}},C_OP_FadeIn(i){let t=i.m_flFadeInTimeMin??.25,e=i.m_flFadeInTimeMax??.25,n=i.m_bProportional!==!1;return s=>{for(let r of s){let a=C(t,e,J(r.uid,93)),o=n?r.nage:r.age;o<a&&(r.alpha=o/a*r.initS(S.Alpha))}}},C_OP_Spin(i){let t=(i.m_nSpinRateDegrees??0)*Math.PI/180,e=(i.m_nSpinRateMinDegrees??0)*Math.PI/180,n=i.m_fSpinRateStopTime??0;return(s,r,a,o)=>{for(let l of s){let c=t;n>0&&(c=Math.max(e,t*(1-H(l.age/n)))),l.rot.z+=c*r*o}}},C_OP_SpinYaw(i){let t=(i.m_nSpinRateDegrees??0)*Math.PI/180;return(e,n,s,r)=>{for(let a of e)a.rot.x+=t*n*r}},C_OP_OscillateScalar(i){let t=i.m_RateMin??0,e=i.m_RateMax??0,n=i.m_FrequencyMin??1,s=i.m_FrequencyMax??1,r=N(i.m_nField,S.Alpha),a=i.m_bProportional!==!1,o=i.m_flOscMult??2,l=i.m_flOscAdd??.5,c=i.m_flStartTime_min??0,u=i.m_flStartTime_max??0,h=i.m_flEndTime_min??1,f=i.m_flEndTime_max??1;return(d,p,m,_)=>{for(let v of d){let x=C(c,u,J(v.uid,51)),y=C(h,f,J(v.uid,52));if(v.nage<x||v.nage>y)continue;let M=C(n,s,J(v.uid,53)),b=a?v.nage*M*o+l:M*(o*m.age+l),T=v.getS(r)+C(t,e,J(v.uid,54))*_*p*Math.sin(Math.PI*b);r===S.Alpha&&(T=H(T)),v.setS(r,T)}}},C_OP_SetFloat(i){let t=A(i.m_InputValue),e=N(i.m_nOutputField,S.Radius),n=i.m_nSetMethod,s=A(i.m_Lerp,1);return(r,a,o)=>{for(let l of r){let c=t(l,o);sn.has(e)&&!/SCALE/.test(n||"")&&(c*=Math.PI/180),l.setS(e,C(l.getS(e),yt(l,e,c,n),s(l,o)))}}},C_OP_Noise(i){let t=N(i.m_nFieldOutput,S.Radius),e=i.m_flOutputMin??0,n=i.m_flOutputMax??1,s=i.m_fl4NoiseScale??.1,r=i.m_bAdditive,a=i.m_flNoiseAnimationTimeScale??0;return(o,l,c,u)=>{for(let h of o){let f=(Zi(h.pos.x*s+a*c.age,h.pos.y*s,h.pos.z*s)+1)/2,d=C(e,n,H(f));sn.has(t)&&(d*=Math.PI/180),h.setS(t,r?h.getS(t)+d*l*u:C(h.getS(t),d,u))}}},C_OP_InheritFromParentParticles(i){let t=Vn.C_INIT_InheritFromParentParticles(i);return(e,n,s)=>{for(let r of e)t(r,s)}},C_OP_SetToCP(i){let t=i.m_nControlPointNumber??0,e=U(i.m_vecOffset),n=i.m_bOffsetLocal;return(s,r,a)=>{let o=a.cp(t),l=n?e.clone().applyQuaternion(o.quat):e;for(let c of s)c.pos.copy(o.pos).add(l),c.prev.copy(c.pos)}},C_OP_RemapCPOrientationToRotations(i){let t=i.m_TransformInput?.m_nControlPoint??i.m_nCP??0,e=Xu(U(i.m_vecRotation));return(n,s,r)=>{let a=r.cp(t).quat.clone().multiply(e),o=new lt().setFromQuaternion(a,"ZYX");for(let l of n)l.orient=a.clone(),l.rot.set(o.z,o.y,o.x)}},C_OP_RemapCPtoScalar(i){let t=i.m_nCPInput??0,e=i.m_nField??0,n=i.m_flInputMin??0,s=i.m_flInputMax??1,r=i.m_flOutputMin??0,a=i.m_flOutputMax??1,o=N(i.m_nFieldOutput,S.Radius),l=i.m_nSetMethod,c=i.m_flStartTime??-1,u=i.m_flEndTime??-1;return(h,f,d)=>{let p=d.cp(t).pos.getComponent(Math.min(2,e)),m=_t(p,n,s,r,a);sn.has(o)&&(m*=Math.PI/180);for(let _ of h)c>=0&&u>c&&(_.nage<c||_.nage>u)||_.setS(o,yt(_,o,m,l))}},C_OP_StopAfterCPDuration(i){let t=A(i.m_flDuration,1),e=i.m_bDestroyImmediately;return(n,s,r)=>{if(!(r.age<t(null,r))&&(r.sim.root.stopEmission(),e))for(let a of n)a.dead=!0}},C_OP_MovementPlaceOnGround(i){let t=A(i.m_flOffset);return(e,n,s)=>{for(let r of e){let a=hr+t(r,s);r.prev.z+=a-r.pos.z,r.pos.z=a}}},C_OP_LerpScalar(i){let t=N(i.m_nFieldOutput,S.Radius),e=A(i.m_flOutput),n=i.m_flStartTime??0,s=i.m_flEndTime??1;return(r,a,o)=>{for(let l of r){if(l.nage<n)continue;let c=e(l,o);sn.has(t)&&(c*=Math.PI/180),l.setS(t,C(l.initS(t),c,H(wt(l.nage,n,s))))}}},C_OP_MaxVelocity(i){let t=i.m_flMaxVelocity??0;return(e,n)=>{if(!(t<=0||n<=0))for(let s of e){let r=s.pos.clone().sub(s.prev),a=r.length()/n;a>t&&s.prev.copy(s.pos).sub(r.multiplyScalar(t/a))}}},C_OP_ClampScalar(i){let t=N(i.m_nFieldOutput,S.Radius),e=A(i.m_flOutputMin),n=A(i.m_flOutputMax,1);return(s,r,a)=>{for(let o of s)o.setS(t,Math.min(Math.max(o.getS(t),e(o,a)),n(o,a)))}},C_OP_AlphaDecay(i){let t=i.m_flMinAlpha??0;return e=>{for(let n of e)n.alpha<=t&&n.age>0&&(n.dead=!0)}},C_OP_EnableChildrenFromParentParticleCount:()=>()=>{},C_OP_RepeatedTriggerChildGroup(i){let t=i.m_nChildGroupID??0,e=A(i.m_flClusterRefireTime,1),n=A(i.m_flClusterCooldown,0),s=0;return(r,a,o)=>{if(s+=a,!(s<e(null,o)+n(null,o))){s=0;for(let l of o.sim.children)if(l.groupId===t)for(let c of l.all()){c.stopped=!1;for(let u of c.emitters)u.fn.reset?.()}}}},C_OP_PinParticleToCP(i){let t=i.m_nControlPoint??0,e=Y(i.m_vecOffset),n=i.m_bOffsetLocal,s=i.m_nParticleSelection||"PARTICLE_SELECTION_FIRST",r=A(i.m_nParticleNumber,0);return(a,o,l)=>{if(!a.length)return;let c=s==="PARTICLE_SELECTION_LAST"?a[a.length-1]:s==="PARTICLE_SELECTION_NUMBER"?a[Math.min(a.length-1,Math.max(0,Math.floor(r(null,l))))]:a[0],u=l.cp(t),h=e(c,l).clone();n&&h.applyQuaternion(u.quat),c.pos.copy(u.pos).add(h),c.prev.copy(c.pos)}},C_OP_InheritFromParentParticlesV2(i){return Ct.C_OP_InheritFromParentParticles(i)},C_OP_OscillateVectorSimple(i){return Ct.C_OP_OscillateVector({...i,m_RateMin:i.m_Rate,m_RateMax:i.m_Rate,m_FrequencyMin:i.m_Frequency??[1,1,1],m_FrequencyMax:i.m_Frequency??[1,1,1],m_bProportional:!1})},C_OP_RemapDirectionToCPToVector(i){let t=i.m_nCP??0,e=N(i.m_nFieldOutput,S.Normal),n=i.m_flScale??1,s=i.m_bNormalize;return(r,a,o)=>{let l=o.cp(t).pos;for(let c of r){let u=l.clone().sub(c.pos);s&&u.normalize(),c.setV(e,u.multiplyScalar(n))}}},C_OP_DifferencePreviousParticle(i){let t=N(i.m_nFieldInput,S.Radius),e=N(i.m_nFieldOutput,S.Radius),n=i.m_flInputMin??0,s=i.m_flInputMax??1,r=i.m_flOutputMin??0,a=i.m_flOutputMax??1,o=i.m_nSetMethod,l=i.m_bActiveRange;return c=>{for(let u=1;u<c.length;u++){let h=c[u].getS(t)-c[u-1].getS(t);l&&(h<n||h>s)||c[u].setS(e,yt(c[u],e,_t(h,n,s,r,a),o))}}},C_OP_PercentageBetweenCPs(i){let t=N(i.m_nFieldOutput,S.Alpha),e=i.m_flInputMin??0,n=i.m_flInputMax??1,s=i.m_flOutputMin??0,r=i.m_flOutputMax??1,a=i.m_nStartCP??0,o=i.m_nEndCP??1,l=i.m_nSetMethod,c=i.m_bActiveRange,u=i.m_bRadialCheck!==!1;return(h,f,d)=>{let p=d.cp(a).pos,m=d.cp(o).pos,_=m.clone().sub(p),v=Math.max(1e-6,_.lengthSq());for(let x of h){let y=u?x.pos.distanceTo(p)/Math.sqrt(v):x.pos.clone().sub(p).dot(_)/v;c&&(y<e||y>n)||x.setS(t,yt(x,t,_t(y,e,n,s,r),l))}}},C_OP_WorldTraceConstraint(i){let t=A(i.m_flCollisionRadius??i.m_flRadiusScale,0),e=A(i.m_flBounceAmount,0),n=A(i.m_flSlideAmount,0);return(s,r,a)=>{let o=!1;for(let l of s){let c=hr+t(l,a);if(l.pos.z>=c)continue;let u=l.pos.z-l.prev.z;l.pos.z=c,l.prev.z=c+u*e(l,a);let h=n(l,a);l.prev.x=C(l.pos.x,l.prev.x,h),l.prev.y=C(l.pos.y,l.prev.y,h),o=!0}return o}},C_OP_DistanceCull(i){let t=i.m_nControlPointNumber??0,e=i.m_flDistance??0,n=i.m_bCullInside,s=U(i.m_vecPointOffset);return(r,a,o)=>{let l=o.cp(t).pos.clone().add(s);for(let c of r)c.pos.distanceTo(l)>e!==!!n&&(c.dead=!0)}},C_OP_MovementLoopInsideSphere(i){let t=i.m_nCP??0,e=i.m_flDistance??100,n=U(i.m_vecScale,[1,1,1]);return(s,r,a)=>{if(e<=0)return;let o=a.cp(t).pos;for(let l of s){let c=l.pos.clone().sub(o).multiply(n),u=c.length();if(u<=e)continue;let h=c.multiplyScalar(-2*e/u);l.pos.add(h),l.prev.add(h)}}},C_OP_MovementRotateParticleAroundAxis(i){let t=U(i.m_vecRotAxis,[0,0,1]).normalize(),e=A(i.m_flRotRate,180),n=i.m_TransformInput?.m_nControlPoint??i.m_nCP??0,s=i.m_bLocalSpace;return(r,a,o,l)=>{let c=o.cp(n),u=s?t.clone().applyQuaternion(c.quat):t,h=new Q().setFromAxisAngle(u,e(null,o)*Math.PI/180*a*l);for(let f of r)f.pos.sub(c.pos).applyQuaternion(h).add(c.pos),f.prev.sub(c.pos).applyQuaternion(h).add(c.pos)}},C_OP_RemapCPtoVector(i){let t=i.m_nCPInput??0,e=N(i.m_nFieldOutput,S.Color),n=U(i.m_vInputMin),s=U(i.m_vInputMax,[1,1,1]),r=U(i.m_vOutputMin),a=U(i.m_vOutputMax,[1,1,1]),o=i.m_nSetMethod;return(l,c,u,h=1)=>{let f=u.cp(t).pos,d=new g(...[0,1,2].map(p=>_t(f.getComponent(p),n.getComponent(p),s.getComponent(p),r.getComponent(p),a.getComponent(p))));for(let p of l){let m=/INITIAL/.test(o||"")?p.initV(e):p.getV(e),_=/SCALE/.test(o||"")?m.clone().multiply(d):/ADD/.test(o||"")?m.clone().add(d):d.clone();p.setV(e,p.getV(e).clone().lerp(_,Math.min(1,h)))}}},C_OP_DampenToCP(i){let t=i.m_nControlPointNumber??0,e=i.m_flRange??100,n=i.m_flScale??1;return(s,r,a)=>{let o=a.cp(t).pos;for(let l of s){let c=l.pos.distanceTo(o);if(c>e)continue;let u=C(1,1-n,1-c/e),h=l.pos.clone().sub(l.prev).multiplyScalar(u);l.prev.copy(l.pos).sub(h)}}},C_OP_MaintainSequentialPath(i){let t=i.m_PathParams,e=Math.max(1,i.m_flNumToAssign??100),n=i.m_bLoop!==!1;return(s,r,a)=>{s.forEach((o,l)=>{let c=o.pathT??(e>1?l%e/(n?e:e-1):0);o.pos.copy(qu(t,c,a)),o.prev.copy(o.pos)})}},C_OP_Orient2DRelToCP(i){let t=i.m_nCP??0,e=(i.m_flRotOffset??0)*Math.PI/180,n=i.m_flSpinStrength??1,s=N(i.m_nFieldOutput,S.Yaw);return(r,a,o)=>{let l=o.cp(t).pos;for(let c of r){let u=l.clone().sub(c.pos);c.setS(s,C(c.getS(s),Math.atan2(u.y,u.x)+e,n))}}},C_OP_SetControlPointToCenter(i){let t=i.m_nCP1??1,e=U(i.m_vecCP1Pos);return(n,s,r)=>{if(!n.length)return;let a=new g;for(let o of n)a.add(o.pos);r.setCP(t,a.divideScalar(n.length).add(e))}},C_OP_SetChildControlPoints(i){let t=i.m_nChildGroupID??0,e=i.m_nFirstControlPoint??0,n=i.m_nNumControlPoints??1,s=i.m_nFirstSourcePoint??0,r=i.m_bSetOrientation;return(a,o,l)=>{let c=l.sim.children.filter(u=>u.groupId===t);for(let u of c)for(let h=0;h<n;h++){let f=a[s+h];f&&u.state.override(e+h,f.pos,r?Xi(f.normal):null)}}},C_OP_RemapNamedModelSequenceOnceTimed(i){let t=i.m_inNames||[],e=i.m_outNames||[],n=i.m_flRemapTime??0;return s=>{for(let r of s){if(r.seqRemapped||r.age<n)continue;let a=t.indexOf(r.seqName);a>=0&&e[a]&&(r.seqName=e[a],r.seqStart=n),r.seqRemapped=!0}}},C_OP_SetControlPointsToModelParticles(i){let t=i.m_nFirstControlPoint??0,e=i.m_nNumControlPoints??1,n=i.m_nFirstSourcePoint??0,s=i.m_bAttachment!==!1?i.m_AttachmentName:null;return(r,a,o)=>{for(let l=0;l<e;l++){let c=r[n+l];if(!c)continue;let u=s&&o.sim.modelAttachment?.(c,s);if(!u){o.setCP(t+l,c.pos);continue}let h=new g,f=new Q;u.decompose(h,f,new g),o.setCP(t+l,h),o.setCPRotation(t+l,f)}}},C_OP_SetControlPointsToParticle(i){let t=i.m_nFirstControlPoint??1,e=i.m_nNumControlPoints??1,n=i.m_nFirstSourcePoint??0,s=i.m_bSetOrientation;return(r,a,o)=>{for(let l=0;l<e;l++){let c=r[n+l];c&&(o.setCP(t+l,c.pos),s&&o.setCPRotation(t+l,Xi(c.normal)))}}},C_OP_RotateVector(i){let t=N(i.m_nFieldOutput,S.Normal),e=U(i.m_vecRotAxisMin,[0,0,1]),n=U(i.m_vecRotAxisMax,[0,0,1]),s=i.m_flRotRateMin??180,r=i.m_flRotRateMax??180,a=i.m_bNormalize;return(o,l,c,u)=>{for(let h of o){let f=e.clone().lerp(n,J(h.uid,61)).normalize(),d=new Q().setFromAxisAngle(f,C(s,r,J(h.uid,62))*Math.PI/180*l*u),p=h.getV(t).applyQuaternion(d);a&&p.normalize()}}},C_OP_SetVec(i){let t=Y(i.m_InputValue),e=N(i.m_nOutputField,S.Color),n=i.m_nSetMethod,s=A(i.m_Lerp,1);return(r,a,o,l=1)=>{for(let c of r){let u=zn(c,e,t(c,o),n,a),h=s(c,o)*Math.min(1,l);c.setV(e,h>=1?u:c.getV(e).clone().lerp(u,h))}}},C_OP_EndCapTimedDecay(i){let t=i.m_flDecayTime??1;return(e,n,s)=>{if(s.endedAt!==void 0&&s.age-s.endedAt>=t)for(let r of e)r.dead=!0}},C_OP_LerpEndCapScalar(i){let t=N(i.m_nFieldOutput,S.Alpha),e=i.m_flOutput??1,n=i.m_flLerpTime??1;return(s,r,a)=>{if(a.endedAt===void 0)return;let o=n>0?H((a.age-a.endedAt)/n):1;for(let l of s)l.capFrom??=l.getS(t),l.setS(t,C(l.capFrom,e,o))}},C_OP_RemapSpeedtoCP(i){let t=i.m_nInControlPointNumber??0,e=i.m_nOutControlPointNumber??-1,n=i.m_nField??0,s=i.m_flInputMin??0,r=i.m_flInputMax??1,a=i.m_flOutputMin??0,o=i.m_flOutputMax??1,l=i.m_bUseDeltaV,c=null,u=new g;return(h,f,d)=>{if(e<0||n<0||n>2||f<=0)return;let p=d.cp(t).pos,m=c?p.clone().sub(c).divideScalar(f):new g;c=p.clone();let _=l?m.distanceTo(u):m.length();u=m;let v=d.cp(e).pos.clone();v.setComponent(n,s===r?_<s?a:o:_t(_,s,r,a,o)),d.setCP(e,v)}},C_OP_RemapSpeed:()=>()=>{},C_OP_SelectivelyEnableChildren:()=>()=>{},C_OP_RenderDeferredLight:()=>()=>{}};Object.assign(Ct,{C_OP_RandomForce(i){let t=U(i.m_MinForce),e=U(i.m_MaxForce);return(n,s,r,a)=>{for(let o of n)o.force.add(new g(C(t.x,e.x,z()),C(t.y,e.y,z()),C(t.z,e.z,z())).multiplyScalar(a))}},C_OP_TwistAroundAxis(i){let t=i.m_fForceAmount??0,e=U(i.m_TwistAxis,[0,0,1]),n=i.m_bLocalSpace;return(s,r,a,o)=>{let l=a.cp(a.sim.version>=3?i.m_nControlPointNumber??0:0),c=e.clone();n&&c.applyQuaternion(l.quat),c.lengthSq()>0?c.normalize():c.set(0,0,1);for(let u of s){let h=u.pos.clone().sub(l.pos);if(h.lengthSq()<=1e-12)continue;h.normalize();let f=1-h.dot(c);f*f<=1e-12||u.force.add(h.cross(c).multiplyScalar(t*o))}}},C_OP_CurlNoiseForce(i){let t=i.m_nNoiseType??(i.m_useCurl?"PARTICLE_DIR_NOISE_CURL":null),e=Y(i.m_vecNoiseFreq,[.02,.02,.02]),n=Y(i.m_vecNoiseScale,[1e3,1e3,1e3]),s=Y(i.m_vecOffset),r=Y(i.m_vecOffsetRate),a=A(i.m_flWorleySeed),o=A(i.m_flWorleyJitter,.875);return(l,c,u,h)=>{for(let f of l){let d=s(f,u).clone().addScaledVector(r(f,u),u.age).add(f.pos.clone().multiply(e(f,u))),p=t==="PARTICLE_DIR_NOISE_CURL"?Bu(d):t==="PARTICLE_DIR_NOISE_WORLEY_BASIC"?zu(d,o(f,u),a(f,u)):ba(d);f.force.add(p.multiply(n(f,u)).multiplyScalar(h))}}},C_OP_TurbulenceForce(i){let t=[[1,1],[0,.5],[0,.25],[0,.125]].map(([e,n],s)=>[i[`m_flNoiseCoordScale${s}`]??e,U(i[`m_vecNoiseAmount${s}`],[n,n,n])]);return e=>{for(let n of e)for(let[s,r]of t)n.force.add(ba(n.pos.clone().multiplyScalar(s)).multiply(r))}},C_OP_LocalAccelerationForce(i){let t=i.m_nCP??-1,e=Y(i.m_vecAccel);return(n,s,r,a)=>{for(let o of n){let l=e(o,r).clone();t>=0&&l.applyQuaternion(r.cp(t).quat),o.force.add(l.multiplyScalar(a))}}},C_OP_PerParticleForce(i){let t=A(i.m_flForceScale,1),e=Y(i.m_vForce),n=i.m_nCP??-1;return(s,r,a,o)=>{for(let l of s){let c=e(l,a).clone();n>=0&&c.applyQuaternion(a.cp(n).quat),l.force.add(c.multiplyScalar(t(l,a)*o))}}}});Object.assign(Ct,{C_OP_PlanarConstraint(i){let t=U(i.m_PointOnPlane),e=U(i.m_PlaneNormal,[0,0,1]).normalize(),n=i.m_bGlobalOrigin,s=i.m_nControlPointNumber??0;return(r,a,o)=>{let l=n?t:t.clone().add(o.cp(s).pos),c=!1;for(let u of r){let h=u.pos.clone().sub(l).dot(e);if(h>=0)continue;u.pos.addScaledVector(e,-h);let f=u.prev.clone().sub(l).dot(e);f<0&&u.prev.addScaledVector(e,-f),c=!0}return c}},C_OP_ConstrainDistance(i){let t=A(i.m_fMinDistance),e=A(i.m_fMaxDistance,100),n=it(i.m_TransformInput,i.m_nControlPointNumber??0),s=Y(i.m_CenterOffset),r=i.m_bGlobalCenter;return(a,o,l)=>{let c=r?s(null,l).clone():s(null,l).clone().applyMatrix4(n(l)),u=t(null,l),h=e(null,l),f=h<0?1/0:h,d=!1;for(let p of a){let m=p.pos.clone().sub(c),_=m.lengthSq();_>=u*u&&_<=f*f||_===0||(p.pos.copy(c).addScaledVector(m,(_<u*u?u:f)/Math.sqrt(_)),d=!0)}return d}},C_OP_RopeSpringConstraint(i){let t=A(i.m_flRestLength,1),e=A(i.m_flMinDistance,.9),n=A(i.m_flMaxDistance,1.1),s=A(i.m_flInitialRestingLength,-1),r=i.m_flAdjustmentScale??15,a;return(o,l,c)=>{if(o.length<2)return!0;let u=s(null,c);if(u<0){if(a===void 0){let p=0;for(let m=1;m<o.length;m++)p+=o[m].prev.distanceTo(o[m-1].prev);a=p/o.length}u=a}if(u*=t(null,c),l>.1)return!0;let h=e(null,c)*u,f=n(null,c)*u,d=l*r;for(let p=1;p<o.length;p++){let m=o[p-1],_=o[p],v=_.pos.clone().sub(m.pos),x=v.length(),y=x>f?f:x<h?h:null;if(y===null)continue;let M=v.multiplyScalar((y-x)/Math.max(x,1e-6)*d),b=m.forceScale===0;_.forceScale===0?b||m.pos.sub(M):b?_.pos.add(M):(m.pos.addScaledVector(M,-.5),_.pos.addScaledVector(M,.5))}return!0}}});Object.assign(Ct,{C_OP_SetControlPointRotation(i){let t=Y(i.m_vecRotAxis,[0,0,1]),e=A(i.m_flRotRate,180),n=i.m_nCP??0,s=i.m_nLocalCP??-1;return(r,a,o)=>{let l=t(null,o),c=l.x===0?new g(0,0,1):l.clone().normalize();s>-1&&c.applyQuaternion(o.cp(s).quat),o.setCPRotation(n,o.cp(n).quat.clone().multiply(new Q().setFromAxisAngle(c,e(null,o)*Math.PI/180*a)).normalize())}},C_OP_SetRandomControlPointPosition(i){let t=i.m_nCP1??1,e=U(i.m_vecCPMinPos),n=U(i.m_vecCPMaxPos),s=i.m_bUseWorldLocation,r=i.m_nHeadLocation??0,a=i.m_bOrient,o=A(i.m_flReRandomRate,-1),l=A(i.m_flInterpolation,1),c=()=>new g(C(e.x,n.x,z()),C(e.y,n.y,z()),C(e.z,n.z,z())),u=null,h=-1/0;return(f,d,p)=>{u||(u=c());let m=o(null,p),_=h===-1/0?1:l(null,p);p.age>=h+m&&(u=c(),h=m<0?1/0:p.age),Pe(p,t,p.cp(t).pos.clone().lerp(s?u.clone():u.clone().applyMatrix4(p.cp(r).matrix()),_)),a&&p.setCPRotation(t,Xi(Sr(p.cp(r))))}},C_OP_HSVShiftToCP(i){let t=i.m_nColorCP??60,e=i.m_nColorGemEnableCP??61,n=i.m_nOutputCP??62,s=Aa(fr(i.m_DefaultHSVColor));return(r,a,o)=>{if(On(o,e).x<=0){Pe(o,n,new g);return}let l=Aa(On(o,t).divideScalar(255)),c=(l.x-s.x)/360;c<0&&(c+=1),Pe(o,n,new g(s.y>0&&s.z>0?c:0,(s.y>0?l.y/s.y:1)-1,(s.z>0?l.z/s.z:1)-1))}},C_OP_DistanceBetweenCPsToCP(i){let t=i.m_flInputMin??0,e=i.m_flInputMax??128,n=i.m_flOutputMin??0,s=i.m_flOutputMax??1,r=i.m_nStartCP??0,a=i.m_nEndCP??1,o=i.m_nOutputCP??2,l=Math.min(2,Math.max(0,i.m_nOutputCPField??0));return(c,u,h)=>{let f=On(h,o);l>=0&&l<=2&&f.setComponent(l,_t(h.cp(r).pos.distanceTo(h.cp(a).pos),t,e,n,s)),Pe(h,o,f)}},C_OP_SetControlPointToVectorExpression(i){let t=i.m_nOutputCP??2,e=Y(i.m_vInput1),n=Y(i.m_vInput2),s=A(i.m_flLerp),r={ADD:(a,o)=>a.add(o),SUBTRACT:(a,o)=>a.sub(o),MUL:(a,o)=>a.multiply(o),DIVIDE:(a,o)=>a.divide(o),INPUT_1:a=>a,MIN:(a,o)=>a.min(o),MAX:(a,o)=>a.max(o),CROSSPRODUCT:(a,o)=>a.cross(o),LERP:(a,o,l)=>a.lerp(o,s(null,l))}[String(i.m_nExpression??"VECTOR_EXPRESSION_ADD").replace("VECTOR_EXPRESSION_","")]||(()=>new g);return(a,o,l)=>Pe(l,t,r(e(null,l).clone(),n(null,l).clone(),l))},C_OP_RampCPLinearRandom(i){let t=i.m_nOutControlPointNumber??1,e=U(i.m_vecRateMin),n=U(i.m_vecRateMax);return(s,r,a)=>{let o=new g(C(e.x,n.x,J(a.seed,211)),C(e.y,n.y,J(a.seed,212)),C(e.z,n.z,J(a.seed,213)));Pe(a,t,On(a,t).addScaledVector(o,r))}}});function Aa(i){let t=Math.max(i.x,i.y,i.z),e=t-Math.min(i.x,i.y,i.z),n=t===0?0:e/t;if(n===0)return new g(0,0,t);let s=60*(i.x===t?(i.y-i.z)/e:i.y===t?(i.z-i.x)/e+2:(i.x-i.y)/e+4);return s<0&&(s+=360),new g(s,n,t)}function wa(i,t,e,n){if(n)return 1/((t.distanceTo(e)+on)/(i.distanceTo(t)+on));let s=e.clone().sub(t),r=s.lengthSq();return r<1e-5?0:s.dot(i.clone().sub(t))/r}var nn=(i,t,e)=>i===S.Alpha||i===S.AlphaAlternate?[H(t),H(e)]:[t,e];Object.assign(Ct,{C_OP_RemapControlPointDirectionToVector(i){let t=N(i.m_nFieldOutput,S.Position),e=i.m_flScale??1,n=i.m_nControlPointNumber??0;return(s,r,a)=>{let o=Sr(a.cp(n)).multiplyScalar(e);for(let l of s)l.setV(t,o)}},C_OP_CycleScalar(i){let t=N(i.m_nDestField,S.Alpha),e=i.m_flStartValue??0,n=i.m_flEndValue??1,s=i.m_flCycleTime??1,r=i.m_bDoNotRepeatCycle,a=i.m_bSynchronizeParticles,o=i.m_nCPScale??-1,l=i.m_nCPFieldMin??0,c=i.m_nCPFieldMax??0,u=i.m_nSetMethod,h=(r?.5:1)/Math.max(on,s),f=r?s:1/0,d=(p,m)=>m>=0&&m<=2?p.getComponent(m):0;return(p,m,_,v)=>{let x=e,y=n;if(o>=0){let M=_.cp(o).pos;l>=0&&(x*=d(M,l)),c>=0&&(y*=d(M,c))}for(let M of p){let b=Math.min(a?_.age:M.age,f)*h;b-=Math.floor(b),M.setS(t,C(M.getS(t),yt(M,t,x+(y-x)*2*Math.min(b,1-b),u,m),v))}}},C_OP_LockToSavedSequentialPath(i){let t=i.m_PathParams,e=Nn(t?.m_nStartControlPointNumber??0),n=Nn(t?.m_nEndControlPointNumber??0),s=i.m_bCPPairs,r=s?Math.max(n-e,1):1,a=[];return(o,l,c)=>{let u=Array.from({length:r},(h,f)=>Un(t,c,s?e+f:e,s?e+f+1:n));u.forEach((h,f)=>{a[f]??=h});for(let h of o){let f=Math.min(r-1,Math.max(0,Math.trunc(h.hbo.y-e))),d=Ie(u[f],h.hbo.x).sub(Ie(a[f],h.hbo.x)).multiplyScalar(l>0?Math.min(h.age,l)/l:1);h.pos.add(d),h.prev.add(d)}u.forEach((h,f)=>{a[f]=h})}},C_OP_LockToSavedSequentialPathV2(i){let t=i.m_PathParams,e=Nn(t?.m_nStartControlPointNumber??0),n=Nn(t?.m_nEndControlPointNumber??0),s=i.m_bCPPairs&&Math.abs(n-e)>1,r=new Map;return(a,o,l)=>{let c=new Map;for(let u of a){let h=Nn(Math.trunc(u.hbo.y));c.has(h)||(c.set(h,Un(t,l,h,s?Math.trunc(u.hbo.z):n)),r.has(h)||r.set(h,c.get(h)));let f=Ie(c.get(h),u.hbo.x).sub(Ie(r.get(h),u.hbo.x)).multiplyScalar(o>0?Math.min(u.age,o)/o:1);u.pos.add(f),u.prev.add(f)}r=c}},C_OP_NormalizeVector(i){let t=N(i.m_nFieldOutput,S.Position),e=i.m_flScale??1;return n=>{for(let s of n){let r=s.getV(t).clone();r.z+=on,s.setV(t,r.normalize().multiplyScalar(e))}}},C_OP_RemapVelocityToVector(i){let t=N(i.m_nFieldOutput,S.Position),e=i.m_flScale??1,n=i.m_bNormalize;return t===S.Position||t===S.PositionPrevious?null:(s,r,a)=>{let o=e/Math.max(1e-20,a.prevDt);for(let l of s){let c=l.pos.clone().sub(l.prev);n?c.lengthSq()>0&&l.setV(t,c.normalize().multiplyScalar(e)):l.setV(t,c.multiplyScalar(o))}}},C_OP_RemapTransformOrientationToRotations(i){let t=it(i.m_TransformInput,0),e=U(i.m_vecRotation).multiplyScalar(Math.PI/180),n=i.m_bUseQuat,s=i.m_bWriteNormal,r=Na(e.y,e.z,e.x);return(a,o,l)=>{let c=new Q().setFromRotationMatrix(t(l)),u,h;if(n){let f=r.clone().multiply(c);u=Oa(f),h=new g(1,0,0).applyQuaternion(f)}else u=Yu(new g(1,0,0).applyQuaternion(c)).add(e),h=new g(Math.cos(u.x)*Math.cos(u.y),Math.cos(u.x)*Math.sin(u.y),-Math.sin(u.x));for(let f of a)s?f.setV(S.Normal,h):(f.setS(S.Pitch,u.x),f.setS(S.Yaw,u.y),f.setS(S.Roll,u.z))}},C_OP_RemapTransformOrientationToYaw(i){let t=it(i.m_TransformInput,0),e=N(i.m_nFieldOutput,S.Yaw),n=(i.m_flRotOffset??0)*Math.PI/180,s=i.m_flSpinStrength??1;return(r,a,o,l)=>{let c=new g(1,0,0).applyQuaternion(new Q().setFromRotationMatrix(t(o))),u=Math.atan2(c.y,c.x)+Math.PI+n;for(let h of r){let f=h.getS(e);h.setS(e,f+(u-f)*l*s)}}},C_OP_EndCapDecay:()=>(i,t,e)=>{if(e.endedAt===void 0)return;let n=e.age-e.endedAt;for(let s of i)(s.life<=0||s.life<=n)&&(s.dead=!0)},C_OP_ColorInterpolateRandom(i){let t=fr(i.m_ColorFadeMin),e=fr(i.m_ColorFadeMax),n=i.m_flFadeStartTime??0,s=i.m_flFadeEndTime??1,r=N(i.m_nFieldOutput,S.Color),a=i.m_bEaseInOut!==!1;return o=>{if(s!==n)for(let l of o){let c=a?new g(C(t.x,e.x,J(l.uid,103)),C(t.y,e.y,J(l.uid,107)),C(t.z,e.z,J(l.uid,109))):t.clone().lerp(e,J(l.uid,103)),u=H(wt(l.nage,n,s));a&&(u=u*u*(3-2*u)),l.setV(r,l.initV(r).clone().lerp(c,u))}}},C_OP_DistanceToTransform(i){let t=N(i.m_nFieldOutput,S.Radius),e=A(i.m_flInputMin),n=A(i.m_flInputMax,128),s=A(i.m_flOutputMin),r=A(i.m_flOutputMax,1),a=it(i.m_TransformStart,0),o=i.m_nSetMethod,l=i.m_bActiveRange,c=i.m_bAdditive,u=Y(i.m_vecComponentScale,[1,1,1]);return(h,f,d,p)=>{let m=Xt(a(d));for(let _=0;_<h.length;_+=4){let v=h.slice(_,_+4),x=[],y=v.map(M=>{let b=e(M,d)**2,T=n(M,d)**2,w=M.pos.clone().sub(m).multiply(u(M,d)).lengthSq(),[E,R]=nn(t,s(M,d),r(M,d));return x.push(!l||w<=T&&b<=w),C(E,R,H((w-b)/(T===b?1:T-b)))});x.some(Boolean)&&v.forEach((M,b)=>{let T=M.getS(t),w=(yt(M,t,y[b],o,f)-T)*(x[b]?p:0);M.setS(t,c?T+(T+w):T+w)})}}},C_OP_RemapScalar(i){let t=N(i.m_nFieldInput,S.Alpha),e=N(i.m_nFieldOutput,S.Radius),n=i.m_flInputMin??0,s=i.m_flInputMax??1,[r,a]=nn(e,i.m_flOutputMin??0,i.m_flOutputMax??1),o=i.m_bOldCode;return(l,c,u,h)=>{let f=Math.min(h,1);for(let d of l){let p=d.getS(t),m=n===s?p>=s?a:r:o?_t(p,n,s,r,a):r+(a-r)*(Math.max(n,Math.min(s,p))-n)/(s-n);d.setS(e,C(d.getS(e),m,f))}}},C_OP_RestartAfterDuration(i){let t=i.m_flDurationMin??0,e=i.m_flDurationMax??1,n=i.m_nCP??-1,s=i.m_nCPField??0,r=i.m_nChildGroupID??0,a=i.m_bOnlyChildren,o=-1,l=0,c=(u,h)=>n<0||s<0?u:u*h.cp(n).pos.getComponent(Math.min(2,s));return(u,h,f)=>{if(f.restartAt===void 0){if(!a){f.restartAt=f.age+c(C(t,e,z()),f);return}if(o<0&&(o=C(t,e,z()),l=f.age),!(f.age<=l+c(o,f))){for(let d of f.sim.children)d.groupId===r&&(d.state.restartAt=d.state.age);l=f.age,o=C(t,e,z())}}}},C_OP_LerpEndCapVector(i){let t=N(i.m_nFieldOutput,S.Position),e=U(i.m_vecOutput),n=i.m_flLerpTime??1,s=-1;return(r,a,o,l)=>{if(o.endedAt===void 0)return;if(s<0){s=o.age;for(let u of r)u.initial?.setV(t,u.getV(t))}let c=(o.age-s)/(n+on);if(!(c>1))for(let u of r)u.setV(t,u.initV(t).clone().lerp(e,c*l))}},C_OP_PlaneCull(i){let t=i.m_nPlaneControlPoint??0,e=Y(i.m_vecPlaneDirection,[0,0,1]),n=i.m_flPlaneOffset??0,s=i.m_bLocalSpace;return(r,a,o)=>{let l=e(null,o).clone();if(l.lengthSq()===0)return;s&&l.applyQuaternion(o.cp(t).quat),l.normalize();let c=o.cp(t).pos.clone().addScaledVector(l,-n);for(let u of r)l.dot(u.pos.clone().sub(c))<0&&(u.dead=!0)}},C_OP_RemapParticleCountToScalar(i){let t=A(i.m_nInputMin),e=A(i.m_nInputMax,1),n=A(i.m_flOutputMin),s=A(i.m_flOutputMax,1),r=N(i.m_nFieldOutput,S.Radius),a=i.m_nSetMethod,o=i.m_bActiveRange;return(l,c,u,h)=>{let f=Math.trunc(t(null,u)),d=Math.trunc(e(null,u)),[p,m]=nn(r,n(null,u),s(null,u));for(let _ of l)o&&(_.index<f||_.index>=d)||_.setS(r,C(_.getS(r),yt(_,r,_t(_.index,f,d,p,m),a,c),h))}},C_OP_PercentageBetweenTransforms(i){let t=N(i.m_nFieldOutput,S.Radius),e=i.m_flInputMin??0,n=i.m_flInputMax??1,[s,r]=nn(t,i.m_flOutputMin??0,i.m_flOutputMax??1),a=it(i.m_TransformStart,0),o=it(i.m_TransformEnd,0),l=i.m_nSetMethod,c=i.m_bActiveRange,u=i.m_bRadialCheck!==!1;return(h,f,d)=>{let p=Xt(a(d)),m=Xt(o(d));for(let _ of h){let v=wa(_.pos,p,m,u);c&&!(e<=v&&v<=n)||_.setS(t,yt(_,t,C(s,r,H((v-e)/(n===e?1:n-e))),l,f))}}},C_OP_PercentageBetweenTransformsVector(i){let t=N(i.m_nFieldOutput,S.Color),e=i.m_flInputMin??0,n=i.m_flInputMax??1,s=U(i.m_vecOutputMin),r=U(i.m_vecOutputMax,[1,1,1]),a=it(i.m_TransformStart,0),o=it(i.m_TransformEnd,0),l=i.m_nSetMethod,c=i.m_bActiveRange,u=i.m_bRadialCheck!==!1;return(h,f,d)=>{let p=Xt(a(d)),m=Xt(o(d));for(let _ of h){let v=wa(_.pos,p,m,u);c&&!(e<=v&&v<=n)||_.setV(t,zn(_,t,s.clone().lerp(r,H((v-e)/(n===e?1:n-e))),l,f))}}},C_OP_SetAttributeToScalarExpression(i){let t=A(i.m_flInput1,1),e=A(i.m_flInput2,0),n=N(i.m_nOutputField,S.Radius),s=i.m_nSetMethod,r=String(i.m_nExpression??"SCALAR_EXPRESSION_ADD").replace("SCALAR_EXPRESSION_",""),a={ADD:(l,c)=>l+c,SUBTRACT:(l,c)=>l-c,MUL:(l,c)=>l*c,DIVIDE:(l,c)=>c===0?0:l/c,INPUT_1:l=>l,MIN:Math.min,MAX:Math.max,MOD:(l,c)=>l%c,EQUAL:(l,c)=>l===c?1:0,GT:(l,c)=>l>c?1:0,LT:(l,c)=>l<c?1:0}[r]||(()=>0),o=["EQUAL","GT","LT"].includes(r);return(l,c,u,h)=>{for(let f of l){let d=a(t(f,u),e(f,u));f.setS(n,yt(f,n,o?d:d*h,s,c))}}},C_OP_DistanceBetweenTransforms(i){let t=N(i.m_nFieldOutput,S.Radius),e=A(i.m_flInputMin),n=A(i.m_flInputMax,128),s=A(i.m_flOutputMin),r=A(i.m_flOutputMax,1),a=it(i.m_TransformStart,0),o=it(i.m_TransformEnd,0),l=i.m_nSetMethod;return(c,u,h,f)=>{let d=Xt(a(h)).distanceTo(Xt(o(h)));for(let p of c){let m=e(p,h),_=n(p,h),v=C(s(p,h),r(p,h),H((d-m)/(_===m?1:_-m)));p.setS(t,C(p.getS(t),yt(p,t,v,l,u),f))}}},C_OP_LerpToOtherAttribute(i){let t=N(i.m_nFieldInput,S.Position),e=N(i.m_nFieldOutput,S.Position),n=A(i.m_flInterpolation,1),s=ur.has(t);return s!==ur.has(e)?null:(r,a,o,l)=>{for(let c of r){let u=H(n(c,o)*l);s?c.setV(e,c.getV(e).clone().lerp(c.getV(t),u)):c.setS(e,C(c.getS(e),c.getS(t),u))}}},C_OP_ReinitializeScalarEndCap(i){let t=N(i.m_nFieldOutput,S.Radius),[e,n]=nn(t,i.m_flOutputMin??0,i.m_flOutputMax??1),s=!1;return(r,a,o,l)=>{if(!(s||o.endedAt===void 0)){s=!0;for(let c of r)c.setS(t,C(c.getS(t),C(e,n,z()),l))}}},C_OP_RemapParticleCountOnScalarEndCap(i){let t=N(i.m_nFieldOutput,S.Radius),e=i.m_nInputMin??0,n=i.m_nInputMax??1,[s,r]=nn(t,i.m_flOutputMin??0,i.m_flOutputMax??1),a=i.m_bBackwards,o=i.m_nSetMethod,l=!1;return(c,u,h,f)=>{if(l||h.endedAt===void 0)return;l=!0;let d=c.length,p=Math.min(d,Math.max(0,a?d-n-1:e)),m=Math.min(d,Math.max(0,a?d-e:n));for(let _=p;_<m;_++){let v=c[_];v.setS(t,C(v.getS(t),yt(v,t,_t(_,p,a?m-1:m,a?r:s,a?s:r),o,u),f))}}},C_OP_LerpVector(i){let t=N(i.m_nFieldOutput,S.Position),e=U(i.m_vecOutput),n=i.m_flStartTime??0,s=i.m_flEndTime??1,r=i.m_nSetMethod,a=/INITIAL/.test(r||"");return(o,l,c,u)=>{for(let h of o){let f=zn(h,t,e,r,l);h.setV(t,(a?h.initV(t):h.getV(t)).clone().lerp(f,H(wt(h.nage,n,s))*u))}}}});var Ku={C_OP_MaintainEmitter(i){let t=A(i.m_nParticlesToMaintain,100),e=A(i.m_flStartTime),n=A(i.m_flEmissionRate,0),s=0;return{reset(){s=0},emit(r,a,o){if(a.age<e(null,a))return;let l=Math.min(Math.floor(t(null,a)),a.max)-a.sim.particles.length;if(l<=0)return;let c=n(null,a);if(c>0){s+=c*r;let u=Math.floor(s);s-=u,l=Math.min(l,u)}for(let u=0;u<l;u++)o(0)}}},C_OP_ContinuousEmitter(i){let t=A(i.m_flEmissionDuration),e=A(i.m_flStartTime),n=A(i.m_flEmitRate,100),s=0,r=0,a=!1;return{reset(){s=0,r=0,a=!1},emit(o,l,c){if(a)return;let u=l.age-l.start,h=e(null,l),f=t(null,l),d=u-o,p=u;if(!(h>p)){if(f&&(d=Math.max(h,d),p=Math.min(h+f,p)),p>d){s+=Math.max(0,n(null,l))*(p-d);let m=Math.floor(s+.001),_=m-r;if(_>0){r=m;let v=(p-d)/_;for(let x=0;x<_;x++)c(u-Math.min(d+(x+1)*v,p))}}f&&u>h+f&&(a=!0)}}}},C_OP_InstantaneousEmitter(i){let t=A(i.m_nParticlesToEmit,100),e=A(i.m_flStartTime),n=i.m_nSnapshotControlPoint??-1,s=!1;return{reset(){s=!1},emit(r,a,o){if(s)return;let l=e(null,a),c=a.age-a.start;if(c<l)return;s=!0;let u=n>=0&&a.snapshot(n)?a.snapshot(n).count:Math.floor(t(null,a));u=Math.min(u,a.max);for(let h=0;h<u;h++)o(c-l)}}},C_OP_NoiseEmitter(i){let t=A(i.m_flEmissionDuration),e=A(i.m_flStartTime),n=A(i.m_flNoiseScale,.1),s=A(i.m_flOutputMin),r=A(i.m_flOutputMax,100),a=i.m_flOffset??0,o=1,l=0,c=!1;return{reset(){o=1,l=0,c=!1},emit(u,h,f){if(c)return;let d=h.age-h.start,p=e(null,h),m=t(null,h),_=d-u,v=d;if(!(p>v)){if(m&&(_=Math.max(p,_),v=Math.min(p+m,v)),v>_){let x=(d+a)*n(null,h),y=Zi(x,x,x),M=s(null,h),b=r(null,h),T=Math.max(0,M+.5*(b-M)+.5*(b-M)*y);o+=T*(v-_);let w=Math.floor(o),E=w-l;if(E>0){l=w;let R=(v-_)/E;for(let P=0;P<E;P++)f(d-Math.min(_+(P+1)*R,v))}}m&&d>p+m&&(c=!0)}}}}},rn=class{constructor(){this.pos=new g,this.quat=new Q}matrix(){return new X().compose(this.pos,this.quat,new g(1,1,1))}},dr=class{constructor(t,e){this.sim=t,this.parent=e,this.own=new Map,this.attachmentPoints=new Map,this.age=0,this.start=0,this.prevDt=0,this.seed=Math.floor(z()*1e6)}get max(){return this.sim.maxParticles}get model(){return this.sim.root.model}cp(t){return this.own.get(t)||this.attachmentPoints.get(t)||(this.parent?this.parent.cp(t):this.sim.root.cps.get(t)||this.sim.root.cps.get(0)||new rn)}setCP(t,e){let n=this.own.get(t)||new rn;n.pos.copy(e),this.own.set(t,n)}setCPRotation(t,e){let n=this.own.get(t)||Object.assign(new rn,{pos:this.cp(t).pos.clone()});n.quat.copy(e),this.own.set(t,n)}override(t,e,n,s=!1){let r=this.own.get(t)||new rn;r.pos.copy(e),n&&r.quat.copy(n),this.own.set(t,r),s&&n&&(this.parentTurns||=new Set).add(t)}snapshot(t){return this.parent?.snapshotOn(t)||this.snapshotOn(t)||this.sim.snapshot||this.parent?.snapshot(t)||null}snapshotOn(t){return this.parent?.snapshotOn(t)||(this.sim.snapshot&&this.sim.snapshotCP===t?this.sim.snapshot:null)}},pr=class i{constructor(t,e,n=null,s=null){this.def=t,this.lib=e,this.root=n||this,this.children=[],this.particles=[],this.emitted=0,n||(this.cps=new Map,this.model=null),this.state=new dr(this,s),this.maxParticles=Math.min(Number.isFinite(t.m_nMaxParticles)&&t.m_nMaxParticles>0?t.m_nMaxParticles:1e3,2e3);let r=t.m_ConstantColor||[255,255,255,255];this.constants={color:new g(r[0]/255,r[1]/255,r[2]/255),alpha:(r[3]??255)/255,radius:t.m_flConstantRadius??5,life:t.m_flConstantLifespan??1,roll:(t.m_flConstantRotation??0)*Math.PI/180,rollSpeed:(t.m_flConstantRotationSpeed??0)*Math.PI/180,seq:t.m_nConstantSequenceNumber??0},this.maxStep=t.m_flMaximumTimeStep??.1,this.preSim=t.m_flPreSimulationTime??0,this.groupId=t.m_nGroupID??0;let a=(o,l)=>(o||[]).filter(c=>!c.m_bDisableOperator).map(c=>{let u=l[c._class];if(!u)return e.unsupported.add(c._class),null;let h=u(c);return h?{fn:h,strength:Wi(c),endcap:Gu(c)}:null}).filter(Boolean);this.pre=a(t.m_PreEmissionOperators,Ct),this.emitters=a(t.m_Emitters,Ku),this.version=t.m_nBehaviorVersion??0,this.firstMultiple=t.m_nFirstMultipleOverride_BackwardCompat??-1,this.inits=(t.m_Initializers||[]).map((o,l)=>{if(o.m_bDisableOperator||Hu(o))return null;let c=Vn[o._class];if(!c)return e.unsupported.add(o._class),null;let u=c(o);return u?{fn:u,index:l,fields:Wu(o),strength:o.m_flOpStrength!==void 0?Wi(o):null}:null}).filter(Boolean),this.forces=a(t.m_ForceGenerators,Ct),this.ops=a(t.m_Operators,Ct),this.constraints=a(t.m_Constraints,Ct),this.passes=this.constraints.length?Math.max(1,...(t.m_Operators||[]).filter(o=>o._class==="C_OP_BasicMovement"&&!o.m_bDisableOperator).map(o=>o.m_nMaxConstraintPasses??3)):1,this.renderers=(t.m_Renderers||[]).filter(o=>!o.m_bDisableOperator).map(o=>{let l=e.renderer(o,this);return l&&(l.colorScale=ch(o)),l&&o.m_flOpStrength!==void 0&&(l.strength=Wi(o)),l}).filter(Boolean),this.snapshot=t.m_hSnapshot?e.snapshot(t.m_hSnapshot):null,this.snapshot&&(this.snapshot.sim=this),this.snapshotCP=t.m_nSnapshotControlPoint??0;for(let o of t.m_Children||[]){if(o.m_bEndCap||o.m_bDisableChild)continue;let l=e.system(o.m_ChildRef);if(!l)continue;let c=new i(l,e,this.root,this.state);c.delay=o.m_flDelay??0,this.children.push(c)}this.delay=0,this.stopped=!1}stopEmission(){for(let t of this.all())t.stopped||(t.stopped=!0,t.state.endedAt=t.state.age)}get finished(){return this.stopped&&this.count()===0}dispose(){for(let t of this.all())for(let e of t.renderers)e.dispose()}emit(t){if(this.particles.length>=this.maxParticles)return;let e=new cr(this.constants);e.sys=this.state,e.uid=this.emitted++,e.id=e.uid,e.index=this.particles.length,e.pos.copy(this.state.cp(0).pos),e.created=this.state.age-t,e.age=t;let n=new Set([S.CreationTime]);for(let s of this.inits)if(!(this.version<6&&(this.firstMultiple<0||s.index<this.firstMultiple)&&s.fields.length&&s.fields.every(r=>n.has(r)))&&!(s.strength&&s.strength(this.state)<=0)){if(s.fn(e,this.state),e.dead)return;for(let r of s.fields)n.add(r)}e.prev.copy(e.pos).addScaledVector(e.vel,-(this.state.prevDt||this.dt||this.maxStep)),e.initial=e.snapshot(),this.particles.push(e)}update(t,e=!0){let n=this.studioColorTarget;if(n||this.studioColorMix){let r=1-Math.exp(-t*20);this.studioColorMix=Dn.lerp(this.studioColorMix??0,n?1:0,r),n&&(this.studioColor??=new g(...n)).lerp(Ba.fromArray(n),r),!n&&this.studioColorMix<.001&&(this.studioColorMix=0,this.studioColor=null)}if(this.delay>0&&(this.delay-=t,this.delay>0))return;if(e&&this.preSim>0&&!this.preSimDone){this.preSimDone=!0;for(let r=0;r<this.preSim;r+=this.maxStep)this.step(this.maxStep)}let s=Math.min(t,this.maxStep*10);for(;s>1e-6;){let r=Math.min(s,this.maxStep);s-=r,this.step(r)}for(let r of this.children)r.update(t,e)}step(t){let e=this.state;this.dt=t,e.age+=t;for(let n of this.particles)n.age=e.age-n.created;for(let n of this.pre){if(!this.runs(n))continue;let s=n.strength(e);s>0&&n.fn(this.particles,t,e,s)}if(!this.stopped)for(let n of this.emitters)this.runs(n)&&n.fn.emit(t,e,s=>this.emit(s));for(let n of this.ops){if(!this.runs(n))continue;let s=n.strength(e);s>0&&n.fn(this.particles,t,e,s)}this.constrain(t),this.particles.some(n=>n.dead)&&(this.particles=this.particles.filter(n=>!n.dead)),this.particles.forEach((n,s)=>{n.index=s}),e.prevDt=t,e.restartAt!==void 0&&e.age>e.restartAt&&this.restart()}runs(t){return t.endcap===null||t.endcap===this.stopped}constrain(t){let e=this.constraints.length,n=new Array(e).fill(!1);for(let s=0;s<this.passes;s++){let r=!1;for(let a=0;a<e;a++){if(n[a])continue;n[a]=!0;let o=this.constraints[a];!this.runs(o)||o.strength(this.state)<=0||o.fn(this.particles,t,this.state)&&(r=!0,n.fill(!1),n[a]=!0)}if(!r)break}}restart(){let t=this.state;if(t.restartAt=void 0,!this.stopped){t.start=t.age;for(let e of this.emitters)e.fn.reset();for(let e of this.children)e.restart()}}render(t,e){for(let n of this.renderers){let s=n.batch?.mesh.material.uniforms.studioGemMix;s&&(s.value=this.studioColorMix??0),n.update(n.strength&&n.strength(this.state)<=0?[]:this.particles,this.state,t,e)}for(let n of this.children)n.render(t,e)}*all(){yield this;for(let t of this.children)yield*t.all()}count(){let t=this.particles.length;for(let e of this.children)t+=e.count();return t}},$u=`
attribute vec4 color; attribute vec4 uvA; attribute vec4 uvB; attribute float blend; attribute vec4 layer;
varying vec4 vColor; varying vec2 vUvA; varying vec2 vUvB; varying float vBlend; varying vec2 vCard; varying vec2 vLayer;
void main() { vCard = uv; vColor = color; vUvA = mix(uvA.xy, uvA.zw, uv); vUvB = mix(uvB.xy, uvB.zw, uv); vBlend = blend; vLayer = uv * layer.zw + layer.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,Qu=`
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
}`,ju={tSceneDepth:{value:null},uSceneSize:{value:new $(1,1)},uNear:{value:.1},uFar:{value:100},uSoft:{value:!1}},th=6,eh=["RGB","RGBA","A","RGB_A","RGB_ALPHAMASK","RGB_RGBMASK","RGBA_RGBALPHA","A_RGBALPHA","RGB_A_RGBALPHA","R","G","B","RALPHA","GALPHA","BALPHA"].map(i=>`SPRITECARD_TEXTURE_CHANNEL_MIX_${i}`);function nh(i){let t=new Uint8Array(256);for(let n=0;n<64;n++){let s=n/63,r=i.findIndex(c=>c.at>=s),a=r<0?i[i.length-1]:i[Math.max(r-1,0)],o=r<0?a:i[r],l=o.at>a.at?(s-a.at)/(o.at-a.at):0;for(let c=0;c<4;c++)t[n*4+c]=Math.round((a.color[c]??255)*(1-l)+(o.color[c]??255)*l)}let e=new te(t,64,1,In);return e.colorSpace=ft,e.minFilter=e.magFilter=Fi,e.wrapS=e.wrapT=Se,e.needsUpdate=!0,e}function ih(i,t){let e=i.texture,n=t.m_nOutputBlendMode==="PARTICLE_OUTPUT_BLEND_MODE_ADD"?1:t.m_nOutputBlendMode==="PARTICLE_OUTPUT_BLEND_MODE_MOD2X"?5:0,s=/ON_/.test(t.m_nFeatheringMode||"")?A(t.m_flFeatheringMaxDist,th)(null,null)*.0254:0,r=new bn({vertexShader:$u,fragmentShader:Qu,transparent:!0,depthWrite:!1,side:tn,uniforms:{studioRefract:{value:t.studioRefract===!0},refractShade:{value:.6*Math.min(1,Math.abs(t.m_flRefractAmount??.1))},studioGemMix:{value:0},studioRecolor:{value:t.m_bStudioRecolor===!0},map:{value:e},alphaMask:{value:i.maskTexture||e},useAlphaMask:{value:!!i.maskTexture},alphaFromLuma:{value:!!i.alphaFromLuma},alphaChannelFromLuma:{value:!!i.alphaChannelFromLuma},studioSoftDisc:{value:t.studioSoftDisc===!0||!!i.tiled},overbright:{value:A(t.m_flOverbrightFactor,1)(null,null)},addSelf:{value:1+A(t.m_flAddSelfAmount,0)(null,null)},saturateColor:{value:t.m_bSaturateColorPreAlphaBlend!==!1},mode:{value:n},blendFrames:{value:t.m_bBlendFramesSeq0!==!1},...ju,uFeather:{value:s},channels:{value:eh.indexOf(i.channel??"SPRITECARD_TEXTURE_CHANNEL_MIX_RGBA")},useGradient:{value:!!i.gradient},gradientMap:{value:i.gradient?nh(i.gradient.stops):null},gradientTurns:{value:i.gradient?.turns??0},gradientOffset:{value:new $(...i.gradient?.offset??[0,0])},globalTint:{value:new g(1,1,1)},useLayer:{value:!!i.multiply},layerLuma:{value:!!i.multiply?.luma},layerMap:{value:i.multiply?.texture??null},layerBlend:{value:i.multiply?.blend??0}}});return n===5?Object.assign(r,{blending:en,blendSrc:Fs,blendDst:Os,blendEquation:de,blendSrcAlpha:Pn,blendDstAlpha:Ce,blendEquationAlpha:de}):Object.assign(r,{blending:en,blendSrc:Ce,blendDst:Ni,blendEquation:de,premultipliedAlpha:!0}),r}var lr=i=>i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4),Fa=[0,0,1,1];function sh(i,t,e){if(!i)return Fa;let n=i.field===null?1:t.getS(i.field)||1,s=t.uid+t.sys.seed,r=e?.age??0;return[i.offset[0]+i.rate[0]*r+(i.random?J(s,91):0),i.offset[1]+i.rate[1]*r+(i.random?J(s,92):0),1/((i.scale[0]||1)*n),1/((i.scale[1]||1)*n)]}var kn=class{constructor(t,e,n,s){this.linear=n.m_bGammaCorrectVertexColors!==!1&&n.m_nOutputBlendMode!=="PARTICLE_OUTPUT_BLEND_MODE_MOD2X",this.capacity=s;let r=new Wt;this.pos=new Float32Array(s*12),this.uv=new Float32Array(s*8),this.col=new Float32Array(s*16),this.ua=new Float32Array(s*16),this.ub=new Float32Array(s*16),this.bl=new Float32Array(s*4),this.ly=new Float32Array(s*16);let a=new Uint32Array(s*6);for(let o=0;o<s;o++)a.set([o*4,o*4+1,o*4+2,o*4,o*4+2,o*4+3],o*6);r.setIndex(new dt(a,1));for(let[o,l,c]of[["position",this.pos,3],["uv",this.uv,2],["color",this.col,4],["uvA",this.ua,4],["uvB",this.ub,4],["blend",this.bl,1],["layer",this.ly,4]])r.setAttribute(o,new dt(l,c).setUsage(pe));for(let o=0;o<s;o++)this.uv.set([0,1,0,0,1,0,1,1],o*8);r.setDrawRange(0,0),this.mesh=new he(r,ih(e,n)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,t.add(this.mesh),this.n=0}begin(){this.n=0}quad(t,e,n,s,r,a=Fa){if(this.n>=this.capacity||!Number.isFinite(r)||!t.every(l=>Number.isFinite(l.x+l.y+l.z))||!(Array.isArray(e[0])?e.flat():e).every(Number.isFinite)||!n.every(Number.isFinite)||!s.every(Number.isFinite))return;let o=this.n++;for(let l=0;l<4;l++){this.pos.set([t[l].x,t[l].y,t[l].z],o*12+l*3);let c=Array.isArray(e[0])?e[l]:e;this.col.set(this.linear?[lr(c[0]),lr(c[1]),lr(c[2]),c[3]]:c,o*16+l*4),this.ua.set(n,o*16+l*4),this.ub.set(s,o*16+l*4),this.bl[o*4+l]=r,this.ly.set(a,o*16+l*4)}}end(){let t=this.mesh.geometry;t.setDrawRange(0,this.n*6);for(let e of["position","color","uvA","uvB","blend","layer"])t.attributes[e].needsUpdate=!0}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}};function Ua(i,t,e,n){let s=i?.sequences;if(!s?.length)return null;let r=s[t.seq%s.length];if(!r?.frames.length)return null;if(r.frames.length<2)return{a:r.frames[0].uv,b:r.frames[0].uv,fa:r.frames[0],fb:r.frames[0],t:0};let a=r.frames.reduce((c,u)=>c+u.time,0)||r.frames.length,o=(n==="ANIMATION_TYPE_FIT_LIFETIME"?t.nage:t.age)*e,l=a*(r.clamp?H(o):o-Math.floor(o));Number.isFinite(l)||(l=0);for(let c=0;c<r.frames.length;c++){let u=r.frames[c];if(l<u.time||c===r.frames.length-1){let h=r.clamp?Math.min(c+1,r.frames.length-1):(c+1)%r.frames.length;return{a:u.uv,b:r.frames[h].uv,fa:u,fb:r.frames[h],t:u.time>0?H(l/u.time):0}}l-=u.time}return null}var rh="materials/particle/particle_glow_05.vtex",ah="materials/particle/particle_glow_01.vtex",oh="materials/particle/smoke1/smoke1.vtex",Ca=i=>/smoke/.test(i)?oh:ah,Yi=[0,0,1,1],lh=new g(0,0,1);function Mr(i,t){let e=new V().setFromMatrix4(t.clone().multiply(i.matrixWorld)),n=new g(1,0,0).applyMatrix3(e).normalize(),s=new g(0,1,0).applyMatrix3(e).normalize(),r=new g().setFromMatrixPosition(i.matrixWorld).applyMatrix4(t);return{right:n,up:s,eye:r}}var ch=i=>{if(!i.m_vecColorScale)return null;let t=Y(i.m_vecColorScale,[1,1,1]);return(e,n)=>t(e,n)},Ba=new g,Hn=(i,t,e)=>{let{studioColor:n,studioColorMix:s}=e.sim,r=n?Ba.copy(t.color).lerp(n,s):t.color;if(!i)return[r.x,r.y,r.z];let a=i(t,e);return[r.x*a.x,r.y*a.y,r.z*a.z]},mr=class{constructor(t,e,n){this.r=t,this.lib=e;let s=e.materials?.[t.m_hMaterial],r=Sa(t.m_hMaterial,s);this.material=new Tn({color:new k().setRGB(...r.tint.slice(0,3)),vertexColors:!0,roughness:r.roughness,metalness:r.metalness,clearcoat:r.clearcoat,transparent:!0,opacity:r.opacity,side:tn});let a=s?.textures?.g_tNormal;a&&e.textures?.[a]&&(this.material.normalMap=e.texture({m_hTexture:a}).texture),this.surface=new ki(28,this.material,!1,!0,16e3),this.surface.frustumCulled=!1,e.group.add(this.surface),e.unsupported.add("C_OP_RenderBlobs: approximate metaball surface")}update(t,e){this.surface.reset();let n=t.filter(l=>l.alpha>1/255);if(this.surface.visible=!!n.length,!n.length)return;let s=new Vt;for(let l of n)s.expandByPoint(l.pos);let r=Math.max(this.r.m_cutoffRadius??13,...n.map(l=>l.radius)),a=s.getCenter(new g),o=Math.max(32,s.getSize(new g).length()+r*4);this.surface.position.copy(a),this.surface.scale.setScalar(o/2);for(let l of n.slice(0,256)){let c=l.pos.clone().sub(a).divideScalar(o).addScalar(.5),u=Math.max(this.r.m_renderRadius??4,l.radius*.5)/o,h=Hn(this.colorScale,l,e);this.surface.addBall(c.x,c.y,c.z,u*u*92,12,new k().setRGB(...h))}this.material.opacity=Math.min(1,Math.max(...n.map(l=>l.alpha))),this.surface.update()}dispose(){this.lib.group.remove(this.surface),this.surface.geometry.dispose(),this.material.dispose()}};function za(i){let t=i.VisibilityInputs;if(!t||t.m_flDistanceInputMin===void 0&&t.m_flDistanceInputMax===void 0)return null;let e=t.m_flDistanceInputMin??0,n=t.m_flDistanceInputMax??0,s=t.m_flAlphaScaleMin??0,r=t.m_flAlphaScaleMax??1;return n>e?a=>_t(a,e,n,s,r):null}var Va=(i,t)=>i.m_bTintByGlobalLight&&typeof t.options.globalLight=="function"?t.options.globalLight:null;function ka(i,t,e,n){if(!i||!e.length)return;let s=n.clone().sub(e[0].pos);s.lengthSq()<1e-8||t.mesh.material.uniforms.globalTint.value.copy(i(s.normalize()))}var Bn=class{dispose(){this.batch.dispose()}constructor(t,e,n){let s=e.texture(t);this.info=s.info,this.batch=new kn(e.group,s,t,n.maxParticles),this.rate=t.m_flAnimationRate??.1,this.type=t.m_nAnimationType,this.layer=s.multiply??null,this.orient=t.m_nOrientationType,this.radiusScale=A(t.m_flRadiusScale,1),this.alphaScale=A(t.m_flAlphaScale,1),this.minSize=A(t.m_flMinSize,0)(),this.maxSize=A(t.m_flMaxSize,5e3)(),this.fadeStart=A(t.m_flStartFadeSize,1e8)(),this.fadeEnd=A(t.m_flEndFadeSize,2e8)(),this.dotStart=t.m_flStartFadeDot??1,this.dotEnd=t.m_flEndFadeDot??2,this.seen=e.options.distanceFade?za(t):null,this.light=Va(t,e)}update(t,e,n,s){let r=this.batch,{right:a,up:o,eye:l}=Mr(n,s);r.begin(),ka(this.light,r,t,l);for(let c of t){let u=l.distanceTo(c.pos),h=c.radius*this.radiusScale(c,e),f=1;if(h>this.fadeStart*u){if(h>=this.fadeEnd*u)continue;f=1-wt(h,this.fadeStart*u,this.fadeEnd*u)}this.seen&&(f*=this.seen(u)),h=Math.min(Math.max(h,this.minSize*u),this.maxSize*u);let d=this.orient==="PARTICLE_ORIENTATION_ALIGN_TO_PARTICLE_NORMAL"?c.normal:this.orient==="PARTICLE_ORIENTATION_WORLD_Z_ALIGNED"?lh:null;if(d&&this.dotEnd<this.dotStart){let L=Math.abs(d.clone().normalize().dot(l.clone().sub(c.pos).normalize()));f*=H((L-this.dotEnd)/(this.dotStart-this.dotEnd))}let p=c.alpha*this.alphaScale(c,e)*f;if(h<=0||p<1/255)continue;let m,_;if(this.orient==="PARTICLE_ORIENTATION_ALIGN_TO_PARTICLE_NORMAL"){let L=c.normal.clone().normalize(),I=Math.abs(L.z)>.1?new g(0,-1,0):new g(0,0,1);_=L.clone().cross(I).normalize(),m=_.clone().cross(L)}else this.orient==="PARTICLE_ORIENTATION_WORLD_Z_ALIGNED"?(m=new g(0,-1,0),_=new g(1,0,0)):(m=a.clone(),_=o.clone());let v=Math.cos(c.rot.z),x=Math.sin(c.rot.z),y=m.clone().multiplyScalar(v).addScaledVector(_,x).multiplyScalar(h),M=_.clone().multiplyScalar(v).addScaledVector(m,-x).multiplyScalar(h),b=c.pos.clone(),T=Ua(this.info,c,this.rate,this.type),w=Yi,E=Yi;if(T){let L=K=>{let[Z,j,st,et]=K.uv,[ht,nt,St,It]=K.crop||K.uv,Mt=st-Z||1,bt=et-j||1;return[(ht-Z)/Mt,(nt-j)/bt,(St-Z)/Mt,(It-j)/bt]},I=L(T.fa),B=L(T.fb),F=[Math.min(I[0],B[0]),Math.min(I[1],B[1]),Math.max(I[2],B[2]),Math.max(I[3],B[3])],W=K=>{let[Z,j,st,et]=K.uv;return[Z+F[0]*(st-Z),j+F[1]*(et-j),Z+F[2]*(st-Z),j+F[3]*(et-j)]};b.addScaledVector(y,F[2]+F[0]-1).addScaledVector(M,1-F[1]-F[3]),y.multiplyScalar(F[2]-F[0]),M.multiplyScalar(F[3]-F[1]),w=W(T.fa),E=W(T.fb)}let[R,P,D]=Hn(this.colorScale,c,e);r.quad([b.clone().sub(y).sub(M),b.clone().sub(y).add(M),b.clone().add(y).add(M),b.clone().add(y).sub(M)],[R*f,P*f,D*f,p],w,E,T?T.t:0,sh(this.layer,c,e))}r.end()}},_r=class{dispose(){this.batch.dispose()}constructor(t,e,n){let s=e.texture(t);this.info=s.info,this.batch=new kn(e.group,s,t,n.maxParticles),this.min=t.m_flMinLength??0,this.max=t.m_flMaxLength??2e3,this.radiusScale=A(t.m_flRadiusScale,1),this.alphaScale=A(t.m_flAlphaScale,1),this.tail=A(t.m_flTailAlphaScale,1),this.head=A(t.m_flHeadAlphaScale,1),this.ignoreDT=t.m_bIgnoreDT,this.lengthScale=t.m_flLengthScale??1,this.fadeIn=t.m_flLengthFadeInTime??0,this.ratio=t.m_flConstrainRadiusToLengthRatio??1,this.shift=t.m_flForwardShift??0;let r=t.m_vecTexturesInput?.[0]?.m_TextureControls;this.flipV=r&&A(r.m_flFinalTextureScaleV,1)()<0,this.rate=t.m_flAnimationRate??.1,this.type=t.m_nAnimationType,this.seen=e.options.distanceFade?za(t):null,this.light=Va(t,e)}update(t,e,n,s){let r=this.batch,{eye:a}=Mr(n,s);r.begin(),ka(this.light,r,t,a);let o=this.ignoreDT||!e.sim.dt?1:1/e.sim.dt;for(let l of t){let c=l.prev.clone().sub(l.pos),u=c.length();if(u<1e-6)continue;let h=c.divideScalar(u),f=this.lengthScale*l.trail*u*o;if(this.fadeIn>0&&(f*=Math.min(1,l.age/this.fadeIn)),f=Math.min(this.max,Math.max(this.min,f)),f<=0)continue;let d=Math.min(l.radius*this.radiusScale(l,e),this.ratio*f),p=l.alpha*l.alpha2*this.alphaScale(l,e)*(this.seen?this.seen(a.distanceTo(l.pos)):1);if(d<=0||p<1/255)continue;let m=l.pos.clone().addScaledVector(h,f*(.5-this.shift)),_=h.clone().multiplyScalar(f/2),v=h.clone().cross(a.clone().sub(l.pos));v.lengthSq()<1e-8&&(v=h.clone().cross(new g(0,0,1))),v.normalize().multiplyScalar(d);let x=Ua(this.info,l,this.rate,this.type),y=x?x.a:Yi,M=x?x.b:Yi;this.flipV&&(y=[y[0],y[3],y[2],y[1]],M=[M[0],M[3],M[2],M[1]]);let b=Hn(this.colorScale,l,e),T=[...b,p*this.head(l,e)],w=[...b,p*this.tail(l,e)];r.quad([m.clone().sub(v).sub(_),m.clone().sub(v).add(_),m.clone().add(v).add(_),m.clone().add(v).sub(_)],[T,w,w,T],y,M,x?x.t:0)}r.end()}},gr=class{dispose(){this.batch.dispose()}constructor(t,e,n){let s=e.texture(t);this.batch=new kn(e.group,s,t,n.maxParticles),this.radiusScale=A(t.m_flRadiusScale,1),this.alphaScale=A(t.m_flAlphaScale,1),this.vWorld=t.m_flTextureVWorldSize??10,this.vScroll=t.m_flTextureVScrollRate??0,this.info=s.info}update(t,e,n,s){let r=this.batch,{eye:a}=Mr(n,s);if(r.begin(),t.length<2)return r.end();let o=[...t].sort((c,u)=>c.uid-u.uid),l=e.age*this.vScroll/this.vWorld;for(let c=0;c<o.length-1;c++){let u=o[c],h=o[c+1],f=h.pos.clone().sub(u.pos),d=f.length();if(d<1e-4)continue;f.divideScalar(d);let p=f.clone().cross(a.clone().sub(u.pos)).normalize().multiplyScalar(u.radius*this.radiusScale(u,e)),m=f.clone().cross(a.clone().sub(h.pos)).normalize().multiplyScalar(h.radius*this.radiusScale(h,e)),_=l+d/this.vWorld;r.quad([u.pos.clone().sub(p),h.pos.clone().sub(m),h.pos.clone().add(m),u.pos.clone().add(p)],[...Hn(this.colorScale,u,e),(u.alpha+h.alpha)/2*this.alphaScale(u,e)],[0,_,1,l],[0,_,1,l],0),l=_}r.end()}},uh=Pa.clone().invert(),Ra=new g(0,0,1),xr=class{constructor(t,e,n){this.lib=e,this.list=(t.m_ModelList||[]).map(s=>s.m_model).filter(Boolean),this.activity=t.m_ActivityName||null,this.animated=t.m_bAnimated,this.orientZ=t.m_bOrientZ,this.override=t.m_hOverrideMaterial?t.m_hOverrideMaterial.split("/").pop().replace(/\.vmat$/,""):null,this.rate=(t.m_flAnimationRate??30)/30,this.instances=new Map,this.free=[],this.alphaField=(t.m_MaterialVars||[]).find(s=>s.m_strVariable==="$ALPHA")?.m_nVariableField??S.Alpha}update(t,e){let n=new Set;for(let s of t){let r=this.instances.get(s);if(!r){let h=this.list[s.uid%Math.max(1,this.list.length)],f=this.free.findIndex(d=>d.path===h);f>=0&&(r=this.free.splice(f,1)[0],r.scene.visible=!0,r.mixer?.setTime(0),this.instances.set(s,r))}if(!r){let h=this.list[s.uid%Math.max(1,this.list.length)],f=this.lib.models.get(h,this.activity,e.sim.def._path,this.override);if(!f)continue;let d=this.animated&&f.clip?new Rn(f.scene):null;d&&d.clipAction(f.clip).play(),f.scene.matrixAutoUpdate=!1,this.lib.group.add(f.scene),r={path:h,scene:f.scene,mixer:d,clip:f.clip,clips:f.clips||[],attachments:f.attachments||{},materials:f.materials||[]},this.instances.set(s,r)}if(r.mixer&&s.seqName&&r.seqName!==s.seqName){let h=s.seqName.toLowerCase(),f=r.clips.find(d=>d.name.toLowerCase()===h)||r.clips.find(d=>d.name.toLowerCase().endsWith(h));f&&f!==r.clip&&(r.mixer.stopAllAction(),r.mixer.clipAction(f).play(),r.clip=f),r.seqName=s.seqName}let[a,o,l]=Hn(this.colorScale,s,e);for(let h of r.materials){h.userData.studioParticleBaseColor??=h.color.clone(),h.userData.studioParticleBaseOpacity??=h.opacity;let f=h.userData.studioParticleBaseColor;h.color.setRGB(f.r*a,f.g*o,f.b*l),h.transparent&&(h.opacity=h.userData.studioParticleBaseOpacity*H(s.getS(this.alphaField)))}n.add(s);let c=this.orientZ?new Q().setFromUnitVectors(Ra,s.normal&&s.normal.lengthSq()>1e-8?s.normal.clone().normalize():Ra):s.orient||Na(s.rot.y,s.rot.x,s.rot.z),u=Math.max(1e-4,s.radius);r.scene.matrix.compose(s.pos,c,new g(u,u,u)).multiply(uh),r.scene.matrixWorldNeedsUpdate=!0,r.scene.visible=s.alpha>.01,r.mixer&&r.mixer.setTime(Math.max(0,s.age-(s.seqName&&s.seqStart||0))*this.rate)}e.sim.modelAttachment=(s,r)=>{let a=this.instances.get(s),o=a?.attachments?.[r];if(!o)return null;let l=null;if(a.scene.updateMatrixWorld(!0),a.scene.traverse(u=>{!l&&u.isBone&&u.name.toLowerCase()===o.bones[0].toLowerCase()&&(l=u)}),!l)return null;let c=new X().compose(new g(...o.offsets[0]).multiplyScalar(.0254),new Q(...o.rotations[0]),new g(1,1,1));return this.lib.group.matrixWorld.clone().invert().multiply(l.matrixWorld).multiply(c)};for(let[s,r]of this.instances)n.has(s)||(this.instances.delete(s),r.scene.visible=!1,this.free.length<256?this.free.push(r):this.drop(r))}drop(t){this.lib.group.remove(t.scene);for(let e of t.materials)e.dispose()}dispose(){for(let t of[...this.instances.values(),...this.free])this.drop(t);this.instances.clear(),this.free=[]}},vr=class{constructor({systems:t,textures:e,snapshots:n,url:s,models:r=null,options:a={}}){this.models=r,this.options=a,this.systems=t,this.textures=e,this.snapshots=n,this.url=s,this.cache=new Map,this.images=new Map,this.unsupported=new Set,this.aliases=new Map,this.group=new xn,this.group.matrixAutoUpdate=!1,this.group.matrix.copy(Pa),this.loader=new we;for(let[o,l]of Object.entries(t||{}))l&&!l._path&&Object.defineProperty(l,"_path",{value:o})}system(t){let e=t.replace(/\.vpcf$/,"");return this.systems[e]||null}add({systems:t={},textures:e={},snapshots:n={}}){for(let[s,r]of Object.entries(t))this.systems[s]||(r&&!r._path&&Object.defineProperty(r,"_path",{value:s}),this.systems[s]=r);for(let[s,r]of Object.entries(e))this.textures[s]||=r;for(let[s,r]of Object.entries(n))this.snapshots[s]||=r}texture(t){let e=ya(t),n=e.path;if(!n&&(!Array.isArray(t.m_vecTexturesInput)||t.m_vecTexturesInput.length===0)&&(n=t.m_hTexture||rh),!n)return{texture:null,info:null};!this.textures[n]&&t.m_nOutputBlendMode!=="PARTICLE_OUTPUT_BLEND_MODE_MOD2X"&&(n=this.textures[Ca(n)]?Ca(n):n);let s=t.m_nOutputBlendMode==="PARTICLE_OUTPUT_BLEND_MODE_MOD2X",r=s?`${n}#raw`:n;if(!this.cache.has(r)){let c=this.textures[n],u=c?this.url(c.file):null,h=u&&(s?"raw:":"srgb:")+u,f=h?this.images.get(h):null;h&&!f&&(f=this.loader.load(u,this.options.onTexture),f.colorSpace=s?Ln:ft,f.flipY=!1,f.wrapS=f.wrapT=Te,this.images.set(h,f)),this.cache.set(r,{texture:f,info:c})}let a=this.cache.get(r),o=e.maskPath&&e.maskPath!==n&&this.textures[e.maskPath]?this.texture({m_hTexture:e.maskPath}):null,l=e.multiply&&e.multiply.path!==n&&this.textures[e.multiply.path]?{...e.multiply,texture:this.texture({m_hTexture:e.multiply.path}).texture}:null;return{...a,multiply:l,gradient:e.gradient,channel:e.channel,tiled:e.tiled,alphaFromLuma:e.alphaFromLuma,alphaChannelFromLuma:e.alphaChannelFromLuma,maskTexture:o?.texture||null}}renderer(t,e){let n=Ma(t,e?.def?._path);if(n._class==="C_OP_RenderBlobs")return new mr(n,this,e);if(n._class==="C_OP_RenderProjected"){let s=this.materials?.[n.m_hProjectedMaterial],r=s?.textures?.g_tColor;return!r||!this.textures[r]?(this.unsupported.add("C_OP_RenderProjected: material unavailable"),null):(this.unsupported.add("C_OP_RenderProjected: approximate ground projection"),new Bn({...n,m_hTexture:r,m_nOrientationType:"PARTICLE_ORIENTATION_WORLD_Z_ALIGNED",m_nOutputBlendMode:"PARTICLE_OUTPUT_BLEND_MODE_ADD"},this,e))}if(n._class==="C_OP_RenderModels")return this.models?new xr(n,this,e):null;if(!this.texture(n).texture)return null;switch(n._class){case"C_OP_RenderSprites":return n.m_bRefract?this.options.refract?new Bn({...n,m_nOutputBlendMode:"PARTICLE_OUTPUT_BLEND_MODE_MOD2X",studioRefract:!0},this,e):null:new Bn(n,this,e);case"C_OP_RenderTrails":return new _r(n,this,e);case"C_OP_RenderRopes":return new gr(n,this,e);case"C_OP_RenderDeferredLight":return null;default:return this.unsupported.add(n._class),null}}snapshot(t){let e=this.snapshots[this.aliases.get(t)??t];return e?.position?.length?new yr(e,null):null}dispose(){this.group.traverse(t=>{t.geometry?.dispose(),t.material?.dispose()});for(let t of this.images.values())t.dispose()}},hh=[[/Right/,"Left"],[/Left/,"Right"],[/right/,"left"],[/left/,"right"],[/_R(?=_|\d|$)/,"_L"],[/_L(?=_|\d|$)/,"_R"],[/_r(?=_|\d|$)/,"_l"],[/_l(?=_|\d|$)/,"_r"]],fh=i=>{for(let[t,e]of hh)if(t.test(i))return i.replace(t,e);return null},yr=class{constructor(t,e){this.rawData=t,this.sim=e,this.count=t.position?.length||0}get data(){return this.sim?.root.model?.snapshotData?.(this.rawData)||this.rawData}boneName(){if(this.bone!==void 0)return this.bone;let t=this.sim.root.model,e=this.data.bone,n=e&&fh(e),s=t?.bone(e),r=n&&t?.bone(n);if(!s||!r)return this.bone=e;let a=this.sim.state.cp(0).pos;return this.bone=t.bonePosition(r).distanceTo(a)<t.bonePosition(s).distanceTo(a)?n:e}point(t,e){let n=this.sim.root.model,s=new g(...this.data.position[t]),r=this.data.skinning?.[t];return n&&r?.length?n.skin(s,r):n&&this.data.bone?n.boneLocal(this.boneName(),s):e?s.applyMatrix4(e):s.applyMatrix4(this.sim.state.cp(0).matrix())}};function dh(i,t,e,n,s,r,a,o){for(let l of t.animations){let c=e.find(f=>f.name===l.name),u=new Set;if(i.has(l.name)&&u.add(l.name),c?.activity&&!c.modifiers?.length)for(let f of n)f.activity===c.activity&&!f.modifiers?.length&&i.has(f.name)&&u.add(f.name);o&&t.animations.length===1&&!/bind_?pose|^@/i.test(l.name)&&i.has(o)&&u.add(o);let h=f=>l.tracks.flatMap(d=>{let p=tt.parseTrackName(d.name),m=t.studioTrackNodes?.get(p.nodeName)||t.scene.getObjectByName(p.nodeName)||t.scene.getObjectByProperty("uuid",p.nodeName);if(!m||f&&s.has(r(m)))return[];let _=a(m);if(!_)return[];let v=d.clone();return v.name=_.uuid+d.name.slice(d.name.lastIndexOf(".")),[v]});for(let f of u){let d=i.get(f),p=new Set(d.tracks.map(m=>m.name));d.tracks.push(...h(!0).filter(m=>!p.has(m.name))),d.resetDuration()}if(!i.has(l.name)){let f=h(!1);f.length&&i.set(l.name,new ie(l.name,l.duration,f))}}}var ge=new te(new Uint8Array([0,0,0,255]),1,1);ge.needsUpdate=!0;var Ha=new te(new Uint8Array([128,128,255,255]),1,1);Ha.needsUpdate=!0;var ph=["vec3 heroAlbedo = heroBase;","vec3 heroAlbedo = heroBase + heroDetailColor * heroDetail;","vec3 heroAlbedo = heroBase;","vec3 heroAlbedo = heroBase * mix(vec3(1.0), 2.0 * heroDetailColor, clamp(heroDetail, 0.0, 1.0));"],mh=["outgoingLight = mix(heroLit, heroAlbedo, heroMasks.g);","outgoingLight = mix(heroLit, heroAlbedo, heroMasks.g);","outgoingLight = mix(heroLit, heroAlbedo, heroMasks.g) + heroDetailColor * heroDetail;","outgoingLight = mix(heroLit, heroAlbedo, heroMasks.g);"],Le=i=>new k().setRGB(...i,ft),_h=new V().setFromMatrix4(new X().makeRotationFromEuler(new lt(-Math.PI/2,0,-Math.PI/2,"YXZ")).invert());function gh(i,t,e,n,s=null){let r=new En({map:i.color?t(i.color,!0):null,normalMap:i.normal?t(i.normal):null,alphaMap:i.opacity?t(i.opacity):null,alphaTest:i.alphaTest||0,transparent:!!(i.translucent||i.additive||i.opacity&&!i.alphaTest),depthWrite:!(i.translucent||i.additive||i.opacity&&!i.alphaTest),side:tn});i.baseColor?.length>=3&&(r.color.setRGB(...i.baseColor.slice(0,3)),r.opacity=i.baseColor[3]??1),i.cloak>=1?r.visible=!1:i.cloak>0&&Object.assign(r,{transparent:!0,opacity:1-i.cloak,depthWrite:!1}),i.additive&&Object.assign(r,{blending:en,blendEquation:de,blendSrc:Di,blendDst:Ce,blendSrcAlpha:Pn,blendDstAlpha:Ce});let a={...n,tExponent:{value:i.exponent?t(i.exponent):ge},tMasks:{value:i.masks?t(i.masks):ge},tSpec:{value:i.specular?t(i.specular):ge},tDetail:{value:i.detail?t(i.detail,!0):ge},tFresnel:{value:i.fresnel?t(i.fresnel):Ha},uTime:e,uDetailScale:{value:new $(...i.detailScale?.length===2?i.detailScale:[1,1])},uDetailScroll:{value:new $(...i.detailScroll||[0,0])},uDetailBlend:{value:i.detailMode?i.detailBlend??1:0},uDetailTint:{value:Le(i.detailTint||[1,1,1])},uRimColor:{value:Le(i.rimColor?.length===3?i.rimColor:[1,1,1]).multiplyScalar(i.rimScale??0)},uSpecColor:{value:Le(i.specColor?.length===3?i.specColor:[1,1,1])},uSpecExponent:{value:i.specExponent??16},uSpecScale:{value:i.specScale??1},tDiffuseWarp:{value:i.diffuseWarp?t(i.diffuseWarp):ge},uDiffuseWarp:{value:i.diffuseWarp?1:0},tCube:{value:i.cube&&s?s(i.cube):null},uCubeScale:{value:i.cubeScale??0},uToSource:{value:_h},tTintMask:{value:i.tintMask?t(i.tintMask):ge},uTint:{value:Le(i.tint?.length===3?i.tint:[1,1,1])},tTintLookup:{value:i.tintLookup?t(i.tintLookup,!0):ge},uTintCycle:{value:new g(...i.tintCycle?.length===3?i.tintCycle:[0,0,0])},uFull1:{value:new ut(...i.blendToFull?.length===8?i.blendToFull.slice(0,4):[0,0,0,0])},uFull2:{value:new ut(...i.blendToFull?.length===8?i.blendToFull.slice(4):[0,0,0,0])}},o=!!i.previewLighting&&!i.detailGem&&!i.specGem&&!!(i.masks||i.additive);a.uGlowTint={value:new k(1,1,1)},a.uGlowMix={value:0};let l=!!(i.cube&&s),c=i.previewLighting&&i.expectsReflectionCube;a.uMetalness={value:l?1:i.metalnessWithoutCube??(c?.45:1)},a.uPreviewLighting={value:i.previewLighting?1:0},r.customProgramCacheKey=()=>JSON.stringify([!!i.color,!!i.exponent,!!i.normal,i.detailMode,l,!!i.cubeByMetalness,!!i.unlit,o,!!i.workshopMasks,!!i.selfIllum,!!i.masks,!!i.specular,!!(i.tint&&i.tintMask),!!(i.tintCycle&&i.tintLookup)]),r.userData.hero=a,(i.detailGem||i.specGem||o)&&(r.userData.gem=(f,d=1)=>{let p=f?new k(f):null;i.detailGem&&a.uDetailTint.value.lerp(p||Le(i.detailTint||[1,1,1]),d),i.specGem&&a.uSpecColor.value.lerp(p||Le(i.specGem),d),o&&(p&&(p.multiplyScalar(1/Math.max(p.r,p.g,p.b,1e-4)),a.uGlowMix.value===0?a.uGlowTint.value.copy(p):a.uGlowTint.value.lerp(p,d)),a.uGlowMix.value=Dn.lerp(a.uGlowMix.value,p?1:0,d),!p&&a.uGlowMix.value<.001&&(a.uGlowMix.value=0))}),i.specGem&&a.uSpecColor.value.copy(Le(i.specGem)),a.uPaintTone={value:Array.from({length:9},()=>new ut(0,0,0,0))},a.uPaintTo={value:Array.from({length:9},()=>new ut(0,0,0,.5))},a.uPaintMat={value:Array.from({length:9},()=>new ut(-1,-1,-1,-1))},a.uPaintDetail={value:Array.from({length:9},()=>-1)},a.uPaintDark={value:Array.from({length:9},()=>new g(0,0,0))},a.tHandPaint={value:null},a.uHandOn={value:0};let u=null,h=f=>{f!==u&&(u=f,f?new we().load(f,d=>{if(f!==u)return d.dispose();a.tHandPaint.value?.dispose(),d.flipY=!1,d.wrapS=d.wrapT=Te,a.tHandPaint.value=d}):(a.tHandPaint.value?.dispose(),a.tHandPaint.value=null)),a.uHandOn.value=a.tHandPaint.value?1:0};return r.userData.paint=f=>{h(f?.art??null);for(let d=0;d<9;d++){let p=f?.tones?.[d],m=f?.mats?.[d];p?a.uPaintTone.value[d].set(p[0],p[1],p[2],p[3]):a.uPaintTone.value[d].set(0,0,0,0),m?a.uPaintMat.value[d].set(m[0],m[1],m[2],m[3]):a.uPaintMat.value[d].set(-1,-1,-1,-1),a.uPaintDetail.value[d]=m?.[4]??-1;let _=f?.tos?.[d];a.uPaintTo.value[d].set(_?.[0]??0,_?.[1]??0,_?.[2]??0,_?.[3]??.5);let v=f?.darks?.[d];a.uPaintDark.value[d].set(v?.[0]??0,v?.[1]??0,v?.[2]??0)}},r.onBeforeCompile=f=>{Object.assign(f.uniforms,a),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
#define USE_PACKED_NORMALMAP
uniform sampler2D tExponent, tMasks, tSpec, tDetail, tFresnel, tDiffuseWarp; uniform float uTime, uDetailBlend, uSpecExponent, uSpecScale, uDiffuseWarp, uCubeScale; uniform vec2 uDetailScale, uDetailScroll;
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
float heroMetal = 0.0, heroMetalSet = 0.0, heroShine = 0.0, heroRim = 0.0, heroDetailOwn = 0.0, heroGloss = 0.0, heroGlossSet = 0.0;
for (int z = 0; z < 9; z++) {
  float wz = heroW[z];
  if (wz < 0.001) continue;
  vec4 pm = uPaintMat[z];
  heroPainted += wz * studioPaint(heroOwnColor, vMapUv, z);
  heroMetal += wz * (pm.x >= 0.0 ? pm.x : heroSpec.g); heroMetalSet += pm.x >= 0.0 ? wz : 0.0;
  heroShine += wz * (pm.z >= 0.0 ? pm.z : heroSpec.r);
  heroRim += wz * (pm.w >= 0.0 ? pm.w : heroMasks.b);
  heroDetailOwn += wz * (uPaintDetail[z] >= 0.0 ? uPaintDetail[z] : heroMasks.r);
  heroGloss += pm.y >= 0.0 ? wz * pm.y : 0.0; heroGlossSet += pm.y >= 0.0 ? wz : 0.0;
}
diffuseColor.rgb = heroPainted;
// the recolour's metalness is the game's: the reflection in place of the colour, not tinted by it
float heroMetalTint = 1.0 - heroMetalSet;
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
float heroDetail = heroMasks.r * uDetailBlend, heroNL = dot(normal, uLightDir), heroExponent = uSpecExponent * (heroGloss + (1.0 - heroGlossSet) * ${i.exponent?"texture2D(tExponent, vMapUv).r":i.normal?"texture2D(normalMap, vNormalMapUv).b":"1.0"});
vec3 heroDetailColor = heroDetailTex.rgb * uDetailTint;
${o&&i.detailMode===2?"heroDetailColor = mix(heroDetailColor, max(heroDetailColor.r, max(heroDetailColor.g, heroDetailColor.b)) * uGlowTint, uGlowMix);":""}
${ph[i.detailMode]??"vec3 heroAlbedo = heroBase + heroDetailColor * heroDetail;"}
float heroShadow = 1.0;
#if NUM_DIR_LIGHT_SHADOWS > 0
heroShadow = getShadow(directionalShadowMap[0], directionalLightShadows[0].shadowMapSize, directionalLightShadows[0].shadowIntensity, directionalLightShadows[0].shadowBias, directionalLightShadows[0].shadowRadius, vDirectionalShadowCoord[0]);
#endif
float heroHalf = heroNL * 0.5 + 0.5;
// the warp's row is the warp mask too (hero.vfx samples it at u = lighting, v = masks 1 G)
vec3 heroRamp = mix(vec3(heroHalf), texture2D(tDiffuseWarp, vec2(heroHalf, heroMasks.a)).rgb, uDiffuseWarp * heroMasks.a);
vec3 heroDiffuse = heroRamp * heroShadow * uLightColor + clamp(dot(uAmbientDir, normal), 0.0, 1.0) * uAmbientColor + (1.0 - heroShadow) * uShadowColor;
// Keep the native metal mask. Without the game's lighting stages, dielectric
// highlights need a bounded gain, and near-zero exponents gloss entire limbs.
float dielectricPreview = uPreviewLighting * (1.0 - heroSpec.g);
float previewExponent = mix(heroExponent, max(heroExponent, 5.0), dielectricPreview);
float previewGain = mix(uSpecScale, min(uSpecScale, 0.65), dielectricPreview);
vec3 heroSpecular = clamp(heroNL, 0.0, 1.0) * pow(max(dot(uLightDir, heroR), 0.001), previewExponent) * uLightColor * previewGain * heroSpec.r * mix(heroBase, uSpecColor, heroSpec.b) * max(heroWarp.b, heroSpec.g);
vec3 heroLit = mix(heroAlbedo * heroDiffuse + heroSpecular, heroSpecular, heroSpec.g * uMetalness) + heroMasks.b * uRimColor * uAmbientTint * max(dot(normal, uUp), 0.0) * heroWarp.r;
${l?`heroLit += textureCube(tCube, uToSource * inverseTransformDirection(heroR, viewMatrix)).rgb * uCubeScale * ${i.cubeByMetalness?"heroSpec.g":"heroSpec.r * mix(heroWarp.b, 1.0, heroSpec.g)"} * mix(vec3(1.0), heroBase, max(heroSpec.b, heroSpec.g * heroMetalTint));`:""}
${i.unlit?"outgoingLight = heroBase + heroDetailColor * heroDetail;":mh[i.detailMode]??"outgoingLight = mix(heroLit, heroAlbedo, clamp(heroDetailTex.a * heroDetail + heroMasks.g, 0.0, 1.0));"}
${o?`vec3 paintedGlow = ${i.additive?"outgoingLight":"heroAlbedo"};
outgoingLight += (max(paintedGlow.r, max(paintedGlow.g, paintedGlow.b)) * uGlowTint - paintedGlow) * uGlowMix * ${i.additive?"1.0":"heroMasks.g"};`:""}
#include <opaque_fragment>`)},r}var A_={Scene:vn,Bone:Ke,BufferGeometry:Wt,Float32BufferAttribute:Ze,SkinnedMesh:Sn,MeshBasicMaterial:Je,Skeleton:Mn,Matrix4:X,Vector3:g,PerspectiveCamera:Cn,Texture:Gt,AnimationClip:ie,VectorKeyframeTrack:Ae};export{vr as Library,pr as Simulation,zi as SnapshotFitter,A_ as THREE,gh as heroMaterial,dh as mergeWearableClips,xa as normalizeSnapshot,wu as snapshotBinding};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
