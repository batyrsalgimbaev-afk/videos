(()=>{var Gh=0,tc=1,Wh=2;var gr=1,Xh=2,Ds=3,Dn=0,Je=1,wi=2,un=0,Ns=1,si=2,ec=3,ic=4,Qa=5;var dn=100,qh=101,Yh=102,$h=103,Zh=104,to=200,Jh=201,Kh=202,jh=203,nc=204,xr=205,Qh=206,tu=207,eu=208,iu=209,nu=210,su=211,ru=212,au=213,ou=214,_a=0,va=1,ya=2,bs=3,Ma=4,Sa=5,ba=6,wa=7,sc=0,lu=1,cu=2,Xi=0,rc=1,ac=2,oc=3,lc=4,cc=5,hc=6,uc=7;var dc=300,$n=301,Us=302,eo=303,io=304,ws=1e3,Si=1001,Ta=1002,Be=1003,hu=1004;var _r=1005;var re=1006,no=1007;var Ni=1008;var Ke=1009,fc=1010,pc=1011,Fs=1012,so=1013,Ui=1014,fi=1015,pi=1016,ro=1017,ao=1018,Zn=1020,mc=35902,gc=35899,xc=1021,_c=1022,je=1023,ln=1026,fn=1027,vc=1028,oo=1029,Nn=1030,lo=1031;var co=1033,vr=33776,yr=33777,Mr=33778,Sr=33779,ho=35840,uo=35841,fo=35842,po=35843,mo=36196,go=37492,xo=37496,_o=37488,vo=37489,br=37490,yo=37491,Mo=37808,So=37809,bo=37810,wo=37811,To=37812,Eo=37813,Ao=37814,Ro=37815,Co=37816,Po=37817,Io=37818,Lo=37819,Do=37820,No=37821,Uo=36492,Fo=36494,Oo=36495,Bo=36283,zo=36284,wr=36285,ko=36286;var er=2300,Ea=2301,ga=2302,Yl=2303,$l=2400,Zl=2401,Jl=2402;var uu=3200;var yc=0,du=1,pn="",ui="srgb",Xn="srgb-linear",ir="linear",ne="srgb";var xa=7680;var fu=519,pu=512,mu=513,gu=514,Mc=515,xu=516,_u=517,Sc=518,bc=519,vu=35044;var we="300 es",bi=2e3,nr=2001;function nf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function sf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function sr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function yu(){let s=sr("canvas");return s.style.display="block",s}var _h={},Ts=null;function wc(...s){let t="THREE."+s.shift();Ts?Ts("log",t,...s):console.log(t,...s)}function Mu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Lt(...s){s=Mu(s);let t="THREE."+s.shift();if(Ts)Ts("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ut(...s){s=Mu(s);let t="THREE."+s.shift();if(Ts)Ts("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function tr(...s){let t=s.join(" ");t in _h||(_h[t]=!0,Lt(...s))}function Su(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var bu={[_a]:_a,[ya]:ba,[Ma]:Ma,[bs]:Sa,[va]:va,[ba]:ya,[wa]:wa,[Sa]:bs},Vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Tl=Math.PI/180,Aa=180/Math.PI;function Tr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[s&255]+qe[s>>8&255]+qe[s>>16&255]+qe[s>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function Qt(s,t,e){return Math.max(t,Math.min(e,s))}function rf(s,t){return(s%t+t)%t}function El(s,t,e){return(1-e)*s+e*t}function wu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Tc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function af(s,t){if(t.constructor===Float32Array)return s;let e=Tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function of(s,t){if(t.constructor===Float32Array)return s;let e=Tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Pc=class Pc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pc.prototype.isVector2=!0;var Vt=Pc,be=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],p=r[a+0],u=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||l!==p||c!==u||h!==g){let f=l*p+c*u+h*g+d*x;f<0&&(p=-p,u=-u,g=-g,x=-x,f=-f);let m=1-o;if(f<.9995){let v=Math.acos(f),b=Math.sin(v);m=Math.sin(m*v)/b,o=Math.sin(o*v)/b,l=l*m+p*o,c=c*m+u*o,h=h*m+g*o,d=d*m+x*o}else{l=l*m+p*o,c=c*m+u*o,h=h*m+g*o,d=d*m+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=r[a],p=r[a+1],u=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*u-c*p,t[e+1]=l*g+h*p+c*d-o*u,t[e+2]=c*g+h*u+o*p-l*d,t[e+3]=h*g-o*d-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(r/2),p=l(i/2),u=l(n/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*d+c*u*g,this._y=c*u*d-p*h*g,this._z=c*h*g+p*u*d,this._w=c*h*d-p*u*g;break;case"YXZ":this._x=p*h*d+c*u*g,this._y=c*u*d-p*h*g,this._z=c*h*g-p*u*d,this._w=c*h*d+p*u*g;break;case"ZXY":this._x=p*h*d-c*u*g,this._y=c*u*d+p*h*g,this._z=c*h*g+p*u*d,this._w=c*h*d-p*u*g;break;case"ZYX":this._x=p*h*d-c*u*g,this._y=c*u*d+p*h*g,this._z=c*h*g-p*u*d,this._w=c*h*d+p*u*g;break;case"YZX":this._x=p*h*d+c*u*g,this._y=c*u*d+p*h*g,this._z=c*h*g-p*u*d,this._w=c*h*d-p*u*g;break;case"XZY":this._x=p*h*d-c*u*g,this._y=c*u*d-p*h*g,this._z=c*h*g+p*u*d,this._w=c*h*d+p*u*g;break;default:Lt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],p=i+o+d;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-n)*u}else if(i>o&&i>d){let u=2*Math.sqrt(1+i-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(n+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-i-d);this._w=(r-c)/u,this._x=(n+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-o);this._w=(a-n)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ic=class Ic{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=n+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Al.copy(this).projectOnVector(t),this.sub(Al)}reflect(t){return this.sub(Al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ic.prototype.isVector3=!0;var U=Ic,Al=new U,vh=new be,Lc=class Lc{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],p=i[2],u=i[5],g=i[8],x=n[0],f=n[3],m=n[6],v=n[1],b=n[4],y=n[7],E=n[2],T=n[5],_=n[8];return r[0]=a*x+o*v+l*E,r[3]=a*f+o*b+l*T,r[6]=a*m+o*y+l*_,r[1]=c*x+h*v+d*E,r[4]=c*f+h*b+d*T,r[7]=c*m+h*y+d*_,r[2]=p*x+u*v+g*E,r[5]=p*f+u*b+g*T,r[8]=p*m+u*y+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,p=o*l-h*r,u=c*r-a*l,g=e*d+i*p+n*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=p*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=u*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return tr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rl.makeScale(t,e)),this}rotate(t){return tr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rl.makeRotation(-t)),this}translate(t,e){return tr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Lc.prototype.isMatrix3=!0;var Pt=Lc,Rl=new Pt,yh=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mh=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lf(){let s={enabled:!0,workingColorSpace:Xn,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ne&&(n.r=on(n.r),n.g=on(n.g),n.b=on(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ne&&(n.r=Ss(n.r),n.g=Ss(n.g),n.b=Ss(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===pn?ir:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Xn]:{primaries:t,whitePoint:i,transfer:ir,toXYZ:yh,fromXYZ:Mh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:t,whitePoint:i,transfer:ne,toXYZ:yh,fromXYZ:Mh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}}),s}var Zt=lf();function on(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ss(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var cs,Ra=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{cs===void 0&&(cs=sr("canvas")),cs.width=t.width,cs.height=t.height;let n=cs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=cs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=on(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(on(e[i]/255)*255):e[i]=on(e[i]);return{data:e,width:t.width,height:t.height}}else return Lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cf=0,Es=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Tr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Cl(n[a].image)):r.push(Cl(n[a]))}else r=Cl(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Cl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ra.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Lt("Texture: Unable to serialize Texture."),{})}var hf=0,Pl=new U,ii=class s extends Vi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Si,n=Si,r=re,a=Ni,o=je,l=Ke,c=s.DEFAULT_ANISOTROPY,h=pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Tr(),this.name="",this.source=new Es(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pl).x}get height(){return this.source.getSize(Pl).y}get depth(){return this.source.getSize(Pl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Lt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Lt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ws:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case Ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ws:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case Ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ii.DEFAULT_IMAGE=null;ii.DEFAULT_MAPPING=dc;ii.DEFAULT_ANISOTROPY=1;var Dc=class Dc{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],u=l[5],g=l[9],x=l[2],f=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+x)<.1&&Math.abs(g+f)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(u+1)/2,E=(m+1)/2,T=(h+p)/4,_=(d+x)/4,w=(g+f)/4;return b>y&&b>E?b<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(b),n=T/i,r=_/i):y>E?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=T/n,r=w/n):E<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(E),i=_/r,n=w/r),this.set(i,n,r,e),this}let v=Math.sqrt((f-g)*(f-g)+(d-x)*(d-x)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(f-g)/v,this.y=(d-x)/v,this.z=(p-h)/v,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dc.prototype.isVector4=!0;var qt=Dc,Ca=class extends Vi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:re,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new qt(0,0,t,e),this.scissorTest=!1,this.viewport=new qt(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new ii({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:re,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Es(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Le=class extends Ca{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},rr=class extends ii{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Be,this.minFilter=Be,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pa=class extends ii{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Be,this.minFilter=Be,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ja=class ja{constructor(t,e,i,n,r,a,o,l,c,h,d,p,u,g,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,d,p,u,g,x,f)}set(t,e,i,n,r,a,o,l,c,h,d,p,u,g,x,f){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=p,m[3]=u,m[7]=g,m[11]=x,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ja().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),a=1/hs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=a*h,u=a*d,g=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+g*c,e[5]=p-x*c,e[9]=-o*l,e[2]=x-p*c,e[6]=g+u*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,u=l*d,g=c*h,x=c*d;e[0]=p+x*o,e[4]=g*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-g,e[6]=x+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,u=l*d,g=c*h,x=c*d;e[0]=p-x*o,e[4]=-a*d,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*h,e[9]=x-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,u=a*d,g=o*h,x=o*d;e[0]=l*h,e[4]=g*c-u,e[8]=p*c+x,e[1]=l*d,e[5]=x*c+p,e[9]=u*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,u=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-p*d,e[8]=g*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+g,e[10]=p-x*d}else if(t.order==="XZY"){let p=a*l,u=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=p*d+x,e[5]=a*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=o*h,e[10]=x*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uf,t,df)}lookAt(t,e,i){let n=this.elements;return ci.subVectors(t,e),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Mn.crossVectors(i,ci),Mn.lengthSq()===0&&(Math.abs(i.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Mn.crossVectors(i,ci)),Mn.normalize(),qr.crossVectors(ci,Mn),n[0]=Mn.x,n[4]=qr.x,n[8]=ci.x,n[1]=Mn.y,n[5]=qr.y,n[9]=ci.y,n[2]=Mn.z,n[6]=qr.z,n[10]=ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],p=i[9],u=i[13],g=i[2],x=i[6],f=i[10],m=i[14],v=i[3],b=i[7],y=i[11],E=i[15],T=n[0],_=n[4],w=n[8],D=n[12],C=n[1],I=n[5],N=n[9],G=n[13],R=n[2],B=n[6],k=n[10],O=n[14],Q=n[3],W=n[7],$=n[11],tt=n[15];return r[0]=a*T+o*C+l*R+c*Q,r[4]=a*_+o*I+l*B+c*W,r[8]=a*w+o*N+l*k+c*$,r[12]=a*D+o*G+l*O+c*tt,r[1]=h*T+d*C+p*R+u*Q,r[5]=h*_+d*I+p*B+u*W,r[9]=h*w+d*N+p*k+u*$,r[13]=h*D+d*G+p*O+u*tt,r[2]=g*T+x*C+f*R+m*Q,r[6]=g*_+x*I+f*B+m*W,r[10]=g*w+x*N+f*k+m*$,r[14]=g*D+x*G+f*O+m*tt,r[3]=v*T+b*C+y*R+E*Q,r[7]=v*_+b*I+y*B+E*W,r[11]=v*w+b*N+y*k+E*$,r[15]=v*D+b*G+y*O+E*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],p=t[10],u=t[14],g=t[3],x=t[7],f=t[11],m=t[15],v=l*u-c*p,b=o*u-c*d,y=o*p-l*d,E=a*u-c*h,T=a*p-l*h,_=a*d-o*h;return e*(x*v-f*b+m*y)-i*(g*v-f*E+m*T)+n*(g*b-x*E+m*_)-r*(g*y-x*T+f*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],p=t[10],u=t[11],g=t[12],x=t[13],f=t[14],m=t[15],v=e*o-i*a,b=e*l-n*a,y=e*c-r*a,E=i*l-n*o,T=i*c-r*o,_=n*c-r*l,w=h*x-d*g,D=h*f-p*g,C=h*m-u*g,I=d*f-p*x,N=d*m-u*x,G=p*m-u*f,R=v*G-b*N+y*I+E*C-T*D+_*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/R;return t[0]=(o*G-l*N+c*I)*B,t[1]=(n*N-i*G-r*I)*B,t[2]=(x*_-f*T+m*E)*B,t[3]=(p*T-d*_-u*E)*B,t[4]=(l*C-a*G-c*D)*B,t[5]=(e*G-n*C+r*D)*B,t[6]=(f*y-g*_-m*b)*B,t[7]=(h*_-p*y+u*b)*B,t[8]=(a*N-o*C+c*w)*B,t[9]=(i*C-e*N-r*w)*B,t[10]=(g*T-x*y+m*v)*B,t[11]=(d*y-h*T-u*v)*B,t[12]=(o*D-a*I-l*w)*B,t[13]=(e*I-i*D+n*w)*B,t[14]=(x*b-g*E-f*v)*B,t[15]=(h*E-d*b+p*v)*B,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,p=r*c,u=r*h,g=r*d,x=a*h,f=a*d,m=o*d,v=l*c,b=l*h,y=l*d,E=i.x,T=i.y,_=i.z;return n[0]=(1-(x+m))*E,n[1]=(u+y)*E,n[2]=(g-b)*E,n[3]=0,n[4]=(u-y)*T,n[5]=(1-(p+m))*T,n[6]=(f+v)*T,n[7]=0,n[8]=(g+b)*_,n[9]=(f-v)*_,n[10]=(1-(p+x))*_,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=hs.set(n[0],n[1],n[2]).length(),o=hs.set(n[4],n[5],n[6]).length(),l=hs.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Ci.copy(this);let c=1/a,h=1/o,d=1/l;return Ci.elements[0]*=c,Ci.elements[1]*=c,Ci.elements[2]*=c,Ci.elements[4]*=h,Ci.elements[5]*=h,Ci.elements[6]*=h,Ci.elements[8]*=d,Ci.elements[9]*=d,Ci.elements[10]*=d,e.setFromRotationMatrix(Ci),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=bi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-n),p=(e+t)/(e-t),u=(i+n)/(i-n),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===bi)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===nr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=bi,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-n),p=-(e+t)/(e-t),u=-(i+n)/(i-n),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===bi)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===nr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};ja.prototype.isMatrix4=!0;var Jt=ja,hs=new U,Ci=new Jt,uf=new U(0,0,0),df=new U(1,1,1),Mn=new U,qr=new U,ci=new U,Sh=new Jt,bh=new be,An=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],p=n[6],u=n[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Sh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bh.setFromEuler(this),this.setFromQuaternion(bh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ff=0,wh=new U,us=new be,en=new Jt,Yr=new U,Zs=new U,pf=new U,mf=new be,Th=new U(1,0,0),Eh=new U(0,1,0),Ah=new U(0,0,1),Rh={type:"added"},gf={type:"removed"},ds={type:"childadded",child:null},Il={type:"childremoved",child:null},ni=class s extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=Tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new U,e=new An,i=new be,n=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Pt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.multiply(us),this}rotateOnWorldAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.premultiply(us),this}rotateX(t){return this.rotateOnAxis(Th,t)}rotateY(t){return this.rotateOnAxis(Eh,t)}rotateZ(t){return this.rotateOnAxis(Ah,t)}translateOnAxis(t,e){return wh.copy(t).applyQuaternion(this.quaternion),this.position.add(wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Th,t)}translateY(t){return this.translateOnAxis(Eh,t)}translateZ(t){return this.translateOnAxis(Ah,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(en.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Yr.copy(t):Yr.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?en.lookAt(Zs,Yr,this.up):en.lookAt(Yr,Zs,this.up),this.quaternion.setFromRotationMatrix(en),n&&(en.extractRotation(n.matrixWorld),us.setFromRotationMatrix(en),this.quaternion.premultiply(us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rh),ds.child=t,this.dispatchEvent(ds),ds.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gf),Il.child=t,this.dispatchEvent(Il),Il.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),en.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),en.multiply(t.parent.matrixWorld)),t.applyMatrix4(en),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rh),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,pf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,mf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),p=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ni.DEFAULT_UP=new U(0,1,0);ni.DEFAULT_MATRIX_AUTO_UPDATE=!0;ni.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=class extends ni{constructor(){super(),this.isGroup=!0,this.type="Group"}},xf={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,i),m=this._getHandJoint(c,x);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&p>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ei;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},$r={h:0,s:0,l:0};function Ll(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var kt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ui){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Zt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Zt.workingColorSpace){if(t=rf(t,1),e=Qt(e,0,1),i=Qt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ll(a,r,t+1/3),this.g=Ll(a,r,t),this.b=Ll(a,r,t-1/3)}return Zt.colorSpaceToWorking(this,n),this}setStyle(t,e=ui){function i(r){r!==void 0&&parseFloat(r)<1&&Lt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Lt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Lt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ui){let i=Tu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Lt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=on(t.r),this.g=on(t.g),this.b=on(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ui){return Zt.workingToColorSpace(Ye.copy(this),t),Math.round(Qt(Ye.r*255,0,255))*65536+Math.round(Qt(Ye.g*255,0,255))*256+Math.round(Qt(Ye.b*255,0,255))}getHexString(t=ui){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.workingToColorSpace(Ye.copy(this),e);let i=Ye.r,n=Ye.g,r=Ye.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=ui){Zt.workingToColorSpace(Ye.copy(this),t);let e=Ye.r,i=Ye.g,n=Ye.b;return t!==ui?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Sn),this.setHSL(Sn.h+t,Sn.s+e,Sn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Sn),t.getHSL($r);let i=El(Sn.h,$r.h,e),n=El(Sn.s,$r.s,e),r=El(Sn.l,$r.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new kt;kt.NAMES=Tu;var Gi=class extends ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pi=new U,nn=new U,Dl=new U,sn=new U,fs=new U,ps=new U,Ch=new U,Nl=new U,Ul=new U,Fl=new U,Ol=new qt,Bl=new qt,zl=new qt,En=class s{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Pi.subVectors(t,e),n.cross(Pi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Pi.subVectors(n,e),nn.subVectors(i,e),Dl.subVectors(t,e);let a=Pi.dot(Pi),o=Pi.dot(nn),l=Pi.dot(Dl),c=nn.dot(nn),h=nn.dot(Dl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let p=1/d,u=(c*l-o*h)*p,g=(a*h-o*l)*p;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,sn)===null?!1:sn.x>=0&&sn.y>=0&&sn.x+sn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,sn.x),l.addScaledVector(a,sn.y),l.addScaledVector(o,sn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Ol.setScalar(0),Bl.setScalar(0),zl.setScalar(0),Ol.fromBufferAttribute(t,e),Bl.fromBufferAttribute(t,i),zl.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Ol,r.x),a.addScaledVector(Bl,r.y),a.addScaledVector(zl,r.z),a}static isFrontFacing(t,e,i,n){return Pi.subVectors(i,e),nn.subVectors(t,e),Pi.cross(nn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),nn.subVectors(this.a,this.b),Pi.cross(nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;fs.subVectors(n,i),ps.subVectors(r,i),Nl.subVectors(t,i);let l=fs.dot(Nl),c=ps.dot(Nl);if(l<=0&&c<=0)return e.copy(i);Ul.subVectors(t,n);let h=fs.dot(Ul),d=ps.dot(Ul);if(h>=0&&d<=h)return e.copy(n);let p=l*d-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(fs,a);Fl.subVectors(t,r);let u=fs.dot(Fl),g=ps.dot(Fl);if(g>=0&&u<=g)return e.copy(r);let x=u*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(ps,o);let f=h*g-u*d;if(f<=0&&d-h>=0&&u-g>=0)return Ch.subVectors(r,n),o=(d-h)/(d-h+(u-g)),e.copy(n).addScaledVector(Ch,o);let m=1/(f+x+p);return a=x*m,o=p*m,e.copy(i).addScaledVector(fs,a).addScaledVector(ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ii):Ii.fromBufferAttribute(r,a),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zr.copy(i.boundingBox)),Zr.applyMatrix4(t.matrixWorld),this.union(Zr)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Js),Jr.subVectors(this.max,Js),ms.subVectors(t.a,Js),gs.subVectors(t.b,Js),xs.subVectors(t.c,Js),bn.subVectors(gs,ms),wn.subVectors(xs,gs),Hn.subVectors(ms,xs);let e=[0,-bn.z,bn.y,0,-wn.z,wn.y,0,-Hn.z,Hn.y,bn.z,0,-bn.x,wn.z,0,-wn.x,Hn.z,0,-Hn.x,-bn.y,bn.x,0,-wn.y,wn.x,0,-Hn.y,Hn.x,0];return!kl(e,ms,gs,xs,Jr)||(e=[1,0,0,0,1,0,0,0,1],!kl(e,ms,gs,xs,Jr))?!1:(Kr.crossVectors(bn,wn),e=[Kr.x,Kr.y,Kr.z],kl(e,ms,gs,xs,Jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},rn=[new U,new U,new U,new U,new U,new U,new U,new U],Ii=new U,Zr=new Rn,ms=new U,gs=new U,xs=new U,bn=new U,wn=new U,Hn=new U,Js=new U,Jr=new U,Kr=new U,Vn=new U;function kl(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Vn.fromArray(s,r);let o=n.x*Math.abs(Vn.x)+n.y*Math.abs(Vn.y)+n.z*Math.abs(Vn.z),l=t.dot(Vn),c=e.dot(Vn),h=i.dot(Vn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ae=new U,jr=new Vt,_f=0,te=class extends Vi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_f++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=vu,this.updateRanges=[],this.gpuType=fi,this.version=0,this._normalizationScale=t!==void 0?Tc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)jr.fromBufferAttribute(this,e),jr.applyMatrix3(t),this.setXY(e,jr.x,jr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):af(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):of(t,this.array)}};var or=class extends te{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var lr=class extends te{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ie=class extends te{constructor(t,e,i){super(new Float32Array(t),e,i)}},vf=new Rn,Ks=new U,Hl=new U,Wi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):vf.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ks.subVectors(t,this.center);let e=Ks.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Ks,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ks.copy(t.center).add(Hl)),this.expandByPoint(Ks.copy(t.center).sub(Hl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},yf=0,Mi=new Jt,Vl=new ni,_s=new U,hi=new Rn,js=new Rn,Oe=new U,me=class s extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nf(t)?lr:or)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Pt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mi.makeRotationFromQuaternion(t),this.applyMatrix4(Mi),this}rotateX(t){return Mi.makeRotationX(t),this.applyMatrix4(Mi),this}rotateY(t){return Mi.makeRotationY(t),this.applyMatrix4(Mi),this}rotateZ(t){return Mi.makeRotationZ(t),this.applyMatrix4(Mi),this}translate(t,e,i){return Mi.makeTranslation(t,e,i),this.applyMatrix4(Mi),this}scale(t,e,i){return Mi.makeScale(t,e,i),this.applyMatrix4(Mi),this}lookAt(t){return Vl.lookAt(t),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ie(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(hi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];js.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(hi.min,js.min),hi.expandByPoint(Oe),Oe.addVectors(hi.max,js.max),hi.expandByPoint(Oe)):(hi.expandByPoint(js.min),hi.expandByPoint(js.max))}hi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Oe.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Oe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Oe.fromBufferAttribute(o,c),l&&(_s.fromBufferAttribute(t,c),Oe.add(_s)),n=Math.max(n,i.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new te(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new U,l[D]=new U;let h=new U,d=new U,p=new U,u=new Vt,g=new Vt,x=new Vt,f=new U,m=new U;function v(D,C,I){c[D]=c[C]=c[I]=1,h.fromBufferAttribute(i,D),d.fromBufferAttribute(i,C),p.fromBufferAttribute(i,I),u.fromBufferAttribute(r,D),g.fromBufferAttribute(r,C),x.fromBufferAttribute(r,I),d.sub(h),p.sub(h),g.sub(u),x.sub(u);let N=1/(g.x*x.y-x.x*g.y);isFinite(N)&&(f.copy(d).multiplyScalar(x.y).addScaledVector(p,-g.y).multiplyScalar(N),m.copy(p).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(N),o[D].add(f),o[C].add(f),o[I].add(f),l[D].add(m),l[C].add(m),l[I].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let D=0,C=b.length;D<C;++D){let I=b[D],N=I.start,G=I.count;for(let R=N,B=N+G;R<B;R+=3)v(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let y=new U,E=new U,T=new U,_=new U;function w(D){T.fromBufferAttribute(n,D),_.copy(T);let C=o[D];y.copy(C),y.sub(T.multiplyScalar(T.dot(C))).normalize(),E.crossVectors(_,C);let N=E.dot(l[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,N)}for(let D=0,C=i.count;D<C;++D)c[D]&&w(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new te(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);let n=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(t)for(let p=0,u=t.count;p<u;p+=3){let g=t.getX(p+0),x=t.getX(p+1),f=t.getX(p+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,f),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)n.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,p=new c.constructor(l.length*h),u=0,g=0;for(let x=0,f=l.length;x<f;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*h;for(let m=0;m<h;m++)p[g++]=c[u++]}return new te(p,h,d)}if(this.index===null)return Lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let p=c[h],u=t(p,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let p=0,u=d.length;p<u;p++)h.push(d[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gl=new U,Mf=new U,Sf=new Pt,Li=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Gl.subVectors(i,e).cross(Mf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Gl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Sf.getNormalMatrix(t),n=this.coplanarPoint(Gl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},bf=0,cn=class extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Tr(),this.name="",this.type="Material",this.blending=Ns,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=xr,this.blendEquation=dn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xa,this.stencilZFail=xa,this.stencilZPass=xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Lt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Lt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Li().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Vt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var an=new U,Wl=new U,Qr=new U,ta=new U,Rs=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,an)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=an.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(an.copy(this.origin).addScaledVector(this.direction,e),an.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Wl.copy(t).add(e).multiplyScalar(.5),Qr.copy(e).sub(t).normalize(),ta.copy(this.origin).sub(Wl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Qr),o=ta.dot(this.direction),l=-ta.dot(Qr),c=ta.lengthSq(),h=Math.abs(1-a*a),d,p,u,g;if(h>0)if(d=a*l-o,p=a*o-l,g=r*h,d>=0)if(p>=-g)if(p<=g){let x=1/h;d*=x,p*=x,u=d*(d+a*p+2*o)+p*(a*d+p+2*l)+c}else p=r,d=Math.max(0,-(a*p+o)),u=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(a*p+o)),u=-d*d+p*(p+2*l)+c;else p<=-g?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+p*(p+2*l)+c):p<=g?(d=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+p*(p+2*l)+c);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),u=-d*d+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Wl).addScaledVector(Qr,p),u}intersectSphere(t,e){if(t.radius<0)return null;an.subVectors(t.center,this.origin);let i=an.dot(this.direction),n=an.dot(an)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,n=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,n=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,an)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,p=t.y-a.y,u=t.z-a.z,g=e.x-a.x,x=e.y-a.y,f=e.z-a.z,m=i.x-a.x,v=i.y-a.y,b=i.z-a.z,y=Math.abs(l),E=Math.abs(c),T=Math.abs(h),_,w,D,C,I,N,G,R,B,k,O,Q;if(y>=E&&y>=T?(D=l,N=d,B=g,Q=m,l>=0?(_=c,w=h,C=p,I=u,G=x,R=f,k=v,O=b):(_=h,w=c,C=u,I=p,G=f,R=x,k=b,O=v)):E>=T?(D=c,N=p,B=x,Q=v,c>=0?(_=h,w=l,C=u,I=d,G=f,R=g,k=b,O=m):(_=l,w=h,C=d,I=u,G=g,R=f,k=m,O=b)):(D=h,N=u,B=f,Q=b,h>=0?(_=l,w=c,C=d,I=p,G=g,R=x,k=m,O=v):(_=c,w=l,C=p,I=d,G=x,R=g,k=v,O=m)),D===0)return null;let W=_/D,$=w/D,tt=1/D,nt=C-W*N,vt=I-$*N,X=G-W*B,ft=R-$*B,yt=k-W*Q,Rt=O-$*Q,pt=yt*ft-Rt*X,Nt=nt*Rt-vt*yt,Kt=X*vt-ft*nt;if(n){if(pt<0||Nt<0||Kt<0)return null}else if((pt<0||Nt<0||Kt<0)&&(pt>0||Nt>0||Kt>0))return null;let Tt=pt+Nt+Kt;if(Tt===0)return null;let Wt=tt*(pt*N+Nt*B+Kt*Q);return(Tt>0?Wt<0:Wt>0)?null:this.at(Wt/Tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ia=class extends cn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ph=new Jt,Gn=new Rs,ea=new Wi,Ih=new U,ia=new U,na=new U,sa=new U,Xl=new U,ra=new U,Lh=new U,aa=new U,Me=class extends ni{constructor(t=new me,e=new Ia){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){ra.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Xl.fromBufferAttribute(d,t),a?ra.addScaledVector(Xl,h):ra.addScaledVector(Xl.sub(e),h))}e.add(ra)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ea.copy(i.boundingSphere),ea.applyMatrix4(r),Gn.copy(t.ray).recast(t.near),!(ea.containsPoint(Gn.origin)===!1&&(Gn.intersectSphere(ea,Ih)===null||Gn.origin.distanceToSquared(Ih)>(t.far-t.near)**2))&&(Ph.copy(r).invert(),Gn.copy(t.ray).applyMatrix4(Ph),!(i.boundingBox!==null&&Gn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Gn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let f=p[g],m=a[f.materialIndex],v=Math.max(f.start,u.start),b=Math.min(o.count,Math.min(f.start+f.count,u.start+u.count));for(let y=v,E=b;y<E;y+=3){let T=o.getX(y),_=o.getX(y+1),w=o.getX(y+2);n=oa(this,m,t,i,c,h,d,T,_,w),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=f.materialIndex,e.push(n))}}else{let g=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let f=g,m=x;f<m;f+=3){let v=o.getX(f),b=o.getX(f+1),y=o.getX(f+2);n=oa(this,a,t,i,c,h,d,v,b,y),n&&(n.faceIndex=Math.floor(f/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let f=p[g],m=a[f.materialIndex],v=Math.max(f.start,u.start),b=Math.min(l.count,Math.min(f.start+f.count,u.start+u.count));for(let y=v,E=b;y<E;y+=3){let T=y,_=y+1,w=y+2;n=oa(this,m,t,i,c,h,d,T,_,w),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=f.materialIndex,e.push(n))}}else{let g=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let f=g,m=x;f<m;f+=3){let v=f,b=f+1,y=f+2;n=oa(this,a,t,i,c,h,d,v,b,y),n&&(n.faceIndex=Math.floor(f/3),e.push(n))}}}};function wf(s,t,e,i,n,r,a,o){let l;if(t.side===Je?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Dn,o),l===null)return null;aa.copy(o),aa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(aa);return c<e.near||c>e.far?null:{distance:c,point:aa.clone(),object:s}}function oa(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,ia),s.getVertexPosition(l,na),s.getVertexPosition(c,sa);let h=wf(s,t,e,i,ia,na,sa,Lh);if(h){let d=new U;En.getBarycoord(Lh,ia,na,sa,d),n&&(h.uv=En.getInterpolatedAttribute(n,o,l,c,d,new Vt)),r&&(h.uv1=En.getInterpolatedAttribute(r,o,l,c,d,new Vt)),a&&(h.normal=En.getInterpolatedAttribute(a,o,l,c,d,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new U,materialIndex:0};En.getNormal(ia,na,sa,p.normal),h.face=p,h.barycoord=d}return h}var Cn=class extends ii{constructor(t=null,e=1,i=1,n,r,a,o,l,c=Be,h=Be,d,p){super(null,a,o,l,c,h,n,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wn=new Wi,Tf=new Vt(.5,.5),la=new U,qn=class{constructor(t=new Li,e=new Li,i=new Li,n=new Li,r=new Li,a=new Li){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=bi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],p=r[6],u=r[7],g=r[8],x=r[9],f=r[10],m=r[11],v=r[12],b=r[13],y=r[14],E=r[15];if(n[0].setComponents(c-a,u-h,m-g,E-v).normalize(),n[1].setComponents(c+a,u+h,m+g,E+v).normalize(),n[2].setComponents(c+o,u+d,m+x,E+b).normalize(),n[3].setComponents(c-o,u-d,m-x,E-b).normalize(),i)n[4].setComponents(l,p,f,y).normalize(),n[5].setComponents(c-l,u-p,m-f,E-y).normalize();else if(n[4].setComponents(c-l,u-p,m-f,E-y).normalize(),e===bi)n[5].setComponents(c+l,u+p,m+f,E+y).normalize();else if(e===nr)n[5].setComponents(l,p,f,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wn)}intersectsSprite(t){Wn.center.set(0,0,0);let e=Tf.distanceTo(t.center);return Wn.radius=.7071067811865476+e,Wn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(la.x=n.normal.x>0?t.max.x:t.min.x,la.y=n.normal.y>0?t.max.y:t.min.y,la.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(la)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dh=new Jt,La=class s{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Dh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new qn),i[n].setFromProjectionMatrix(Dh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new qn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Da=class extends cn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Na=new U,Ua=new U,Nh=new Jt,Qs=new Rs,ca=new Wi,ql=new U,Uh=new U,Fa=class extends ni{constructor(t=new me,e=new Da){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Na.fromBufferAttribute(e,n-1),Ua.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Na.distanceTo(Ua);t.setAttribute("lineDistance",new Ie(i,1))}else Lt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(n),ca.radius+=r,t.ray.intersectsSphere(ca)===!1)return;Nh.copy(n).invert(),Qs.copy(t.ray).applyMatrix4(Nh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){let u=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=u,f=g-1;x<f;x+=c){let m=h.getX(x),v=h.getX(x+1),b=ha(this,t,Qs,l,m,v,x);b&&e.push(b)}if(this.isLineLoop){let x=h.getX(g-1),f=h.getX(u),m=ha(this,t,Qs,l,x,f,g-1);m&&e.push(m)}}else{let u=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let x=u,f=g-1;x<f;x+=c){let m=ha(this,t,Qs,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=ha(this,t,Qs,l,g-1,u,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ha(s,t,e,i,n,r,a){let o=s.geometry.attributes.position;if(Na.fromBufferAttribute(o,n),Ua.fromBufferAttribute(o,r),e.distanceSqToSegment(Na,Ua,ql,Uh)>i)return;ql.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(ql);if(!(c<t.near||c>t.far))return{distance:c,point:Uh.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var cr=class extends Fa{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Oa=class extends cn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fh=new Jt,Kl=new Rs,ua=new Wi,da=new U,hn=class extends ni{constructor(t=new me,e=new Oa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ua.copy(i.boundingSphere),ua.applyMatrix4(n),ua.radius+=r,t.ray.intersectsSphere(ua)===!1)return;Fh.copy(n).invert(),Kl.copy(t.ray).applyMatrix4(Fh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let p=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let g=p,x=u;g<x;g++){let f=c.getX(g);da.fromBufferAttribute(d,f),Oh(da,f,l,n,t,e,this)}}else{let p=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let g=p,x=u;g<x;g++)da.fromBufferAttribute(d,g),Oh(da,g,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Oh(s,t,e,i,n,r,a){let o=Kl.distanceSqToPoint(s);if(o<e){let l=new U;Kl.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var hr=class extends ii{constructor(t=[],e=$n,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Di=class extends ii{constructor(t,e,i=Ui,n,r,a,o=Be,l=Be,c,h=ln,d=1){if(h!==ln&&h!==fn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:d};super(p,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Es(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ur=class extends Di{constructor(t,e=Ui,i=$n,n,r,a=Be,o=Be,l,c=ln){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},dr=class extends ii{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Cs=class s extends me{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],p=0,u=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(d,2));function g(x,f,m,v,b,y,E,T,_,w,D){let C=y/_,I=E/w,N=y/2,G=E/2,R=T/2,B=_+1,k=w+1,O=0,Q=0,W=new U;for(let $=0;$<k;$++){let tt=$*I-G;for(let nt=0;nt<B;nt++){let vt=nt*C-N;W[x]=vt*v,W[f]=tt*b,W[m]=R,c.push(W.x,W.y,W.z),W[x]=0,W[f]=0,W[m]=T>0?1:-1,h.push(W.x,W.y,W.z),d.push(nt/_),d.push(1-$/w),O+=1}}for(let $=0;$<w;$++)for(let tt=0;tt<_;tt++){let nt=p+tt+B*$,vt=p+tt+B*($+1),X=p+(tt+1)+B*($+1),ft=p+(tt+1)+B*$;l.push(nt,vt,ft),l.push(vt,X,ft),Q+=6}o.addGroup(u,Q,D),u+=Q,p+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Yn=class s extends me{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=t/o,p=e/l,u=[],g=[],x=[],f=[];for(let m=0;m<h;m++){let v=m*p-a;for(let b=0;b<c;b++){let y=b*d-r;g.push(y,-v,0),x.push(0,0,1),f.push(b/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let b=v+c*m,y=v+c*(m+1),E=v+1+c*(m+1),T=v+1+c*m;u.push(b,y,T),u.push(y,E,T)}this.setIndex(u),this.setAttribute("position",new Ie(g,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},fr=class s extends me{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],d=t,p=(e-t)/n,u=new U,g=new Vt;for(let x=0;x<=n;x++){for(let f=0;f<=i;f++){let m=r+f/i*a;u.x=d*Math.cos(m),u.y=d*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}d+=p}for(let x=0;x<n;x++){let f=x*(i+1);for(let m=0;m<i;m++){let v=m+f,b=v,y=v+i+1,E=v+i+2,T=v+1;o.push(b,y,T),o.push(y,E,T)}}this.setIndex(o),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ps=class s extends me{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new U,p=new U,u=[],g=[],x=[],f=[];for(let m=0;m<=i;m++){let v=[],b=m/i,y=a+b*o,E=t*Math.cos(y),T=Math.sqrt(t*t-E*E),_=0;m===0&&a===0?_=.5/e:m===i&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let D=w/e,C=n+D*r;d.x=-T*Math.cos(C),d.y=E,d.z=T*Math.sin(C),g.push(d.x,d.y,d.z),p.copy(d).normalize(),x.push(p.x,p.y,p.z),f.push(D+_,1-b),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let b=h[m][v+1],y=h[m][v],E=h[m+1][v],T=h[m+1][v+1];(m!==0||a>0)&&u.push(b,y,T),(m!==i-1||l<Math.PI)&&u.push(y,E,T)}this.setIndex(u),this.setAttribute("position",new Ie(g,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Jn(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Bh(n))n.isRenderTargetTexture?(Lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Bh(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function $e(s){let t={};for(let e=0;e<s.length;e++){let i=Jn(s[e]);for(let n in i)t[n]=i[n]}return t}function Bh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Ef(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ec(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var Eu={clone:Jn,merge:$e},Af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ce=class extends cn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Af,this.fragmentShader=Rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Jn(t.uniforms),this.uniformsGroups=Ef(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new kt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Vt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new U().fromArray(n.value);break;case"v4":this.uniforms[i].value=new qt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Pt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Jt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ba=class extends ce{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var za=class extends cn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ka=class extends cn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function fa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Pn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ha=class extends Pn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zl:r=t,o=2*e-i;break;case Jl:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Zl:a=t,l=2*i-e;break;case Jl:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,u=this._weightNext,g=(i-e)/(n-e),x=g*g,f=x*g,m=-p*f+2*p*x-p*g,v=(1+p)*f+(-1.5-2*p)*x+(-.5+p)*g+1,b=(-1-u)*f+(1.5+u)*x+.5*g,y=u*f-u*x;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+v*a[c+E]+b*a[l+E]+y*a[d+E];return r}},Va=class extends Pn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),d=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*d+a[l+p]*h;return r}},Ga=class extends Pn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Wa=class extends Pn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-e)/(n-e),x=1-g;for(let f=0;f!==o;++f)r[f]=a[c+f]*x+a[l+f]*g;return r}let p=o*2,u=t-1;for(let g=0;g!==o;++g){let x=a[c+g],f=a[l+g],m=u*p+g*2,v=d[m],b=d[m+1],y=t*p+g*2,E=h[y],T=h[y+1],_=Pf(i,e,v,E,n);r[g]=Au(_,x,b,T,f)}return r}};function Au(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Cf(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Pf(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Au(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Cf(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var di=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vs(e,this.TimeBufferType),this.values=vs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:vs(t.times,Array),values:vs(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),fa(t.settings)&&(i.settings={inTangents:vs(t.settings.inTangents,Array),outTangents:vs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case er:e=this.InterpolantFactoryMethodDiscrete;break;case Ea:e=this.InterpolantFactoryMethodLinear;break;case ga:e=this.InterpolantFactoryMethodSmooth;break;case Yl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Lt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return Ea;case this.InterpolantFactoryMethodSmooth:return ga;case this.InterpolantFactoryMethodBezier:return Yl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;fa(this.settings)&&(zh(this.settings.inTangents,t),zh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;fa(this.settings)&&(kh(this.settings.inTangents,t),kh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ut("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ut("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&sf(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Ut("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ga,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let d=o*i,p=d-i,u=d+i;for(let g=0;g!==i;++g){let x=e[d+g];if(x!==e[p+g]||x!==e[u+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,p=a*i;for(let u=0;u!==i;++u)e[p+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,fa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function zh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function kh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=Ea;var In=class extends di{constructor(t,e,i){super(t,e,i)}};In.prototype.ValueTypeName="bool";In.prototype.ValueBufferType=Array;In.prototype.DefaultInterpolation=er;In.prototype.InterpolantFactoryMethodLinear=void 0;In.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends di{constructor(t,e,i,n){super(t,e,i,n)}};Xa.prototype.ValueTypeName="color";var qa=class extends di{constructor(t,e,i,n){super(t,e,i,n)}};qa.prototype.ValueTypeName="number";var Ya=class extends Pn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)be.slerpFlat(r,0,a,c-o,a,c,l);return r}},pr=class extends di{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}};pr.prototype.ValueTypeName="quaternion";pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ln=class extends di{constructor(t,e,i){super(t,e,i)}};Ln.prototype.ValueTypeName="string";Ln.prototype.ValueBufferType=Array;Ln.prototype.DefaultInterpolation=er;Ln.prototype.InterpolantFactoryMethodLinear=void 0;Ln.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends di{constructor(t,e,i,n){super(t,e,i,n)}};$a.prototype.ValueTypeName="vector";var Za=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=c.length;d<p;d+=2){let u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ru=new Za,Ja=class{constructor(t){this.manager=t!==void 0?t:Ru,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var pa=new U,ma=new be,Hi=new U,mr=class extends ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(pa,ma,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pa,ma,Hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(pa,ma,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pa,ma,Hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Tn=new U,Hh=new Vt,Vh=new Vt,Ve=class extends mr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Aa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Tl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Aa*2*Math.atan(Math.tan(Tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Tn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Tn.x,Tn.y).multiplyScalar(-t/Tn.z),Tn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Tn.x,Tn.y).multiplyScalar(-t/Tn.z)}getViewSize(t,e){return this.getViewBounds(t,Hh,Vh),e.subVectors(Vh,Hh)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Tl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Is=class extends mr{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ys=-90,Ms=1,Ls=class extends ni{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ve(ys,Ms,t,e);n.layers=this.layers,this.add(n);let r=new Ve(ys,Ms,t,e);r.layers=this.layers,this.add(r);let a=new Ve(ys,Ms,t,e);a.layers=this.layers,this.add(a);let o=new Ve(ys,Ms,t,e);o.layers=this.layers,this.add(o);let l=new Ve(ys,Ms,t,e);l.layers=this.layers,this.add(l);let c=new Ve(ys,Ms,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===bi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===nr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,p,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ka=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ac="\\[\\]\\.:\\/",If=new RegExp("["+Ac+"]","g"),Rc="[^"+Ac+"]",Lf="[^"+Ac.replace("\\.","")+"]",Df=/((?:WC+[\/:])*)/.source.replace("WC",Rc),Nf=/(WCOD+)?/.source.replace("WCOD",Lf),Uf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rc),Ff=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rc),Of=new RegExp("^"+Df+Nf+Uf+Ff+"$"),Bf=["material","materials","bones","map"],jl=class{constructor(t,e,i){let n=i||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},pe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(If,"")}static parseTrackName(t){let e=Of.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Bf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Ut("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=jl;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N_=new Float32Array(1);var Nc=class Nc{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};Nc.prototype.isMatrix2=!0;var Ql=Nc;function Cc(s,t,e,i){let n=zf(i);switch(e){case xc:return s*t;case vc:return s*t/n.components*n.byteLength;case oo:return s*t/n.components*n.byteLength;case Nn:return s*t*2/n.components*n.byteLength;case lo:return s*t*2/n.components*n.byteLength;case _c:return s*t*3/n.components*n.byteLength;case je:return s*t*4/n.components*n.byteLength;case co:return s*t*4/n.components*n.byteLength;case vr:case yr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Mr:case Sr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case uo:case po:return Math.max(s,16)*Math.max(t,8)/4;case ho:case fo:return Math.max(s,8)*Math.max(t,8)/2;case mo:case go:case _o:case vo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case xo:case br:case yo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Mo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case So:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case bo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case wo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case To:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Eo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Co:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Po:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Io:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Lo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Do:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case No:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Uo:case Fo:case Oo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Bo:case zo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case wr:case ko:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zf(s){switch(s){case Ke:case fc:return{byteLength:1,components:1};case Fs:case pc:case pi:return{byteLength:2,components:1};case ro:case ao:return{byteLength:2,components:4};case Ui:case so:case fi:return{byteLength:4,components:1};case mc:case gc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ju(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Hf(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,p=s.createBuffer();s.bindBuffer(l,p),s.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((u,g)=>u.start-g.start);let p=0;for(let u=1;u<d.length;u++){let g=d[p],x=d[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,d[p]=x)}d.length=p+1;for(let u=0,g=d.length;u<g;u++){let x=d[u];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var Vf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gf=`#ifdef USE_ALPHAHASH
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
#endif`,Wf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$f=`#ifdef USE_AOMAP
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
#endif`,Zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jf=`#ifdef USE_BATCHING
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
#endif`,Kf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ep=`#ifdef USE_IRIDESCENCE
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
#endif`,ip=`#ifdef USE_BUMPMAP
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,up=`#define PI 3.141592653589793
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
} // validated`,dp=`vec3 transformedNormal = objectNormal;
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
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",_p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ep=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rp=`#ifdef USE_GRADIENTMAP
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
}`,Cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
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
				#ifdef ENVMAP_TYPE_PMREM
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
#endif`,Np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
#endif`,zp=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,kp=`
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,Wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kp=`#if defined( USE_POINTS_UV )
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
#endif`,jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,em=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`#ifdef USE_MORPHTARGETS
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
#endif`,sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,am=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hm=`#ifdef USE_NORMALMAP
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
#endif`,um=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Em=`float getShadowMask() {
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
}`,Am=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rm=`#ifdef USE_SKINNING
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
#endif`,Cm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vm=`uniform sampler2D t2D;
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`#include <common>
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
}`,$m=`#if DEPTH_PACKING == 3200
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
}`,Zm=`#define DISTANCE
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
}`,Jm=`#define DISTANCE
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`uniform float scale;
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#include <common>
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
}`,i0=`uniform vec3 diffuse;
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
}`,n0=`#define LAMBERT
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
}`,s0=`#define LAMBERT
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
}`,r0=`#define MATCAP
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
}`,a0=`#define MATCAP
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
}`,o0=`#define NORMAL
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
}`,l0=`#define NORMAL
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
}`,c0=`#define PHONG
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
}`,h0=`#define PHONG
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
}`,u0=`#define STANDARD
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
}`,d0=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`,f0=`#define TOON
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
}`,p0=`#define TOON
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
}`,m0=`uniform float size;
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
}`,g0=`uniform vec3 diffuse;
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
}`,x0=`#include <common>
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
}`,_0=`uniform vec3 color;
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
}`,v0=`uniform float rotation;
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
}`,y0=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Vf,alphahash_pars_fragment:Gf,alphamap_fragment:Wf,alphamap_pars_fragment:Xf,alphatest_fragment:qf,alphatest_pars_fragment:Yf,aomap_fragment:$f,aomap_pars_fragment:Zf,batching_pars_vertex:Jf,batching_vertex:Kf,begin_vertex:jf,beginnormal_vertex:Qf,bsdfs:tp,iridescence_fragment:ep,bumpmap_pars_fragment:ip,clipping_planes_fragment:np,clipping_planes_pars_fragment:sp,clipping_planes_pars_vertex:rp,clipping_planes_vertex:ap,color_fragment:op,color_pars_fragment:lp,color_pars_vertex:cp,color_vertex:hp,common:up,defaultnormal_vertex:dp,displacementmap_pars_vertex:fp,displacementmap_vertex:pp,emissivemap_fragment:mp,emissivemap_pars_fragment:gp,colorspace_fragment:xp,colorspace_pars_fragment:_p,envmap_fragment:vp,envmap_common_pars_fragment:yp,envmap_pars_fragment:Mp,envmap_pars_vertex:Sp,envmap_physical_pars_fragment:Dp,envmap_vertex:bp,fog_vertex:wp,fog_pars_vertex:Tp,fog_fragment:Ep,fog_pars_fragment:Ap,gradientmap_pars_fragment:Rp,lightmap_pars_fragment:Cp,lights_lambert_fragment:Pp,lights_lambert_pars_fragment:Ip,lights_pars_begin:Lp,lights_toon_fragment:Np,lights_toon_pars_fragment:Up,lights_phong_fragment:Fp,lights_phong_pars_fragment:Op,lights_physical_fragment:Bp,lights_physical_pars_fragment:zp,lights_fragment_begin:kp,lights_fragment_maps:Hp,lights_fragment_end:Vp,lightprobes_pars_fragment:Gp,logdepthbuf_fragment:Wp,logdepthbuf_pars_fragment:Xp,logdepthbuf_pars_vertex:qp,logdepthbuf_vertex:Yp,map_fragment:$p,map_pars_fragment:Zp,map_particle_fragment:Jp,map_particle_pars_fragment:Kp,metalnessmap_fragment:jp,metalnessmap_pars_fragment:Qp,morphinstance_vertex:tm,morphcolor_vertex:em,morphnormal_vertex:im,morphtarget_pars_vertex:nm,morphtarget_vertex:sm,normal_fragment_begin:rm,normal_fragment_maps:am,normal_pars_fragment:om,normal_pars_vertex:lm,normal_vertex:cm,normalmap_pars_fragment:hm,clearcoat_normal_fragment_begin:um,clearcoat_normal_fragment_maps:dm,clearcoat_pars_fragment:fm,iridescence_pars_fragment:pm,opaque_fragment:mm,packing:gm,premultiplied_alpha_fragment:xm,project_vertex:_m,dithering_fragment:vm,dithering_pars_fragment:ym,roughnessmap_fragment:Mm,roughnessmap_pars_fragment:Sm,shadowmap_pars_fragment:bm,shadowmap_pars_vertex:wm,shadowmap_vertex:Tm,shadowmask_pars_fragment:Em,skinbase_vertex:Am,skinning_pars_vertex:Rm,skinning_vertex:Cm,skinnormal_vertex:Pm,specularmap_fragment:Im,specularmap_pars_fragment:Lm,tonemapping_fragment:Dm,tonemapping_pars_fragment:Nm,transmission_fragment:Um,transmission_pars_fragment:Fm,uv_pars_fragment:Om,uv_pars_vertex:Bm,uv_vertex:zm,worldpos_vertex:km,background_vert:Hm,background_frag:Vm,backgroundCube_vert:Gm,backgroundCube_frag:Wm,cube_vert:Xm,cube_frag:qm,depth_vert:Ym,depth_frag:$m,distance_vert:Zm,distance_frag:Jm,equirect_vert:Km,equirect_frag:jm,linedashed_vert:Qm,linedashed_frag:t0,meshbasic_vert:e0,meshbasic_frag:i0,meshlambert_vert:n0,meshlambert_frag:s0,meshmatcap_vert:r0,meshmatcap_frag:a0,meshnormal_vert:o0,meshnormal_frag:l0,meshphong_vert:c0,meshphong_frag:h0,meshphysical_vert:u0,meshphysical_frag:d0,meshtoon_vert:f0,meshtoon_frag:p0,points_vert:m0,points_frag:g0,shadow_vert:x0,shadow_frag:_0,sprite_vert:v0,sprite_frag:y0},xt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},Yi={basic:{uniforms:$e([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:$e([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:$e([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:$e([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:$e([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new kt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:$e([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:$e([xt.points,xt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:$e([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:$e([xt.common,xt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:$e([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:$e([xt.sprite,xt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distance:{uniforms:$e([xt.common,xt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distance_vert,fragmentShader:Ht.distance_frag},shadow:{uniforms:$e([xt.lights,xt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Yi.physical={uniforms:$e([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var Ho={r:0,b:0,g:0},M0=new Jt,Ku=new Pt;Ku.set(-1,0,0,0,1,0,0,0,1);function S0(s,t,e,i,n,r){let a=new kt(0),o=n===!0?0:1,l,c,h=null,d=0,p=null;function u(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let y=v.backgroundBlurriness>0;b=t.get(b,y)}return b}function g(v){let b=!1,y=u(v);y===null?f(a,o):y&&y.isColor&&(f(y,1),b=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,b){let y=u(b);y&&y.isCubeTexture?(c===void 0&&(c=new Me(new Cs(1,1,1),new ce({name:"BackgroundCubeMaterial",uniforms:Jn(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(M0.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ku),c.material.toneMapped=Zt.getTransfer(y.colorSpace)!==ne,(h!==y||d!==y.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,p=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Me(new Yn(2,2),new ce({name:"BackgroundMaterial",uniforms:Jn(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(y.colorSpace)!==ne,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,p=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,b){v.getRGB(Ho,Ec(s)),e.buffers.color.setClear(Ho.r,Ho.g,Ho.b,b,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,f(a,o)},render:g,addToRenderList:x,dispose:m}}function b0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=p(null),r=n,a=!1;function o(I,N,G,R,B){let k=!1,O=d(I,R,G,N);r!==O&&(r=O,c(r.object)),k=u(I,R,G,B),k&&g(I,R,G,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,y(I,N,G,R),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function d(I,N,G,R){let B=R.wireframe===!0,k=i[N.id];k===void 0&&(k={},i[N.id]=k);let O=I.isInstancedMesh===!0?I.id:0,Q=k[O];Q===void 0&&(Q={},k[O]=Q);let W=Q[G.id];W===void 0&&(W={},Q[G.id]=W);let $=W[B];return $===void 0&&($=p(l()),W[B]=$),$}function p(I){let N=[],G=[],R=[];for(let B=0;B<e;B++)N[B]=0,G[B]=0,R[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:G,attributeDivisors:R,object:I,attributes:{},index:null}}function u(I,N,G,R){let B=r.attributes,k=N.attributes,O=0,Q=G.getAttributes();for(let W in Q)if(Q[W].location>=0){let tt=B[W],nt=k[W];if(nt===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(nt=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(nt=I.instanceColor)),tt===void 0||tt.attribute!==nt||nt&&tt.data!==nt.data)return!0;O++}return r.attributesNum!==O||r.index!==R}function g(I,N,G,R){let B={},k=N.attributes,O=0,Q=G.getAttributes();for(let W in Q)if(Q[W].location>=0){let tt=k[W];tt===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor));let nt={};nt.attribute=tt,tt&&tt.data&&(nt.data=tt.data),B[W]=nt,O++}r.attributes=B,r.attributesNum=O,r.index=R}function x(){let I=r.newAttributes;for(let N=0,G=I.length;N<G;N++)I[N]=0}function f(I){m(I,0)}function m(I,N){let G=r.newAttributes,R=r.enabledAttributes,B=r.attributeDivisors;G[I]=1,R[I]===0&&(s.enableVertexAttribArray(I),R[I]=1),B[I]!==N&&(s.vertexAttribDivisor(I,N),B[I]=N)}function v(){let I=r.newAttributes,N=r.enabledAttributes;for(let G=0,R=N.length;G<R;G++)N[G]!==I[G]&&(s.disableVertexAttribArray(G),N[G]=0)}function b(I,N,G,R,B,k,O){O===!0?s.vertexAttribIPointer(I,N,G,B,k):s.vertexAttribPointer(I,N,G,R,B,k)}function y(I,N,G,R){x();let B=R.attributes,k=G.getAttributes(),O=N.defaultAttributeValues;for(let Q in k){let W=k[Q];if(W.location>=0){let $=B[Q];if($===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){let tt=$.normalized,nt=$.itemSize,vt=t.get($);if(vt===void 0)continue;let X=vt.buffer,ft=vt.type,yt=vt.bytesPerElement,Rt=ft===s.INT||ft===s.UNSIGNED_INT||$.gpuType===so;if($.isInterleavedBufferAttribute){let pt=$.data,Nt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,Kt=$.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Tt=0;Tt<W.locationSize;Tt++)m(W.location+Tt,pt.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Tt=0;Tt<W.locationSize;Tt++)f(W.location+Tt);s.bindBuffer(s.ARRAY_BUFFER,X);for(let Tt=0;Tt<W.locationSize;Tt++)b(W.location+Tt,nt/W.locationSize,ft,tt,Nt*yt,(Kt+nt/W.locationSize*Tt)*yt,Rt)}else{if($.isInstancedBufferAttribute){for(let pt=0;pt<W.locationSize;pt++)m(W.location+pt,$.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let pt=0;pt<W.locationSize;pt++)f(W.location+pt);s.bindBuffer(s.ARRAY_BUFFER,X);for(let pt=0;pt<W.locationSize;pt++)b(W.location+pt,nt/W.locationSize,ft,tt,nt*yt,nt/W.locationSize*pt*yt,Rt)}}else if(O!==void 0){let tt=O[Q];if(tt!==void 0)switch(tt.length){case 2:s.vertexAttrib2fv(W.location,tt);break;case 3:s.vertexAttrib3fv(W.location,tt);break;case 4:s.vertexAttrib4fv(W.location,tt);break;default:s.vertexAttrib1fv(W.location,tt)}}}}v()}function E(){D();for(let I in i){let N=i[I];for(let G in N){let R=N[G];for(let B in R){let k=R[B];for(let O in k)h(k[O].object),delete k[O];delete R[B]}}delete i[I]}}function T(I){if(i[I.id]===void 0)return;let N=i[I.id];for(let G in N){let R=N[G];for(let B in R){let k=R[B];for(let O in k)h(k[O].object),delete k[O];delete R[B]}}delete i[I.id]}function _(I){for(let N in i){let G=i[N];for(let R in G){let B=G[R];if(B[I.id]===void 0)continue;let k=B[I.id];for(let O in k)h(k[O].object),delete k[O];delete B[I.id]}}}function w(I){for(let N in i){let G=i[N],R=I.isInstancedMesh===!0?I.id:0,B=G[R];if(B!==void 0){for(let k in B){let O=B[k];for(let Q in O)h(O[Q].object),delete O[Q];delete B[k]}delete G[R],Object.keys(G).length===0&&delete i[N]}}}function D(){C(),a=!0,r!==n&&(r=n,c(r.object))}function C(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:f,disableUnusedAttributes:v}}function w0(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let u=0;u<h;u++)p+=c[u];e.update(p,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function T0(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(_){return!(_!==je&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Ke&&_!==fi&&!w&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Lt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:E,samples:T}}function E0(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Li,o=new Pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let u=d.length!==0||p||i!==0||n;return n=p,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,u){let g=d.clippingPlanes,x=d.clipIntersection,f=d.clipShadows,m=s.get(d);if(!n||g===null||g.length===0||r&&!f)r?h(null):c();else{let v=r?0:i,b=v*4,y=m.clippingState||null;l.value=y,y=h(g,p,b,u);for(let E=0;E!==b;++E)y[E]=e[E];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,p,u,g){let x=d!==null?d.length:0,f=null;if(x!==0){if(f=l.value,g!==!0||f===null){let m=u+x*4,v=p.matrixWorldInverse;o.getNormalMatrix(v),(f===null||f.length<m)&&(f=new Float32Array(m));for(let b=0,y=u;b!==x;++b,y+=4)a.copy(d[b]).applyMatrix4(v,o),a.normal.toArray(f,y),f[y+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}var Un=class extends Le{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new hr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new Cs(5,5,5),r=new ce({name:"CubemapFromEquirect",uniforms:Jn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Je,blending:un});r.uniforms.tEquirect.value=e;let a=new Me(n,r),o=e.minFilter;return e.minFilter===Ni&&(e.minFilter=re),new Ls(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Cu=256,A0=3,R0=20,ju=256,Qu=16,C0=3,P0=new U,I0=new kt,Go=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ls(1,10,null),this._boxMesh=new Me(new Cs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=P0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,p=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(I0));let f=new Ls(i,n,h);return f.position.copy(o),f.update(l,t),l.autoClear=d,l.autoClearColor=p,l.autoClearDepth=u,l.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Cu,wu(t))}_fromTexture(t,e){t.mapping===$n||t.mapping===Us?this._setSize(t.image.length===0?Cu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Pu(t,!1,!1),i=Math.log2(t)-A0;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Pu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===$n||t.mapping===Us?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Iu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=L0(),this._integrationMaterial=D0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qu);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-C0)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ju*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=N0());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function Pu(s,t,e){return new Un(s,{minFilter:Ni,generateMipmaps:t,type:pi,colorSpace:Xn,depthBuffer:e})}function Rr(s,t,e){return new ce({name:s,uniforms:t,vertexShader:Ht.cube_vert,fragmentShader:e,side:Je,blending:un,depthTest:!1,depthWrite:!1})}function L0(){return Rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ju}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function D0(){return Rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function N0(){return Rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${R0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Iu(){return Rr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Lu(){return Rr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function U0(s){let t=new WeakMap,e=new WeakMap,i=null;function n(p,u=!1){return p==null?null:u?a(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===eo||u===io)if(t.has(p)){let g=t.get(p).texture;return o(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let x=new Un(g.height);return x.fromEquirectangularTexture(s,p),t.set(p,x),p.addEventListener("dispose",c),o(x.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,g=u===eo||u===io,x=u===$n||u===Us;if(g||x){let f=e.get(p),m=f!==void 0?f.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return i===null&&(i=new Go(s)),f=g?i.fromEquirectangular(p,f):i.fromCubemap(p,f),f.texture.pmremVersion=p.pmremVersion,e.set(p,f),f.texture;if(f!==void 0)return f.texture;{let v=p.image;return g&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Go(s)),f=g?i.fromEquirectangular(p):i.fromCubemap(p),f.texture.pmremVersion=p.pmremVersion,e.set(p,f),p.addEventListener("dispose",h),f.texture):null}}}return p}function o(p,u){return u===eo?p.mapping=$n:u===io&&(p.mapping=Us),p}function l(p){let u=0,g=6;for(let x=0;x<g;x++)p[x]!==void 0&&u++;return u===g}function c(p){let u=p.target;u.removeEventListener("dispose",c);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function h(p){let u=p.target;u.removeEventListener("dispose",h);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function F0(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&tr("WebGLRenderer: "+i+" extension not supported."),n}}}function O0(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(g=>delete n[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let f in g.attributes)t.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete n[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let f in x)t.update(x[f],s.ARRAY_BUFFER)}function d(g){let x=g.index,f=g.attributes.position,m=0;if(f===void 0)return;let v=x!==null?x.array.length:f.array.length/3-1,b=f.count>=65535?lr:or,y=new b(Math.ceil(v/3)*6,1),E=y.array;if(x!==null){let _=x.array;m=x.version;for(let w=0,D=0;w<v;w+=3){let C=_[w+0],I=_[w+1],N=_[w+2];E[D++]=C,E[D++]=I,E[D++]=I,E[D++]=N,E[D++]=N,E[D++]=C}}else{m=f.version;for(let _=0,w=0;_<v;_+=3){let D=_+0,C=_+1,I=_+2;E[w++]=D,E[w++]=C,E[w++]=C,E[w++]=I,E[w++]=I,E[w++]=D}}y.version=m;let T=r.get(g);T&&t.remove(T),r.set(g,y)}function p(g){let x=r.get(g);if(x){let f=g.index;f!==null&&x.version<f.version&&d(g)}else d(g);return r.get(g)}function u(){for(let g in n){let x=n[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:p,dispose:u}}function B0(s,t,e){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){s.drawElements(i,p,r,d*a),e.update(p,i,1)}function c(d,p,u){u!==0&&(s.drawElementsInstanced(i,p,r,d*a,u),e.update(p,i,u))}function h(d,p,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,u);let x=0;for(let f=0;f<u;f++)x+=p[f];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function z0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Ut("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function k0(s,t,e){let i=new WeakMap,n=new qt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,p=i.get(o);if(p===void 0||p.count!==d){let D=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",D)};p!==void 0&&p.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;u===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let y=o.attributes.position.count*b,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*E*4*d),_=new rr(T,y,E,d);_.type=fi,_.needsUpdate=!0;let w=b*4;for(let C=0;C<d;C++){let I=f[C],N=m[C],G=v[C],R=y*E*4*C;for(let B=0;B<I.count;B++){let k=B*w;u===!0&&(n.fromBufferAttribute(I,B),T[R+k+0]=n.x,T[R+k+1]=n.y,T[R+k+2]=n.z,T[R+k+3]=0),g===!0&&(n.fromBufferAttribute(N,B),T[R+k+4]=n.x,T[R+k+5]=n.y,T[R+k+6]=n.z,T[R+k+7]=0),x===!0&&(n.fromBufferAttribute(G,B),T[R+k+8]=n.x,T[R+k+9]=n.y,T[R+k+10]=n.z,T[R+k+11]=G.itemSize===4?n.w:1)}}p={count:d,texture:_,size:new Vt(y,E)},i.set(o,p),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function H0(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,d=c.geometry,p=t.get(c,d);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var V0={[rc]:"LINEAR_TONE_MAPPING",[ac]:"REINHARD_TONE_MAPPING",[oc]:"CINEON_TONE_MAPPING",[lc]:"ACES_FILMIC_TONE_MAPPING",[hc]:"AGX_TONE_MAPPING",[uc]:"NEUTRAL_TONE_MAPPING",[cc]:"CUSTOM_TONE_MAPPING"};function G0(s,t,e,i,n,r){let a=new Le(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new me;h.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ie([0,2,0,0,2,0],2));let d=new Ba({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new Me(h,d),u=new Is(-1,1,1,-1,0,1),g=null,x=null,f=!1,m,v=null,b=[],y=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),l!==null&&l.setSize(E,T);for(let _=0;_<b.length;_++){let w=b[_];w.setSize&&w.setSize(E,T)}},this.setEffects=function(E){b=E,y=b.length>0&&b[0].isRenderPass===!0;let T=a.width,_=a.height;b.length>0&&o===null&&(o=new Le(T,_,{type:pi,depthBuffer:!1,stencilBuffer:!1}),l=new Le(T,_,{type:pi,depthBuffer:!1,stencilBuffer:!1}));let w=n===!0&&b.some(D=>D.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Di(T,_),r===!0&&(c.format=fn,c.type=Zn)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let D=0;D<b.length;D++){let C=b[D];C.setSize&&C.setSize(T,_),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(E,T){if(f||E.toneMapping===Xi&&b.length===0)return!1;if(v=T,T!==null){let _=T.width,w=T.height;(a.width!==_||a.height!==w)&&this.setSize(_,w)}return y===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=Xi,!0},this.hasRenderPass=function(){return y},this.end=function(E,T){E.toneMapping=m,f=!0;let _=a,w=o;for(let D=0;D<b.length;D++){let C=b[D];C.enabled!==!1&&(C.render(E,w,_,T),C.needsSwap!==!1&&(_=w,w=w===o?l:o))}if(g!==E.outputColorSpace||x!==E.toneMapping){g=E.outputColorSpace,x=E.toneMapping,d.defines={},Zt.getTransfer(g)===ne&&(d.defines.SRGB_TRANSFER="");let D=V0[x];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(v),E.render(p,u),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var td=new ii,ed=new Di(1,1),id=new ur(1),nd=new rr,sd=new Pa,rd=new hr,Du=[],Nu=[],Uu=new Float32Array(16),Fu=new Float32Array(9),Ou=new Float32Array(4);function Bs(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Du[n];if(r===void 0&&(r=new Float32Array(n),Du[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function De(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ne(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Xo(s,t){let e=Nu[t];e===void 0&&(e=new Int32Array(t),Nu[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function W0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function X0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2fv(this.addr,t),Ne(e,t)}}function q0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;s.uniform3fv(this.addr,t),Ne(e,t)}}function Y0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4fv(this.addr,t),Ne(e,t)}}function $0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,i))return;Ou.set(i),s.uniformMatrix2fv(this.addr,!1,Ou),Ne(e,i)}}function Z0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,i))return;Fu.set(i),s.uniformMatrix3fv(this.addr,!1,Fu),Ne(e,i)}}function J0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,i))return;Uu.set(i),s.uniformMatrix4fv(this.addr,!1,Uu),Ne(e,i)}}function K0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function j0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2iv(this.addr,t),Ne(e,t)}}function Q0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3iv(this.addr,t),Ne(e,t)}}function tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4iv(this.addr,t),Ne(e,t)}}function eg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function ig(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2uiv(this.addr,t),Ne(e,t)}}function ng(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3uiv(this.addr,t),Ne(e,t)}}function sg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4uiv(this.addr,t),Ne(e,t)}}function qo(s){return s.version===0&&(s.compareFunction=bc,s.needsUpdate=!0),s}function rg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=qo(ed):r=td,e.setTexture2D(t||r,n)}function ag(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||sd,n)}function og(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=qo(id):r=rd,e.setTextureCube(t||r,n)}function lg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||nd,n)}function cg(s){switch(s){case 5126:return W0;case 35664:return X0;case 35665:return q0;case 35666:return Y0;case 35674:return $0;case 35675:return Z0;case 35676:return J0;case 5124:case 35670:return K0;case 35667:case 35671:return j0;case 35668:case 35672:return Q0;case 35669:case 35673:return tg;case 5125:return eg;case 36294:return ig;case 36295:return ng;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return lg}}function hg(s,t){s.uniform1fv(this.addr,t)}function ug(s,t){let e=Bs(t,this.size,2);s.uniform2fv(this.addr,e)}function dg(s,t){let e=Bs(t,this.size,3);s.uniform3fv(this.addr,e)}function fg(s,t){let e=Bs(t,this.size,4);s.uniform4fv(this.addr,e)}function pg(s,t){let e=Bs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function mg(s,t){let e=Bs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function gg(s,t){let e=Bs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function xg(s,t){s.uniform1iv(this.addr,t)}function _g(s,t){s.uniform2iv(this.addr,t)}function vg(s,t){s.uniform3iv(this.addr,t)}function yg(s,t){s.uniform4iv(this.addr,t)}function Mg(s,t){s.uniform1uiv(this.addr,t)}function Sg(s,t){s.uniform2uiv(this.addr,t)}function bg(s,t){s.uniform3uiv(this.addr,t)}function wg(s,t){s.uniform4uiv(this.addr,t)}function Tg(s,t,e){let i=this.cache,n=t.length,r=Xo(e,n);De(i,r)||(s.uniform1iv(this.addr,r),Ne(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=qo(ed):a=td;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Eg(s,t,e){let i=this.cache,n=t.length,r=Xo(e,n);De(i,r)||(s.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||sd,r[a])}function Ag(s,t,e){let i=this.cache,n=t.length,r=Xo(e,n);De(i,r)||(s.uniform1iv(this.addr,r),Ne(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=qo(id):a=rd;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Rg(s,t,e){let i=this.cache,n=t.length,r=Xo(e,n);De(i,r)||(s.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||nd,r[a])}function Cg(s){switch(s){case 5126:return hg;case 35664:return ug;case 35665:return dg;case 35666:return fg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return xg;case 35667:case 35671:return _g;case 35668:case 35672:return vg;case 35669:case 35673:return yg;case 5125:return Mg;case 36294:return Sg;case 36295:return bg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return Rg}}var Oc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=cg(e.type)}},Bc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cg(e.type)}},zc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Uc=/(\w+)(\])?(\[|\.)?/g;function Bu(s,t){s.seq.push(t),s.map[t.id]=t}function Pg(s,t,e){let i=s.name,n=i.length;for(Uc.lastIndex=0;;){let r=Uc.exec(i),a=Uc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Bu(e,c===void 0?new Oc(o,s,t):new Bc(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new zc(o),Bu(e,d)),e=d}}}var Os=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Pg(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function zu(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Ig=37297,Lg=0;function Dg(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var ku=new Pt;function Ng(s){Zt._getMatrix(ku,Zt.workingColorSpace,s);let t=`mat3( ${ku.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(s)){case ir:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return Lt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Hu(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Dg(s.getShaderSource(t),o)}else return r}function Ug(s,t){let e=Ng(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fg={[rc]:"Linear",[ac]:"Reinhard",[oc]:"Cineon",[lc]:"ACESFilmic",[hc]:"AgX",[uc]:"Neutral",[cc]:"Custom"};function Og(s,t){let e=Fg[t];return e===void 0?(Lt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vo=new U;function Bg(){Zt.getLuminanceCoefficients(Vo);let s=Vo.x.toFixed(4),t=Vo.y.toFixed(4),e=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function kg(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Hg(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ar(s){return s!==""}function Vu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function kc(s){return s.replace(Vg,Gg)}function Gg(s,t){let e=Ht[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return kc(e)}var Wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wu(s){return s.replace(Wg,Xg)}function Xg(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Xu(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var qg={[gr]:"SHADOWMAP_TYPE_PCF",[Ds]:"SHADOWMAP_TYPE_VSM"};function Yg(s){return qg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $g={[Us]:"ENVMAP_MODE_REFRACTION"};function Zg(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":$g[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jg={[sc]:"ENVMAP_BLENDING_MULTIPLY",[lu]:"ENVMAP_BLENDING_MIX",[cu]:"ENVMAP_BLENDING_ADD"};function Kg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Jg[s.combine]||"ENVMAP_BLENDING_NONE"}function jg(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Yg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Zg(e),d=Kg(e),p=zg(e),u=kg(r),g=n.createProgram(),x,f,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ar).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ar).join(`
`),f.length>0&&(f+=`
`)):(x=[Xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),f=[Xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xi?"#define TONE_MAPPING":"",e.toneMapping!==Xi?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Xi?Og("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,Ug("linearToOutputTexel",e.outputColorSpace),Bg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ar).join(`
`)),a=kc(a),a=Vu(a,e),a=Gu(a,e),o=kc(o),o=Vu(o,e),o=Gu(o,e),a=Wu(a),o=Wu(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",e.glslVersion===we?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===we?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=m+x+a,b=m+f+o,y=zu(n,n.VERTEX_SHADER,v),E=zu(n,n.FRAGMENT_SHADER,b);n.attachShader(g,y),n.attachShader(g,E),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function T(C){if(s.debug.checkShaderErrors){let I=n.getProgramInfoLog(g)||"",N=n.getShaderInfoLog(y)||"",G=n.getShaderInfoLog(E)||"",R=I.trim(),B=N.trim(),k=G.trim(),O=!0,Q=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,y,E);else{let W=Hu(n,y,"vertex"),$=Hu(n,E,"fragment");Ut("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+W+`
`+$)}else R!==""?Lt("WebGLProgram: Program Info Log:",R):(B===""||k==="")&&(Q=!1);Q&&(C.diagnostics={runnable:O,programLog:R,vertexShader:{log:B,prefix:x},fragmentShader:{log:k,prefix:f}})}n.deleteShader(y),n.deleteShader(E),_=new Os(n,g),w=Hg(n,g)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=n.getProgramParameter(g,Ig)),D},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=E,this}var Qg=0,Hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Vc(t),e.set(t,i)),i}},Vc=class{constructor(t){this.id=Qg++,this.code=t,this.usedTimes=0}};function tx(s){return s===Nn||s===br||s===wr}function ex(s,t,e,i,n,r){let a=new ar,o=new Hc,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,w,D,C,I,N){let G=C.fog,R=I.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=t.get(_.envMap||B,k),Q=p[_.type],W=i.precision;_.precision!==null&&(W=i.getMaxPrecision(_.precision),W!==_.precision&&Lt("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let $=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,tt=$!==void 0?$.length:0,nt=0;R.morphAttributes.position!==void 0&&(nt=1),R.morphAttributes.normal!==void 0&&(nt=2),R.morphAttributes.color!==void 0&&(nt=3);let vt,X,ft,yt;if(Q){let gt=Yi[Q];vt=gt.vertexShader,X=gt.fragmentShader}else{vt=_.vertexShader,X=_.fragmentShader;let gt=o.getVertexShaderStage(_),se=o.getFragmentShaderStage(_);o.update(_,gt,se),ft=gt.id,yt=se.id}let Rt=s.getRenderTarget(),pt=s.state.buffers.depth.getReversed(),Nt=I.isInstancedMesh===!0,Kt=I.isBatchedMesh===!0,Tt=!!_.map,Wt=!!_.matcap,jt=!!O,Mt=jt&&O.isPMREMTexture===!0,_e=!!_.aoMap,he=!!_.lightMap,Te=!!_.bumpMap&&_.wireframe===!1,fe=!!_.normalMap,oi=!!_.displacementMap,Xt=!!_.emissiveMap,li=!!_.metalnessMap,Ce=!!_.roughnessMap,vi=_.anisotropy>0,F=_.clearcoat>0,yi=_.diffuseRoughness>0,ge=_.dispersion>0,xe=_.retroreflectivity>0,mt=_.iridescence>0,Pe=_.sheen>0,It=_.transmission>0,Ft=vi&&!!_.anisotropyMap,A=F&&!!_.clearcoatMap,M=F&&!!_.clearcoatNormalMap,H=F&&!!_.clearcoatRoughnessMap,et=yi&&!!_.diffuseRoughnessMap,j=mt&&!!_.iridescenceMap,at=mt&&!!_.iridescenceThicknessMap,ut=Pe&&!!_.sheenColorMap,Z=Pe&&!!_.sheenRoughnessMap,J=!!_.specularMap,lt=!!_.specularColorMap,P=!!_.specularIntensityMap,K=It&&!!_.transmissionMap,Y=It&&!!_.thicknessMap,ct=!!_.gradientMap,st=!!_.alphaMap,ot=_.alphaTest>0,At=!!_.alphaHash,zt=!!_.extensions,it=Xi;_.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(it=s.toneMapping);let Ct=Mt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Bt={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:vt,fragmentShader:X,defines:_.defines,customVertexShaderID:ft,customFragmentShaderID:yt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:Kt,batchingColor:Kt&&I._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&I.instanceColor!==null,instancingMorph:Nt&&I.morphTexture!==null,outputColorSpace:Rt===null?s.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:Zt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Tt,matcap:Wt,envMap:jt,envMapMode:jt&&O.mapping,envMapPMREM:Mt,envMapMaxLod:Mt?Ct.length-1:null,envMapSize:Mt?Ct[0].width:null,aoMap:_e,lightMap:he,bumpMap:Te,normalMap:fe,displacementMap:oi,emissiveMap:Xt,normalMapObjectSpace:fe&&_.normalMapType===du,normalMapTangentSpace:fe&&_.normalMapType===yc,packedNormalMap:fe&&_.normalMapType===yc&&tx(_.normalMap.format),metalnessMap:li,roughnessMap:Ce,anisotropy:vi,anisotropyMap:Ft,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:yi,diffuseRoughnessMap:et,dispersion:ge,retroreflection:xe,iridescence:mt,iridescenceMap:j,iridescenceThicknessMap:at,sheen:Pe,sheenColorMap:ut,sheenRoughnessMap:Z,specularMap:J,specularColorMap:lt,specularIntensityMap:P,transmission:It,transmissionMap:K,thicknessMap:Y,gradientMap:ct,opaque:_.transparent===!1&&_.blending===Ns&&_.alphaToCoverage===!1,alphaMap:st,alphaTest:ot,alphaHash:At,combine:_.combine,mapUv:Tt&&u(_.map.channel),aoMapUv:_e&&u(_.aoMap.channel),lightMapUv:he&&u(_.lightMap.channel),bumpMapUv:Te&&u(_.bumpMap.channel),normalMapUv:fe&&u(_.normalMap.channel),displacementMapUv:oi&&u(_.displacementMap.channel),emissiveMapUv:Xt&&u(_.emissiveMap.channel),metalnessMapUv:li&&u(_.metalnessMap.channel),roughnessMapUv:Ce&&u(_.roughnessMap.channel),anisotropyMapUv:Ft&&u(_.anisotropyMap.channel),clearcoatMapUv:A&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:at&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&u(_.sheenRoughnessMap.channel),specularMapUv:J&&u(_.specularMap.channel),specularColorMapUv:lt&&u(_.specularColorMap.channel),specularIntensityMapUv:P&&u(_.specularIntensityMap.channel),transmissionMapUv:K&&u(_.transmissionMap.channel),thicknessMapUv:Y&&u(_.thicknessMap.channel),alphaMapUv:st&&u(_.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(fe||vi),vertexNormals:!!R.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!R.attributes.uv&&(Tt||st),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||R.attributes.normal===void 0&&fe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:nt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:N.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,decodeVideoTexture:Tt&&_.map.isVideoTexture===!0&&Zt.getTransfer(_.map.colorSpace)===ne,decodeVideoTextureEmissive:Xt&&_.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(_.emissiveMap.colorSpace)===ne,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===wi,flipSided:_.side===Je,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:zt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&_.extensions.multiDraw===!0||Kt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)w.push(D),w.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(f(w,_),m(w,_),w.push(s.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function f(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function m(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let w=p[_.type],D;if(w){let C=Yi[w];D=Eu.clone(C.uniforms)}else D=_.uniforms;return D}function b(_,w){let D=h.get(w);return D!==void 0?++D.usedTimes:(D=new jg(s,w,_,n),c.push(D),h.set(w,D)),D}function y(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:b,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:T}}function ix(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function nx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function qu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Yu(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function o(p,u,g,x,f,m){let v=s[t];return v===void 0?(v={id:p.id,object:p,geometry:u,material:g,materialVariant:a(p),groupOrder:x,renderOrder:p.renderOrder,z:f,group:m},s[t]=v):(v.id=p.id,v.object=p,v.geometry=u,v.material=g,v.materialVariant=a(p),v.groupOrder=x,v.renderOrder=p.renderOrder,v.z=f,v.group=m),t++,v}function l(p,u,g,x,f,m,v){v.reversedDepth===!0&&(f=-f);let b=o(p,u,g,x,f,m);g.transmission>0?i.push(b):g.transparent===!0?n.push(b):e.push(b)}function c(p,u,g,x,f,m){let v=o(p,u,g,x,f,m);g.transmission>0?i.unshift(v):g.transparent===!0?n.unshift(v):e.unshift(v)}function h(p,u){e.length>1&&e.sort(p||nx),i.length>1&&i.sort(u||qu),n.length>1&&n.sort(u||qu)}function d(){for(let p=t,u=s.length;p<u;p++){let g=s[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:d,sort:h}}function sx(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Yu,s.set(i,[a])):n>=r.length?(a=new Yu,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function rx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new kt};break;case"SpotLight":e={position:new U,direction:new U,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function ax(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var ox=0;function lx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function cx(s){let t=new rx,e=ax(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let n=new U,r=new Jt,a=new Jt;function o(c){let h=0,d=0,p=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let u=0,g=0,x=0,f=0,m=0,v=0,b=0,y=0,E=0,T=0,_=0,w=0,D=0,C=0;c.sort(lx);for(let N=0,G=c.length;N<G;N++){let R=c[N],B=R.color,k=R.intensity,O=R.distance,Q=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Nn?Q=R.shadow.map.texture:Q=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=B.r*k,d+=B.g*k,p+=B.b*k;else if(R.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(R.sh.coefficients[W],k);C++}else if(R.isSunLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let $=R.shadow,tt=e.get(R);tt.shadowIntensity=$.intensity,tt.shadowBias=$.bias,tt.shadowNormalBias=$.normalBias,tt.shadowRadius=$.radius,tt.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[g]=tt,i.sunShadowMap[g]=Q;let nt=$.getViewportCount();for(let vt=0;vt<nt;vt++)i.sunShadowMatrix[x+vt]=$.getMatrix(vt),i.sunShadowCascade[x+vt]=$._cascadeData[vt];x+=nt,g++}i.sun[u]=W,u++}else if(R.isDirectionalLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let $=R.shadow,tt=e.get(R);tt.shadowIntensity=$.intensity,tt.shadowBias=$.bias,tt.shadowNormalBias=$.normalBias,tt.shadowRadius=$.radius,tt.shadowMapSize=$.mapSize,i.directionalShadow[f]=tt,i.directionalShadowMap[f]=Q,i.directionalShadowMatrix[f]=R.shadow.matrix,E++}i.directional[f]=W,f++}else if(R.isSpotLight){let W=t.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(B).multiplyScalar(k),W.distance=O,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,i.spot[v]=W;let $=R.shadow;if(R.map&&(i.spotLightMap[w]=R.map,w++,$.updateMatrices(R),R.castShadow&&D++),i.spotLightMatrix[v]=$.matrix,R.castShadow){let tt=e.get(R);tt.shadowIntensity=$.intensity,tt.shadowBias=$.bias,tt.shadowNormalBias=$.normalBias,tt.shadowRadius=$.radius,tt.shadowMapSize=$.mapSize,i.spotShadow[v]=tt,i.spotShadowMap[v]=Q,_++}v++}else if(R.isRectAreaLight){let W=t.get(R);W.color.copy(B).multiplyScalar(k),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),i.rectArea[b]=W,b++}else if(R.isPointLight){let W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){let $=R.shadow,tt=e.get(R);tt.shadowIntensity=$.intensity,tt.shadowBias=$.bias,tt.shadowNormalBias=$.normalBias,tt.shadowRadius=$.radius,tt.shadowMapSize=$.mapSize,tt.shadowCameraNear=$.camera.near,tt.shadowCameraFar=$.camera.far,i.pointShadow[m]=tt,i.pointShadowMap[m]=Q,i.pointShadowMatrix[m]=R.shadow.matrix,T++}i.point[m]=W,m++}else if(R.isHemisphereLight){let W=t.get(R);W.skyColor.copy(R.color).multiplyScalar(k),W.groundColor.copy(R.groundColor).multiplyScalar(k),i.hemi[y]=W,y++}}b>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=p;let I=i.hash;(I.sunLength!==u||I.directionalLength!==f||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==b||I.hemiLength!==y||I.numSunShadows!==g||I.numDirectionalShadows!==E||I.numPointShadows!==T||I.numSpotShadows!==_||I.numSpotMaps!==w||I.numLightProbes!==C)&&(i.sun.length=u,i.directional.length=f,i.spot.length=v,i.rectArea.length=b,i.point.length=m,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-D,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=C,I.sunLength=u,I.directionalLength=f,I.pointLength=m,I.spotLength=v,I.rectAreaLength=b,I.hemiLength=y,I.numSunShadows=g,I.numDirectionalShadows=E,I.numPointShadows=T,I.numSpotShadows=_,I.numSpotMaps=w,I.numLightProbes=C,i.version=ox++)}function l(c,h){let d=0,p=0,u=0,g=0,x=0,f=0,m=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let y=c[v];if(y.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let E=i.directional[p];E.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(m),p++}else if(y.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let E=i.point[u];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){let E=i.hemi[f];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:i}}function $u(s){let t=new cx(s),e=[],i=[],n=[];function r(d){h.camera=d,e.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),n.sort((d,p)=>d.priority-p.priority||d.id-p.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function hx(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new $u(s),t.set(n,[o])):r>=a.length?(o=new $u(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,fx=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],px=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Zu=new Jt,Er=new U,Fc=new U;function mx(s,t,e){let i=new qn,n=new Vt,r=new Vt,a=new qt,o=new za,l=new ka,c={},h=e.maxTextureSize,d={[Dn]:Je,[Je]:Dn,[wi]:wi},p=new ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:ux,fragmentShader:dx}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let g=new me;g.setAttribute("position",new te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Me(g,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gr;let m=this.type;this.render=function(T,_,w){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;this.type===Xh&&(Lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gr);let D=s.getRenderTarget(),C=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),N=s.state;N.setBlending(un),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=m!==this.type;G&&_.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(B=>B.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,B=T.length;R<B;R++){let k=T[R],O=k.shadow;if(O===void 0){Lt("WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);let Q=O.getFrameExtents();n.multiply(Q),r.copy(O.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/Q.x),n.x=r.x*Q.x,O.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/Q.y),n.y=r.y*Q.y,O.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||G===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Ds){if(k.isPointLight){Lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Le(n.x,n.y,{format:Nn,type:pi,minFilter:re,magFilter:re,generateMipmaps:!1}),O.map.texture.name=k.name+".shadowMap",O.map.depthTexture=new Di(n.x,n.y,fi),O.map.depthTexture.name=k.name+".shadowMapDepth",O.map.depthTexture.format=ln,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Be,O.map.depthTexture.magFilter=Be}else k.isPointLight?(O.map=new Un(n.x),O.map.depthTexture=new ur(n.x,Ui)):(O.map=new Le(n.x,n.y),O.map.depthTexture=new Di(n.x,n.y,Ui)),O.map.depthTexture.name=k.name+".shadowMap",O.map.depthTexture.format=ln,this.type===gr?(O.map.depthTexture.compareFunction=W?Sc:Mc,O.map.depthTexture.minFilter=re,O.map.depthTexture.magFilter=re):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Be,O.map.depthTexture.magFilter=Be);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==n.x||O.map.height!==n.y)&&O.map.setSize(n.x,n.y);let $=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();k.isPointLight!==!0&&O.updateMatrices(k,w);let tt=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:w.layers;for(let nt=0;nt<$;nt++){let vt=O.getCamera(nt);if(k.isPointLight){let X=O.camera,ft=O.matrix,yt=k.distance||X.far;yt!==X.far&&(X.far=yt,X.updateProjectionMatrix()),Er.setFromMatrixPosition(k.matrixWorld),X.position.copy(Er),Fc.copy(X.position),Fc.add(fx[nt]),X.up.copy(px[nt]),X.lookAt(Fc),X.updateMatrixWorld(),ft.makeTranslation(-Er.x,-Er.y,-Er.z),Zu.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Zu,X.coordinateSystem,X.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,nt),s.clear();else{nt===0&&(s.setRenderTarget(O.map),s.clear());let X=O.getViewport(nt);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),N.viewport(a)}i=O.getFrustum(nt),y(_,w,vt,k,tt,this.type)}O.isPointLightShadow!==!0&&this.type===Ds&&v(O,w),O.needsUpdate=!1}m=this.type,f.needsUpdate=!1,s.setRenderTarget(D,C,I)};function v(T,_){let w=t.update(x);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null?T.mapPass=new Le(n.x,n.y,{format:Nn,type:pi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),p.uniforms.shadow_pass.value=T.map.depthTexture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(_,null,w,p,x,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(_,null,w,u,x,null)}function b(T,_,w,D){let C=null,I=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)C=I;else if(C=w.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=C.uuid,G=_.uuid,R=c[N];R===void 0&&(R={},c[N]=R);let B=R[G];B===void 0&&(B=C.clone(),R[G]=B,_.addEventListener("dispose",E)),C=B}if(C.visible=_.visible,C.wireframe=_.wireframe,D===Ds?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:d[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let N=s.properties.get(C);N.light=w}return C}function y(T,_,w,D,C,I){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===Ds)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let R=t.update(T),B=T.material;if(Array.isArray(B)){let k=R.groups;for(let O=0,Q=k.length;O<Q;O++){let W=k[O],$=B[W.materialIndex];if($&&$.visible){let tt=b(T,$,D,I);T.onBeforeShadow(s,T,_,w,R,tt,W),s.renderBufferDirect(w,null,R,tt,T,W),T.onAfterShadow(s,T,_,w,R,tt,W)}}}else if(B.visible){let k=b(T,B,D,I);T.onBeforeShadow(s,T,_,w,R,k,null),s.renderBufferDirect(w,null,R,k,T,null),T.onAfterShadow(s,T,_,w,R,k,null)}}let G=T.children;for(let R=0,B=G.length;R<B;R++)y(G[R],_,w,D,C,I)}function E(T){T.target.removeEventListener("dispose",E);for(let w in c){let D=c[w],C=T.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function gx(s,t){function e(){let P=!1,K=new qt,Y=null,ct=new qt(0,0,0,0);return{setMask:function(st){Y!==st&&!P&&(s.colorMask(st,st,st,st),Y=st)},setLocked:function(st){P=st},setClear:function(st,ot,At,zt,it){it===!0&&(st*=zt,ot*=zt,At*=zt),K.set(st,ot,At,zt),ct.equals(K)===!1&&(s.clearColor(st,ot,At,zt),ct.copy(K))},reset:function(){P=!1,Y=null,ct.set(-1,0,0,0)}}}function i(){let P=!1,K=!1,Y=null,ct=null,st=null;return{setReversed:function(ot){if(K!==ot){let At=t.get("EXT_clip_control");ot?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),K=ot;let zt=st;st=null,this.setClear(zt)}},getReversed:function(){return K},setTest:function(ot){ot?pt(s.DEPTH_TEST):Nt(s.DEPTH_TEST)},setMask:function(ot){Y!==ot&&!P&&(s.depthMask(ot),Y=ot)},setFunc:function(ot){if(K&&(ot=bu[ot]),ct!==ot){switch(ot){case _a:s.depthFunc(s.NEVER);break;case va:s.depthFunc(s.ALWAYS);break;case ya:s.depthFunc(s.LESS);break;case bs:s.depthFunc(s.LEQUAL);break;case Ma:s.depthFunc(s.EQUAL);break;case Sa:s.depthFunc(s.GEQUAL);break;case ba:s.depthFunc(s.GREATER);break;case wa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ct=ot}},setLocked:function(ot){P=ot},setClear:function(ot){st!==ot&&(st=ot,K&&(ot=1-ot),s.clearDepth(ot))},reset:function(){P=!1,Y=null,ct=null,st=null,K=!1}}}function n(){let P=!1,K=null,Y=null,ct=null,st=null,ot=null,At=null,zt=null,it=null;return{setTest:function(Ct){P||(Ct?pt(s.STENCIL_TEST):Nt(s.STENCIL_TEST))},setMask:function(Ct){K!==Ct&&!P&&(s.stencilMask(Ct),K=Ct)},setFunc:function(Ct,Bt,gt){(Y!==Ct||ct!==Bt||st!==gt)&&(s.stencilFunc(Ct,Bt,gt),Y=Ct,ct=Bt,st=gt)},setOp:function(Ct,Bt,gt){(ot!==Ct||At!==Bt||zt!==gt)&&(s.stencilOp(Ct,Bt,gt),ot=Ct,At=Bt,zt=gt)},setLocked:function(Ct){P=Ct},setClear:function(Ct){it!==Ct&&(s.clearStencil(Ct),it=Ct)},reset:function(){P=!1,K=null,Y=null,ct=null,st=null,ot=null,At=null,zt=null,it=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},d={},p={},u=new WeakMap,g=[],x=null,f=!1,m=null,v=null,b=null,y=null,E=null,T=null,_=null,w=new kt(0,0,0),D=0,C=!1,I=null,N=null,G=null,R=null,B=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Q=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=Q>=2);let $=null,tt={},nt=s.getParameter(s.SCISSOR_BOX),vt=s.getParameter(s.VIEWPORT),X=new qt().fromArray(nt),ft=new qt().fromArray(vt);function yt(P,K,Y,ct){let st=new Uint8Array(4),ot=s.createTexture();s.bindTexture(P,ot),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let At=0;At<Y;At++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(K,0,s.RGBA,1,1,ct,0,s.RGBA,s.UNSIGNED_BYTE,st):s.texImage2D(K+At,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,st);return ot}let Rt={};Rt[s.TEXTURE_2D]=yt(s.TEXTURE_2D,s.TEXTURE_2D,1),Rt[s.TEXTURE_CUBE_MAP]=yt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[s.TEXTURE_2D_ARRAY]=yt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Rt[s.TEXTURE_3D]=yt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(s.DEPTH_TEST),a.setFunc(bs),Te(!1),fe(tc),pt(s.CULL_FACE),_e(un);function pt(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function Nt(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function Kt(P,K){return p[P]!==K?(s.bindFramebuffer(P,K),p[P]=K,P===s.DRAW_FRAMEBUFFER&&(p[s.FRAMEBUFFER]=K),P===s.FRAMEBUFFER&&(p[s.DRAW_FRAMEBUFFER]=K),!0):!1}function Tt(P,K){let Y=g,ct=!1;if(P){Y=u.get(K),Y===void 0&&(Y=[],u.set(K,Y));let st=P.textures;if(Y.length!==st.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let ot=0,At=st.length;ot<At;ot++)Y[ot]=s.COLOR_ATTACHMENT0+ot;Y.length=st.length,ct=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,ct=!0);ct&&s.drawBuffers(Y)}function Wt(P){return x!==P?(s.useProgram(P),x=P,!0):!1}let jt={[dn]:s.FUNC_ADD,[qh]:s.FUNC_SUBTRACT,[Yh]:s.FUNC_REVERSE_SUBTRACT};jt[$h]=s.MIN,jt[Zh]=s.MAX;let Mt={[to]:s.ZERO,[Jh]:s.ONE,[Kh]:s.SRC_COLOR,[nc]:s.SRC_ALPHA,[nu]:s.SRC_ALPHA_SATURATE,[eu]:s.DST_COLOR,[Qh]:s.DST_ALPHA,[jh]:s.ONE_MINUS_SRC_COLOR,[xr]:s.ONE_MINUS_SRC_ALPHA,[iu]:s.ONE_MINUS_DST_COLOR,[tu]:s.ONE_MINUS_DST_ALPHA,[su]:s.CONSTANT_COLOR,[ru]:s.ONE_MINUS_CONSTANT_COLOR,[au]:s.CONSTANT_ALPHA,[ou]:s.ONE_MINUS_CONSTANT_ALPHA};function _e(P,K,Y,ct,st,ot,At,zt,it,Ct){if(P===un){f===!0&&(Nt(s.BLEND),f=!1);return}if(f===!1&&(pt(s.BLEND),f=!0),P!==Qa){if(P!==m||Ct!==C){if((v!==dn||E!==dn)&&(s.blendEquation(s.FUNC_ADD),v=dn,E=dn),Ct)switch(P){case Ns:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case si:s.blendFunc(s.ONE,s.ONE);break;case ec:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ic:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ut("WebGLState: Invalid blending: ",P);break}else switch(P){case Ns:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case si:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ec:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ic:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",P);break}b=null,y=null,T=null,_=null,w.set(0,0,0),D=0,m=P,C=Ct}return}st=st||K,ot=ot||Y,At=At||ct,(K!==v||st!==E)&&(s.blendEquationSeparate(jt[K],jt[st]),v=K,E=st),(Y!==b||ct!==y||ot!==T||At!==_)&&(s.blendFuncSeparate(Mt[Y],Mt[ct],Mt[ot],Mt[At]),b=Y,y=ct,T=ot,_=At),(zt.equals(w)===!1||it!==D)&&(s.blendColor(zt.r,zt.g,zt.b,it),w.copy(zt),D=it),m=P,C=!1}function he(P,K){P.side===wi?Nt(s.CULL_FACE):pt(s.CULL_FACE);let Y=P.side===Je;K&&(Y=!Y),Te(Y),P.blending===Ns&&P.transparent===!1?_e(un):_e(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ct=P.stencilWrite;o.setTest(ct),ct&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Xt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?pt(s.SAMPLE_ALPHA_TO_COVERAGE):Nt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Te(P){I!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),I=P)}function fe(P){P!==Gh?(pt(s.CULL_FACE),P!==N&&(P===tc?s.cullFace(s.BACK):P===Wh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Nt(s.CULL_FACE),N=P}function oi(P){P!==G&&(O&&s.lineWidth(P),G=P)}function Xt(P,K,Y){P?(pt(s.POLYGON_OFFSET_FILL),(R!==K||B!==Y)&&(R=K,B=Y,a.getReversed()&&(K=-K,Y=-Y),s.polygonOffset(K,Y))):Nt(s.POLYGON_OFFSET_FILL)}function li(P){P?pt(s.SCISSOR_TEST):Nt(s.SCISSOR_TEST)}function Ce(P){P===void 0&&(P=s.TEXTURE0+k-1),$!==P&&(s.activeTexture(P),$=P)}function vi(P,K,Y){Y===void 0&&($===null?Y=s.TEXTURE0+k-1:Y=$);let ct=tt[Y];ct===void 0&&(ct={type:void 0,texture:void 0},tt[Y]=ct),(ct.type!==P||ct.texture!==K)&&($!==Y&&(s.activeTexture(Y),$=Y),s.bindTexture(P,K||Rt[P]),ct.type=P,ct.texture=K)}function F(){let P=tt[$];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function yi(){try{s.compressedTexImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function ge(){try{s.compressedTexImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function xe(){try{s.texSubImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function mt(){try{s.texSubImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function Pe(){try{s.compressedTexSubImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function It(){try{s.compressedTexSubImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function Ft(){try{s.texStorage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function A(){try{s.texStorage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function M(){try{s.texImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function H(){try{s.texImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function et(P){return d[P]!==void 0?d[P]:s.getParameter(P)}function j(P,K){d[P]!==K&&(s.pixelStorei(P,K),d[P]=K)}function at(P){X.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),X.copy(P))}function ut(P){ft.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),ft.copy(P))}function Z(P,K){let Y=c.get(K);Y===void 0&&(Y=new WeakMap,c.set(K,Y));let ct=Y.get(P);ct===void 0&&(ct=s.getUniformBlockIndex(K,P.name),s.uniformBlockBinding(K,ct,ct),Y.set(P,ct))}function J(P,K,Y){let st=c.get(K).get(P);l[st]!==Y&&(s.bindBufferBase(s.UNIFORM_BUFFER,st,Y),l[st]=Y)}function lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},$=null,tt={},p={},l={},u=new WeakMap,g=[],x=null,f=!1,m=null,v=null,b=null,y=null,E=null,T=null,_=null,w=new kt(0,0,0),D=0,C=!1,I=null,N=null,G=null,R=null,B=null,X.set(0,0,s.canvas.width,s.canvas.height),ft.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Nt,bindFramebuffer:Kt,drawBuffers:Tt,useProgram:Wt,setBlending:_e,setMaterial:he,setFlipSided:Te,setCullFace:fe,setLineWidth:oi,setPolygonOffset:Xt,setScissorTest:li,activeTexture:Ce,bindTexture:vi,unbindTexture:F,compressedTexImage2D:yi,compressedTexImage3D:ge,texImage2D:M,texImage3D:H,pixelStorei:j,getParameter:et,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:Ft,texStorage3D:A,texSubImage2D:xe,texSubImage3D:mt,compressedTexSubImage2D:Pe,compressedTexSubImage3D:It,scissor:at,viewport:ut,reset:lt}}function xx(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,h=new WeakMap,d=new Set,p,u=new WeakMap,g=new Set,x=new FinalizationRegistry(A=>g.delete(A)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,M){return f?new OffscreenCanvas(A,M):sr("canvas")}function v(A,M,H){let et=1,j=Ft(A);if((j.width>H||j.height>H)&&(et=H/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let at=Math.floor(et*j.width),ut=Math.floor(et*j.height);p===void 0&&(p=m(at,ut));let Z=M?m(at,ut):p;return Z.width=at,Z.height=ut,Z.getContext("2d").drawImage(A,0,0,at,ut),Lt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+at+"x"+ut+")."),Z}else return"data"in A&&Lt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function b(A){return A.generateMipmaps}function y(A){s.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(A,M,H,et,j,at=!1){if(A!==null){if(s[A]!==void 0)return s[A];Lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ut;et&&(ut=t.get("EXT_texture_norm16"),ut||Lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=M;if(M===s.RED&&(H===s.FLOAT&&(Z=s.R32F),H===s.HALF_FLOAT&&(Z=s.R16F),H===s.UNSIGNED_BYTE&&(Z=s.R8),H===s.UNSIGNED_SHORT&&ut&&(Z=ut.R16_EXT),H===s.SHORT&&ut&&(Z=ut.R16_SNORM_EXT)),M===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.R8UI),H===s.UNSIGNED_SHORT&&(Z=s.R16UI),H===s.UNSIGNED_INT&&(Z=s.R32UI),H===s.BYTE&&(Z=s.R8I),H===s.SHORT&&(Z=s.R16I),H===s.INT&&(Z=s.R32I)),M===s.RG&&(H===s.FLOAT&&(Z=s.RG32F),H===s.HALF_FLOAT&&(Z=s.RG16F),H===s.UNSIGNED_BYTE&&(Z=s.RG8),H===s.UNSIGNED_SHORT&&ut&&(Z=ut.RG16_EXT),H===s.SHORT&&ut&&(Z=ut.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RG8UI),H===s.UNSIGNED_SHORT&&(Z=s.RG16UI),H===s.UNSIGNED_INT&&(Z=s.RG32UI),H===s.BYTE&&(Z=s.RG8I),H===s.SHORT&&(Z=s.RG16I),H===s.INT&&(Z=s.RG32I)),M===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),H===s.UNSIGNED_INT&&(Z=s.RGB32UI),H===s.BYTE&&(Z=s.RGB8I),H===s.SHORT&&(Z=s.RGB16I),H===s.INT&&(Z=s.RGB32I)),M===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),H===s.UNSIGNED_INT&&(Z=s.RGBA32UI),H===s.BYTE&&(Z=s.RGBA8I),H===s.SHORT&&(Z=s.RGBA16I),H===s.INT&&(Z=s.RGBA32I)),M===s.RGB&&(H===s.UNSIGNED_SHORT&&ut&&(Z=ut.RGB16_EXT),H===s.SHORT&&ut&&(Z=ut.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),M===s.RGBA){let J=at?ir:Zt.getTransfer(j);H===s.FLOAT&&(Z=s.RGBA32F),H===s.HALF_FLOAT&&(Z=s.RGBA16F),H===s.UNSIGNED_BYTE&&(Z=J===ne?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&ut&&(Z=ut.RGBA16_EXT),H===s.SHORT&&ut&&(Z=ut.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(A,M){let H;return A?M===null||M===Ui||M===Zn?H=s.DEPTH24_STENCIL8:M===fi?H=s.DEPTH32F_STENCIL8:M===Fs&&(H=s.DEPTH24_STENCIL8,Lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ui||M===Zn?H=s.DEPTH_COMPONENT24:M===fi?H=s.DEPTH_COMPONENT32F:M===Fs&&(H=s.DEPTH_COMPONENT16),H}function w(A,M){return b(A)===!0||A.isFramebufferTexture&&A.minFilter!==Be&&A.minFilter!==re?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function D(A){let M=new WeakRef(A);i.get(A).__ref=M,g.add(M),x.register(A,M,M)}function C(A){let M=i.get(A).__ref;M!==void 0&&(g.delete(M),x.unregister(M))}function I(A){G(A.target)}function N(A){R(A.target)}function G(A){A.removeEventListener("dispose",I),C(A),k(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function R(A){A.removeEventListener("dispose",N),C(A),Q(A)}function B(){for(let A of g){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?R(M):G(M))}g.clear(),d.clear()}function k(A){let M=i.get(A);if(M.__webglInit===void 0)return;let H=A.source,et=u.get(H);if(et){let j=et[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&O(A),Object.keys(et).length===0&&u.delete(H)}i.remove(A)}function O(A){let M=i.get(A);s.deleteTexture(M.__webglTexture);let H=A.source,et=u.get(H);delete et[M.__cacheKey],a.memory.textures--}function Q(A){let M=i.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let H=A.depthTexture;if(H&&H.renderTarget===A&&G(H),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let at=0;at<M.__webglFramebuffer[j].length;at++)s.deleteFramebuffer(M.__webglFramebuffer[j][at]);else s.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)s.deleteFramebuffer(M.__webglFramebuffer[j]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let et=A.textures;for(let j=0,at=et.length;j<at;j++){let ut=i.get(et[j]);ut.__webglTexture&&(s.deleteTexture(ut.__webglTexture),a.memory.textures--),i.remove(et[j])}i.remove(A)}let W=0;function $(){W=0}function tt(){return W}function nt(A){W=A}function vt(){let A=W;return A>=n.maxTextures&&Lt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,A}function X(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function ft(A,M){let H=i.get(A);if(A.isVideoTexture&&Pe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let et=A.image;if(et===null)Lt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Lt("WebGLRenderer: Texture marked for update but image is incomplete");else{he(H,A,M);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+M)}function yt(A,M){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){he(H,A,M);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+M)}function Rt(A,M){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){he(H,A,M);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+M)}function pt(A,M){let H=i.get(A);if(A.version>0&&H.__version!==A.version){Te(H,A,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+M)}let Nt={[ws]:s.REPEAT,[Si]:s.CLAMP_TO_EDGE,[Ta]:s.MIRRORED_REPEAT},Kt={[Be]:s.NEAREST,[hu]:s.NEAREST_MIPMAP_NEAREST,[_r]:s.NEAREST_MIPMAP_LINEAR,[re]:s.LINEAR,[no]:s.LINEAR_MIPMAP_NEAREST,[Ni]:s.LINEAR_MIPMAP_LINEAR},Tt={[pu]:s.NEVER,[bc]:s.ALWAYS,[mu]:s.LESS,[Mc]:s.LEQUAL,[gu]:s.EQUAL,[Sc]:s.GEQUAL,[xu]:s.GREATER,[_u]:s.NOTEQUAL};function Wt(A,M){if(M.type===fi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===re||M.magFilter===no||M.magFilter===_r||M.magFilter===Ni||M.minFilter===re||M.minFilter===no||M.minFilter===_r||M.minFilter===Ni)&&Lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,Nt[M.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Nt[M.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Nt[M.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Kt[M.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Kt[M.minFilter]),M.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Tt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Be||M.minFilter!==_r&&M.minFilter!==Ni||M.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function jt(A,M){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",I),D(M));let et=M.source,j=u.get(et);j===void 0&&(j={},u.set(et,j));let at=X(M);if(at!==A.__cacheKey){j[at]===void 0&&(j[at]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),j[at].usedTimes++;let ut=j[A.__cacheKey];ut!==void 0&&(j[A.__cacheKey].usedTimes--,ut.usedTimes===0&&O(M)),A.__cacheKey=at,A.__webglTexture=j[at].texture}return H}function Mt(A,M,H){return Math.floor(Math.floor(A/H)/M)}function _e(A,M,H,et){let at=A.updateRanges;if(at.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,H,et,M.data);else{at.sort((P,K)=>P.start-K.start);let ut=0;for(let P=1;P<at.length;P++){let K=at[ut],Y=at[P],ct=K.start+K.count,st=Mt(Y.start,M.width,4),ot=Mt(K.start,M.width,4);Y.start<=ct+1&&st===ot&&Mt(Y.start+Y.count-1,M.width,4)===st?K.count=Math.max(K.count,Y.start+Y.count-K.start):(++ut,at[ut]=Y)}at.length=ut+1;let Z=e.getParameter(s.UNPACK_ROW_LENGTH),J=e.getParameter(s.UNPACK_SKIP_PIXELS),lt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let P=0,K=at.length;P<K;P++){let Y=at[P],ct=Math.floor(Y.start/4),st=Math.ceil(Y.count/4),ot=ct%M.width,At=Math.floor(ct/M.width),zt=st,it=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(s.UNPACK_SKIP_ROWS,At),e.texSubImage2D(s.TEXTURE_2D,0,ot,At,zt,it,H,et,M.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Z),e.pixelStorei(s.UNPACK_SKIP_PIXELS,J),e.pixelStorei(s.UNPACK_SKIP_ROWS,lt)}}function he(A,M,H){let et=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(et=s.TEXTURE_3D);let j=jt(A,M),at=M.source;e.bindTexture(et,A.__webglTexture,s.TEXTURE0+H);let ut=i.get(at);if(at.version!==ut.__version||j===!0){if(e.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let it=Zt.getPrimaries(Zt.workingColorSpace),Ct=M.colorSpace===pn?null:Zt.getPrimaries(M.colorSpace),Bt=M.colorSpace===pn||it===Ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let J=v(M.image,!1,n.maxTextureSize);J=It(M,J);let lt=r.convert(M.format,M.colorSpace),P=r.convert(M.type),K=T(M.internalFormat,lt,P,M.normalized,M.colorSpace,M.isVideoTexture);Wt(et,M);let Y,ct=M.mipmaps,st=M.isVideoTexture!==!0,ot=ut.__version===void 0||j===!0,At=at.dataReady,zt=w(M,J);if(M.isDepthTexture)K=_(M.format===fn,M.type),ot&&(st?e.texStorage2D(s.TEXTURE_2D,1,K,J.width,J.height):e.texImage2D(s.TEXTURE_2D,0,K,J.width,J.height,0,lt,P,null));else if(M.isDataTexture)if(ct.length>0){st&&ot&&e.texStorage2D(s.TEXTURE_2D,zt,K,ct[0].width,ct[0].height);for(let it=0,Ct=ct.length;it<Ct;it++)Y=ct[it],st?At&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,Y.width,Y.height,lt,P,Y.data):e.texImage2D(s.TEXTURE_2D,it,K,Y.width,Y.height,0,lt,P,Y.data);M.generateMipmaps=!1}else st?(ot&&e.texStorage2D(s.TEXTURE_2D,zt,K,J.width,J.height),At&&_e(M,J,lt,P)):e.texImage2D(s.TEXTURE_2D,0,K,J.width,J.height,0,lt,P,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){st&&ot&&e.texStorage3D(s.TEXTURE_2D_ARRAY,zt,K,ct[0].width,ct[0].height,J.depth);for(let it=0,Ct=ct.length;it<Ct;it++)if(Y=ct[it],M.format!==je)if(lt!==null)if(st){if(At)if(M.layerUpdates.size>0){let Bt=Cc(Y.width,Y.height,M.format,M.type);for(let gt of M.layerUpdates){let se=Y.data.subarray(gt*Bt/Y.data.BYTES_PER_ELEMENT,(gt+1)*Bt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,gt,Y.width,Y.height,1,lt,se)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,J.depth,lt,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,K,Y.width,Y.height,J.depth,0,Y.data,0,0);else Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?At&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,J.depth,lt,P,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,K,Y.width,Y.height,J.depth,0,lt,P,Y.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{st&&ot&&e.texStorage2D(s.TEXTURE_2D,zt,K,ct[0].width,ct[0].height);for(let it=0,Ct=ct.length;it<Ct;it++)Y=ct[it],M.format!==je?lt!==null?st?At&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,Y.width,Y.height,lt,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,it,K,Y.width,Y.height,0,Y.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?At&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,Y.width,Y.height,lt,P,Y.data):e.texImage2D(s.TEXTURE_2D,it,K,Y.width,Y.height,0,lt,P,Y.data)}else if(M.isDataArrayTexture)if(st){if(ot&&e.texStorage3D(s.TEXTURE_2D_ARRAY,zt,K,J.width,J.height,J.depth),At)if(M.layerUpdates.size>0){let it=Cc(J.width,J.height,M.format,M.type);for(let Ct of M.layerUpdates){let Bt=J.data.subarray(Ct*it/J.data.BYTES_PER_ELEMENT,(Ct+1)*it/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ct,J.width,J.height,1,lt,P,Bt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,lt,P,J.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,K,J.width,J.height,J.depth,0,lt,P,J.data);else if(M.isData3DTexture)st?(ot&&e.texStorage3D(s.TEXTURE_3D,zt,K,J.width,J.height,J.depth),At&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,lt,P,J.data)):e.texImage3D(s.TEXTURE_3D,0,K,J.width,J.height,J.depth,0,lt,P,J.data);else if(M.isFramebufferTexture){if(ot)if(st)e.texStorage2D(s.TEXTURE_2D,zt,K,J.width,J.height);else{let it=J.width,Ct=J.height;for(let Bt=0;Bt<zt;Bt++)e.texImage2D(s.TEXTURE_2D,Bt,K,it,Ct,0,lt,P,null),it>>=1,Ct>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in s){let it=s.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),J.parentNode!==it){it.appendChild(J),d.add(M),it.onpaint=Ct=>{let Bt=Ct.changedElements;for(let gt of d)Bt.includes(gt.image)&&(gt.needsUpdate=!0)},it.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,J);else{let Bt=s.RGBA,gt=s.RGBA,se=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Bt,gt,se,J)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ct.length>0){if(st&&ot){let it=Ft(ct[0]);e.texStorage2D(s.TEXTURE_2D,zt,K,it.width,it.height)}for(let it=0,Ct=ct.length;it<Ct;it++)Y=ct[it],st?At&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,lt,P,Y):e.texImage2D(s.TEXTURE_2D,it,K,lt,P,Y);M.generateMipmaps=!1}else if(st){if(ot){let it=Ft(J);e.texStorage2D(s.TEXTURE_2D,zt,K,it.width,it.height)}At&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt,P,J)}else e.texImage2D(s.TEXTURE_2D,0,K,lt,P,J);b(M)&&M.mipmapsAutoUpdate===!0&&y(et),ut.__version=at.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Te(A,M,H){if(M.image.length!==6)return;let et=jt(A,M),j=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+H);let at=i.get(j);if(j.version!==at.__version||et===!0){e.activeTexture(s.TEXTURE0+H);let ut=Zt.getPrimaries(Zt.workingColorSpace),Z=M.colorSpace===pn?null:Zt.getPrimaries(M.colorSpace),J=M.colorSpace===pn||ut===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let lt=M.isCompressedTexture||M.image[0].isCompressedTexture,P=M.image[0]&&M.image[0].isDataTexture,K=[];for(let gt=0;gt<6;gt++)!lt&&!P?K[gt]=v(M.image[gt],!0,n.maxCubemapSize):K[gt]=P?M.image[gt].image:M.image[gt],K[gt]=It(M,K[gt]);let Y=K[0],ct=r.convert(M.format,M.colorSpace),st=r.convert(M.type),ot=T(M.internalFormat,ct,st,M.normalized,M.colorSpace),At=M.isVideoTexture!==!0,zt=at.__version===void 0||et===!0,it=j.dataReady,Ct=w(M,Y);Wt(s.TEXTURE_CUBE_MAP,M);let Bt;if(M.isDepthTexture){if(ot=_(M.format===fn,M.type),zt)if(At)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ot,Y.width,Y.height);else for(let gt=0;gt<6;gt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ot,Y.width,Y.height,0,ct,st,null)}else if(lt){At&&zt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,ot,Y.width,Y.height);for(let gt=0;gt<6;gt++){Bt=K[gt].mipmaps;for(let se=0;se<Bt.length;se++){let Ue=Bt[se];M.format!==je?ct!==null?At?it&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,se,0,0,Ue.width,Ue.height,ct,Ue.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,se,ot,Ue.width,Ue.height,0,Ue.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,se,0,0,Ue.width,Ue.height,ct,st,Ue.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,se,ot,Ue.width,Ue.height,0,ct,st,Ue.data)}}}else{if(Bt=M.mipmaps,At&&zt){Bt.length>0&&Ct++;let gt=Ft(K[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,ot,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(P){At?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,K[gt].width,K[gt].height,ct,st,K[gt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ot,K[gt].width,K[gt].height,0,ct,st,K[gt].data);for(let se=0;se<Bt.length;se++){let vn=Bt[se].image[gt].image;At?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,se+1,0,0,vn.width,vn.height,ct,st,vn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,se+1,ot,vn.width,vn.height,0,ct,st,vn.data)}}else{At?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,ct,st,K[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ot,ct,st,K[gt]);for(let se=0;se<Bt.length;se++){let Ue=Bt[se];At?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,se+1,0,0,ct,st,Ue.image[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,se+1,ot,ct,st,Ue.image[gt])}}}b(M)&&M.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),at.__version=j.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function fe(A,M,H,et,j,at){let ut=r.convert(H.format,H.colorSpace),Z=r.convert(H.type),J=T(H.internalFormat,ut,Z,H.normalized,H.colorSpace),lt=i.get(M),P=i.get(H);if(P.__renderTarget=M,!lt.__hasExternalTextures){let K=Math.max(1,M.width>>at),Y=Math.max(1,M.height>>at);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,at,J,K,Y,M.depth,0,ut,Z,null):e.texImage2D(j,at,J,K,Y,0,ut,Z,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),mt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,j,P.__webglTexture,0,xe(M)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,j,P.__webglTexture,at),e.bindFramebuffer(s.FRAMEBUFFER,null)}function oi(A,M,H){if(s.bindRenderbuffer(s.RENDERBUFFER,A),M.depthBuffer){let et=M.depthTexture,j=et&&et.isDepthTexture?et.type:null,at=_(M.stencilBuffer,j),ut=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;mt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe(M),at,M.width,M.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe(M),at,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,at,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,A)}else{let et=M.textures;for(let j=0;j<et.length;j++){let at=et[j],ut=r.convert(at.format,at.colorSpace),Z=r.convert(at.type),J=T(at.internalFormat,ut,Z,at.normalized,at.colorSpace);mt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe(M),J,M.width,M.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe(M),J,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,J,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Xt(A,M,H){let et=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(M.depthTexture);j.__renderTarget=M;let at=et?M.depthTexture.image[0]:M.depthTexture.image;(!j.__webglTexture||at.width!==M.width||at.height!==M.height)&&(at.width=M.width,at.height=M.height,M.depthTexture.needsUpdate=!0),et?pt(M.depthTexture,0):ft(M.depthTexture,0);let ut=j.__webglTexture,Z=xe(M),J=et?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,lt=M.depthTexture.format===fn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===ln)mt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,J,ut,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,lt,J,ut,0);else if(M.depthTexture.format===fn)mt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,J,ut,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,lt,J,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function li(A){let M=i.get(A),H=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let et=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),et){let j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=et}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let et=0;et<6;et++)Xt(M.__webglFramebuffer[et],A,et);else A.texture.mipmaps.length>0?Xt(M.__webglFramebuffer[0],A,0):Xt(M.__webglFramebuffer,A,0);else if(H){M.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[et]),M.__webglDepthbuffer[et]===void 0)M.__webglDepthbuffer[et]=s.createRenderbuffer(),oi(M.__webglDepthbuffer[et],A,!1);else{let j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=M.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,at)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),oi(M.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,at)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ce(A,M,H){let et=i.get(A);M!==void 0&&fe(et.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&li(A)}function vi(A){let M=A.texture,H=i.get(A),et=i.get(M);A.addEventListener("dispose",N),D(A);let j=A.textures,at=A.isWebGLCubeRenderTarget===!0,ut=j.length>1;if(ut||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=M.version,a.memory.textures++),at){H.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0){H.__webglFramebuffer[Z]=[];for(let J=0;J<M.mipmaps.length;J++)H.__webglFramebuffer[Z][J]=s.createFramebuffer()}else H.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let Z=0;Z<M.mipmaps.length;Z++)H.__webglFramebuffer[Z]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(ut)for(let Z=0,J=j.length;Z<J;Z++){let lt=i.get(j[Z]);lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&mt(A)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let J=j[Z];H.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);let lt=r.convert(J.format,J.colorSpace),P=r.convert(J.type),K=T(J.internalFormat,lt,P,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),Y=xe(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,K,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,H.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),oi(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(at){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),Wt(s.TEXTURE_CUBE_MAP,M);for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)fe(H.__webglFramebuffer[Z][J],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else fe(H.__webglFramebuffer[Z],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);b(M)?y(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let Z=0,J=j.length;Z<J;Z++){let lt=j[Z],P=i.get(lt),K=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(K=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,P.__webglTexture),Wt(K,lt),fe(H.__webglFramebuffer,A,lt,s.COLOR_ATTACHMENT0+Z,K,0),b(lt)&&y(K)}e.unbindTexture()}else{let Z=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,et.__webglTexture),Wt(Z,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)fe(H.__webglFramebuffer[J],A,M,s.COLOR_ATTACHMENT0,Z,J);else fe(H.__webglFramebuffer,A,M,s.COLOR_ATTACHMENT0,Z,0);b(M)?y(Z):M.mipmaps.length>0&&s.texParameteri(Z,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&li(A)}function F(A){let M=A.textures;for(let H=0,et=M.length;H<et;H++){let j=M[H];if(b(j)&&j.mipmapsAutoUpdate===!0){let at=E(A),ut=i.get(j).__webglTexture;e.bindTexture(at,ut),y(at),e.unbindTexture()}}}let yi=[];function ge(A){if(A.samples>0){if(mt(A)===!1){let M=A.textures,H=A.width,et=A.height,j=s.COLOR_BUFFER_BIT,at=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=i.get(A),Z=M.length>1;if(Z)for(let lt=0;lt<M.length;lt++)e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let lt=0;lt<M.length;lt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let P=i.get(M[lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,P,0)}s.blitFramebuffer(0,0,H,et,0,0,H,et,j,s.NEAREST),l===!0&&(yi.length=0,yi.push(s.COLOR_ATTACHMENT0+lt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&yi.push(at),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,yi))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let lt=0;lt<M.length;lt++){e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let P=i.get(M[lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,P,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function xe(A){return Math.min(n.maxSamples,A.samples)}function mt(A){let M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Pe(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function It(A,M){let H=A.colorSpace,et=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Xn&&H!==pn&&(Zt.getTransfer(H)===ne?(et!==je||j!==Ke)&&Lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",H)),M}function Ft(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=vt,this.resetTextureUnits=$,this.getTextureUnits=tt,this.setTextureUnits=nt,this.setTexture2D=ft,this.setTexture2DArray=yt,this.setTexture3D=Rt,this.setTextureCube=pt,this.rebindTextures=Ce,this.setupRenderTarget=vi,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=li,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=mt,this.dispose=B}function _x(s,t){function e(i,n=pn){let r,a=Zt.getTransfer(n);if(i===Ke)return s.UNSIGNED_BYTE;if(i===ro)return s.UNSIGNED_SHORT_4_4_4_4;if(i===ao)return s.UNSIGNED_SHORT_5_5_5_1;if(i===mc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===gc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===fc)return s.BYTE;if(i===pc)return s.SHORT;if(i===Fs)return s.UNSIGNED_SHORT;if(i===so)return s.INT;if(i===Ui)return s.UNSIGNED_INT;if(i===fi)return s.FLOAT;if(i===pi)return s.HALF_FLOAT;if(i===xc)return s.ALPHA;if(i===_c)return s.RGB;if(i===je)return s.RGBA;if(i===ln)return s.DEPTH_COMPONENT;if(i===fn)return s.DEPTH_STENCIL;if(i===vc)return s.RED;if(i===oo)return s.RED_INTEGER;if(i===Nn)return s.RG;if(i===lo)return s.RG_INTEGER;if(i===co)return s.RGBA_INTEGER;if(i===vr||i===yr||i===Mr||i===Sr)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ho||i===uo||i===fo||i===po)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===po)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mo||i===go||i===xo||i===_o||i===vo||i===br||i===yo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===mo||i===go)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===_o)return r.COMPRESSED_R11_EAC;if(i===vo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===br)return r.COMPRESSED_RG11_EAC;if(i===yo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Mo||i===So||i===bo||i===wo||i===To||i===Eo||i===Ao||i===Ro||i===Co||i===Po||i===Io||i===Lo||i===Do||i===No)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Mo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===So)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===To)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Eo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ao)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ro)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Co)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Po)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Io)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Lo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Do)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===No)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Uo||i===Fo||i===Oo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Uo)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Oo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bo||i===zo||i===wr||i===ko)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Bo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===zo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var vx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new dr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ce({vertexShader:vx,fragmentShader:yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new Yn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wc=class extends Vi{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,p=null,u=null,g=null,x=typeof XRWebGLBinding<"u",f=new Gc,m={},v=e.getContextAttributes(),b=null,y=null,E=[],T=[],_=new Vt,w=null,D=null,C=new Ve;C.viewport=new qt;let I=new Ve;I.viewport=new qt;let N=[C,I],G=new Ka,R=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ft=E[X];return ft===void 0&&(ft=new As,E[X]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(X){let ft=E[X];return ft===void 0&&(ft=new As,E[X]=ft),ft.getGripSpace()},this.getHand=function(X){let ft=E[X];return ft===void 0&&(ft=new As,E[X]=ft),ft.getHandSpace()};function k(X){let ft=T.indexOf(X.inputSource);if(ft===-1)return;let yt=E[ft];yt!==void 0&&(yt.update(X.inputSource,X.frame,c||a),yt.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){n.removeEventListener("select",k),n.removeEventListener("selectstart",k),n.removeEventListener("selectend",k),n.removeEventListener("squeeze",k),n.removeEventListener("squeezestart",k),n.removeEventListener("squeezeend",k),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",Q);for(let X=0;X<E.length;X++){let ft=T[X];ft!==null&&(T[X]=null,E[X].disconnect(ft))}R=null,B=null,f.reset();for(let X in m)delete m[X];if(t.setRenderTarget(b),u=null,p=null,d=null,n=null,y=null,vt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),D!==null){let X=D.camera;X.fov=D.fov,X.zoom=D.zoom,X.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&Lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&Lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(b=t.getRenderTarget(),n.addEventListener("select",k),n.addEventListener("selectstart",k),n.addEventListener("selectend",k),n.addEventListener("squeeze",k),n.addEventListener("squeezestart",k),n.addEventListener("squeezeend",k),n.addEventListener("end",O),n.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Rt=null,pt=null;v.depth&&(pt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=v.stencil?fn:ln,Rt=v.stencil?Zn:Ui);let Nt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(Nt),n.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new Le(p.textureWidth,p.textureHeight,{format:je,type:Ke,depthTexture:new Di(p.textureWidth,p.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let yt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(n,e,yt),n.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new Le(u.framebufferWidth,u.framebufferHeight,{format:je,type:Ke,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),vt.setContext(n),vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function Q(X){for(let ft=0;ft<X.removed.length;ft++){let yt=X.removed[ft],Rt=T.indexOf(yt);Rt>=0&&(T[Rt]=null,E[Rt].disconnect(yt))}for(let ft=0;ft<X.added.length;ft++){let yt=X.added[ft],Rt=T.indexOf(yt);if(Rt===-1){for(let Nt=0;Nt<E.length;Nt++)if(Nt>=T.length){T.push(yt),Rt=Nt;break}else if(T[Nt]===null){T[Nt]=yt,Rt=Nt;break}if(Rt===-1)break}let pt=E[Rt];pt&&pt.connect(yt)}}function W(X,ft){ft===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ft.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let ft=X.near,yt=X.far;f.texture!==null&&(f.depthNear>0&&(ft=f.depthNear),f.depthFar>0&&(yt=f.depthFar)),G.near=I.near=C.near=ft,G.far=I.far=C.far=yt,(R!==G.near||B!==G.far)&&(n.updateRenderState({depthNear:G.near,depthFar:G.far}),R=G.near,B=G.far),G.layers.mask=X.layers.mask|6,C.layers.mask=G.layers.mask&-5,I.layers.mask=G.layers.mask&-3;let Rt=X.parent,pt=G.cameras;W(G,Rt);for(let Nt=0;Nt<pt.length;Nt++)W(pt[Nt],Rt);G.projectionMatrix.copy(C.projectionMatrix),G.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&X.isPerspectiveCamera&&(D={camera:X,fov:X.fov,zoom:X.zoom}),$(X,G,Rt)};function $(X,ft,yt){yt===null?X.matrix.copy(ft.matrixWorld):(X.matrix.copy(yt.matrixWorld),X.matrix.invert(),X.matrix.multiply(ft.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ft.projectionMatrix),X.projectionMatrixInverse.copy(ft.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Aa*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(X){l=X,p!==null&&(p.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(G)},this.getCameraTexture=function(X){return m[X]};let tt=null;function nt(X,ft){if(h=ft.getViewerPose(c||a),g=ft,h!==null){let yt=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let Rt=!1;yt.length!==G.cameras.length&&(G.cameras.length=0,Rt=!0);for(let Tt=0;Tt<yt.length;Tt++){let Wt=yt[Tt],jt=null;if(u!==null)jt=u.getViewport(Wt);else{let _e=d.getViewSubImage(p,Wt);jt=_e.viewport,Tt===0&&(t.setRenderTargetTextures(y,_e.colorTexture,_e.depthStencilTexture),t.setRenderTarget(y))}let Mt=N[Tt];Mt===void 0&&(Mt=new Ve,Mt.layers.enable(Tt),Mt.viewport=new qt,N[Tt]=Mt),Mt.matrix.fromArray(Wt.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(Wt.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(jt.x,jt.y,jt.width,jt.height),Tt===0&&(G.matrix.copy(Mt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Rt===!0&&G.cameras.push(Mt)}let pt=n.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Tt=d.getDepthInformation(yt[0]);Tt&&Tt.isValid&&Tt.texture&&f.init(Tt,n.renderState)}if(pt&&pt.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let Tt=0;Tt<yt.length;Tt++){let Wt=yt[Tt].camera;if(Wt){let jt=m[Wt];jt||(jt=new dr,m[Wt]=jt);let Mt=d.getCameraImage(Wt);jt.sourceTexture=Mt}}}}for(let yt=0;yt<E.length;yt++){let Rt=T[yt],pt=E[yt];Rt!==null&&pt!==void 0&&pt.update(Rt,ft,c||a)}tt&&tt(X,ft),ft.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ft}),g=null}let vt=new Ju;vt.setAnimationLoop(nt),this.setAnimationLoop=function(X){tt=X},this.dispose=function(){}}},Mx=new Jt,ad=new Pt;ad.set(-1,0,0,0,1,0,0,0,1);function Sx(s,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,Ec(s)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function n(f,m,v,b,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),d(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),p(f,m),m.isMeshPhysicalMaterial&&u(f,m,y)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),x(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,v,b):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Je&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Je&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let v=t.get(m),b=v.envMap,y=v.envMapRotation;b&&(f.envMap.value=b,f.envMapRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(ad),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,v,b){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*v,f.scale.value=b*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function p(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function u(f,m,v){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Je&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function x(f,m){let v=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function bx(s,t,e,i){let n={},r={};function a(v,b){let y=b.program;i.uniformBlockBinding(v,y,n[v.id])}function o(v,b){let y=n[v.id];y===void 0&&(g(v),y=l(v),n[v.id]=y,v.addEventListener("dispose",f));let E=b.program;i.updateUBOMapping(v,E);let T=t.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let b=s.createBuffer(),y=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,y,E),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(v){let b=n[v.id],y=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let T=0,_=y.length;T<_;T++){let w=y[T];if(Array.isArray(w))for(let D=0,C=w.length;D<C;D++)h(w[D],T,D,E);else h(w,T,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,b,y,E){if(p(v,b,y,E)===!0){let T=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let D=0;D<_.length;D++){let C=_[D],I=x(C,!0);d(C,v.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,v.__data)}}function d(v,b,y){typeof v=="number"||typeof v=="boolean"?b[y]=v:v.isMatrix3?(b[y]=v.elements[0],b[y+1]=v.elements[1],b[y+2]=v.elements[2],b[y+3]=0,b[y+4]=v.elements[3],b[y+5]=v.elements[4],b[y+6]=v.elements[5],b[y+7]=0,b[y+8]=v.elements[6],b[y+9]=v.elements[7],b[y+10]=v.elements[8],b[y+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-y),y):v.toArray(b,y)}function p(v,b,y,E){let T=v.value,_=b+"_"+y;if(Array.isArray(T)){E[_]===void 0&&(E[_]=[]);let w=E[_],D=!1;for(let C=0;C<T.length;C++)u(T[C],w,C)===!0&&(D=!0);return D}return u(T,E,_)}function u(v,b,y){if(b[y]===void 0)return typeof v=="number"||typeof v=="boolean"?b[y]=v:ArrayBuffer.isView(v)?b[y]=v.slice():b[y]=v.clone(),!0;{let E=b[y];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return b[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function g(v){let b=v.uniforms,y=0,E=16;for(let _=0,w=b.length;_<w;_++){let D=Array.isArray(b[_])?b[_]:[b[_]];for(let C=0,I=D.length;C<I;C++){let N=D[C],G=Array.isArray(N.value)?N.value:[N.value],R=Array.isArray(b[_])||Array.isArray(N.value),B=y;for(let O=0,Q=G.length;O<Q;O++){let W=G[O],$=x(W,R),tt=y%E,nt=tt%$.boundary,vt=tt+nt;y+=nt,vt!==0&&E-vt<$.storage&&(y+=E-vt),O===0&&(B=y),y+=$.storage}let k=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new k((y-B)/Float32Array.BYTES_PER_ELEMENT),N.__offset=B}}let T=y%E;return T>0&&(y+=E-T),v.__size=y,v.__cache={},this}function x(v,b){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Lt("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function f(v){let b=v.target;b.removeEventListener("dispose",f),s.deleteBuffer(n[b.id]),delete n[b.id],delete r[b.id]}function m(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:a,update:o,dispose:m}}var wx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function Tx(){return qi===null&&(qi=new Cn(wx,16,16,Nn,pi),qi.name="DFG_LUT",qi.minFilter=re,qi.magFilter=re,qi.wrapS=Si,qi.wrapT=Si,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var Wo=class{constructor(t={}){let{canvas:e=yu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:u=Ke}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let x=u,f=new Set([co,lo,oo]),m=new Set([Ke,Ui,Fs,Zn,ro,ao]),v=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},E=null,T=null,_=[],w=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,N=null,G=null,R=null,B=null;this._outputColorSpace=ui;let k=0,O=0,Q=null,W=-1,$=null,tt=new qt,nt=new qt,vt=null,X=new kt(0),ft=0,yt=e.width,Rt=e.height,pt=1,Nt=null,Kt=null,Tt=new qt(0,0,yt,Rt),Wt=new qt(0,0,yt,Rt),jt=!1,Mt=new qn,_e=new La,he=!1,Te=!1,fe=new Jt,oi=new U,Xt=new qt,li={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function vi(){return Q===null?pt:1}let F=i;function yi(S,L){return e.getContext(S,L)}let ge,xe,mt,Pe,It,Ft,A,M,H,et,j,at,ut,Z,J,lt,P,K,Y,ct,st,ot,At;try{let S={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),F===null){let L="webgl2";if(F=yi(L,S),F===null)throw yi(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}zt()}catch(S){throw e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Ut("WebGLRenderer: "+S.message),S}function zt(){ge=new F0(F),ge.init(),st=new _x(F,ge),xe=new T0(F,ge,t,st),mt=new gx(F,ge),xe.reversedDepthBuffer&&p&&mt.buffers.depth.setReversed(!0),G=F.createFramebuffer(),R=F.createFramebuffer(),B=F.createFramebuffer(),Pe=new z0(F),It=new ix,Ft=new xx(F,ge,mt,It,xe,st,Pe),A=new U0(C),M=new Hf(F),ot=new b0(F,M),H=new O0(F,M,Pe,ot),et=new H0(F,H,M,ot,Pe),K=new k0(F,xe,Ft),J=new E0(It),j=new ex(C,A,ge,xe,ot,J),at=new Sx(C,It),ut=new sx,Z=new hx(ge),P=new S0(C,A,mt,et,g,l),lt=new mx(C,et,xe),At=new bx(F,Pe,xe,mt),Y=new w0(F,ge,Pe),ct=new B0(F,ge,Pe),Pe.programs=j.programs,C.capabilities=xe,C.extensions=ge,C.properties=It,C.renderLists=ut,C.shadowMap=lt,C.state=mt,C.info=Pe}x!==Ke&&(D=new G0(x,e.width,e.height,o,n,r));let it=new Wc(C,F);this.xr=it,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=ge.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ge.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(S){S!==void 0&&(pt=S,this.setSize(yt,Rt,!1))},this.getSize=function(S){return S.set(yt,Rt)},this.setSize=function(S,L,q=!0){if(it.isPresenting){Lt("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=S,Rt=L,e.width=Math.floor(S*pt),e.height=Math.floor(L*pt),q===!0&&(e.style.width=S+"px",e.style.height=L+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,S,L)},this.getDrawingBufferSize=function(S){return S.set(yt*pt,Rt*pt).floor()},this.setDrawingBufferSize=function(S,L,q){yt=S,Rt=L,pt=q,e.width=Math.floor(S*q),e.height=Math.floor(L*q),this.setViewport(0,0,S,L)},this.setEffects=function(S){if(x===Ke){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let L=0;L<S.length;L++)if(S[L].isOutputPass===!0){Lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(tt)},this.getViewport=function(S){return S.copy(Tt)},this.setViewport=function(S,L,q,z){S.isVector4?Tt.set(S.x,S.y,S.z,S.w):Tt.set(S,L,q,z),mt.viewport(tt.copy(Tt).multiplyScalar(vi()).round())},this.getScissor=function(S){return S.copy(Wt)},this.setScissor=function(S,L,q,z){S.isVector4?Wt.set(S.x,S.y,S.z,S.w):Wt.set(S,L,q,z),mt.scissor(nt.copy(Wt).multiplyScalar(vi()).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(S){mt.setScissorTest(jt=S)},this.setOpaqueSort=function(S){Nt=S},this.setTransparentSort=function(S){Kt=S},this.getClearColor=function(S){return S.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(S=!0,L=!0,q=!0){let z=0;if(S){let V=!1;if(Q!==null){let dt=Q.texture.format;V=f.has(dt)}if(V){let dt=Q.texture.type,St=m.has(dt),ht=P.getClearColor(),_t=P.getClearAlpha(),Et=ht.r,Ot=ht.g,Yt=ht.b;St?(v[0]=Et,v[1]=Ot,v[2]=Yt,v[3]=_t,F.clearBufferuiv(F.COLOR,0,v)):(b[0]=Et,b[1]=Ot,b[2]=Yt,b[3]=_t,F.clearBufferiv(F.COLOR,0,b))}else z|=F.COLOR_BUFFER_BIT}L&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),N=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),P.dispose(),ut.dispose(),Z.dispose(),Ft.dispose(),It.dispose(),A.dispose(),et.dispose(),H.dispose(),ot.dispose(),At.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",lh),it.removeEventListener("sessionend",ch),Bn.stop()};function Ct(S){S.preventDefault(),wc("WebGLRenderer: Context Lost."),I=!0}function Bt(){wc("WebGLRenderer: Context Restored."),I=!1;let S=Pe.autoReset,L=lt.enabled,q=lt.autoUpdate,z=lt.needsUpdate,V=lt.type;zt(),Pe.autoReset=S,lt.enabled=L,lt.autoUpdate=q,lt.needsUpdate=z,lt.type=V}function gt(S){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function se(S){let L=S.target;L.removeEventListener("dispose",se),Ue(L)}function Ue(S){vn(S),It.remove(S)}function vn(S){let L=It.get(S).programs;L!==void 0&&(L.forEach(function(q){j.releaseProgram(q)}),S.isShaderMaterial&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,L,q,z,V,dt){L===null&&(L=li);let St=V.isMesh&&V.matrixWorld.determinantAffine()<0,ht=Qd(S,L,q,z,V);mt.setMaterial(z,St);let _t=q.index,Et=1;if(z.wireframe===!0){if(_t=H.getWireframeAttribute(q),_t===void 0)return;Et=2}let Ot=q.drawRange,Yt=q.attributes.position,bt=Ot.start*Et,$t=(Ot.start+Ot.count)*Et;dt!==null&&(bt=Math.max(bt,dt.start*Et),$t=Math.min($t,(dt.start+dt.count)*Et)),_t!==null?(bt=Math.max(bt,0),$t=Math.min($t,_t.count)):Yt!=null&&(bt=Math.max(bt,0),$t=Math.min($t,Yt.count));let Ee=$t-bt;if(Ee<0||Ee===1/0)return;ot.setup(V,z,ht,q,_t);let de,ue=Y;if(_t!==null&&(de=M.get(_t),ue=ct,ue.setIndex(de)),V.isMesh)z.wireframe===!0?(mt.setLineWidth(z.wireframeLinewidth*vi()),ue.setMode(F.LINES)):ue.setMode(F.TRIANGLES);else if(V.isLine){let We=z.linewidth;We===void 0&&(We=1),mt.setLineWidth(We*vi()),V.isLineSegments?ue.setMode(F.LINES):V.isLineLoop?ue.setMode(F.LINE_LOOP):ue.setMode(F.LINE_STRIP)}else V.isPoints?ue.setMode(F.POINTS):V.isSprite&&ue.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))ue.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let We=V._multiDrawStarts,wt=V._multiDrawCounts,Ze=V._multiDrawCount,ie=_t?M.get(_t).bytesPerElement:1,zn=It.get(z).currentProgram.getUniforms();for(let Xe=0;Xe<Ze;Xe++)zn.setValue(F,"_gl_DrawID",Xe),ue.render(We[Xe]/ie,wt[Xe])}else if(V.isInstancedMesh)ue.renderInstances(bt,Ee,V.count);else if(q.isInstancedBufferGeometry){let We=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,wt=Math.min(q.instanceCount,We);ue.renderInstances(bt,Ee,wt)}else ue.render(bt,Ee)};function oh(S,L,q,z){N!==null&&S.isNodeMaterial&&N.setObject(z,S),he===!0&&J.setState(S,q,!1),S.transparent===!0&&S.side===wi&&S.forceSinglePass===!1?(S.side=Je,S.needsUpdate=!0,$s(S,L,z),S.side=Dn,S.needsUpdate=!0,$s(S,L,z),S.side=wi):$s(S,L,z)}this.compile=function(S,L,q=null){q===null&&(q=S),N!==null&&N.renderStart(S,L,q),T=Z.get(q),T.init(L),w.push(T),q.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),S!==q&&S.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),Te=this.localClippingEnabled,he=J.init(this.clippingPlanes,Te),he===!0&&J.setGlobalState(this.clippingPlanes,L),N!==null&&lt.render(T.state.shadowsArray,q,L);let z=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let dt=V.material;if(dt)if(Array.isArray(dt))for(let St=0;St<dt.length;St++){let ht=dt[St];oh(ht,q,L,V),z.add(ht)}else oh(dt,q,L,V),z.add(dt)}),T=w.pop(),N!==null&&N.renderEnd(),z},this.compileAsync=function(S,L,q=null){let z=this.compile(S,L,q);return new Promise(V=>{function dt(){if(z.forEach(function(St){let _t=It.get(St).currentProgram;(_t===void 0||_t.isReady())&&z.delete(St)}),z.size===0){V(S);return}setTimeout(dt,10)}ge.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let bl=null;function Kd(S){bl&&bl(S)}function lh(){Bn.stop()}function ch(){Bn.start()}let Bn=new Ju;Bn.setAnimationLoop(Kd),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(S){bl=S,it.setAnimationLoop(S),S===null?Bn.stop():Bn.start()},it.addEventListener("sessionstart",lh),it.addEventListener("sessionend",ch),this.render=function(S,L){if(L!==void 0&&L.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(S,L);let q=it.enabled===!0&&it.isPresenting===!0,z=D!==null&&(Q===null||q)&&D.begin(C,Q);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(L),L=it.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,L,Q),T=Z.get(S,w.length),T.init(L),T.state.textureUnits=Ft.getTextureUnits(),w.push(T),fe.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?_e.setFromArrayCamera(L):Mt.setFromProjectionMatrix(fe,bi,L.reversedDepth),Te=this.localClippingEnabled,he=J.init(this.clippingPlanes,Te),E=ut.get(S,_.length),E.init(),_.push(E),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let St=C.xr.getDepthSensingMesh();St!==null&&wl(St,L,-1/0,C.sortObjects)}wl(S,L,0,C.sortObjects),E.finish(),N!==null&&N.updateLights(T.state.lightsArray),C.sortObjects===!0&&E.sort(Nt,Kt),Ce=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Ce&&P.addToRenderList(E,S),this.info.autoReset===!0&&this.info.reset(),he===!0&&J.beginShadows();let V=T.state.shadowsArray;if(lt.render(V,S,L),he===!0&&J.endShadows(),(z&&D.hasRenderPass())===!1){let St=E.opaque,ht=E.transmissive;if(T.setupLights(),L.isArrayCamera){let _t=L.cameras;if(ht.length>0)for(let Et=0,Ot=_t.length;Et<Ot;Et++){let Yt=_t[Et];uh(St,ht,S,Yt)}Ce&&P.render(S);for(let Et=0,Ot=_t.length;Et<Ot;Et++){let Yt=_t[Et];hh(E,S,Yt,Yt.viewport)}}else ht.length>0&&uh(St,ht,S,L),Ce&&P.render(S),hh(E,S,L)}Q!==null&&O===0&&(Ft.updateMultisampleRenderTarget(Q),Ft.updateRenderTargetMipmap(Q)),z&&D.end(C),S.isScene===!0&&S.onAfterRender(C,S,L),ot.resetDefaultState(),W=-1,$=null,w.pop(),w.length>0?(T=w[w.length-1],Ft.setTextureUnits(T.state.textureUnits),he===!0&&J.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,N!==null&&N.renderEnd()};function wl(S,L,q,z){if(S.visible===!1)return;if(S.layers.test(L.layers)){if(S.isGroup)q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(L);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let St=L.isArrayCamera?_e:Mt;if(!S.frustumCulled||S.intersectsFrustum(St)){z&&Xt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(fe);let ht=et.update(S),_t=S.material;_t.visible&&E.push(S,ht,_t,q,Xt.z,null,L)}}else if(S.isMesh||S.isLine||S.isPoints){let St=L.isArrayCamera?_e:Mt;if(!S.frustumCulled||S.intersectsFrustum(St)){let ht=et.update(S),_t=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Xt.copy(S.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Xt.copy(ht.boundingSphere.center)),Xt.applyMatrix4(S.matrixWorld).applyMatrix4(fe)),Array.isArray(_t)){let Et=ht.groups;for(let Ot=0,Yt=Et.length;Ot<Yt;Ot++){let bt=Et[Ot],$t=_t[bt.materialIndex];$t&&$t.visible&&E.push(S,ht,$t,q,Xt.z,bt,L)}}else _t.visible&&E.push(S,ht,_t,q,Xt.z,null,L)}}}let dt=S.children;for(let St=0,ht=dt.length;St<ht;St++)wl(dt[St],L,q,z)}function hh(S,L,q,z){let{opaque:V,transmissive:dt,transparent:St}=S;T.setupLightsView(q),he===!0&&J.setGlobalState(C.clippingPlanes,q),z&&mt.viewport(tt.copy(z)),V.length>0&&Wr(V,L,q),dt.length>0&&Wr(dt,L,q),St.length>0&&Wr(St,L,q),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function uh(S,L,q,z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let bt=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new Le(1,1,{generateMipmaps:!0,type:bt?pi:Ke,minFilter:Ni,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Zt.workingColorSpace})}let dt=T.state.transmissionRenderTarget[z.id],St=z.viewport||tt;dt.setSize(St.z*C.transmissionResolutionScale,St.w*C.transmissionResolutionScale);let ht=C.getRenderTarget(),_t=C.getActiveCubeFace(),Et=C.getActiveMipmapLevel();C.setRenderTarget(dt),C.getClearColor(X),ft=C.getClearAlpha(),ft<1&&C.setClearColor(16777215,.5),C.clear(),Ce&&P.render(q);let Ot=C.toneMapping;C.toneMapping=Xi;let Yt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),he===!0&&J.setGlobalState(C.clippingPlanes,z),Wr(S,q,z),Ft.updateMultisampleRenderTarget(dt),Ft.updateRenderTargetMipmap(dt),ge.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let $t=0,Ee=L.length;$t<Ee;$t++){let de=L[$t],{object:ue,geometry:We,material:wt,group:Ze}=de;if(wt.side===wi&&ue.layers.test(z.layers)){let ie=wt.side;wt.side=Je,wt.needsUpdate=!0,dh(ue,q,z,We,wt,Ze),wt.side=ie,wt.needsUpdate=!0,bt=!0}}bt===!0&&(Ft.updateMultisampleRenderTarget(dt),Ft.updateRenderTargetMipmap(dt))}C.setRenderTarget(ht,_t,Et),C.setClearColor(X,ft),Yt!==void 0&&(z.viewport=Yt),C.toneMapping=Ot}function Wr(S,L,q){let z=L.isScene===!0?L.overrideMaterial:null;for(let V=0,dt=S.length;V<dt;V++){let St=S[V],{object:ht,geometry:_t,group:Et}=St,Ot=St.material;Ot.allowOverride===!0&&z!==null&&(Ot=z),ht.layers.test(q.layers)&&dh(ht,L,q,_t,Ot,Et)}}function dh(S,L,q,z,V,dt){N!==null&&V.isNodeMaterial&&N.setObject(S,V),S.onBeforeRender(C,L,q,z,V,dt),S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(C,L,q,z,S,dt),V.transparent===!0&&V.side===wi&&V.forceSinglePass===!1?(V.side=Je,V.needsUpdate=!0,C.renderBufferDirect(q,L,z,V,S,dt),V.side=Dn,V.needsUpdate=!0,C.renderBufferDirect(q,L,z,V,S,dt),V.side=wi):C.renderBufferDirect(q,L,z,V,S,dt),S.onAfterRender(C,L,q,z,V,dt)}function fh(S){let L=0;for(let q of S)q.texture!==null&&L++;return L}function $s(S,L,q){L.isScene!==!0&&(L=li);let z=It.get(S),V=T.state.lights,dt=T.state.shadowsArray,St=V.state.version,ht=j.getParameters(S,V.state,dt,L,q,T.state.lightProbeGridArray),_t=j.getProgramCacheKey(ht),Et=z.programs;z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?L.environment:null,z.fog=L.fog;let Ot=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;z.envMap=A.get(S.envMap||z.environment,Ot),z.envMapRotation=z.environment!==null&&S.envMap===null?L.environmentRotation:S.envMapRotation,Et===void 0&&(S.addEventListener("dispose",se),Et=new Map,z.programs=Et,z.programVariants=new Map);let Yt=Et.get(_t);if(Yt!==void 0){if(z.currentProgram===Yt&&z.lightsStateVersion===St)return mh(S,ht),Yt}else ht.uniforms=j.getUniforms(S),N!==null&&S.isNodeMaterial&&N.build(S,q,ht),S.onBeforeCompile(ht,C),Yt=j.acquireProgram(ht,_t),Et.set(_t,Yt),z.uniforms=ht.uniforms;let bt=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(bt.clippingPlanes=J.uniform),mh(S,ht),z.needsLights=ef(S),z.lightsStateVersion=St,z.needsLights&&(bt.ambientLightColor.value=V.state.ambient,bt.lightProbe.value=V.state.probe,bt.sunLights.value=V.state.sun,bt.sunLightShadows.value=V.state.sunShadow,bt.directionalLights.value=V.state.directional,bt.directionalLightShadows.value=V.state.directionalShadow,bt.spotLights.value=V.state.spot,bt.spotLightShadows.value=V.state.spotShadow,bt.rectAreaLights.value=V.state.rectArea,bt.ltc_1.value=V.state.rectAreaLTC1,bt.ltc_2.value=V.state.rectAreaLTC2,bt.pointLights.value=V.state.point,bt.pointLightShadows.value=V.state.pointShadow,bt.hemisphereLights.value=V.state.hemi,bt.sunShadowMatrix.value=V.state.sunShadowMatrix,bt.sunShadowCascade.value=V.state.sunShadowCascade,bt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,bt.spotLightMatrix.value=V.state.spotLightMatrix,bt.spotLightMap.value=V.state.spotLightMap,bt.pointShadowMatrix.value=V.state.pointShadowMatrix),z.numLightProbeGrids=fh(T.state.lightProbeGridArray),z.currentProgram=Yt,z.uniformsList=null,Yt}function jd(S,L,q,z,V){let dt=It.get(S),St=dt.currentProgram.id+","+z+","+V,ht=dt.programVariants.get(St);return ht===void 0?(ht=$s(S,L,q),dt.programVariants.set(St,ht)):(dt.currentProgram=ht,dt.uniformsList=null,dt.outputColorSpace=z,dt.toneMapping=V),ht}function ph(S){if(S.uniformsList===null){let L=S.currentProgram.getUniforms();S.uniformsList=Os.seqWithValue(L.seq,S.uniforms)}return S.uniformsList}function mh(S,L){let q=It.get(S);q.outputColorSpace=L.outputColorSpace,q.batching=L.batching,q.batchingColor=L.batchingColor,q.instancing=L.instancing,q.instancingColor=L.instancingColor,q.instancingMorph=L.instancingMorph,q.skinning=L.skinning,q.morphTargets=L.morphTargets,q.morphNormals=L.morphNormals,q.morphColors=L.morphColors,q.morphTargetsCount=L.morphTargetsCount,q.numClippingPlanes=L.numClippingPlanes,q.numIntersection=L.numClipIntersection,q.vertexAlphas=L.vertexAlphas,q.vertexTangents=L.vertexTangents,q.toneMapping=L.toneMapping}function Qd(S,L,q,z,V){L.isScene!==!0&&(L=li),Ft.resetTextureUnits();let dt=L.fog,St=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?L.environment:null,ht=Q===null?C.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Zt.workingColorSpace,_t=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Et=A.get(z.envMap||St,_t),Ot=z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Yt=!!q.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),bt=!!q.morphAttributes.position,$t=!!q.morphAttributes.normal,Ee=!!q.morphAttributes.color,de=Xi;z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(de=C.toneMapping);let ue=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,We=ue!==void 0?ue.length:0,wt=It.get(z),Ze=T.state.lights;if(he===!0&&(Te===!0||S!==$)){let ve=S===$&&z.id===W;J.setState(z,S,ve)}let ie=!1,zn=!1;z.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==Ze.state.version||V.isBatchedMesh&&wt.batching===!1||!V.isBatchedMesh&&wt.batching===!0||V.isBatchedMesh&&wt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&wt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&wt.instancing===!1||!V.isInstancedMesh&&wt.instancing===!0||V.isSkinnedMesh&&wt.skinning===!1||!V.isSkinnedMesh&&wt.skinning===!0||V.isInstancedMesh&&wt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&wt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&wt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&wt.instancingMorph===!1&&V.morphTexture!==null||wt.envMap!==Et||z.fog===!0&&wt.fog!==dt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==J.numPlanes||wt.numIntersection!==J.numIntersection)||wt.vertexAlphas!==Ot||wt.vertexTangents!==Yt||wt.morphTargets!==bt||wt.morphNormals!==$t||wt.morphColors!==Ee||wt.morphTargetsCount!==We||wt.numLightProbeGrids!==fh(T.state.lightProbeGridArray)?ie=!0:(wt.outputColorSpace!==ht||wt.toneMapping!==de)&&(zn=!0):(ie=!0,wt.__version=z.version);let Xe=wt.currentProgram;(ie===!0||zn===!0)&&(Xe=zn===!0?jd(z,L,V,ht,de):$s(z,L,V),N&&z.isNodeMaterial&&N.onUpdateProgram(z,Xe,wt));let Xr=!1,yn=!1,kn=!1,ee=Xe.getUniforms(),He=wt.uniforms;if(mt.useProgram(Xe.program)&&(Xr=!0,yn=!0,kn=!0),z.id!==W&&(W=z.id,yn=!0),Xr||$!==S){mt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ee.setValue(F,"projectionMatrix",S.projectionMatrix),ee.setValue(F,"viewMatrix",S.matrixWorldInverse);let Fe=ee.map.cameraPosition;Fe!==void 0&&Fe.setValue(F,oi.setFromMatrixPosition(S.matrixWorld)),xe.logarithmicDepthBuffer&&ee.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ee.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),$!==S&&($=S,yn=!0,kn=!0)}if(wt.needsLights&&(Ze.state.sunShadowMap.length>0&&ee.setValue(F,"sunShadowMap",Ze.state.sunShadowMap,Ft),Ze.state.directionalShadowMap.length>0&&ee.setValue(F,"directionalShadowMap",Ze.state.directionalShadowMap,Ft),Ze.state.spotShadowMap.length>0&&ee.setValue(F,"spotShadowMap",Ze.state.spotShadowMap,Ft),Ze.state.pointShadowMap.length>0&&ee.setValue(F,"pointShadowMap",Ze.state.pointShadowMap,Ft)),V.isSkinnedMesh){ee.setOptional(F,V,"bindMatrix"),ee.setOptional(F,V,"bindMatrixInverse");let ve=V.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),ee.setValue(F,"boneTexture",ve.boneTexture,Ft))}V.isBatchedMesh&&(ee.setOptional(F,V,"batchingTexture"),ee.setValue(F,"batchingTexture",V._matricesTexture,Ft),ee.setOptional(F,V,"batchingIdTexture"),ee.setValue(F,"batchingIdTexture",V._indirectTexture,Ft),ee.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&ee.setValue(F,"batchingColorTexture",V._colorsTexture,Ft));let Ri=q.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&K.update(V,q,Xe),(yn||wt.receiveShadow!==V.receiveShadow)&&(wt.receiveShadow=V.receiveShadow,ee.setValue(F,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&L.environment!==null&&(He.envMapIntensity.value=L.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=Tx()),yn){if(ee.setValue(F,"toneMappingExposure",C.toneMappingExposure),wt.needsLights&&tf(He,kn),dt&&z.fog===!0&&at.refreshFogUniforms(He,dt),at.refreshMaterialUniforms(He,z,pt,Rt,T.state.transmissionRenderTarget[S.id]),wt.needsLights&&wt.numLightProbeGrids>0){let ve=y,Fe=0;for(let tn of T.state.lightProbeGridArray)tn.texture!==null&&(ve.textures[Fe]=tn.texture,ve.min[Fe]=tn.boundingBox.min,ve.max[Fe]=tn.boundingBox.max,ve.resolution[Fe]=tn.resolution,Fe++);for(let tn in ve)ve[tn].length=Fe;He.probesSH.value=ve.textures,He.probesMin.value=ve.min,He.probesMax.value=ve.max,He.probesResolution.value=ve.resolution}Os.upload(F,ph(wt),He,Ft)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Os.upload(F,ph(wt),He,Ft),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ee.setValue(F,"center",V.center),ee.setValue(F,"modelViewMatrix",V.modelViewMatrix),ee.setValue(F,"normalMatrix",V.normalMatrix),ee.setValue(F,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){let ve=z.uniformsGroups;for(let Fe=0,tn=ve.length;Fe<tn;Fe++){let xh=ve[Fe];At.update(xh,Xe),At.bind(xh,Xe)}}return Xe}function tf(S,L){S.ambientLightColor.needsUpdate=L,S.lightProbe.needsUpdate=L,S.sunLights.needsUpdate=L,S.sunLightShadows.needsUpdate=L,S.directionalLights.needsUpdate=L,S.directionalLightShadows.needsUpdate=L,S.pointLights.needsUpdate=L,S.pointLightShadows.needsUpdate=L,S.spotLights.needsUpdate=L,S.spotLightShadows.needsUpdate=L,S.rectAreaLights.needsUpdate=L,S.hemisphereLights.needsUpdate=L}function ef(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(S,L,q){let z=It.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),It.get(S.texture).__webglTexture=L,It.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:q,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,L){let q=It.get(S);q.__webglFramebuffer=L,q.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(S,L=0,q=0){Q=S,k=L,O=q;let z=null,V=!1,dt=!1;if(S){let ht=It.get(S);if(ht.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(F.FRAMEBUFFER,ht.__webglFramebuffer),tt.copy(S.viewport),nt.copy(S.scissor),vt=S.scissorTest,mt.viewport(tt),mt.scissor(nt),mt.setScissorTest(vt),W=-1;return}else if(ht.__webglFramebuffer===void 0)Ft.setupRenderTarget(S);else if(ht.__hasExternalTextures)Ft.rebindTextures(S,It.get(S.texture).__webglTexture,It.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ot=S.depthTexture;if(ht.__boundDepthTexture!==Ot){if(Ot!==null&&It.has(Ot)&&(S.width!==Ot.image.width||S.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(S)}}let _t=S.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(dt=!0);let Et=It.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Et[L])?z=Et[L][q]:z=Et[L],V=!0):S.samples>0&&Ft.useMultisampledRTT(S)===!1?z=It.get(S).__webglMultisampledFramebuffer:Array.isArray(Et)?z=Et[q]:z=Et,tt.copy(S.viewport),nt.copy(S.scissor),vt=S.scissorTest}else tt.copy(Tt).multiplyScalar(pt).floor(),nt.copy(Wt).multiplyScalar(pt).floor(),vt=jt;if(q!==0&&(z=G),mt.bindFramebuffer(F.FRAMEBUFFER,z)&&mt.drawBuffers(S,z),mt.viewport(tt),mt.scissor(nt),mt.setScissorTest(vt),V){let ht=It.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+L,ht.__webglTexture,q)}else if(dt){let ht=L;for(let _t=0;_t<S.textures.length;_t++){let Et=It.get(S.textures[_t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+_t,Et.__webglTexture,q,ht)}}else if(S!==null&&q!==0){let ht=It.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ht.__webglTexture,q)}W=-1};function gh(S){let L=It.get(S);return(L.__readFormat!==S.format||L.__readType!==S.type)&&(L.__readFormat=S.format,L.__readType=S.type,L.__formatReadable=xe.textureFormatReadable(S.format),L.__typeReadable=xe.textureTypeReadable(S.type)),L}this.readRenderTargetPixels=function(S,L,q,z,V,dt,St,ht=0){if(!(S&&S.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=It.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St],Array.isArray(_t)&&(_t=_t[0])),_t){mt.bindFramebuffer(F.FRAMEBUFFER,_t);try{let Et=S.textures[ht],Ot=Et.format,Yt=Et.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ht);let bt=gh(Et);if(bt.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=S.width-z&&q>=0&&q<=S.height-V&&F.readPixels(L,q,z,V,st.convert(Ot),st.convert(Yt),dt)}finally{let Et=Q!==null?It.get(Q).__webglFramebuffer:null;mt.bindFramebuffer(F.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(S,L,q,z,V,dt,St,ht=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=It.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St],Array.isArray(_t)&&(_t=_t[0])),_t)if(L>=0&&L<=S.width-z&&q>=0&&q<=S.height-V){mt.bindFramebuffer(F.FRAMEBUFFER,_t);let Et=S.textures[ht],Ot=Et.format,Yt=Et.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ht);let bt=gh(Et);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,$t),F.bufferData(F.PIXEL_PACK_BUFFER,dt.byteLength,F.STREAM_READ),F.readPixels(L,q,z,V,st.convert(Ot),st.convert(Yt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Ee=Q!==null?It.get(Q).__webglFramebuffer:null;mt.bindFramebuffer(F.FRAMEBUFFER,Ee);let de=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Su(F,de,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,$t),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,dt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer($t),F.deleteSync(de),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,L=null,q=0){let z=Math.pow(2,-q),V=Math.floor(S.image.width*z),dt=Math.floor(S.image.height*z),St=L!==null?L.x:0,ht=L!==null?L.y:0;Ft.setTexture2D(S,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,St,ht,V,dt),mt.unbindTexture()},this.copyTextureToTexture=function(S,L,q=null,z=null,V=0,dt=0){let St,ht,_t,Et,Ot,Yt,bt,$t,Ee,de=S.isCompressedTexture?S.mipmaps[dt]:S.image;if(q!==null)St=q.max.x-q.min.x,ht=q.max.y-q.min.y,_t=q.isBox3?q.max.z-q.min.z:1,Et=q.min.x,Ot=q.min.y,Yt=q.isBox3?q.min.z:0;else{let ee=Math.pow(2,-V);St=Math.floor(de.width*ee),ht=Math.floor(de.height*ee),S.isDataArrayTexture?_t=de.depth:S.isData3DTexture?_t=Math.floor(de.depth*ee):_t=1,Et=0,Ot=0,Yt=0}z!==null?(bt=z.x,$t=z.y,Ee=z.z):(bt=0,$t=0,Ee=0);let ue=st.convert(L.format),We=st.convert(L.type),wt;L.isData3DTexture?(Ft.setTexture3D(L,0),wt=F.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ft.setTexture2DArray(L,0),wt=F.TEXTURE_2D_ARRAY):(Ft.setTexture2D(L,0),wt=F.TEXTURE_2D),mt.activeTexture(F.TEXTURE0),mt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,L.flipY),mt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),mt.pixelStorei(F.UNPACK_ALIGNMENT,L.unpackAlignment);let Ze=mt.getParameter(F.UNPACK_ROW_LENGTH),ie=mt.getParameter(F.UNPACK_IMAGE_HEIGHT),zn=mt.getParameter(F.UNPACK_SKIP_PIXELS),Xe=mt.getParameter(F.UNPACK_SKIP_ROWS),Xr=mt.getParameter(F.UNPACK_SKIP_IMAGES);mt.pixelStorei(F.UNPACK_ROW_LENGTH,de.width),mt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,de.height),mt.pixelStorei(F.UNPACK_SKIP_PIXELS,Et),mt.pixelStorei(F.UNPACK_SKIP_ROWS,Ot),mt.pixelStorei(F.UNPACK_SKIP_IMAGES,Yt);let yn=S.isDataArrayTexture||S.isData3DTexture,kn=L.isDataArrayTexture||L.isData3DTexture;if(S.isDepthTexture){let ee=It.get(S),He=It.get(L),Ri=It.get(ee.__renderTarget),ve=It.get(He.__renderTarget);mt.bindFramebuffer(F.READ_FRAMEBUFFER,Ri.__webglFramebuffer),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Fe=0;Fe<_t;Fe++)yn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,It.get(S).__webglTexture,V,Yt+Fe),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,It.get(L).__webglTexture,dt,Ee+Fe)),F.blitFramebuffer(Et,Ot,Et+St,Ot+ht,bt,$t,bt+St,$t+ht,F.DEPTH_BUFFER_BIT,F.NEAREST);mt.bindFramebuffer(F.READ_FRAMEBUFFER,null),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||It.has(S)){let ee=It.get(S),He=It.get(L);mt.bindFramebuffer(F.READ_FRAMEBUFFER,R),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let Ri=0;Ri<_t;Ri++)yn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ee.__webglTexture,V,Yt+Ri):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ee.__webglTexture,V),kn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,He.__webglTexture,dt,Ee+Ri):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,He.__webglTexture,dt),V!==0?F.blitFramebuffer(Et,Ot,Et+St,Ot+ht,bt,$t,bt+St,$t+ht,F.COLOR_BUFFER_BIT,F.NEAREST):kn?F.copyTexSubImage3D(wt,dt,bt,$t,Ee+Ri,Et,Ot,St,ht):F.copyTexSubImage2D(wt,dt,bt,$t,Et,Ot,St,ht);mt.bindFramebuffer(F.READ_FRAMEBUFFER,null),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else kn?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(wt,dt,bt,$t,Ee,St,ht,_t,ue,We,de.data):L.isCompressedArrayTexture?F.compressedTexSubImage3D(wt,dt,bt,$t,Ee,St,ht,_t,ue,de.data):F.texSubImage3D(wt,dt,bt,$t,Ee,St,ht,_t,ue,We,de):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,dt,bt,$t,St,ht,ue,We,de.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,dt,bt,$t,de.width,de.height,ue,de.data):F.texSubImage2D(F.TEXTURE_2D,dt,bt,$t,St,ht,ue,We,de);mt.pixelStorei(F.UNPACK_ROW_LENGTH,Ze),mt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ie),mt.pixelStorei(F.UNPACK_SKIP_PIXELS,zn),mt.pixelStorei(F.UNPACK_SKIP_ROWS,Xe),mt.pixelStorei(F.UNPACK_SKIP_IMAGES,Xr),dt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&F.generateMipmap(wt),mt.unbindTexture()},this.initRenderTarget=function(S){It.get(S).__webglFramebuffer===void 0&&Ft.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ft.setTextureCube(S,0):S.isData3DTexture?Ft.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ft.setTexture2DArray(S,0):Ft.setTexture2D(S,0),mt.unbindTexture()},this.resetState=function(){k=0,O=0,Q=null,mt.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var Xc=new me;Xc.setAttribute("position",new te(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));Xc.setAttribute("uv",new te(new Float32Array([0,0,2,0,0,2]),2));var Ex=new Is(-1,1,1,-1,0,1),Ax=`
out vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,Kn=class{constructor(t,e={},i={}){this.material=new ce({vertexShader:Ax,fragmentShader:t,uniforms:e,depthTest:!1,depthWrite:!1,glslVersion:we,blending:i.blending??un,transparent:!!i.transparent,...i.extra||{}}),this.mesh=new Me(Xc,this.material),this.mesh.frustumCulled=!1,this.scene=new Gi,this.scene.add(this.mesh)}get uniforms(){return this.material.uniforms}render(t,e){t.setRenderTarget(e),t.render(this.scene,Ex)}},Rx=`
precision highp float;
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uThreshold; uniform int uPrefilter;
in vec2 vUv; out vec4 fragColor;
vec3 s(vec2 o) { vec3 c = texture(tSrc, vUv + o * uTexel).rgb; return uPrefilter == 1 ? clamp(c, vec3(0.0), vec3(6e4)) : c; }
void main() {
  vec3 a = s(vec2(-2, 2)), b = s(vec2(0, 2)), c = s(vec2(2, 2));
  vec3 d = s(vec2(-2, 0)), e = s(vec2(0, 0)), f = s(vec2(2, 0));
  vec3 g = s(vec2(-2, -2)), h = s(vec2(0, -2)), i = s(vec2(2, -2));
  vec3 j = s(vec2(-1, 1)), k = s(vec2(1, 1)), l = s(vec2(-1, -1)), m = s(vec2(1, -1));
  vec3 col = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  if (uPrefilter == 1) {
    float br = max(col.r, max(col.g, col.b));
    float knee = uThreshold * 0.5;
    float soft = clamp(br - uThreshold + knee, 0.0, 2.0 * knee);
    soft = soft * soft / (4.0 * knee + 1e-6);
    float w = max(soft, br - uThreshold) / max(br, 1e-6);
    col *= w;
    col = min(col, vec3(uThreshold * 300.0));
  }
  fragColor = vec4(col, 1.0);
}`,Cx=`
precision highp float;
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uRadius;
in vec2 vUv; out vec4 fragColor;
void main() {
  vec2 o = uTexel * uRadius;
  vec3 c = texture(tSrc, vUv).rgb * 4.0;
  c += (texture(tSrc, vUv + vec2(-o.x, 0)).rgb + texture(tSrc, vUv + vec2(o.x, 0)).rgb + texture(tSrc, vUv + vec2(0, -o.y)).rgb + texture(tSrc, vUv + vec2(0, o.y)).rgb) * 2.0;
  c += texture(tSrc, vUv + vec2(-o.x, -o.y)).rgb + texture(tSrc, vUv + vec2(o.x, -o.y)).rgb + texture(tSrc, vUv + vec2(-o.x, o.y)).rgb + texture(tSrc, vUv + vec2(o.x, o.y)).rgb;
  fragColor = vec4(c / 16.0, 1.0);
}`,Px=`
precision highp float;
uniform sampler2D tScene; uniform sampler2D tBloom; uniform float uExposure; uniform float uBloom; uniform int uUseBloom; uniform float uTime;
in vec2 vUv; out vec4 fragColor;
vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
vec3 srgb(vec3 c) { return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
void main() {
  vec3 c = clamp(texture(tScene, vUv).rgb, vec3(0.0), vec3(6e4));
  if (uUseBloom == 1) c += texture(tBloom, vUv).rgb * uBloom;
  c *= uExposure;
  c = aces(c);
  vec2 q = vUv - 0.5;
  c *= 1.0 - dot(q, q) * 0.35;
  c = srgb(c);
  // \u0434\u0438\u0437\u0435\u0440\u0438\u043D\u0433 \u043F\u0440\u043E\u0442\u0438\u0432 \u043F\u043E\u043B\u043E\u0441
  float n = fract(sin(dot(gl_FragCoord.xy + uTime, vec2(12.9898, 78.233))) * 43758.5453);
  c += (n - 0.5) / 255.0;
  fragColor = vec4(c, 1.0);
}`,Yo=class{constructor(t){this.type=t,this.levels=[],this.down=new Kn(Rx,{tSrc:{value:null},uTexel:{value:new Vt},uThreshold:{value:1},uPrefilter:{value:0}}),this.up=new Kn(Cx,{tSrc:{value:null},uTexel:{value:new Vt},uRadius:{value:1}},{blending:si,transparent:!0}),this.nLevels=5}setSize(t,e){for(let r of this.levels)r.dispose();this.levels=[];let i=Math.max(1,t>>1),n=Math.max(1,e>>1);for(let r=0;r<this.nLevels;r++)this.levels.push(new Le(i,n,{type:this.type,depthBuffer:!1,minFilter:re,magFilter:re,generateMipmaps:!1})),i=Math.max(1,i>>1),n=Math.max(1,n>>1)}render(t,e,i){let n=e;for(let r=0;r<this.levels.length;r++){let a=this.down.uniforms;a.tSrc.value=n.texture,a.uTexel.value.set(1/n.width,1/n.height),a.uPrefilter.value=r===0?1:0,a.uThreshold.value=i,this.down.render(t,this.levels[r]),n=this.levels[r]}for(let r=this.levels.length-1;r>0;r--){let a=this.up.uniforms;a.tSrc.value=this.levels[r].texture,a.uTexel.value.set(1/this.levels[r].width,1/this.levels[r].height),t.autoClear=!1,this.up.render(t,this.levels[r-1])}return this.levels[0]}},$o=class extends Kn{constructor(){super(Px,{tScene:{value:null},tBloom:{value:null},uExposure:{value:1},uBloom:{value:.22},uUseBloom:{value:1},uTime:{value:0}})}};var zs=`
uint _hash3(uvec3 p) {
  p = p * uvec3(1597334673u, 3812015801u, 2798796415u);
  uint n = (p.x ^ p.y ^ p.z) * 1597334673u;
  n ^= n >> 16u; n *= 2246822519u; n ^= n >> 13u; n *= 3266489917u; n ^= n >> 16u;
  return n;
}
vec3 _grad(ivec3 c) {
  uint h = _hash3(uvec3(c + ivec3(4096)));
  return vec3(float(h & 1023u), float((h >> 10u) & 1023u), float((h >> 20u) & 1023u)) * (2.0 / 1023.0) - 1.0;
}
float gnoise(vec3 p) {
  vec3 fi = floor(p);
  ivec3 i = ivec3(fi);
  vec3 f = p - fi;
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(_grad(i), f);
  float b = dot(_grad(i + ivec3(1, 0, 0)), f - vec3(1, 0, 0));
  float c = dot(_grad(i + ivec3(0, 1, 0)), f - vec3(0, 1, 0));
  float d = dot(_grad(i + ivec3(1, 1, 0)), f - vec3(1, 1, 0));
  float e = dot(_grad(i + ivec3(0, 0, 1)), f - vec3(0, 0, 1));
  float g = dot(_grad(i + ivec3(1, 0, 1)), f - vec3(1, 0, 1));
  float h = dot(_grad(i + ivec3(0, 1, 1)), f - vec3(0, 1, 1));
  float k = dot(_grad(i + ivec3(1, 1, 1)), f - vec3(1, 1, 1));
  return mix(mix(mix(a, b, u.x), mix(c, d, u.x), u.y), mix(mix(e, g, u.x), mix(h, k, u.x), u.y), u.z) * 1.6;
}
float fbm3(vec3 p, int oct) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 8; i++) { if (i >= oct) break; s += a * gnoise(p); p = p * 2.03 + vec3(1.7, -3.1, 2.3); a *= 0.5; }
  return s;
}
float hash12(vec2 p) { return float(_hash3(uvec3(ivec2(p), 17))) / 4294967295.0; }
`;var $i=`
#include <common>
#include <logdepthbuf_pars_vertex>
`;var Zi=`
#include <logdepthbuf_pars_fragment>
`,Ji=`
#include <logdepthbuf_fragment>
`,Ki=`
  float _trueW = -mv.z;
  float _L = length(mv.xyz);
  vec3 _ms = _L > 3e7 ? mv.xyz * (3e7 / _L) : mv.xyz;
  gl_Position = projectionMatrix * vec4(_ms, 1.0);
#include <logdepthbuf_vertex>
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
  vFragDepth = 1.0 + max(_trueW, 0.0);
#endif
  if (gl_Position.w > 0.0) gl_Position.z = 0.0;
`;var Ix=`
precision highp float;
${zs}
uniform sampler2D tScene; uniform sampler2D tDepth;
uniform mat4 uInvProj; uniform mat3 uViewToPlanet; uniform float uLogFar;
uniform vec3 uCamP; uniform float uCg; uniform float uCa; uniform float uCc;
uniform float uR; uniform float uRa; uniform float uRc; uniform float uFlat;
uniform vec3 uSunP; uniform vec3 uSunI;
uniform vec3 uBR; uniform vec3 uBM; uniform vec3 uBA; uniform float uHR; uniform float uHM; uniform float uG; uniform vec3 uMsF;
uniform int uSteps; uniform float uInside;
uniform float uCloudOn; uniform float uCov; uniform vec3 uCCol; uniform float uCOp; uniform float uCScale; uniform float uCRot; uniform float uCBands; uniform float uCSeed;
in vec2 vUv; out vec4 fragColor;

vec3 toOb(vec3 v) { return vec3(v.x, v.y / (1.0 - uFlat), v.z); }
// \u043F\u0435\u0440\u0435\u0441\u0435\u0447\u0435\u043D\u0438\u0435 \u043B\u0443\u0447\u0430 \u0441 (\u0441\u043F\u043B\u044E\u0441\u043D\u0443\u0442\u043E\u0439) \u0441\u0444\u0435\u0440\u043E\u0439 \u0440\u0430\u0434\u0438\u0443\u0441\u0430 r; c \u2014 \u0437\u0430\u0440\u0430\u043D\u0435\u0435 \u0432\u044B\u0447\u0438\u0441\u043B\u0435\u043D\u043D\u044B\u0439 |p|\xB2-r\xB2 \u0432 \u043C\u0430\u0441\u0448\u0442\u0430\u0431\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u043E\u043C \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0435
vec2 isect(vec3 o, vec3 d, float r, float c) {
  vec3 o2 = toOb(o), d2 = toOb(d);
  float a = dot(d2, d2), b = dot(o2, d2);
  float disc = b * b - a * c;
  if (disc < 0.0) return vec2(1e30, -1e30);
  float s = sqrt(disc);
  return vec2((-b - s) / a, (-b + s) / a);
}
float chap(float x, float mu) {
  float c = sqrt(1.5707963 * x);
  if (mu >= 0.0) return c / ((c - 1.0) * mu + 1.0);
  float s = sqrt(max(1.0 - mu * mu, 0.0));
  float x0 = x * s;
  float c0 = sqrt(1.5707963 * x0);
  return 2.0 * c0 * exp(min(x - x0, 60.0)) - c / ((c - 1.0) * (-mu) + 1.0);
}
float cloudDen(vec3 p, int oct) {
  vec3 dir = normalize(p);
  float ca = cos(uCRot), sa = sin(uCRot);
  vec3 q = vec3(ca * dir.x - sa * dir.z, dir.y, sa * dir.x + ca * dir.z);
  float lat = dir.y;
  vec3 w = q * uCScale + vec3(uCSeed);
  float warp = gnoise(w * 0.7) * 0.6;
  float n = fbm3(w + vec3(warp, 0.0, -warp), min(oct, 6)) * 0.9 + 0.5;
  // \u043C\u0435\u043B\u043A\u0438\u0435 \u0434\u0435\u0442\u0430\u043B\u0438 \u0432\u0431\u043B\u0438\u0437\u0438 (\u043E\u0442 ~14 \u043A\u043C \u0434\u043E ~2 \u043A\u043C)
  if (oct > 6) n += fbm3(w * 90.0 + vec3(3.1, warp, 1.7), oct - 6) * 0.24;
  n += uCBands * 0.25 * sin(lat * 30.0 + warp * 4.0);
  float cov = uCov + (uCov < 0.99 ? 0.12 * cos(lat * 9.0) - 0.05 : 0.0);
  return smoothstep(1.0 - cov - 0.05, 1.0 - cov + 0.22, n) * uCOp;
}
void main() {
  vec3 scene = texture(tScene, vUv).rgb;
  float dep = texture(tDepth, vUv).r;
  vec4 vp = uInvProj * vec4(vUv * 2.0 - 1.0, -1.0, 1.0);
  vec3 dv = normalize(vp.xyz / vp.w);
  float tS = 1e30;
  if (dep < 0.9999999) tS = (exp2(dep * uLogFar) - 1.0) / max(-dv.z, 1e-6) * 0.001;
  vec3 d = normalize(uViewToPlanet * dv);
  vec3 o = uCamP;
  vec2 ta = isect(o, d, uRa, uCa);
  if (ta.y <= 0.0 || ta.x > ta.y) { fragColor = vec4(scene, 1.0); return; }
  float t0 = max(ta.x, 0.0);
  float t1 = min(ta.y, tS);
  vec2 tg = isect(o, d, uR, uCg);
  bool hitG = tg.x > 0.0 && tg.x < tg.y;
  if (hitG) t1 = min(t1, tg.x);
  if (t1 <= t0) { fragColor = vec4(scene, 1.0); return; }
  float mu = dot(d, uSunP);
  float phR = 0.0596831 * (1.0 + mu * mu);
  float g = uG, g2 = g * g;
  float phM = 0.1193662 * (1.0 - g2) * (1.0 + mu * mu) / ((2.0 + g2) * pow(max(1.0 + g2 - 2.0 * g * mu, 1e-4), 1.5));
  // \u043E\u0431\u043B\u0430\u043A\u0430: \u043F\u0435\u0440\u0435\u0441\u0435\u0447\u0435\u043D\u0438\u044F \u0441\u043E \u0441\u0444\u0435\u0440\u043E\u0439 \u043E\u0431\u043B\u0430\u043A\u043E\u0432
  float tc1 = -1.0, tc2 = -1.0;
  if (uCloudOn > 0.5) {
    vec2 tc = isect(o, d, uRc, uCc);
    if (tc.x < tc.y) {
      if (tc.x > t0 && tc.x < t1) tc1 = tc.x;
      if (tc.y > t0 && tc.y < t1) { if (tc1 < 0.0) tc1 = tc.y; else tc2 = tc.y; }
    }
  }
  vec3 T = vec3(1.0), S = vec3(0.0);
  int N = uSteps;
  float L = t1 - t0;
  float kpow = uInside > 0.5 ? 2.0 : 1.0;
  float prevT = t0;
  for (int i = 0; i < 24; i++) {
    if (i >= N) break;
    float f1 = pow(float(i + 1) / float(N), kpow);
    float tb = t0 + L * f1;
    float dt = tb - prevT;
    float t = prevT + dt * 0.5;
    // \u043E\u0431\u043B\u0430\u043A\u043E \u0432\u043D\u0443\u0442\u0440\u0438 \u0448\u0430\u0433\u0430
    for (int k = 0; k < 2; k++) {
      float tc = k == 0 ? tc1 : tc2;
      if (tc > prevT && tc <= tb) {
        vec3 pc = o + d * tc;
        int oct = tc < 60.0 ? 10 : (tc < 250.0 ? 8 : (tc < 3000.0 ? 6 : 5));
        float a = cloudDen(pc, oct);
        if (a > 0.003) {
          vec3 n = normalize(toOb(pc));
          float rc = length(toOb(pc));
          float hc = rc - uR;
          float mus = dot(n, uSunP);
          vec3 tauc = (uBR + uBA) * uHR * exp(-hc / uHR) * chap(rc / uHR, mus) + uBM * 1.1 * uHM * exp(-hc / uHM) * chap(rc / uHM, mus);
          vec3 Tsc = exp(-tauc);
          float below = length(toOb(o)) < rc ? 1.0 : 0.0;
          float lit = below > 0.5 ? (0.25 + 0.75 * (1.0 - a)) * smoothstep(-0.15, 0.3, mus) : (0.15 + 0.85 * max(mus + 0.1, 0.0));
          vec3 cr = uCCol * Tsc * lit * 0.15 + uCCol * (0.004 + uMsF * 0.035) * smoothstep(-0.25, 0.15, mus);
          S += T * cr * a;
          T *= 1.0 - a;
        }
      }
    }
    vec3 p = o + d * t;
    vec3 pb = toOb(p);
    float r = length(pb);
    float h = max(r - uR, 0.0);
    float rhoR = exp(-h / uHR), rhoM = exp(-h / uHM);
    float mus = dot(pb / r, uSunP);
    vec3 tauS = (uBR + uBA) * uHR * rhoR * chap(r / uHR, mus) + uBM * 1.1 * uHM * rhoM * chap(r / uHM, mus);
    vec3 Ts = exp(-tauS);
    vec3 ext = (uBR + uBA) * rhoR + uBM * 1.1 * rhoM;
    vec3 Tstep = exp(-ext * dt);
    vec3 sc = (uBR * rhoR * phR + uBM * rhoM * phM) * Ts;
    // \u0433\u0440\u0443\u0431\u0430\u044F \u043E\u0446\u0435\u043D\u043A\u0430 \u043C\u043D\u043E\u0433\u043E\u043A\u0440\u0430\u0442\u043D\u043E\u0433\u043E \u0440\u0430\u0441\u0441\u0435\u044F\u043D\u0438\u044F: \u0438\u0437\u043E\u0442\u0440\u043E\u043F\u043D\u0430\u044F \u0434\u043E\u0431\u0430\u0432\u043A\u0430 \u0446\u0432\u0435\u0442\u0430 \u043D\u0435\u0431\u0430
    float muM = max(mus, 0.3);
    vec3 Tms = exp(-((uBR + uBA) * uHR * rhoR * chap(r / uHR, muM) + uBM * 1.1 * uHM * rhoM * chap(r / uHM, muM)));
    sc += (uBR * rhoR + uBM * rhoM) * Tms * uMsF * (0.16 * smoothstep(-0.25, 0.15, mus));
    S += T * sc * (1.0 - Tstep) / max(ext, vec3(1e-9));
    T *= Tstep;
    prevT = tb;
  }
  // \u0442\u0435\u043D\u0438 \u043E\u0431\u043B\u0430\u043A\u043E\u0432 \u043D\u0430 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438
  if (uCloudOn > 0.5 && tS < 1e29 && tS <= t1 + 1.0) {
    vec3 pg = o + d * tS;
    vec2 tcs = isect(pg, uSunP, uRc, dot(toOb(pg), toOb(pg)) - uRc * uRc);
    if (tcs.y > 0.0) {
      float a = cloudDen(pg + uSunP * tcs.y, 4);
      scene *= 1.0 - a * 0.75;
    }
  }
  vec3 col = scene * T + S * uSunI;
  fragColor = vec4(col, 1.0);
}`,Zo=class extends Kn{constructor(){super(Ix,{tScene:{value:null},tDepth:{value:null},uInvProj:{value:new Jt},uViewToPlanet:{value:new Pt},uLogFar:{value:1},uCamP:{value:new U},uCg:{value:0},uCa:{value:0},uCc:{value:0},uR:{value:1},uRa:{value:1},uRc:{value:1},uFlat:{value:0},uSunP:{value:new U(1,0,0)},uSunI:{value:new U(1,1,1)},uBR:{value:new U},uBM:{value:new U},uBA:{value:new U},uHR:{value:8},uHM:{value:1.2},uG:{value:.76},uMsF:{value:new U},uSteps:{value:12},uInside:{value:0},uCloudOn:{value:0},uCov:{value:.5},uCCol:{value:new U(1,1,1)},uCOp:{value:1},uCScale:{value:5},uCRot:{value:0},uCBands:{value:0},uCSeed:{value:0}})}setup(t){let e=this.uniforms,i=.001,n=t.R*i,r=(t.R+t.atmo.top)*i,a=t.flat||0,o=t.camP.x*i,l=t.camP.y*i,c=t.camP.z*i;e.uCamP.value.set(o,l,c);let h=l/(1-a),d=o*o+h*h+c*c,p=Math.sqrt(d);e.uCg.value=(p-n)*(p+n),e.uCa.value=(p-r)*(p+r),e.uR.value=n,e.uRa.value=r,e.uFlat.value=a,e.uViewToPlanet.value.copy(t.viewToPlanet),e.uSunP.value.copy(t.sunP),e.uSunI.value.copy(t.sunI);let u=t.atmo;e.uBR.value.set(u.rayleigh[0]/i,u.rayleigh[1]/i,u.rayleigh[2]/i),e.uBM.value.set(u.mie[0]/i,u.mie[1]/i,u.mie[2]/i);let g=u.absorb||[0,0,0];e.uBA.value.set(g[0]/i,g[1]/i,g[2]/i);let x=u.mieH||1200;e.uMsF.value.set(1-Math.exp(-(u.rayleigh[0]*u.H+u.mie[0]*x)),1-Math.exp(-(u.rayleigh[1]*u.H+u.mie[1]*x)),1-Math.exp(-(u.rayleigh[2]*u.H+u.mie[2]*x))),e.uHR.value=u.H*i,e.uHM.value=(u.mieH||1200)*i,e.uG.value=u.g??.76,e.uSteps.value=t.steps,e.uInside.value=p<r?1:0;let f=t.clouds;if(f&&t.cloudsEnabled){let m=(t.R+f.alt)*i;e.uCloudOn.value=1,e.uRc.value=m,e.uCc.value=(p-m)*(p+m),e.uCov.value=f.coverage,e.uCCol.value.set(f.color[0],f.color[1],f.color[2]),e.uCOp.value=f.opacity??1,e.uCScale.value=f.scale||5,e.uCRot.value=t.time*(f.speed||1e-5)%(Math.PI*2),e.uCBands.value=f.bands||0,e.uCSeed.value=(f.seed||0)%100}else e.uCloudOn.value=0}};var Lx=`
in vec4 pc; // r g b lum
in float psize;
uniform vec3 uCam;      // \u043A\u0430\u043C\u0435\u0440\u0430 \u0432 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0445 \u0441\u0432. \u0433\u043E\u0434\u0430\u0445 \u0433\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0438
uniform float uPx;      // \u043F\u0438\u043A\u0441\u0435\u043B\u0435\u0439 \u043D\u0430 \u0440\u0430\u0434\u0438\u0430\u043D
uniform float uK;       // \u044F\u0440\u043A\u043E\u0441\u0442\u044C
uniform float uFade;    // \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u0437\u0430\u0442\u0443\u0445\u0430\u043D\u0438\u044F \u0431\u043B\u0438\u0437\u043A\u0438\u0445 \u0447\u0430\u0441\u0442\u0438\u0446
uniform float uMode;    // 0 \u0442\u043E\u0447\u043A\u0438, 1 \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u0435, 2 \u043F\u044B\u043B\u044C
uniform float uScale;   // \u043C\u0430\u0441\u0448\u0442\u0430\u0431 (\u0434\u043B\u044F \u043F\u0440\u044F\u043C\u043E\u0433\u043E \u0440\u0435\u0436\u0438\u043C\u0430)
out vec3 vCol; out float vA;
void main() {
  vec3 rel = position - uCam;
  float d = max(length(rel), 1e-3);
  float sizePx = psize / d * uPx;
  float sp = max(sizePx, 1.5);
  float I = pc.a * uK * uPx * uPx / (d * d * sp * sp);
  float fade = uMode < 0.5 ? smoothstep(uFade * 0.4, uFade, d) : smoothstep(psize * 0.6, psize * 2.0, d);
  I *= fade;
  vCol = pc.rgb;
  vA = uMode > 1.5 ? clamp(pc.a * 0.55 * fade * min(1.0, sizePx / 4.0), 0.0, 0.85) : I;
  vec4 mv = modelViewMatrix * vec4(rel * uScale, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = (uMode < 1.5 && I < 0.0005) ? 0.0 : min(sp, 512.0);
}`,Dx=`
precision highp float;
uniform float uMode;
in vec3 vCol; in float vA; out vec4 fragColor;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;
  if (uMode < 0.5) {
    float f = exp(-r2 * 4.0);
    fragColor = vec4(vCol * vA * f * 2.2, 1.0);
  } else if (uMode < 1.5) {
    float f = exp(-r2 * 3.0) * (1.0 - r2);
    fragColor = vec4(vCol * vA * f * 2.0, 1.0);
  } else {
    float f = (1.0 - r2) * (1.0 - r2);
    fragColor = vec4(0.0, 0.0, 0.0, vA * f);
  }
}`;function Nx(s){let t=s===2?Qa:si,e=new ce({vertexShader:Lx,fragmentShader:Dx,glslVersion:we,uniforms:{uCam:{value:new U},uPx:{value:300},uK:{value:1},uFade:{value:800},uMode:{value:s},uScale:{value:1}},blending:t,depthTest:!1,depthWrite:!1,transparent:!0});return s===2&&(e.blendSrc=to,e.blendDst=xr,e.blendEquation=dn),e}var Jo=class{constructor(t,e){this.gal=t,this.group=new ei,this.mats=[];let i=(a,o,l)=>{if(!a||a.length===0)return;let c=a.length/8,h=new Float32Array(c*3),d=new Float32Array(c*4),p=new Float32Array(c);for(let f=0;f<c;f++)h[f*3]=a[f*8],h[f*3+1]=a[f*8+1],h[f*3+2]=a[f*8+2],p[f]=a[f*8+3],d[f*4]=a[f*8+4],d[f*4+1]=a[f*8+5],d[f*4+2]=a[f*8+6],d[f*4+3]=a[f*8+7];let u=new me;u.setAttribute("position",new te(h,3)),u.setAttribute("pc",new te(d,4)),u.setAttribute("psize",new te(p,1));let g=Nx(o),x=new hn(u,g);x.frustumCulled=!1,x.renderOrder=l,this.group.add(x),this.mats.push(g)};i(e.glow,1,-90),i(e.dust,2,-89),i(e.stars,0,-88);let n=t.rot,r=new Jt().set(n[0],n[1],n[2],0,n[3],n[4],n[5],0,n[6],n[7],n[8],0,0,0,0,1);this.group.quaternion.setFromRotationMatrix(r),this.group.matrixAutoUpdate=!0}setUniforms(t,e,i,n,r=1){for(let a of this.mats){let o=a.uniforms;o.uCam.value.set(t.x,t.y,t.z),o.uPx.value=e,o.uK.value=i*(o.uMode.value===1?.5:1),o.uFade.value=n,o.uScale.value=r}}dispose(){this.group.traverse(t=>{t.geometry&&t.geometry.dispose()});for(let t of this.mats)t.dispose()}},Cr=class{constructor(t,e){this.size=t;let i={type:e,generateMipmaps:!1,minFilter:re,magFilter:re,depthBuffer:!1};this.rts=[new Un(t,i),new Un(t,i)],this.front=0,this.scene=new Gi,this.cams=[];let n=[[1,0,0,0,1,0],[-1,0,0,0,1,0],[0,1,0,0,0,-1],[0,-1,0,0,0,1],[0,0,1,0,1,0],[0,0,-1,0,1,0]];for(let r of n){let a=new Ve(-90,1,.1,1e12);a.up.set(r[3],r[4],r[5]),a.lookAt(r[0],r[1],r[2]),a.updateMatrixWorld(!0),this.cams.push(a)}this.face=6,this.pending=!1,this.content=null,this.ready=!1}get texture(){return this.rts[this.front].texture}setContent(t){this.content&&this.scene.remove(this.content.group),this.content=t,t&&this.scene.add(t.group)}request(){this.pending=!0}step(t,e,i){if(this.face>=6){if(!this.pending)return!1;this.pending=!1,this.face=0}let n=this.rts[1-this.front],r=t.autoClear;t.autoClear=!0;for(let a=0;a<e&&this.face<6;a++,this.face++)i&&i(this.face),t.setRenderTarget(n,this.face),t.setClearColor(0,1),t.clear(!0,!1,!1),this.content&&t.render(this.scene,this.cams[this.face]);return t.autoClear=r,this.face>=6?(this.front=1-this.front,this.ready=!0,!0):!1}};var Ux=`
in float lum; in vec3 scol;
uniform vec3 uCam; uniform float uGain; uniform float uPx; uniform float uNear; uniform float uMaxSize; uniform float uMinI;
out vec3 vCol; out float vI; out float vSize;
void main() {
  vec3 rel = position - uCam;
  float d2 = max(dot(rel, rel), 1e-14);
  float d = sqrt(d2);
  float I = lum / d2 * uGain;
  I *= smoothstep(uNear, uNear * 4.0, d);
  vCol = scol;
  float s = 2.2;
  if (I > 1.0) s *= 1.0 + log2(I) * 0.55;
  s = min(s, uMaxSize);
  vSize = s;
  vI = I;
  vec4 mv = modelViewMatrix * vec4(rel / d * 1000.0, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = I < uMinI ? 0.0 : s * uPx;
}`,Fx=`
precision highp float;
in vec3 vCol; in float vI; in float vSize; out vec4 fragColor;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;
  float core = exp(-r2 * vSize * vSize * 0.9);
  float halo = exp(-r2 * 5.0) * 0.12;
  float I = min(vI, 1.0) * core * 1.3 + max(vI - 1.0, 0.0) * (core * 0.8 + halo) ;
  fragColor = vec4(vCol * I, 1.0);
}`,Ko=class{constructor(){this.geo=new me,this.material=new ce({vertexShader:Ux,fragmentShader:Fx,glslVersion:we,uniforms:{uCam:{value:new U},uGain:{value:1},uPx:{value:1},uNear:{value:.003},uMaxSize:{value:28},uMinI:{value:.004}},blending:si,depthTest:!1,depthWrite:!1,transparent:!0}),this.points=new hn(this.geo,this.material),this.points.frustumCulled=!1,this.points.renderOrder=-50,this.origin=null,this.version=-1,this.list=[]}rebuild(t,e){this.list=t;let i=t.length,n=new Float32Array(i*3),r=new Float32Array(i),a=new Float32Array(i*3);for(let o=0;o<i;o++){let l=t[o];n[o*3]=l.wx-e.x,n[o*3+1]=l.wy-e.y,n[o*3+2]=l.wz-e.z,r[o]=l.vis,a[o*3]=l.col[0],a[o*3+1]=l.col[1],a[o*3+2]=l.col[2]}this.geo.setAttribute("position",new te(n,3)),this.geo.setAttribute("lum",new te(r,1)),this.geo.setAttribute("scol",new te(a,3)),this.geo.setDrawRange(0,i),this.originLY={...e}}};var Ox=`
uniform mat4 uInvProj; uniform mat3 uCamRot;
out vec3 vDir;
void main() {
  vec4 vp = uInvProj * vec4(position.xy, -1.0, 1.0);
  vDir = uCamRot * (vp.xyz / vp.w);
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,Bx=`
precision highp float;
uniform samplerCube tSky; uniform float uI; uniform float uOn;
in vec3 vDir; out vec4 fragColor;
void main() {
  vec3 c = uOn > 0.5 ? texture(tSky, normalize(vDir)).rgb * uI : vec3(0.0);
  fragColor = vec4(c, 1.0);
}`,jo={low:{name:"\u041D\u0438\u0437\u043A\u043E\u0435",dprCap:1,scale:.8,terrainN:16,lodFactor:.7,maxChunks:300,atmoSteps:8,bloom:!0,bloomLevels:4,cube:256,stars:.55,galStars:14e3,galGlow:1500,galDust:1500,detail:.6,rays:0,bhSteps:60,clouds:!0},medium:{name:"\u0421\u0440\u0435\u0434\u043D\u0435\u0435",dprCap:1.5,scale:1,terrainN:24,lodFactor:.9,maxChunks:450,atmoSteps:12,bloom:!0,bloomLevels:5,cube:512,stars:.8,galStars:26e3,galGlow:2500,galDust:2500,detail:1,rays:.6,bhSteps:90,clouds:!0},high:{name:"\u0412\u044B\u0441\u043E\u043A\u043E\u0435",dprCap:2,scale:1,terrainN:32,lodFactor:1.1,maxChunks:700,atmoSteps:16,bloom:!0,bloomLevels:6,cube:768,stars:1,galStars:45e3,galGlow:4e3,galDust:4e3,detail:1,rays:1,bhSteps:140,clouds:!0}},Qo=class{constructor(t,e){this.canvas=t;let i=new Wo({canvas:t,antialias:!1,logarithmicDepthBuffer:!0,powerPreference:"high-performance",stencil:!1,alpha:!1,depth:!0,preserveDrawingBuffer:!1});i.autoClear=!1,i.outputColorSpace=Xn,i.setPixelRatio(1),this.renderer=i;let n=i.getContext();this.isWebGL2=i.capabilities.isWebGL2!==!1;let r=i.extensions;this.hdrType=r.has("EXT_color_buffer_half_float")||r.has("EXT_color_buffer_float")?pi:Ke,this.camera=new Ve(60,1,.5,1e27),this.camera.position.set(0,0,0),this.bgScene=new Gi,this.scene=new Gi,this.quality={...jo[e]||jo.medium},this.presetName=e,this.renderScale=this.quality.scale;let a=new me;a.setAttribute("position",new te(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.skyMat=new ce({vertexShader:Ox,fragmentShader:Bx,glslVersion:we,depthTest:!1,depthWrite:!1,uniforms:{tSky:{value:null},uI:{value:1},uOn:{value:0},uInvProj:{value:new Jt},uCamRot:{value:new Pt}}}),this.skyMesh=new Me(a,this.skyMat),this.skyMesh.frustumCulled=!1,this.skyMesh.renderOrder=-100,this.bgScene.add(this.skyMesh),this.sky=new Cr(this.quality.cube,this.hdrType),this.starfield=new Ko,this.bgScene.add(this.starfield.points),this.atmo=new Zo,this.bloom=new Yo(this.hdrType),this.bloom.nLevels=this.quality.bloomLevels,this.composite=new $o,this.extraPasses=[],this.w=0,this.h=0,this.exposure=1,this.time=0,this.resize()}setPreset(t){let e=jo[t];if(!e)return;let i=e.cube!==this.quality.cube;if(Object.assign(this.quality,e),this.presetName=t,this.renderScale=e.scale,this.bloom.nLevels=e.bloomLevels,i){let n=this.sky.content;this.sky=new Cr(e.cube,this.hdrType),this.sky.setContent(n),this.sky.request()}this.resize(!0)}resize(t){let e=this.canvas.clientWidth||window.innerWidth,i=this.canvas.clientHeight||window.innerHeight,n=Math.min(window.devicePixelRatio||1,this.quality.dprCap),r=Math.max(64,Math.round(e*n*this.renderScale)),a=Math.max(64,Math.round(i*n*this.renderScale));if(!t&&r===this.w&&a===this.h)return;this.w=r,this.h=a,this.renderer.setSize(r,a,!1),this.camera.aspect=r/a,this.camera.updateProjectionMatrix(),this.rtScene&&(this.rtScene.dispose(),this.rtA.dispose(),this.rtB.dispose());let o={type:this.hdrType,minFilter:re,magFilter:re,generateMipmaps:!1};this.rtScene=new Le(r,a,{...o,depthBuffer:!0,depthTexture:new Di(r,a,fi)}),this.rtA=new Le(r,a,{...o,depthBuffer:!1}),this.rtB=new Le(r,a,{...o,depthBuffer:!1}),this.bloom.setSize(r,a)}get pxPerRad(){return this.h/(2*Math.tan(this.camera.fov*Math.PI/360))}setRenderScale(t){t=Math.max(.45,Math.min(1,t)),!(Math.abs(t-this.renderScale)<.02)&&(this.renderScale=t,this.resize(!0))}render(t){let e=this.renderer,i=this.camera;i.updateMatrixWorld(!0),this.skyMat.uniforms.uInvProj.value.copy(i.projectionMatrixInverse),this.skyMat.uniforms.uCamRot.value.setFromMatrix4(i.matrixWorld),this.skyMat.uniforms.tSky.value=this.sky.texture,this.skyMat.uniforms.uOn.value=this.sky.ready?1:0,e.setRenderTarget(this.rtScene),e.setClearColor(0,1),e.clear(!0,!0,!1),e.render(this.bgScene,i),e.clearDepth(),e.render(this.scene,i);let n=this.rtScene;if(t.atmo){let o=this.atmo;o.uniforms.tScene.value=n.texture,o.uniforms.tDepth.value=this.rtScene.depthTexture,o.uniforms.uInvProj.value.copy(i.projectionMatrixInverse),o.uniforms.uLogFar.value=Math.log2(i.far+1),o.render(e,this.rtA),n=this.rtA}for(let o of this.extraPasses){if(!o.active)continue;let l=n===this.rtA?this.rtB:this.rtA;o.render(e,n,l,this.rtScene.depthTexture,i),n=l}let r=null;this.quality.bloom&&(r=this.bloom.render(e,n,1.2/Math.max(this.exposure,1e-6)).texture);let a=this.composite.uniforms;a.tScene.value=n.texture,a.tBloom.value=r,a.uUseBloom.value=r?1:0,a.uExposure.value=this.exposure,a.uTime.value=this.time*60%1e3,this.composite.render(e,null)}};var tl=class{constructor(t,e){this.workers=[],this.queue=[],this.callbacks=new Map,this.nextId=1,this.busy=[];for(let i=0;i<e;i++){let n=new Worker(t);n.onmessage=r=>this._done(i,r.data),n.onerror=r=>{console.error("worker error",r.message),this.busy[i]=Math.max(0,this.busy[i]-1)},this.workers.push(n),this.busy.push(0)}this.maxPerWorker=2}submit(t,e,i,n){let r=this.nextId++;return t.id=r,this.queue.push({id:r,msg:t,priority:e,cb:i,valid:n}),this._pump(),r}cancelWhere(t){this.queue=this.queue.filter(e=>!t(e))}_pump(){if(!this.queue.length)return;let t=!1;for(let e=0;e<this.workers.length;e++)for(;this.busy[e]<this.maxPerWorker&&this.queue.length;){t||(this.queue.sort((n,r)=>n.priority-r.priority),t=!0);let i=this.queue.shift();i.valid&&!i.valid()||(this.callbacks.set(i.id,i.cb),this.busy[e]++,this.workers[e].postMessage(i.msg))}}reprioritize(){this._pump()}_done(t,e){this.busy[t]=Math.max(0,this.busy[t]-1);let i=this.callbacks.get(e.id);this.callbacks.delete(e.id),i&&i(e),this._pump()}get pending(){return this.queue.length+this.busy.reduce((t,e)=>t+e,0)}};var el=class{constructor(){this.t=Date.now()/1e3-946728e3,this.scale=1,this.paused=!1}step(t){this.paused||(this.t+=t*this.scale);let e=8e15;this.t>e?this.t=e:this.t<-e&&(this.t=-e)}setNow(){this.t=Date.now()/1e3-946728e3}date(){return new Date((this.t+946728e3)*1e3)}format(){let t=this.date();if(isNaN(t.getTime()))return"\u2014";let e=t.getUTCFullYear(),i=r=>String(r).padStart(2,"0"),n=e<0?`${-e} \u0434\u043E \u043D.\u044D.`:String(e);return`${i(t.getUTCDate())}.${i(t.getUTCMonth()+1)}.${n} ${i(t.getUTCHours())}:${i(t.getUTCMinutes())}:${i(t.getUTCSeconds())} UTC`}};var ae=class s{constructor(t=0,e=0,i=0,n=0,r=0,a=0){this.sx=t,this.sy=e,this.sz=i,this.x=n,this.y=r,this.z=a}set(t,e,i,n,r,a){return this.sx=t,this.sy=e,this.sz=i,this.x=n,this.y=r,this.z=a,this.norm()}copy(t){return this.sx=t.sx,this.sy=t.sy,this.sz=t.sz,this.x=t.x,this.y=t.y,this.z=t.z,this}clone(){return new s(this.sx,this.sy,this.sz,this.x,this.y,this.z)}norm(){if(this.x>=1e12||this.x<0){let t=Math.floor(this.x/1e12);this.sx+=t,this.x-=t*1e12}if(this.y>=1e12||this.y<0){let t=Math.floor(this.y/1e12);this.sy+=t,this.y-=t*1e12}if(this.z>=1e12||this.z<0){let t=Math.floor(this.z/1e12);this.sz+=t,this.z-=t*1e12}return this}add(t,e,i){return this.x+=t,this.y+=e,this.z+=i,this.norm()}addV(t){return this.add(t.x,t.y,t.z)}addBig(t,e,i){let n=Math.floor(t/1e12),r=Math.floor(e/1e12),a=Math.floor(i/1e12);return this.sx+=n,this.sy+=r,this.sz+=a,this.x+=t-n*1e12,this.y+=e-r*1e12,this.z+=i-a*1e12,this.norm()}sub(t,e){return e.x=(this.sx-t.sx)*1e12+(this.x-t.x),e.y=(this.sy-t.sy)*1e12+(this.y-t.y),e.z=(this.sz-t.sz)*1e12+(this.z-t.z),e}distTo(t){let e=(this.sx-t.sx)*1e12+(this.x-t.x),i=(this.sy-t.sy)*1e12+(this.y-t.y),n=(this.sz-t.sz)*1e12+(this.z-t.z);return Math.sqrt(e*e+i*i+n*n)}toLY(t){return t.x=(this.sx*1e12+this.x)/9460730472580800,t.y=(this.sy*1e12+this.y)/9460730472580800,t.z=(this.sz*1e12+this.z)/9460730472580800,t}static fromLY(t,e,i){return new s().addBig(t*9460730472580800,e*9460730472580800,i*9460730472580800)}key(){return`${this.sx},${this.sy},${this.sz},${this.x.toFixed(3)},${this.y.toFixed(3)},${this.z.toFixed(3)}`}toJSON(){return[this.sx,this.sy,this.sz,this.x,this.y,this.z]}static fromJSON(t){return new s(t[0],t[1],t[2],t[3],t[4],t[5])}};var Ei=6674e-14,jn=299792458,Gt=9460730472580800,Ge=149597870700;var mi=198847e25,ri=6957e5,Fi=3828e23,ks=5772,Qn=59722e20,Fn=6371e3,ts=189813e22,od=69911e3;var Pr=1380649e-29,Ir=16735575e-34,ze=86400,Hs=365.25*ze,Se=Math.PI/180;var il=23.4392911*Se;function nl(s,t,e,i={}){let n=s,r=Math.cos(il)*t+Math.sin(il)*e,a=-Math.sin(il)*t+Math.cos(il)*e;return i.x=n,i.y=a,i.z=-r,i}function sl(s,t,e={}){let i=s*Se,n=t*Se;return nl(Math.cos(n)*Math.cos(i),Math.cos(n)*Math.sin(i),Math.sin(n),e)}function ld(){let s=[[-.0548755604,-.8734370902,-.4838350155],[.4941094279,-.44482963,.7469822445],[-.867666149,-.1980763734,.4559837762]],t=nl(s[0][0],s[0][1],s[0][2]),e=nl(s[1][0],s[1][1],s[1][2]),i=nl(s[2][0],s[2][1],s[2][2]);return[t.x,i.x,-e.x,t.y,i.y,-e.y,t.z,i.z,-e.z]}function mn(s,t,e,i,n={}){return n.x=s[0]*t+s[1]*e+s[2]*i,n.y=s[3]*t+s[4]*e+s[5]*i,n.z=s[6]*t+s[7]*e+s[8]*i,n}function Oi(s,t,e,i,n={}){return n.x=s[0]*t+s[3]*e+s[6]*i,n.y=s[1]*t+s[4]*e+s[7]*i,n.z=s[2]*t+s[5]*e+s[8]*i,n}function es(s,t,e){let i=e,n=0,r=-s,a=Math.hypot(i,n,r);a<1e-9&&(i=1,n=0,r=0,a=1),i/=a,n/=a,r/=a;let o=n*e-r*t,l=r*s-i*e,c=i*t-n*s;return[i,s,o,n,t,l,r,e,c]}function is(s){return s=s^61^s>>>16,s=Math.imul(s,9),s=s^s>>>4,s=Math.imul(s,668265261),s=s^s>>>15,s>>>0}function cd(...s){let t=2166136261;for(let e of s){if(typeof e=="string")for(let i=0;i<e.length;i++)t^=e.charCodeAt(i),t=Math.imul(t,16777619)>>>0;else{let i=Math.floor(e),n=i|0,r=Math.floor(i/4294967296)|0;t^=n,t=Math.imul(t,16777619)>>>0,t=is(t),t^=r,t=Math.imul(t,16777619)>>>0;let a=Math.floor((e-i)*1e6)|0;a&&(t^=a,t=Math.imul(t,16777619)>>>0)}t=is(t^2654435769)}return t>>>0}var Re=class{constructor(t){this.a=2654435769^t,this.b=608135816^is(t+1),this.c=3084996962^is(t+2),this.d=t^1779033703;for(let e=0;e<12;e++)this.u32()}u32(){let t=this.a>>>0,e=this.b>>>0,i=this.c>>>0,n=this.d>>>0,r=(t+e>>>0)+n>>>0;return n=n+1>>>0,t=e^e>>>9,e=i+(i<<3)>>>0,i=(i<<21|i>>>11)>>>0,i=i+r>>>0,this.a=t,this.b=e,this.c=i,this.d=n,r}next(){return this.u32()/4294967296}range(t,e){return t+(e-t)*this.next()}int(t,e){return t+Math.floor((e-t+1)*this.next())}chance(t){return this.next()<t}pick(t){return t[Math.floor(this.next()*t.length)]}normal(){let t=0;for(;t===0;)t=this.next();let e=this.next();return Math.sqrt(-2*Math.log(t))*Math.cos(2*Math.PI*e)}logUniform(t,e){return Math.exp(this.range(Math.log(t),Math.log(e)))}poisson(t){if(t<=0)return 0;if(t>40)return Math.max(0,Math.round(t+Math.sqrt(t)*this.normal()));let e=Math.exp(-t),i=0,n=1;do i++,n*=this.next();while(n>e);return i-1}sphere(t){let e=this.range(-1,1),i=this.range(0,Math.PI*2),n=Math.sqrt(1-e*e);return t.x=n*Math.cos(i),t.y=n*Math.sin(i),t.z=e,t}};var zx=1/3,ji=1/6,Ai=new Float64Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]),Lr=class{constructor(t){let e=new Re(t>>>0),i=new Uint8Array(256);for(let n=0;n<256;n++)i[n]=n;for(let n=255;n>0;n--){let r=Math.floor(e.next()*(n+1)),a=i[n];i[n]=i[r],i[r]=a}this.perm=new Uint8Array(512),this.permMod12=new Uint8Array(512);for(let n=0;n<512;n++)this.perm[n]=i[n&255],this.permMod12[n]=this.perm[n]%12}get(t,e,i){let n=this.perm,r=this.permMod12,a,o,l,c,h=(t+e+i)*zx,d=Math.floor(t+h),p=Math.floor(e+h),u=Math.floor(i+h),g=(d+p+u)*ji,x=t-(d-g),f=e-(p-g),m=i-(u-g),v,b,y,E,T,_;x>=f?f>=m?(v=1,b=0,y=0,E=1,T=1,_=0):x>=m?(v=1,b=0,y=0,E=1,T=0,_=1):(v=0,b=0,y=1,E=1,T=0,_=1):f<m?(v=0,b=0,y=1,E=0,T=1,_=1):x<m?(v=0,b=1,y=0,E=0,T=1,_=1):(v=0,b=1,y=0,E=1,T=1,_=0);let w=x-v+ji,D=f-b+ji,C=m-y+ji,I=x-E+2*ji,N=f-T+2*ji,G=m-_+2*ji,R=x-1+3*ji,B=f-1+3*ji,k=m-1+3*ji,O=d&255,Q=p&255,W=u&255,$=.6-x*x-f*f-m*m;if($<0)a=0;else{let X=r[O+n[Q+n[W]]]*3;$*=$,a=$*$*(Ai[X]*x+Ai[X+1]*f+Ai[X+2]*m)}let tt=.6-w*w-D*D-C*C;if(tt<0)o=0;else{let X=r[O+v+n[Q+b+n[W+y]]]*3;tt*=tt,o=tt*tt*(Ai[X]*w+Ai[X+1]*D+Ai[X+2]*C)}let nt=.6-I*I-N*N-G*G;if(nt<0)l=0;else{let X=r[O+E+n[Q+T+n[W+_]]]*3;nt*=nt,l=nt*nt*(Ai[X]*I+Ai[X+1]*N+Ai[X+2]*G)}let vt=.6-R*R-B*B-k*k;if(vt<0)c=0;else{let X=r[O+1+n[Q+1+n[W+1]]]*3;vt*=vt,c=vt*vt*(Ai[X]*R+Ai[X+1]*B+Ai[X+2]*k)}return 32*(a+o+l+c)}fbm(t,e,i,n,r=2,a=.5){let o=1,l=1,c=0,h=0;for(let d=0;d<n;d++)c+=o*this.get(t*l+d*17.13,e*l-d*9.71,i*l+d*3.31),h+=o,o*=a,l*=r;return c/h}ridged(t,e,i,n,r=2,a=.5){let o=1,l=1,c=0,h=0,d=1;for(let p=0;p<n;p++){let u=1-Math.abs(this.get(t*l+p*5.7,e*l+p*11.3,i*l-p*7.1));u*=u,u*=d,d=Math.min(1,Math.max(0,u*2)),c+=o*u,h+=o,o*=a,l*=r}return c/h}};var hd=Math.PI*2,rl=class{constructor(t){if(Object.assign(this,{type:"spiral",radius:5e4,Rd:9800,zd:1e3,arms:4,pitch:12*Math.PI/180,armSharp:5,armStrength:2.2,armPhase:0,bulgeR:2500,bulge:120,barLen:0,barAngle:0,axes:[1,1,1],blobs:null,n0:.004,sbh:41e5,youngBias:1,oldBias:1,dust:1},t),this.noise=new Lr(this.seed^30583),this.center=this.center||new ae,this.rot=this.rot||[1,0,0,0,1,0,0,0,1],this.pop={y:0,d:0,o:0},this.tanP=Math.tan(this.pitch),this.type==="irregular"&&!this.blobs){let e=new Re(this.seed^45323);this.blobs=[];let i=e.int(4,9);for(let n=0;n<i;n++){let r=this.radius*Math.sqrt(e.next())*.6,a=e.range(0,hd);this.blobs.push({x:r*Math.cos(a),y:e.normal()*this.radius*.08,z:r*Math.sin(a),s:this.radius*e.range(.12,.35),w:e.range(.4,1.2)})}}if(this._norm=1,this.normAt){let e=this.densityRaw(this.normAt.x,this.normAt.y,this.normAt.z,!0);this._norm=this.n0/Math.max(1e-12,e)}else this._norm=this.n0}armFactor(t,e,i){if(this.arms<=0||i<1)return 0;let n=.5+.5*Math.cos(this._armPh(t,e,i));return Math.pow(n,this.armSharp)*this._armStart(i)}_armStart(t){return this.barLen>0?ns(this.barLen*.45,this.barLen*.95,t):ns(this.bulgeR*.6,this.bulgeR*1.8,t)}_armPh(t,e,i){let n=Math.atan2(e,t),r=this.noise.get(t/this.radius*3,.5,e/this.radius*3)*.6;return this.arms*(n-Math.log(i/1e3)/this.tanP-this.armPhase)+r*2}faceOnAt(t,e,i){i[0]=0,i[1]=0,i[2]=0;let n=Math.sqrt(t*t+e*e);if(this.type==="elliptical"){let v=0;for(let b=0;b<6;b++){let y=ud[b]*this.bulgeR;v+=this.densityRaw(t,y,e)*dd[b]*this.bulgeR}return i[0]=v,i[1]=v*.82,i[2]=v*.62,i}if(this.type==="irregular"){let v=0;for(let E of this.blobs){let T=((t-E.x)**2+(e-E.z)**2)/(E.s*E.s);T<9&&(v+=E.w*Math.exp(-T)*E.s)}let b=.55+.45*this.noise.get(t/this.radius*4,.3,e/this.radius*4),y=Math.max(0,this.noise.get(t/this.radius*18,2.1,e/this.radius*18)-.25);return v*=b,i[0]=v*(.75+y*3),i[1]=v*(.82+y*1.2),i[2]=v*(1+y*1.8),i}let r=ns(this.radius*1.15,this.radius*.75,n),a=Math.exp(-n/this.Rd)*r,o=0,l=0;if(this.arms>0&&n>1){let v=this._armPh(t,e,n),b=this._armStart(n);o=Math.pow(.5+.5*Math.cos(v),this.armSharp)*b,l=Math.pow(.5+.5*Math.cos(v+.55),this.armSharp*1.4)*b}let c=1-Math.exp(-n/(this.bulgeR*1.5)),h=a*(.55+.27*this.armStrength*o)*2*this.zd+a*.24*this.zd,d=a*(.01+.08*this.armStrength*o)*this.youngBias*.6*this.zd*c*22,p=this.noise.get(t/420,7.7,e/420),u=d*Math.pow(Math.max(0,p-.3),2)*9*o,g=0;if(n<this.bulgeR*10)for(let v=0;v<6;v++){let b=ud[v]*this.bulgeR,E=Math.sqrt(n*n+b*b*2.2)/this.bulgeR+.05;g+=this.bulge*.06/(E*Math.pow(1+E,3))*this.oldBias*dd[v]*this.bulgeR}if(this.barLen>0){let v=Math.cos(this.barAngle),b=Math.sin(this.barAngle),y=t*v+e*b,E=-t*b+e*v,T=(y/this.barLen)**2+(E/(this.barLen*.3))**2;g+=this.bulge*.02*Math.exp(-T*2)*this.zd*1.5}let x=this.dust*a/Math.exp(-8e3/this.Rd)*(.25+2.2*l)*c*.9,f=Math.exp(-x),m=Math.exp(-x*.35);return i[0]=(h*1+d*.55+u*1)*f+g*1*m,i[1]=(h*.9+d*.7+u*.42)*f+g*.8*m,i[2]=(h*.74+d*1+u*.6)*f+g*.55*m,i}faceOnImage(t,e){let i=new Float32Array(t*t*3),n=2*e/t,r=[0,0,0];for(let a=0;a<t;a++){let o=-e+(a+.5)*n;for(let l=0;l<t;l++){this.faceOnAt(-e+(l+.5)*n,o,r);let c=(a*t+l)*3;i[c]=r[0],i[c+1]=r[1],i[c+2]=r[2]}}return i}densityRaw(t,e,i,n=!1){let r=this.pop,a=0,o=0,l=0;if(this.type==="elliptical"){let[h,d,p]=this.axes,u=Math.sqrt((t/h)**2+(e/d)**2+(i/p)**2)/this.bulgeR+.02;l=1/(u*Math.pow(1+u,3)),l*=ns(this.radius*1.2,this.radius*.7,u*this.bulgeR)}else if(this.type==="irregular"){for(let d of this.blobs){let p=((t-d.x)**2+(e-d.y)**2*4+(i-d.z)**2)/(d.s*d.s);p<9&&(o+=d.w*Math.exp(-p))}let h=.6+.4*this.noise.get(t/this.radius*4,e/this.radius*4,i/this.radius*4);o*=h,a=o*.6,o*=.4}else{let h=Math.sqrt(t*t+i*i),d=Math.exp(-h/this.Rd)*fd(e/this.zd)*ns(this.radius*1.15,this.radius*.75,h),p=n?Math.pow(.5,this.armSharp)*2.5:this.armFactor(t,i,h);o=d*(.55+.45*this.armStrength*p*.6),a=d*(.01+.08*this.armStrength*p)*fd(e/(this.zd*.3))*this.youngBias;let u=Math.sqrt(h*h+e*e*2.2),g=u/this.bulgeR+.05;if(l=this.bulge*.06/(g*Math.pow(1+g,3))*this.oldBias,this.barLen>0){let x=Math.cos(this.barAngle),f=Math.sin(this.barAngle),m=t*x+i*f,v=-t*f+i*x,b=(m/this.barLen)**2+(v/(this.barLen*.3))**2+(e/(this.zd*1.2))**2;l+=this.bulge*.02*Math.exp(-b*2)}l+=d*.12+1e-4*Math.exp(-u/(this.radius*.4))}let c=a+o+l;return c>0?(r.y=a/c,r.d=o/c,r.o=l/c):(r.y=0,r.d=0,r.o=1),c}density(t,e,i){return this.densityRaw(t,e,i)*this._norm}toWorld(t,e,i,n=new ae){let r=mn(this.rot,t,e,i,Dr);return n.copy(this.center).addBig(r.x*Gt,r.y*Gt,r.z*Gt)}toLocal(t,e={}){return t.sub(this.center,Dr),Oi(this.rot,Dr.x/Gt,Dr.y/Gt,Dr.z/Gt,e)}dirToWorld(t,e,i,n={}){return mn(this.rot,t,e,i,n)}sampleParticles(t,e,i){let n=new Re(this.seed^39450),r=new Float32Array(t*8),a=new Float32Array(e*8),o=new Float32Array(i*8),l=this.radius,c=(u,g,x)=>{let f=0,m=0,v=g*400,b=0;for(let y=0;y<2e3;y++){let E=this._propose(n,x),T=this._weight(E,x);T>b&&(b=T)}for(b*=1.5;f<g&&m<v;){m++;let y=this._propose(n,x),E=this._weight(y,x);if(n.next()*b>E)continue;this._color(y,x,n);let T=f*8;u[T]=y.x,u[T+1]=y.y,u[T+2]=y.z,u[T+3]=y.size,u[T+4]=y.r,u[T+5]=y.g,u[T+6]=y.b,u[T+7]=y.lum,f++}return f},h=c(r,t,0),d=c(a,e,1),p=this.dust>0&&this.type!=="elliptical"?c(o,i,2):0;return{stars:r.subarray(0,h*8),glow:a.subarray(0,d*8),dust:o.subarray(0,p*8)}}_propose(t,e){let i=kx,n=this.radius;if(this.type==="elliptical"){let h=t.next()*.98,d=Math.sqrt(h),p=this.bulgeR*d/(1-d);return t.sphere(i),i.x*=p*this.axes[0],i.y*=p*this.axes[1],i.z*=p*this.axes[2],i}if(this.type==="irregular"){let h=this.blobs[Math.floor(t.next()*this.blobs.length)];return i.x=h.x+t.normal()*h.s*.7,i.y=h.y+t.normal()*h.s*.25,i.z=h.z+t.normal()*h.s*.7,i}let r=e===2?0:Math.min(.45,this.bulge/400);if(t.next()<r){let h=t.next()*.97,d=Math.sqrt(h),p=this.bulgeR*d/(1-d);if(t.sphere(i),i.x*=p,i.y*=p*.65,i.z*=p,this.barLen>0&&t.chance(.5)){let u=t.range(-1,1)*this.barLen,g=t.normal()*this.barLen*.22,x=Math.cos(this.barAngle),f=Math.sin(this.barAngle);i.x=u*x-g*f,i.z=u*f+g*x,i.y=t.normal()*this.zd*.8}return i}let a=-this.Rd*Math.log(t.next()*t.next()+1e-12);a>n*1.15&&(a=t.next()*n);let o=t.range(0,hd);i.x=a*Math.cos(o),i.z=a*Math.sin(o);let l=e===2?this.zd*.25:e===1?this.zd*.7:this.zd,c=t.range(-.999,.999);return i.y=l*.5*Math.log((1+c)/(1-c)),i}_weight(t,e){if(this.type==="elliptical"||this.type==="irregular")return this.type==="irregular",1;let i=Math.sqrt(t.x*t.x+t.z*t.z);if(i>this.radius*1.2)return 0;let n=this.armFactor(t.x,t.z,i),r=ns(this.radius*1.15,this.radius*.6,i);return t.af=n,e===2?(.08+n)*r*ns(this.bulgeR*.5,this.bulgeR*1.5,i):e===1?(.35+n*this.armStrength*.6)*r:(.25+n*this.armStrength)*r}_color(t,e,i){let n=Math.sqrt(t.x*t.x+t.z*t.z),r=Math.sqrt(n*n+t.y*t.y),a=this.type==="spiral"?t.af??this.armFactor(t.x,t.z,n):0,o=this.type==="irregular"?.6:this.type==="elliptical"?0:a*(1-Math.exp(-n/(this.bulgeR*1.5)));o*=this.youngBias;let l=this.type==="elliptical"?1:Math.exp(-r/(this.bulgeR*1.6)),c=1,h=.93,d=.82;c+=(.62-c)*o,h+=(.75-h)*o,d+=(1-d)*o,c+=(1-c)*l*.8,h+=(.8-h)*l*.8,d+=(.55-d)*l*.8;let p=.85+i.next()*.3;if(e===2){t.r=.35,t.g=.27,t.b=.2,t.size=i.range(250,900)*this.radius/5e4,t.lum=i.range(.4,1)*this.dust;return}if(e===0&&o>.3&&i.chance(.06)){t.r=1,t.g=.45,t.b=.62,t.size=i.range(60,200)*this.radius/5e4,t.lum=3;return}t.r=c*p,t.g=h*p,t.b=d*p,e===1?(t.size=i.range(1500,4e3)*this.radius/5e4,t.lum=1):(t.size=i.range(20,80)*this.radius/5e4,t.lum=(.5+o*1.5)*i.range(.3,1.7))}},Dr={x:0,y:0,z:0},kx={x:0,y:0,z:0,size:0,r:0,g:0,b:0,lum:0,af:void 0},ud=[0,.4,1,2,4,8],dd=[.4,.7,.8,1.5,3,4];function fd(s){let t=Math.cosh(Math.min(20,Math.abs(s)));return 1/(t*t)}function ns(s,t,e){let i=(e-s)/(t-s);return i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)}function ss(s,t,e,i){let n=(s-t)/(s<t?e:i);return Math.exp(-.5*n*n)}function Hx(s){let t=1.056*ss(s,599.8,37.9,31)+.362*ss(s,442,16,26.7)-.065*ss(s,501.1,20.4,26.2),e=.821*ss(s,568.8,46.9,40.5)+.286*ss(s,530.9,16.3,31.1),i=1.217*ss(s,437,11.8,36)+.681*ss(s,459,26,13.8);return[t,e,i]}var pd=[];for(let s=380;s<=780;s+=5)pd.push([s,...Hx(s)]);var qc=new Map;function On(s){s=Math.max(1e3,Math.min(6e4,s));let t=Math.round(s/50);if(qc.has(t))return qc.get(t);let e=0,i=0,n=0;for(let[h,d,p,u]of pd){let g=h*1e-9,x=1/(Math.pow(g,5)*(Math.exp(.014388/(g*s))-1));e+=x*d,i+=x*p,n+=x*u}let r=3.2406*e-1.5372*i-.4986*n,a=-.9689*e+1.8758*i+.0415*n,o=.0557*e-.204*i+1.057*n;r=Math.max(r,0),a=Math.max(a,0),o=Math.max(o,0);let l=Math.max(r,a,o),c=[r/l,a/l,o/l];return qc.set(t,c),c}function rs(s){return s<.43?.23*Math.pow(s,2.3):s<2?Math.pow(s,4):s<55?1.4*Math.pow(s,3.5):32e3*s}function Yc(s){return s<1?Math.pow(s,.8):Math.pow(s,.57)}function Vx(s){return 1e10*s/rs(s)}function $c(s,t){return ks*Math.pow(s/(t*t),.25)}function Gx(s,t){let e=[["O",3e4,5e4],["B",1e4,3e4],["A",7500,1e4],["F",6e3,7500],["G",5200,6e3],["K",3700,5200],["M",2e3,3700]];for(let[i,n,r]of e)if(s>=n||i==="M"){let a=Math.max(0,Math.min(.999,(r-s)/(r-n)));return`${i}${Math.floor(a*10)}${t}`}return"M9"+t}function Wx(s){let a=(Math.pow(.5,-.30000000000000004)-Math.pow(.08,-.30000000000000004))/-.30000000000000004,o=Math.pow(.5,2.3-1.3),l=o*(Math.pow(120,1-2.3)-Math.pow(.5,1-2.3))/(1-2.3),c=s.next()*(a+l);if(c<a)return Math.pow(Math.pow(.08,1-1.3)+c*(1-1.3),1/(1-1.3));let h=(c-a)/o;return Math.pow(Math.pow(.5,1-2.3)+h*(1-2.3),1/(1-2.3))}function Zc(s,t,e){let i=Vx(s),n={mass0:s,age:t};if(t<i){let r=t/i,a=rs(s)*(.75+.6*r*r),o=Yc(s)*(.9+.35*r);n.kind="star",n.stage="ms",n.mass=s,n.lum=a,n.radius=o,n.temp=$c(a,o),n.lumClass="V"}else if(t<i*1.15&&s>=.5){let r=(t-i)/(i*.15);if(s>=8){let a=e?e.chance(.25):!1,o=rs(s)*(1.2+.8*r),l=a?12e3+15e3*(1-r):3400+900*(1-r),c=Math.sqrt(o)*Math.pow(ks/l,2);n.kind="star",n.stage=a?"bsg":"rsg",n.mass=s*.85,n.lum=o,n.radius=c,n.temp=l,n.lumClass="I"}else{let a=rs(s)*1.35,o=$c(a,Yc(s)*1.25),l=Math.max(a*1.6,4*Math.pow(s,1.6)),c=s<2.2?2200:60*Math.pow(s,2.2),h=45*Math.pow(s,1.2),d,p,u="giant",g="III";if(r<.25){let f=r/.25;d=a*Math.pow(l/a,f),p=o+(5e3-o)*f,u="subgiant",g="IV"}else if(r<.55){let f=(r-.25)/.3;d=l*Math.pow(c/l,f*f*f),p=5e3-1300*f*f}else if(r<.92)d=h,p=s<2.2?4800:4800+3e3*Math.sin((r-.55)/.37*Math.PI);else{let f=(r-.92)/.08;d=h*Math.pow(c*1.6/h,f),p=4300-1300*f}let x=Math.sqrt(d)*Math.pow(ks/p,2);n.kind="star",n.stage=u,n.mass=s*(1-.25*r),n.lum=d,n.radius=x,n.temp=p,n.lumClass=g}}else if(s<.5)n.kind="star",n.stage="ms",n.mass=s,n.lum=rs(s),n.radius=Yc(s),n.temp=$c(n.lum,n.radius),n.lumClass="V";else if(s<8){let r=Math.min(1.35,.109*s+.394),a=Math.max(1e6,t-i*1.15),o=Math.max(3500,Math.min(15e4,25e3*Math.pow(a/1e8,-.32))),l=.0126*Math.pow(r/.6,-1/3)*Math.sqrt(Math.max(.05,1-Math.pow(r/1.44,4/3)));n.kind="whitedwarf",n.stage="wd",n.mass=r,n.radius=l,n.temp=o,n.lum=l*l*Math.pow(o/ks,4),n.lumClass="D"}else if(s<22){let r=Math.max(1e3,t-i*1.15);n.kind="neutron",n.stage="ns",n.mass=1.2+.03*(s-8),n.radius=11e3/ri,n.temp=Math.max(3e4,3e6*Math.pow(r/1e5,-.25)),n.lum=n.radius*n.radius*Math.pow(n.temp/ks,4),n.pulsar=r<3e8,n.spin=.0015+.5*Math.pow(r/1e7,.5),n.lumClass=""}else n.kind="blackhole",n.stage="bh",n.mass=Math.max(4,.32*s-2),n.radius=2*6674e-14*n.mass*mi/299792458**2/ri,n.temp=0,n.lum=0,n.lumClass="";return n}function Jc(s){switch(s.kind){case"whitedwarf":return{spec:"D"+Math.min(9,Math.max(1,Math.round(50400/s.temp))),cls:"\u0411\u0435\u043B\u044B\u0439 \u043A\u0430\u0440\u043B\u0438\u043A"};case"neutron":return{spec:s.pulsar?"\u041F\u0443\u043B\u044C\u0441\u0430\u0440":"NS",cls:s.pulsar?"\u041D\u0435\u0439\u0442\u0440\u043E\u043D\u043D\u0430\u044F \u0437\u0432\u0435\u0437\u0434\u0430 (\u043F\u0443\u043B\u044C\u0441\u0430\u0440)":"\u041D\u0435\u0439\u0442\u0440\u043E\u043D\u043D\u0430\u044F \u0437\u0432\u0435\u0437\u0434\u0430"};case"blackhole":return{spec:"BH",cls:"\u0427\u0451\u0440\u043D\u0430\u044F \u0434\u044B\u0440\u0430"}}let t=Gx(s.temp,s.lumClass),e=t[0],i;return s.stage==="rsg"?i="\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0441\u0432\u0435\u0440\u0445\u0433\u0438\u0433\u0430\u043D\u0442":s.stage==="bsg"?i="\u0413\u043E\u043B\u0443\u0431\u043E\u0439 \u0441\u0432\u0435\u0440\u0445\u0433\u0438\u0433\u0430\u043D\u0442":s.stage==="giant"?i=s.temp<4300?"\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0433\u0438\u0433\u0430\u043D\u0442":s.temp<5300?"\u041E\u0440\u0430\u043D\u0436\u0435\u0432\u044B\u0439 \u0433\u0438\u0433\u0430\u043D\u0442":"\u0416\u0451\u043B\u0442\u044B\u0439 \u0433\u0438\u0433\u0430\u043D\u0442":s.stage==="subgiant"?i="\u0421\u0443\u0431\u0433\u0438\u0433\u0430\u043D\u0442":i={O:"\u0413\u043E\u043B\u0443\u0431\u0430\u044F \u0437\u0432\u0435\u0437\u0434\u0430",B:"\u0411\u0435\u043B\u043E-\u0433\u043E\u043B\u0443\u0431\u0430\u044F \u0437\u0432\u0435\u0437\u0434\u0430",A:"\u0411\u0435\u043B\u0430\u044F \u0437\u0432\u0435\u0437\u0434\u0430",F:"\u0416\u0451\u043B\u0442\u043E-\u0431\u0435\u043B\u0430\u044F \u0437\u0432\u0435\u0437\u0434\u0430",G:"\u0416\u0451\u043B\u0442\u044B\u0439 \u043A\u0430\u0440\u043B\u0438\u043A",K:"\u041E\u0440\u0430\u043D\u0436\u0435\u0432\u044B\u0439 \u043A\u0430\u0440\u043B\u0438\u043A",M:"\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u043A\u0430\u0440\u043B\u0438\u043A"}[e],{spec:t,cls:i}}var gn=[.01,.04,.16,.63,2.5,10,40,160,640,2560,10240],ai=gn.length+2,Ur=ai-1;function Xx(s){if(s.kind==="blackhole"||s.kind==="neutron")return Ur;let t=s.lum,e=0;for(;e<gn.length&&t>=gn[e];)e++;return e}var md={young:{ageMin:1e6,ageMax:6e8},disk:{ageMin:1e7,ageMax:1e10},old:{ageMin:7e9,ageMax:13e9}},qx=Object.keys(md),Nr=null;function gd(){if(Nr)return Nr;Nr={};let s=6e4;for(let t of qx){let e=md[t],i=new Re(2748+t.length*7919),n=Array.from({length:ai},()=>[]);for(let r=0;r<s;r++){let a=Wx(i),o=Math.exp(i.range(Math.log(e.ageMin),Math.log(e.ageMax)))*.5+i.range(e.ageMin,e.ageMax)*.5,l=Zc(a,o,i);n[Xx(l)].push([a,o])}Nr[t]={frac:n.map(r=>r.length/s),bands:n}}return Nr}var Vs=26e3,al=55;function xd(){let s=ld(),t=mn(s,Vs,-al,0),e=new ae().addBig(t.x*Gt,t.y*Gt,t.z*Gt),i=new rl({id:"mw",code:"\u041C\u041F",name:"\u041C\u043B\u0435\u0447\u043D\u044B\u0439 \u041F\u0443\u0442\u044C",type:"spiral",seed:20250101,radius:52e3,Rd:9800,zd:1e3,arms:4,pitch:12.5*Math.PI/180,armSharp:4,armStrength:2,armPhase:0,bulgeR:3200,bulge:120,barLen:15e3,barAngle:28*Math.PI/180,n0:.004,sbh:415e4,center:e,rot:s,normAt:{x:-Vs,y:al,z:0},cls:"\u0421\u043F\u0438\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u0433\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0430 \u0441 \u043F\u0435\u0440\u0435\u043C\u044B\u0447\u043A\u043E\u0439 (SBbc)"}),n=0,r=1;for(let a=0;a<64;a++){i.armPhase=a/64*Math.PI*2/i.arms;let o=i.armFactor(-Vs,0,Vs);Math.abs(o-.35)<Math.abs(r-.35)&&(r=o,n=i.armPhase)}return i.armPhase=n,i._norm=i.n0/i.densityRaw(-Vs,al,0,!0),i.sunLocal={x:-Vs,y:al,z:0},i}var Yx=[["alcen_a","\u0410\u043B\u044C\u0444\u0430 \u0426\u0435\u043D\u0442\u0430\u0432\u0440\u0430 A",219.902,-60.834,4.37,"G2V",1.1,1.52,5790,1.22],["alcen_b","\u0410\u043B\u044C\u0444\u0430 \u0426\u0435\u043D\u0442\u0430\u0432\u0440\u0430 B",219.896,-60.837,4.37,"K1V",.91,.5,5260,.86],["proxima","\u041F\u0440\u043E\u043A\u0441\u0438\u043C\u0430 \u0426\u0435\u043D\u0442\u0430\u0432\u0440\u0430",217.429,-62.68,4.246,"M5.5V",.122,.0017,3042,.154],["barnard","\u0417\u0432\u0435\u0437\u0434\u0430 \u0411\u0430\u0440\u043D\u0430\u0440\u0434\u0430",269.452,4.693,5.96,"M4V",.16,.0035,3134,.196],["wolf359","\u0412\u043E\u043B\u044C\u0444 359",164.12,7.015,7.9,"M6V",.11,.0011,2800,.144],["lalande","\u041B\u0430\u043B\u0430\u043D\u0434 21185",165.836,35.97,8.3,"M2V",.39,.021,3550,.39],["sirius_a","\u0421\u0438\u0440\u0438\u0443\u0441 A",101.287,-16.716,8.6,"A1V",2.06,25.4,9940,1.71],["sirius_b","\u0421\u0438\u0440\u0438\u0443\u0441 B",101.29,-16.713,8.6,"DA2",1.02,.056,25e3,.0084,"whitedwarf"],["eps_eri","\u042D\u043F\u0441\u0438\u043B\u043E\u043D \u042D\u0440\u0438\u0434\u0430\u043D\u0430",53.233,-9.458,10.5,"K2V",.82,.34,5084,.735],["procyon","\u041F\u0440\u043E\u0446\u0438\u043E\u043D",114.825,5.225,11.46,"F5IV",1.5,6.93,6530,2.05],["tau_ceti","\u0422\u0430\u0443 \u041A\u0438\u0442\u0430",26.017,-15.937,11.9,"G8V",.78,.52,5344,.79],["altair","\u0410\u043B\u044C\u0442\u0430\u0438\u0440",297.696,8.868,16.7,"A7V",1.79,10.6,7700,1.8],["vega","\u0412\u0435\u0433\u0430",279.235,38.784,25,"A0V",2.14,40,9600,2.36],["fomalhaut","\u0424\u043E\u043C\u0430\u043B\u044C\u0433\u0430\u0443\u0442",344.413,-29.622,25.1,"A3V",1.92,16.6,8590,1.84],["pollux","\u041F\u043E\u043B\u043B\u0443\u043A\u0441",116.329,28.026,33.8,"K0III",1.91,32.7,4586,8.8],["arcturus","\u0410\u0440\u043A\u0442\u0443\u0440",213.915,19.182,36.7,"K1.5III",1.08,170,4286,25.4],["capella","\u041A\u0430\u043F\u0435\u043B\u043B\u0430",79.172,45.998,42.9,"G3III",2.6,79,4970,12],["aldebaran","\u0410\u043B\u044C\u0434\u0435\u0431\u0430\u0440\u0430\u043D",68.98,16.509,65,"K5III",1.16,439,3910,44],["regulus","\u0420\u0435\u0433\u0443\u043B",152.093,11.967,79,"B8IV",3.8,316,12460,4.35],["spica","\u0421\u043F\u0438\u043A\u0430",201.298,-11.161,250,"B1V",11.4,20500,25300,7.5],["canopus","\u041A\u0430\u043D\u043E\u043F\u0443\u0441",95.988,-52.696,310,"A9II",8,10700,7400,71],["polaris","\u041F\u043E\u043B\u044F\u0440\u043D\u0430\u044F",37.954,89.264,433,"F7Ib",5.4,1260,6015,37.5],["betelgeuse","\u0411\u0435\u0442\u0435\u043B\u044C\u0433\u0435\u0439\u0437\u0435",88.793,7.407,550,"M1Ia",16.5,1e5,3600,764],["antares","\u0410\u043D\u0442\u0430\u0440\u0435\u0441",247.352,-26.432,550,"M1.5Iab",12,75e3,3660,680],["rigel","\u0420\u0438\u0433\u0435\u043B\u044C",78.634,-8.202,860,"B8Ia",21,12e4,12100,79],["deneb","\u0414\u0435\u043D\u0435\u0431",310.358,45.28,2600,"A2Ia",19,196e3,8525,203],["cygx1","\u041B\u0435\u0431\u0435\u0434\u044C X-1",299.59,35.202,7200,"BH",21.2,0,0,0,"blackhole"]];function _d(s){let t=[];for(let e of Yx){let[i,n,r,a,o,l,c,h,d,p,u]=e,g=sl(r,a),x=g.x*o,f=g.y*o,m=g.z*o,v=u==="blackhole",b=u||"star",y=l.includes("III")?"III":l.includes("I")&&!l.includes("IV")?"I":"V",E={kind:b,mass:c,lum:h,radius:v?2*6674e-14*c*1989e27/299792458**2/ri:p,temp:d,stage:v?"bh":y==="I"?d<5e3?"rsg":"bsg":y==="III"?"giant":b==="whitedwarf"?"wd":"ms",lumClass:y,age:1e9},T={id:"real:"+i,name:n,code:l==="BH"?"Cyg X-1":n,gal:s,real:!0,wx:x,wy:f,wz:m,phys:E,spec:v?"BH":l,cls:v?"\u0427\u0451\u0440\u043D\u0430\u044F \u0434\u044B\u0440\u0430 (\u0440\u0435\u043D\u0442\u0433\u0435\u043D\u043E\u0432\u0441\u043A\u0430\u044F \u0434\u0432\u043E\u0439\u043D\u0430\u044F)":null,col:v?[0,0,0]:On(d),vis:v?0:h,seed:$x(i),band:-1};t.push(T)}return t}function $x(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}var vd=["","","\u043A","\u0442","\u0432","\u0441","\u043B","\u043C","\u043D","\u0440","\u0434","\u0437","\u0431","\u0433","\u0445","\u0444","\u0448","\u0442\u0440","\u043A\u0440","\u0441\u0442","\u0441\u0432","\u0434\u0436","\u0432\u043B","\u0433\u0440","\u0437\u0432","\u043F\u0440","\u0431\u0440"],Zx=["\u0430","\u043E","\u0435","\u0438","\u0443","\u044F","\u044E","\u044D","\u044B","\u0430\u0439","\u0435\u0439","\u0430\u0443","\u0438\u044F","\u0435\u043E"],Jx=["","","","\u043D","\u0440","\u043B","\u0441","\u043C","\u0442","\u043A","\u0440\u043D","\u043D\u0442","\u0441\u0442","\u043A\u0441","\u0440\u0442","\u043B\u043C","\u043D\u0434"],Kx=["","\u0430","\u0438\u044F","\u043E\u043D","\u0443\u0441","\u0438\u0441","\u0435\u044F","\u0430\u0440","\u043E\u0440","\u0435\u043D","\u0443\u043C","\u0430\u043D","\u0438\u043D\u0430","\u0435\u043B\u044C","\u0430\u0434\u0430","\u043E\u0441","\u0438\u0440\u0430","\u0435\u0442"];function yd(s,t=2,e=3){let i=new Re(s^5369127),n=i.int(t,e),r="";for(let a=0;a<n;a++){let o=i.pick(vd);a===0&&o===""&&i.chance(.5)&&(o=i.pick(vd.slice(2))),r+=o+i.pick(Zx),a<n-1&&i.chance(.35)&&(r+=i.pick(Jx))}return r+=i.pick(Kx),r=r.replace(/([аоеиуяюэы])([аоеиуяюэы])([аоеиуяюэы])/g,"$1$2"),r.length<3&&(r+=i.pick(["\u0440\u0430","\u043E\u043D","\u0438\u0441"])),r.charAt(0).toUpperCase()+r.slice(1)}var jx=["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX"],Md=s=>jx[s]||String(s+1),Sd=s=>"bcdefghijklmnopqrstuvwxyz"[s]||String(s);var Fr=[];for(let s=0;s<ai;s++)s===Ur?Fr.push(0):s===0?Fr.push(.004):s>gn.length-1?Fr.push(gn[gn.length-1]*3):Fr.push(Math.sqrt(gn[s-1]*gn[s]));var ol=class{constructor(){this.gal=null,this.cache=new Map,this.active=[],this.version=0,this.centers=new Array(ai).fill(null),this.radCells=new Array(ai).fill(0),this.extra=[],this.cap=900,this.visScale=1,this.exclude=[],this.pools=gd(),this.cellSize=[],this.baseD=[];for(let t=0;t<ai;t++){let e=t===Ur?250:Math.max(30,70*Math.sqrt(Fr[t]));e=Math.min(e,1600),this.baseD.push(e),this.cellSize.push(Math.max(10,Math.round(e/3)))}}setGalaxy(t,e=[],i=[]){this.gal!==t&&(this.gal=t,this.cache.clear(),this.extra=e,this.exclude=i,this.centers.fill(null),this.active=[],this.version++)}setQuality(t){this.visScale=t,this.cap=300+900*t,this.centers.fill(null)}bandRadius(t,e){let i=this.baseD[t]*(t<=3?1:Math.sqrt(this.visScale));return t!==Ur&&(i=Math.min(i,this.cap)),Math.max(i/e,this.cellSize[t]*.8)}update(t){if(!this.gal)return!1;let e=this.gal.density(t.x,t.y,t.z),i=Math.cbrt(Math.max(1,e/.004)),n=!1;for(let r=0;r<ai;r++){let a=this.cellSize[r],o=Math.floor(t.x/a),l=Math.floor(t.y/a),c=Math.floor(t.z/a),h=Math.ceil(this.bandRadius(r,i)/a),d=this.centers[r];(!d||d[0]!==o||d[1]!==l||d[2]!==c||this.radCells[r]!==h)&&(this.centers[r]=[o,l,c],this.radCells[r]=h,n=!0)}return n&&this._rebuild(t,i),n}_rebuild(t,e){let i=[],n=new Set;for(let r=0;r<ai;r++){let a=this.cellSize[r],[o,l,c]=this.centers[r],h=this.radCells[r],d=this.bandRadius(r,e),p=(d+a)*(d+a);for(let u=o-h;u<=o+h;u++)for(let g=l-h;g<=l+h;g++)for(let x=c-h;x<=c+h;x++){let f=(u+.5)*a-t.x,m=(g+.5)*a-t.y,v=(x+.5)*a-t.z;if(f*f+m*m+v*v>p)continue;let b=r+"|"+u+"|"+g+"|"+x;n.add(b);let y=this.cache.get(b);y||(y=this.genCell(r,u,g,x),this.cache.set(b,y));for(let E of y)i.push(E)}}if(this.cache.size>n.size*2+5e3)for(let r of this.cache.keys())n.has(r)||this.cache.delete(r);for(let r of this.extra)i.push(r);this.active=i,this.version++}genCell(t,e,i,n){let r=this.gal,a=this.cellSize[t],o=(e+.5)*a,l=(i+.5)*a,c=(n+.5)*a,h=r.density(o,l,c),d=r.pop,p=this.pools,u=p.young.frac[t]*d.y,g=p.disk.frac[t]*d.d,x=p.old.frac[t]*d.o,f=h*a*a*a*(u+g+x);if(f<1e-7)return bd;let m=new Re(cd(r.seed,t,e,i,n)),v=m.poisson(f);if(!v)return bd;let b=[],y=u+g+x;for(let E=0;E<v;E++){let T=(e+m.next())*a,_=(i+m.next())*a,w=(n+m.next())*a,D=m.next()*y,C=D<u?"young":D<u+g?"disk":"old",I=p[C].bands[t];if(!I.length)continue;let N=I[Math.floor(m.next()*I.length)],G=N[0]*(1+(m.next()-.5)*.04),R=N[1]*(1+(m.next()-.5)*.1),B=!1;for(let k of this.exclude){let O=T-k.x,Q=_-k.y,W=w-k.z;if(O*O+Q*Q+W*W<k.r*k.r){B=!0;break}}B||b.push(this._makeRecord(t,e,i,n,E,T,_,w,G,R,m.u32()))}return b}_makeRecord(t,e,i,n,r,a,o,l,c,h,d){let p=this.gal,u=Zc(c,h,new Re(d));u.age=h;let g=mn(p.rot,a,o,l),x=p.centerLY||(p.centerLY=p.center.toLY({}));return{id:`${p.id}|${t}|${e}|${i}|${n}|${r}`,gal:p,band:t,lx:a,ly:o,lz:l,wx:x.x+g.x,wy:x.y+g.y,wz:x.z+g.z,phys:u,seed:d,col:u.kind==="blackhole"?[0,0,0]:On(u.temp),vis:u.kind==="blackhole"?0:u.lum,_name:null,code:`${p.code} ${t}:${e}:${i}:${n}:${r}`}}byId(t){if(t.startsWith("real:"))return this.extra.find(l=>l.id===t)||null;let e=t.split("|");if(e.length!==6||!this.gal||e[0]!==this.gal.id)return null;let[i,n,r,a,o]=e.slice(1).map(Number);return this.cellStar(i,n,r,a,o)}cellStar(t,e,i,n,r){if(!(t>=0&&t<ai))return null;let a=t+"|"+e+"|"+i+"|"+n,o=this.cache.get(a);return o||(o=this.genCell(t,e,i,n),this.cache.set(a,o)),o.find(l=>l.id.endsWith(`|${r}`))||null}byCode(t){let e=t.trim().match(/^(\S+)\s+(\d+):(-?\d+):(-?\d+):(-?\d+):(\d+)$/);return!e||!this.gal||e[1].toUpperCase()!==this.gal.code.toUpperCase()?null:this.cellStar(+e[2],+e[3],+e[4],+e[5],+e[6])}findNearest(t,e,i=3e3,n=6e4){let r=null,a=1/0;for(let l of this.active){if(!e(l))continue;let c=Math.hypot(l.wx-t.wx,l.wy-t.wy,l.wz-t.wz);c>.001&&c<a&&(a=c,r=l)}if(r)return r;let o=0;for(let l=ai-1;l>=0;l--){let c=this.cellSize[l],h=Math.floor(t.x/c),d=Math.floor(t.y/c),p=Math.floor(t.z/c),u=Math.min(Math.ceil(i/c),40);for(let g=0;g<=u&&o<n;g++){for(let x=-g;x<=g;x++)for(let f=-g;f<=g;f++)for(let m=-g;m<=g;m++){if(Math.max(Math.abs(x),Math.abs(f),Math.abs(m))!==g)continue;o++;let v=this.genCell(l,h+x,d+f,p+m);for(let b of v){if(!e(b))continue;let y=Math.hypot(b.lx-t.x,b.ly-t.y,b.lz-t.z);y<a&&(a=y,r=b)}}if(r&&a<(g-1)*c)break}}return r}},bd=[];function Qe(s){return s._name?s._name:s.real?s._name=s.name:(s._name=yd(s.seed),s._name)}function as(s){if(s._info)return s._info;let t=s.real&&s.spec?{spec:s.spec,cls:s.cls||Jc(s.phys).cls}:Jc(s.phys);return s._info=t,t}function Gs(s){return s._upos||(s._upos=ae.fromLY(s.wx,s.wy,s.wz)),s._upos}var wd=Math.PI*2,Qx=0,Bi=class{constructor(t){this.id=t.id||`b${++Qx}`,this.name=t.name,this.kind=t.kind,this.cls=t.cls||"",this.mass=t.mass,this.radius=t.radius,this.orbit=t.orbit||null,this.parent=null,this.children=[],this.system=null;let e=t.rot||{};this.rotPeriod=e.period||86400,this.pole=e.pole||{x:0,y:1,z:0},this.W0=e.W0||0,this.locked=!!e.locked,this.poleM=es(this.pole.x,this.pole.y,this.pole.z),this.star=t.star||null,this.surf=t.surf||null,this.atmo=t.atmo||null,this.clouds=t.clouds||null,this.rings=t.rings||null,this.phys=t.phys||{},this.seed=t.seed>>>0||1,this.rel={x:0,y:0,z:0},this.orient=new Array(9).fill(0),this.real=!!t.real}add(t){return t.parent=this,this.children.push(t),t}get gravity(){return Ei*this.mass/(this.radius*this.radius)}get escapeV(){return Math.sqrt(2*Ei*this.mass/this.radius)}hillRadius(){return!this.parent||!this.orbit?1/0:this.orbit.a*(1-this.orbit.e)*Math.cbrt(this.mass/(3*this.parent.mass))}influence(){let t=this.hillRadius();return Math.min(isFinite(t)?t*.6:1/0,this.radius*80)}updateOrient(t){let e;if(this.locked&&this.parent){let h=this.rel,d=this.parent.rel,p=d.x-h.x,u=d.y-h.y,g=d.z-h.z,x=this.poleM,f=x[0],m=x[3],v=x[6],b=x[2],y=x[5],E=x[8],T=p*f+u*m+g*v,_=p*b+u*y+g*E;e=Math.atan2(-_,T)}else e=this.W0+wd*(t/this.rotPeriod),e=e%wd;let i=this.poleM,n=Math.cos(e),r=Math.sin(e),a=[n*i[0]-r*i[2],n*i[3]-r*i[5],n*i[6]-r*i[8]],o=[i[1],i[4],i[7]],l=[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],c=this.orient;c[0]=a[0],c[1]=o[0],c[2]=l[0],c[3]=a[1],c[4]=o[1],c[5]=l[1],c[6]=a[2],c[7]=o[2],c[8]=l[2]}upos(t=new ae){return t.copy(this.system.origin).add(this.rel.x,this.rel.y,this.rel.z)}isStarLike(){return this.kind==="star"||this.kind==="whitedwarf"||this.kind==="neutron"||this.kind==="blackhole"}hasSurface(){return this.surf&&this.surf.kind==="terrain"}},Ws=class{constructor(t){this.id=t.id,this.name=t.name,this.origin=t.origin||new ae,this.bodies=[],this.root=null,this.ref=t.ref||null,this._tmp={x:0,y:0,z:0}}setRoot(t){return this.root=t,this.register(t),t}register(t){t.system=this,this.bodies.push(t);for(let e of t.children)this.register(e)}update(t){let e=this._tmp;for(let i of this.bodies)!i.parent||!i.orbit?(i.rel.x=0,i.rel.y=0,i.rel.z=0):(i.orbit.position(t,e),i.rel.x=i.parent.rel.x+e.x,i.rel.y=i.parent.rel.y+e.y,i.rel.z=i.parent.rel.z+e.z);for(let i of this.bodies)i.updateOrient(t)}find(t){return this.bodies.find(e=>e.id===t)}get star(){return this.root}};var Or=Math.PI*2;function t_(s,t){s=s%Or,s<-Math.PI?s+=Or:s>Math.PI&&(s-=Or);let e=t<.8?s:s>=0?Math.PI:-Math.PI;for(let i=0;i<30;i++){let n=(e-t*Math.sin(e)-s)/(1-t*Math.cos(e));if(e-=n,Math.abs(n)<1e-12)break}return e}var xn=class{constructor(t){this.a=t.a,this.e=t.e||0,this.i=t.i||0,this.node=t.node||0,this.peri=t.peri||0,this.M0=t.M0||0,this.epoch=t.epoch||0,this.period=t.period,this.frame=t.frame||null,this.dNode=t.dNode||0,this.dPeri=t.dPeri||0,this.da=t.da||0,this.de=t.de||0,this.di=t.di||0,this.retro=t.retro||!1}meanMotion(){return Or/this.period}position(t,e){let i=t-this.epoch,n=this.a+this.da*i,r=Math.min(.99,Math.max(0,this.e+this.de*i)),a=this.i+this.di*i,o=this.node+this.dNode*i,l=this.peri+this.dPeri*i,c=this.M0+Or*i/this.period,h=t_(c,r),d=n*(Math.cos(h)-r),p=n*Math.sqrt(1-r*r)*Math.sin(h),u=Math.cos(o),g=Math.sin(o),x=Math.cos(l),f=Math.sin(l),m=Math.cos(a),v=Math.sin(a),b=(u*x-g*f*m)*d+(-u*f-g*x*m)*p,y=(g*x+u*f*m)*d+(-g*f+u*x*m)*p,E=f*v*d+x*v*p,T=b,_=E,w=-y;if(this.frame){let D=this.frame,C=D[0]*T+D[1]*_+D[2]*w,I=D[3]*T+D[4]*_+D[5]*w,N=D[6]*T+D[7]*_+D[8]*w;T=C,_=I,w=N}return e.x=T,e.y=_,e.z=w,e}samplePath(t,e){let i=new Float64Array(e*3),n={x:0,y:0,z:0};for(let r=0;r<e;r++)this.position(t+this.period*r/e,n),i[r*3]=n.x,i[r*3+1]=n.y,i[r*3+2]=n.z;return i}};var Xs=36525*ze,Qi=1e3,Td=[["mercury","\u041C\u0435\u0440\u043A\u0443\u0440\u0438\u0439",[.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593],[37e-8,1906e-8,-.00594749,149472.67411175,.16047689,-.12534081]],["venus","\u0412\u0435\u043D\u0435\u0440\u0430",[.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255],[39e-7,-4107e-8,-7889e-7,58517.81538729,.00268329,-.27769418]],["earth","\u0417\u0435\u043C\u043B\u044F",[1.00000261,.01671123,-1531e-8,100.46457166,102.93768193,0],[562e-8,-4392e-8,-.01294668,35999.37244981,.32327364,0]],["mars","\u041C\u0430\u0440\u0441",[1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891],[1847e-8,7882e-8,-.00813131,19140.30268499,.44441088,-.29257343]],["jupiter","\u042E\u043F\u0438\u0442\u0435\u0440",[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909],[-11607e-8,-13253e-8,-.00183714,3034.74612775,.21252668,.20469106]],["saturn","\u0421\u0430\u0442\u0443\u0440\u043D",[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448],[-.0012506,-50991e-8,.00193609,1222.49362201,-.41897216,-.28867794]],["uranus","\u0423\u0440\u0430\u043D",[19.18916464,.04725744,.77263783,313.23810451,170.9542763,74.01692503],[-.00196176,-4397e-8,-.00242939,428.48202785,.40805281,.04240589]],["neptune","\u041D\u0435\u043F\u0442\u0443\u043D",[30.06992276,.00859048,1.77004347,-55.12002969,44.96476227,131.78422574],[26291e-8,5105e-8,35372e-8,218.45945325,-.32241464,-.00508664]],["pluto","\u041F\u043B\u0443\u0442\u043E\u043D",[39.48211675,.2488273,17.14001206,238.92903833,224.06891629,110.30393684],[-31596e-8,517e-7,4818e-8,145.20780515,-.04062942,-.01183482]]],e_={mercury:{r:2439.7,m:33011e19,rot:1407.6,ra:281.01,dec:61.45,cls:"\u041A\u0430\u043C\u0435\u043D\u0438\u0441\u0442\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430",T:440,P:0,A:.088,surf:{kind:"terrain",preset:"mercury",amp:4500,craters:1}},venus:{r:6051.8,m:48675e20,rot:-5832.5,ra:272.76,dec:67.16,cls:"\u041A\u0430\u043C\u0435\u043D\u0438\u0441\u0442\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430",T:737,P:92,A:.76,surf:{kind:"terrain",preset:"venus",amp:5e3,craters:.05},atmo:{H:15900,top:25e4,rayleigh:[9e-6,75e-7,4e-6],mie:[8e-6,7e-6,5e-6],mieH:15e3,g:.7,absorb:[6e-7,14e-7,45e-7],thick:!0},clouds:{coverage:1,alt:6e4,color:[.96,.88,.7],opacity:1,scale:3,speed:4e-6,bands:.6}},earth:{r:6371,m:59722e20,rot:23.9344696,ra:0,dec:90,cls:"\u041A\u0430\u043C\u0435\u043D\u0438\u0441\u0442\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430 (\u043E\u0431\u0438\u0442\u0430\u0435\u043C\u0430\u044F)",T:288,P:1,A:.306,W0:280.46+180,surf:{kind:"terrain",preset:"earth",amp:8e3,sea:!0,craters:0},atmo:{H:8e3,top:1e5,rayleigh:[58e-7,135e-7,331e-7],mie:[21e-6,21e-6,21e-6],mieH:1200,g:.76,absorb:[65e-8,188e-8,85e-9]},clouds:{coverage:.46,alt:7e3,color:[1,1,1],opacity:.92,scale:5,speed:1e-5}},mars:{r:3389.5,m:64171e19,rot:24.6229,ra:317.68,dec:52.89,cls:"\u041A\u0430\u043C\u0435\u043D\u0438\u0441\u0442\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430",T:210,P:.006,A:.25,surf:{kind:"terrain",preset:"mars",amp:1e4,craters:.45},atmo:{H:11100,top:9e4,rayleigh:[25e-8,45e-8,9e-7],mie:[17e-6,115e-7,65e-7],mieH:11e3,g:.65,absorb:[0,4e-7,13e-7]},clouds:{coverage:.08,alt:2e4,color:[1,.95,.9],opacity:.5,scale:4,speed:1e-5}},jupiter:{r:69911,m:189819e22,rot:9.925,ra:268.06,dec:64.5,cls:"\u0413\u0430\u0437\u043E\u0432\u044B\u0439 \u0433\u0438\u0433\u0430\u043D\u0442",T:165,P:null,A:.343,surf:{kind:"gas",preset:"jupiter"},atmo:{H:27e3,top:4e5,rayleigh:[12e-7,24e-7,5e-6],mie:[2e-6,2e-6,2e-6],mieH:2e4,g:.7,absorb:[0,0,0]},rings:{bands:[[122500,129e3,.03]],color:[.55,.47,.4],seed:5}},saturn:{r:58232,m:56834e22,rot:10.656,ra:40.59,dec:83.54,cls:"\u0413\u0430\u0437\u043E\u0432\u044B\u0439 \u0433\u0438\u0433\u0430\u043D\u0442",T:134,P:null,A:.342,surf:{kind:"gas",preset:"saturn"},atmo:{H:59500,top:6e5,rayleigh:[1e-6,18e-7,35e-7],mie:[15e-7,15e-7,15e-7],mieH:4e4,g:.7,absorb:[0,0,0]},rings:{bands:[[66900,74658,.02],[74658,92e3,.16],[92e3,117580,.92],[117580,122170,.1],[122170,133400,.62],[133400,133700,.02],[133700,136775,.55],[140180,140300,.6]],color:[.82,.74,.6],seed:7}},uranus:{r:25362,m:8681e22,rot:-17.24,ra:257.31,dec:-15.18,cls:"\u041B\u0435\u0434\u044F\u043D\u043E\u0439 \u0433\u0438\u0433\u0430\u043D\u0442",T:76,P:null,A:.3,surf:{kind:"gas",preset:"uranus"},atmo:{H:27700,top:3e5,rayleigh:[15e-7,4e-6,6e-6],mie:[1e-6,1e-6,1e-6],mieH:2e4,g:.7,absorb:[25e-7,3e-7,2e-7]},rings:{bands:[[41837,42e3,.25],[42200,42300,.2],[44700,44800,.2],[47100,47200,.3],[5e4,51149,.45]],color:[.35,.35,.36],seed:9}},neptune:{r:24622,m:102413e21,rot:16.11,ra:299.36,dec:43.46,cls:"\u041B\u0435\u0434\u044F\u043D\u043E\u0439 \u0433\u0438\u0433\u0430\u043D\u0442",T:72,P:null,A:.29,surf:{kind:"gas",preset:"neptune"},atmo:{H:19700,top:25e4,rayleigh:[12e-7,35e-7,8e-6],mie:[1e-6,1e-6,1e-6],mieH:2e4,g:.7,absorb:[35e-7,4e-7,1e-7]},rings:{bands:[[41900,42e3,.12],[53200,53300,.1],[62900,63e3,.15]],color:[.4,.38,.36],seed:11}},pluto:{r:1188.3,m:1303e19,rot:-153.2935,ra:132.99,dec:-6.16,cls:"\u041A\u0430\u0440\u043B\u0438\u043A\u043E\u0432\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430",T:44,P:1e-5,A:.72,surf:{kind:"terrain",preset:"pluto",amp:4e3,craters:.5},atmo:{H:5e4,top:2e5,rayleigh:[5e-8,12e-8,3e-7],mie:[6e-8,6e-8,6e-8],mieH:3e4,g:.7,absorb:[0,0,0]}}},i_=[["phobos","\u0424\u043E\u0431\u043E\u0441","mars",9376,.0151,1.08,.31891023,11.27,10659e12,"rock",0],["deimos","\u0414\u0435\u0439\u043C\u043E\u0441","mars",23463,33e-5,1.79,1.263,6.2,14762e11,"rock",120],["io","\u0418\u043E","jupiter",421700,.0041,.05,1.769138,1821.6,89319e18,"io",106.08],["europa","\u0415\u0432\u0440\u043E\u043F\u0430","jupiter",671034,.009,.47,3.551181,1560.8,47998e18,"europa",175.73],["ganymede","\u0413\u0430\u043D\u0438\u043C\u0435\u0434","jupiter",1070412,.0013,.2,7.154553,2634.1,14819e19,"ganymede",120.56],["callisto","\u041A\u0430\u043B\u043B\u0438\u0441\u0442\u043E","jupiter",1882709,.0074,.19,16.689018,2410.3,10759e19,"callisto",84.44],["mimas","\u041C\u0438\u043C\u0430\u0441","saturn",185539,.0196,1.57,.942422,198.2,375e17,"ice",10],["enceladus","\u042D\u043D\u0446\u0435\u043B\u0430\u0434","saturn",237948,.0047,.01,1.370218,252.1,108e18,"enceladus",77],["tethys","\u0422\u0435\u0444\u0438\u044F","saturn",294619,1e-4,1.12,1.887802,531.1,617e18,"ice",150],["dione","\u0414\u0438\u043E\u043D\u0430","saturn",377396,.0022,.02,2.736915,561.4,1095e18,"ice",220],["rhea","\u0420\u0435\u044F","saturn",527108,.0013,.35,4.518212,763.8,2306e18,"ice",300],["titan","\u0422\u0438\u0442\u0430\u043D","saturn",1221870,.0288,.35,15.945,2574.7,13452e19,"titan",30],["iapetus","\u042F\u043F\u0435\u0442","saturn",3560820,.0283,15.47,79.3215,734.5,1806e18,"iapetus",200],["miranda","\u041C\u0438\u0440\u0430\u043D\u0434\u0430","uranus",129390,.0013,4.23,1.413479,235.8,64e18,"ice",40],["ariel","\u0410\u0440\u0438\u044D\u043B\u044C","uranus",191020,.0012,.26,2.520379,578.9,125e19,"ice",100],["umbriel","\u0423\u043C\u0431\u0440\u0438\u044D\u043B\u044C","uranus",266e3,.0039,.13,4.144177,584.7,127e19,"rock",190],["titania","\u0422\u0438\u0442\u0430\u043D\u0438\u044F","uranus",435910,.0011,.34,8.705872,788.4,34e20,"ice",260],["oberon","\u041E\u0431\u0435\u0440\u043E\u043D","uranus",583520,.0014,.06,13.463239,761.4,308e19,"ice",330],["triton","\u0422\u0440\u0438\u0442\u043E\u043D","neptune",354759,16e-6,156.885,5.876854,1353.4,214e20,"triton",60],["charon","\u0425\u0430\u0440\u043E\u043D","pluto",19591,2e-4,.08,6.38723,606,1586e18,"ice",0]];function Kc(s,t){return sl(s,t)}var n_={mercury:"\u044D\u043A\u0437\u043E\u0441\u0444\u0435\u0440\u0430 (Na, K, O)",venus:"CO\u2082 96,5%, N\u2082 3,5%",earth:"N\u2082 78%, O\u2082 21%, Ar 0,9%",mars:"CO\u2082 95%, N\u2082 2,8%, Ar 2%",jupiter:"H\u2082 90%, He 10%, CH\u2084, NH\u2083",saturn:"H\u2082 96%, He 3%, CH\u2084",uranus:"H\u2082 83%, He 15%, CH\u2084 2,3%",neptune:"H\u2082 80%, He 19%, CH\u2084 1,5%",pluto:"N\u2082, CH\u2084, CO (\u0440\u0430\u0437\u0440\u0435\u0436\u0435\u043D\u043D\u0430\u044F)"};function Ed(){let s=new Ws({id:"sol",name:"\u0421\u043E\u043B\u043D\u0435\u0447\u043D\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430",origin:new ae}),t=new Bi({id:"sun",name:"\u0421\u043E\u043B\u043D\u0446\u0435",kind:"star",cls:"\u0416\u0451\u043B\u0442\u044B\u0439 \u043A\u0430\u0440\u043B\u0438\u043A G2V",mass:mi,radius:ri,real:!0,rot:{period:25.38*ze,pole:Kc(286.13,63.87)},star:{temp:5772,lum:Fi,spec:"G2V",color:On(5772),age:46e8},phys:{T:5772},seed:1}),e={};for(let[n,r,a,o]of Td){let[l,c,h,d,p,u]=a,[g,x,f,m,v,b]=o,y=e_[n],E=new xn({a:l*Ge,e:c,i:h*Se,node:u*Se,peri:(p-u)*Se,M0:(d-p)*Se,epoch:0,period:360/(m-v)*Xs,da:g*Ge/Xs,de:x/Xs,di:f*Se/Xs,dNode:b*Se/Xs,dPeri:(v-b)*Se/Xs}),T=new Bi({id:n,name:r,kind:n==="pluto"?"dwarf":"planet",cls:y.cls,mass:y.m,radius:y.r*Qi,orbit:E,real:!0,rot:{period:y.rot*3600,pole:Kc(y.ra,y.dec),W0:(y.W0||0)*Se},surf:{...y.surf,seed:1e3+n.length*37+n.charCodeAt(0)},atmo:y.atmo||null,clouds:y.clouds||null,rings:y.rings?{...y.rings,bands:y.rings.bands.map(([_,w,D])=>[_*Qi,w*Qi,D]),inner:y.rings.bands[0][0]*Qi,outer:y.rings.bands[y.rings.bands.length-1][1]*Qi}:null,phys:{T:y.T,P:y.P,albedo:y.A,comp:n_[n]},seed:1e3+n.charCodeAt(0)*13+n.length});t.add(T),e[n]=T}let i=new Bi({id:"moon",name:"\u041B\u0443\u043D\u0430",kind:"moon",cls:"\u0421\u043F\u0443\u0442\u043D\u0438\u043A \u0417\u0435\u043C\u043B\u0438",mass:7342e19,radius:1737.4*Qi,real:!0,orbit:new xn({a:384400*Qi,e:.0549,i:5.145*Se,node:125.0445*Se,peri:318.15*Se,M0:134.963*Se,epoch:0,period:27.321661*ze,dNode:-2*Math.PI/(18.612958*365.25*ze),dPeri:2*Math.PI/(5.997*365.25*ze)}),rot:{period:27.321661*ze,pole:Kc(269.9949,66.5392),locked:!0},surf:{kind:"terrain",preset:"moon",amp:6e3,craters:1,seed:4242},phys:{T:250,P:0,albedo:.11},seed:4242});e.earth.add(i);for(let[n,r,a,o,l,c,h,d,p,u,g]of i_){let x=e[a],f=es(x.pole.x,x.pole.y,x.pole.z),m=5e3+n.charCodeAt(0)*31+n.charCodeAt(1)*7+n.length,v=new Bi({id:n,name:r,kind:"moon",cls:`\u0421\u043F\u0443\u0442\u043D\u0438\u043A (${x.name})`,mass:p,radius:d*Qi,real:!0,orbit:new xn({a:o*Qi,e:l,i:c*Se,node:0,peri:0,M0:g*Se,epoch:0,period:h*ze,frame:f}),rot:{period:h*ze,pole:x.pole,locked:n!=="triton"||!0},surf:{kind:"terrain",preset:u,amp:Math.min(8e3,d*Qi*.012),craters:u==="io"||u==="titan"||u==="europa"?.05:u==="enceladus"?.4:.9,seed:m},atmo:u==="titan"?{H:21e3,top:4e5,rayleigh:[2e-6,26e-7,35e-7],mie:[9e-6,65e-7,3e-6],mieH:4e4,g:.75,absorb:[3e-7,16e-7,45e-7],thick:!0}:null,phys:{comp:u==="titan"?"N\u2082 95%, CH\u2084 5%":u==="io"?"SO\u2082 (\u0441\u043B\u0435\u0434\u044B)":"\u043D\u0435\u0442",T:u==="titan"?94:u==="io"||d>1e3?110:80,P:u==="titan"?1.45:0,albedo:.3},seed:m});x.add(v)}return s.setRoot(t),s}var TS=Td.map(s=>s[0]);var rt=s=>[(s>>16&255)/255,(s>>8&255)/255,(s&255)/255],s_={earth:{deep:rt(666202),shallow:rt(1929120),beach:rt(14207386),grass:rt(5208622),forest:rt(2377244),dry:rt(11048284),desert:rt(13808250),rock:rt(7234906),snow:rt(15922424),tundra:rt(8224867)},mars:{a:rt(11818542),b:rt(9059616),c:rt(13797976),dark:rt(5123618),ice:rt(15789286)},moon:{a:rt(9144967),b:rt(5921111),c:rt(12039600),dark:rt(4078908)},mercury:{a:rt(9208696),b:rt(6248528),c:rt(11774622),dark:rt(4340790)},venus:{a:rt(9067058),b:rt(6044194),c:rt(11565640),dark:rt(3875860)},io:{a:rt(14862670),b:rt(13208108),c:rt(15985840),dark:rt(3810322),red:rt(11683114)},europa:{a:rt(15260875),b:rt(12030058),c:rt(16184042),dark:rt(9067066)},ganymede:{a:rt(10129280),b:rt(5984840),c:rt(13616824),dark:rt(4011566)},callisto:{a:rt(6182219),b:rt(3945774),c:rt(12169379),dark:rt(2761760)},titan:{a:rt(8018482),b:rt(4863008),c:rt(11045466),dark:rt(1971728),liquid:rt(1314828)},ice:{a:rt(13225426),b:rt(10462378),c:rt(15659508),dark:rt(7172471)},rock:{a:rt(7103579),b:rt(4932927),c:rt(9340539),dark:rt(3157032)},enceladus:{a:rt(15922680),b:rt(14015974),c:rt(16777215),dark:rt(10466504)},iapetus:{a:rt(14209734),b:rt(10985102),c:rt(15789284),dark:rt(2760214)},triton:{a:rt(14137512),b:rt(11044984),c:rt(15786712),dark:rt(6967368)},pluto:{a:rt(13150344),b:rt(9067066),c:rt(16051942),dark:rt(4860444)},desert:{a:rt(13212250),b:rt(10119738),c:rt(14992784),dark:rt(5913122)},lava:{a:rt(2762018),b:rt(1380623),c:rt(4866106),dark:rt(657415),lava:rt(16734736)},frozen:{a:rt(14673646),b:rt(11188424),c:rt(16777215),dark:rt(7901352)}},CS=Object.keys(s_);var ll=Math.PI/4;function Ad(s,t,e,i){let n=Math.tan(t*ll),r=Math.tan(e*ll);switch(s){case 0:i[0]=1,i[1]=r,i[2]=-n;break;case 1:i[0]=-1,i[1]=r,i[2]=n;break;case 2:i[0]=n,i[1]=1,i[2]=-r;break;case 3:i[0]=n,i[1]=-1,i[2]=r;break;case 4:i[0]=n,i[1]=r,i[2]=1;break;default:i[0]=-n,i[1]=r,i[2]=-1;break}let a=Math.hypot(i[0],i[1],i[2]);return i[0]/=a,i[1]/=a,i[2]/=a,i}function Rd(s,t,e,i){let n=Math.abs(s),r=Math.abs(t),a=Math.abs(e),o,l,c;return n>=r&&n>=a?s>0?(o=0,l=-e/s,c=t/s):(o=1,l=e/-s,c=t/-s):r>=a?t>0?(o=2,l=s/t,c=-e/t):(o=3,l=s/-t,c=e/-t):e>0?(o=4,l=s/e,c=t/e):(o=5,l=-s/-e,c=t/-e),i.face=o,i.u=Math.atan(l)/ll,i.v=Math.atan(c)/ll,i}function Cd(s,t){let e=[],i=(o,l)=>l*(s+1)+o;for(let o=0;o<s;o++)for(let l=0;l<s;l++){let c=i(l,o),h=i(l+1,o),d=i(l,o+1),p=i(l+1,o+1);l+o&1?e.push(c,h,p,c,p,d):e.push(c,h,d,h,p,d)}let n=(s+1)*(s+1),r=[];for(let o=0;o<s;o++)r.push(i(o,0));for(let o=0;o<s;o++)r.push(i(s,o));for(let o=s;o>0;o--)r.push(i(o,s));for(let o=s;o>0;o--)r.push(i(0,o));let a=r.length;for(let o=0;o<a;o++){let l=r[o],c=r[(o+1)%a],h=n+o,d=n+(o+1)%a;e.push(l,h,c,c,h,d)}if(t)for(let o=0;o<e.length;o+=3){let l=e[o+1];e[o+1]=e[o+2],e[o+2]=l}return new Uint32Array(e)}var zi=null;function r_(){if(zi)return zi;let s=256,t=(o,l,c,h)=>(o=(o%c+c)%c,l=(l%c+c)%c,(is(o*7919+l*104729+h*1299709)&65535)/65535),e=(o,l,c,h)=>{let d=Math.floor(o),p=Math.floor(l),u=o-d,g=l-p,x=u*u*(3-2*u),f=g*g*(3-2*g),m=t(d,p,c,h),v=t(d+1,p,c,h),b=t(d,p+1,c,h),y=t(d+1,p+1,c,h);return m+(v-m)*x+(b+(y-b)*x-(m+(v-m)*x))*f},i=(o,l,c)=>{let h=0,d=.5,p=0;for(let u=0;u<5;u++){let g=8<<u;h+=d*e(o*g,l*g,g,c+u),p+=d,d*=.55}return h/p},n=new Float32Array(s*s),r=new Float32Array(s*s);for(let o=0;o<s;o++)for(let l=0;l<s;l++)n[o*s+l]=i(l/s,o/s,11),r[o*s+l]=i(l/s,o/s,97);let a=new Uint8Array(s*s*4);for(let o=0;o<s;o++)for(let l=0;l<s;l++){let c=o*s+l,h=n[o*s+(l+1)%s]-n[o*s+(l+s-1)%s],d=n[(o+1)%s*s+l]-n[(o+s-1)%s*s+l];a[c*4]=n[c]*255,a[c*4+1]=Math.max(0,Math.min(255,128+h*900)),a[c*4+2]=Math.max(0,Math.min(255,128+d*900)),a[c*4+3]=r[c]*255}return zi=new Cn(a,s,s,je),zi.wrapS=zi.wrapT=ws,zi.magFilter=re,zi.minFilter=Ni,zi.generateMipmaps=!0,zi.anisotropy=4,zi.needsUpdate=!0,zi}var jc=`
uniform vec4 uOcc[4]; uniform int uNOcc; uniform vec4 uSunV; // xyz \u2014 \u043F\u043E\u0437\u0438\u0446\u0438\u044F \u0421\u043E\u043B\u043D\u0446\u0430 \u0432 \u0432\u0438\u0434\u043E\u0432\u044B\u0445 \u043A\u043E\u043E\u0440\u0434., w \u2014 \u0440\u0430\u0434\u0438\u0443\u0441
float eclipse(vec3 P) {
  float sh = 1.0;
  vec3 ts = uSunV.xyz - P; float ds = length(ts); vec3 ns = ts / ds; float as = uSunV.w / ds;
  for (int i = 0; i < 4; i++) {
    if (i >= uNOcc) break;
    vec3 to = uOcc[i].xyz - P; float dO = length(to);
    if (dO > ds || dO < uOcc[i].w) continue;
    float ao = uOcc[i].w / dO;
    float sep = acos(clamp(dot(to / dO, ns), -1.0, 1.0));
    float ov = clamp((as + ao - sep) / (2.0 * min(as, ao) + 1e-9), 0.0, 1.0);
    ov = ov * ov * (3.0 - 2.0 * ov);
    sh *= 1.0 - ov * min(1.0, (ao * ao) / (as * as));
  }
  return sh;
}
`,a_=`
${$i}
in vec4 tcol; in vec2 taux; in vec3 dpos;
out vec3 vCol; out float vWater; out float vEmis; out float vDepth; out vec3 vN; out vec3 vNv; out vec3 vView; out vec3 vD;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vView = mv.xyz;
  vN = normal;
  vNv = normalize(normalMatrix * normal);
  vCol = tcol.rgb; vWater = tcol.a; vEmis = taux.x; vDepth = taux.y;
  vD = dpos;
  ${Ki}
}`,o_=`
precision highp float;
${Zi}
uniform vec3 uSunDirV; uniform vec3 uSunCol; uniform sampler2D tDetail; uniform float uTime; uniform vec3 uSkyCol;
uniform float uAirless; uniform vec3 uLavaCol; uniform float uAmbient; uniform float uDetail;
${jc}
in vec3 vCol; in float vWater; in float vEmis; in float vDepth; in vec3 vN; in vec3 vNv; in vec3 vView; in vec3 vD;
out vec4 fragColor;
vec4 tri(vec3 p, vec3 w, float s) {
  return texture(tDetail, p.yz / s) * w.x + texture(tDetail, p.xz / s) * w.y + texture(tDetail, p.xy / s) * w.z;
}
void main() {
  float dist = length(vView);
  vec3 V = -vView / dist;
  vec3 N = normalize(vNv);
  vec3 col = vCol;
  vec3 w = abs(normalize(vN)); w = pow(w, vec3(4.0)); w /= (w.x + w.y + w.z);
  // \u0434\u0435\u0442\u0430\u043B\u0438 \u043D\u0430 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u0438\u0445 \u043C\u0430\u0441\u0448\u0442\u0430\u0431\u0430\u0445 (\u0437\u0430\u0442\u0443\u0445\u0430\u044E\u0442 \u0441 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435\u043C)
  float dsum = 0.0; vec2 grad = vec2(0.0);
  if (uDetail > 0.0) {
    float s1 = 2048.0, s2 = 256.0, s3 = 32.0, s4 = 4.0;
    float f1 = 1.0 - smoothstep(s1 * 20.0, s1 * 60.0, dist);
    float f2 = 1.0 - smoothstep(s2 * 20.0, s2 * 60.0, dist);
    float f3 = 1.0 - smoothstep(s3 * 20.0, s3 * 60.0, dist);
    float f4 = 1.0 - smoothstep(s4 * 25.0, s4 * 70.0, dist);
    if (f1 > 0.0) { vec4 t = tri(vD, w, s1); dsum += (t.r - 0.5) * f1 * 0.8; grad += (t.gb - 0.5) * f1 * 0.4; col *= 1.0 + (t.a - 0.5) * 0.25 * f1; }
    if (f2 > 0.0) { vec4 t = tri(vD, w, s2); dsum += (t.r - 0.5) * f2 * 0.6; grad += (t.gb - 0.5) * f2 * 0.6; }
    if (f3 > 0.0) { vec4 t = tri(vD, w, s3); dsum += (t.r - 0.5) * f3 * 0.5; grad += (t.gb - 0.5) * f3 * 0.8; col *= 1.0 + (t.a - 0.5) * 0.3 * f3; }
    if (f4 > 0.0) { vec4 t = tri(vD, w, s4); dsum += (t.r - 0.5) * f4 * 0.4; grad += (t.gb - 0.5) * f4 * 0.9; }
    col *= 1.0 + dsum * 0.45 * uDetail;
  }
  vec3 L = normalize(uSunDirV);
  float sh = eclipse(vView);
  vec3 lit;
  if (vWater > 0.5) {
    // \u0432\u043E\u0434\u0430: \u0432\u043E\u043B\u043D\u044B, \u0444\u0440\u0435\u043D\u0435\u043B\u044C, \u0431\u043B\u0438\u043A
    vec3 p = vD * 0.02;
    vec2 g1 = texture(tDetail, p.xz + vec2(uTime * 0.004, uTime * 0.003)).gb - 0.5;
    vec2 g2 = texture(tDetail, p.zy * 1.7 - vec2(uTime * 0.003, -uTime * 0.005)).gb - 0.5;
    float wf = 1.0 - smoothstep(2000.0, 30000.0, dist);
    vec3 Nw = normalize(N + (vec3(g1.x + g2.x, 0.0, g1.y + g2.y) * 0.5) * wf * 0.6);
    float NdL = max(dot(Nw, L), 0.0);
    vec3 H = normalize(L + V);
    float fres = 0.02 + 0.98 * pow(1.0 - max(dot(Nw, V), 0.0), 5.0);
    float rough = mix(0.08, 0.35, smoothstep(1e4, 5e6, dist));
    float a2 = rough * rough;
    float NdH = max(dot(Nw, H), 0.0);
    float D = a2 / (3.14159 * pow(NdH * NdH * (a2 - 1.0) + 1.0, 2.0));
    float spec = D * fres * NdL * 0.25;
    lit = col * NdL * 0.9 * (1.0 - fres) + uSkyCol * fres * smoothstep(-0.1, 0.3, dot(N, L)) + vec3(spec);
    lit *= uSunCol * sh;
  } else {
    vec3 Nd = normalize(N + vec3(grad.x, 0.0, grad.y) * 0.0 + (vNv * 0.0));
    // \u0432\u043E\u0437\u043C\u0443\u0449\u0435\u043D\u0438\u0435 \u043D\u043E\u0440\u043C\u0430\u043B\u0438 \u0434\u0435\u0442\u0430\u043B\u044F\u043C\u0438 \u0432 \u043A\u0430\u0441\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0439 \u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u0438
    vec3 T = normalize(cross(abs(N.y) < 0.95 ? vec3(0, 1, 0) : vec3(1, 0, 0), N));
    vec3 B = cross(N, T);
    Nd = normalize(N + (T * grad.x + B * grad.y) * 0.9 * uDetail);
    float mu0 = max(dot(Nd, L), 0.0), mu = max(dot(Nd, V), 0.0);
    float lam = mu0;
    float ls = 2.0 * mu0 / (mu0 + mu + 1e-4);
    float brdf = mix(lam, mix(lam, ls, 0.65), uAirless);
    lit = col * uSunCol * brdf * sh;
  }
  lit += col * uAmbient;
  if (vEmis > 0.0) {
    float fl = 0.85 + 0.15 * sin(uTime * 2.0 + vD.x * 0.01 + vD.z * 0.013);
    lit += uLavaCol * vEmis * vEmis * 2.5 * fl;
  }
  fragColor = vec4(lit, 1.0);
  ${Ji}
}`;function Pd(s){let t=s.surf.preset==="io"?new kt(1,.45,.12):new kt(1,.32,.06);return new ce({vertexShader:a_,fragmentShader:o_,glslVersion:we,uniforms:{uSunDirV:{value:new U(0,0,1)},uSunCol:{value:new U(1,1,1)},tDetail:{value:r_()},uTime:{value:0},uSkyCol:{value:new U(.3,.5,.9)},uAirless:{value:s.atmo?0:1},uLavaCol:{value:t},uAmbient:{value:.0015},uDetail:{value:1},uOcc:{value:[new qt,new qt,new qt,new qt]},uNOcc:{value:0},uSunV:{value:new qt(0,0,-1e12,7e8)}}})}var l_=`
${$i}
out vec3 vP; out vec3 vNv; out vec3 vView;
void main() {
  vP = position;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vView = mv.xyz;
  vNv = normalize(normalMatrix * normal);
  ${Ki}
}`,c_=`
precision highp float;
${Zi}
${zs}
${jc}
uniform vec3 uCols[5]; uniform float uBandFreq; uniform float uTurb; uniform float uContrast; uniform float uTime; uniform float uSeed;
uniform vec4 uSpots[3]; uniform vec3 uSpotCol; uniform vec3 uSunDirV; uniform vec3 uSunDirP; uniform vec3 uSunCol;
uniform sampler2D tRing; uniform vec2 uRing; uniform float uHasRing; uniform float uEmis; uniform vec3 uEmisCol; uniform float uFlat;
in vec3 vP; in vec3 vNv; in vec3 vView; out vec4 fragColor;
vec3 pal(float t) {
  t = clamp(t, 0.0, 1.0) * 4.0;
  if (t < 1.0) return mix(uCols[0], uCols[1], t);
  if (t < 2.0) return mix(uCols[1], uCols[2], t - 1.0);
  if (t < 3.0) return mix(uCols[2], uCols[3], t - 2.0);
  return mix(uCols[3], uCols[4], t - 3.0);
}
void main() {
  vec3 d = normalize(vP * vec3(1.0, 1.0 / (1.0 - uFlat), 1.0));
  float lat = asin(clamp(d.y, -1.0, 1.0));
  float lon = atan(d.z, d.x);
  // \u0434\u0438\u0444\u0444\u0435\u0440\u0435\u043D\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0435 \u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043F\u043E\u043B\u043E\u0441
  float jet = sin(lat * uBandFreq) * 0.04;
  float lon2 = lon + uTime * jet;
  vec3 q = vec3(cos(lat) * cos(lon2), sin(lat), cos(lat) * sin(lon2));
  vec3 sq = q + vec3(uSeed);
  float w1 = fbm3(sq * vec3(2.0, 5.0, 2.0), 4);
  float w2 = fbm3(sq * vec3(6.0, 24.0, 6.0) + w1 * 1.5, 4);
  float b = lat * uBandFreq + (w1 * 1.2 + w2 * 0.35) * uTurb;
  float band = 0.5 + 0.5 * sin(b) * uContrast + 0.18 * sin(b * 2.7 + 1.3) * uContrast;
  float det = fbm3(sq * 14.0 + vec3(w2 * 2.0), 3);
  band += det * 0.12 * uTurb;
  vec3 col = pal(band);
  // \u043F\u043E\u043B\u044F\u0440\u043D\u044B\u0435 \u043E\u0431\u043B\u0430\u0441\u0442\u0438
  col = mix(col, uCols[4] * 0.85, smoothstep(0.65, 1.0, abs(d.y)) * 0.5);
  // \u0432\u0438\u0445\u0440\u0438
  for (int i = 0; i < 3; i++) {
    vec4 s = uSpots[i];
    if (s.z <= 0.0) continue;
    float slon = s.y + uTime * sin(s.x * uBandFreq) * 0.04;
    vec3 c = vec3(cos(s.x) * cos(slon), sin(s.x), cos(s.x) * sin(slon));
    vec3 o = d - c;
    float dl = length(o * vec3(1.0, 1.6, 1.0)) / s.z;
    if (dl < 1.5) {
      float sw = fbm3((d + vec3(uSeed)) * 30.0 + vec3(dl * 3.0), 3) * 0.2;
      float m = (1.0 - smoothstep(0.4, 1.0, dl + sw));
      col = mix(col, uSpotCol * (0.85 + 0.3 * (1.0 - smoothstep(0.0, 0.6, dl))), m * s.w);
    }
  }
  vec3 N = normalize(vNv);
  vec3 L = normalize(uSunDirV);
  vec3 V = -normalize(vView);
  float mu0 = dot(N, L);
  float lit = max(mu0, 0.0);
  // \u043C\u044F\u0433\u043A\u0438\u0439 \u0442\u0435\u0440\u043C\u0438\u043D\u0430\u0442\u043E\u0440 \u0438 \u043F\u043E\u0442\u0435\u043C\u043D\u0435\u043D\u0438\u0435 \u043A \u043A\u0440\u0430\u044E
  lit = smoothstep(-0.05, 0.25, mu0) * mix(1.0, lit, 0.7);
  float limb = pow(max(dot(N, V), 0.0), 0.25);
  float sh = eclipse(vView);
  // \u0442\u0435\u043D\u044C \u043A\u043E\u043B\u0435\u0446
  if (uHasRing > 0.5 && abs(uSunDirP.y) > 1e-4) {
    float t = -vP.y / uSunDirP.y;
    if (t > 0.0) {
      vec3 h = vP + uSunDirP * t;
      float r = length(h.xz);
      float u = (r - uRing.x) / (uRing.y - uRing.x);
      if (u > 0.0 && u < 1.0) sh *= 1.0 - texture(tRing, vec2(u, 0.5)).a * 0.92;
    }
  }
  vec3 c = col * uSunCol * lit * limb * sh + col * 0.0012;
  c += uEmisCol * uEmis * (0.6 + 0.4 * band) * (0.5 + 0.5 * limb);
  fragColor = vec4(c, 1.0);
  ${Ji}
}`,Qc=s=>new U((s>>16&255)/255,(s>>8&255)/255,(s&255)/255),Id={jupiter:{cols:[7227955,11042910,14271653,15920092,10132120],freq:22,turb:1,contrast:1,spots:[[-22,1.2,.11,1],[33,-2,.03,.8],[-40,2.5,.025,.7]],spot:12610116,flat:.0649},saturn:{cols:[11045984,12888184,14469276,15260856,11577488],freq:26,turb:.45,contrast:.55,spots:[],spot:16777215,flat:.098},uranus:{cols:[9224392,10473686,11196638,12116196,10933466],freq:14,turb:.15,contrast:.2,spots:[],spot:16777215,flat:.023},neptune:{cols:[2771610,3430840,4878540,6982360,3824304],freq:16,turb:.5,contrast:.45,spots:[[-20,.5,.06,.9],[-45,2,.025,.9]],spot:1582682,flat:.017}};function Ld(s,t,e){let i=new Re(s),n;t>1100?n=[2759188,4860446,6961702,9062954,3810336]:t>400?n=[5925514,8030888,10135744,12634328,6978200]:t>150?n=i.chance(.5)?[7227955,11042910,14271653,15920092,10132120]:[8413242,11571304,14205080,15524036,10522744]:t>90?n=[11045984,12888184,14469276,15260856,11577488]:n=i.chance(.5)?[2771610,3430840,4878540,6982360,3824304]:[9224392,10473686,11196638,12116196,10933466];let r=l=>{let c=Qc(l),h=i.range(.85,1.12),d=i.range(-.05,.05);return[Math.min(1,c.x*h+d),Math.min(1,c.y*h),Math.min(1,c.z*h-d)]},a=[],o=i.int(0,3);for(let l=0;l<o;l++)a.push([i.range(-55,55),i.range(-3,3),i.range(.02,.12),i.range(.5,1)]);return{cols:n.map(r),freq:i.range(12,30),turb:t>1100?.3:i.range(.3,1.1),contrast:i.range(.3,1),spots:a,spot:i.pick([12610116,15788248,2767466,9067066]),flat:Math.min(.12,.02+.08*i.next()/Math.max(.3,e)),emis:t>1e3?Math.min(1,(t-1e3)/1500):0}}function Dd(s,t){let e=s.surf,i=e.gas||Id[e.preset]||Id.jupiter,n=i.cols.map(o=>Array.isArray(o)?new U(o[0],o[1],o[2]):Qc(o)),r=[0,1,2].map(o=>{let l=i.spots[o];return l?new qt(l[0]*Math.PI/180,l[1],l[2],l[3]):new qt(0,0,0,0)}),a=Array.isArray(i.spot)?new U(...i.spot):Qc(i.spot);return new ce({vertexShader:l_,fragmentShader:c_,glslVersion:we,uniforms:{uCols:{value:n},uBandFreq:{value:i.freq},uTurb:{value:i.turb},uContrast:{value:i.contrast},uTime:{value:0},uSeed:{value:s.seed%1e3*.137},uSpots:{value:r},uSpotCol:{value:a},uSunDirV:{value:new U(0,0,1)},uSunDirP:{value:new U(0,0,1)},uSunCol:{value:new U(1,1,1)},tRing:{value:t||null},uRing:{value:new Vt(1,2)},uHasRing:{value:t?1:0},uEmis:{value:i.emis||0},uEmisCol:{value:new U(.9,.25,.08)},uFlat:{value:i.flat||0},uOcc:{value:[new qt,new qt,new qt,new qt]},uNOcc:{value:0},uSunV:{value:new qt(0,0,-1e12,7e8)}}})}function Nd(s,t){let i=new Uint8Array(4096),n=new Re(s.seed||3),r=s.inner,a=s.outer,o=[];for(let h=0;h<40;h++)o.push([n.range(20,400),n.range(0,6.28),n.range(.05,.3)]);let l=s.color||[.8,.75,.65];for(let h=0;h<1024;h++){let d=r+(a-r)*(h+.5)/1024,p=0;for(let[f,m,v]of s.bands)d>=f&&d<=m&&(p=Math.max(p,v));let u=h/1024,g=1;for(let[f,m,v]of o)g+=Math.sin(u*f+m)*v/4;p*=Math.max(0,Math.min(1.2,g)),p=Math.min(1,p);let x=.85+.25*Math.sin(u*37+1)*Math.sin(u*11);i[h*4]=Math.min(255,l[0]*x*255),i[h*4+1]=Math.min(255,l[1]*x*255),i[h*4+2]=Math.min(255,l[2]*x*255),i[h*4+3]=p*255}let c=new Cn(i,1024,1,je);return c.magFilter=re,c.minFilter=re,c.needsUpdate=!0,c.wrapS=Si,c}var h_=`
${$i}
out vec3 vL; out vec3 vView;
void main() {
  vL = position;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vView = mv.xyz;
  ${Ki}
}`,u_=`
precision highp float;
${Zi}
uniform sampler2D tRing; uniform vec2 uRing; uniform vec3 uSunDirP; uniform vec3 uCamP; uniform vec3 uSunCol; uniform float uR; uniform float uFlat;
in vec3 vL; in vec3 vView; out vec4 fragColor;
void main() {
  float r = length(vL.xz);
  float u = (r - uRing.x) / (uRing.y - uRing.x);
  if (u < 0.0 || u > 1.0) discard;
  vec4 t = texture(tRing, vec2(u, 0.5));
  if (t.a < 0.01) discard;
  vec3 V = normalize(uCamP - vL);
  vec3 S = normalize(uSunDirP);
  float mu0 = abs(S.y), mu = abs(V.y);
  float same = sign(S.y) * sign(V.y);
  float b;
  if (same > 0.0) b = 2.0 * mu0 / (mu0 + mu + 1e-3) * 0.6 + 0.15;
  else {
    float ph = pow(max(dot(-V, S), 0.0), 6.0);
    b = (1.0 - t.a) * 1.6 * (0.25 + ph * 2.0) + 0.05;
  }
  // \u0442\u0435\u043D\u044C \u043F\u043B\u0430\u043D\u0435\u0442\u044B
  vec3 p = vL * vec3(1.0, 1.0 / (1.0 - uFlat), 1.0);
  vec3 s2 = normalize(S * vec3(1.0, 1.0 / (1.0 - uFlat), 1.0));
  float bb = dot(p, s2), cc = dot(p, p) - uR * uR;
  float disc = bb * bb - cc;
  float sh = 1.0;
  if (disc > 0.0 && -bb - sqrt(disc) > 0.0) sh = 0.0;
  else if (bb < 0.0) { float dmin = sqrt(max(cc - bb * bb + uR * uR, 0.0)); sh = smoothstep(uR * 0.98, uR * 1.02, dmin); }
  vec3 c = t.rgb * uSunCol * b * sh + t.rgb * 0.001;
  fragColor = vec4(c, t.a * 0.95);
  ${Ji}
}`;function Ud(s,t,e,i,n){return new ce({vertexShader:h_,fragmentShader:u_,glslVersion:we,uniforms:{tRing:{value:s},uRing:{value:new Vt(t,e)},uSunDirP:{value:new U(1,0,0)},uCamP:{value:new U},uSunCol:{value:new U(1,1,1)},uR:{value:i},uFlat:{value:n||0}},transparent:!0,depthWrite:!1,side:wi})}var d_=`
${$i}
out vec3 vP; out vec3 vNv; out vec3 vView;
void main() {
  vP = position;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vView = mv.xyz;
  vNv = normalize(normalMatrix * normal);
  ${Ki}
}`,f_=`
precision highp float;
${Zi}
${zs}
uniform vec3 uCol; uniform float uI; uniform float uTime; uniform float uSeed; uniform float uGran; uniform float uSpots;
in vec3 vP; in vec3 vNv; in vec3 vView; out vec4 fragColor;
void main() {
  vec3 d = normalize(vP);
  vec3 N = normalize(vNv); vec3 V = -normalize(vView);
  float mu = max(dot(N, V), 0.0);
  float limb = 1.0 - 0.6 * (1.0 - mu) - 0.15 * (1.0 - mu) * (1.0 - mu);
  vec3 q = d * uGran + vec3(uSeed);
  float g = gnoise(q + vec3(0.0, uTime * 0.02, 0.0)) * 0.6 + gnoise(q * 2.3 - vec3(uTime * 0.03)) * 0.4;
  float cells = 0.85 + 0.15 * g;
  float sp = fbm3(d * 3.0 + vec3(uSeed * 2.0, uTime * 0.001, 0.0), 4);
  float spots = 1.0 - smoothstep(0.32, 0.42, sp) * uSpots * (1.0 - smoothstep(0.2, 0.75, abs(d.y)));
  float fac = fbm3(d * 6.0 + vec3(uSeed), 3);
  float bright = 1.0 + smoothstep(0.25, 0.4, fac) * 0.15;
  vec3 c = uCol * uI * limb * cells * spots * bright;
  fragColor = vec4(c, 1.0);
  ${Ji}
}`;function Fd(s){let t=s.star.color;return new ce({vertexShader:d_,fragmentShader:f_,glslVersion:we,uniforms:{uCol:{value:new U(t[0],t[1],t[2])},uI:{value:30},uTime:{value:0},uSeed:{value:s.seed%997*.31},uGran:{value:s.kind==="star"?Math.min(160,40+s.radius/1e7):10},uSpots:{value:s.star.temp<7e3&&s.kind==="star"?.6:0}}})}var p_=`
${$i}
uniform float uSize; out vec2 vUv;
void main() {
  vUv = position.xy;
  vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  mv.xy += position.xy * uSize;
  ${Ki}
}`,m_=`
precision highp float;
${Zi}
${zs}
uniform vec3 uCol; uniform float uI; uniform float uCore; uniform float uRays; uniform float uTime; uniform float uSeed;
in vec2 vUv; out vec4 fragColor;
void main() {
  float r = length(vUv);
  if (r > 1.0) discard;
  float a = atan(vUv.y, vUv.x);
  float x = max(r - uCore, 0.0) / max(1.0 - uCore, 1e-3);
  float g = exp(-x * 9.0) * 0.6 + exp(-x * 30.0) * 1.2 + pow(1.0 - x, 6.0) * 0.08;
  float rays = 0.0;
  if (uRays > 0.0) {
    float n = gnoise(vec3(a * 6.0, uSeed, uTime * 0.05)) * 0.5 + gnoise(vec3(a * 17.0, uSeed + 3.0, uTime * 0.08)) * 0.5;
    rays = pow(max(n, 0.0), 2.0) * exp(-x * 5.0) * uRays;
    float spikes = pow(abs(cos(a * 2.0)), 400.0) + pow(abs(sin(a * 2.0)), 400.0);
    rays += spikes * exp(-x * 4.0) * 0.6 * uRays;
  }
  float I = (g + rays) * uI * (1.0 - smoothstep(0.85, 1.0, r));
  if (r < uCore) I = uI * 1.5;
  fragColor = vec4(uCol * I, 1.0);
  ${Ji}
}`,g_=new Yn(2,2);function Od(s){let t=new ce({vertexShader:p_,fragmentShader:m_,glslVersion:we,uniforms:{uSize:{value:1},uCol:{value:new U(s[0],s[1],s[2])},uI:{value:1},uCore:{value:0},uRays:{value:1},uTime:{value:0},uSeed:{value:Math.random()*10}},blending:si,transparent:!0,depthWrite:!1}),e=new Me(g_,t);return e.frustumCulled=!1,e.renderOrder=10,e}var _n=Math.PI*2,th=(s,t)=>Math.sqrt(2*Pr*s/(t*Ir));function zd(s,t,e){let i=Math.min(Math.PI,Math.abs(s.normal()*t)),n=s.range(0,_n),r=e||{x:0,y:1,z:0},a=es(r.x,r.y,r.z),o=Math.sin(i)*Math.cos(n),l=Math.cos(i),c=Math.sin(i)*Math.sin(n);return{x:a[0]*o+a[1]*l+a[2]*c,y:a[3]*o+a[4]*l+a[5]*c,z:a[6]*o+a[7]*l+a[8]*c,tilt:i}}function x_(s){let t=s.phys,e=as(s),i=new Re(s.seed^22295),n=25*ze;t.kind==="whitedwarf"?n=i.range(.5,30)*3600:t.kind==="neutron"?n=t.spin||1:t.kind==="blackhole"?n=1:t.stage==="giant"||t.stage==="rsg"?n=i.range(1,20)*Hs:t.temp>7e3?n=i.range(.5,3)*ze:n=i.range(10,45)*ze;let r=zd(i,1),a=new Bi({id:s.id+"/*",name:Qe(s),kind:t.kind==="star"?"star":t.kind,cls:`${e.cls}${e.spec&&e.spec!=="BH"?" "+e.spec:""}`,mass:t.mass*mi,radius:Math.max(t.radius*ri,1),rot:{period:n,pole:r},star:{temp:t.temp,lum:t.lum*Fi,spec:e.spec,color:s.col,age:t.age,pulsar:t.pulsar,stage:t.stage},phys:{T:t.temp},seed:s.seed});return t.kind==="blackhole"&&(a.bh={disk:i.chance(.85),diskIn:3,diskOut:i.range(12,30),accretion:i.range(.3,1),spinDir:i.chance(.5)?1:-1}),a}function kd(s){let t=s.phys,e=new Re(s.seed^12648430),i=new Ws({id:s.id,name:`\u0421\u0438\u0441\u0442\u0435\u043C\u0430 ${Qe(s)}`,origin:Gs(s),ref:s}),n=x_(s);i.setRoot(n);let r=t.mass0||t.mass,a=.85;if(t.kind==="neutron"?a=.06:t.kind==="blackhole"?a=.04:t.kind==="whitedwarf"?a=.4:r>8&&(a=.25),!e.chance(a))return i.register(n),Bd(i);let o=rs(Math.min(r,60)),l=Math.max(t.lum,1e-6),c=t.mass,h=Math.pow(10,e.normal()*.2)*(s.gal&&s.phys.age>9e9?.5:1),d=.012*Math.min(r,8)*Math.pow(10,e.normal()*.35),p=2.7*Math.sqrt(o),u=Math.max(.015,Math.sqrt(o)*e.logUniform(.03,.5)),g=35*Math.cbrt(Math.min(r,8))*e.range(.6,1.4),x=70*(d/.012)*h,f=[],m=u,v=0;for(;m<g&&f.length<11;){let C=m>p,I=x*Math.pow(m,-1.5)*(C?3.5:1),N=.1*Math.pow(I/70,1.5)*Math.pow(m,3)/Math.sqrt(Math.max(.08,c)),G=Math.pow(m/5,2.5)*3e6/Math.max(.3,I/30),R=Math.min(1,6e6/G),B=N*(C?e.range(2,6)*(.3+.7*R):e.range(3,14)*(1+.6/(m+.05)));B=Math.max(.01,B*Math.pow(10,e.normal()*.25));let k="rocky",O=B,Q,W=e.range(.18,.42),$=0;Q=C?e.range(.15,.5):Math.pow(10,e.range(-5,-1.7));let tt=6*e.range(.7,1.5),nt=e.next()<Math.exp(-v*.5)*Math.min(1,d/.005);if(B>tt&&C&&nt&&R>.15){k="gas";let ft=Math.exp(e.range(Math.log(30),Math.log(1500)))*Math.min(2,d/.012)*Math.sqrt(Math.min(r,4));O=B+ft,v++}else B>2&&C?(k="icegiant",$=e.range(.05,.2),O=B*(1+$*1.5)):B>3&&!C&&e.chance(.45)&&(k="subnep",$=e.range(.005,.05),O=B*(1+$));f.push({a:m,Mp:O,kind:k,wmf:Q,cmf:W,env:$,formed:m});let vt=O*Qn/(c*mi),X=(k==="gas"?e.range(9,14):e.range(14,26))*Math.cbrt(2*vt/3);m*=Math.max(1.3,1+X)*e.range(1.05,1.6)}let b=f.findIndex(C=>C.kind==="gas");if(b>=0&&e.chance(.12*Math.min(2,d/.012))){let C=f[b];C.a=e.range(.025,.09)*Math.max(.6,Math.sqrt(o)*.8),C.migrated=!0;for(let I=b-1;I>=0;I--)f.splice(I,1)}let y=v>=2&&e.chance(.35);f.sort((C,I)=>C.a-I.a);let E=t.radius*ri/Ge,T=t.stage==="giant"||t.stage==="rsg"||t.kind==="whitedwarf"||t.kind==="neutron"||t.kind==="blackhole"?Math.max(E*1.5,t.kind==="star"?0:1.5):E*3,_=f.filter(C=>C.a>T);if(t.kind==="whitedwarf"||t.kind==="neutron")for(let C of _)C.a*=r/Math.max(.5,t.mass)*.5+.5;let w=0,D=Qe(s);for(let C of _){let I=__(C,w,D,s,n,e,l,y,p);n.add(I),w++}return i.register(n),i.bodies=[...new Set(i.bodies)],Bd(i)}function Bd(s){return s.bodies=[...new Set(s.bodies)],s.update(0),s}function __(s,t,e,i,n,r,a,o,l){let c=i.phys,h=n.mass,d=s.a*Ge,p=o&&s.kind!=="rocky"?Math.min(.6,Math.abs(r.normal()*.2)):Math.min(.3,Math.abs(r.normal()*.035)),u=Math.abs(r.normal()*1.5)*Se,g=_n*Math.sqrt(d*d*d/(Ei*h)),x=new xn({a:d,e:p,i:u,node:r.range(0,_n),peri:r.range(0,_n),M0:r.range(0,_n),epoch:0,period:g}),f=s.Mp*Qn,m;if(s.kind==="gas"){let yt=f/ts;m=od*Math.max(.75,Math.min(1.12,.96+.13*Math.log10(yt)))}else s.kind==="icegiant"?m=Fn*3.9*Math.pow(s.Mp/17,.28)*(1+s.env):s.kind==="subnep"?m=Fn*(1.07-.21*s.cmf)*Math.pow(s.Mp,1/3.7)*(1+1.6*Math.pow(s.env,.45)):m=Fn*(1.07-.21*s.cmf)*Math.pow(s.Mp,1/3.7)*(1+.5*Math.min(.5,s.wmf));let v=Math.max(c.temp,100),b=c.radius*ri,y=a,E=s.kind==="gas"?.4:(s.kind==="icegiant",.3),T=278.6*Math.pow(y,.25)/Math.sqrt(s.a),_=T*Math.pow(1-E,.25);s.kind==="gas"&&_>1e3&&(m*=1+.35*Math.min(1,(_-1e3)/1e3));let w=Ei*f/(m*m),D=Math.sqrt(2*Ei*f/m),C=.5*Math.cbrt(h/mi)*Math.pow(Math.max(c.age||4e9,1e8)/45e8,1/6)*Math.pow(s.Mp,-.08),I=s.a<C&&s.kind!=="gas",N=I?g:(s.kind==="gas"||s.kind==="icegiant"?r.range(8,18)*3600:Math.exp(r.range(Math.log(10),Math.log(80)))*3600)*(r.chance(.1)?-1:1),G=I?{x:0,y:1,z:0}:zd(r,.45),R=`${e} ${Sd(t)}`,B=(i.seed^t*2654435761)>>>0,k={id:`${i.id}/${t}`,name:R,kind:"planet",mass:f,radius:m,orbit:x,rot:{period:N,pole:G},seed:B},O,Q,W=null,$=null,tt=null,nt=0,vt=_,X="";if(s.kind==="gas"||s.kind==="icegiant"||s.kind==="subnep"){let yt=f/ts;s.kind==="gas"?O=_>1e3?"\u0413\u043E\u0440\u044F\u0447\u0438\u0439 \u044E\u043F\u0438\u0442\u0435\u0440":_>400?"\u0422\u0451\u043F\u043B\u044B\u0439 \u0433\u0430\u0437\u043E\u0432\u044B\u0439 \u0433\u0438\u0433\u0430\u043D\u0442":"\u0413\u0430\u0437\u043E\u0432\u044B\u0439 \u0433\u0438\u0433\u0430\u043D\u0442":s.kind==="icegiant"?O="\u041B\u0435\u0434\u044F\u043D\u043E\u0439 \u0433\u0438\u0433\u0430\u043D\u0442":O="\u041C\u0438\u043D\u0438-\u043D\u0435\u043F\u0442\u0443\u043D",Q={kind:"gas",preset:"proc",gas:Ld(B,_,s.kind==="gas"?yt:.08)};let pt=Pr*Math.max(_,60)/(2.3*Ir*w),Nt=_>400?[1e-6,15e-7,22e-7]:[12e-7,24e-7,5e-6];W={H:pt,top:pt*14,rayleigh:Nt,mie:[15e-7,15e-7,15e-7],mieH:pt*.8,g:.7,absorb:s.kind!=="gas"||_<90?[3e-6,4e-7,1e-7]:[0,0,0]},X="H\u2082, He"+(_<150?", CH\u2084":"")+(_<200&&s.kind==="gas"?", NH\u2083":"");let Kt=s.kind==="gas"?_<200?.45:.15:.25;if(r.chance(Kt)){let Tt=m*r.range(1.15,1.5),Wt=m*r.range(1.9,2.4),jt=[],Mt=Tt;for(;Mt<Wt;){let he=(Wt-Tt)*r.range(.04,.3);jt.push([Mt,Math.min(Wt,Mt+he),r.chance(.2)?r.range(.02,.1):r.range(.25,.95)]),Mt+=he+(r.chance(.3)?(Wt-Tt)*r.range(.01,.06):0)}let _e=s.formed>l;if(tt={bands:jt,inner:Tt,outer:Wt,color:_e?[.86,.8,.7]:[.5,.42,.36],seed:B+7},s.kind!=="gas")for(let he of jt)he[2]*=.4}E=s.kind==="gas"?_>1e3?.1:.4:.3,_=T*Math.pow(1-E,.25),vt=_,nt=null}else{let yt=_*2.2+(s.a<.1?600:0),Rt=D>6*th(yt,28),pt=D>6*th(yt,44),Nt=c.temp<3800&&s.a<.08&&r.chance(.6),Kt=s.wmf;s.formed>l&&s.a<l&&(Kt=Math.max(Kt,.1));let Tt=!1;(Rt||pt)&&!Nt&&(nt=Math.pow(10,r.normal()*.6)*Math.pow(s.Mp,1.1)*(Kt>.1?3:1),Rt||(nt*=.05,Tt=!0),_>300&&Kt<.05&&r.chance(.55)&&(nt=r.range(30,120)*Math.pow(s.Mp,.5),Tt=!0),s.Mp<.2&&(nt*=.02)),nt=nt||0;let Wt=Tt&&nt>5?.84*Math.pow(nt,.9):.84*Math.pow(nt,.6);E=nt>30?.7:Kt>.1?.32:nt>.1?.3:.12,_=T*Math.pow(1-E,.25),vt=_*Math.pow(1+.75*Wt,.25);let jt=nt>.006,Mt,_e=!1,he=0,Te=null;if(vt>1e3)Mt="lava",O="\u041B\u0430\u0432\u043E\u0432\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430";else if(!jt)vt<160&&Kt>.05?(Mt="frozen",O="\u041B\u0435\u0434\u044F\u043D\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430"):(Mt=r.chance(.5)?"mercury":"rock",O="\u041A\u0430\u043C\u0435\u043D\u0438\u0441\u0442\u0430\u044F \u0431\u0435\u0437\u0430\u0442\u043C\u043E\u0441\u0444\u0435\u0440\u043D\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430");else if(nt>15&&vt>400)Mt="venus",O="\u041F\u043B\u0430\u043D\u0435\u0442\u0430 \u0441 \u043F\u043B\u043E\u0442\u043D\u043E\u0439 \u0430\u0442\u043C\u043E\u0441\u0444\u0435\u0440\u043E\u0439 (\u0432\u0435\u043D\u0435\u0440\u043E\u043F\u043E\u0434\u043E\u0431\u043D\u0430\u044F)";else if(Kt>.1)vt>=273&&vt<400?(Mt="ocean",_e=!0,O="\u041E\u043A\u0435\u0430\u043D\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430"):vt<273?(Mt="frozen",O="\u041B\u0435\u0434\u044F\u043D\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430 (\u043F\u043E\u0434\u043B\u0451\u0434\u043D\u044B\u0439 \u043E\u043A\u0435\u0430\u043D)"):(Mt="venus",O="\u041F\u0430\u0440\u043E\u0432\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430");else if(Kt>3e-4&&vt>=268&&vt<373)if(Mt="earth",_e=!0,he=Math.max(-.25,Math.min(.35,(Math.log10(Kt)+3)*.12)),vt<330&&(c.age||0)>1e9&&c.kind==="star"){O="\u0417\u0435\u043C\u043B\u0435\u043F\u043E\u0434\u043E\u0431\u043D\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430 (\u0441 \u0436\u0438\u0437\u043D\u044C\u044E)";let Xt=[[[.31,.48,.18],[.14,.27,.11]],[[.45,.25,.42],[.25,.12,.25]],[[.55,.35,.15],[.35,.18,.08]],[[.18,.42,.4],[.08,.25,.24]],[[.5,.45,.2],[.3,.27,.1]]];Te=r.chance(.55)?Xt[0]:r.pick(Xt)}else O="\u041F\u043B\u0430\u043D\u0435\u0442\u0430 \u0437\u0435\u043C\u043D\u043E\u0433\u043E \u0442\u0438\u043F\u0430",Te=[[.55,.47,.35],[.42,.36,.28]];else vt<130&&nt>.5?(Mt="titan",O="\u0425\u043E\u043B\u043E\u0434\u043D\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430 \u0441 \u043C\u0435\u0442\u0430\u043D\u043E\u0432\u043E\u0439 \u0434\u044B\u043C\u043A\u043E\u0439"):vt<250?(Mt=Kt>.01?"frozen":"mars",O=Kt>.01?"\u041B\u0435\u0434\u044F\u043D\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430":"\u0425\u043E\u043B\u043E\u0434\u043D\u0430\u044F \u043F\u0443\u0441\u0442\u044B\u043D\u043D\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430"):(Mt="desert",O="\u041F\u0443\u0441\u0442\u044B\u043D\u043D\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430");let fe=Math.min(15e3,8e3/Math.sqrt(Math.max(.2,w/9.8)));if(Q={kind:"terrain",preset:Mt,amp:fe,sea:_e,seaBias:he,craters:jt?nt<.05?.3:.02:.9,seed:B,lifeHue:Te,tempK:vt},jt){let oi=Tt?44:28.5,Xt=Pr*vt/(oi*Ir*w),Ce=nt/Math.max(vt,50)*288*(Tt?2.4:1);Mt==="venus"?W={H:Xt,top:Xt*12,rayleigh:[9e-6,75e-7,4e-6],mie:[8e-6,7e-6,5e-6],mieH:Xt,g:.7,absorb:[6e-7,14e-7,45e-7],thick:!0}:Mt==="titan"?W={H:Xt,top:Xt*12,rayleigh:[2e-6,26e-7,35e-7],mie:[9e-6,65e-7,3e-6],mieH:Xt*1.5,g:.75,absorb:[3e-7,16e-7,45e-7],thick:!0}:Mt==="mars"||Mt==="desert"?W={H:Xt,top:Xt*10,rayleigh:[58e-7*Ce,135e-7*Ce,331e-7*Ce],mie:[17e-6*Math.min(1,nt*3+.3),115e-7*Math.min(1,nt*3+.3),65e-7*Math.min(1,nt*3+.3)],mieH:Xt,g:.65,absorb:[0,2e-7,6e-7]}:W={H:Xt,top:Xt*12,rayleigh:[58e-7*Math.min(Ce,8),135e-7*Math.min(Ce,8),331e-7*Math.min(Ce,8)],mie:[21e-6,21e-6,21e-6],mieH:1200*Xt/8e3,g:.76,absorb:Mt==="earth"&&Te&&O.includes("\u0436\u0438\u0437\u043D\u044C\u044E")?[65e-8,188e-8,85e-9]:[0,0,0]},Mt==="earth"||Mt==="ocean"?$={coverage:r.range(.35,.7),alt:Xt*.9,color:[1,1,1],opacity:.95,scale:r.range(3.5,6),speed:r.range(.5,2)*1e-5,seed:B%97}:Mt==="venus"?$={coverage:1,alt:Xt*3.5,color:Mt==="venus"&&vt<600?[.95,.93,.85]:[.96,.86,.66],opacity:1,scale:3,speed:4e-6,bands:.6,seed:B%97}:(Mt==="frozen"||Mt==="mars"||Mt==="desert")&&($={coverage:r.range(.03,.15),alt:Xt*1.5,color:[1,.97,.94],opacity:.6,scale:4,speed:1e-5,seed:B%97}),X=Mt==="titan"?"N\u2082, CH\u2084":Tt?"CO\u2082, N\u2082":Te&&O.includes("\u0436\u0438\u0437\u043D\u044C\u044E")?"N\u2082, O\u2082, Ar":"N\u2082, CO\u2082, Ar"}else X="\u043D\u0435\u0442 (\u0441\u043B\u0435\u0434\u044B)";k.phys={T:vt,Teq:_,P:nt,albedo:E,wmf:Kt,comp:X,locked:I}}k.cls=O,k.surf=Q,k.atmo=W,k.clouds=$,k.rings=tt,k.phys=k.phys||{T:vt,Teq:_,P:nt,albedo:E,comp:X,locked:I},k.phys.hz=s.a/Math.sqrt(Math.max(a,1e-6));let ft=new Bi(k);return v_(ft,s,r,i,n,T),ft}function v_(s,t,e,i,n,r){let a=s.mass,o=s.radius,c=s.orbit.a*(1-s.orbit.e)*Math.cbrt(a/(3*n.mass))*.35,h=[];if(t.kind==="gas"||t.kind==="icegiant"){let u=t.kind==="gas"?e.int(1,6):e.int(0,4),g=a*(t.kind==="gas"?2e-4:1e-4),x=o*e.range(3.5,6);for(let f=0;f<u&&x<c;f++){let m=g*Math.exp(e.normal()*.8)/u;h.push({a:x,m}),x*=e.range(1.5,2.3)}}else t.kind==="rocky"&&a>.05*Qn&&(e.chance(.22)&&h.push({a:o*e.range(20,70),m:a*e.range(.003,.03)}),e.chance(.15)&&h.push({a:o*e.range(2.5,8),m:e.range(1e15,1e18),tiny:!0}));let d=0,p=es(s.pole.x,s.pole.y,s.pole.z);for(let u of h){if(u.a>c||u.a<o*2.5)continue;let g=r<180,x=g?1800:3300,f=Math.cbrt(3*u.m/(4*Math.PI*x)),m=_n*Math.sqrt(u.a**3/(Ei*(a+u.m))),v=(s.seed^(d+1)*2246822507)>>>0,b=Math.abs(e.normal()*.01),y=a/ts*Math.pow(o*6/u.a,5)*(b+.004)*400,E=g?e.pick(["ice","ice","europa","callisto","ganymede","enceladus"]):e.pick(["moon","moon","rock","mercury"]);y>1&&f>6e5&&(E=g?"europa":"io");let T=null,_="\u0421\u043F\u0443\u0442\u043D\u0438\u043A",w=0,D=r*Math.pow(.7,.25),C=Math.sqrt(2*Ei*u.m/f);if(f>15e5&&D<130&&C>6*th(D*1.5,28)&&e.chance(.4)){E="titan";let N=Ei*u.m/(f*f),G=Pr*D/(28*Ir*N);T={H:G,top:G*12,rayleigh:[2e-6,26e-7,35e-7],mie:[9e-6,65e-7,3e-6],mieH:G*1.5,g:.75,absorb:[3e-7,16e-7,45e-7],thick:!0},w=e.range(.5,3),_="\u0421\u043F\u0443\u0442\u043D\u0438\u043A \u0441 \u043F\u043B\u043E\u0442\u043D\u043E\u0439 \u0430\u0442\u043C\u043E\u0441\u0444\u0435\u0440\u043E\u0439"}else E==="io"?_="\u0412\u0443\u043B\u043A\u0430\u043D\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0441\u043F\u0443\u0442\u043D\u0438\u043A":g?_="\u041B\u0435\u0434\u044F\u043D\u043E\u0439 \u0441\u043F\u0443\u0442\u043D\u0438\u043A":_="\u041A\u0430\u043C\u0435\u043D\u0438\u0441\u0442\u044B\u0439 \u0441\u043F\u0443\u0442\u043D\u0438\u043A";let I=new Bi({id:`${s.id}/${d}`,name:`${s.name} ${Md(d)}`,kind:"moon",cls:_,mass:u.m,radius:f,orbit:new xn({a:u.a,e:b,i:Math.abs(e.normal()*.5)*Se,node:e.range(0,_n),peri:e.range(0,_n),M0:e.range(0,_n),epoch:0,period:m,frame:p}),rot:{period:m,pole:s.pole,locked:!0},surf:{kind:"terrain",preset:E,amp:Math.min(8e3,f*.012),craters:E==="io"||E==="titan"||E==="europa"?.05:.9,seed:v},atmo:T,phys:{T:D,P:w,albedo:g?.6:.12,comp:T?"N\u2082, CH\u2084":"\u043D\u0435\u0442",locked:!0},seed:v});s.add(I),d++}}var eh=new Map;function y_(s,t){let e=s*2+(t?1:0);return eh.has(e)||eh.set(e,new te(Cd(s,t),1)),eh.get(e)}var os=class{constructor(t,e,i,n,r){this.lod=t,this.face=e,this.level=i,this.ix=n,this.iy=r,this.children=null,this.mesh=null,this.state=0,this.lastUsed=0;let a=1<<i,o=2/a;this.u0=-1+n*o,this.v0=-1+r*o,this.size=o;let l=Ad(e,this.u0+o/2,this.v0+o/2,[0,0,0]);this.dir=l,this.edge=t.R*(Math.PI/2)/a,this.ang=Math.PI/2/a*.75+.02/a,this.hmin=-t.amp,this.hmax=t.amp,this.hgrid=null}},cl=class{constructor(t,e,i={}){this.body=t,this.pool=e,this.R=t.radius;let n=t.surf;this.amp=n.amp*1.3+(n.craters||0)*.02*t.radius+(t.radius<32e4?t.radius*.3*(1-t.radius/32e4):0),this.params={key:t.id+":"+(n.seed||t.seed),R:t.radius,preset:n.preset,amp:n.amp,sea:!!n.sea,craters:n.craters||0,seed:n.seed||t.seed,palette:n.palette,lifeHue:n.lifeHue,tempK:n.tempK,seaBias:n.seaBias},this.N=i.N||32,this.group=new ei,this.material=Pd(t),this.roots=[];for(let r=0;r<6;r++)this.roots.push(new os(this,r,0,0,0));this.maxLevel=Math.min(24,Math.max(0,Math.floor(Math.log2(this.R*Math.PI/2/this.N/.7)))),this.frame=0,this.visible=[],this.loaded=0,this.maxChunks=i.maxChunks||600,this.lodFactor=i.lodFactor||1,this.disposed=!1,this._fc={face:0,u:0,v:0}}setQuality(t,e,i){t!==this.N&&(this.N=t,this.clear()),this.lodFactor=e,this.maxChunks=i}clear(){let t=e=>{this._drop(e),e.children&&e.children.forEach(t),e.children=null};this.roots.forEach(t)}_drop(t){t.mesh&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh=null,this.loaded--),t.state=0,t.hgrid=null}update(t,e){if(this.disposed)return;this.frame++;let i=Math.hypot(t.x,t.y,t.z);this.cam={x:t.x,y:t.y,z:t.z},this.camD=i,this.cdx=t.x/i,this.cdy=t.y/i,this.cdz=t.z/i;let n=this.R-this.amp,r=this.R+this.amp;this.horizon=i>n?Math.acos(Math.min(1,n/i))+Math.acos(Math.min(1,n/r)):Math.PI,this.k=Math.max(300,e)*this.lodFactor/(this.N*10);let a=this.visible;this.visible=[];for(let o of this.roots)this._select(o);for(let o of a)o.visible=!1;for(let o of this.visible)o.visible=!0;(this.frame%30===0||this.loaded>this.maxChunks)&&this._sweep()}_culled(t){let e=t.dir[0]*this.cdx+t.dir[1]*this.cdy+t.dir[2]*this.cdz;return Math.acos(Math.max(-1,Math.min(1,e)))-t.ang>this.horizon}_dist(t){let e=this.R+(t.hmin+t.hmax)*.5,i=t.dir[0]*e-this.cam.x,n=t.dir[1]*e-this.cam.y,r=t.dir[2]*e-this.cam.z;return Math.max(0,Math.sqrt(i*i+n*n+r*r)-t.edge*.71-(t.hmax-t.hmin)*.5)}_select(t){if(t.lastUsed=this.frame,t.level>0&&this._culled(t))return;let e=this._dist(t);if(t.level<this.maxLevel&&e<this.k*t.edge){if(!t.children){let r=t.level+1,a=t.ix*2,o=t.iy*2;t.children=[new os(this,t.face,r,a,o),new os(this,t.face,r,a+1,o),new os(this,t.face,r,a,o+1),new os(this,t.face,r,a+1,o+1)]}let n=!0;for(let r of t.children)r.lastUsed=this.frame,!r.mesh&&!this._culled(r)&&(n=!1,this._request(r,e));if((n||!t.mesh)&&n){for(let r of t.children)this._select(r);return}}t.mesh?this.visible.push(t.mesh):this._request(t,e)}_request(t,e){if(t.state!==0)return;t.state=1;let i=Math.min(e/t.edge,40)+t.level*.03;this.pool.submit({type:"chunk",params:this.params,face:t.face,level:t.level,ix:t.ix,iy:t.iy,N:this.N},i,n=>this._onChunk(t,n.r),()=>{let n=!this.disposed&&t.lastUsed>=this.frame-3;return n||(t.state=0),n})}_onChunk(t,e){if(this.disposed||t.state!==1)return;if(e.pos.length!==((this.N+1)**2+4*this.N)*3){t.state=0;return}let i=new me;i.setAttribute("position",new te(e.pos,3)),i.setAttribute("normal",new te(e.nor,3)),i.setAttribute("tcol",new te(e.col,4,!0)),i.setAttribute("taux",new te(e.aux,2,!0)),i.setAttribute("dpos",new te(e.dpos,3)),i.setIndex(y_(this.N,e.flip)),i.boundingSphere=new Wi(new U,e.radius);let n=new Me(i,this.material);n.position.set(e.center[0],e.center[1],e.center[2]),n.visible=!1,n.renderOrder=0,this.group.add(n),t.mesh=n,t.state=2,t.hgrid=e.hgrid,t.hmin=e.hmin,t.hmax=e.hmax,this.loaded++}_sweep(){let t=this.frame-(this.loaded>this.maxChunks?10:90),e=i=>{if(i.children){for(let n of i.children)e(n);i.children.every(n=>!n.mesh&&!n.children&&n.lastUsed<t&&n.state!==1)&&(i.children=null)}i.level>0&&i.lastUsed<t&&i.mesh&&this._drop(i)};this.roots.forEach(e)}get ready(){return this.roots.every(t=>t.mesh)}heightAt(t,e,i){let n=Math.hypot(t,e,i);t/=n,e/=n,i/=n;let r=Rd(t,e,i,this._fc),a=this.roots[r.face];if(!a.hgrid)return 0;for(;a.children;){let y=(r.u-a.u0)/a.size>=.5?1:0,E=(r.v-a.v0)/a.size>=.5?1:0,T=a.children[E*2+y];if(!T||!T.hgrid)break;a=T}let o=this.N,l=Math.min(o-1e-6,Math.max(0,(r.u-a.u0)/a.size*o)),c=Math.min(o-1e-6,Math.max(0,(r.v-a.v0)/a.size*o)),h=Math.floor(l),d=Math.floor(c),p=l-h,u=c-d,g=a.hgrid,x=o+1,f=g[d*x+h],m=g[d*x+h+1],v=g[(d+1)*x+h],b=g[(d+1)*x+h+1];return(f*(1-p)+m*p)*(1-u)+(v*(1-p)+b*p)*u}dispose(){this.disposed=!0,this.clear(),this.material.dispose()}};var Hd=new Jt;function Vd(s,t){let e=s.orient;return Hd.set(e[0],e[1],e[2],0,e[3],e[4],e[5],0,e[6],e[7],e[8],0,0,0,0,1),t.setFromRotationMatrix(Hd)}var hl=class{constructor(t){this.body=t,this.group=new ei;let e=new Ps(1,64,32);this.mat=Fd(t),this.mesh=new Me(e,this.mat),this.mesh.scale.setScalar(t.radius),this.group.add(this.mesh),this.glow=Od(t.star.color),this.group.add(this.glow)}dispose(){this.mesh.geometry.dispose(),this.mat.dispose(),this.glow.material.dispose()}},Br=class{constructor(t,e,i){this.body=t,this.lod=new cl(t,e,{N:i.terrainN,lodFactor:i.lodFactor,maxChunks:i.maxChunks}),this.group=this.lod.group,this.mat=this.lod.material,this.flat=0}dispose(){this.lod.dispose()}},zr=class{constructor(t){this.body=t,this.group=new ei,this.ringTex=t.rings?Nd(t.rings,t.radius):null,this.mat=Dd(t,this.ringTex),this.flat=this.mat.uniforms.uFlat.value;let e=new Ps(1,128,80);this.mesh=new Me(e,this.mat),this.mesh.scale.set(t.radius,t.radius*(1-this.flat),t.radius),this.group.add(this.mesh),t.rings&&(this.mat.uniforms.uRing.value.set(t.rings.inner/t.radius,t.rings.outer/t.radius),this.ring=M_(t,this.ringTex,this.flat),this.group.add(this.ring))}dispose(){this.mesh.geometry.dispose(),this.mat.dispose(),this.ring&&(this.ring.geometry.dispose(),this.ring.material.dispose(),this.ringTex.dispose())}};function M_(s,t,e){let i=s.rings,n=new fr(i.inner,i.outer,256,4);n.rotateX(-Math.PI/2);let r=Ud(t,i.inner,i.outer,s.radius,e),a=new Me(n,r);return a.renderOrder=5,a.frustumCulled=!1,a}var S_=`
${$i}
uniform vec3 uBody; uniform float uFadeR;
out float vA;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float db = length(position - uBody);
  vA = smoothstep(uFadeR * 0.2, uFadeR, db);
  ${Ki}
}`,b_=`
precision highp float;
${Zi}
uniform vec3 uCol; uniform float uAlpha; in float vA; out vec4 fragColor;
void main() { fragColor = vec4(uCol * uAlpha * vA, 1.0); ${Ji} }`,ul=class{constructor(t,e){this.body=t,this.n=360,this.geo=new me,this.pos=new Float32Array(this.n*3),this.geo.setAttribute("position",new te(this.pos,3)),this.mat=new ce({vertexShader:S_,fragmentShader:b_,glslVersion:we,uniforms:{uCol:{value:new kt(e)},uAlpha:{value:.5},uBody:{value:new U},uFadeR:{value:1}},blending:si,transparent:!0,depthWrite:!1}),this.line=new cr(this.geo,this.mat),this.line.frustumCulled=!1,this.line.renderOrder=3,this.lastT=-1/0}rebuild(t){let e=this.body.orbit,i={x:0,y:0,z:0},n=e.e,r=t-e.epoch,a=e.M0+2*Math.PI*r/e.period;for(let o=0;o<this.n;o++){let l=o/this.n*Math.PI*2,h=l-n*Math.sin(l)-a;h=(h%(2*Math.PI)+2*Math.PI)%(2*Math.PI),e.position(t+h/(2*Math.PI)*e.period,i),this.pos[o*3]=i.x,this.pos[o*3+1]=i.y,this.pos[o*3+2]=i.z}this.geo.attributes.position.needsUpdate=!0,this.lastT=t}dispose(){this.geo.dispose(),this.mat.dispose()}},w_=`
${$i}
in vec3 dcol; in float dI;
out vec3 vC; out float vI;
void main() {
  vC = dcol; vI = dI;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  ${Ki}
  gl_PointSize = dI > 0.0005 ? clamp(2.5 + log2(max(dI, 1.0)) * 1.5, 2.5, 10.0) : 0.0;
}`,T_=`
precision highp float;
${Zi}
in vec3 vC; in float vI; out vec4 fragColor;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0; float r2 = dot(p, p); if (r2 > 1.0) discard;
  float f = exp(-r2 * 4.0);
  fragColor = vec4(vC * min(vI, 6.0) * f * 1.4, 1.0);
  ${Ji}
}`,dl=class{constructor(t=128){this.max=t,this.geo=new me,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.I=new Float32Array(t),this.geo.setAttribute("position",new te(this.pos,3)),this.geo.setAttribute("dcol",new te(this.col,3)),this.geo.setAttribute("dI",new te(this.I,1)),this.mat=new ce({vertexShader:w_,fragmentShader:T_,glslVersion:we,blending:si,transparent:!0,depthTest:!0,depthWrite:!1}),this.points=new hn(this.geo,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=20,this.n=0}begin(){this.n=0}add(t,e,i,n,r,a=0){if(this.n>=this.max)return;let o=Math.hypot(t,e,i)||1,l=this.n*3,c=Math.max(.5,1-a*1.01/o);this.pos[l]=t*c,this.pos[l+1]=e*c,this.pos[l+2]=i*c,this.col[l]=n[0],this.col[l+1]=n[1],this.col[l+2]=n[2],this.I[this.n]=r,this.n++}end(){this.geo.setDrawRange(0,this.n),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.dcol.needsUpdate=!0,this.geo.attributes.dI.needsUpdate=!0}};var E_={planet:5214168,dwarf:10452952,moon:5812368},ti=new U,pb=new be,kr=new be,gi={x:0,y:0,z:0},fl=class{constructor(t,e){this.engine=t,this.pool=e,this.scene=t.scene,this.system=null,this.views=new Map,this.orbits=new Map,this.dots=new dl(160),this.scene.add(this.dots.points),this.labels=[],this.atmoTarget=null,this.focus=null,this.quality=t.quality}setSystem(t){if(this.system!==t){for(let e of this.views.values())this.scene.remove(e.group),e.dispose();for(let e of this.orbits.values())this.scene.remove(e.line),e.dispose();this.views.clear(),this.orbits.clear(),this.system=t}}_view(t){let e=this.views.get(t);if(!e){if(t.isStarLike()?e=t.kind==="blackhole"?null:new hl(t):t.surf&&t.surf.kind==="gas"?e=new zr(t):t.surf&&t.surf.kind==="terrain"&&(e=new Br(t,this.pool,this.quality)),!e)return null;e.lastSeen=performance.now(),this.views.set(t,e),this.scene.add(e.group)}return e}update(t,e){let i=this.system;if(this.labels.length=0,this.dots.begin(),this.atmoTarget=null,!i){this.dots.end();return}let n=e.camQuat;kr.copy(n).invert();let r=e.px,a=i.origin.sub(t,{x:0,y:0,z:0}),o=i.root,l=o.star?o.star.lum/Fi:0,c=performance.now(),h=0,d=null,p=0;for(let u of i.bodies){let g=a.x+u.rel.x,x=a.y+u.rel.y,f=a.z+u.rel.z,m=Math.sqrt(g*g+x*x+f*f);u._rel=u._rel||{x:0,y:0,z:0},u._rel.x=g,u._rel.y=x,u._rel.z=f,u._dist=m;let b=u.radius/m*r;if(u._px=b,u.kind==="planet"||u.kind==="dwarf"){let y=u.radius*50/m;y>p&&(p=y,d=u)}}d&&p<.05&&(d=null),this.focus=d;for(let u of i.bodies){let g=u._rel.x,x=u._rel.y,f=u._rel.z,m=u._dist,v=u._px,b=o.rel.x-u.rel.x,y=o.rel.y-u.rel.y,E=o.rel.z-u.rel.z,T=Math.sqrt(b*b+y*y+E*E)||1,_=u===o?0:l/Math.pow(T/Ge,2),w=o.star?o.star.color:[1,1,1],D=null,C=u.isStarLike();if(C?v>.25||m<.05*Gt:v>.45)D=this._view(u);else{let N=this.views.get(u);N&&(N.group.visible=!1,c-N.lastSeen>15e3&&(this.scene.remove(N.group),N.dispose(),this.views.delete(u)))}if(D)if(D.lastSeen=c,D.group.visible=!0,D.group.position.set(g,x,f),Vd(u,D.group.quaternion),ti.set(b/T,y/T,E/T).applyQuaternion(kr),C)this._updateStar(D,u,m,v,e);else{let N=D.mat.uniforms;N.uSunDirV.value.copy(ti);let G=_*e.lightK;if(N.uSunCol.value.set(w[0]*G,w[1]*G,w[2]*G),N.uTime.value=e.time,this._occluders(u,N,a,o),D instanceof Br){Oi(u.orient,-g,-x,-f,gi),D.lod.update(gi,r);let R=u.atmo;R?N.uSkyCol.value.set(R.rayleigh[0],R.rayleigh[1],R.rayleigh[2]).multiplyScalar(22e3*G*.3):N.uSkyCol.value.set(0,0,0),N.uDetail.value=e.quality.detail}else if(D instanceof zr&&(Oi(u.orient,b/T,y/T,E/T,gi),N.uSunDirP.value.set(gi.x,gi.y,gi.z),D.ring)){let R=D.ring.material.uniforms;R.uSunDirP.value.set(gi.x,gi.y,gi.z),Oi(u.orient,-g,-x,-f,gi),R.uCamP.value.set(gi.x,gi.y,gi.z),R.uSunCol.value.copy(N.uSunCol.value)}}if(u.atmo&&!C){let N=(u.radius+u.atmo.top)/m;N>.0015&&N>h&&(h=N,this.atmoTarget={body:u,F:_,starCol:w,view:D})}if(!C&&v<=.6){let G=(1+(b*-g+y*-x+E*-f)/(T*m))*.5,k=(u.phys.albedo??.3)*_*G*Math.PI*A_(u.radius,m)*r*r*e.dotBoost,O=u.surf&&u.surf.kind==="gas"?[1,.92,.8]:[.95,.95,.95];k>1e-4&&this.dots.add(g,x,f,O,k,u.radius)}if(this._label(u,g,x,f,m,v,e),u.orbit&&e.showOrbits&&(e.uiK??1)>.005&&(u.parent===o||u.parent===d&&u.kind==="moon")){let N=this.orbits.get(u);N||(N=new ul(u,E_[u.kind]||8952234),this.orbits.set(u,N),this.scene.add(N.line)),(Math.abs(e.time-N.lastT)>Math.max(N.body.orbit.period*.002,3600)||e.timeJump)&&N.rebuild(e.time);let G=u.parent._rel;N.line.position.set(G.x,G.y,G.z),N.line.visible=!0;let R=u.rel.x-u.parent.rel.x,B=u.rel.y-u.parent.rel.y,k=u.rel.z-u.parent.rel.z;N.mat.uniforms.uBody.value.set(R,B,k),N.mat.uniforms.uFadeR.value=Math.min(m*.6,u.orbit.a*.08);let O=e.selected===u;N.mat.uniforms.uAlpha.value=(O?.9:.4)*(u.kind==="moon"?.6:1)*(e.uiK??1)}else{let N=this.orbits.get(u);N&&(N.line.visible=!1)}}this.dots.end()}_updateStar(t,e,i,n,r){let a=e.star,o=a.lum/Fi/Math.pow(i/Gt,2);t.mat.uniforms.uI.value=Math.min(4e3,60+Math.sqrt(a.temp/5772)*400)*r.starDiskK,t.mat.uniforms.uTime.value=r.time*.002%1e3,t.mesh.visible=n>.5;let l=t.glow,c=Math.log10(Math.max(o,1e-8)),h=Math.min(.6,Math.max(.006,.012*Math.pow(Math.max(o,1e-6),.12))),d=Math.max(e.radius*3.2,i*h);l.material.uniforms.uSize.value=d,l.material.uniforms.uCore.value=Math.min(.95,e.radius/d),l.material.uniforms.uI.value=Math.min(30,.15*Math.pow(Math.max(o,1e-8),.35))*r.glowK,l.material.uniforms.uTime.value=r.time*.01%1e3,l.material.uniforms.uRays.value=r.quality.rays,l.visible=!0}_occluders(t,e,i,n){let r=[];t.parent&&t.parent!==n&&r.push(t.parent);for(let o of t.children)r.push(o);if(t.parent&&t.parent!==n)for(let o of t.parent.children)o!==t&&r.push(o);let a=0;for(let o of r){if(a>=4)break;ti.set(o._rel.x,o._rel.y,o._rel.z).applyQuaternion(kr),e.uOcc.value[a].set(ti.x,ti.y,ti.z,o.radius),a++}e.uNOcc.value=a,ti.set(n._rel.x,n._rel.y,n._rel.z).applyQuaternion(kr),e.uSunV.value.set(ti.x,ti.y,ti.z,n.radius)}_label(t,e,i,n,r,a,o){!o.labels||(ti.set(e,i,n).applyQuaternion(kr),ti.z>=0)||!(t.kind==="star"||t.kind==="planet"||t.kind==="dwarf"||o.selected===t||t.kind==="moon"&&t.parent===this.focus)||this.labels.push({body:t,vx:ti.x,vy:ti.y,vz:ti.z,d:r,px:a,name:t.name,kind:t.kind})}};function A_(s,t){let e=s/t;return e*e}var xi=new be,Hr=new be,qs=new Jt,_i=new U,pl=new U,Gd=new U,Wd=new U(1,0,0),R_=new U(0,1,0),ml=new U(0,0,-1),C_={x:0,y:0,z:0};function Xd(s,t){let e=s.orient;return qs.set(e[0],e[1],e[2],0,e[3],e[4],e[5],0,e[6],e[7],e[8],0,0,0,0,1),t.setFromRotationMatrix(qs)}var gl=class{constructor(){this.pos=new ae,this.frame=null,this.corot=!1,this.local={x:0,y:0,z:0},this.q=new be,this.qW=new be,this.userSpeed=2e6,this.speed=0,this.limiter=!0,this.landed=!1,this.eye=1.7,this.auto=null,this.alt=1/0,this.nearBody=null,this.prev=new ae,this.vel=0,this.surfaceFn=null,this.events=[]}emit(t){this.events.push(t)}worldOffsetOfLocal(t){return this.frame?this.corot?mn(this.frame.orient,this.local.x,this.local.y,this.local.z,t):(t.x=this.local.x,t.y=this.local.y,t.z=this.local.z,t):null}attach(t,e){let i=t.upos(new ae),n=this.pos.sub(i,{});this._qWorld(this.qW),this.frame=t,this.corot=!!e,this.corot?(Oi(t.orient,n.x,n.y,n.z,this.local),Xd(t,xi).invert(),this.q.copy(xi).multiply(this.qW)):(this.local.x=n.x,this.local.y=n.y,this.local.z=n.z,this.q.copy(this.qW))}detach(){this.frame&&(this._qWorld(this.qW),this._updatePos(),this.frame=null,this.corot=!1,this.q.copy(this.qW))}setCorot(t){!this.frame||t===this.corot||this.attach(this.frame,t)}_qWorld(t){return this.frame&&this.corot?t.copy(Xd(this.frame,xi)).multiply(this.q):t.copy(this.q)}_updatePos(){if(!this.frame)return;let t=this.worldOffsetOfLocal(C_);this.frame.upos(this.pos).add(t.x,t.y,t.z)}radialUp(t){let e=Math.hypot(this.local.x,this.local.y,this.local.z)||1;return t.set(this.local.x/e,this.local.y/e,this.local.z/e)}look(t,e){if(this.auto&&this.auto.phase!=="done"&&this.cancelAuto(),this.frame&&this.horizonLock){let n=this.radialUp(_i);xi.setFromAxisAngle(n,-t),this.q.premultiply(xi);let r=pl.copy(ml).applyQuaternion(this.q),a=Math.asin(Math.max(-1,Math.min(1,r.dot(n)))),o=a-e;o=Math.max(-1.5,Math.min(1.5,o)),xi.setFromAxisAngle(Wd,o-a),this.q.multiply(xi)}else xi.setFromAxisAngle(R_,-t),this.q.multiply(xi),xi.setFromAxisAngle(Wd,-e),this.q.multiply(xi);this.q.normalize()}roll(t){xi.setFromAxisAngle(ml,t),this.q.multiply(xi)}move(t,e,i,n){if(!t&&!e&&!i)return;this.auto&&this.auto.phase!=="done"&&this.cancelAuto();let r=this.effSpeed()*n;if(this.landed){let a=this.radialUp(_i),o=pl.copy(ml).applyQuaternion(this.q);o.addScaledVector(a,-o.dot(a)).normalize();let l=Gd.crossVectors(o,a).normalize(),c=Math.min(this.userSpeed,30)*n;this.local.x+=(o.x*i+l.x*t)*c,this.local.y+=(o.y*i+l.y*t)*c,this.local.z+=(o.z*i+l.z*t)*c,e>.3&&this.takeoff();return}_i.set(t,e,-i).applyQuaternion(this.q).multiplyScalar(r),this.frame?(this.local.x+=_i.x,this.local.y+=_i.y,this.local.z+=_i.z):this.pos.add(_i.x,_i.y,_i.z)}effSpeed(){let t=this.userSpeed;return this.limiter&&isFinite(this.alt)&&(t=Math.min(t,Math.max(2,this.alt*1.2))),t}takeoff(){if(!this.landed)return;this.landed=!1;let t=this.radialUp(_i),e=5;this.local.x+=t.x*e,this.local.y+=t.y*e,this.local.z+=t.z*e,this.emit({type:"toast",text:"\u0412\u0437\u043B\u0451\u0442"})}flyTo(t){this.landed=!1;let e=t.getUPos(),i=Math.max(1,this.pos.distTo(e)-t.radius),n=t.arrive??t.radius*2.5,r=Math.min(n,i),a=Math.min(14,Math.max(2.5,1.8+.45*Math.log(Math.max(1,i/Math.max(r,1)))));this._qWorld(this.qW),this.frame&&this.detach();let o=this.pos.sub(e,{}),l=Math.hypot(o.x,o.y,o.z)||1;this.auto={target:t,phase:"turn",t:0,T:a,d0:i,d1:r,dir:{x:o.x/l,y:o.y/l,z:o.z/l},q0:this.qW.clone()},this.emit({type:"toast",text:`\u0410\u0432\u0442\u043E\u043F\u043E\u043B\u0451\u0442: ${t.name}`})}cancelAuto(){this.auto&&(this.auto=null,this.emit({type:"toast",text:"\u0410\u0432\u0442\u043E\u043F\u043E\u043B\u0451\u0442 \u043E\u0442\u043C\u0435\u043D\u0451\u043D"}))}_stepAuto(t){let e=this.auto,i=e.target.getUPos(),n=i.sub(this.pos,{}),r=Math.hypot(n.x,n.y,n.z)||1;if(_i.set(n.x/r,n.y/r,n.z/r),qs.lookAt(new U(0,0,0),_i,pl.set(0,1,0).applyQuaternion(this.q)),Hr.setFromRotationMatrix(qs),e.phase==="turn"){e.t+=t;let a=Math.min(1,e.t/.9);this.q.slerpQuaternions(e.q0,Hr,a*a*(3-2*a)),a>=1&&(e.phase="fly",e.t=0);return}if(e.phase==="fly"){e.t+=t;let a=Math.min(1,e.t/e.T);a=a*a*(3-2*a);let o=Math.exp(Math.log(e.d0)*(1-a)+Math.log(e.d1)*a),l=e.target.radius;this.pos.copy(i).add(e.dir.x*(o+l),e.dir.y*(o+l),e.dir.z*(o+l)),this.q.slerp(Hr,Math.min(1,t*4)),e.t>=e.T&&(e.phase="done",this.auto=null,e.target.body&&this.attach(e.target.body,!1),this.emit({type:"arrive",target:e.target}))}}_level(t){let e=this.radialUp(_i),i=pl.copy(ml).applyQuaternion(this.q),n=Gd.crossVectors(i,e),r=n.length();if(r<.05)return;n.multiplyScalar(1/r);let a=new U().crossVectors(n,i).normalize();qs.makeBasis(n,a,i.clone().negate()),Hr.setFromRotationMatrix(qs),this.q.slerp(Hr,Math.min(1,t*2.5)),this.q.normalize()}update(t,e){if(this.prev.copy(this.pos),this.auto&&(this.frame&&this.detach(),this._stepAuto(e)),!this.auto&&t&&this._frames(t),this.frame&&(this._surface(),this._updatePos()),this.frame&&this.horizonLock&&!this.auto&&this._level(e),this._qWorld(this.qW),this._nearest(t),this.frame&&this._pf===this.frame&&this._pc===this.corot){let i=this.local,n=this._pl;this.vel=e>0?Math.hypot(i.x-n.x,i.y-n.y,i.z-n.z)/e:0}else!this.frame&&t&&this._pf===null?this.vel=e>0?this.pos.distTo(this.prev)/e:0:this.vel=this.vel||0;this._pf=this.frame,this._pc=this.corot,this._pl=this._pl||{x:0,y:0,z:0},this._pl.x=this.local.x,this._pl.y=this.local.y,this._pl.z=this.local.z,!this.frame&&!t&&(this.vel=e>0?this.pos.distTo(this.prev)/e:0)}_frames(t){if(this.frame&&this.frame.system!==t&&this.detach(),this.frame&&Math.hypot(this.local.x,this.local.y,this.local.z)>this.frame.influence()*1.3){let r=this.frame.parent;this.detach(),this.landed=!1,r&&r.kind!=="star"&&this.pos.distTo(r.upos(new ae))<r.influence()&&this.attach(r,!1)}let e=null,i=1/0;for(let n of t.bodies){if(n===this.frame||n.isStarLike()&&n===t.root)continue;let r=this.pos.distTo(n.upos(qd)),a=n.influence();r<a&&r/a<i&&(i=r/a,e=n)}if(e&&(!this.frame||e.parent===this.frame)&&this.attach(e,!1),this.frame&&this.frame.surf&&this.frame.surf.kind==="terrain"){let n=Math.hypot(this.local.x,this.local.y,this.local.z),r=this.frame.radius,a=n<r*1.12+2e4;a!==this.corot&&this.setCorot(a),this.horizonLock=n<r*1.05+5e4}else this.horizonLock=!1}_surface(){let t=this.frame;if(!t||!t.surf)return;let e=Math.hypot(this.local.x,this.local.y,this.local.z),i=t.radius;if(t.surf.kind==="terrain"&&this.corot&&this.surfaceFn){let r=this.surfaceFn(t,this.local);r!=null&&(i=t.radius+r)}else t.surf.kind==="gas"&&(i=t.radius*.985);let n=i+(t.surf.kind==="terrain"?this.eye:0);if(this.landed){let r=n/e;this.local.x*=r,this.local.y*=r,this.local.z*=r,this.alt=this.eye;return}if(e<n){let r=n/e;this.local.x*=r,this.local.y*=r,this.local.z*=r,t.surf.kind==="terrain"&&this.corot?(this.landed=!0,this.emit({type:"landed",body:t})):t.surf.kind==="gas"&&this.emit({type:"toast",text:"\u041F\u043E\u0441\u0430\u0434\u043A\u0430 \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u0430: \u0443 \u0433\u0430\u0437\u043E\u0432\u043E\u0433\u043E \u0433\u0438\u0433\u0430\u043D\u0442\u0430 \u043D\u0435\u0442 \u0442\u0432\u0451\u0440\u0434\u043E\u0439 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438",once:"gas"})}}_nearest(t){if(this.alt=1/0,this.nearBody=null,!!t){for(let e of t.bodies){let i;e===this.frame?i=Math.hypot(this.local.x,this.local.y,this.local.z):i=this.pos.distTo(e.upos(qd));let n=i-e.radius;e===this.frame&&this.landed&&(n=this.eye),n<this.alt&&(this.alt=n,this.nearBody=e)}if(this.frame&&this.frame.surf&&this.frame.surf.kind==="terrain"&&this.surfaceFn&&this.corot){let e=this.surfaceFn(this.frame,this.local);e!=null&&(this.alt=Math.min(this.alt,Math.hypot(this.local.x,this.local.y,this.local.z)-this.frame.radius-e))}}}serialize(){return this._updatePos(),{pos:this.pos.toJSON(),q:this.qW.toArray(),speed:this.userSpeed,frame:this.frame?this.frame.id:null}}},qd=new ae;var xl=class{constructor(t,e,i){this.canvas=t,this.joy={x:0,y:0,active:!1,id:null},this.vert=0,this.lookDX=0,this.lookDY=0,this.speedMul=1,this.taps=[],this.keys=new Set,this.touches=new Map,this.pinch=null,this.opts=i||{},this.sens=.0042,this._bindTouch(),this._bindMouse(),this._bindKeys(),this._bindJoystick(e)}_bindTouch(){let t=this.canvas;t.addEventListener("touchstart",i=>{i.preventDefault();for(let n of i.changedTouches)this.touches.set(n.identifier,{x:n.clientX,y:n.clientY,x0:n.clientX,y0:n.clientY,t0:performance.now(),moved:0});if(this.touches.size===2){let[n,r]=[...this.touches.values()];this.pinch={d:Math.hypot(n.x-r.x,n.y-r.y)};for(let a of this.touches.values())a.moved=999}},{passive:!1}),t.addEventListener("touchmove",i=>{i.preventDefault();for(let n of i.changedTouches){let r=this.touches.get(n.identifier);if(!r)continue;let a=n.clientX-r.x,o=n.clientY-r.y;r.moved+=Math.abs(a)+Math.abs(o),r.x=n.clientX,r.y=n.clientY,this.touches.size===1&&(this.lookDX+=a*this.sens,this.lookDY+=o*this.sens)}if(this.touches.size===2&&this.pinch){let[n,r]=[...this.touches.values()],a=Math.hypot(n.x-r.x,n.y-r.y);this.pinch.d>10&&(this.speedMul*=Math.pow(a/this.pinch.d,2.2)),this.pinch.d=a}},{passive:!1});let e=i=>{i.preventDefault();for(let n of i.changedTouches){let r=this.touches.get(n.identifier);r&&r.moved<12&&performance.now()-r.t0<450&&this.touches.size===1&&this.taps.push({x:n.clientX,y:n.clientY}),this.touches.delete(n.identifier)}this.touches.size<2&&(this.pinch=null)};t.addEventListener("touchend",e,{passive:!1}),t.addEventListener("touchcancel",e,{passive:!1})}_bindMouse(){let t=this.canvas,e=null;t.addEventListener("mousedown",i=>{e={x:i.clientX,y:i.clientY,moved:0,t0:performance.now(),b:i.button}}),window.addEventListener("mousemove",i=>{if(!e)return;let n=i.clientX-e.x,r=i.clientY-e.y;e.moved+=Math.abs(n)+Math.abs(r),e.x=i.clientX,e.y=i.clientY,this.lookDX+=n*this.sens*.8,this.lookDY+=r*this.sens*.8}),window.addEventListener("mouseup",i=>{e&&e.moved<5&&performance.now()-e.t0<400&&this.taps.push({x:i.clientX,y:i.clientY}),e=null}),t.addEventListener("wheel",i=>{i.preventDefault(),this.speedMul*=Math.pow(1.25,-Math.sign(i.deltaY))},{passive:!1}),t.addEventListener("contextmenu",i=>i.preventDefault())}_bindKeys(){window.addEventListener("keydown",t=>{t.target&&(t.target.tagName==="INPUT"||t.target.tagName==="TEXTAREA")||(this.keys.add(t.code),(t.code==="Equal"||t.code==="NumpadAdd")&&(this.speedMul*=3),(t.code==="Minus"||t.code==="NumpadSubtract")&&(this.speedMul/=3),this.opts.onKey&&this.opts.onKey(t))}),window.addEventListener("keyup",t=>this.keys.delete(t.code)),window.addEventListener("blur",()=>this.keys.clear())}_bindJoystick(t){if(!t)return;let e=t.querySelector(".knob"),i=()=>t.clientWidth/2,n=(o,l)=>{let c=t.getBoundingClientRect(),h=(o-(c.left+c.width/2))/i(),d=(l-(c.top+c.height/2))/i(),p=Math.hypot(h,d);p>1&&(h/=p,d/=p),this.joy.x=h,this.joy.y=-d,e.style.transform=`translate(${h*i()*.6}px, ${d*i()*.6}px)`},r=()=>{this.joy.x=0,this.joy.y=0,this.joy.active=!1,this.joy.id=null,e.style.transform=""};t.addEventListener("touchstart",o=>{o.preventDefault(),o.stopPropagation();let l=o.changedTouches[0];this.joy.id=l.identifier,this.joy.active=!0,n(l.clientX,l.clientY)},{passive:!1}),t.addEventListener("touchmove",o=>{o.preventDefault(),o.stopPropagation();for(let l of o.changedTouches)l.identifier===this.joy.id&&n(l.clientX,l.clientY)},{passive:!1}),t.addEventListener("touchend",o=>{o.preventDefault();for(let l of o.changedTouches)l.identifier===this.joy.id&&r()},{passive:!1}),t.addEventListener("touchcancel",r);let a=!1;t.addEventListener("mousedown",o=>{a=!0,o.stopPropagation(),n(o.clientX,o.clientY)}),window.addEventListener("mousemove",o=>{a&&n(o.clientX,o.clientY)}),window.addEventListener("mouseup",()=>{a&&(a=!1,r())})}bindHold(t,e){let i=r=>{r.preventDefault(),e(!0),t.classList.add("on")},n=r=>{r.preventDefault(),e(!1),t.classList.remove("on")};t.addEventListener("touchstart",i,{passive:!1}),t.addEventListener("touchend",n),t.addEventListener("touchcancel",n),t.addEventListener("mousedown",i),t.addEventListener("mouseup",n),t.addEventListener("mouseleave",n)}consume(){let t=this.keys,e=this.joy.x,i=this.joy.y,n=this.vert;(t.has("KeyW")||t.has("ArrowUp"))&&(i+=1),(t.has("KeyS")||t.has("ArrowDown"))&&(i-=1),(t.has("KeyA")||t.has("ArrowLeft"))&&(e-=1),(t.has("KeyD")||t.has("ArrowRight"))&&(e+=1),(t.has("KeyR")||t.has("Space"))&&(n+=1),(t.has("KeyF")||t.has("KeyC"))&&(n-=1);let r=0;t.has("KeyQ")&&(r+=1),t.has("KeyE")&&(r-=1);let a={mx:e,my:n,mz:i,roll:r,lookDX:this.lookDX,lookDY:this.lookDY,speedMul:this.speedMul,taps:this.taps};return this.lookDX=0,this.lookDY=0,this.speedMul=1,this.taps=[],a}};var oe=(s,t=2)=>{if(!isFinite(s))return"\u221E";let e=Math.abs(s);return e!==0&&(e>=1e6||e<.001)?s.toExponential(t).replace("e+","\xB710^").replace("e-","\xB710^-"):s.toLocaleString("ru-RU",{maximumFractionDigits:t,minimumFractionDigits:0})},ke=oe;function ye(s){let t=Math.abs(s);return t<1e3?`${oe(s,1)} \u043C`:t<1e7*1e3&&t<.05*Ge?`${oe(s/1e3,t<1e5?2:0)} \u043A\u043C`:t<.2*Gt?`${oe(s/Ge,t<10*Ge?3:1)} \u0430.\u0435.`:t<1e3*Gt?`${oe(s/Gt,2)} \u0441\u0432. \u043B\u0435\u0442`:t<1e6*Gt?`${oe(s/Gt/1e3,2)} \u0442\u044B\u0441. \u0441\u0432. \u043B\u0435\u0442`:t<1e9*Gt?`${oe(s/Gt/1e6,2)} \u043C\u043B\u043D \u0441\u0432. \u043B\u0435\u0442`:`${oe(s/Gt/1e9,2)} \u043C\u043B\u0440\u0434 \u0441\u0432. \u043B\u0435\u0442`}function Ys(s){let t=Math.abs(s);return t<.05?"0 \u043C/\u0441":t<1e3?`${oe(s,1)} \u043C/\u0441`:t<.01*jn?`${oe(s/1e3,1)} \u043A\u043C/\u0441`:t<100*jn?`${oe(s/jn,2)} c`:t<.1*Gt?`${oe(s/Ge,2)} \u0430.\u0435./\u0441`:t<1e3*Gt?`${oe(s/Gt,2)} \u0441\u0432.\u0433./\u0441`:t<1e6*Gt?`${oe(s/Gt/1e3,2)} \u0442\u044B\u0441. \u0441\u0432.\u0433./\u0441`:`${oe(s/Gt/1e6,2)} \u043C\u043B\u043D \u0441\u0432.\u0433./\u0441`}function Vr(s){return s>.05*mi?`${oe(s/mi,3)} M\u2609`:s>.1*ts?`${oe(s/ts,3)} M\u2643`:s>1e-4*Qn?`${oe(s/Qn,3)} M\u2295`:`${oe(s,2)} \u043A\u0433`}function Gr(s){return s>2e8?`${oe(s/6957e5,3)} R\u2609 (${ye(s)})`:s>.3*Fn?`${oe(s/1e3,0)} \u043A\u043C (${oe(s/Fn,2)} R\u2295)`:ye(s)}function ls(s){let t=Math.abs(s),e=s<0?"\u2212":"";return t<120?`${e}${oe(t,1)} \u0441`:t<2*3600?`${e}${oe(t/60,1)} \u043C\u0438\u043D`:t<2*ze?`${e}${oe(t/3600,2)} \u0447`:t<Hs?`${e}${oe(t/ze,2)} \u0441\u0443\u0442`:`${e}${oe(t/Hs,2)} \u043B\u0435\u0442`}function ih(s){return`${oe(s,0)} K (${oe(s-273.15,0)} \xB0C)`}var Dt=s=>document.getElementById(s),_l=class{constructor(t){this.g=t,this.open=null,this._toastT=0,this.onceShown=new Set,document.querySelectorAll("[data-close]").forEach(e=>e.addEventListener("click",()=>this.close(e.dataset.close))),Dt("bSearch").onclick=()=>this.toggle("searchPanel"),Dt("bTime").onclick=()=>this.toggle("timePanel"),Dt("bSet").onclick=()=>this.toggle("settingsPanel"),Dt("bMap").onclick=()=>{this.close(),this.g.map.show()},Dt("bHome").onclick=()=>this.g.goHome(),Dt("pGo").onclick=()=>{this.g.selected&&(this.g.flyToSelected(),this.close("panel"))},Dt("pMore").onclick=()=>this.g.selectedMore(),Dt("bLand").onclick=()=>this.g.cam.takeoff(),Dt("bStop").onclick=()=>this.g.cam.cancelAuto(),Dt("bSlow").onclick=()=>this.g.speedStep(-1),Dt("bFast").onclick=()=>this.g.speedStep(1),this._buildTime(),this._buildSettings(),this._buildSearch();for(let e of["panel","searchPanel","timePanel","settingsPanel","side","vbtns","speedbar","ctx"])Dt(e).addEventListener("touchstart",n=>n.stopPropagation(),{passive:!0})}toggle(t){this.open===t?this.close(t):(this.close(),Dt(t).classList.remove("hidden"),this.open=t,t==="searchPanel"&&(this.renderSearch(""),setTimeout(()=>Dt("sInput").focus(),50)),t==="timePanel"&&this.refreshTime(),t==="settingsPanel"&&this._buildSettings())}close(t){let e=t?[t]:["panel","searchPanel","timePanel","settingsPanel"];if(t==="mapPanel"){this.g.map.hide();return}for(let i of e)Dt(i).classList.add("hidden");(!t||t===this.open)&&(this.open=null),(t==="panel"||!t)&&this.g.selectedPanelClosed?.()}toast(t,e){if(e){if(this.onceShown.has(e))return;this.onceShown.add(e)}let i=Dt("toast");i.textContent=t,i.classList.add("show"),clearTimeout(this._toastT),this._toastT=setTimeout(()=>i.classList.remove("show"),2600)}loading(t,e){let i=Dt("loading");if(e){i.style.opacity="0",setTimeout(()=>i.remove(),700);return}Dt("loadMsg").textContent=t}hud(t){Dt("locName").textContent=t.loc,Dt("locSub").textContent=t.locSub,Dt("spdVal").textContent=t.speed,Dt("spdSub").textContent=t.speedSub,Dt("speedTxt").textContent=t.speedSet,Dt("dateVal").textContent=t.date,Dt("tsVal").textContent=t.ts,Dt("fps").textContent=t.fps,Dt("bLand").classList.toggle("hidden",!t.landed),Dt("bStop").classList.toggle("hidden",!t.auto),this.open==="timePanel"&&(Dt("tDate").textContent=t.date)}showObject(t){Dt("pName").textContent=t.name,Dt("pClass").textContent=t.cls||"";let e=t.rows.filter(i=>i&&i[1]!=null&&i[1]!=="").map(([i,n])=>`<tr><td>${i}</td><td>${n}</td></tr>`).join("");if(Dt("pBody").innerHTML=`${e?`<table class="kv">${e}</table>`:""}${t.note?`<div class="note">${t.note}</div>`:""}`,t.list)for(let i of t.list){let n=document.createElement("div");n.className="res",n.innerHTML=`<div>${i.name}<div class="k" style="text-align:left">${i.sub||""}</div></div><div class="k">\u203A</div>`,n.onclick=i.onClick,Dt("pBody").appendChild(n)}Dt("pBody").scrollTop=0,Dt("pGo").textContent=t.goText||"\u041B\u0435\u0442\u0435\u0442\u044C \u0441\u044E\u0434\u0430",Dt("pGo").classList.toggle("hidden",!!t.noGo),Dt("pMore").textContent=t.moreText||"",Dt("pMore").classList.toggle("hidden",!t.moreText),this.open!=="panel"&&(this.close(),Dt("panel").classList.remove("hidden"),this.open="panel")}_buildTime(){let t=[["\u25FC \u041F\u0430\u0443\u0437\u0430",0],["\xD71",1],["\xD710",10],["\xD7100",100],["\xD71000",1e3],["\xD710\u2074",1e4],["\xD710\u2075",1e5],["\xD710\u2076",1e6],["\xD710\u2077",1e7],["\u2212\xD71000",-1e3],["\u2212\xD710\u2075",-1e5],["\u0421\u0435\u0439\u0447\u0430\u0441","now"]],e=Dt("tBtns");e.innerHTML="";for(let[i,n]of t){let r=document.createElement("button");r.textContent=i,r.onclick=()=>{this.g.setTimeScale(n),this.refreshTime()},r.dataset.v=n,e.appendChild(r)}}refreshTime(){let t=this.g.clock;for(let e of Dt("tBtns").children){let i=e.dataset.v;e.classList.toggle("sel",i==="now"?!1:Number(i)===0?t.paused:!t.paused&&Number(i)===t.scale)}}_buildSettings(){let t=this.g.settings,e=(i,n)=>`<div class="seg">${n.map(([r,a])=>`<button data-k="${i}" data-v="${r}" class="${String(t[i])===String(r)?"sel":""}">${a}</button>`).join("")}</div>`;Dt("setBody").innerHTML=`
      <div class="row"><div>\u0413\u0440\u0430\u0444\u0438\u043A\u0430</div>${e("preset",[["low","\u041D\u0438\u0437\u043A\u0430\u044F"],["medium","\u0421\u0440\u0435\u0434\u043D\u044F\u044F"],["high","\u0412\u044B\u0441\u043E\u043A\u0430\u044F"]])}</div>
      <div class="row"><div>\u0410\u0434\u0430\u043F\u0442\u0438\u0432\u043D\u043E\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435</div>${e("adaptive",[[!0,"\u0412\u043A\u043B"],[!1,"\u0412\u044B\u043A\u043B"]])}</div>
      <div class="row"><div>\u0426\u0435\u043B\u044C FPS</div>${e("fpsTarget",[[30,"30"],[45,"45"],[60,"60"]])}</div>
      <div class="row"><div>\u041E\u0440\u0431\u0438\u0442\u044B</div>${e("orbits",[[!0,"\u0412\u043A\u043B"],[!1,"\u0412\u044B\u043A\u043B"]])}</div>
      <div class="row"><div>\u041F\u043E\u0434\u043F\u0438\u0441\u0438</div>${e("labels",[[!0,"\u0412\u043A\u043B"],[!1,"\u0412\u044B\u043A\u043B"]])}</div>
      <div class="row"><div>\u041E\u0433\u0440\u0430\u043D\u0438\u0447\u0438\u0442\u0435\u043B\u044C \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0438 \u0443 \u043F\u043B\u0430\u043D\u0435\u0442</div>${e("limiter",[[!0,"\u0412\u043A\u043B"],[!1,"\u0412\u044B\u043A\u043B"]])}</div>
      <div class="row"><div>\u041E\u0431\u043B\u0430\u043A\u0430</div>${e("clouds",[[!0,"\u0412\u043A\u043B"],[!1,"\u0412\u044B\u043A\u043B"]])}</div>
      <div class="row"><div>\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C FPS</div>${e("showFps",[[!0,"\u0414\u0430"],[!1,"\u041D\u0435\u0442"]])}</div>
      <div class="row"><div>\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u0432\u0437\u0433\u043B\u044F\u0434\u0430</div>${e("sens",[[.6,"\u041D\u0438\u0437\u043A"],[1,"\u0421\u0440\u0435\u0434"],[1.6,"\u0412\u044B\u0441"]])}</div>
      <div class="note">\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435: \u043E\u0434\u0438\u043D \u043F\u0430\u043B\u0435\u0446 \u2014 \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F, \u0434\u0436\u043E\u0439\u0441\u0442\u0438\u043A \u2014 \u043B\u0435\u0442\u0435\u0442\u044C, \u0449\u0438\u043F\u043E\u043A \u0434\u0432\u0443\u043C\u044F \u043F\u0430\u043B\u044C\u0446\u0430\u043C\u0438 \u2014 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C, \u0442\u0430\u043F \u043F\u043E \u043E\u0431\u044A\u0435\u043A\u0442\u0443 \u2014 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F. \u041D\u0430 \u041F\u041A: \u043C\u044B\u0448\u044C, WASD, R/F \u2014 \u0432\u0432\u0435\u0440\u0445/\u0432\u043D\u0438\u0437, \u043A\u043E\u043B\u0435\u0441\u043E \u2014 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C.</div>
      <div class="note">\u0411\u0435\u0437\u0431\u0440\u0435\u0436\u044C\u0435 \xB7 \u0432\u0441\u0435 \u0442\u0435\u043A\u0441\u0442\u0443\u0440\u044B \u0438 \u043E\u0431\u044A\u0435\u043A\u0442\u044B \u0433\u0435\u043D\u0435\u0440\u0438\u0440\u0443\u044E\u0442\u0441\u044F \u043F\u0440\u043E\u0446\u0435\u0434\u0443\u0440\u043D\u043E.</div>`,Dt("setBody").querySelectorAll("button[data-k]").forEach(i=>{i.onclick=()=>{let n=i.dataset.v;n==="true"?n=!0:n==="false"?n=!1:isNaN(Number(n))||(n=Number(n)),this.g.setSetting(i.dataset.k,n),this._buildSettings()}})}_buildSearch(){let t=Dt("sInput");t.addEventListener("input",()=>this.renderSearch(t.value)),t.addEventListener("keydown",i=>{if(i.key==="Enter"){let n=this._results&&this._results[0];n&&this._pick(n)}});let e=this.g.searchChips();Dt("sChips").innerHTML="";for(let[i,n]of e){let r=document.createElement("button");r.textContent=i,r.onclick=()=>this.g.findNearest(n),Dt("sChips").appendChild(r)}}renderSearch(t){let e=this.g.search(t);this._results=e,Dt("sResults").innerHTML=e.length?"":`<div class="note">${t?"\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E \u0441\u0440\u0435\u0434\u0438 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0438\u0445 \u043E\u0431\u044A\u0435\u043A\u0442\u043E\u0432. \u041A\u043E\u0434 \u0437\u0432\u0435\u0437\u0434\u044B \u0438\u043C\u0435\u0435\u0442 \u0432\u0438\u0434 \xAB\u041C\u041F 5:-1003:2:15:0\xBB.":"\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435. \u041D\u0438\u0436\u0435 \u2014 \u043E\u0431\u044A\u0435\u043A\u0442\u044B \u0440\u044F\u0434\u043E\u043C."}</div>`;for(let i of e){let n=document.createElement("div");n.className="res",n.innerHTML=`<div>${i.name}<div class="k" style="text-align:left">${i.kind}</div></div><div class="k">${i.dist||""}</div>`,n.onclick=()=>this._pick(i),Dt("sResults").appendChild(n)}}_pick(t){this.close("searchPanel"),this.g.select(t.sel)}};var vl=class{constructor(t){this.c=t,this.ctx=t.getContext("2d"),this.w=1,this.h=1,this.dpr=1,this.f=1,this.rects=[],this.resize()}resize(){let t=Math.min(2,window.devicePixelRatio||1);this.dpr=t,this.w=window.innerWidth,this.h=window.innerHeight,this.c.width=Math.round(this.w*t),this.c.height=Math.round(this.h*t)}begin(t){let e=this.ctx;e.setTransform(this.dpr,0,0,this.dpr,0,0),e.clearRect(0,0,this.w,this.h),this.f=this.h/2/Math.tan(t*Math.PI/360),this.rects.length=0}project(t,e,i,n){if(i>=0)return null;let r=this.f/-i;return n.x=this.w/2+t*r,n.y=this.h/2-e*r,n}onScreen(t,e=0){return t.x>-e&&t.x<this.w+e&&t.y>-e&&t.y<this.h+e}_free(t,e,i,n){for(let r of this.rects)if(t<r[2]&&i>r[0]&&e<r[3]&&n>r[1])return!1;return this.rects.push([t,e,i,n]),!0}label(t,e,i,n={}){let r=this.ctx,a=Math.max(n.r||0,0);r.font=`${n.bold?"600 ":""}${n.size||12}px system-ui, sans-serif`;let o=r.measureText(i).width,l=a>22,c=l?t-o/2:t+Math.max(a,4)+6,h=l?e-a-8:e+4;return!n.force&&!this._free(c-2,h-12,c+o+2,h+4)?!1:(r.globalAlpha=n.alpha??.9,n.ring!==!1&&!l&&(r.strokeStyle=n.color||"rgba(160,200,255,0.8)",r.lineWidth=1,r.beginPath(),r.arc(t,e,Math.max(a+3,5),0,Math.PI*2),r.stroke()),r.fillStyle="rgba(0,0,0,0.55)",r.fillText(i,c+1,h+1),r.fillStyle=n.color||"#cfe0ff",r.fillText(i,c,h),n.sub&&(r.font="10px system-ui, sans-serif",r.fillStyle="rgba(170,185,220,0.85)",r.fillText(n.sub,c,h+12)),r.globalAlpha=1,!0)}brackets(t,e,i,n="#ffb86b"){let r=this.ctx,a=Math.max(i+8,14),o=Math.min(10,a*.6);r.strokeStyle=n,r.lineWidth=1.5,r.globalAlpha=.95,r.beginPath();for(let[l,c]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let h=t+l*a,d=e+c*a;r.moveTo(h,d-c*o),r.lineTo(h,d),r.lineTo(h-l*o,d)}r.stroke(),r.globalAlpha=1}edgeArrow(t,e,i,n,r="#ffb86b"){let a=this.ctx,o=t,l=-e;i>0&&Math.abs(o)+Math.abs(l)<1e-9&&(o=1);let c=Math.hypot(o,l)||1;o/=c,l/=c;let h=34,d=this.w/2-h,p=this.h/2-h,u=Math.min(d/Math.max(Math.abs(o),1e-6),p/Math.max(Math.abs(l),1e-6)),g=this.w/2+o*u,x=this.h/2+l*u;a.save(),a.translate(g,x),a.rotate(Math.atan2(l,o)),a.fillStyle=r,a.globalAlpha=.85,a.beginPath(),a.moveTo(12,0),a.lineTo(-6,-8),a.lineTo(-6,8),a.closePath(),a.fill(),a.restore(),a.font="11px system-ui, sans-serif",a.fillStyle=r;let f=a.measureText(n).width;a.fillText(n,Math.min(this.w-f-6,Math.max(6,g-f/2)),x+(l>0?-16:22)),a.globalAlpha=1}diamond(t,e,i="#7fd0ff"){let n=this.ctx;n.strokeStyle=i,n.lineWidth=1.5,n.beginPath(),n.moveTo(t,e-9),n.lineTo(t+9,e),n.lineTo(t,e+9),n.lineTo(t-9,e),n.closePath(),n.stroke()}};var ki=s=>document.getElementById(s),yl=class{constructor(t){this.g=t,this.panel=ki("mapPanel"),this.canvas=ki("mapCanvas"),this.ctx=this.canvas.getContext("2d"),this.open=!1,this.cx=0,this.cz=0,this.scale=120,this.img=null,this.imgL=1,this.stars=[],this.starsKey="",this.sel=null,this.cellCache=new Map,this.dirty=!0,this._t=0,ki("mapZoomIn").onclick=()=>this.zoom(1/2.5),ki("mapZoomOut").onclick=()=>this.zoom(2.5),ki("mapCenter").onclick=()=>{let e=this.g.camLocal;this.cx=e.x,this.cz=e.z,this.dirty=!0},ki("mapMode").classList.add("hidden"),this._bind()}resize(){let t=Math.min(2,window.devicePixelRatio||1);this.dpr=t,this.w=window.innerWidth,this.h=window.innerHeight,this.canvas.width=Math.round(this.w*t),this.canvas.height=Math.round(this.h*t),this.canvas.style.width=this.w+"px",this.canvas.style.height=this.h+"px",this.dirty=!0}show(){this.g.ui.close(),this.panel.classList.remove("hidden"),this.open=!0;let t=this.g.camLocal;this.cx=t.x,this.cz=t.z,this._shownOnce||(this.scale=120,this._shownOnce=!0),this.resize(),this._info()}hide(){this.panel.classList.add("hidden"),this.open=!1}zoom(t,e,i){let n=Math.min(400,Math.max(.02,this.scale*t));if(e!=null){let r=this.cx+(e-this.w/2)*this.scale,a=this.cz+(i-this.h/2)*this.scale;this.cx=r-(e-this.w/2)*n,this.cz=a-(i-this.h/2)*n}this.scale=n,this.dirty=!0}setGalaxyData(t,e){if(e.img&&e.imgN)return this._setAnalytic(t,e);let i=768,n=t.radius*1.3,r=new Float32Array(i*i*3),a=new Float32Array(i*i),o=2*n/i,l=(x,f)=>{for(let m=0;m<x.length;m+=8){let v=x[m],b=x[m+2],y=(v+n)/o,E=(b+n)/o;if(y<0||E<0||y>=i||E>=i)continue;let T=Math.max(.7,Math.min(10,x[m+3]/o*(f===0?.5:.8))),_=x[m+7],w=Math.ceil(T*1.5),D=Math.floor(y),C=Math.floor(E),I=0,N=[];for(let R=-w;R<=w;R++)for(let B=-w;B<=w;B++){let k=Math.exp(-(B*B+R*R)/(T*T));N.push(k),I+=k}let G=0;for(let R=-w;R<=w;R++)for(let B=-w;B<=w;B++){let k=N[G++]/I,O=D+B,Q=C+R;if(O<0||Q<0||O>=i||Q>=i)continue;let W=Q*i+O;f===2?a[W]+=k*_*1.6:(r[W*3]+=x[m+4]*_*k,r[W*3+1]+=x[m+5]*_*k,r[W*3+2]+=x[m+6]*_*k)}}};l(e.glow,1),l(e.stars,0),l(e.dust,2);let c=0,h=[];for(let x=0;x<i*i;x+=7){let f=r[x*3]+r[x*3+1]+r[x*3+2];f>0&&h.push(f)}h.sort((x,f)=>x-f),c=h.length?h[Math.floor(h.length*.995)]:1;let d=document.createElement("canvas");d.width=i,d.height=i;let p=d.getContext("2d"),u=p.createImageData(i,i),g=3/Math.max(c,1e-9);for(let x=0;x<i*i;x++){let f=Math.exp(-a[x]*.9);for(let m=0;m<3;m++){let v=1-Math.exp(-r[x*3+m]*g*f);u.data[x*4+m]=Math.round(255*Math.pow(v,.65))}u.data[x*4+3]=255}p.putImageData(u,0,0),this.img=d,this.imgL=n,this.dirty=!0}_setAnalytic(t,e){let i=e.imgN,n=t.radius*1.3,r=2*n/i,a=e.img.slice(),o=e.stars,l=0;for(let f=0;f<i*i*3;f+=3)l+=a[f]+a[f+1]+a[f+2];l/=i*i;let c=l*i*i/Math.max(1,o.length/8)*.1;for(let f=0;f<o.length;f+=8){let m=Math.floor((o[f]+n)/r),v=Math.floor((o[f+2]+n)/r);if(m<0||v<0||m>=i||v>=i)continue;let b=(v*i+m)*3,y=e.img[b]+e.img[b+1]+e.img[b+2],E=Math.min(o[f+7]*c,y*.6);a[b]+=o[f+4]*E,a[b+1]+=o[f+5]*E,a[b+2]+=o[f+6]*E}let h=[];for(let f=0;f<i*i;f+=5){let m=a[f*3]+a[f*3+1]+a[f*3+2];m>0&&h.push(m)}h.sort((f,m)=>f-m);let d=h.length?h[Math.floor(h.length*.997)]:1,p=document.createElement("canvas");p.width=i,p.height=i;let u=p.getContext("2d"),g=u.createImageData(i,i),x=2.2/Math.max(d,1e-12);for(let f=0;f<i*i;f++){for(let m=0;m<3;m++){let v=1-Math.exp(-a[f*3+m]*x*3);g.data[f*4+m]=Math.round(255*Math.pow(v,.8))}g.data[f*4+3]=Math.min(255,Math.max(g.data[f*4],g.data[f*4+1],g.data[f*4+2])*4)}u.putImageData(g,0,0),this.img=p,this.imgL=n,this.dirty=!0}_bind(){let t=this.canvas,e=new Map,i=null,n=0,r=0;t.addEventListener("touchstart",l=>{l.preventDefault();for(let c of l.changedTouches)e.set(c.identifier,{x:c.clientX,y:c.clientY});if(e.size===1&&(n=0,r=performance.now()),e.size===2){let[c,h]=[...e.values()];i={d:Math.hypot(c.x-h.x,c.y-h.y),x:(c.x+h.x)/2,y:(c.y+h.y)/2},n=999}},{passive:!1}),t.addEventListener("touchmove",l=>{l.preventDefault();for(let c of l.changedTouches){let h=e.get(c.identifier);if(!h)continue;let d=c.clientX-h.x,p=c.clientY-h.y;h.x=c.clientX,h.y=c.clientY,e.size===1&&(this.cx-=d*this.scale,this.cz-=p*this.scale,n+=Math.abs(d)+Math.abs(p),this.dirty=!0)}if(e.size===2&&i){let[c,h]=[...e.values()],d=Math.hypot(c.x-h.x,c.y-h.y);i.d>10&&this.zoom(i.d/d,(c.x+h.x)/2,(c.y+h.y)/2),i.d=d}},{passive:!1});let a=l=>{l.preventDefault();for(let c of l.changedTouches)e.size===1&&n<10&&performance.now()-r<450&&this._tap(c.clientX,c.clientY),e.delete(c.identifier);e.size<2&&(i=null)};t.addEventListener("touchend",a,{passive:!1}),t.addEventListener("touchcancel",a,{passive:!1});let o=null;t.addEventListener("mousedown",l=>{o={x:l.clientX,y:l.clientY,m:0}}),window.addEventListener("mousemove",l=>{if(!o||!this.open)return;let c=l.clientX-o.x,h=l.clientY-o.y;o.x=l.clientX,o.y=l.clientY,o.m+=Math.abs(c)+Math.abs(h),this.cx-=c*this.scale,this.cz-=h*this.scale,this.dirty=!0}),window.addEventListener("mouseup",l=>{o&&o.m<5&&this.open&&this._tap(l.clientX,l.clientY),o=null}),t.addEventListener("wheel",l=>{l.preventDefault(),this.zoom(l.deltaY>0?1.25:.8,l.clientX,l.clientY)},{passive:!1})}_collectStars(){let t=this.g.catalog,e=this.g.mw,i=this.w*this.scale,n=this.h*this.scale,r=`${Math.round(this.cx/(i/8))}|${Math.round(this.cz/(n/8))}|${Math.round(Math.log2(this.scale)*2)}`;if(r===this.starsKey)return;this.starsKey=r;let a=this.g.camLocal.y,o=Math.max(20,Math.min(i,n)*.12),l=e.density(this.cx,a,this.cz),c=e.pop,h=t.pools,d=i*1.2*n*1.2*2*o,p=[],u=0,g=0;for(let x=ai-1;x>=0;x--){if(x===ai-1&&this.scale>.25)continue;let f=h.young.frac[x]*c.y+h.disk.frac[x]*c.d+h.old.frac[x]*c.o,m=l*f*d;if(u+m>2200&&(u>50||m>2e4))break;let v=t.cellSize[x],b=Math.floor((this.cx-i*.6)/v),y=Math.floor((this.cx+i*.6)/v),E=Math.floor((this.cz-n*.6)/v),T=Math.floor((this.cz+n*.6)/v),_=Math.floor((a-o)/v),w=Math.floor((a+o)/v),D=(y-b+1)*(T-E+1)*(w-_+1);if(g+D>6e3)break;g+=D,u+=m;for(let C=b;C<=y;C++)for(let I=E;I<=T;I++)for(let N=_;N<=w;N++){let G=x+"|"+C+"|"+N+"|"+I,R=this.cellCache.get(G);R||(R=t.cache.get(G)||t.genCell(x,C,N,I),this.cellCache.set(G,R));for(let B of R)Math.abs(B.ly-a)<=o&&p.push(B)}}this.cellCache.size>3e4&&this.cellCache.clear();for(let x of this.g.realStars)p.push(x);this.stars=p}_w2s(t,e){return[this.w/2+(t-this.cx)/this.scale,this.h/2+(e-this.cz)/this.scale]}tick(t){this._t+=t,this._t>.5&&(this._t=0,this.dirty=!0),this.dirty&&(this.dirty=!1,this.draw())}draw(){let t=this.ctx;t.setTransform(this.dpr,0,0,this.dpr,0,0),t.fillStyle="#02030a",t.fillRect(0,0,this.w,this.h);let e=this.g.mw;if(this.img){let u=this.imgL,[g,x]=this._w2s(-u,-u),f=2*u/this.scale;t.globalAlpha=this.scale<1?Math.max(.15,this.scale):1,t.imageSmoothingEnabled=!0,t.drawImage(this.img,g,x,f,f),t.globalAlpha=1}let i=this.w*this.scale,n=Math.pow(10,Math.floor(Math.log10(i/3)));t.strokeStyle="rgba(120,150,220,0.10)",t.lineWidth=1,t.beginPath();let r=Math.floor((this.cx-i/2)/n)*n;for(let u=r;u<this.cx+i/2+n;u+=n){let[g]=this._w2s(u,0);t.moveTo(g,0),t.lineTo(g,this.h)}let a=this.h*this.scale,o=Math.floor((this.cz-a/2)/n)*n;for(let u=o;u<this.cz+a/2+n;u+=n){let[,g]=this._w2s(0,u);t.moveTo(0,g),t.lineTo(this.w,g)}t.stroke();let l=this.scale<6;if(this.drawn=[],l){this._collectStars();let u=[];for(let x of this.stars){let[f,m]=this._w2s(x.lx,x.lz);if(f<-10||m<-10||f>this.w+10||m>this.h+10)continue;let v=Math.max(x.phys.lum,1e-5),b=x.phys.kind==="blackhole",y=b?3:Math.max(.6,Math.min(4.5,1.2+.45*Math.log10(v))),E=b?[.7,.4,1]:x.col;t.fillStyle=`rgb(${Math.round(255*Math.min(1,E[0]))},${Math.round(255*Math.min(1,E[1]))},${Math.round(255*Math.min(1,E[2]))})`,t.beginPath(),t.arc(f,m,y,0,Math.PI*2),t.fill(),b&&(t.strokeStyle="#b08cff",t.beginPath(),t.arc(f,m,6,0,Math.PI*2),t.stroke()),this.drawn.push([f,m,x,v]),u.push([v*(x.real?1e4:1),f,m,x])}u.sort((x,f)=>f[0]-x[0]),t.font="11px system-ui, sans-serif";let g=[];for(let[,x,f,m]of u.slice(0,40)){let v=Qe(m),b=t.measureText(v).width,y=[x+6,f-10,x+8+b,f+3];g.some(E=>y[0]<E[2]&&y[2]>E[0]&&y[1]<E[3]&&y[3]>E[1])||(g.push(y),t.fillStyle="rgba(220,230,255,0.75)",t.fillText(v,x+6,f-1))}}else{t.font="12px system-ui, sans-serif",t.fillStyle="rgba(200,215,255,0.55)";let[u,g]=this._w2s(0,0);t.fillText("\u0426\u0435\u043D\u0442\u0440 \u0413\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0438 (\u0421\u0442\u0440\u0435\u043B\u0435\u0446 A*)",u+8,g-8)}let c=this.g.sunRec;{let[u,g]=this._w2s(c.lx,c.lz);t.strokeStyle="#ffd27a",t.lineWidth=1.5,t.beginPath(),t.arc(u,g,5,0,Math.PI*2),t.stroke(),t.fillStyle="#ffd27a",t.font="12px system-ui, sans-serif",t.fillText("\u0421\u043E\u043B\u043D\u0446\u0435",u+8,g+14)}let h=this.g.camLocal;{let[u,g]=this._w2s(h.x,h.z);t.strokeStyle="#6fd0ff",t.lineWidth=2,t.beginPath(),t.moveTo(u-9,g),t.lineTo(u+9,g),t.moveTo(u,g-9),t.lineTo(u,g+9),t.stroke(),t.beginPath(),t.arc(u,g,4,0,Math.PI*2),t.stroke()}if(this.sel){let u=this.sel.star?[this.sel.star.lx,this.sel.star.lz]:[this.sel.x,this.sel.z],[g,x]=this._w2s(u[0],u[1]);t.strokeStyle="#ffb86b",t.lineWidth=1.5,t.beginPath(),t.arc(g,x,10,0,Math.PI*2),t.stroke();let[f,m]=this._w2s(h.x,h.z);t.setLineDash([4,4]),t.beginPath(),t.moveTo(f,m),t.lineTo(g,x),t.stroke(),t.setLineDash([])}let d=n,p=d/this.scale;t.strokeStyle="#9fb3e6",t.lineWidth=2,t.beginPath(),t.moveTo(16,this.h-80),t.lineTo(16+p,this.h-80),t.stroke(),t.fillStyle="#9fb3e6",t.font="11px system-ui, sans-serif",t.fillText(ye(d*Gt),16,this.h-86),ki("mapTitle").textContent=l?"\u041A\u0430\u0440\u0442\u0430: \u043E\u043A\u0440\u0435\u0441\u0442\u043D\u043E\u0441\u0442\u0438":"\u041A\u0430\u0440\u0442\u0430 \u041C\u043B\u0435\u0447\u043D\u043E\u0433\u043E \u041F\u0443\u0442\u0438"}_tap(t,e){let i=null,n=22;if(this.drawn)for(let[r,a,o]of this.drawn){let l=Math.hypot(r-t,a-e);l<n&&(n=l,i=o)}if(i)this.sel={star:i};else{let r=this.cx+(t-this.w/2)*this.scale,a=this.cz+(e-this.h/2)*this.scale;this.sel={x:r,z:a}}this.dirty=!0,this._info()}_info(){let t=ki("mapInfo"),e=this.sel;if(!e){t.innerHTML='<div class="note">\u041F\u0435\u0440\u0435\u0442\u0430\u0441\u043A\u0438\u0432\u0430\u0439\u0442\u0435 \u043A\u0430\u0440\u0442\u0443, \u0449\u0438\u043F\u043E\u043A \u2014 \u043C\u0430\u0441\u0448\u0442\u0430\u0431. \u0422\u0430\u043F \u2014 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0437\u0432\u0435\u0437\u0434\u0443 \u0438\u043B\u0438 \u0442\u043E\u0447\u043A\u0443.</div>';return}let i=this.g.camLocal;if(e.star){let n=e.star,r=Math.hypot(n.lx-i.x,n.ly-i.y,n.lz-i.z);t.innerHTML=`<div><b>${Qe(n)}</b> <span class="k">${as(n).cls}</span></div><div class="k">${ye(r*Gt)} \u043E\u0442 \u0432\u0430\u0441</div><div class="sheetBtns"><button id="mGo" class="primary">\u041B\u0435\u0442\u0435\u0442\u044C</button><button id="mInfo">\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435</button></div>`,ki("mGo").onclick=()=>{this.hide(),this.g.select({type:"star",rec:n}),this.g.flyToSelected(),this.g.ui.close("panel")},ki("mInfo").onclick=()=>{this.hide(),this.g.select({type:"star",rec:n})}}else{let n=Math.hypot(e.x-i.x,e.z-i.z),r=Math.hypot(e.x,e.z);t.innerHTML=`<div><b>\u0422\u043E\u0447\u043A\u0430 \u0432 \u0413\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0435</b></div><div class="k">${ye(r*Gt)} \u043E\u0442 \u0446\u0435\u043D\u0442\u0440\u0430 \xB7 ${ye(n*Gt)} \u043E\u0442 \u0432\u0430\u0441</div><div class="sheetBtns"><button id="mGo" class="primary">\u041B\u0435\u0442\u0435\u0442\u044C \u043A \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0435\u0439 \u0437\u0432\u0435\u0437\u0434\u0435</button></div>`,ki("mGo").onclick=()=>{let a=this.g.catalog,o=Math.max(-300,Math.min(300,i.y)),l=a.findNearest({x:e.x,y:o,z:e.z,wx:NaN,wy:NaN,wz:NaN},c=>c.phys.kind==="star"&&c.phys.lum>.3,3e3,4e4);if(!l){this.g.ui.toast("\u0417\u0432\u0451\u0437\u0434 \u0440\u044F\u0434\u043E\u043C \u0441 \u0442\u043E\u0447\u043A\u043E\u0439 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E");return}this.hide(),this.g.select({type:"star",rec:l}),this.g.flyToSelected(),this.g.ui.close("panel")}}}};var P_={preset:"medium",adaptive:!0,fpsTarget:45,orbits:!0,labels:!0,limiter:!0,clouds:!0,showFps:!1,sens:1},Yd={star:"\u0417\u0432\u0435\u0437\u0434\u0430",planet:"\u041F\u043B\u0430\u043D\u0435\u0442\u0430",dwarf:"\u041A\u0430\u0440\u043B\u0438\u043A\u043E\u0432\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430",moon:"\u0421\u043F\u0443\u0442\u043D\u0438\u043A",whitedwarf:"\u0411\u0435\u043B\u044B\u0439 \u043A\u0430\u0440\u043B\u0438\u043A",neutron:"\u041D\u0435\u0439\u0442\u0440\u043E\u043D\u043D\u0430\u044F \u0437\u0432\u0435\u0437\u0434\u0430",blackhole:"\u0427\u0451\u0440\u043D\u0430\u044F \u0434\u044B\u0440\u0430"},ew=new be,nh=new be,sh=new U,$d=new Pt,Ml=new Jt,le={x:0,y:0};var Zd=1e7*Gt;function I_(s){let t=["id","code","name","type","seed","radius","Rd","zd","arms","pitch","armSharp","armStrength","armPhase","bulgeR","bulge","barLen","barAngle","axes","blobs","n0","sbh","youngBias","oldBias","dust","normAt","rot"],e={};for(let i of t)s[i]!==void 0&&(e[i]=s[i]);return JSON.parse(JSON.stringify(e))}var Sl=class{constructor(){this.settings={...P_,...this._loadSettings()},this.canvas=document.getElementById("gl"),this.engine=new Qo(this.canvas,this.settings.preset),this.ui=new _l(this),this.ui.loading("\u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u0412\u0441\u0435\u043B\u0435\u043D\u043D\u043E\u0439\u2026"),this.overlay=new vl(document.getElementById("overlay"));let t=Math.max(1,Math.min(3,(navigator.hardwareConcurrency||4)-1));this.pool=new tl("worker.js",t),this.clock=new el,this.mw=xd(),this.galaxies=[this.mw],this.sunRec={id:"real:sun",name:"\u0421\u043E\u043B\u043D\u0446\u0435",code:"\u0421\u043E\u043B\u043D\u0446\u0435",real:!0,gal:this.mw,wx:0,wy:0,wz:0,phys:{kind:"star",mass:1,lum:1,radius:1,temp:5772,stage:"ms",lumClass:"V",age:46e8},spec:"G2V",cls:"\u0416\u0451\u043B\u0442\u044B\u0439 \u043A\u0430\u0440\u043B\u0438\u043A",col:On(5772),vis:1,seed:1,band:-1},this.realStars=[this.sunRec,..._d(this.mw)];let e=[];for(let n of this.realStars){let r=this.mw.toLocal(ae.fromLY(n.wx,n.wy,n.wz));n.lx=r.x,n.ly=r.y,n.lz=r.z,e.push({x:r.x,y:r.y,z:r.z,r:n===this.sunRec?9:1.5})}this.catalog=new ol,this.catalog.setGalaxy(this.mw,this.realStars,e),this.catalog.setQuality(this.engine.quality.stars),this.sol=Ed(),this.sol.ref=this.sunRec,this.sysCache=new Map,this.system=null,this.sysRender=new fl(this.engine,this.pool),this.cam=new gl,this.cam.limiter=this.settings.limiter,this.cam.surfaceFn=(n,r)=>{let a=this.sysRender.views.get(n);return a&&a.lod?a.lod.heightAt(r.x,r.y,r.z):null},this.input=new xl(this.canvas,document.getElementById("joy"),{onKey:n=>this._key(n)}),this.input.sens=.0042*this.settings.sens,this.input.bindHold(document.getElementById("bUp"),n=>{this.input.vert=n?1:this.input.vert>0?0:this.input.vert}),this.input.bindHold(document.getElementById("bDn"),n=>{this.input.vert=n?-1:this.input.vert<0?0:this.input.vert}),this.map=new yl(this),this.selected=null,this.exposure=2.5,this.camLY={x:0,y:0,z:0},this.camLocal={x:0,y:0,z:0},this.frameN=0,this.fpsAvg=60,this.dtAvg=1/60,this._adaptT=0,this._fpsShow=0,this.starLabels=[],this.sfOrigin=null,this.sfVersion=-1,this.sfSys=void 0,this.cubeAt=null,this.cubePending=null,this.timeJump=!1,this._applyFps(),this._startPosition(),this._requestGalaxy(),window.addEventListener("resize",()=>this._resize()),this._resize(),this.last=performance.now(),this.ui.loading("",!0),this.ui.toast("\u0414\u043E\u0431\u0440\u043E \u043F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C \u0432 \u0411\u0435\u0437\u0431\u0440\u0435\u0436\u044C\u0435! \u0422\u0430\u043F \u043F\u043E \u043E\u0431\u044A\u0435\u043A\u0442\u0443 \u2014 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F, \u0434\u0436\u043E\u0439\u0441\u0442\u0438\u043A \u2014 \u043F\u043E\u043B\u0451\u0442, \u0449\u0438\u043F\u043E\u043A \u2014 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C.");let i=n=>{requestAnimationFrame(i),this._frame(n)};requestAnimationFrame(i)}_loadSettings(){try{return JSON.parse(localStorage.getItem("bzb.settings")||"{}")}catch{return{}}}setSetting(t,e){this.settings[t]=e;try{localStorage.setItem("bzb.settings",JSON.stringify(this.settings))}catch{}if(t==="preset"){this.engine.setPreset(e),this.catalog.setQuality(this.engine.quality.stars);for(let i of this.sysRender.views.values())i.lod&&i.lod.setQuality(this.engine.quality.terrainN,this.engine.quality.lodFactor,this.engine.quality.maxChunks);this._requestGalaxy(),this._resize()}t==="sens"&&(this.input.sens=.0042*e),t==="limiter"&&(this.cam.limiter=e),t==="showFps"&&this._applyFps(),t==="adaptive"&&!e&&this.engine.setRenderScale(this.engine.quality.scale)}_applyFps(){document.getElementById("fps").classList.toggle("hidden",!this.settings.showFps)}_resize(){let t=this.engine,e=window.innerWidth/Math.max(1,window.innerHeight),i=2*Math.atan(Math.tan(33*Math.PI/180)/Math.min(1,e))*180/Math.PI;t.camera.fov=Math.max(50,Math.min(80,i)),t.resize(!0),this.overlay.resize(),this.map.resize()}_startPosition(){this.sol.update(this.clock.t),this._setSystem(this.sol),this.placeNear(this.sol.find("earth"),3.6,.68,.22),this.cam.look(.18,-.05),this.cam.userSpeed=2e6}placeNear(t,e,i=.6,n=.2){let r=t.system;r!==this.system&&(r.update(this.clock.t),this._setSystem(r));let a=r.root,o=a.rel.x-t.rel.x,l=a.rel.y-t.rel.y,c=a.rel.z-t.rel.z,h=Math.hypot(o,l,c);h<1&&(o=1,l=0,c=0,h=1);let d=o/h,p=c/h,u=Math.cos(i),g=Math.sin(i),x=d*u-p*g,f=n,m=p*u+d*g,v=Math.hypot(x,f,m);x/=v,f/=v,m/=v;let b=e*t.radius;this.cam.cancelAuto&&(this.cam.auto=null),this.cam.frame&&this.cam.detach(),this.cam.landed=!1,this.cam.pos.copy(t.upos(new ae)).add(x*b,f*b,m*b),Ml.lookAt(new U(0,0,0),sh.set(-x,-f,-m),new U(0,1,0)),this.cam.q.setFromRotationMatrix(Ml),t.isStarLike()||this.cam.attach(t,!1)}_requestGalaxy(){let t=this.engine.quality,e=this.mw;this._galReq=(this._galReq||0)+1;let i=this._galReq;this.pool.submit({type:"galaxy",params:I_(e),nStars:t.galStars,nGlow:t.galGlow,nDust:t.galDust,imgN:640},-1e3,n=>{i===this._galReq&&(this.galParticles&&this.galParticles.dispose(),this.galParticles=new Jo(e,n),this.galData=n,this.engine.sky.setContent(this.galParticles),this.cubeAt=null,this.map.setGalaxyData(e,n))})}_updateSky(){let t=this.engine.sky;if(!this.galParticles)return;let e=this.camLocal;if(!this.cubeAt)this.cubePending={...e},t.request(),this.cubeAt={...e},this._cubeFull=!0;else{let r=Math.hypot(e.x-this.cubeAt.x,e.y-this.cubeAt.y,e.z-this.cubeAt.z),a=Math.hypot(e.x,e.y,e.z);r>Math.max(25,a*.01)&&t.face>=6&&(this.cubePending={...e},t.request(),this.cubeAt={...e})}let i=this._cubeFull||!t.ready?6:1;t.step(this.engine.renderer,i,r=>{if(r===0){let a=this.catalog.cap*.75;this.galParticles.setUniforms(this.cubePending,t.size/2,1,a,1)}})&&(this._cubeFull=!1)}getSystem(t){if(t===this.sunRec||t.id==="real:sun")return this.sol;let e=this.sysCache.get(t.id);if(e)return this.sysCache.delete(t.id),this.sysCache.set(t.id,e),e;if(e=kd(t),this.sysCache.set(t.id,e),this.sysCache.size>60){for(let[i,n]of this.sysCache)if(n!==this.system){this.sysCache.delete(i);break}}return e}_actR(t){return Math.max(.02,.006*Math.sqrt(Math.max(t.vis||t.phys.lum||0,0)))}_updateSystem(){let t=this.camLY,e=this.system;if(e&&e.ref){let a=e.ref;if(Math.hypot(a.wx-t.x,a.wy-t.y,a.wz-t.z)<this._actR(a)*1.5)return}let i=null,n=1;for(let a of this.catalog.active){let o=a.wx-t.x,l=a.wy-t.y,c=a.wz-t.z,h=this._actR(a);if(Math.abs(o)>h||Math.abs(l)>h||Math.abs(c)>h)continue;let d=Math.sqrt(o*o+l*l+c*c)/h;d<n&&(n=d,i=a)}let r=i?this.getSystem(i):null;r!==this.system&&this._setSystem(r)}_setSystem(t){if(this.system=t,t&&t.update(this.clock.t),this.sysRender.setSystem(t),t){let e=t.bodies.filter(i=>i.kind==="planet"||i.kind==="dwarf").length;this.ui.toast(`${t.name}: ${e?e+" "+rh(e,"\u043F\u043B\u0430\u043D\u0435\u0442\u0430","\u043F\u043B\u0430\u043D\u0435\u0442\u044B","\u043F\u043B\u0430\u043D\u0435\u0442"):"\u043F\u043B\u0430\u043D\u0435\u0442 \u043D\u0435\u0442"}`)}}_frame(t){let e=(t-this.last)/1e3;this.last=t,e>0||(e=1/60);let i=e;e=Math.min(e,.1),this.frameN++;let n=this.cam,r=this.input.consume();r.speedMul!==1&&(n.userSpeed=Math.min(Zd,Math.max(.5,n.userSpeed*r.speedMul))),(r.lookDX||r.lookDY)&&n.look(-r.lookDX,-r.lookDY),r.roll&&n.roll(r.roll*e*1.2),n.move(r.mx,r.my,r.mz,e),this.clock.step(e),this.system&&this.system.update(this.clock.t),n.update(this.system,e);for(let f of n.events.splice(0))this._camEvent(f);n.pos.toLY(this.camLY),this.mw.toLocal(n.pos,this.camLocal),this.catalog.update(this.camLocal),(this.frameN%3===0||!this.system)&&this._updateSystem();let a=this.engine;this._updateStarfield(),this._updateSky();let o=this._daylight();this._dayK=o;let l=Math.max(.15,Math.min(1,(this._sunEl+.12)/.4)),c=this._fluxAtCamera()*(1-this._airK*(1-l)),h=Math.min(3e3,Math.max(.02,1.6*Math.pow(Math.max(c,1e-12),-.85)));this.exposure=Math.exp(Math.log(this.exposure)+(Math.log(h)-Math.log(this.exposure))*(1-Math.exp(-e*2.5))),a.exposure=this.exposure;let d=Math.pow(2.5/this.exposure,.8);a.camera.quaternion.copy(n.qW),a.camera.near=n.alt<50?.05:.5,a.camera.updateProjectionMatrix();let p=a.pxPerRad,u=a.starfield.material.uniforms;u.uGain.value=14*d*(1-.985*o),u.uPx.value=Math.max(1,a.h/900),this.sfOrigin&&u.uCam.value.set(this.camLY.x-this.sfOrigin.x,this.camLY.y-this.sfOrigin.y,this.camLY.z-this.sfOrigin.z),a.skyMat.uniforms.uI.value=1*d*(1-.99*o);let g=a.quality;this.sysRender.quality=g,this.sysRender.update(n.pos,{camQuat:n.qW,px:p,time:this.clock.t,lightK:1,quality:g,showOrbits:this.settings.orbits,selected:this.selected&&this.selected.type==="body"?this.selected.body:null,labels:this.settings.labels,dotBoost:2,starDiskK:2.5/this.exposure,glowK:d,timeJump:this.timeJump,uiK:1.5/this.exposure*Math.max(0,1-1.5*this._dayK)}),this.timeJump=!1;let x=this._setupAtmosphere();a.time=t/1e3,a.render({atmo:x}),this._drawOverlay();for(let f of r.taps)this._tap(f.x,f.y);this._hud(i),this._adaptive(i),this.map.open&&this.map.tick(i)}_fluxAtCamera(){let t=this.system;if(!t||!t.root.star)return 1e-9;let e=t.root,i=Math.max(this.cam.pos.distTo(e.upos(L_)),e.radius*1.5);return e.star.lum/Fi/Math.pow(i/Ge,2)+1e-9}_daylight(){let t=this.cam,e=t.frame;if(this._airK=0,this._sunEl=1,!e||!e.atmo||!this.system)return 0;let i=Math.hypot(t.local.x,t.local.y,t.local.z),n=i-e.radius,r=e.atmo.top;if(n>r*.6)return 0;let a=this.system.root,o=a.rel.x-e.rel.x,l=a.rel.y-e.rel.y,c=a.rel.z-e.rel.z,h=Math.hypot(o,l,c)||1,d=t.local.x/i,p=t.local.y/i,u=t.local.z/i;if(t.corot){let m=e.orient,v=m[0]*d+m[1]*p+m[2]*u,b=m[3]*d+m[4]*p+m[5]*u,y=m[6]*d+m[7]*p+m[8]*u;d=v,p=b,u=y}let g=(d*o+p*l+u*c)/h,x=Math.min(1,(e.atmo.rayleigh[2]*e.atmo.H+e.atmo.mie[1]*(e.atmo.mieH||1200))/.29*1.2+(e.atmo.thick?1:0)),f=Math.min(1,Math.exp(-Math.max(0,n)/e.atmo.H)*6);return this._sunEl=g,this._airK=x*f,Math.min(1,Math.max(0,(g+.12)/.22))*x*f}_setupAtmosphere(){let t=this.sysRender.atmoTarget;if(!t||!this.system)return!1;let e=t.body,i=this.engine,n=Oi(e.orient,-e._rel.x,-e._rel.y,-e._rel.z,{});Ml.makeRotationFromQuaternion(this.cam.qW);let r=e.orient;$d.set(r[0],r[3],r[6],r[1],r[4],r[7],r[2],r[5],r[8]);let a=new Pt().setFromMatrix4(Ml),o=$d.multiply(a),l=this.system.root,c=Oi(r,l.rel.x-e.rel.x,l.rel.y-e.rel.y,l.rel.z-e.rel.z,{}),h=Math.hypot(c.x,c.y,c.z)||1,d=t.F*4.5,p=t.starCol;return i.atmo.setup({camP:n,viewToPlanet:o,R:e.radius,atmo:e.atmo,clouds:e.clouds,cloudsEnabled:this.settings.clouds&&i.quality.clouds,sunP:sh.set(c.x/h,c.y/h,c.z/h),sunI:new U(p[0]*d,p[1]*d,p[2]*d),flat:t.view&&t.view.flat||0,time:this.clock.t,steps:i.quality.atmoSteps}),!0}_updateStarfield(){let t=this.catalog,e=this.system?this.system.ref:null,i=this.camLY,n=!this.sfOrigin||Math.hypot(i.x-this.sfOrigin.x,i.y-this.sfOrigin.y,i.z-this.sfOrigin.z)>2e3;if(t.version===this.sfVersion&&e===this.sfSys&&!n)return;this.sfVersion=t.version,this.sfSys=e,this.sfOrigin={x:Math.round(i.x),y:Math.round(i.y),z:Math.round(i.z)};let r=e?t.active.filter(a=>a!==e):t.active;this.engine.starfield.rebuild(r,this.sfOrigin),this._starLabelT=0}_viewDir(t,e,i){return sh.set(t,e,i).applyQuaternion(nh)}_drawOverlay(){let t=this.overlay,e=this.engine;t.begin(e.camera.fov),nh.copy(this.cam.qW).invert();let i=t.h/e.h,n=this.selected,r=this.settings.labels;if(r){let l=this.sysRender.labels.slice().sort((c,h)=>(h.kind==="star")-(c.kind==="star")||h.px-c.px);for(let c of l){if(!t.project(c.vx,c.vy,c.vz,le)||!t.onScreen(le,20))continue;let h=c.px*i;if(h>t.h*.35)continue;let d=c.kind==="moon"?"#9fd8c0":c.kind==="star"?"#ffe2a8":c.kind==="dwarf"?"#c8b0ff":"#cfe0ff";t.label(le.x,le.y,c.name,{r:h,color:d,alpha:c.kind==="moon"?.75:.9})}}this._starLabelT=(this._starLabelT||0)-1,this._starLabelT<=0&&(this._pickStarLabels(),this._starLabelT=20);let a=[];if(this.system)for(let l of this.system.bodies){if(!l._rel||!(l._px>2))continue;let c=this._viewDir(l._rel.x,l._rel.y,l._rel.z);t.project(c.x,c.y,c.z,le)&&a.push([le.x,le.y,l._px*i*(l.atmo?1.03:1)])}if(this.disks=a,r)for(let l of this.starLabels){let c=this._viewDir(l.wx-this.camLY.x,l.wy-this.camLY.y,l.wz-this.camLY.z);!t.project(c.x,c.y,c.z,le)||!t.onScreen(le)||a.some(h=>Math.hypot(h[0]-le.x,h[1]-le.y)<h[2]+4)||this._dayK>.3||t.label(le.x,le.y,Qe(l),{r:2,color:"#ffe9c4",alpha:.7,ring:!1,size:11})}if(n){let l=this._selView(n);l&&(t.project(l.x,l.y,l.z,le)&&t.onScreen(le)?(t.brackets(le.x,le.y,l.r*i),(!r||n.type==="star")&&t.label(le.x,le.y,this._selName(n),{r:l.r*i+6,color:"#ffcf96",force:!0,ring:!1,sub:ye(l.d)})):t.edgeArrow(l.x,l.y,l.z,this._selName(n)))}let o=this.cam.auto;if(o){let c=o.target.getUPos().sub(this.cam.pos,{}),h=this._viewDir(c.x,c.y,c.z);t.project(h.x,h.y,h.z,le)&&t.onScreen(le)&&t.diamond(le.x,le.y)}}_pickStarLabels(){let t=this.camLY,e=this.system?this.system.ref:null,i=[];for(let r of this.catalog.active){if(r===e||!(r.vis>0))continue;let a=(r.wx-t.x)**2+(r.wy-t.y)**2+(r.wz-t.z)**2,o=r.vis/Math.max(a,1e-10);(i.length<10||o>i[i.length-1].I)&&(i.push({s:r,I:o}),i.sort((l,c)=>c.I-l.I),i.length>10&&i.pop())}let n=.002;this.starLabels=i.filter(r=>r.I>n||r.s.real).map(r=>r.s)}_selName(t){return t.type==="body"?t.body.name:Qe(t.rec)}_selView(t){if(t.type==="body"){let a=t.body;if(a.system!==this.system||!a._rel){let l=a.system;l!==this.system&&l.update(this.clock.t);let c=a.upos(new ae).sub(this.cam.pos,{}),h=Math.hypot(c.x,c.y,c.z),d=this._viewDir(c.x,c.y,c.z);return{x:d.x,y:d.y,z:d.z,r:a.radius/h*this.engine.pxPerRad,d:h}}let o=this._viewDir(a._rel.x,a._rel.y,a._rel.z);return{x:o.x,y:o.y,z:o.z,r:a._px||0,d:a._dist}}let e=t.rec,i=Gs(e).sub(this.cam.pos,{}),n=Math.hypot(i.x,i.y,i.z),r=this._viewDir(i.x,i.y,i.z);return{x:r.x,y:r.y,z:r.z,r:2,d:n}}_tap(t,e){let i=this.overlay;nh.copy(this.cam.qW).invert();let n=i.h/this.engine.h,r=null,a=1/0;if(this.system){let h=null,d=1/0;for(let p of this.system.bodies){if(!p._rel)continue;let u=this._viewDir(p._rel.x,p._rel.y,p._rel.z);if(!i.project(u.x,u.y,u.z,le))continue;let g=(p._px||0)*n,x=Math.hypot(le.x-t,le.y-e);if(x<g&&p._dist<d&&(h=p,d=p._dist),!(p.isStarLike()||p.kind==="planet"||p.kind==="dwarf"||p.kind==="moon"&&(p.parent===this.sysRender.focus||g>1.5)))continue;let m=x-g-(p.kind==="moon"?0:4);x<g+26&&m<a&&(a=m,r={type:"body",body:p})}h&&(!r||r.body!==h)&&a>-2&&(r={type:"body",body:h},a=-1)}let o=this.camLY,l=this.system?this.system.ref:null,c=this.engine.starfield.material.uniforms.uGain.value;for(let h of this.catalog.active){if(h===l)continue;let d=h.wx-o.x,p=h.wy-o.y,u=h.wz-o.z,g=d*d+p*p+u*u,x=(h.vis||0)/Math.max(g,1e-12)*c,f=h.phys.kind==="blackhole";if(x<.01&&!(f&&g<400))continue;let m=this._viewDir(d,p,u);if(!i.project(m.x,m.y,m.z,le))continue;let v=Math.hypot(le.x-t,le.y-e);if(v>24)continue;let b=v-Math.min(10,3*Math.log10(1+x*10));b<a&&(a=b,r={type:"star",rec:h})}r?this.select(r):this.ui.open==="panel"&&this.ui.close("panel")}select(t){t&&(t.type==="star"&&this.system&&this.system.ref===t.rec&&(t={type:"body",body:this.system.root}),this.selected=t,this.ui.showObject(this.objectInfo(t)))}selectedPanelClosed(){}objectInfo(t){return t.type==="star"?this._starInfo(t.rec):this._bodyInfo(t.body)}_distTo(t){return this.cam.pos.distTo(t)}_starInfo(t){let e=t.phys,i=as(t),n=this._distTo(Gs(t)),r=[];if(r.push(["\u0420\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435",ye(n)]),e.kind==="blackhole"){let c=2*Ei*e.mass*mi/(jn*jn);r.push(["\u041C\u0430\u0441\u0441\u0430",`${ke(e.mass,2)} M\u2609`],["\u0420\u0430\u0434\u0438\u0443\u0441 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430",ye(c)])}else r.push(["\u0421\u043F\u0435\u043A\u0442\u0440\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u043B\u0430\u0441\u0441",i.spec],["\u041C\u0430\u0441\u0441\u0430",`${ke(e.mass,3)} M\u2609`],["\u0420\u0430\u0434\u0438\u0443\u0441",Gr(e.radius*ri)],["\u0421\u0432\u0435\u0442\u0438\u043C\u043E\u0441\u0442\u044C",`${ke(e.lum,4)} L\u2609`],["\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430",`${ke(e.temp,0)} K`]);e.age&&r.push(["\u0412\u043E\u0437\u0440\u0430\u0441\u0442",`${ke(e.age/1e9,2)} \u043C\u043B\u0440\u0434 \u043B\u0435\u0442`]),e.pulsar&&r.push(["\u041F\u0443\u043B\u044C\u0441\u0430\u0440",`\u043F\u0435\u0440\u0438\u043E\u0434 ${ls(e.spin||1)}`]);let o=this.getSystem(t).bodies.filter(c=>c.kind==="planet"||c.kind==="dwarf").length;r.push(["\u041F\u043B\u0430\u043D\u0435\u0442",String(o)]),r.push(["\u041A\u043E\u0434",t.code]);let l=t===this.sunRec?"\u041D\u0430\u0448\u0430 \u0437\u0432\u0435\u0437\u0434\u0430.":t.real?"\u0420\u0435\u0430\u043B\u044C\u043D\u0430\u044F \u0437\u0432\u0435\u0437\u0434\u0430; \u043F\u043B\u0430\u043D\u0435\u0442\u043D\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430 \u0441\u0433\u0435\u043D\u0435\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u0430.":null;return{name:Qe(t),cls:i.cls+(i.spec&&i.spec!=="BH"?` \xB7 ${i.spec}`:""),rows:r,note:l,moreText:o?"\u041F\u043B\u0430\u043D\u0435\u0442\u044B":""}}_bodyInfo(t){let e=[],i=t.system===this.system&&t._dist!=null?t._dist:this._distTo(t.upos(new ae));e.push(["\u0420\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435",ye(Math.max(0,i-t.radius))]);let n=t.phys||{};if(t.isStarLike()){let a=t.star||{};t.kind==="blackhole"?e.push(["\u041C\u0430\u0441\u0441\u0430",Vr(t.mass)],["\u0420\u0430\u0434\u0438\u0443\u0441 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430",ye(t.radius)]):e.push(["\u041C\u0430\u0441\u0441\u0430",Vr(t.mass)],["\u0420\u0430\u0434\u0438\u0443\u0441",Gr(t.radius)],["\u0421\u0432\u0435\u0442\u0438\u043C\u043E\u0441\u0442\u044C",`${ke(a.lum/Fi,4)} L\u2609`],["\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438",`${ke(a.temp,0)} K`]),a.age&&e.push(["\u0412\u043E\u0437\u0440\u0430\u0441\u0442",`${ke(a.age/1e9,2)} \u043C\u043B\u0440\u0434 \u043B\u0435\u0442`]),e.push(["\u041F\u0435\u0440\u0438\u043E\u0434 \u0432\u0440\u0430\u0449\u0435\u043D\u0438\u044F",ls(Math.abs(t.rotPeriod))])}else{e.push(["\u041C\u0430\u0441\u0441\u0430",Vr(t.mass)],["\u0420\u0430\u0434\u0438\u0443\u0441",Gr(t.radius)]),e.push(["\u041F\u043B\u043E\u0442\u043D\u043E\u0441\u0442\u044C",`${ke(t.mass/(4/3*Math.PI*t.radius**3),0)} \u043A\u0433/\u043C\xB3`]),e.push(["\u0423\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0433\u043E \u043F\u0430\u0434\u0435\u043D\u0438\u044F",`${ke(t.gravity,2)} \u043C/\u0441\xB2 (${ke(t.gravity/9.81,2)} g)`]),e.push(["\u0412\u0442\u043E\u0440\u0430\u044F \u043A\u043E\u0441\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F",Ys(t.escapeV)]),t.orbit&&e.push(["\u0411\u043E\u043B\u044C\u0448\u0430\u044F \u043F\u043E\u043B\u0443\u043E\u0441\u044C",ye(t.orbit.a)],["\u042D\u043A\u0441\u0446\u0435\u043D\u0442\u0440\u0438\u0441\u0438\u0442\u0435\u0442",ke(t.orbit.e,3)],["\u041E\u0440\u0431\u0438\u0442\u0430\u043B\u044C\u043D\u044B\u0439 \u043F\u0435\u0440\u0438\u043E\u0434",ls(t.orbit.period)]),e.push(["\u0421\u0443\u0442\u043A\u0438 (\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435)",t.locked?`${ls(Math.abs(t.rotPeriod))} (\u043F\u0440\u0438\u043B\u0438\u0432\u043D\u044B\u0439 \u0437\u0430\u0445\u0432\u0430\u0442)`:`${ls(Math.abs(t.rotPeriod))}${t.rotPeriod<0?", \u043E\u0431\u0440\u0430\u0442\u043D\u043E\u0435":""}`]),n.T&&e.push(["\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430",ih(n.T)]),n.P!=null&&n.P>0&&e.push(["\u0414\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0443 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438",`${ke(n.P,n.P<.01?6:2)} \u0431\u0430\u0440`]),n.comp&&e.push(["\u0410\u0442\u043C\u043E\u0441\u0444\u0435\u0440\u0430",n.comp]),n.albedo!=null&&e.push(["\u0410\u043B\u044C\u0431\u0435\u0434\u043E",ke(n.albedo,2)]),n.wmf!=null&&n.wmf>.001&&e.push(["\u0414\u043E\u043B\u044F \u0432\u043E\u0434\u044B \u043F\u043E \u043C\u0430\u0441\u0441\u0435",`${ke(n.wmf*100,1)}%`]),t.rings&&e.push(["\u041A\u043E\u043B\u044C\u0446\u0430",`${ye(t.rings.inner)} \u2013 ${ye(t.rings.outer)}`]);let a=t.children.length;a&&e.push(["\u0421\u043F\u0443\u0442\u043D\u0438\u043A\u043E\u0432",String(a)])}let r=null;return t.surf&&t.surf.kind==="terrain"?r="\u041C\u043E\u0436\u043D\u043E \u043F\u0440\u0438\u0437\u0435\u043C\u043B\u0438\u0442\u044C\u0441\u044F: \u043F\u043E\u0434\u043B\u0435\u0442\u0438\u0442\u0435 \u043A \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438.":t.surf&&t.surf.kind==="gas"&&(r="\u0413\u0430\u0437\u043E\u0432\u044B\u0439 \u0433\u0438\u0433\u0430\u043D\u0442: \u0442\u0432\u0451\u0440\u0434\u043E\u0439 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438 \u043D\u0435\u0442."),{name:t.name,cls:t.cls||Yd[t.kind],rows:e,note:r,moreText:t.children.length?t.isStarLike()?"\u041F\u043B\u0430\u043D\u0435\u0442\u044B":`\u0421\u043F\u0443\u0442\u043D\u0438\u043A\u0438 (${t.children.length})`:""}}selectedMore(){let t=this.selected;if(!t)return;let e=[],i="",n;t.type==="star"?(n=this.getSystem(t.rec).root,i=`\u0421\u0438\u0441\u0442\u0435\u043C\u0430 ${Qe(t.rec)}`):(n=t.body,i=n.isStarLike()?n.system.name:`\u0421\u043F\u0443\u0442\u043D\u0438\u043A\u0438: ${n.name}`),n.system.update(this.clock.t);for(let a of n.children)e.push({name:a.name,sub:`${a.cls} \xB7 ${ye(a.orbit?a.orbit.a:0)}`,onClick:()=>this.select({type:"body",body:a})});this.ui.showObject({name:i,cls:`${e.length} ${n.isStarLike()?rh(e.length,"\u043E\u0431\u044A\u0435\u043A\u0442","\u043E\u0431\u044A\u0435\u043A\u0442\u0430","\u043E\u0431\u044A\u0435\u043A\u0442\u043E\u0432"):rh(e.length,"\u0441\u043F\u0443\u0442\u043D\u0438\u043A","\u0441\u043F\u0443\u0442\u043D\u0438\u043A\u0430","\u0441\u043F\u0443\u0442\u043D\u0438\u043A\u043E\u0432")}`,rows:[],list:e,noGo:!1,goText:`\u041B\u0435\u0442\u0435\u0442\u044C: ${n.name}`,moreText:""}),this.selected={type:"body",body:n}}_target(t){if(t.type==="body"){let a=t.body,o=a.system,l;a.isStarLike()?l=a.kind==="blackhole"?a.radius*60:Math.max(a.radius*8,.25*Ge*Math.sqrt(Math.max(a.star.lum/Fi,1e-4))*.2):a.rings?l=a.rings.outer*2.4:a.surf&&a.surf.kind==="gas"?l=a.radius*3.5:l=a.radius*3.2;let c=new ae;return{name:a.name,radius:a.radius,body:a.isStarLike()?null:a,arrive:l,getUPos:()=>(o!==this.system&&o.update(this.clock.t),a.upos(c))}}let e=t.rec,i=e.phys,n=Math.max(i.radius*ri,1),r;return i.kind==="blackhole"?r=n*60:r=Math.max(n*20,1.2*Ge*Math.sqrt(Math.max(i.lum,1e-5))),{name:Qe(e),radius:n,arrive:r,getUPos:()=>Gs(e),rec:e}}flyToSelected(){this.selected&&this.cam.flyTo(this._target(this.selected))}goHome(){this.select({type:"body",body:this.sol.find("earth")}),this.flyToSelected(),this.ui.close("panel")}_camEvent(t){if(t.type==="toast")this.ui.toast(t.text,t.once);else if(t.type==="arrive"){let e=t.target;this.cam.userSpeed=Math.max(10,(e.arrive||1e7)/4),e.rec&&(this._updateSystem(),this.system&&this.system.ref===e.rec&&(this.selected={type:"body",body:this.system.root})),this.ui.toast(`\u041F\u0440\u0438\u0431\u044B\u0442\u0438\u0435: ${e.name}`)}else t.type==="landed"&&this.ui.toast(`\u041F\u043E\u0441\u0430\u0434\u043A\u0430: ${t.body.name}. \u0414\u0436\u043E\u0439\u0441\u0442\u0438\u043A \u2014 \u0438\u0434\u0442\u0438, \u25B2 \u0438\u043B\u0438 \xAB\u0412\u0437\u043B\u0451\u0442\xBB \u2014 \u043F\u043E\u0434\u043D\u044F\u0442\u044C\u0441\u044F.`)}speedStep(t){this.cam.userSpeed=Math.min(Zd,Math.max(.5,this.cam.userSpeed*Math.pow(10,t*.5)))}setTimeScale(t){let e=this.clock;if(t==="now"){e.setNow(),e.scale=1,e.paused=!1,this.timeJump=!0;return}if(t===0){e.paused=!e.paused;return}e.paused=!1,e.scale=t}_allBodies(){let t=[...this.sol.bodies];if(this.system&&this.system!==this.sol)for(let e of this.system.bodies)t.push(e);return t}search(t){t=(t||"").trim().toLowerCase();let e=[],i=this.camLY,n=h=>({name:Qe(h),kind:as(h).cls,dist:ye(Math.hypot(h.wx-i.x,h.wy-i.y,h.wz-i.z)*Gt),sel:{type:"star",rec:h},_d:Math.hypot(h.wx-i.x,h.wy-i.y,h.wz-i.z)}),r=h=>{let d=h.system;d!==this.system&&d.update(this.clock.t);let p=this._distTo(h.upos(new ae));return{name:h.name,kind:`${h.cls||Yd[h.kind]}${d!==this.system?" \xB7 "+d.name:""}`,dist:ye(p),sel:{type:"body",body:h},_d:p/Gt}};if(!t){if(this.system)for(let d of this.system.bodies)(d.kind!=="moon"||d.children.length)&&e.push(r(d));let h=this.catalog.active.filter(d=>!this.system||d!==this.system.ref).map(d=>[d,Math.hypot(d.wx-i.x,d.wy-i.y,d.wz-i.z)]).sort((d,p)=>d[1]-p[1]).slice(0,12);for(let[d]of h)e.push(n(d));return e.slice(0,40)}let a=this.catalog.byCode(t.toUpperCase())||this.catalog.byCode(t);a&&e.push(n(a));for(let h of this._allBodies())h.name.toLowerCase().includes(t)&&e.push(r(h));for(let h of this.realStars)(h.name.toLowerCase().includes(t)||h.code&&h.code.toLowerCase().includes(t))&&e.push(n(h));let o=0;for(let h of this.catalog.active)if(!h.real&&Qe(h).toLowerCase().startsWith(t)&&(e.push(n(h)),++o>30))break;let l=new Set,c=[];for(let h of e){let d=h.sel.type==="body"?h.sel.body.id:h.sel.rec.id;l.has(d)||(l.add(d),c.push(h))}return c.sort((h,d)=>d.name.toLowerCase().startsWith(t)-h.name.toLowerCase().startsWith(t)||h._d-d._d),c.slice(0,40)}searchChips(){return[["\u0411\u043B\u0438\u0436\u0430\u0439\u0448\u0430\u044F \u0447\u0451\u0440\u043D\u0430\u044F \u0434\u044B\u0440\u0430","blackhole"],["\u041D\u0435\u0439\u0442\u0440\u043E\u043D\u043D\u0430\u044F \u0437\u0432\u0435\u0437\u0434\u0430","neutron"],["\u0411\u0435\u043B\u044B\u0439 \u043A\u0430\u0440\u043B\u0438\u043A","whitedwarf"],["\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0433\u0438\u0433\u0430\u043D\u0442","giant"],["\u0413\u043E\u043B\u0443\u0431\u0430\u044F \u0437\u0432\u0435\u0437\u0434\u0430","blue"],["\u0417\u0435\u043C\u043B\u0435\u043F\u043E\u0434\u043E\u0431\u043D\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430","earthlike"],["\u0413\u0430\u0437\u043E\u0432\u044B\u0439 \u0433\u0438\u0433\u0430\u043D\u0442 \u0441 \u043A\u043E\u043B\u044C\u0446\u0430\u043C\u0438","ringed"]]}findNearest(t){let e=this.camLY,i=this.camLocal,n={x:i.x,y:i.y,z:i.z,wx:e.x,wy:e.y,wz:e.z},r={blackhole:c=>c.phys.kind==="blackhole",neutron:c=>c.phys.kind==="neutron",whitedwarf:c=>c.phys.kind==="whitedwarf",giant:c=>c.phys.kind==="star"&&(c.phys.stage==="giant"||c.phys.stage==="rsg")&&c.phys.temp<5200,blue:c=>c.phys.kind==="star"&&c.phys.temp>1e4};if(r[t]){let c=this.catalog.findNearest(n,r[t],5e3,8e4);if(!c){this.ui.toast("\u041D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E \u043F\u043E\u0431\u043B\u0438\u0437\u043E\u0441\u0442\u0438");return}this.ui.close("searchPanel"),this.select({type:"star",rec:c});return}let a=t==="earthlike"?c=>/Землеподобная|Океаническая/.test(c.cls)||/земного типа/.test(c.cls)&&c.mass<3*597e22&&c.phys.T>240&&c.phys.T<330:c=>!!c.rings&&c.surf&&c.surf.kind==="gas"&&Math.max(...c.rings.bands.map(h=>h[2]))>.3,o=this.catalog.active.filter(c=>c.phys.kind==="star"&&c.phys.mass<8).map(c=>[c,Math.hypot(c.wx-e.x,c.wy-e.y,c.wz-e.z)]).sort((c,h)=>c[1]-h[1]),l=performance.now();for(let[c]of o){let h=this.getSystem(c),d=h.bodies.find(p=>p.kind==="planet"&&a(p)&&!(h===this.sol&&t==="earthlike"&&p.id==="earth"));if(d){this.ui.close("searchPanel"),this.select({type:"body",body:d});return}if(performance.now()-l>400)break}this.ui.toast("\u041D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E \u0441\u0440\u0435\u0434\u0438 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0438\u0445 \u0437\u0432\u0451\u0437\u0434 \u2014 \u043E\u0442\u043B\u0435\u0442\u0438\u0442\u0435 \u0434\u0430\u043B\u044C\u0448\u0435 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435")}_key(t){t.code==="KeyM"?this.map.open?this.map.hide():this.map.show():t.code==="KeyH"?this.goHome():t.code==="KeyG"?this.flyToSelected():t.code==="Escape"?(this.ui.close(),this.map.hide()):t.code==="KeyT"?this.ui.toggle("timePanel"):(t.code==="Slash"||t.code==="KeyK")&&(t.preventDefault?.(),this.ui.toggle("searchPanel"))}_hud(t){if(this._fpsShow+=t,this.fpsAvg=this.fpsAvg*.95+1/Math.max(t,.001)*.05,this.frameN%6!==0)return;let e=this.cam,i,n;if(e.frame)i=e.frame.name,n=e.landed?`\u043D\u0430 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438 \xB7 ${this.system?this.system.name:""}`:`\u0432\u044B\u0441\u043E\u0442\u0430 ${ye(Math.max(0,e.alt))}`;else if(this.system){i=this.system.name;let a=e.nearBody;n=a?`${a.name}: ${ye(Math.max(0,e.alt))}`:""}else{let a=this.camLocal,o=Math.hypot(a.x,a.z),l=this.mw;o<l.bulgeR*1.3&&Math.abs(a.y)<3e3?i="\u041C\u043B\u0435\u0447\u043D\u044B\u0439 \u041F\u0443\u0442\u044C \xB7 \u0431\u0430\u043B\u0434\u0436":o<l.radius&&Math.abs(a.y)<2500?i="\u041C\u043B\u0435\u0447\u043D\u044B\u0439 \u041F\u0443\u0442\u044C \xB7 \u0434\u0438\u0441\u043A":o<l.radius*2&&Math.abs(a.y)<l.radius?i="\u041C\u043B\u0435\u0447\u043D\u044B\u0439 \u041F\u0443\u0442\u044C \xB7 \u0433\u0430\u043B\u043E":i="\u041C\u0435\u0436\u0433\u0430\u043B\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0435 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u043E",n=`\u0434\u043E \u0421\u043E\u043B\u043D\u0446\u0430 ${ye(this.cam.pos.distTo(D_))}`}let r=!!e.auto;this.ui.hud({loc:i,locSub:n,speed:Ys(e.vel),speedSub:r?"\u0430\u0432\u0442\u043E\u043F\u043E\u043B\u0451\u0442":e.landed?"\u043F\u0435\u0448\u043A\u043E\u043C":e.effSpeed()<e.userSpeed*.99?"\u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u043E \u0443 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438":"\u043C\u0430\u043A\u0441. "+Ys(e.userSpeed),speedSet:Ys(e.landed?Math.min(e.userSpeed,30):e.effSpeed()),date:this.clock.format(),ts:this.clock.paused?"\u23F8 \u043F\u0430\u0443\u0437\u0430":`\xD7${ke(this.clock.scale,0)}`,fps:`${Math.round(this.fpsAvg)} FPS \xB7 ${Math.round(this.engine.renderScale*100)}% \xB7 ${this.engine.w}\xD7${this.engine.h}`,landed:e.landed,auto:r})}_adaptive(t){if(!this.settings.adaptive||(this.dtAvg=this.dtAvg*.9+Math.min(t,.25)*.1,this._adaptT+=t,this._adaptT<1))return;this._adaptT=0;let e=1/this.dtAvg,i=this.settings.fpsTarget,n=this.engine,r=n.renderScale;if(e<i*.9)r*=Math.max(.8,Math.min(.95,e/i));else if(e>i*1.12&&r<n.quality.scale)r=Math.min(n.quality.scale,r*1.06);else return;n.setRenderScale(r)}},L_=new ae,D_=new ae;function rh(s,t,e,i){let n=s%10,r=s%100;return n===1&&r!==11?t:n>=2&&n<=4&&(r<10||r>=20)?e:i}function ah(s){let t=document.getElementById("loadMsg");t&&(t.textContent=s,t.style.color="#ff9a8a",t.style.maxWidth="86vw",t.style.textAlign="center")}function Jd(){if(!document.createElement("canvas").getContext("webgl2")){ah("\u0412\u0430\u0448 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 WebGL2. \u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0438\u0433\u0440\u0443 \u0432 \u0430\u043A\u0442\u0443\u0430\u043B\u044C\u043D\u043E\u043C Chrome.");return}try{window.game=new Sl}catch(t){console.error(t),ah("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u043F\u0443\u0441\u043A\u0430: "+(t&&t.message?t.message:t))}}window.addEventListener("error",s=>{window.game||ah("\u041E\u0448\u0438\u0431\u043A\u0430: "+s.message)});document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Jd):Jd();"serviceWorker"in navigator&&location.protocol!=="file:"&&window.addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").then(s=>{s.addEventListener("updatefound",()=>{let t=s.installing;t&&t.addEventListener("statechange",()=>{t.state==="installed"&&navigator.serviceWorker.controller&&window.game&&window.game.ui.toast("\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u043D\u043E\u0432\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u2014 \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435")})})}).catch(()=>{})});})();
