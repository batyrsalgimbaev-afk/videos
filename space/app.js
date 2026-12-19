(()=>{var lu=0,mc=1,cu=2;var Rr=1,hu=2,Vs=3,Wn=0,We=1,di=2,_n=0,Gs=1,Xe=2,gc=3,xc=4,Ws=5;var ki=100,uu=101,du=102,fu=103,pu=104,uo=200,fo=201,mu=202,gu=203,vc=204,rs=205,xu=206,vu=207,_u=208,yu=209,Mu=210,Su=211,bu=212,wu=213,Tu=214,Pa=0,Ia=1,La=2,Ds=3,Da=4,Na=5,Ua=6,Fa=7,_c=0,Eu=1,Au=2,Ki=0,yc=1,Mc=2,Sc=3,bc=4,wc=5,Tc=6,Ec=7;var Ac=300,as=301,Xs=302,po=303,mo=304,Ns=1e3,ci=1001,Oa=1002,ke=1003,Ru=1004;var Cr=1005;var oe=1006,go=1007;var yi=1008;var qe=1009,Rc=1010,Cc=1011,qs=1012,xo=1013,Hi=1014,Mi=1015,Si=1016,vo=1017,_o=1018,os=1020,Pc=35902,Ic=35899,Lc=1021,Dc=1022,Ye=1023,gn=1026,yn=1027,Nc=1028,yo=1029,Xn=1030,Mo=1031;var So=1033,Pr=33776,Ir=33777,Lr=33778,Dr=33779,bo=35840,wo=35841,To=35842,Eo=35843,Ao=36196,Ro=37492,Co=37496,Po=37488,Io=37489,Nr=37490,Lo=37491,Do=37808,No=37809,Uo=37810,Fo=37811,Oo=37812,zo=37813,Bo=37814,ko=37815,Ho=37816,Vo=37817,Go=37818,Wo=37819,Xo=37820,qo=37821,Yo=36492,$o=36494,Zo=36495,Jo=36283,Ko=36284,Ur=36285,jo=36286;var fr=2300,za=2301,Ra=2302,lc=2303,cc=2400,hc=2401,uc=2402;var Cu=3200;var Uc=0,Pu=1,Mn="",vi="srgb",ns="srgb-linear",pr="linear",le="srgb";var Ca=7680;var Iu=519,Lu=512,Du=513,Nu=514,Fc=515,Uu=516,Fu=517,Oc=518,zc=519,Ou=35044;var ge="300 es",Pi=2e3,mr=2001;function Rf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Cf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function gr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function zu(){let s=gr("canvas");return s.style.display="block",s}var Oh={},Us=null;function Bc(...s){let t="THREE."+s.shift();Us?Us("log",t,...s):console.log(t,...s)}function Bu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Dt(...s){s=Bu(s);let t="THREE."+s.shift();if(Us)Us("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ft(...s){s=Bu(s);let t="THREE."+s.shift();if(Us)Us("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function dr(...s){let t=s.join(" ");t in Oh||(Oh[t]=!0,Dt(...s))}function ku(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Hu={[Pa]:Pa,[La]:Ua,[Da]:Da,[Ds]:Na,[Ia]:Ia,[Ua]:La,[Fa]:Fa,[Na]:Ds},Yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kl=Math.PI/180,Ba=180/Math.PI;function Fr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ke[s&255]+Ke[s>>8&255]+Ke[s>>16&255]+Ke[s>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]).toLowerCase()}function te(s,t,e){return Math.max(t,Math.min(e,s))}function Pf(s,t){return(s%t+t)%t}function Hl(s,t,e){return(1-e)*s+e*t}function Vu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function kc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function If(s,t){if(t.constructor===Float32Array)return s;let e=kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Lf(s,t){if(t.constructor===Float32Array)return s;let e=kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Xc=class Xc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xc.prototype.isVector2=!0;var Xt=Xc,we=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],u=i[n+2],d=i[n+3],p=r[a+0],h=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||l!==p||c!==h||u!==g){let f=l*p+c*h+u*g+d*x;f<0&&(p=-p,h=-h,g=-g,x=-x,f=-f);let m=1-o;if(f<.9995){let _=Math.acos(f),S=Math.sin(_);m=Math.sin(m*_)/S,o=Math.sin(o*_)/S,l=l*m+p*o,c=c*m+h*o,u=u*m+g*o,d=d*m+x*o}else{l=l*m+p*o,c=c*m+h*o,u=u*m+g*o,d=d*m+x*o;let _=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=_,c*=_,u*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],u=i[n+3],d=r[a],p=r[a+1],h=r[a+2],g=r[a+3];return t[e]=o*g+u*d+l*h-c*p,t[e+1]=l*g+u*p+c*d-o*h,t[e+2]=c*g+u*h+o*p-l*d,t[e+3]=u*g-o*d-l*p-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(n/2),d=o(r/2),p=l(i/2),h=l(n/2),g=l(r/2);switch(a){case"XYZ":this._x=p*u*d+c*h*g,this._y=c*h*d-p*u*g,this._z=c*u*g+p*h*d,this._w=c*u*d-p*h*g;break;case"YXZ":this._x=p*u*d+c*h*g,this._y=c*h*d-p*u*g,this._z=c*u*g-p*h*d,this._w=c*u*d+p*h*g;break;case"ZXY":this._x=p*u*d-c*h*g,this._y=c*h*d+p*u*g,this._z=c*u*g+p*h*d,this._w=c*u*d-p*h*g;break;case"ZYX":this._x=p*u*d-c*h*g,this._y=c*h*d+p*u*g,this._z=c*u*g-p*h*d,this._w=c*u*d+p*h*g;break;case"YZX":this._x=p*u*d+c*h*g,this._y=c*h*d+p*u*g,this._z=c*u*g-p*h*d,this._w=c*u*d-p*h*g;break;case"XZY":this._x=p*u*d-c*h*g,this._y=c*h*d-p*u*g,this._z=c*u*g+p*h*d,this._w=c*u*d+p*h*g;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],p=i+o+d;if(p>0){let h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(a-n)*h}else if(i>o&&i>d){let h=2*Math.sqrt(1+i-o-d);this._w=(u-l)/h,this._x=.25*h,this._y=(n+a)/h,this._z=(r+c)/h}else if(o>d){let h=2*Math.sqrt(1+o-i-d);this._w=(r-c)/h,this._x=(n+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-i-o);this._w=(a-n)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+n*c-r*l,this._y=n*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-n*o,this._w=a*u-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},qc=class qc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),u=2*(o*e-r*n),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=n+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Vl.copy(this).projectOnVector(t),this.sub(Vl)}reflect(t){return this.sub(Vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qc.prototype.isVector3=!0;var D=qc,Vl=new D,zh=new we,Yc=class Yc{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=n,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],p=i[2],h=i[5],g=i[8],x=n[0],f=n[3],m=n[6],_=n[1],S=n[4],y=n[7],E=n[2],w=n[5],v=n[8];return r[0]=a*x+o*_+l*E,r[3]=a*f+o*S+l*w,r[6]=a*m+o*y+l*v,r[1]=c*x+u*_+d*E,r[4]=c*f+u*S+d*w,r[7]=c*m+u*y+d*v,r[2]=p*x+h*_+g*E,r[5]=p*f+h*S+g*w,r[8]=p*m+h*y+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,p=o*l-u*r,h=c*r-a*l,g=e*d+i*p+n*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(n*c-u*i)*x,t[2]=(o*i-n*a)*x,t[3]=p*x,t[4]=(u*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=h*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return dr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gl.makeScale(t,e)),this}rotate(t){return dr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gl.makeRotation(-t)),this}translate(t,e){return dr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Yc.prototype.isMatrix3=!0;var Ct=Yc,Gl=new Ct,Bh=new Ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kh=new Ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Df(){let s={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(n.r=mn(n.r),n.g=mn(n.g),n.b=mn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(n.r=Ls(n.r),n.g=Ls(n.g),n.b=Ls(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Mn?pr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[ns]:{primaries:t,whitePoint:i,transfer:pr,toXYZ:Bh,fromXYZ:kh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:t,whitePoint:i,transfer:le,toXYZ:Bh,fromXYZ:kh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}}),s}var Kt=Df();function mn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ls(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var _s,ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{_s===void 0&&(_s=gr("canvas")),_s.width=t.width,_s.height=t.height;let n=_s.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=_s}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=gr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=mn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(mn(e[i]/255)*255):e[i]=mn(e[i]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nf=0,Fs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Fr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Wl(n[a].image)):r.push(Wl(n[a]))}else r=Wl(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Wl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ka.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var Uf=0,Xl=new D,hi=class s extends Yi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=ci,n=ci,r=oe,a=yi,o=Ye,l=qe,c=s.DEFAULT_ANISOTROPY,u=Mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Fr(),this.name="",this.source=new Fs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xl).x}get height(){return this.source.getSize(Xl).y}get depth(){return this.source.getSize(Xl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ns:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ns:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hi.DEFAULT_IMAGE=null;hi.DEFAULT_MAPPING=Ac;hi.DEFAULT_ANISOTROPY=1;var $c=class $c{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],u=l[4],d=l[8],p=l[1],h=l[5],g=l[9],x=l[2],f=l[6],m=l[10];if(Math.abs(u-p)<.01&&Math.abs(d-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+x)<.1&&Math.abs(g+f)<.1&&Math.abs(c+h+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(h+1)/2,E=(m+1)/2,w=(u+p)/4,v=(d+x)/4,T=(g+f)/4;return S>y&&S>E?S<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(S),n=w/i,r=v/i):y>E?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=w/n,r=T/n):E<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(E),i=v/r,n=T/r),this.set(i,n,r,e),this}let _=Math.sqrt((f-g)*(f-g)+(d-x)*(d-x)+(p-u)*(p-u));return Math.abs(_)<.001&&(_=1),this.x=(f-g)/_,this.y=(d-x)/_,this.z=(p-u)/_,this.w=Math.acos((c+h+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$c.prototype.isVector4=!0;var $t=$c,Ha=class extends Yi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new $t(0,0,t,e),this.scissorTest=!1,this.viewport=new $t(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new hi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:oe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Fs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ne=class extends Ha{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},xr=class extends hi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ke,this.minFilter=ke,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Va=class extends hi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ke,this.minFilter=ke,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ho=class ho{constructor(t,e,i,n,r,a,o,l,c,u,d,p,h,g,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,u,d,p,h,g,x,f)}set(t,e,i,n,r,a,o,l,c,u,d,p,h,g,x,f){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=p,m[3]=h,m[7]=g,m[11]=x,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ho().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),a=1/ys.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=a*u,h=a*d,g=o*u,x=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=h+g*c,e[5]=p-x*c,e[9]=-o*l,e[2]=x-p*c,e[6]=g+h*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*u,h=l*d,g=c*u,x=c*d;e[0]=p+x*o,e[4]=g*o-h,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=h*o-g,e[6]=x+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*u,h=l*d,g=c*u,x=c*d;e[0]=p-x*o,e[4]=-a*d,e[8]=g+h*o,e[1]=h+g*o,e[5]=a*u,e[9]=x-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*u,h=a*d,g=o*u,x=o*d;e[0]=l*u,e[4]=g*c-h,e[8]=p*c+x,e[1]=l*d,e[5]=x*c+p,e[9]=h*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,h=a*c,g=o*l,x=o*c;e[0]=l*u,e[4]=x-p*d,e[8]=g*d+h,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=h*d+g,e[10]=p-x*d}else if(t.order==="XZY"){let p=a*l,h=a*c,g=o*l,x=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=p*d+x,e[5]=a*u,e[9]=h*d-g,e[2]=g*d-h,e[6]=o*u,e[10]=x*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ff,t,Of)}lookAt(t,e,i){let n=this.elements;return gi.subVectors(t,e),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),Ln.crossVectors(i,gi),Ln.lengthSq()===0&&(Math.abs(i.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),Ln.crossVectors(i,gi)),Ln.normalize(),sa.crossVectors(gi,Ln),n[0]=Ln.x,n[4]=sa.x,n[8]=gi.x,n[1]=Ln.y,n[5]=sa.y,n[9]=gi.y,n[2]=Ln.z,n[6]=sa.z,n[10]=gi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],p=i[9],h=i[13],g=i[2],x=i[6],f=i[10],m=i[14],_=i[3],S=i[7],y=i[11],E=i[15],w=n[0],v=n[4],T=n[8],P=n[12],R=n[1],L=n[5],N=n[9],G=n[13],C=n[2],z=n[6],k=n[10],O=n[14],Q=n[3],W=n[7],$=n[11],tt=n[15];return r[0]=a*w+o*R+l*C+c*Q,r[4]=a*v+o*L+l*z+c*W,r[8]=a*T+o*N+l*k+c*$,r[12]=a*P+o*G+l*O+c*tt,r[1]=u*w+d*R+p*C+h*Q,r[5]=u*v+d*L+p*z+h*W,r[9]=u*T+d*N+p*k+h*$,r[13]=u*P+d*G+p*O+h*tt,r[2]=g*w+x*R+f*C+m*Q,r[6]=g*v+x*L+f*z+m*W,r[10]=g*T+x*N+f*k+m*$,r[14]=g*P+x*G+f*O+m*tt,r[3]=_*w+S*R+y*C+E*Q,r[7]=_*v+S*L+y*z+E*W,r[11]=_*T+S*N+y*k+E*$,r[15]=_*P+S*G+y*O+E*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],p=t[10],h=t[14],g=t[3],x=t[7],f=t[11],m=t[15],_=l*h-c*p,S=o*h-c*d,y=o*p-l*d,E=a*h-c*u,w=a*p-l*u,v=a*d-o*u;return e*(x*_-f*S+m*y)-i*(g*_-f*E+m*w)+n*(g*S-x*E+m*v)-r*(g*y-x*w+f*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],p=t[10],h=t[11],g=t[12],x=t[13],f=t[14],m=t[15],_=e*o-i*a,S=e*l-n*a,y=e*c-r*a,E=i*l-n*o,w=i*c-r*o,v=n*c-r*l,T=u*x-d*g,P=u*f-p*g,R=u*m-h*g,L=d*f-p*x,N=d*m-h*x,G=p*m-h*f,C=_*G-S*N+y*L+E*R-w*P+v*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/C;return t[0]=(o*G-l*N+c*L)*z,t[1]=(n*N-i*G-r*L)*z,t[2]=(x*v-f*w+m*E)*z,t[3]=(p*w-d*v-h*E)*z,t[4]=(l*R-a*G-c*P)*z,t[5]=(e*G-n*R+r*P)*z,t[6]=(f*y-g*v-m*S)*z,t[7]=(u*v-p*y+h*S)*z,t[8]=(a*N-o*R+c*T)*z,t[9]=(i*R-e*N-r*T)*z,t[10]=(g*w-x*y+m*_)*z,t[11]=(d*y-u*w-h*_)*z,t[12]=(o*P-a*L-l*T)*z,t[13]=(e*L-i*P+n*T)*z,t[14]=(x*S-g*E-f*_)*z,t[15]=(u*E-d*S+p*_)*z,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,u*o+i,u*l-n*a,0,c*l-n*o,u*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,p=r*c,h=r*u,g=r*d,x=a*u,f=a*d,m=o*d,_=l*c,S=l*u,y=l*d,E=i.x,w=i.y,v=i.z;return n[0]=(1-(x+m))*E,n[1]=(h+y)*E,n[2]=(g-S)*E,n[3]=0,n[4]=(h-y)*w,n[5]=(1-(p+m))*w,n[6]=(f+_)*w,n[7]=0,n[8]=(g+S)*v,n[9]=(f-_)*v,n[10]=(1-(p+x))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ys.set(n[0],n[1],n[2]).length(),o=ys.set(n[4],n[5],n[6]).length(),l=ys.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Ni.copy(this);let c=1/a,u=1/o,d=1/l;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=u,Ni.elements[5]*=u,Ni.elements[6]*=u,Ni.elements[8]*=d,Ni.elements[9]*=d,Ni.elements[10]*=d,e.setFromRotationMatrix(Ni),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Pi,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(i-n),p=(e+t)/(e-t),h=(i+n)/(i-n),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Pi)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===mr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Pi,l=!1){let c=this.elements,u=2/(e-t),d=2/(i-n),p=-(e+t)/(e-t),h=-(i+n)/(i-n),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Pi)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===mr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};ho.prototype.isMatrix4=!0;var Bt=ho,ys=new D,Ni=new Bt,Ff=new D(0,0,0),Of=new D(1,1,1),Ln=new D,sa=new D,gi=new D,Hh=new Bt,Vh=new we,zn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],u=n[9],d=n[2],p=n[6],h=n[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zf=0,Gh=new D,Ms=new we,hn=new Bt,ra=new D,or=new D,Bf=new D,kf=new we,Wh=new D(1,0,0),Xh=new D(0,1,0),qh=new D(0,0,1),Yh={type:"added"},Hf={type:"removed"},Ss={type:"childadded",child:null},ql={type:"childremoved",child:null},ui=class s extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new zn,i=new we,n=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Bt},normalMatrix:{value:new Ct}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(Wh,t)}rotateY(t){return this.rotateOnAxis(Xh,t)}rotateZ(t){return this.rotateOnAxis(qh,t)}translateOnAxis(t,e){return Gh.copy(t).applyQuaternion(this.quaternion),this.position.add(Gh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wh,t)}translateY(t){return this.translateOnAxis(Xh,t)}translateZ(t){return this.translateOnAxis(qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ra.copy(t):ra.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(or,ra,this.up):hn.lookAt(ra,or,this.up),this.quaternion.setFromRotationMatrix(hn),n&&(hn.extractRotation(n.matrixWorld),Ms.setFromRotationMatrix(hn),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yh),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hf),ql.child=t,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yh),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,t,Bf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,kf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),p=a(t.skeletons),h=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ui.DEFAULT_UP=new D(0,1,0);ui.DEFAULT_MATRIX_AUTO_UPDATE=!0;ui.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qe=class extends ui{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vf={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,i),m=this._getHandJoint(c,x);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=u.position.distanceTo(d.position),h=.02,g=.005;c.inputState.pinching&&p>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Qe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},aa={h:0,s:0,l:0};function Yl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Gt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Kt.workingColorSpace){if(t=Pf(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Yl(a,r,t+1/3),this.g=Yl(a,r,t),this.b=Yl(a,r,t-1/3)}return Kt.colorSpaceToWorking(this,n),this}setStyle(t,e=vi){function i(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vi){let i=Gu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mn(t.r),this.g=mn(t.g),this.b=mn(t.b),this}copyLinearToSRGB(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vi){return Kt.workingToColorSpace(je.copy(this),t),Math.round(te(je.r*255,0,255))*65536+Math.round(te(je.g*255,0,255))*256+Math.round(te(je.b*255,0,255))}getHexString(t=vi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(je.copy(this),e);let i=je.r,n=je.g,r=je.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=vi){Kt.workingToColorSpace(je.copy(this),t);let e=je.r,i=je.g,n=je.b;return t!==vi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(aa);let i=Hl(Dn.h,aa.h,e),n=Hl(Dn.s,aa.s,e),r=Hl(Dn.l,aa.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new Gt;Gt.NAMES=Gu;var $i=class extends ui{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ui=new D,un=new D,$l=new D,dn=new D,bs=new D,ws=new D,$h=new D,Zl=new D,Jl=new D,Kl=new D,jl=new $t,Ql=new $t,tc=new $t,On=class s{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ui.subVectors(t,e),n.cross(Ui);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Ui.subVectors(n,e),un.subVectors(i,e),$l.subVectors(t,e);let a=Ui.dot(Ui),o=Ui.dot(un),l=Ui.dot($l),c=un.dot(un),u=un.dot($l),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let p=1/d,h=(c*l-o*u)*p,g=(a*u-o*l)*p;return r.set(1-h-g,g,h)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,dn)===null?!1:dn.x>=0&&dn.y>=0&&dn.x+dn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,dn.x),l.addScaledVector(a,dn.y),l.addScaledVector(o,dn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return jl.setScalar(0),Ql.setScalar(0),tc.setScalar(0),jl.fromBufferAttribute(t,e),Ql.fromBufferAttribute(t,i),tc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(jl,r.x),a.addScaledVector(Ql,r.y),a.addScaledVector(tc,r.z),a}static isFrontFacing(t,e,i,n){return Ui.subVectors(i,e),un.subVectors(t,e),Ui.cross(un).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),un.subVectors(this.a,this.b),Ui.cross(un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;bs.subVectors(n,i),ws.subVectors(r,i),Zl.subVectors(t,i);let l=bs.dot(Zl),c=ws.dot(Zl);if(l<=0&&c<=0)return e.copy(i);Jl.subVectors(t,n);let u=bs.dot(Jl),d=ws.dot(Jl);if(u>=0&&d<=u)return e.copy(n);let p=l*d-u*c;if(p<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(bs,a);Kl.subVectors(t,r);let h=bs.dot(Kl),g=ws.dot(Kl);if(g>=0&&h<=g)return e.copy(r);let x=h*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(ws,o);let f=u*g-h*d;if(f<=0&&d-u>=0&&h-g>=0)return $h.subVectors(r,n),o=(d-u)/(d-u+(h-g)),e.copy(n).addScaledVector($h,o);let m=1/(f+x+p);return a=x*m,o=p*m,e.copy(i).addScaledVector(bs,a).addScaledVector(ws,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Fi):Fi.fromBufferAttribute(r,a),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oa.copy(i.boundingBox)),oa.applyMatrix4(t.matrixWorld),this.union(oa)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(lr),la.subVectors(this.max,lr),Ts.subVectors(t.a,lr),Es.subVectors(t.b,lr),As.subVectors(t.c,lr),Nn.subVectors(Es,Ts),Un.subVectors(As,Es),Qn.subVectors(Ts,As);let e=[0,-Nn.z,Nn.y,0,-Un.z,Un.y,0,-Qn.z,Qn.y,Nn.z,0,-Nn.x,Un.z,0,-Un.x,Qn.z,0,-Qn.x,-Nn.y,Nn.x,0,-Un.y,Un.x,0,-Qn.y,Qn.x,0];return!ec(e,Ts,Es,As,la)||(e=[1,0,0,0,1,0,0,0,1],!ec(e,Ts,Es,As,la))?!1:(ca.crossVectors(Nn,Un),e=[ca.x,ca.y,ca.z],ec(e,Ts,Es,As,la))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fn=[new D,new D,new D,new D,new D,new D,new D,new D],Fi=new D,oa=new Bn,Ts=new D,Es=new D,As=new D,Nn=new D,Un=new D,Qn=new D,lr=new D,la=new D,ca=new D,ts=new D;function ec(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){ts.fromArray(s,r);let o=n.x*Math.abs(ts.x)+n.y*Math.abs(ts.y)+n.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),u=i.dot(ts);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ce=new D,ha=new Xt,Gf=0,Ht=class extends Yi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ou,this.updateRanges=[],this.gpuType=Mi,this.version=0,this._normalizationScale=t!==void 0?kc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ha.fromBufferAttribute(this,e),ha.applyMatrix3(t),this.setXY(e,ha.x,ha.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):If(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lf(t,this.array)}};var _r=class extends Ht{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var yr=class extends Ht{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var De=class extends Ht{constructor(t,e,i){super(new Float32Array(t),e,i)}},Wf=new Bn,cr=new D,ic=new D,Zi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Wf.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cr.subVectors(t,this.center);let e=cr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(cr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cr.copy(t.center).add(ic)),this.expandByPoint(cr.copy(t.center).sub(ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xf=0,Ci=new Bt,nc=new ui,Rs=new D,xi=new Bn,hr=new Bn,Be=new D,fe=class s extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rf(t)?yr:_r)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ct().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ci.makeRotationFromQuaternion(t),this.applyMatrix4(Ci),this}rotateX(t){return Ci.makeRotationX(t),this.applyMatrix4(Ci),this}rotateY(t){return Ci.makeRotationY(t),this.applyMatrix4(Ci),this}rotateZ(t){return Ci.makeRotationZ(t),this.applyMatrix4(Ci),this}translate(t,e,i){return Ci.makeTranslation(t,e,i),this.applyMatrix4(Ci),this}scale(t,e,i){return Ci.makeScale(t,e,i),this.applyMatrix4(Ci),this}lookAt(t){return nc.lookAt(t),nc.updateMatrix(),this.applyMatrix4(nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new De(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];xi.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(xi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];hr.setFromBufferAttribute(o),this.morphTargetsRelative?(Be.addVectors(xi.min,hr.min),xi.expandByPoint(Be),Be.addVectors(xi.max,hr.max),xi.expandByPoint(Be)):(xi.expandByPoint(hr.min),xi.expandByPoint(hr.max))}xi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Be.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Be));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Be.fromBufferAttribute(o,c),l&&(Rs.fromBufferAttribute(t,c),Be.add(Rs)),n=Math.max(n,i.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ht(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new D,l[P]=new D;let u=new D,d=new D,p=new D,h=new Xt,g=new Xt,x=new Xt,f=new D,m=new D;function _(P,R,L){c[P]=c[R]=c[L]=1,u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,R),p.fromBufferAttribute(i,L),h.fromBufferAttribute(r,P),g.fromBufferAttribute(r,R),x.fromBufferAttribute(r,L),d.sub(u),p.sub(u),g.sub(h),x.sub(h);let N=1/(g.x*x.y-x.x*g.y);isFinite(N)&&(f.copy(d).multiplyScalar(x.y).addScaledVector(p,-g.y).multiplyScalar(N),m.copy(p).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(N),o[P].add(f),o[R].add(f),o[L].add(f),l[P].add(m),l[R].add(m),l[L].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,R=S.length;P<R;++P){let L=S[P],N=L.start,G=L.count;for(let C=N,z=N+G;C<z;C+=3)_(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let y=new D,E=new D,w=new D,v=new D;function T(P){w.fromBufferAttribute(n,P),v.copy(w);let R=o[P];y.copy(R),y.sub(w.multiplyScalar(w.dot(R))).normalize(),E.crossVectors(v,R);let N=E.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,N)}for(let P=0,R=i.count;P<R;++P)c[P]&&T(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ht(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,h=i.count;p<h;p++)i.setXYZ(p,0,0,0);let n=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D,d=new D;if(t)for(let p=0,h=t.count;p<h;p+=3){let g=t.getX(p+0),x=t.getX(p+1),f=t.getX(p+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,f),u.subVectors(a,r),d.subVectors(n,r),u.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,f),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let p=0,h=e.count;p<h;p+=3)n.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),u.subVectors(a,r),d.subVectors(n,r),u.cross(d),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,p=new c.constructor(l.length*u),h=0,g=0;for(let x=0,f=l.length;x<f;x++){o.isInterleavedBufferAttribute?h=l[x]*o.data.stride+o.offset:h=l[x]*u;for(let m=0;m<u;m++)p[g++]=c[h++]}return new Ht(p,u,d)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let p=c[u],h=t(p,i);l.push(h)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,p=c.length;d<p;d++){let h=c[d];u.push(h.toJSON(t.data))}u.length>0&&(n[l]=u,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let u=n[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let p=0,h=d.length;p<h;p++)u.push(d[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var sc=new D,qf=new D,Yf=new Ct,Oi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=sc.subVectors(i,e).cross(qf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(sc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Yf.getNormalMatrix(t),n=this.coplanarPoint(sc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},$f=0,xn=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Fr(),this.name="",this.type="Material",this.blending=Gs,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vc,this.blendDst=rs,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ca,this.stencilZFail=Ca,this.stencilZPass=Ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Oi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var pn=new D,rc=new D,ua=new D,da=new D,zs=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pn.copy(this.origin).addScaledVector(this.direction,e),pn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){rc.copy(t).add(e).multiplyScalar(.5),ua.copy(e).sub(t).normalize(),da.copy(this.origin).sub(rc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ua),o=da.dot(this.direction),l=-da.dot(ua),c=da.lengthSq(),u=Math.abs(1-a*a),d,p,h,g;if(u>0)if(d=a*l-o,p=a*o-l,g=r*u,d>=0)if(p>=-g)if(p<=g){let x=1/u;d*=x,p*=x,h=d*(d+a*p+2*o)+p*(a*d+p+2*l)+c}else p=r,d=Math.max(0,-(a*p+o)),h=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(a*p+o)),h=-d*d+p*(p+2*l)+c;else p<=-g?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-l),r),h=-d*d+p*(p+2*l)+c):p<=g?(d=0,p=Math.min(Math.max(-r,-l),r),h=p*(p+2*l)+c):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-l),r),h=-d*d+p*(p+2*l)+c);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),h=-d*d+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(rc).addScaledVector(ua,p),h}intersectSphere(t,e){if(t.radius<0)return null;pn.subVectors(t.center,this.origin);let i=pn.dot(this.direction),n=pn.dot(pn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,n=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,n=(t.min.x-p.x)*c),u>=0?(r=(t.min.y-p.y)*u,a=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,a=(t.min.y-p.y)*u),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,pn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,p=t.y-a.y,h=t.z-a.z,g=e.x-a.x,x=e.y-a.y,f=e.z-a.z,m=i.x-a.x,_=i.y-a.y,S=i.z-a.z,y=Math.abs(l),E=Math.abs(c),w=Math.abs(u),v,T,P,R,L,N,G,C,z,k,O,Q;if(y>=E&&y>=w?(P=l,N=d,z=g,Q=m,l>=0?(v=c,T=u,R=p,L=h,G=x,C=f,k=_,O=S):(v=u,T=c,R=h,L=p,G=f,C=x,k=S,O=_)):E>=w?(P=c,N=p,z=x,Q=_,c>=0?(v=u,T=l,R=h,L=d,G=f,C=g,k=S,O=m):(v=l,T=u,R=d,L=h,G=g,C=f,k=m,O=S)):(P=u,N=h,z=f,Q=S,u>=0?(v=l,T=c,R=d,L=p,G=g,C=x,k=m,O=_):(v=c,T=l,R=p,L=d,G=x,C=g,k=_,O=m)),P===0)return null;let W=v/P,$=T/P,tt=1/P,nt=R-W*N,_t=L-$*N,X=G-W*z,ft=C-$*z,yt=k-W*Q,Rt=O-$*Q,pt=yt*ft-Rt*X,Ut=nt*Rt-_t*yt,jt=X*_t-ft*nt;if(n){if(pt<0||Ut<0||jt<0)return null}else if((pt<0||Ut<0||jt<0)&&(pt>0||Ut>0||jt>0))return null;let Tt=pt+Ut+jt;if(Tt===0)return null;let qt=tt*(pt*N+Ut*z+jt*Q);return(Tt>0?qt<0:qt>0)?null:this.at(qt/Tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ga=class extends xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=_c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Zh=new Bt,es=new zs,fa=new Zi,Jh=new D,pa=new D,ma=new D,ga=new D,ac=new D,xa=new D,Kh=new D,va=new D,me=class extends ui{constructor(t=new fe,e=new Ga){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){xa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(ac.fromBufferAttribute(d,t),a?xa.addScaledVector(ac,u):xa.addScaledVector(ac.sub(e),u))}e.add(xa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fa.copy(i.boundingSphere),fa.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(fa.containsPoint(es.origin)===!1&&(es.intersectSphere(fa,Jh)===null||es.origin.distanceToSquared(Jh)>(t.far-t.near)**2))&&(Zh.copy(r).invert(),es.copy(t.ray).applyMatrix4(Zh),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,p=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let f=p[g],m=a[f.materialIndex],_=Math.max(f.start,h.start),S=Math.min(o.count,Math.min(f.start+f.count,h.start+h.count));for(let y=_,E=S;y<E;y+=3){let w=o.getX(y),v=o.getX(y+1),T=o.getX(y+2);n=_a(this,m,t,i,c,u,d,w,v,T),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=f.materialIndex,e.push(n))}}else{let g=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let f=g,m=x;f<m;f+=3){let _=o.getX(f),S=o.getX(f+1),y=o.getX(f+2);n=_a(this,a,t,i,c,u,d,_,S,y),n&&(n.faceIndex=Math.floor(f/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let f=p[g],m=a[f.materialIndex],_=Math.max(f.start,h.start),S=Math.min(l.count,Math.min(f.start+f.count,h.start+h.count));for(let y=_,E=S;y<E;y+=3){let w=y,v=y+1,T=y+2;n=_a(this,m,t,i,c,u,d,w,v,T),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=f.materialIndex,e.push(n))}}else{let g=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let f=g,m=x;f<m;f+=3){let _=f,S=f+1,y=f+2;n=_a(this,a,t,i,c,u,d,_,S,y),n&&(n.faceIndex=Math.floor(f/3),e.push(n))}}}};function Zf(s,t,e,i,n,r,a,o){let l;if(t.side===We?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Wn,o),l===null)return null;va.copy(o),va.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(va);return c<e.near||c>e.far?null:{distance:c,point:va.clone(),object:s}}function _a(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,pa),s.getVertexPosition(l,ma),s.getVertexPosition(c,ga);let u=Zf(s,t,e,i,pa,ma,ga,Kh);if(u){let d=new D;On.getBarycoord(Kh,pa,ma,ga,d),n&&(u.uv=On.getInterpolatedAttribute(n,o,l,c,d,new Xt)),r&&(u.uv1=On.getInterpolatedAttribute(r,o,l,c,d,new Xt)),a&&(u.normal=On.getInterpolatedAttribute(a,o,l,c,d,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new D,materialIndex:0};On.getNormal(pa,ma,ga,p.normal),u.face=p,u.barycoord=d}return u}var Ji=class extends hi{constructor(t=null,e=1,i=1,n,r,a,o,l,c=ke,u=ke,d,p){super(null,a,o,l,c,u,n,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var is=new Zi,Jf=new Xt(.5,.5),ya=new D,ss=class{constructor(t=new Oi,e=new Oi,i=new Oi,n=new Oi,r=new Oi,a=new Oi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Pi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],p=r[6],h=r[7],g=r[8],x=r[9],f=r[10],m=r[11],_=r[12],S=r[13],y=r[14],E=r[15];if(n[0].setComponents(c-a,h-u,m-g,E-_).normalize(),n[1].setComponents(c+a,h+u,m+g,E+_).normalize(),n[2].setComponents(c+o,h+d,m+x,E+S).normalize(),n[3].setComponents(c-o,h-d,m-x,E-S).normalize(),i)n[4].setComponents(l,p,f,y).normalize(),n[5].setComponents(c-l,h-p,m-f,E-y).normalize();else if(n[4].setComponents(c-l,h-p,m-f,E-y).normalize(),e===Pi)n[5].setComponents(c+l,h+p,m+f,E+y).normalize();else if(e===mr)n[5].setComponents(l,p,f,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){is.center.set(0,0,0);let e=Jf.distanceTo(t.center);return is.radius=.7071067811865476+e,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ya.x=n.normal.x>0?t.max.x:t.min.x,ya.y=n.normal.y>0?t.max.y:t.min.y,ya.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jh=new Bt,Wa=class s{constructor(){this.coordinateSystem=Pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];jh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new ss),i[n].setFromProjectionMatrix(jh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new ss),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Xa=class extends xn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},qa=new D,Ya=new D,Qh=new Bt,ur=new zs,Ma=new Zi,oc=new D,tu=new D,$a=class extends ui{constructor(t=new fe,e=new Xa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)qa.fromBufferAttribute(e,n-1),Ya.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=qa.distanceTo(Ya);t.setAttribute("lineDistance",new De(i,1))}else Dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ma.copy(i.boundingSphere),Ma.applyMatrix4(n),Ma.radius+=r,t.ray.intersectsSphere(Ma)===!1)return;Qh.copy(n).invert(),ur.copy(t.ray).applyMatrix4(Qh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,p=i.attributes.position;if(u!==null){let h=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=h,f=g-1;x<f;x+=c){let m=u.getX(x),_=u.getX(x+1),S=Sa(this,t,ur,l,m,_,x);S&&e.push(S)}if(this.isLineLoop){let x=u.getX(g-1),f=u.getX(h),m=Sa(this,t,ur,l,x,f,g-1);m&&e.push(m)}}else{let h=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let x=h,f=g-1;x<f;x+=c){let m=Sa(this,t,ur,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=Sa(this,t,ur,l,g-1,h,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Sa(s,t,e,i,n,r,a){let o=s.geometry.attributes.position;if(qa.fromBufferAttribute(o,n),Ya.fromBufferAttribute(o,r),e.distanceSqToSegment(qa,Ya,oc,tu)>i)return;oc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(oc);if(!(c<t.near||c>t.far))return{distance:c,point:tu.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Mr=class extends $a{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Za=class extends xn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},eu=new Bt,dc=new zs,ba=new Zi,wa=new D,zi=class extends ui{constructor(t=new fe,e=new Za){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(n),ba.radius+=r,t.ray.intersectsSphere(ba)===!1)return;eu.copy(n).invert(),dc.copy(t.ray).applyMatrix4(eu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let p=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);for(let g=p,x=h;g<x;g++){let f=c.getX(g);wa.fromBufferAttribute(d,f),iu(wa,f,l,n,t,e,this)}}else{let p=Math.max(0,a.start),h=Math.min(d.count,a.start+a.count);for(let g=p,x=h;g<x;g++)wa.fromBufferAttribute(d,g),iu(wa,g,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function iu(s,t,e,i,n,r,a){let o=dc.distanceSqToPoint(s);if(o<e){let l=new D;dc.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Sr=class extends hi{constructor(t=[],e=as,i,n,r,a,o,l,c,u){super(t,e,i,n,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Bi=class extends hi{constructor(t,e,i=Hi,n,r,a,o=ke,l=ke,c,u=gn,d=1){if(u!==gn&&u!==yn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:d};super(p,n,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},br=class extends Bi{constructor(t,e=Hi,i=as,n,r,a=ke,o=ke,l,c=gn){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,n,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wr=class extends hi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},kn=class s extends fe{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],p=0,h=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(d,2));function g(x,f,m,_,S,y,E,w,v,T,P){let R=y/v,L=E/T,N=y/2,G=E/2,C=w/2,z=v+1,k=T+1,O=0,Q=0,W=new D;for(let $=0;$<k;$++){let tt=$*L-G;for(let nt=0;nt<z;nt++){let _t=nt*R-N;W[x]=_t*_,W[f]=tt*S,W[m]=C,c.push(W.x,W.y,W.z),W[x]=0,W[f]=0,W[m]=w>0?1:-1,u.push(W.x,W.y,W.z),d.push(nt/v),d.push(1-$/T),O+=1}}for(let $=0;$<T;$++)for(let tt=0;tt<v;tt++){let nt=p+tt+z*$,_t=p+tt+z*($+1),X=p+(tt+1)+z*($+1),ft=p+(tt+1)+z*$;l.push(nt,_t,ft),l.push(_t,X,ft),Q+=6}o.addGroup(h,Q,P),h+=Q,p+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var vn=class s extends fe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,u=l+1,d=t/o,p=e/l,h=[],g=[],x=[],f=[];for(let m=0;m<u;m++){let _=m*p-a;for(let S=0;S<c;S++){let y=S*d-r;g.push(y,-_,0),x.push(0,0,1),f.push(S/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let S=_+c*m,y=_+c*(m+1),E=_+1+c*(m+1),w=_+1+c*m;h.push(S,y,w),h.push(y,E,w)}this.setIndex(h),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(x,3)),this.setAttribute("uv",new De(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Tr=class s extends fe{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],u=[],d=t,p=(e-t)/n,h=new D,g=new Xt;for(let x=0;x<=n;x++){for(let f=0;f<=i;f++){let m=r+f/i*a;h.x=d*Math.cos(m),h.y=d*Math.sin(m),l.push(h.x,h.y,h.z),c.push(0,0,1),g.x=(h.x/e+1)/2,g.y=(h.y/e+1)/2,u.push(g.x,g.y)}d+=p}for(let x=0;x<n;x++){let f=x*(i+1);for(let m=0;m<i;m++){let _=m+f,S=_,y=_+i+1,E=_+i+2,w=_+1;o.push(S,y,w),o.push(y,E,w)}}this.setIndex(o),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Bs=class s extends fe{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new D,p=new D,h=[],g=[],x=[],f=[];for(let m=0;m<=i;m++){let _=[],S=m/i,y=a+S*o,E=t*Math.cos(y),w=Math.sqrt(t*t-E*E),v=0;m===0&&a===0?v=.5/e:m===i&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){let P=T/e,R=n+P*r;d.x=-w*Math.cos(R),d.y=E,d.z=w*Math.sin(R),g.push(d.x,d.y,d.z),p.copy(d).normalize(),x.push(p.x,p.y,p.z),f.push(P+v,1-S),_.push(c++)}u.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let S=u[m][_+1],y=u[m][_],E=u[m+1][_],w=u[m+1][_+1];(m!==0||a>0)&&h.push(S,y,w),(m!==i-1||l<Math.PI)&&h.push(y,E,w)}this.setIndex(h),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(x,3)),this.setAttribute("uv",new De(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ls(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(nu(n))n.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(nu(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ti(s){let t={};for(let e=0;e<s.length;e++){let i=ls(s[e]);for(let n in i)t[n]=i[n]}return t}function nu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Kf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Hc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Wu={clone:ls,merge:ti},jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ne=class extends xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jf,this.fragmentShader=Qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=Kf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Gt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Xt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new D().fromArray(n.value);break;case"v4":this.uniforms[i].value=new $t().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ct().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Bt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ja=class extends ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ka=class extends xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ja=class extends xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Cs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ta(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Hn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qa=class extends Hn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cc,endingEnd:cc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case hc:r=t,o=2*e-i;break;case uc:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case hc:a=t,l=2*i-e;break;case uc:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,h=this._weightNext,g=(i-e)/(n-e),x=g*g,f=x*g,m=-p*f+2*p*x-p*g,_=(1+p)*f+(-1.5-2*p)*x+(-.5+p)*g+1,S=(-1-h)*f+(1.5+h)*x+.5*g,y=h*f-h*x;for(let E=0;E!==o;++E)r[E]=m*a[u+E]+_*a[c+E]+S*a[l+E]+y*a[d+E];return r}},to=class extends Hn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(n-e),d=1-u;for(let p=0;p!==o;++p)r[p]=a[c+p]*d+a[l+p]*u;return r}},eo=class extends Hn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},io=class extends Hn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(i-e)/(n-e),x=1-g;for(let f=0;f!==o;++f)r[f]=a[c+f]*x+a[l+f]*g;return r}let p=o*2,h=t-1;for(let g=0;g!==o;++g){let x=a[c+g],f=a[l+g],m=h*p+g*2,_=d[m],S=d[m+1],y=t*p+g*2,E=u[y],w=u[y+1],v=ep(i,e,_,E,n);r[g]=Xu(v,x,S,w,f)}return r}};function Xu(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function tp(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function ep(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Xu(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=tp(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var _i=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cs(e,this.TimeBufferType),this.values=Cs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Cs(t.times,Array),values:Cs(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Ta(t.settings)&&(i.settings={inTangents:Cs(t.settings.inTangents,Array),outTangents:Cs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new to(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new io(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case fr:e=this.InterpolantFactoryMethodDiscrete;break;case za:e=this.InterpolantFactoryMethodLinear;break;case Ra:e=this.InterpolantFactoryMethodSmooth;break;case lc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Dt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return za;case this.InterpolantFactoryMethodSmooth:return Ra;case this.InterpolantFactoryMethodBezier:return lc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Ta(this.settings)&&(su(this.settings.inTangents,t),su(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Ta(this.settings)&&(ru(this.settings.inTangents,t),ru(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ft("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Cf(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ra,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(n)l=!0;else{let d=o*i,p=d-i,h=d+i;for(let g=0;g!==i;++g){let x=e[d+g];if(x!==e[p+g]||x!==e[h+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,p=a*i;for(let h=0;h!==i;++h)e[p+h]=e[d+h]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Ta(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function su(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function ru(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=za;var Vn=class extends _i{constructor(t,e,i){super(t,e,i)}};Vn.prototype.ValueTypeName="bool";Vn.prototype.ValueBufferType=Array;Vn.prototype.DefaultInterpolation=fr;Vn.prototype.InterpolantFactoryMethodLinear=void 0;Vn.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends _i{constructor(t,e,i,n){super(t,e,i,n)}};no.prototype.ValueTypeName="color";var so=class extends _i{constructor(t,e,i,n){super(t,e,i,n)}};so.prototype.ValueTypeName="number";var ro=class extends Hn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let u=c+o;c!==u;c+=4)we.slerpFlat(r,0,a,c-o,a,c,l);return r}},Er=class extends _i{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new ro(this.times,this.values,this.getValueSize(),t)}};Er.prototype.ValueTypeName="quaternion";Er.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends _i{constructor(t,e,i){super(t,e,i)}};Gn.prototype.ValueTypeName="string";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=fr;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var ao=class extends _i{constructor(t,e,i,n){super(t,e,i,n)}};ao.prototype.ValueTypeName="vector";var oo=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&n.onStart!==void 0&&n.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,n.onProgress!==void 0&&n.onProgress(u,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(u){n.onError!==void 0&&n.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=c.length;d<p;d+=2){let h=c[d],g=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qu=new oo,lo=class{constructor(t){this.manager=t!==void 0?t:qu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};lo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ea=new D,Aa=new we,qi=new D,Ar=class extends ui{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ea,Aa,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Aa,qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ea,Aa,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Aa,qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fn=new D,au=new Xt,ou=new Xt,Ge=class extends Ar{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ba*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(kl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ba*2*Math.atan(Math.tan(kl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z)}getViewSize(t,e){return this.getViewBounds(t,au,ou),e.subVectors(ou,au)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(kl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ks=class extends Ar{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ps=-90,Is=1,Hs=class extends ui{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ge(Ps,Is,t,e);n.layers=this.layers,this.add(n);let r=new Ge(Ps,Is,t,e);r.layers=this.layers,this.add(r);let a=new Ge(Ps,Is,t,e);a.layers=this.layers,this.add(a);let o=new Ge(Ps,Is,t,e);o.layers=this.layers,this.add(o);let l=new Ge(Ps,Is,t,e);l.layers=this.layers,this.add(l);let c=new Ge(Ps,Is,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===mr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,p,h),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},co=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Vc="\\[\\]\\.:\\/",ip=new RegExp("["+Vc+"]","g"),Gc="[^"+Vc+"]",np="[^"+Vc.replace("\\.","")+"]",sp=/((?:WC+[\/:])*)/.source.replace("WC",Gc),rp=/(WCOD+)?/.source.replace("WCOD",np),ap=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gc),op=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gc),lp=new RegExp("^"+sp+rp+ap+op+"$"),cp=["material","materials","bones","map"],fc=class{constructor(t,e,i){let n=i||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_e=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ip,"")}static parseTrackName(t){let e=lp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);cp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=fc;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w_=new Float32Array(1);var Zc=class Zc{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};Zc.prototype.isMatrix2=!0;var pc=Zc;function Wc(s,t,e,i){let n=hp(i);switch(e){case Lc:return s*t;case Nc:return s*t/n.components*n.byteLength;case yo:return s*t/n.components*n.byteLength;case Xn:return s*t*2/n.components*n.byteLength;case Mo:return s*t*2/n.components*n.byteLength;case Dc:return s*t*3/n.components*n.byteLength;case Ye:return s*t*4/n.components*n.byteLength;case So:return s*t*4/n.components*n.byteLength;case Pr:case Ir:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Lr:case Dr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case wo:case Eo:return Math.max(s,16)*Math.max(t,8)/4;case bo:case To:return Math.max(s,8)*Math.max(t,8)/2;case Ao:case Ro:case Po:case Io:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Co:case Nr:case Lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Do:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case zo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ko:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ho:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Go:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Wo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Xo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case qo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Yo:case $o:case Zo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Jo:case Ko:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ur:case jo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hp(s){switch(s){case qe:case Rc:return{byteLength:1,components:1};case qs:case Cc:case Si:return{byteLength:2,components:1};case vo:case _o:return{byteLength:2,components:4};case Hi:case xo:case Mi:return{byteLength:4,components:1};case Pc:case Ic:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function pd(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function dp(s){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,d=c.byteLength,p=s.createBuffer();s.bindBuffer(l,p),s.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=s.HALF_FLOAT:h=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=s.SHORT;else if(c instanceof Uint32Array)h=s.UNSIGNED_INT;else if(c instanceof Int32Array)h=s.INT;else if(c instanceof Int8Array)h=s.BYTE;else if(c instanceof Uint8Array)h=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let u=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,u);else{d.sort((h,g)=>h.start-g.start);let p=0;for(let h=1;h<d.length;h++){let g=d[p],x=d[h];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,d[p]=x)}d.length=p+1;for(let h=0,g=d.length;h<g;h++){let x=d[h];s.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pp=`#ifdef USE_ALPHAHASH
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
#endif`,mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_p=`#ifdef USE_AOMAP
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
#endif`,yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mp=`#ifdef USE_BATCHING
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
#endif`,Sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ep=`#ifdef USE_IRIDESCENCE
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
#endif`,Ap=`#ifdef USE_BUMPMAP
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
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fp=`#define PI 3.141592653589793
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
} // validated`,Op=`vec3 transformedNormal = objectNormal;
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
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qp=`#ifdef USE_GRADIENTMAP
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
}`,tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,em=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,om=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cm=`PhysicalMaterial material;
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
#endif`,hm=`uniform sampler2D dfgLUT;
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
}`,um=`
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
#endif`,dm=`#if defined( RE_IndirectDiffuse )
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
#endif`,fm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sm=`#if defined( USE_POINTS_UV )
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
#endif`,bm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Em=`#if defined( USE_MORPHCOLORS )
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
#endif`,Am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`#ifdef USE_MORPHTARGETS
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
#endif`,Cm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Um=`#ifdef USE_NORMALMAP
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
#endif`,Fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Km=`float getShadowMask() {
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
}`,jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,t0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,i0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,o0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f0=`uniform sampler2D t2D;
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m0=`uniform float backgroundBlurriness;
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`#include <common>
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
}`,_0=`#if DEPTH_PACKING == 3200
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
}`,y0=`#define DISTANCE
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
}`,M0=`#define DISTANCE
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`uniform float scale;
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
}`,T0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,A0=`uniform vec3 diffuse;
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
}`,R0=`#define LAMBERT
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
}`,C0=`#define LAMBERT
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
}`,P0=`#define MATCAP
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
}`,I0=`#define MATCAP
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
}`,L0=`#define NORMAL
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
}`,D0=`#define NORMAL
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
}`,N0=`#define PHONG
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
}`,U0=`#define PHONG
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
}`,F0=`#define STANDARD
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
}`,O0=`#define STANDARD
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
}`,z0=`#define TOON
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
}`,B0=`#define TOON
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
}`,k0=`uniform float size;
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
}`,H0=`uniform vec3 diffuse;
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
}`,V0=`#include <common>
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
}`,G0=`uniform vec3 color;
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
}`,W0=`uniform float rotation;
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
}`,X0=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:fp,alphahash_pars_fragment:pp,alphamap_fragment:mp,alphamap_pars_fragment:gp,alphatest_fragment:xp,alphatest_pars_fragment:vp,aomap_fragment:_p,aomap_pars_fragment:yp,batching_pars_vertex:Mp,batching_vertex:Sp,begin_vertex:bp,beginnormal_vertex:wp,bsdfs:Tp,iridescence_fragment:Ep,bumpmap_pars_fragment:Ap,clipping_planes_fragment:Rp,clipping_planes_pars_fragment:Cp,clipping_planes_pars_vertex:Pp,clipping_planes_vertex:Ip,color_fragment:Lp,color_pars_fragment:Dp,color_pars_vertex:Np,color_vertex:Up,common:Fp,defaultnormal_vertex:Op,displacementmap_pars_vertex:zp,displacementmap_vertex:Bp,emissivemap_fragment:kp,emissivemap_pars_fragment:Hp,colorspace_fragment:Vp,colorspace_pars_fragment:Gp,envmap_fragment:Wp,envmap_common_pars_fragment:Xp,envmap_pars_fragment:qp,envmap_pars_vertex:Yp,envmap_physical_pars_fragment:sm,envmap_vertex:$p,fog_vertex:Zp,fog_pars_vertex:Jp,fog_fragment:Kp,fog_pars_fragment:jp,gradientmap_pars_fragment:Qp,lightmap_pars_fragment:tm,lights_lambert_fragment:em,lights_lambert_pars_fragment:im,lights_pars_begin:nm,lights_toon_fragment:rm,lights_toon_pars_fragment:am,lights_phong_fragment:om,lights_phong_pars_fragment:lm,lights_physical_fragment:cm,lights_physical_pars_fragment:hm,lights_fragment_begin:um,lights_fragment_maps:dm,lights_fragment_end:fm,lightprobes_pars_fragment:pm,logdepthbuf_fragment:mm,logdepthbuf_pars_fragment:gm,logdepthbuf_pars_vertex:xm,logdepthbuf_vertex:vm,map_fragment:_m,map_pars_fragment:ym,map_particle_fragment:Mm,map_particle_pars_fragment:Sm,metalnessmap_fragment:bm,metalnessmap_pars_fragment:wm,morphinstance_vertex:Tm,morphcolor_vertex:Em,morphnormal_vertex:Am,morphtarget_pars_vertex:Rm,morphtarget_vertex:Cm,normal_fragment_begin:Pm,normal_fragment_maps:Im,normal_pars_fragment:Lm,normal_pars_vertex:Dm,normal_vertex:Nm,normalmap_pars_fragment:Um,clearcoat_normal_fragment_begin:Fm,clearcoat_normal_fragment_maps:Om,clearcoat_pars_fragment:zm,iridescence_pars_fragment:Bm,opaque_fragment:km,packing:Hm,premultiplied_alpha_fragment:Vm,project_vertex:Gm,dithering_fragment:Wm,dithering_pars_fragment:Xm,roughnessmap_fragment:qm,roughnessmap_pars_fragment:Ym,shadowmap_pars_fragment:$m,shadowmap_pars_vertex:Zm,shadowmap_vertex:Jm,shadowmask_pars_fragment:Km,skinbase_vertex:jm,skinning_pars_vertex:Qm,skinning_vertex:t0,skinnormal_vertex:e0,specularmap_fragment:i0,specularmap_pars_fragment:n0,tonemapping_fragment:s0,tonemapping_pars_fragment:r0,transmission_fragment:a0,transmission_pars_fragment:o0,uv_pars_fragment:l0,uv_pars_vertex:c0,uv_vertex:h0,worldpos_vertex:u0,background_vert:d0,background_frag:f0,backgroundCube_vert:p0,backgroundCube_frag:m0,cube_vert:g0,cube_frag:x0,depth_vert:v0,depth_frag:_0,distance_vert:y0,distance_frag:M0,equirect_vert:S0,equirect_frag:b0,linedashed_vert:w0,linedashed_frag:T0,meshbasic_vert:E0,meshbasic_frag:A0,meshlambert_vert:R0,meshlambert_frag:C0,meshmatcap_vert:P0,meshmatcap_frag:I0,meshnormal_vert:L0,meshnormal_frag:D0,meshphong_vert:N0,meshphong_frag:U0,meshphysical_vert:F0,meshphysical_frag:O0,meshtoon_vert:z0,meshtoon_frag:B0,points_vert:k0,points_frag:H0,shadow_vert:V0,shadow_frag:G0,sprite_vert:W0,sprite_frag:X0},xt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ct}},envmap:{envMap:{value:null},envMapRotation:{value:new Ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ct},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0},uvTransform:{value:new Ct}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}}},Qi={basic:{uniforms:ti([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:ti([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:ti([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:ti([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:ti([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:ti([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:ti([xt.points,xt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:ti([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:ti([xt.common,xt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:ti([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:ti([xt.sprite,xt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ct}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distance:{uniforms:ti([xt.common,xt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distance_vert,fragmentShader:Wt.distance_frag},shadow:{uniforms:ti([xt.lights,xt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Qi.physical={uniforms:ti([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ct},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ct},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ct},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ct},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ct},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ct}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Qo={r:0,b:0,g:0},q0=new Bt,md=new Ct;md.set(-1,0,0,0,1,0,0,0,1);function Y0(s,t,e,i,n,r){let a=new Gt(0),o=n===!0?0:1,l,c,u=null,d=0,p=null;function h(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){let y=_.backgroundBlurriness>0;S=t.get(S,y)}return S}function g(_){let S=!1,y=h(_);y===null?f(a,o):y&&y.isColor&&(f(y,1),S=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(_,S){let y=h(S);y&&y.isCubeTexture?(c===void 0&&(c=new me(new kn(1,1,1),new ne({name:"BackgroundCubeMaterial",uniforms:ls(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(q0.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(md),c.material.toneMapped=Kt.getTransfer(y.colorSpace)!==le,(u!==y||d!==y.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,p=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new me(new vn(2,2),new ne({name:"BackgroundMaterial",uniforms:ls(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(y.colorSpace)!==le,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,p=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function f(_,S){_.getRGB(Qo,Hc(s)),e.buffers.color.setClear(Qo.r,Qo.g,Qo.b,S,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,S=1){a.set(_),o=S,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,f(a,o)},render:g,addToRenderList:x,dispose:m}}function $0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=p(null),r=n,a=!1;function o(L,N,G,C,z){let k=!1,O=d(L,C,G,N);r!==O&&(r=O,c(r.object)),k=h(L,C,G,z),k&&g(L,C,G,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,y(L,N,G,C),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function u(L){return s.deleteVertexArray(L)}function d(L,N,G,C){let z=C.wireframe===!0,k=i[N.id];k===void 0&&(k={},i[N.id]=k);let O=L.isInstancedMesh===!0?L.id:0,Q=k[O];Q===void 0&&(Q={},k[O]=Q);let W=Q[G.id];W===void 0&&(W={},Q[G.id]=W);let $=W[z];return $===void 0&&($=p(l()),W[z]=$),$}function p(L){let N=[],G=[],C=[];for(let z=0;z<e;z++)N[z]=0,G[z]=0,C[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:G,attributeDivisors:C,object:L,attributes:{},index:null}}function h(L,N,G,C){let z=r.attributes,k=N.attributes,O=0,Q=G.getAttributes();for(let W in Q)if(Q[W].location>=0){let tt=z[W],nt=k[W];if(nt===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(nt=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(nt=L.instanceColor)),tt===void 0||tt.attribute!==nt||nt&&tt.data!==nt.data)return!0;O++}return r.attributesNum!==O||r.index!==C}function g(L,N,G,C){let z={},k=N.attributes,O=0,Q=G.getAttributes();for(let W in Q)if(Q[W].location>=0){let tt=k[W];tt===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(tt=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(tt=L.instanceColor));let nt={};nt.attribute=tt,tt&&tt.data&&(nt.data=tt.data),z[W]=nt,O++}r.attributes=z,r.attributesNum=O,r.index=C}function x(){let L=r.newAttributes;for(let N=0,G=L.length;N<G;N++)L[N]=0}function f(L){m(L,0)}function m(L,N){let G=r.newAttributes,C=r.enabledAttributes,z=r.attributeDivisors;G[L]=1,C[L]===0&&(s.enableVertexAttribArray(L),C[L]=1),z[L]!==N&&(s.vertexAttribDivisor(L,N),z[L]=N)}function _(){let L=r.newAttributes,N=r.enabledAttributes;for(let G=0,C=N.length;G<C;G++)N[G]!==L[G]&&(s.disableVertexAttribArray(G),N[G]=0)}function S(L,N,G,C,z,k,O){O===!0?s.vertexAttribIPointer(L,N,G,z,k):s.vertexAttribPointer(L,N,G,C,z,k)}function y(L,N,G,C){x();let z=C.attributes,k=G.getAttributes(),O=N.defaultAttributeValues;for(let Q in k){let W=k[Q];if(W.location>=0){let $=z[Q];if($===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),$!==void 0){let tt=$.normalized,nt=$.itemSize,_t=t.get($);if(_t===void 0)continue;let X=_t.buffer,ft=_t.type,yt=_t.bytesPerElement,Rt=ft===s.INT||ft===s.UNSIGNED_INT||$.gpuType===xo;if($.isInterleavedBufferAttribute){let pt=$.data,Ut=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,jt=$.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Tt=0;Tt<W.locationSize;Tt++)m(W.location+Tt,pt.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Tt=0;Tt<W.locationSize;Tt++)f(W.location+Tt);s.bindBuffer(s.ARRAY_BUFFER,X);for(let Tt=0;Tt<W.locationSize;Tt++)S(W.location+Tt,nt/W.locationSize,ft,tt,Ut*yt,(jt+nt/W.locationSize*Tt)*yt,Rt)}else{if($.isInstancedBufferAttribute){for(let pt=0;pt<W.locationSize;pt++)m(W.location+pt,$.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let pt=0;pt<W.locationSize;pt++)f(W.location+pt);s.bindBuffer(s.ARRAY_BUFFER,X);for(let pt=0;pt<W.locationSize;pt++)S(W.location+pt,nt/W.locationSize,ft,tt,nt*yt,nt/W.locationSize*pt*yt,Rt)}}else if(O!==void 0){let tt=O[Q];if(tt!==void 0)switch(tt.length){case 2:s.vertexAttrib2fv(W.location,tt);break;case 3:s.vertexAttrib3fv(W.location,tt);break;case 4:s.vertexAttrib4fv(W.location,tt);break;default:s.vertexAttrib1fv(W.location,tt)}}}}_()}function E(){P();for(let L in i){let N=i[L];for(let G in N){let C=N[G];for(let z in C){let k=C[z];for(let O in k)u(k[O].object),delete k[O];delete C[z]}}delete i[L]}}function w(L){if(i[L.id]===void 0)return;let N=i[L.id];for(let G in N){let C=N[G];for(let z in C){let k=C[z];for(let O in k)u(k[O].object),delete k[O];delete C[z]}}delete i[L.id]}function v(L){for(let N in i){let G=i[N];for(let C in G){let z=G[C];if(z[L.id]===void 0)continue;let k=z[L.id];for(let O in k)u(k[O].object),delete k[O];delete z[L.id]}}}function T(L){for(let N in i){let G=i[N],C=L.isInstancedMesh===!0?L.id:0,z=G[C];if(z!==void 0){for(let k in z){let O=z[k];for(let Q in O)u(O[Q].object),delete O[Q];delete z[k]}delete G[C],Object.keys(G).length===0&&delete i[N]}}}function P(){R(),a=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:f,disableUnusedAttributes:_}}function Z0(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let p=0;for(let h=0;h<u;h++)p+=c[h];e.update(p,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function J0(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(v){return!(v!==Ye&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let T=v===Si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==qe&&v!==Mi&&!T&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Dt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:y,maxSamples:E,samples:w}}function K0(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Oi,o=new Ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let h=d.length!==0||p||i!==0||n;return n=p,i=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=u(d,p,0)},this.setState=function(d,p,h){let g=d.clippingPlanes,x=d.clipIntersection,f=d.clipShadows,m=s.get(d);if(!n||g===null||g.length===0||r&&!f)r?u(null):c();else{let _=r?0:i,S=_*4,y=m.clippingState||null;l.value=y,y=u(g,p,S,h);for(let E=0;E!==S;++E)y[E]=e[E];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,p,h,g){let x=d!==null?d.length:0,f=null;if(x!==0){if(f=l.value,g!==!0||f===null){let m=h+x*4,_=p.matrixWorldInverse;o.getNormalMatrix(_),(f===null||f.length<m)&&(f=new Float32Array(m));for(let S=0,y=h;S!==x;++S,y+=4)a.copy(d[S]).applyMatrix4(_,o),a.normal.toArray(f,y),f[y+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}var qn=class extends Ne{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Sr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new kn(5,5,5),r=new ne({name:"CubemapFromEquirect",uniforms:ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:We,blending:_n});r.uniforms.tEquirect.value=e;let a=new me(n,r),o=e.minFilter;return e.minFilter===yi&&(e.minFilter=oe),new Hs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Yu=256,j0=3,Q0=20,gd=256,xd=16,tg=3,eg=new D,ig=new Gt,el=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Hs(1,10,null),this._boxMesh=new me(new kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=eg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,p=l.autoClearColor,h=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(ig));let f=new Hs(i,n,u);return f.position.copy(o),f.update(l,t),l.autoClear=d,l.autoClearColor=p,l.autoClearDepth=h,l.autoClearStencil=g,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Yu,Vu(t))}_fromTexture(t,e){t.mapping===as||t.mapping===Xs?this._setSize(t.image.length===0?Yu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=$u(t,!1,!1),i=Math.log2(t)-j0;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=$u(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===as||t.mapping===Xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ju()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ng(),this._integrationMaterial=sg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/xd);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-tg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(gd*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rg());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function $u(s,t,e){return new qn(s,{minFilter:yi,generateMipmaps:t,type:Si,colorSpace:ns,depthBuffer:e})}function Br(s,t,e){return new ne({name:s,uniforms:t,vertexShader:Wt.cube_vert,fragmentShader:e,side:We,blending:_n,depthTest:!1,depthWrite:!1})}function ng(){return Br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gd}u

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
	`)}function sg(){return Br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xd}},`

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
	`)}function rg(){return Br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Q0}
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
	`)}function Zu(){return Br("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ju(){return Br("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ag(s){let t=new WeakMap,e=new WeakMap,i=null;function n(p,h=!1){return p==null?null:h?a(p):r(p)}function r(p){if(p&&p.isTexture){let h=p.mapping;if(h===po||h===mo)if(t.has(p)){let g=t.get(p).texture;return o(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let x=new qn(g.height);return x.fromEquirectangularTexture(s,p),t.set(p,x),p.addEventListener("dispose",c),o(x.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let h=p.mapping,g=h===po||h===mo,x=h===as||h===Xs;if(g||x){let f=e.get(p),m=f!==void 0?f.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return i===null&&(i=new el(s)),f=g?i.fromEquirectangular(p,f):i.fromCubemap(p,f),f.texture.pmremVersion=p.pmremVersion,e.set(p,f),f.texture;if(f!==void 0)return f.texture;{let _=p.image;return g&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new el(s)),f=g?i.fromEquirectangular(p):i.fromCubemap(p),f.texture.pmremVersion=p.pmremVersion,e.set(p,f),p.addEventListener("dispose",u),f.texture):null}}}return p}function o(p,h){return h===po?p.mapping=as:h===mo&&(p.mapping=Xs),p}function l(p){let h=0,g=6;for(let x=0;x<g;x++)p[x]!==void 0&&h++;return h===g}function c(p){let h=p.target;h.removeEventListener("dispose",c);let g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function u(p){let h=p.target;h.removeEventListener("dispose",u);let g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function og(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&dr("WebGLRenderer: "+i+" extension not supported."),n}}}function lg(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(g=>delete n[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let f in g.attributes)t.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete n[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(g){let x=g.attributes;for(let f in x)t.update(x[f],s.ARRAY_BUFFER)}function d(g){let x=g.index,f=g.attributes.position,m=0;if(f===void 0)return;let _=x!==null?x.array.length:f.array.length/3-1,S=f.count>=65535?yr:_r,y=new S(Math.ceil(_/3)*6,1),E=y.array;if(x!==null){let v=x.array;m=x.version;for(let T=0,P=0;T<_;T+=3){let R=v[T+0],L=v[T+1],N=v[T+2];E[P++]=R,E[P++]=L,E[P++]=L,E[P++]=N,E[P++]=N,E[P++]=R}}else{m=f.version;for(let v=0,T=0;v<_;v+=3){let P=v+0,R=v+1,L=v+2;E[T++]=P,E[T++]=R,E[T++]=R,E[T++]=L,E[T++]=L,E[T++]=P}}y.version=m;let w=r.get(g);w&&t.remove(w),r.set(g,y)}function p(g){let x=r.get(g);if(x){let f=g.index;f!==null&&x.version<f.version&&d(g)}else d(g);return r.get(g)}function h(){for(let g in n){let x=n[g].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:p,dispose:h}}function cg(s,t,e){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){s.drawElements(i,p,r,d*a),e.update(p,i,1)}function c(d,p,h){h!==0&&(s.drawElementsInstanced(i,p,r,d*a,h),e.update(p,i,h))}function u(d,p,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,h);let x=0;for(let f=0;f<h;f++)x+=p[f];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function hg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function ug(s,t,e){let i=new WeakMap,n=new $t;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,p=i.get(o);if(p===void 0||p.count!==d){let P=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",P)};p!==void 0&&p.texture.dispose();let h=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;h===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let y=o.attributes.position.count*S,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*E*4*d),v=new xr(w,y,E,d);v.type=Mi,v.needsUpdate=!0;let T=S*4;for(let R=0;R<d;R++){let L=f[R],N=m[R],G=_[R],C=y*E*4*R;for(let z=0;z<L.count;z++){let k=z*T;h===!0&&(n.fromBufferAttribute(L,z),w[C+k+0]=n.x,w[C+k+1]=n.y,w[C+k+2]=n.z,w[C+k+3]=0),g===!0&&(n.fromBufferAttribute(N,z),w[C+k+4]=n.x,w[C+k+5]=n.y,w[C+k+6]=n.z,w[C+k+7]=0),x===!0&&(n.fromBufferAttribute(G,z),w[C+k+8]=n.x,w[C+k+9]=n.y,w[C+k+10]=n.z,w[C+k+11]=G.itemSize===4?n.w:1)}}p={count:d,texture:v,size:new Xt(y,E)},i.set(o,p),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let g=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function dg(s,t,e,i,n){let r=new WeakMap;function a(c){let u=n.render.frame,d=c.geometry,p=t.get(c,d);if(r.get(p)!==u&&(t.update(p),r.set(p,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return p}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var fg={[yc]:"LINEAR_TONE_MAPPING",[Mc]:"REINHARD_TONE_MAPPING",[Sc]:"CINEON_TONE_MAPPING",[bc]:"ACES_FILMIC_TONE_MAPPING",[Tc]:"AGX_TONE_MAPPING",[Ec]:"NEUTRAL_TONE_MAPPING",[wc]:"CUSTOM_TONE_MAPPING"};function pg(s,t,e,i,n,r){let a=new Ne(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new fe;u.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new De([0,2,0,0,2,0],2));let d=new Ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new me(u,d),h=new ks(-1,1,1,-1,0,1),g=null,x=null,f=!1,m,_=null,S=[],y=!1;this.setSize=function(E,w){a.setSize(E,w),o!==null&&o.setSize(E,w),l!==null&&l.setSize(E,w);for(let v=0;v<S.length;v++){let T=S[v];T.setSize&&T.setSize(E,w)}},this.setEffects=function(E){S=E,y=S.length>0&&S[0].isRenderPass===!0;let w=a.width,v=a.height;S.length>0&&o===null&&(o=new Ne(w,v,{type:Si,depthBuffer:!1,stencilBuffer:!1}),l=new Ne(w,v,{type:Si,depthBuffer:!1,stencilBuffer:!1}));let T=n===!0&&S.some(P=>P.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Bi(w,v),r===!0&&(c.format=yn,c.type=os)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let P=0;P<S.length;P++){let R=S[P];R.setSize&&R.setSize(w,v),T&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(E,w){if(f||E.toneMapping===Ki&&S.length===0)return!1;if(_=w,w!==null){let v=w.width,T=w.height;(a.width!==v||a.height!==T)&&this.setSize(v,T)}return y===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=Ki,!0},this.hasRenderPass=function(){return y},this.end=function(E,w){E.toneMapping=m,f=!0;let v=a,T=o;for(let P=0;P<S.length;P++){let R=S[P];R.enabled!==!1&&(R.render(E,T,v,w),R.needsSwap!==!1&&(v=T,T=T===o?l:o))}if(g!==E.outputColorSpace||x!==E.toneMapping){g=E.outputColorSpace,x=E.toneMapping,d.defines={},Kt.getTransfer(g)===le&&(d.defines.SRGB_TRANSFER="");let P=fg[x];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(_),E.render(p,h),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var vd=new hi,_d=new Bi(1,1),yd=new br(1),Md=new xr,Sd=new Va,bd=new Sr,Ku=[],ju=[],Qu=new Float32Array(16),td=new Float32Array(9),ed=new Float32Array(4);function $s(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Ku[n];if(r===void 0&&(r=new Float32Array(n),Ku[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ue(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Fe(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function nl(s,t){let e=ju[t];e===void 0&&(e=new Int32Array(t),ju[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function mg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function gg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2fv(this.addr,t),Fe(e,t)}}function xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;s.uniform3fv(this.addr,t),Fe(e,t)}}function vg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4fv(this.addr,t),Fe(e,t)}}function _g(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,i))return;ed.set(i),s.uniformMatrix2fv(this.addr,!1,ed),Fe(e,i)}}function yg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,i))return;td.set(i),s.uniformMatrix3fv(this.addr,!1,td),Fe(e,i)}}function Mg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,i))return;Qu.set(i),s.uniformMatrix4fv(this.addr,!1,Qu),Fe(e,i)}}function Sg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function bg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2iv(this.addr,t),Fe(e,t)}}function wg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3iv(this.addr,t),Fe(e,t)}}function Tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4iv(this.addr,t),Fe(e,t)}}function Eg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Ag(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2uiv(this.addr,t),Fe(e,t)}}function Rg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3uiv(this.addr,t),Fe(e,t)}}function Cg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4uiv(this.addr,t),Fe(e,t)}}function sl(s){return s.version===0&&(s.compareFunction=zc,s.needsUpdate=!0),s}function Pg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=sl(_d):r=vd,e.setTexture2D(t||r,n)}function Ig(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Sd,n)}function Lg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=sl(yd):r=bd,e.setTextureCube(t||r,n)}function Dg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Md,n)}function Ng(s){switch(s){case 5126:return mg;case 35664:return gg;case 35665:return xg;case 35666:return vg;case 35674:return _g;case 35675:return yg;case 35676:return Mg;case 5124:case 35670:return Sg;case 35667:case 35671:return bg;case 35668:case 35672:return wg;case 35669:case 35673:return Tg;case 5125:return Eg;case 36294:return Ag;case 36295:return Rg;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Dg}}function Ug(s,t){s.uniform1fv(this.addr,t)}function Fg(s,t){let e=$s(t,this.size,2);s.uniform2fv(this.addr,e)}function Og(s,t){let e=$s(t,this.size,3);s.uniform3fv(this.addr,e)}function zg(s,t){let e=$s(t,this.size,4);s.uniform4fv(this.addr,e)}function Bg(s,t){let e=$s(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function kg(s,t){let e=$s(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Hg(s,t){let e=$s(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Vg(s,t){s.uniform1iv(this.addr,t)}function Gg(s,t){s.uniform2iv(this.addr,t)}function Wg(s,t){s.uniform3iv(this.addr,t)}function Xg(s,t){s.uniform4iv(this.addr,t)}function qg(s,t){s.uniform1uiv(this.addr,t)}function Yg(s,t){s.uniform2uiv(this.addr,t)}function $g(s,t){s.uniform3uiv(this.addr,t)}function Zg(s,t){s.uniform4uiv(this.addr,t)}function Jg(s,t,e){let i=this.cache,n=t.length,r=nl(e,n);Ue(i,r)||(s.uniform1iv(this.addr,r),Fe(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=sl(_d):a=vd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Kg(s,t,e){let i=this.cache,n=t.length,r=nl(e,n);Ue(i,r)||(s.uniform1iv(this.addr,r),Fe(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Sd,r[a])}function jg(s,t,e){let i=this.cache,n=t.length,r=nl(e,n);Ue(i,r)||(s.uniform1iv(this.addr,r),Fe(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=sl(yd):a=bd;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Qg(s,t,e){let i=this.cache,n=t.length,r=nl(e,n);Ue(i,r)||(s.uniform1iv(this.addr,r),Fe(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Md,r[a])}function tx(s){switch(s){case 5126:return Ug;case 35664:return Fg;case 35665:return Og;case 35666:return zg;case 35674:return Bg;case 35675:return kg;case 35676:return Hg;case 5124:case 35670:return Vg;case 35667:case 35671:return Gg;case 35668:case 35672:return Wg;case 35669:case 35673:return Xg;case 5125:return qg;case 36294:return Yg;case 36295:return $g;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Jg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return Qg}}var jc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ng(e.type)}},Qc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tx(e.type)}},th=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Jc=/(\w+)(\])?(\[|\.)?/g;function id(s,t){s.seq.push(t),s.map[t.id]=t}function ex(s,t,e){let i=s.name,n=i.length;for(Jc.lastIndex=0;;){let r=Jc.exec(i),a=Jc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){id(e,c===void 0?new jc(o,s,t):new Qc(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new th(o),id(e,d)),e=d}}}var Ys=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);ex(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function nd(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var ix=37297,nx=0;function sx(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var sd=new Ct;function rx(s){Kt._getMatrix(sd,Kt.workingColorSpace,s);let t=`mat3( ${sd.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(s)){case pr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function rd(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+sx(s.getShaderSource(t),o)}else return r}function ax(s,t){let e=rx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ox={[yc]:"Linear",[Mc]:"Reinhard",[Sc]:"Cineon",[bc]:"ACESFilmic",[Tc]:"AgX",[Ec]:"Neutral",[wc]:"Custom"};function lx(s,t){let e=ox[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var tl=new D;function cx(){Kt.getLuminanceCoefficients(tl);let s=tl.x.toFixed(4),t=tl.y.toFixed(4),e=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function ux(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function dx(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function zr(s){return s!==""}function ad(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function od(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function eh(s){return s.replace(fx,px)}function px(s,t){let e=Wt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return eh(e)}var mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ld(s){return s.replace(mx,gx)}function gx(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function cd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var xx={[Rr]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function vx(s){return xx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _x={[Xs]:"ENVMAP_MODE_REFRACTION"};function yx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":_x[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Mx={[_c]:"ENVMAP_BLENDING_MULTIPLY",[Eu]:"ENVMAP_BLENDING_MIX",[Au]:"ENVMAP_BLENDING_ADD"};function Sx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Mx[s.combine]||"ENVMAP_BLENDING_NONE"}function bx(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=vx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=yx(e),d=Sx(e),p=hx(e),h=ux(r),g=n.createProgram(),x,f,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(zr).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(zr).join(`
`),f.length>0&&(f+=`
`)):(x=[cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),f=[cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Ki?lx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,ax("linearToOutputTexel",e.outputColorSpace),cx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zr).join(`
`)),a=eh(a),a=ad(a,e),a=od(a,e),o=eh(o),o=ad(o,e),o=od(o,e),a=ld(a),o=ld(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",e.glslVersion===ge?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ge?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=m+x+a,S=m+f+o,y=nd(n,n.VERTEX_SHADER,_),E=nd(n,n.FRAGMENT_SHADER,S);n.attachShader(g,y),n.attachShader(g,E),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function w(R){if(s.debug.checkShaderErrors){let L=n.getProgramInfoLog(g)||"",N=n.getShaderInfoLog(y)||"",G=n.getShaderInfoLog(E)||"",C=L.trim(),z=N.trim(),k=G.trim(),O=!0,Q=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,y,E);else{let W=rd(n,y,"vertex"),$=rd(n,E,"fragment");Ft("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+W+`
`+$)}else C!==""?Dt("WebGLProgram: Program Info Log:",C):(z===""||k==="")&&(Q=!1);Q&&(R.diagnostics={runnable:O,programLog:C,vertexShader:{log:z,prefix:x},fragmentShader:{log:k,prefix:f}})}n.deleteShader(y),n.deleteShader(E),v=new Ys(n,g),T=dx(n,g)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(g,ix)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=E,this}var wx=0,ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new nh(t),e.set(t,i)),i}},nh=class{constructor(t){this.id=wx++,this.code=t,this.usedTimes=0}};function Tx(s){return s===Xn||s===Nr||s===Ur}function Ex(s,t,e,i,n,r){let a=new vr,o=new ih,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,T,P,R,L,N){let G=R.fog,C=L.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=t.get(v.envMap||z,k),Q=p[v.type],W=i.precision;v.precision!==null&&(W=i.getMaxPrecision(v.precision),W!==v.precision&&Dt("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));let $=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,tt=$!==void 0?$.length:0,nt=0;C.morphAttributes.position!==void 0&&(nt=1),C.morphAttributes.normal!==void 0&&(nt=2),C.morphAttributes.color!==void 0&&(nt=3);let _t,X,ft,yt;if(Q){let gt=Qi[Q];_t=gt.vertexShader,X=gt.fragmentShader}else{_t=v.vertexShader,X=v.fragmentShader;let gt=o.getVertexShaderStage(v),ce=o.getFragmentShaderStage(v);o.update(v,gt,ce),ft=gt.id,yt=ce.id}let Rt=s.getRenderTarget(),pt=s.state.buffers.depth.getReversed(),Ut=L.isInstancedMesh===!0,jt=L.isBatchedMesh===!0,Tt=!!v.map,qt=!!v.matcap,Qt=!!O,Mt=Qt&&O.isPMREMTexture===!0,Se=!!v.aoMap,ue=!!v.lightMap,Ae=!!v.bumpMap&&v.wireframe===!1,ve=!!v.normalMap,pi=!!v.displacementMap,Yt=!!v.emissiveMap,mi=!!v.metalnessMap,Ie=!!v.roughnessMap,Ai=v.anisotropy>0,F=v.clearcoat>0,Ri=v.diffuseRoughness>0,ye=v.dispersion>0,Me=v.retroreflectivity>0,mt=v.iridescence>0,Le=v.sheen>0,Lt=v.transmission>0,Ot=Ai&&!!v.anisotropyMap,A=F&&!!v.clearcoatMap,M=F&&!!v.clearcoatNormalMap,H=F&&!!v.clearcoatRoughnessMap,et=Ri&&!!v.diffuseRoughnessMap,j=mt&&!!v.iridescenceMap,at=mt&&!!v.iridescenceThicknessMap,ut=Le&&!!v.sheenColorMap,Z=Le&&!!v.sheenRoughnessMap,J=!!v.specularMap,lt=!!v.specularColorMap,I=!!v.specularIntensityMap,K=Lt&&!!v.transmissionMap,Y=Lt&&!!v.thicknessMap,ct=!!v.gradientMap,st=!!v.alphaMap,ot=v.alphaTest>0,At=!!v.alphaHash,Vt=!!v.extensions,it=Ki;v.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(it=s.toneMapping);let Pt=Mt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,kt={shaderID:Q,shaderType:v.type,shaderName:v.name,vertexShader:_t,fragmentShader:X,defines:v.defines,customVertexShaderID:ft,customFragmentShaderID:yt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:jt,batchingColor:jt&&L._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&L.instanceColor!==null,instancingMorph:Ut&&L.morphTexture!==null,outputColorSpace:Rt===null?s.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Tt,matcap:qt,envMap:Qt,envMapMode:Qt&&O.mapping,envMapPMREM:Mt,envMapMaxLod:Mt?Pt.length-1:null,envMapSize:Mt?Pt[0].width:null,aoMap:Se,lightMap:ue,bumpMap:Ae,normalMap:ve,displacementMap:pi,emissiveMap:Yt,normalMapObjectSpace:ve&&v.normalMapType===Pu,normalMapTangentSpace:ve&&v.normalMapType===Uc,packedNormalMap:ve&&v.normalMapType===Uc&&Tx(v.normalMap.format),metalnessMap:mi,roughnessMap:Ie,anisotropy:Ai,anisotropyMap:Ot,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:Ri,diffuseRoughnessMap:et,dispersion:ye,retroreflection:Me,iridescence:mt,iridescenceMap:j,iridescenceThicknessMap:at,sheen:Le,sheenColorMap:ut,sheenRoughnessMap:Z,specularMap:J,specularColorMap:lt,specularIntensityMap:I,transmission:Lt,transmissionMap:K,thicknessMap:Y,gradientMap:ct,opaque:v.transparent===!1&&v.blending===Gs&&v.alphaToCoverage===!1,alphaMap:st,alphaTest:ot,alphaHash:At,combine:v.combine,mapUv:Tt&&h(v.map.channel),aoMapUv:Se&&h(v.aoMap.channel),lightMapUv:ue&&h(v.lightMap.channel),bumpMapUv:Ae&&h(v.bumpMap.channel),normalMapUv:ve&&h(v.normalMap.channel),displacementMapUv:pi&&h(v.displacementMap.channel),emissiveMapUv:Yt&&h(v.emissiveMap.channel),metalnessMapUv:mi&&h(v.metalnessMap.channel),roughnessMapUv:Ie&&h(v.roughnessMap.channel),anisotropyMapUv:Ot&&h(v.anisotropyMap.channel),clearcoatMapUv:A&&h(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&h(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&h(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&h(v.diffuseRoughnessMap.channel),iridescenceMapUv:j&&h(v.iridescenceMap.channel),iridescenceThicknessMapUv:at&&h(v.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&h(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&h(v.sheenRoughnessMap.channel),specularMapUv:J&&h(v.specularMap.channel),specularColorMapUv:lt&&h(v.specularColorMap.channel),specularIntensityMapUv:I&&h(v.specularIntensityMap.channel),transmissionMapUv:K&&h(v.transmissionMap.channel),thicknessMapUv:Y&&h(v.thicknessMap.channel),alphaMapUv:st&&h(v.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ve||Ai),vertexNormals:!!C.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!C.attributes.uv&&(Tt||st),fog:!!G,useFog:v.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||C.attributes.normal===void 0&&ve===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:nt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:N.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,decodeVideoTexture:Tt&&v.map.isVideoTexture===!0&&Kt.getTransfer(v.map.colorSpace)===le,decodeVideoTextureEmissive:Yt&&v.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(v.emissiveMap.colorSpace)===le,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===di,flipSided:v.side===We,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Vt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&v.extensions.multiDraw===!0||jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function x(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)T.push(P),T.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(f(T,v),m(T,v),T.push(s.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function f(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function m(v,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let T=p[v.type],P;if(T){let R=Qi[T];P=Wu.clone(R.uniforms)}else P=v.uniforms;return P}function S(v,T){let P=u.get(T);return P!==void 0?++P.usedTimes:(P=new bx(s,T,v,n),c.push(P),u.set(T,P)),P}function y(v){if(--v.usedTimes===0){let T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:_,acquireProgram:S,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:w}}function Ax(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Rx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function hd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ud(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(p){let h=0;return p.isInstancedMesh&&(h+=2),p.isSkinnedMesh&&(h+=1),h}function o(p,h,g,x,f,m){let _=s[t];return _===void 0?(_={id:p.id,object:p,geometry:h,material:g,materialVariant:a(p),groupOrder:x,renderOrder:p.renderOrder,z:f,group:m},s[t]=_):(_.id=p.id,_.object=p,_.geometry=h,_.material=g,_.materialVariant=a(p),_.groupOrder=x,_.renderOrder=p.renderOrder,_.z=f,_.group=m),t++,_}function l(p,h,g,x,f,m,_){_.reversedDepth===!0&&(f=-f);let S=o(p,h,g,x,f,m);g.transmission>0?i.push(S):g.transparent===!0?n.push(S):e.push(S)}function c(p,h,g,x,f,m){let _=o(p,h,g,x,f,m);g.transmission>0?i.unshift(_):g.transparent===!0?n.unshift(_):e.unshift(_)}function u(p,h){e.length>1&&e.sort(p||Rx),i.length>1&&i.sort(h||hd),n.length>1&&n.sort(h||hd)}function d(){for(let p=t,h=s.length;p<h;p++){let g=s[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:d,sort:u}}function Cx(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new ud,s.set(i,[a])):n>=r.length?(a=new ud,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Px(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Gt};break;case"SpotLight":e={position:new D,direction:new D,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function Ix(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Lx=0;function Dx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Nx(s){let t=new Px,e=Ix(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let n=new D,r=new Bt,a=new Bt;function o(c){let u=0,d=0,p=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let h=0,g=0,x=0,f=0,m=0,_=0,S=0,y=0,E=0,w=0,v=0,T=0,P=0,R=0;c.sort(Dx);for(let N=0,G=c.length;N<G;N++){let C=c[N],z=C.color,k=C.intensity,O=C.distance,Q=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Xn?Q=C.shadow.map.texture:Q=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=z.r*k,d+=z.g*k,p+=z.b*k;else if(C.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(C.sh.coefficients[W],k);R++}else if(C.isSunLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,tt=e.get(C);tt.shadowIntensity=$.intensity,tt.shadowBias=$.bias,tt.shadowNormalBias=$.normalBias,tt.shadowRadius=$.radius,tt.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[g]=tt,i.sunShadowMap[g]=Q;let nt=$.getViewportCount();for(let _t=0;_t<nt;_t++)i.sunShadowMatrix[x+_t]=$.getMatrix(_t),i.sunShadowCascade[x+_t]=$._cascadeData[_t];x+=nt,g++}i.sun[h]=W,h++}else if(C.isDirectionalLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,tt=e.get(C);tt.shadowIntensity=$.intensity,tt.shadowBias=$.bias,tt.shadowNormalBias=$.normalBias,tt.shadowRadius=$.radius,tt.shadowMapSize=$.mapSize,i.directionalShadow[f]=tt,i.directionalShadowMap[f]=Q,i.directionalShadowMatrix[f]=C.shadow.matrix,E++}i.directional[f]=W,f++}else if(C.isSpotLight){let W=t.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(z).multiplyScalar(k),W.distance=O,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,i.spot[_]=W;let $=C.shadow;if(C.map&&(i.spotLightMap[T]=C.map,T++,$.updateMatrices(C),C.castShadow&&P++),i.spotLightMatrix[_]=$.matrix,C.castShadow){let tt=e.get(C);tt.shadowIntensity=$.intensity,tt.shadowBias=$.bias,tt.shadowNormalBias=$.normalBias,tt.shadowRadius=$.radius,tt.shadowMapSize=$.mapSize,i.spotShadow[_]=tt,i.spotShadowMap[_]=Q,v++}_++}else if(C.isRectAreaLight){let W=t.get(C);W.color.copy(z).multiplyScalar(k),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),i.rectArea[S]=W,S++}else if(C.isPointLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){let $=C.shadow,tt=e.get(C);tt.shadowIntensity=$.intensity,tt.shadowBias=$.bias,tt.shadowNormalBias=$.normalBias,tt.shadowRadius=$.radius,tt.shadowMapSize=$.mapSize,tt.shadowCameraNear=$.camera.near,tt.shadowCameraFar=$.camera.far,i.pointShadow[m]=tt,i.pointShadowMap[m]=Q,i.pointShadowMatrix[m]=C.shadow.matrix,w++}i.point[m]=W,m++}else if(C.isHemisphereLight){let W=t.get(C);W.skyColor.copy(C.color).multiplyScalar(k),W.groundColor.copy(C.groundColor).multiplyScalar(k),i.hemi[y]=W,y++}}S>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=p;let L=i.hash;(L.sunLength!==h||L.directionalLength!==f||L.pointLength!==m||L.spotLength!==_||L.rectAreaLength!==S||L.hemiLength!==y||L.numSunShadows!==g||L.numDirectionalShadows!==E||L.numPointShadows!==w||L.numSpotShadows!==v||L.numSpotMaps!==T||L.numLightProbes!==R)&&(i.sun.length=h,i.directional.length=f,i.spot.length=_,i.rectArea.length=S,i.point.length=m,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+T-P,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,L.sunLength=h,L.directionalLength=f,L.pointLength=m,L.spotLength=_,L.rectAreaLength=S,L.hemiLength=y,L.numSunShadows=g,L.numDirectionalShadows=E,L.numPointShadows=w,L.numSpotShadows=v,L.numSpotMaps=T,L.numLightProbes=R,i.version=Lx++)}function l(c,u){let d=0,p=0,h=0,g=0,x=0,f=0,m=u.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let y=c[_];if(y.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let E=i.directional[p];E.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(m),p++}else if(y.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let E=i.point[h];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),h++}else if(y.isHemisphereLight){let E=i.hemi[f];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:i}}function dd(s){let t=new Nx(s),e=[],i=[],n=[];function r(d){u.camera=d,e.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),n.sort((d,p)=>d.priority-p.priority||d.id-p.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ux(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new dd(s),t.set(n,[o])):r>=a.length?(o=new dd(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ox=`uniform sampler2D shadow_pass;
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
}`,zx=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Bx=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],fd=new Bt,Or=new D,Kc=new D;function kx(s,t,e){let i=new ss,n=new Xt,r=new Xt,a=new $t,o=new Ka,l=new ja,c={},u=e.maxTextureSize,d={[Wn]:We,[We]:Wn,[di]:di},p=new ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:Fx,fragmentShader:Ox}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let g=new fe;g.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new me(g,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rr;let m=this.type;this.render=function(w,v,T){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;this.type===hu&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rr);let P=s.getRenderTarget(),R=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),N=s.state;N.setBlending(_n),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=m!==this.type;G&&v.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(z=>z.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,z=w.length;C<z;C++){let k=w[C],O=k.shadow;if(O===void 0){Dt("WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);let Q=O.getFrameExtents();n.multiply(Q),r.copy(O.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(r.x=Math.floor(u/Q.x),n.x=r.x*Q.x,O.mapSize.x=r.x),n.y>u&&(r.y=Math.floor(u/Q.y),n.y=r.y*Q.y,O.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||G===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Vs){if(k.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Ne(n.x,n.y,{format:Xn,type:Si,minFilter:oe,magFilter:oe,generateMipmaps:!1}),O.map.texture.name=k.name+".shadowMap",O.map.depthTexture=new Bi(n.x,n.y,Mi),O.map.depthTexture.name=k.name+".shadowMapDepth",O.map.depthTexture.format=gn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ke,O.map.depthTexture.magFilter=ke}else k.isPointLight?(O.map=new qn(n.x),O.map.depthTexture=new br(n.x,Hi)):(O.map=new Ne(n.x,n.y),O.map.depthTexture=new Bi(n.x,n.y,Hi)),O.map.depthTexture.name=k.name+".shadowMap",O.map.depthTexture.format=gn,this.type===Rr?(O.map.depthTexture.compareFunction=W?Oc:Fc,O.map.depthTexture.minFilter=oe,O.map.depthTexture.magFilter=oe):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ke,O.map.depthTexture.magFilter=ke);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==n.x||O.map.height!==n.y)&&O.map.setSize(n.x,n.y);let $=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();k.isPointLight!==!0&&O.updateMatrices(k,T);let tt=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:T.layers;for(let nt=0;nt<$;nt++){let _t=O.getCamera(nt);if(k.isPointLight){let X=O.camera,ft=O.matrix,yt=k.distance||X.far;yt!==X.far&&(X.far=yt,X.updateProjectionMatrix()),Or.setFromMatrixPosition(k.matrixWorld),X.position.copy(Or),Kc.copy(X.position),Kc.add(zx[nt]),X.up.copy(Bx[nt]),X.lookAt(Kc),X.updateMatrixWorld(),ft.makeTranslation(-Or.x,-Or.y,-Or.z),fd.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),O._frustum.setFromProjectionMatrix(fd,X.coordinateSystem,X.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,nt),s.clear();else{nt===0&&(s.setRenderTarget(O.map),s.clear());let X=O.getViewport(nt);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),N.viewport(a)}i=O.getFrustum(nt),y(v,T,_t,k,tt,this.type)}O.isPointLightShadow!==!0&&this.type===Vs&&_(O,T),O.needsUpdate=!1}m=this.type,f.needsUpdate=!1,s.setRenderTarget(P,R,L)};function _(w,v){let T=t.update(x);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ne(n.x,n.y,{format:Xn,type:Si}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),p.uniforms.shadow_pass.value=w.map.depthTexture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(v,null,T,p,x,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(v,null,T,h,x,null)}function S(w,v,T,P){let R=null,L=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)R=L;else if(R=T.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=R.uuid,G=v.uuid,C=c[N];C===void 0&&(C={},c[N]=C);let z=C[G];z===void 0&&(z=R.clone(),C[G]=z,v.addEventListener("dispose",E)),R=z}if(R.visible=v.visible,R.wireframe=v.wireframe,P===Vs?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:d[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=s.properties.get(R);N.light=T}return R}function y(w,v,T,P,R,L){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===Vs)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let C=t.update(w),z=w.material;if(Array.isArray(z)){let k=C.groups;for(let O=0,Q=k.length;O<Q;O++){let W=k[O],$=z[W.materialIndex];if($&&$.visible){let tt=S(w,$,P,L);w.onBeforeShadow(s,w,v,T,C,tt,W),s.renderBufferDirect(T,null,C,tt,w,W),w.onAfterShadow(s,w,v,T,C,tt,W)}}}else if(z.visible){let k=S(w,z,P,L);w.onBeforeShadow(s,w,v,T,C,k,null),s.renderBufferDirect(T,null,C,k,w,null),w.onAfterShadow(s,w,v,T,C,k,null)}}let G=w.children;for(let C=0,z=G.length;C<z;C++)y(G[C],v,T,P,R,L)}function E(w){w.target.removeEventListener("dispose",E);for(let T in c){let P=c[T],R=w.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function Hx(s,t){function e(){let I=!1,K=new $t,Y=null,ct=new $t(0,0,0,0);return{setMask:function(st){Y!==st&&!I&&(s.colorMask(st,st,st,st),Y=st)},setLocked:function(st){I=st},setClear:function(st,ot,At,Vt,it){it===!0&&(st*=Vt,ot*=Vt,At*=Vt),K.set(st,ot,At,Vt),ct.equals(K)===!1&&(s.clearColor(st,ot,At,Vt),ct.copy(K))},reset:function(){I=!1,Y=null,ct.set(-1,0,0,0)}}}function i(){let I=!1,K=!1,Y=null,ct=null,st=null;return{setReversed:function(ot){if(K!==ot){let At=t.get("EXT_clip_control");ot?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),K=ot;let Vt=st;st=null,this.setClear(Vt)}},getReversed:function(){return K},setTest:function(ot){ot?pt(s.DEPTH_TEST):Ut(s.DEPTH_TEST)},setMask:function(ot){Y!==ot&&!I&&(s.depthMask(ot),Y=ot)},setFunc:function(ot){if(K&&(ot=Hu[ot]),ct!==ot){switch(ot){case Pa:s.depthFunc(s.NEVER);break;case Ia:s.depthFunc(s.ALWAYS);break;case La:s.depthFunc(s.LESS);break;case Ds:s.depthFunc(s.LEQUAL);break;case Da:s.depthFunc(s.EQUAL);break;case Na:s.depthFunc(s.GEQUAL);break;case Ua:s.depthFunc(s.GREATER);break;case Fa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ct=ot}},setLocked:function(ot){I=ot},setClear:function(ot){st!==ot&&(st=ot,K&&(ot=1-ot),s.clearDepth(ot))},reset:function(){I=!1,Y=null,ct=null,st=null,K=!1}}}function n(){let I=!1,K=null,Y=null,ct=null,st=null,ot=null,At=null,Vt=null,it=null;return{setTest:function(Pt){I||(Pt?pt(s.STENCIL_TEST):Ut(s.STENCIL_TEST))},setMask:function(Pt){K!==Pt&&!I&&(s.stencilMask(Pt),K=Pt)},setFunc:function(Pt,kt,gt){(Y!==Pt||ct!==kt||st!==gt)&&(s.stencilFunc(Pt,kt,gt),Y=Pt,ct=kt,st=gt)},setOp:function(Pt,kt,gt){(ot!==Pt||At!==kt||Vt!==gt)&&(s.stencilOp(Pt,kt,gt),ot=Pt,At=kt,Vt=gt)},setLocked:function(Pt){I=Pt},setClear:function(Pt){it!==Pt&&(s.clearStencil(Pt),it=Pt)},reset:function(){I=!1,K=null,Y=null,ct=null,st=null,ot=null,At=null,Vt=null,it=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,u={},d={},p={},h=new WeakMap,g=[],x=null,f=!1,m=null,_=null,S=null,y=null,E=null,w=null,v=null,T=new Gt(0,0,0),P=0,R=!1,L=null,N=null,G=null,C=null,z=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Q=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=Q>=2);let $=null,tt={},nt=s.getParameter(s.SCISSOR_BOX),_t=s.getParameter(s.VIEWPORT),X=new $t().fromArray(nt),ft=new $t().fromArray(_t);function yt(I,K,Y,ct){let st=new Uint8Array(4),ot=s.createTexture();s.bindTexture(I,ot),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let At=0;At<Y;At++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(K,0,s.RGBA,1,1,ct,0,s.RGBA,s.UNSIGNED_BYTE,st):s.texImage2D(K+At,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,st);return ot}let Rt={};Rt[s.TEXTURE_2D]=yt(s.TEXTURE_2D,s.TEXTURE_2D,1),Rt[s.TEXTURE_CUBE_MAP]=yt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[s.TEXTURE_2D_ARRAY]=yt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Rt[s.TEXTURE_3D]=yt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(s.DEPTH_TEST),a.setFunc(Ds),Ae(!1),ve(mc),pt(s.CULL_FACE),Se(_n);function pt(I){u[I]!==!0&&(s.enable(I),u[I]=!0)}function Ut(I){u[I]!==!1&&(s.disable(I),u[I]=!1)}function jt(I,K){return p[I]!==K?(s.bindFramebuffer(I,K),p[I]=K,I===s.DRAW_FRAMEBUFFER&&(p[s.FRAMEBUFFER]=K),I===s.FRAMEBUFFER&&(p[s.DRAW_FRAMEBUFFER]=K),!0):!1}function Tt(I,K){let Y=g,ct=!1;if(I){Y=h.get(K),Y===void 0&&(Y=[],h.set(K,Y));let st=I.textures;if(Y.length!==st.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let ot=0,At=st.length;ot<At;ot++)Y[ot]=s.COLOR_ATTACHMENT0+ot;Y.length=st.length,ct=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,ct=!0);ct&&s.drawBuffers(Y)}function qt(I){return x!==I?(s.useProgram(I),x=I,!0):!1}let Qt={[ki]:s.FUNC_ADD,[uu]:s.FUNC_SUBTRACT,[du]:s.FUNC_REVERSE_SUBTRACT};Qt[fu]=s.MIN,Qt[pu]=s.MAX;let Mt={[uo]:s.ZERO,[fo]:s.ONE,[mu]:s.SRC_COLOR,[vc]:s.SRC_ALPHA,[Mu]:s.SRC_ALPHA_SATURATE,[_u]:s.DST_COLOR,[xu]:s.DST_ALPHA,[gu]:s.ONE_MINUS_SRC_COLOR,[rs]:s.ONE_MINUS_SRC_ALPHA,[yu]:s.ONE_MINUS_DST_COLOR,[vu]:s.ONE_MINUS_DST_ALPHA,[Su]:s.CONSTANT_COLOR,[bu]:s.ONE_MINUS_CONSTANT_COLOR,[wu]:s.CONSTANT_ALPHA,[Tu]:s.ONE_MINUS_CONSTANT_ALPHA};function Se(I,K,Y,ct,st,ot,At,Vt,it,Pt){if(I===_n){f===!0&&(Ut(s.BLEND),f=!1);return}if(f===!1&&(pt(s.BLEND),f=!0),I!==Ws){if(I!==m||Pt!==R){if((_!==ki||E!==ki)&&(s.blendEquation(s.FUNC_ADD),_=ki,E=ki),Pt)switch(I){case Gs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xe:s.blendFunc(s.ONE,s.ONE);break;case gc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ft("WebGLState: Invalid blending: ",I);break}else switch(I){case Gs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xe:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case gc:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xc:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",I);break}S=null,y=null,w=null,v=null,T.set(0,0,0),P=0,m=I,R=Pt}return}st=st||K,ot=ot||Y,At=At||ct,(K!==_||st!==E)&&(s.blendEquationSeparate(Qt[K],Qt[st]),_=K,E=st),(Y!==S||ct!==y||ot!==w||At!==v)&&(s.blendFuncSeparate(Mt[Y],Mt[ct],Mt[ot],Mt[At]),S=Y,y=ct,w=ot,v=At),(Vt.equals(T)===!1||it!==P)&&(s.blendColor(Vt.r,Vt.g,Vt.b,it),T.copy(Vt),P=it),m=I,R=!1}function ue(I,K){I.side===di?Ut(s.CULL_FACE):pt(s.CULL_FACE);let Y=I.side===We;K&&(Y=!Y),Ae(Y),I.blending===Gs&&I.transparent===!1?Se(_n):Se(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ct=I.stencilWrite;o.setTest(ct),ct&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Yt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?pt(s.SAMPLE_ALPHA_TO_COVERAGE):Ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(I){L!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),L=I)}function ve(I){I!==lu?(pt(s.CULL_FACE),I!==N&&(I===mc?s.cullFace(s.BACK):I===cu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ut(s.CULL_FACE),N=I}function pi(I){I!==G&&(O&&s.lineWidth(I),G=I)}function Yt(I,K,Y){I?(pt(s.POLYGON_OFFSET_FILL),(C!==K||z!==Y)&&(C=K,z=Y,a.getReversed()&&(K=-K,Y=-Y),s.polygonOffset(K,Y))):Ut(s.POLYGON_OFFSET_FILL)}function mi(I){I?pt(s.SCISSOR_TEST):Ut(s.SCISSOR_TEST)}function Ie(I){I===void 0&&(I=s.TEXTURE0+k-1),$!==I&&(s.activeTexture(I),$=I)}function Ai(I,K,Y){Y===void 0&&($===null?Y=s.TEXTURE0+k-1:Y=$);let ct=tt[Y];ct===void 0&&(ct={type:void 0,texture:void 0},tt[Y]=ct),(ct.type!==I||ct.texture!==K)&&($!==Y&&(s.activeTexture(Y),$=Y),s.bindTexture(I,K||Rt[I]),ct.type=I,ct.texture=K)}function F(){let I=tt[$];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Ri(){try{s.compressedTexImage2D(...arguments)}catch(I){Ft("WebGLState:",I)}}function ye(){try{s.compressedTexImage3D(...arguments)}catch(I){Ft("WebGLState:",I)}}function Me(){try{s.texSubImage2D(...arguments)}catch(I){Ft("WebGLState:",I)}}function mt(){try{s.texSubImage3D(...arguments)}catch(I){Ft("WebGLState:",I)}}function Le(){try{s.compressedTexSubImage2D(...arguments)}catch(I){Ft("WebGLState:",I)}}function Lt(){try{s.compressedTexSubImage3D(...arguments)}catch(I){Ft("WebGLState:",I)}}function Ot(){try{s.texStorage2D(...arguments)}catch(I){Ft("WebGLState:",I)}}function A(){try{s.texStorage3D(...arguments)}catch(I){Ft("WebGLState:",I)}}function M(){try{s.texImage2D(...arguments)}catch(I){Ft("WebGLState:",I)}}function H(){try{s.texImage3D(...arguments)}catch(I){Ft("WebGLState:",I)}}function et(I){return d[I]!==void 0?d[I]:s.getParameter(I)}function j(I,K){d[I]!==K&&(s.pixelStorei(I,K),d[I]=K)}function at(I){X.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),X.copy(I))}function ut(I){ft.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),ft.copy(I))}function Z(I,K){let Y=c.get(K);Y===void 0&&(Y=new WeakMap,c.set(K,Y));let ct=Y.get(I);ct===void 0&&(ct=s.getUniformBlockIndex(K,I.name),s.uniformBlockBinding(K,ct,ct),Y.set(I,ct))}function J(I,K,Y){let st=c.get(K).get(I);l[st]!==Y&&(s.bindBufferBase(s.UNIFORM_BUFFER,st,Y),l[st]=Y)}function lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},$=null,tt={},p={},l={},h=new WeakMap,g=[],x=null,f=!1,m=null,_=null,S=null,y=null,E=null,w=null,v=null,T=new Gt(0,0,0),P=0,R=!1,L=null,N=null,G=null,C=null,z=null,X.set(0,0,s.canvas.width,s.canvas.height),ft.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Ut,bindFramebuffer:jt,drawBuffers:Tt,useProgram:qt,setBlending:Se,setMaterial:ue,setFlipSided:Ae,setCullFace:ve,setLineWidth:pi,setPolygonOffset:Yt,setScissorTest:mi,activeTexture:Ie,bindTexture:Ai,unbindTexture:F,compressedTexImage2D:Ri,compressedTexImage3D:ye,texImage2D:M,texImage3D:H,pixelStorei:j,getParameter:et,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:Ot,texStorage3D:A,texSubImage2D:Me,texSubImage3D:mt,compressedTexSubImage2D:Le,compressedTexSubImage3D:Lt,scissor:at,viewport:ut,reset:lt}}function Vx(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,u=new WeakMap,d=new Set,p,h=new WeakMap,g=new Set,x=new FinalizationRegistry(A=>g.delete(A)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,M){return f?new OffscreenCanvas(A,M):gr("canvas")}function _(A,M,H){let et=1,j=Ot(A);if((j.width>H||j.height>H)&&(et=H/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let at=Math.floor(et*j.width),ut=Math.floor(et*j.height);p===void 0&&(p=m(at,ut));let Z=M?m(at,ut):p;return Z.width=at,Z.height=ut,Z.getContext("2d").drawImage(A,0,0,at,ut),Dt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+at+"x"+ut+")."),Z}else return"data"in A&&Dt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function S(A){return A.generateMipmaps}function y(A){s.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(A,M,H,et,j,at=!1){if(A!==null){if(s[A]!==void 0)return s[A];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ut;et&&(ut=t.get("EXT_texture_norm16"),ut||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=M;if(M===s.RED&&(H===s.FLOAT&&(Z=s.R32F),H===s.HALF_FLOAT&&(Z=s.R16F),H===s.UNSIGNED_BYTE&&(Z=s.R8),H===s.UNSIGNED_SHORT&&ut&&(Z=ut.R16_EXT),H===s.SHORT&&ut&&(Z=ut.R16_SNORM_EXT)),M===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.R8UI),H===s.UNSIGNED_SHORT&&(Z=s.R16UI),H===s.UNSIGNED_INT&&(Z=s.R32UI),H===s.BYTE&&(Z=s.R8I),H===s.SHORT&&(Z=s.R16I),H===s.INT&&(Z=s.R32I)),M===s.RG&&(H===s.FLOAT&&(Z=s.RG32F),H===s.HALF_FLOAT&&(Z=s.RG16F),H===s.UNSIGNED_BYTE&&(Z=s.RG8),H===s.UNSIGNED_SHORT&&ut&&(Z=ut.RG16_EXT),H===s.SHORT&&ut&&(Z=ut.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RG8UI),H===s.UNSIGNED_SHORT&&(Z=s.RG16UI),H===s.UNSIGNED_INT&&(Z=s.RG32UI),H===s.BYTE&&(Z=s.RG8I),H===s.SHORT&&(Z=s.RG16I),H===s.INT&&(Z=s.RG32I)),M===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),H===s.UNSIGNED_INT&&(Z=s.RGB32UI),H===s.BYTE&&(Z=s.RGB8I),H===s.SHORT&&(Z=s.RGB16I),H===s.INT&&(Z=s.RGB32I)),M===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),H===s.UNSIGNED_INT&&(Z=s.RGBA32UI),H===s.BYTE&&(Z=s.RGBA8I),H===s.SHORT&&(Z=s.RGBA16I),H===s.INT&&(Z=s.RGBA32I)),M===s.RGB&&(H===s.UNSIGNED_SHORT&&ut&&(Z=ut.RGB16_EXT),H===s.SHORT&&ut&&(Z=ut.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),M===s.RGBA){let J=at?pr:Kt.getTransfer(j);H===s.FLOAT&&(Z=s.RGBA32F),H===s.HALF_FLOAT&&(Z=s.RGBA16F),H===s.UNSIGNED_BYTE&&(Z=J===le?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&ut&&(Z=ut.RGBA16_EXT),H===s.SHORT&&ut&&(Z=ut.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(A,M){let H;return A?M===null||M===Hi||M===os?H=s.DEPTH24_STENCIL8:M===Mi?H=s.DEPTH32F_STENCIL8:M===qs&&(H=s.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Hi||M===os?H=s.DEPTH_COMPONENT24:M===Mi?H=s.DEPTH_COMPONENT32F:M===qs&&(H=s.DEPTH_COMPONENT16),H}function T(A,M){return S(A)===!0||A.isFramebufferTexture&&A.minFilter!==ke&&A.minFilter!==oe?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function P(A){let M=new WeakRef(A);i.get(A).__ref=M,g.add(M),x.register(A,M,M)}function R(A){let M=i.get(A).__ref;M!==void 0&&(g.delete(M),x.unregister(M))}function L(A){G(A.target)}function N(A){C(A.target)}function G(A){A.removeEventListener("dispose",L),R(A),k(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&d.delete(A)}function C(A){A.removeEventListener("dispose",N),R(A),Q(A)}function z(){for(let A of g){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?C(M):G(M))}g.clear(),d.clear()}function k(A){let M=i.get(A);if(M.__webglInit===void 0)return;let H=A.source,et=h.get(H);if(et){let j=et[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&O(A),Object.keys(et).length===0&&h.delete(H)}i.remove(A)}function O(A){let M=i.get(A);s.deleteTexture(M.__webglTexture);let H=A.source,et=h.get(H);delete et[M.__cacheKey],a.memory.textures--}function Q(A){let M=i.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let H=A.depthTexture;if(H&&H.renderTarget===A&&G(H),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let at=0;at<M.__webglFramebuffer[j].length;at++)s.deleteFramebuffer(M.__webglFramebuffer[j][at]);else s.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)s.deleteFramebuffer(M.__webglFramebuffer[j]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let et=A.textures;for(let j=0,at=et.length;j<at;j++){let ut=i.get(et[j]);ut.__webglTexture&&(s.deleteTexture(ut.__webglTexture),a.memory.textures--),i.remove(et[j])}i.remove(A)}let W=0;function $(){W=0}function tt(){return W}function nt(A){W=A}function _t(){let A=W;return A>=n.maxTextures&&Dt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,A}function X(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function ft(A,M){let H=i.get(A);if(A.isVideoTexture&&Le(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let et=A.image;if(et===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(H,A,M);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+M)}function yt(A,M){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ue(H,A,M);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+M)}function Rt(A,M){let H=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ue(H,A,M);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+M)}function pt(A,M){let H=i.get(A);if(A.version>0&&H.__version!==A.version){Ae(H,A,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+M)}let Ut={[Ns]:s.REPEAT,[ci]:s.CLAMP_TO_EDGE,[Oa]:s.MIRRORED_REPEAT},jt={[ke]:s.NEAREST,[Ru]:s.NEAREST_MIPMAP_NEAREST,[Cr]:s.NEAREST_MIPMAP_LINEAR,[oe]:s.LINEAR,[go]:s.LINEAR_MIPMAP_NEAREST,[yi]:s.LINEAR_MIPMAP_LINEAR},Tt={[Lu]:s.NEVER,[zc]:s.ALWAYS,[Du]:s.LESS,[Fc]:s.LEQUAL,[Nu]:s.EQUAL,[Oc]:s.GEQUAL,[Uu]:s.GREATER,[Fu]:s.NOTEQUAL};function qt(A,M){if(M.type===Mi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===oe||M.magFilter===go||M.magFilter===Cr||M.magFilter===yi||M.minFilter===oe||M.minFilter===go||M.minFilter===Cr||M.minFilter===yi)&&Dt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,Ut[M.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Ut[M.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Ut[M.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,jt[M.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,jt[M.minFilter]),M.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Tt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ke||M.minFilter!==Cr&&M.minFilter!==yi||M.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Qt(A,M){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",L),P(M));let et=M.source,j=h.get(et);j===void 0&&(j={},h.set(et,j));let at=X(M);if(at!==A.__cacheKey){j[at]===void 0&&(j[at]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),j[at].usedTimes++;let ut=j[A.__cacheKey];ut!==void 0&&(j[A.__cacheKey].usedTimes--,ut.usedTimes===0&&O(M)),A.__cacheKey=at,A.__webglTexture=j[at].texture}return H}function Mt(A,M,H){return Math.floor(Math.floor(A/H)/M)}function Se(A,M,H,et){let at=A.updateRanges;if(at.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,H,et,M.data);else{at.sort((I,K)=>I.start-K.start);let ut=0;for(let I=1;I<at.length;I++){let K=at[ut],Y=at[I],ct=K.start+K.count,st=Mt(Y.start,M.width,4),ot=Mt(K.start,M.width,4);Y.start<=ct+1&&st===ot&&Mt(Y.start+Y.count-1,M.width,4)===st?K.count=Math.max(K.count,Y.start+Y.count-K.start):(++ut,at[ut]=Y)}at.length=ut+1;let Z=e.getParameter(s.UNPACK_ROW_LENGTH),J=e.getParameter(s.UNPACK_SKIP_PIXELS),lt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let I=0,K=at.length;I<K;I++){let Y=at[I],ct=Math.floor(Y.start/4),st=Math.ceil(Y.count/4),ot=ct%M.width,At=Math.floor(ct/M.width),Vt=st,it=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(s.UNPACK_SKIP_ROWS,At),e.texSubImage2D(s.TEXTURE_2D,0,ot,At,Vt,it,H,et,M.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Z),e.pixelStorei(s.UNPACK_SKIP_PIXELS,J),e.pixelStorei(s.UNPACK_SKIP_ROWS,lt)}}function ue(A,M,H){let et=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(et=s.TEXTURE_3D);let j=Qt(A,M),at=M.source;e.bindTexture(et,A.__webglTexture,s.TEXTURE0+H);let ut=i.get(at);if(at.version!==ut.__version||j===!0){if(e.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let it=Kt.getPrimaries(Kt.workingColorSpace),Pt=M.colorSpace===Mn?null:Kt.getPrimaries(M.colorSpace),kt=M.colorSpace===Mn||it===Pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let J=_(M.image,!1,n.maxTextureSize);J=Lt(M,J);let lt=r.convert(M.format,M.colorSpace),I=r.convert(M.type),K=w(M.internalFormat,lt,I,M.normalized,M.colorSpace,M.isVideoTexture);qt(et,M);let Y,ct=M.mipmaps,st=M.isVideoTexture!==!0,ot=ut.__version===void 0||j===!0,At=at.dataReady,Vt=T(M,J);if(M.isDepthTexture)K=v(M.format===yn,M.type),ot&&(st?e.texStorage2D(s.TEXTURE_2D,1,K,J.width,J.height):e.texImage2D(s.TEXTURE_2D,0,K,J.width,J.height,0,lt,I,null));else if(M.isDataTexture)if(ct.length>0){st&&ot&&e.texStorage2D(s.TEXTURE_2D,Vt,K,ct[0].width,ct[0].height);for(let it=0,Pt=ct.length;it<Pt;it++)Y=ct[it],st?At&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,Y.width,Y.height,lt,I,Y.data):e.texImage2D(s.TEXTURE_2D,it,K,Y.width,Y.height,0,lt,I,Y.data);M.generateMipmaps=!1}else st?(ot&&e.texStorage2D(s.TEXTURE_2D,Vt,K,J.width,J.height),At&&Se(M,J,lt,I)):e.texImage2D(s.TEXTURE_2D,0,K,J.width,J.height,0,lt,I,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){st&&ot&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,K,ct[0].width,ct[0].height,J.depth);for(let it=0,Pt=ct.length;it<Pt;it++)if(Y=ct[it],M.format!==Ye)if(lt!==null)if(st){if(At)if(M.layerUpdates.size>0){let kt=Wc(Y.width,Y.height,M.format,M.type);for(let gt of M.layerUpdates){let ce=Y.data.subarray(gt*kt/Y.data.BYTES_PER_ELEMENT,(gt+1)*kt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,gt,Y.width,Y.height,1,lt,ce)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,J.depth,lt,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,K,Y.width,Y.height,J.depth,0,Y.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?At&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,J.depth,lt,I,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,K,Y.width,Y.height,J.depth,0,lt,I,Y.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{st&&ot&&e.texStorage2D(s.TEXTURE_2D,Vt,K,ct[0].width,ct[0].height);for(let it=0,Pt=ct.length;it<Pt;it++)Y=ct[it],M.format!==Ye?lt!==null?st?At&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,Y.width,Y.height,lt,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,it,K,Y.width,Y.height,0,Y.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?At&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,Y.width,Y.height,lt,I,Y.data):e.texImage2D(s.TEXTURE_2D,it,K,Y.width,Y.height,0,lt,I,Y.data)}else if(M.isDataArrayTexture)if(st){if(ot&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,K,J.width,J.height,J.depth),At)if(M.layerUpdates.size>0){let it=Wc(J.width,J.height,M.format,M.type);for(let Pt of M.layerUpdates){let kt=J.data.subarray(Pt*it/J.data.BYTES_PER_ELEMENT,(Pt+1)*it/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Pt,J.width,J.height,1,lt,I,kt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,lt,I,J.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,K,J.width,J.height,J.depth,0,lt,I,J.data);else if(M.isData3DTexture)st?(ot&&e.texStorage3D(s.TEXTURE_3D,Vt,K,J.width,J.height,J.depth),At&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,lt,I,J.data)):e.texImage3D(s.TEXTURE_3D,0,K,J.width,J.height,J.depth,0,lt,I,J.data);else if(M.isFramebufferTexture){if(ot)if(st)e.texStorage2D(s.TEXTURE_2D,Vt,K,J.width,J.height);else{let it=J.width,Pt=J.height;for(let kt=0;kt<Vt;kt++)e.texImage2D(s.TEXTURE_2D,kt,K,it,Pt,0,lt,I,null),it>>=1,Pt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in s){let it=s.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),J.parentNode!==it){it.appendChild(J),d.add(M),it.onpaint=Pt=>{let kt=Pt.changedElements;for(let gt of d)kt.includes(gt.image)&&(gt.needsUpdate=!0)},it.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,J);else{let kt=s.RGBA,gt=s.RGBA,ce=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,kt,gt,ce,J)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ct.length>0){if(st&&ot){let it=Ot(ct[0]);e.texStorage2D(s.TEXTURE_2D,Vt,K,it.width,it.height)}for(let it=0,Pt=ct.length;it<Pt;it++)Y=ct[it],st?At&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,lt,I,Y):e.texImage2D(s.TEXTURE_2D,it,K,lt,I,Y);M.generateMipmaps=!1}else if(st){if(ot){let it=Ot(J);e.texStorage2D(s.TEXTURE_2D,Vt,K,it.width,it.height)}At&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt,I,J)}else e.texImage2D(s.TEXTURE_2D,0,K,lt,I,J);S(M)&&M.mipmapsAutoUpdate===!0&&y(et),ut.__version=at.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Ae(A,M,H){if(M.image.length!==6)return;let et=Qt(A,M),j=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+H);let at=i.get(j);if(j.version!==at.__version||et===!0){e.activeTexture(s.TEXTURE0+H);let ut=Kt.getPrimaries(Kt.workingColorSpace),Z=M.colorSpace===Mn?null:Kt.getPrimaries(M.colorSpace),J=M.colorSpace===Mn||ut===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let lt=M.isCompressedTexture||M.image[0].isCompressedTexture,I=M.image[0]&&M.image[0].isDataTexture,K=[];for(let gt=0;gt<6;gt++)!lt&&!I?K[gt]=_(M.image[gt],!0,n.maxCubemapSize):K[gt]=I?M.image[gt].image:M.image[gt],K[gt]=Lt(M,K[gt]);let Y=K[0],ct=r.convert(M.format,M.colorSpace),st=r.convert(M.type),ot=w(M.internalFormat,ct,st,M.normalized,M.colorSpace),At=M.isVideoTexture!==!0,Vt=at.__version===void 0||et===!0,it=j.dataReady,Pt=T(M,Y);qt(s.TEXTURE_CUBE_MAP,M);let kt;if(M.isDepthTexture){if(ot=v(M.format===yn,M.type),Vt)if(At)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ot,Y.width,Y.height);else for(let gt=0;gt<6;gt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ot,Y.width,Y.height,0,ct,st,null)}else if(lt){At&&Vt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Pt,ot,Y.width,Y.height);for(let gt=0;gt<6;gt++){kt=K[gt].mipmaps;for(let ce=0;ce<kt.length;ce++){let Oe=kt[ce];M.format!==Ye?ct!==null?At?it&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ce,0,0,Oe.width,Oe.height,ct,Oe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ce,ot,Oe.width,Oe.height,0,Oe.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ce,0,0,Oe.width,Oe.height,ct,st,Oe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ce,ot,Oe.width,Oe.height,0,ct,st,Oe.data)}}}else{if(kt=M.mipmaps,At&&Vt){kt.length>0&&Pt++;let gt=Ot(K[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Pt,ot,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(I){At?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,K[gt].width,K[gt].height,ct,st,K[gt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ot,K[gt].width,K[gt].height,0,ct,st,K[gt].data);for(let ce=0;ce<kt.length;ce++){let Pn=kt[ce].image[gt].image;At?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ce+1,0,0,Pn.width,Pn.height,ct,st,Pn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ce+1,ot,Pn.width,Pn.height,0,ct,st,Pn.data)}}else{At?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,ct,st,K[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ot,ct,st,K[gt]);for(let ce=0;ce<kt.length;ce++){let Oe=kt[ce];At?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ce+1,0,0,ct,st,Oe.image[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ce+1,ot,ct,st,Oe.image[gt])}}}S(M)&&M.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),at.__version=j.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function ve(A,M,H,et,j,at){let ut=r.convert(H.format,H.colorSpace),Z=r.convert(H.type),J=w(H.internalFormat,ut,Z,H.normalized,H.colorSpace),lt=i.get(M),I=i.get(H);if(I.__renderTarget=M,!lt.__hasExternalTextures){let K=Math.max(1,M.width>>at),Y=Math.max(1,M.height>>at);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,at,J,K,Y,M.depth,0,ut,Z,null):e.texImage2D(j,at,J,K,Y,0,ut,Z,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),mt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,j,I.__webglTexture,0,Me(M)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,j,I.__webglTexture,at),e.bindFramebuffer(s.FRAMEBUFFER,null)}function pi(A,M,H){if(s.bindRenderbuffer(s.RENDERBUFFER,A),M.depthBuffer){let et=M.depthTexture,j=et&&et.isDepthTexture?et.type:null,at=v(M.stencilBuffer,j),ut=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;mt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Me(M),at,M.width,M.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Me(M),at,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,at,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,A)}else{let et=M.textures;for(let j=0;j<et.length;j++){let at=et[j],ut=r.convert(at.format,at.colorSpace),Z=r.convert(at.type),J=w(at.internalFormat,ut,Z,at.normalized,at.colorSpace);mt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Me(M),J,M.width,M.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Me(M),J,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,J,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Yt(A,M,H){let et=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(M.depthTexture);j.__renderTarget=M;let at=et?M.depthTexture.image[0]:M.depthTexture.image;(!j.__webglTexture||at.width!==M.width||at.height!==M.height)&&(at.width=M.width,at.height=M.height,M.depthTexture.needsUpdate=!0),et?pt(M.depthTexture,0):ft(M.depthTexture,0);let ut=j.__webglTexture,Z=Me(M),J=et?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,lt=M.depthTexture.format===yn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===gn)mt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,J,ut,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,lt,J,ut,0);else if(M.depthTexture.format===yn)mt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,J,ut,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,lt,J,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mi(A){let M=i.get(A),H=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let et=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),et){let j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=et}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let et=0;et<6;et++)Yt(M.__webglFramebuffer[et],A,et);else A.texture.mipmaps.length>0?Yt(M.__webglFramebuffer[0],A,0):Yt(M.__webglFramebuffer,A,0);else if(H){M.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[et]),M.__webglDepthbuffer[et]===void 0)M.__webglDepthbuffer[et]=s.createRenderbuffer(),pi(M.__webglDepthbuffer[et],A,!1);else{let j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=M.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,at)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),pi(M.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,at)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ie(A,M,H){let et=i.get(A);M!==void 0&&ve(et.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&mi(A)}function Ai(A){let M=A.texture,H=i.get(A),et=i.get(M);A.addEventListener("dispose",N),P(A);let j=A.textures,at=A.isWebGLCubeRenderTarget===!0,ut=j.length>1;if(ut||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=M.version,a.memory.textures++),at){H.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0){H.__webglFramebuffer[Z]=[];for(let J=0;J<M.mipmaps.length;J++)H.__webglFramebuffer[Z][J]=s.createFramebuffer()}else H.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let Z=0;Z<M.mipmaps.length;Z++)H.__webglFramebuffer[Z]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(ut)for(let Z=0,J=j.length;Z<J;Z++){let lt=i.get(j[Z]);lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&mt(A)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let J=j[Z];H.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);let lt=r.convert(J.format,J.colorSpace),I=r.convert(J.type),K=w(J.internalFormat,lt,I,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),Y=Me(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,K,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,H.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),pi(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(at){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),qt(s.TEXTURE_CUBE_MAP,M);for(let Z=0;Z<6;Z++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)ve(H.__webglFramebuffer[Z][J],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else ve(H.__webglFramebuffer[Z],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);S(M)?y(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let Z=0,J=j.length;Z<J;Z++){let lt=j[Z],I=i.get(lt),K=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(K=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,I.__webglTexture),qt(K,lt),ve(H.__webglFramebuffer,A,lt,s.COLOR_ATTACHMENT0+Z,K,0),S(lt)&&y(K)}e.unbindTexture()}else{let Z=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,et.__webglTexture),qt(Z,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)ve(H.__webglFramebuffer[J],A,M,s.COLOR_ATTACHMENT0,Z,J);else ve(H.__webglFramebuffer,A,M,s.COLOR_ATTACHMENT0,Z,0);S(M)?y(Z):M.mipmaps.length>0&&s.texParameteri(Z,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&mi(A)}function F(A){let M=A.textures;for(let H=0,et=M.length;H<et;H++){let j=M[H];if(S(j)&&j.mipmapsAutoUpdate===!0){let at=E(A),ut=i.get(j).__webglTexture;e.bindTexture(at,ut),y(at),e.unbindTexture()}}}let Ri=[];function ye(A){if(A.samples>0){if(mt(A)===!1){let M=A.textures,H=A.width,et=A.height,j=s.COLOR_BUFFER_BIT,at=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=i.get(A),Z=M.length>1;if(Z)for(let lt=0;lt<M.length;lt++)e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let lt=0;lt<M.length;lt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let I=i.get(M[lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,I,0)}s.blitFramebuffer(0,0,H,et,0,0,H,et,j,s.NEAREST),l===!0&&(Ri.length=0,Ri.push(s.COLOR_ATTACHMENT0+lt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ri.push(at),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ri))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let lt=0;lt<M.length;lt++){e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let I=i.get(M[lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,I,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Me(A){return Math.min(n.maxSamples,A.samples)}function mt(A){let M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Le(A){let M=a.render.frame;u.get(A)!==M&&(u.set(A,M),A.update())}function Lt(A,M){let H=A.colorSpace,et=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==ns&&H!==Mn&&(Kt.getTransfer(H)===le?(et!==Ye||j!==qe)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",H)),M}function Ot(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=_t,this.resetTextureUnits=$,this.getTextureUnits=tt,this.setTextureUnits=nt,this.setTexture2D=ft,this.setTexture2DArray=yt,this.setTexture3D=Rt,this.setTextureCube=pt,this.rebindTextures=Ie,this.setupRenderTarget=Ai,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=mi,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=mt,this.dispose=z}function Gx(s,t){function e(i,n=Mn){let r,a=Kt.getTransfer(n);if(i===qe)return s.UNSIGNED_BYTE;if(i===vo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===_o)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Pc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Ic)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rc)return s.BYTE;if(i===Cc)return s.SHORT;if(i===qs)return s.UNSIGNED_SHORT;if(i===xo)return s.INT;if(i===Hi)return s.UNSIGNED_INT;if(i===Mi)return s.FLOAT;if(i===Si)return s.HALF_FLOAT;if(i===Lc)return s.ALPHA;if(i===Dc)return s.RGB;if(i===Ye)return s.RGBA;if(i===gn)return s.DEPTH_COMPONENT;if(i===yn)return s.DEPTH_STENCIL;if(i===Nc)return s.RED;if(i===yo)return s.RED_INTEGER;if(i===Xn)return s.RG;if(i===Mo)return s.RG_INTEGER;if(i===So)return s.RGBA_INTEGER;if(i===Pr||i===Ir||i===Lr||i===Dr)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bo||i===wo||i===To||i===Eo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===To)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ao||i===Ro||i===Co||i===Po||i===Io||i===Nr||i===Lo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ao||i===Ro)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Co)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Po)return r.COMPRESSED_R11_EAC;if(i===Io)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Nr)return r.COMPRESSED_RG11_EAC;if(i===Lo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Do||i===No||i===Uo||i===Fo||i===Oo||i===zo||i===Bo||i===ko||i===Ho||i===Vo||i===Go||i===Wo||i===Xo||i===qo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Do)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===No)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Uo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ko)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ho)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Go)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yo||i===$o||i===Zo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Yo)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$o)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jo||i===Ko||i===Ur||i===jo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Jo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ur)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===os?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xx=`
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

}`,sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ne({vertexShader:Wx,fragmentShader:Xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rh=class extends Yi{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,p=null,h=null,g=null,x=typeof XRWebGLBinding<"u",f=new sh,m={},_=e.getContextAttributes(),S=null,y=null,E=[],w=[],v=new Xt,T=null,P=null,R=new Ge;R.viewport=new $t;let L=new Ge;L.viewport=new $t;let N=[R,L],G=new co,C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ft=E[X];return ft===void 0&&(ft=new Os,E[X]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(X){let ft=E[X];return ft===void 0&&(ft=new Os,E[X]=ft),ft.getGripSpace()},this.getHand=function(X){let ft=E[X];return ft===void 0&&(ft=new Os,E[X]=ft),ft.getHandSpace()};function k(X){let ft=w.indexOf(X.inputSource);if(ft===-1)return;let yt=E[ft];yt!==void 0&&(yt.update(X.inputSource,X.frame,c||a),yt.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){n.removeEventListener("select",k),n.removeEventListener("selectstart",k),n.removeEventListener("selectend",k),n.removeEventListener("squeeze",k),n.removeEventListener("squeezestart",k),n.removeEventListener("squeezeend",k),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",Q);for(let X=0;X<E.length;X++){let ft=w[X];ft!==null&&(w[X]=null,E[X].disconnect(ft))}C=null,z=null,f.reset();for(let X in m)delete m[X];if(t.setRenderTarget(S),h=null,p=null,d=null,n=null,y=null,_t.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(v.width,v.height,!1),P!==null){let X=P.camera;X.fov=P.fov,X.zoom=P.zoom,X.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(S=t.getRenderTarget(),n.addEventListener("select",k),n.addEventListener("selectstart",k),n.addEventListener("selectend",k),n.addEventListener("squeeze",k),n.addEventListener("squeezestart",k),n.addEventListener("squeezeend",k),n.addEventListener("end",O),n.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Rt=null,pt=null;_.depth&&(pt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=_.stencil?yn:gn,Rt=_.stencil?os:Hi);let Ut={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(Ut),n.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new Ne(p.textureWidth,p.textureHeight,{format:Ye,type:qe,depthTexture:new Bi(p.textureWidth,p.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let yt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(n,e,yt),n.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Ne(h.framebufferWidth,h.framebufferHeight,{format:Ye,type:qe,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),_t.setContext(n),_t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function Q(X){for(let ft=0;ft<X.removed.length;ft++){let yt=X.removed[ft],Rt=w.indexOf(yt);Rt>=0&&(w[Rt]=null,E[Rt].disconnect(yt))}for(let ft=0;ft<X.added.length;ft++){let yt=X.added[ft],Rt=w.indexOf(yt);if(Rt===-1){for(let Ut=0;Ut<E.length;Ut++)if(Ut>=w.length){w.push(yt),Rt=Ut;break}else if(w[Ut]===null){w[Ut]=yt,Rt=Ut;break}if(Rt===-1)break}let pt=E[Rt];pt&&pt.connect(yt)}}function W(X,ft){ft===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ft.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let ft=X.near,yt=X.far;f.texture!==null&&(f.depthNear>0&&(ft=f.depthNear),f.depthFar>0&&(yt=f.depthFar)),G.near=L.near=R.near=ft,G.far=L.far=R.far=yt,(C!==G.near||z!==G.far)&&(n.updateRenderState({depthNear:G.near,depthFar:G.far}),C=G.near,z=G.far),G.layers.mask=X.layers.mask|6,R.layers.mask=G.layers.mask&-5,L.layers.mask=G.layers.mask&-3;let Rt=X.parent,pt=G.cameras;W(G,Rt);for(let Ut=0;Ut<pt.length;Ut++)W(pt[Ut],Rt);G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&X.isPerspectiveCamera&&(P={camera:X,fov:X.fov,zoom:X.zoom}),$(X,G,Rt)};function $(X,ft,yt){yt===null?X.matrix.copy(ft.matrixWorld):(X.matrix.copy(yt.matrixWorld),X.matrix.invert(),X.matrix.multiply(ft.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ft.projectionMatrix),X.projectionMatrixInverse.copy(ft.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ba*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(p===null&&h===null))return l},this.setFoveation=function(X){l=X,p!==null&&(p.fixedFoveation=X),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=X)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(G)},this.getCameraTexture=function(X){return m[X]};let tt=null;function nt(X,ft){if(u=ft.getViewerPose(c||a),g=ft,u!==null){let yt=u.views;h!==null&&(t.setRenderTargetFramebuffer(y,h.framebuffer),t.setRenderTarget(y));let Rt=!1;yt.length!==G.cameras.length&&(G.cameras.length=0,Rt=!0);for(let Tt=0;Tt<yt.length;Tt++){let qt=yt[Tt],Qt=null;if(h!==null)Qt=h.getViewport(qt);else{let Se=d.getViewSubImage(p,qt);Qt=Se.viewport,Tt===0&&(t.setRenderTargetTextures(y,Se.colorTexture,Se.depthStencilTexture),t.setRenderTarget(y))}let Mt=N[Tt];Mt===void 0&&(Mt=new Ge,Mt.layers.enable(Tt),Mt.viewport=new $t,N[Tt]=Mt),Mt.matrix.fromArray(qt.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(qt.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Tt===0&&(G.matrix.copy(Mt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Rt===!0&&G.cameras.push(Mt)}let pt=n.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Tt=d.getDepthInformation(yt[0]);Tt&&Tt.isValid&&Tt.texture&&f.init(Tt,n.renderState)}if(pt&&pt.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let Tt=0;Tt<yt.length;Tt++){let qt=yt[Tt].camera;if(qt){let Qt=m[qt];Qt||(Qt=new wr,m[qt]=Qt);let Mt=d.getCameraImage(qt);Qt.sourceTexture=Mt}}}}for(let yt=0;yt<E.length;yt++){let Rt=w[yt],pt=E[yt];Rt!==null&&pt!==void 0&&pt.update(Rt,ft,c||a)}tt&&tt(X,ft),ft.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ft}),g=null}let _t=new pd;_t.setAnimationLoop(nt),this.setAnimationLoop=function(X){tt=X},this.dispose=function(){}}},qx=new Bt,wd=new Ct;wd.set(-1,0,0,0,1,0,0,0,1);function Yx(s,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,Hc(s)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function n(f,m,_,S,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),d(f,m)):m.isMeshPhongMaterial?(r(f,m),u(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),p(f,m),m.isMeshPhysicalMaterial&&h(f,m,y)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),x(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,_,S):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===We&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===We&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let _=t.get(m),S=_.envMap,y=_.envMapRotation;S&&(f.envMap.value=S,f.envMapRotation.value.setFromMatrix4(qx.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(wd),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,_,S){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*_,f.scale.value=S*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function u(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function p(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function h(f,m,_){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===We&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function x(f,m){let _=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function $x(s,t,e,i){let n={},r={};function a(_,S){let y=S.program;i.uniformBlockBinding(_,y,n[_.id])}function o(_,S){let y=n[_.id];y===void 0&&(g(_),y=l(_),n[_.id]=y,_.addEventListener("dispose",f));let E=S.program;i.updateUBOMapping(_,E);let w=t.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let S=s.createBuffer(),y=_.__size,E=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,y,E),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(_){let S=n[_.id],y=_.uniforms,E=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let w=0,v=y.length;w<v;w++){let T=y[w];if(Array.isArray(T))for(let P=0,R=T.length;P<R;P++)u(T[P],w,P,E);else u(T,w,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(_,S,y,E){if(p(_,S,y,E)===!0){let w=_.__offset,v=_.value;if(Array.isArray(v)){let T=0;for(let P=0;P<v.length;P++){let R=v[P],L=x(R,!0);d(R,_.__data,T),T+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,_.__data)}}function d(_,S,y){typeof _=="number"||typeof _=="boolean"?S[y]=_:_.isMatrix3?(S[y]=_.elements[0],S[y+1]=_.elements[1],S[y+2]=_.elements[2],S[y+3]=0,S[y+4]=_.elements[3],S[y+5]=_.elements[4],S[y+6]=_.elements[5],S[y+7]=0,S[y+8]=_.elements[6],S[y+9]=_.elements[7],S[y+10]=_.elements[8],S[y+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-y),y):_.toArray(S,y)}function p(_,S,y,E){let w=_.value,v=S+"_"+y;if(Array.isArray(w)){E[v]===void 0&&(E[v]=[]);let T=E[v],P=!1;for(let R=0;R<w.length;R++)h(w[R],T,R)===!0&&(P=!0);return P}return h(w,E,v)}function h(_,S,y){if(S[y]===void 0)return typeof _=="number"||typeof _=="boolean"?S[y]=_:ArrayBuffer.isView(_)?S[y]=_.slice():S[y]=_.clone(),!0;{let E=S[y];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return S[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function g(_){let S=_.uniforms,y=0,E=16;for(let v=0,T=S.length;v<T;v++){let P=Array.isArray(S[v])?S[v]:[S[v]];for(let R=0,L=P.length;R<L;R++){let N=P[R],G=Array.isArray(N.value)?N.value:[N.value],C=Array.isArray(S[v])||Array.isArray(N.value),z=y;for(let O=0,Q=G.length;O<Q;O++){let W=G[O],$=x(W,C),tt=y%E,nt=tt%$.boundary,_t=tt+nt;y+=nt,_t!==0&&E-_t<$.storage&&(y+=E-_t),O===0&&(z=y),y+=$.storage}let k=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new k((y-z)/Float32Array.BYTES_PER_ELEMENT),N.__offset=z}}let w=y%E;return w>0&&(y+=E-w),_.__size=y,_.__cache={},this}function x(_,S){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function f(_){let S=_.target;S.removeEventListener("dispose",f),s.deleteBuffer(n[S.id]),delete n[S.id],delete r[S.id]}function m(){for(let _ in n)s.deleteBuffer(n[_]);n={},r={}}return{bind:a,update:o,dispose:m}}var Zx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;function Jx(){return ji===null&&(ji=new Ji(Zx,16,16,Xn,Si),ji.name="DFG_LUT",ji.minFilter=oe,ji.magFilter=oe,ji.wrapS=ci,ji.wrapT=ci,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var il=class{constructor(t={}){let{canvas:e=zu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:h=qe}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let x=h,f=new Set([So,Mo,yo]),m=new Set([qe,Hi,qs,os,vo,_o]),_=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},E=null,w=null,v=[],T=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,N=null,G=null,C=null,z=null;this._outputColorSpace=vi;let k=0,O=0,Q=null,W=-1,$=null,tt=new $t,nt=new $t,_t=null,X=new Gt(0),ft=0,yt=e.width,Rt=e.height,pt=1,Ut=null,jt=null,Tt=new $t(0,0,yt,Rt),qt=new $t(0,0,yt,Rt),Qt=!1,Mt=new ss,Se=new Wa,ue=!1,Ae=!1,ve=new Bt,pi=new D,Yt=new $t,mi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function Ai(){return Q===null?pt:1}let F=i;function Ri(b,U){return e.getContext(b,U)}let ye,Me,mt,Le,Lt,Ot,A,M,H,et,j,at,ut,Z,J,lt,I,K,Y,ct,st,ot,At;try{let b={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),F===null){let U="webgl2";if(F=Ri(U,b),F===null)throw Ri(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(b){throw e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Ft("WebGLRenderer: "+b.message),b}function Vt(){ye=new og(F),ye.init(),st=new Gx(F,ye),Me=new J0(F,ye,t,st),mt=new Hx(F,ye),Me.reversedDepthBuffer&&p&&mt.buffers.depth.setReversed(!0),G=F.createFramebuffer(),C=F.createFramebuffer(),z=F.createFramebuffer(),Le=new hg(F),Lt=new Ax,Ot=new Vx(F,ye,mt,Lt,Me,st,Le),A=new ag(R),M=new dp(F),ot=new $0(F,M),H=new lg(F,M,Le,ot),et=new dg(F,H,M,ot,Le),K=new ug(F,Me,Ot),J=new K0(Lt),j=new Ex(R,A,ye,Me,ot,J),at=new Yx(R,Lt),ut=new Cx,Z=new Ux(ye),I=new Y0(R,A,mt,et,g,l),lt=new kx(R,et,Me),At=new $x(F,Le,Me,mt),Y=new Z0(F,ye,Le),ct=new cg(F,ye,Le),Le.programs=j.programs,R.capabilities=Me,R.extensions=ye,R.properties=Lt,R.renderLists=ut,R.shadowMap=lt,R.state=mt,R.info=Le}x!==qe&&(P=new pg(x,e.width,e.height,o,n,r));let it=new rh(R,F);this.xr=it,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let b=ye.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ye.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(b){b!==void 0&&(pt=b,this.setSize(yt,Rt,!1))},this.getSize=function(b){return b.set(yt,Rt)},this.setSize=function(b,U,q=!0){if(it.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=b,Rt=U,e.width=Math.floor(b*pt),e.height=Math.floor(U*pt),q===!0&&(e.style.width=b+"px",e.style.height=U+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(yt*pt,Rt*pt).floor()},this.setDrawingBufferSize=function(b,U,q){yt=b,Rt=U,pt=q,e.width=Math.floor(b*q),e.height=Math.floor(U*q),this.setViewport(0,0,b,U)},this.setEffects=function(b){if(x===qe){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let U=0;U<b.length;U++)if(b[U].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(tt)},this.getViewport=function(b){return b.copy(Tt)},this.setViewport=function(b,U,q,B){b.isVector4?Tt.set(b.x,b.y,b.z,b.w):Tt.set(b,U,q,B),mt.viewport(tt.copy(Tt).multiplyScalar(Ai()).round())},this.getScissor=function(b){return b.copy(qt)},this.setScissor=function(b,U,q,B){b.isVector4?qt.set(b.x,b.y,b.z,b.w):qt.set(b,U,q,B),mt.scissor(nt.copy(qt).multiplyScalar(Ai()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(b){mt.setScissorTest(Qt=b)},this.setOpaqueSort=function(b){Ut=b},this.setTransparentSort=function(b){jt=b},this.getClearColor=function(b){return b.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,q=!0){let B=0;if(b){let V=!1;if(Q!==null){let dt=Q.texture.format;V=f.has(dt)}if(V){let dt=Q.texture.type,St=m.has(dt),ht=I.getClearColor(),vt=I.getClearAlpha(),Et=ht.r,zt=ht.g,Zt=ht.b;St?(_[0]=Et,_[1]=zt,_[2]=Zt,_[3]=vt,F.clearBufferuiv(F.COLOR,0,_)):(S[0]=Et,S[1]=zt,S[2]=Zt,S[3]=vt,F.clearBufferiv(F.COLOR,0,S))}else B|=F.COLOR_BUFFER_BIT}U&&(B|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(B|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&F.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),N=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),I.dispose(),ut.dispose(),Z.dispose(),Ot.dispose(),Lt.dispose(),A.dispose(),et.dispose(),H.dispose(),ot.dispose(),At.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",Ah),it.removeEventListener("sessionend",Rh),Jn.stop()};function Pt(b){b.preventDefault(),Bc("WebGLRenderer: Context Lost."),L=!0}function kt(){Bc("WebGLRenderer: Context Restored."),L=!1;let b=Le.autoReset,U=lt.enabled,q=lt.autoUpdate,B=lt.needsUpdate,V=lt.type;Vt(),Le.autoReset=b,lt.enabled=U,lt.autoUpdate=q,lt.needsUpdate=B,lt.type=V}function gt(b){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ce(b){let U=b.target;U.removeEventListener("dispose",ce),Oe(U)}function Oe(b){Pn(b),Lt.remove(b)}function Pn(b){let U=Lt.get(b).programs;U!==void 0&&(U.forEach(function(q){j.releaseProgram(q)}),b.isShaderMaterial&&j.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,q,B,V,dt){U===null&&(U=mi);let St=V.isMesh&&V.matrixWorld.determinantAffine()<0,ht=Tf(b,U,q,B,V);mt.setMaterial(B,St);let vt=q.index,Et=1;if(B.wireframe===!0){if(vt=H.getWireframeAttribute(q),vt===void 0)return;Et=2}let zt=q.drawRange,Zt=q.attributes.position,bt=zt.start*Et,Jt=(zt.start+zt.count)*Et;dt!==null&&(bt=Math.max(bt,dt.start*Et),Jt=Math.min(Jt,(dt.start+dt.count)*Et)),vt!==null?(bt=Math.max(bt,0),Jt=Math.min(Jt,vt.count)):Zt!=null&&(bt=Math.max(bt,0),Jt=Math.min(Jt,Zt.count));let Re=Jt-bt;if(Re<0||Re===1/0)return;ot.setup(V,B,ht,q,vt);let pe,de=Y;if(vt!==null&&(pe=M.get(vt),de=ct,de.setIndex(pe)),V.isMesh)B.wireframe===!0?(mt.setLineWidth(B.wireframeLinewidth*Ai()),de.setMode(F.LINES)):de.setMode(F.TRIANGLES);else if(V.isLine){let Ze=B.linewidth;Ze===void 0&&(Ze=1),mt.setLineWidth(Ze*Ai()),V.isLineSegments?de.setMode(F.LINES):V.isLineLoop?de.setMode(F.LINE_LOOP):de.setMode(F.LINE_STRIP)}else V.isPoints?de.setMode(F.POINTS):V.isSprite&&de.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))de.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ze=V._multiDrawStarts,wt=V._multiDrawCounts,ii=V._multiDrawCount,ae=vt?M.get(vt).bytesPerElement:1,Kn=Lt.get(B).currentProgram.getUniforms();for(let Je=0;Je<ii;Je++)Kn.setValue(F,"_gl_DrawID",Je),de.render(Ze[Je]/ae,wt[Je])}else if(V.isInstancedMesh)de.renderInstances(bt,Re,V.count);else if(q.isInstancedBufferGeometry){let Ze=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,wt=Math.min(q.instanceCount,Ze);de.renderInstances(bt,Re,wt)}else de.render(bt,Re)};function Eh(b,U,q,B){N!==null&&b.isNodeMaterial&&N.setObject(B,b),ue===!0&&J.setState(b,q,!1),b.transparent===!0&&b.side===di&&b.forceSinglePass===!1?(b.side=We,b.needsUpdate=!0,ar(b,U,B),b.side=Wn,b.needsUpdate=!0,ar(b,U,B),b.side=di):ar(b,U,B)}this.compile=function(b,U,q=null){q===null&&(q=b),N!==null&&N.renderStart(b,U,q),w=Z.get(q),w.init(U),T.push(w),q.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),b!==q&&b.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),Ae=this.localClippingEnabled,ue=J.init(this.clippingPlanes,Ae),ue===!0&&J.setGlobalState(this.clippingPlanes,U),N!==null&&lt.render(w.state.shadowsArray,q,U);let B=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let dt=V.material;if(dt)if(Array.isArray(dt))for(let St=0;St<dt.length;St++){let ht=dt[St];Eh(ht,q,U,V),B.add(ht)}else Eh(dt,q,U,V),B.add(dt)}),w=T.pop(),N!==null&&N.renderEnd(),B},this.compileAsync=function(b,U,q=null){let B=this.compile(b,U,q);return new Promise(V=>{function dt(){if(B.forEach(function(St){let vt=Lt.get(St).currentProgram;(vt===void 0||vt.isReady())&&B.delete(St)}),B.size===0){V(b);return}setTimeout(dt,10)}ye.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let zl=null;function bf(b){zl&&zl(b)}function Ah(){Jn.stop()}function Rh(){Jn.start()}let Jn=new pd;Jn.setAnimationLoop(bf),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(b){zl=b,it.setAnimationLoop(b),b===null?Jn.stop():Jn.start()},it.addEventListener("sessionstart",Ah),it.addEventListener("sessionend",Rh),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(b,U);let q=it.enabled===!0&&it.isPresenting===!0,B=P!==null&&(Q===null||q)&&P.begin(R,Q);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(U),U=it.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,U,Q),w=Z.get(b,T.length),w.init(U),w.state.textureUnits=Ot.getTextureUnits(),T.push(w),ve.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Se.setFromArrayCamera(U):Mt.setFromProjectionMatrix(ve,Pi,U.reversedDepth),Ae=this.localClippingEnabled,ue=J.init(this.clippingPlanes,Ae),E=ut.get(b,v.length),E.init(),v.push(E),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let St=R.xr.getDepthSensingMesh();St!==null&&Bl(St,U,-1/0,R.sortObjects)}Bl(b,U,0,R.sortObjects),E.finish(),N!==null&&N.updateLights(w.state.lightsArray),R.sortObjects===!0&&E.sort(Ut,jt),Ie=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Ie&&I.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),ue===!0&&J.beginShadows();let V=w.state.shadowsArray;if(lt.render(V,b,U),ue===!0&&J.endShadows(),(B&&P.hasRenderPass())===!1){let St=E.opaque,ht=E.transmissive;if(w.setupLights(),U.isArrayCamera){let vt=U.cameras;if(ht.length>0)for(let Et=0,zt=vt.length;Et<zt;Et++){let Zt=vt[Et];Ph(St,ht,b,Zt)}Ie&&I.render(b);for(let Et=0,zt=vt.length;Et<zt;Et++){let Zt=vt[Et];Ch(E,b,Zt,Zt.viewport)}}else ht.length>0&&Ph(St,ht,b,U),Ie&&I.render(b),Ch(E,b,U)}Q!==null&&O===0&&(Ot.updateMultisampleRenderTarget(Q),Ot.updateRenderTargetMipmap(Q)),B&&P.end(R),b.isScene===!0&&b.onAfterRender(R,b,U),ot.resetDefaultState(),W=-1,$=null,T.pop(),T.length>0?(w=T[T.length-1],Ot.setTextureUnits(w.state.textureUnits),ue===!0&&J.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,N!==null&&N.renderEnd()};function Bl(b,U,q,B){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){let St=U.isArrayCamera?Se:Mt;if(!b.frustumCulled||b.intersectsFrustum(St)){B&&Yt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ve);let ht=et.update(b),vt=b.material;vt.visible&&E.push(b,ht,vt,q,Yt.z,null,U)}}else if(b.isMesh||b.isLine||b.isPoints){let St=U.isArrayCamera?Se:Mt;if(!b.frustumCulled||b.intersectsFrustum(St)){let ht=et.update(b),vt=b.material;if(B&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Yt.copy(b.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Yt.copy(ht.boundingSphere.center)),Yt.applyMatrix4(b.matrixWorld).applyMatrix4(ve)),Array.isArray(vt)){let Et=ht.groups;for(let zt=0,Zt=Et.length;zt<Zt;zt++){let bt=Et[zt],Jt=vt[bt.materialIndex];Jt&&Jt.visible&&E.push(b,ht,Jt,q,Yt.z,bt,U)}}else vt.visible&&E.push(b,ht,vt,q,Yt.z,null,U)}}}let dt=b.children;for(let St=0,ht=dt.length;St<ht;St++)Bl(dt[St],U,q,B)}function Ch(b,U,q,B){let{opaque:V,transmissive:dt,transparent:St}=b;w.setupLightsView(q),ue===!0&&J.setGlobalState(R.clippingPlanes,q),B&&mt.viewport(tt.copy(B)),V.length>0&&ia(V,U,q),dt.length>0&&ia(dt,U,q),St.length>0&&ia(St,U,q),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Ph(b,U,q,B){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[B.id]===void 0){let bt=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[B.id]=new Ne(1,1,{generateMipmaps:!0,type:bt?Si:qe,minFilter:yi,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let dt=w.state.transmissionRenderTarget[B.id],St=B.viewport||tt;dt.setSize(St.z*R.transmissionResolutionScale,St.w*R.transmissionResolutionScale);let ht=R.getRenderTarget(),vt=R.getActiveCubeFace(),Et=R.getActiveMipmapLevel();R.setRenderTarget(dt),R.getClearColor(X),ft=R.getClearAlpha(),ft<1&&R.setClearColor(16777215,.5),R.clear(),Ie&&I.render(q);let zt=R.toneMapping;R.toneMapping=Ki;let Zt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),w.setupLightsView(B),ue===!0&&J.setGlobalState(R.clippingPlanes,B),ia(b,q,B),Ot.updateMultisampleRenderTarget(dt),Ot.updateRenderTargetMipmap(dt),ye.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let Jt=0,Re=U.length;Jt<Re;Jt++){let pe=U[Jt],{object:de,geometry:Ze,material:wt,group:ii}=pe;if(wt.side===di&&de.layers.test(B.layers)){let ae=wt.side;wt.side=We,wt.needsUpdate=!0,Ih(de,q,B,Ze,wt,ii),wt.side=ae,wt.needsUpdate=!0,bt=!0}}bt===!0&&(Ot.updateMultisampleRenderTarget(dt),Ot.updateRenderTargetMipmap(dt))}R.setRenderTarget(ht,vt,Et),R.setClearColor(X,ft),Zt!==void 0&&(B.viewport=Zt),R.toneMapping=zt}function ia(b,U,q){let B=U.isScene===!0?U.overrideMaterial:null;for(let V=0,dt=b.length;V<dt;V++){let St=b[V],{object:ht,geometry:vt,group:Et}=St,zt=St.material;zt.allowOverride===!0&&B!==null&&(zt=B),ht.layers.test(q.layers)&&Ih(ht,U,q,vt,zt,Et)}}function Ih(b,U,q,B,V,dt){N!==null&&V.isNodeMaterial&&N.setObject(b,V),b.onBeforeRender(R,U,q,B,V,dt),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(R,U,q,B,b,dt),V.transparent===!0&&V.side===di&&V.forceSinglePass===!1?(V.side=We,V.needsUpdate=!0,R.renderBufferDirect(q,U,B,V,b,dt),V.side=Wn,V.needsUpdate=!0,R.renderBufferDirect(q,U,B,V,b,dt),V.side=di):R.renderBufferDirect(q,U,B,V,b,dt),b.onAfterRender(R,U,q,B,V,dt)}function Lh(b){let U=0;for(let q of b)q.texture!==null&&U++;return U}function ar(b,U,q){U.isScene!==!0&&(U=mi);let B=Lt.get(b),V=w.state.lights,dt=w.state.shadowsArray,St=V.state.version,ht=j.getParameters(b,V.state,dt,U,q,w.state.lightProbeGridArray),vt=j.getProgramCacheKey(ht),Et=B.programs;B.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?U.environment:null,B.fog=U.fog;let zt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;B.envMap=A.get(b.envMap||B.environment,zt),B.envMapRotation=B.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Et===void 0&&(b.addEventListener("dispose",ce),Et=new Map,B.programs=Et,B.programVariants=new Map);let Zt=Et.get(vt);if(Zt!==void 0){if(B.currentProgram===Zt&&B.lightsStateVersion===St)return Nh(b,ht),Zt}else ht.uniforms=j.getUniforms(b),N!==null&&b.isNodeMaterial&&N.build(b,q,ht),b.onBeforeCompile(ht,R),Zt=j.acquireProgram(ht,vt),Et.set(vt,Zt),B.uniforms=ht.uniforms;let bt=B.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(bt.clippingPlanes=J.uniform),Nh(b,ht),B.needsLights=Af(b),B.lightsStateVersion=St,B.needsLights&&(bt.ambientLightColor.value=V.state.ambient,bt.lightProbe.value=V.state.probe,bt.sunLights.value=V.state.sun,bt.sunLightShadows.value=V.state.sunShadow,bt.directionalLights.value=V.state.directional,bt.directionalLightShadows.value=V.state.directionalShadow,bt.spotLights.value=V.state.spot,bt.spotLightShadows.value=V.state.spotShadow,bt.rectAreaLights.value=V.state.rectArea,bt.ltc_1.value=V.state.rectAreaLTC1,bt.ltc_2.value=V.state.rectAreaLTC2,bt.pointLights.value=V.state.point,bt.pointLightShadows.value=V.state.pointShadow,bt.hemisphereLights.value=V.state.hemi,bt.sunShadowMatrix.value=V.state.sunShadowMatrix,bt.sunShadowCascade.value=V.state.sunShadowCascade,bt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,bt.spotLightMatrix.value=V.state.spotLightMatrix,bt.spotLightMap.value=V.state.spotLightMap,bt.pointShadowMatrix.value=V.state.pointShadowMatrix),B.numLightProbeGrids=Lh(w.state.lightProbeGridArray),B.currentProgram=Zt,B.uniformsList=null,Zt}function wf(b,U,q,B,V){let dt=Lt.get(b),St=dt.currentProgram.id+","+B+","+V,ht=dt.programVariants.get(St);return ht===void 0?(ht=ar(b,U,q),dt.programVariants.set(St,ht)):(dt.currentProgram=ht,dt.uniformsList=null,dt.outputColorSpace=B,dt.toneMapping=V),ht}function Dh(b){if(b.uniformsList===null){let U=b.currentProgram.getUniforms();b.uniformsList=Ys.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function Nh(b,U){let q=Lt.get(b);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function Tf(b,U,q,B,V){U.isScene!==!0&&(U=mi),Ot.resetTextureUnits();let dt=U.fog,St=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?U.environment:null,ht=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Kt.workingColorSpace,vt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Et=A.get(B.envMap||St,vt),zt=B.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Zt=!!q.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),bt=!!q.morphAttributes.position,Jt=!!q.morphAttributes.normal,Re=!!q.morphAttributes.color,pe=Ki;B.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(pe=R.toneMapping);let de=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ze=de!==void 0?de.length:0,wt=Lt.get(B),ii=w.state.lights;if(ue===!0&&(Ae===!0||b!==$)){let be=b===$&&B.id===W;J.setState(B,b,be)}let ae=!1,Kn=!1;B.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==ii.state.version||V.isBatchedMesh&&wt.batching===!1||!V.isBatchedMesh&&wt.batching===!0||V.isBatchedMesh&&wt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&wt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&wt.instancing===!1||!V.isInstancedMesh&&wt.instancing===!0||V.isSkinnedMesh&&wt.skinning===!1||!V.isSkinnedMesh&&wt.skinning===!0||V.isInstancedMesh&&wt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&wt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&wt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&wt.instancingMorph===!1&&V.morphTexture!==null||wt.envMap!==Et||B.fog===!0&&wt.fog!==dt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==J.numPlanes||wt.numIntersection!==J.numIntersection)||wt.vertexAlphas!==zt||wt.vertexTangents!==Zt||wt.morphTargets!==bt||wt.morphNormals!==Jt||wt.morphColors!==Re||wt.morphTargetsCount!==Ze||wt.numLightProbeGrids!==Lh(w.state.lightProbeGridArray)?ae=!0:(wt.outputColorSpace!==ht||wt.toneMapping!==pe)&&(Kn=!0):(ae=!0,wt.__version=B.version);let Je=wt.currentProgram;(ae===!0||Kn===!0)&&(Je=Kn===!0?wf(B,U,V,ht,pe):ar(B,U,V),N&&B.isNodeMaterial&&N.onUpdateProgram(B,Je,wt));let na=!1,In=!1,jn=!1,ie=Je.getUniforms(),Ve=wt.uniforms;if(mt.useProgram(Je.program)&&(na=!0,In=!0,jn=!0),B.id!==W&&(W=B.id,In=!0),na||$!==b){mt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ie.setValue(F,"projectionMatrix",b.projectionMatrix),ie.setValue(F,"viewMatrix",b.matrixWorldInverse);let ze=ie.map.cameraPosition;ze!==void 0&&ze.setValue(F,pi.setFromMatrixPosition(b.matrixWorld)),Me.logarithmicDepthBuffer&&ie.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ie.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),$!==b&&($=b,In=!0,jn=!0)}if(wt.needsLights&&(ii.state.sunShadowMap.length>0&&ie.setValue(F,"sunShadowMap",ii.state.sunShadowMap,Ot),ii.state.directionalShadowMap.length>0&&ie.setValue(F,"directionalShadowMap",ii.state.directionalShadowMap,Ot),ii.state.spotShadowMap.length>0&&ie.setValue(F,"spotShadowMap",ii.state.spotShadowMap,Ot),ii.state.pointShadowMap.length>0&&ie.setValue(F,"pointShadowMap",ii.state.pointShadowMap,Ot)),V.isSkinnedMesh){ie.setOptional(F,V,"bindMatrix"),ie.setOptional(F,V,"bindMatrixInverse");let be=V.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),ie.setValue(F,"boneTexture",be.boneTexture,Ot))}V.isBatchedMesh&&(ie.setOptional(F,V,"batchingTexture"),ie.setValue(F,"batchingTexture",V._matricesTexture,Ot),ie.setOptional(F,V,"batchingIdTexture"),ie.setValue(F,"batchingIdTexture",V._indirectTexture,Ot),ie.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&ie.setValue(F,"batchingColorTexture",V._colorsTexture,Ot));let Di=q.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&K.update(V,q,Je),(In||wt.receiveShadow!==V.receiveShadow)&&(wt.receiveShadow=V.receiveShadow,ie.setValue(F,"receiveShadow",V.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&U.environment!==null&&(Ve.envMapIntensity.value=U.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=Jx()),In){if(ie.setValue(F,"toneMappingExposure",R.toneMappingExposure),wt.needsLights&&Ef(Ve,jn),dt&&B.fog===!0&&at.refreshFogUniforms(Ve,dt),at.refreshMaterialUniforms(Ve,B,pt,Rt,w.state.transmissionRenderTarget[b.id]),wt.needsLights&&wt.numLightProbeGrids>0){let be=y,ze=0;for(let cn of w.state.lightProbeGridArray)cn.texture!==null&&(be.textures[ze]=cn.texture,be.min[ze]=cn.boundingBox.min,be.max[ze]=cn.boundingBox.max,be.resolution[ze]=cn.resolution,ze++);for(let cn in be)be[cn].length=ze;Ve.probesSH.value=be.textures,Ve.probesMin.value=be.min,Ve.probesMax.value=be.max,Ve.probesResolution.value=be.resolution}Ys.upload(F,Dh(wt),Ve,Ot)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Ys.upload(F,Dh(wt),Ve,Ot),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ie.setValue(F,"center",V.center),ie.setValue(F,"modelViewMatrix",V.modelViewMatrix),ie.setValue(F,"normalMatrix",V.normalMatrix),ie.setValue(F,"modelMatrix",V.matrixWorld),B.uniformsGroups!==void 0){let be=B.uniformsGroups;for(let ze=0,cn=be.length;ze<cn;ze++){let Fh=be[ze];At.update(Fh,Je),At.bind(Fh,Je)}}return Je}function Ef(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.sunLights.needsUpdate=U,b.sunLightShadows.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function Af(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(b,U,q){let B=Lt.get(b);B.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Lt.get(b.texture).__webglTexture=U,Lt.get(b.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:q,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){let q=Lt.get(b);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,q=0){Q=b,k=U,O=q;let B=null,V=!1,dt=!1;if(b){let ht=Lt.get(b);if(ht.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(F.FRAMEBUFFER,ht.__webglFramebuffer),tt.copy(b.viewport),nt.copy(b.scissor),_t=b.scissorTest,mt.viewport(tt),mt.scissor(nt),mt.setScissorTest(_t),W=-1;return}else if(ht.__webglFramebuffer===void 0)Ot.setupRenderTarget(b);else if(ht.__hasExternalTextures)Ot.rebindTextures(b,Lt.get(b.texture).__webglTexture,Lt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let zt=b.depthTexture;if(ht.__boundDepthTexture!==zt){if(zt!==null&&Lt.has(zt)&&(b.width!==zt.image.width||b.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(b)}}let vt=b.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(dt=!0);let Et=Lt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Et[U])?B=Et[U][q]:B=Et[U],V=!0):b.samples>0&&Ot.useMultisampledRTT(b)===!1?B=Lt.get(b).__webglMultisampledFramebuffer:Array.isArray(Et)?B=Et[q]:B=Et,tt.copy(b.viewport),nt.copy(b.scissor),_t=b.scissorTest}else tt.copy(Tt).multiplyScalar(pt).floor(),nt.copy(qt).multiplyScalar(pt).floor(),_t=Qt;if(q!==0&&(B=G),mt.bindFramebuffer(F.FRAMEBUFFER,B)&&mt.drawBuffers(b,B),mt.viewport(tt),mt.scissor(nt),mt.setScissorTest(_t),V){let ht=Lt.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,ht.__webglTexture,q)}else if(dt){let ht=U;for(let vt=0;vt<b.textures.length;vt++){let Et=Lt.get(b.textures[vt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+vt,Et.__webglTexture,q,ht)}}else if(b!==null&&q!==0){let ht=Lt.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ht.__webglTexture,q)}W=-1};function Uh(b){let U=Lt.get(b);return(U.__readFormat!==b.format||U.__readType!==b.type)&&(U.__readFormat=b.format,U.__readType=b.type,U.__formatReadable=Me.textureFormatReadable(b.format),U.__typeReadable=Me.textureTypeReadable(b.type)),U}this.readRenderTargetPixels=function(b,U,q,B,V,dt,St,ht=0){if(!(b&&b.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Lt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&St!==void 0&&(vt=vt[St],Array.isArray(vt)&&(vt=vt[0])),vt){mt.bindFramebuffer(F.FRAMEBUFFER,vt);try{let Et=b.textures[ht],zt=Et.format,Zt=Et.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ht);let bt=Uh(Et);if(bt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-B&&q>=0&&q<=b.height-V&&F.readPixels(U,q,B,V,st.convert(zt),st.convert(Zt),dt)}finally{let Et=Q!==null?Lt.get(Q).__webglFramebuffer:null;mt.bindFramebuffer(F.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(b,U,q,B,V,dt,St,ht=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Lt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&St!==void 0&&(vt=vt[St],Array.isArray(vt)&&(vt=vt[0])),vt)if(U>=0&&U<=b.width-B&&q>=0&&q<=b.height-V){mt.bindFramebuffer(F.FRAMEBUFFER,vt);let Et=b.textures[ht],zt=Et.format,Zt=Et.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ht);let bt=Uh(Et);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Jt),F.bufferData(F.PIXEL_PACK_BUFFER,dt.byteLength,F.STREAM_READ),F.readPixels(U,q,B,V,st.convert(zt),st.convert(Zt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Re=Q!==null?Lt.get(Q).__webglFramebuffer:null;mt.bindFramebuffer(F.FRAMEBUFFER,Re);let pe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ku(F,pe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Jt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,dt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Jt),F.deleteSync(pe),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,q=0){let B=Math.pow(2,-q),V=Math.floor(b.image.width*B),dt=Math.floor(b.image.height*B),St=U!==null?U.x:0,ht=U!==null?U.y:0;Ot.setTexture2D(b,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,St,ht,V,dt),mt.unbindTexture()},this.copyTextureToTexture=function(b,U,q=null,B=null,V=0,dt=0){let St,ht,vt,Et,zt,Zt,bt,Jt,Re,pe=b.isCompressedTexture?b.mipmaps[dt]:b.image;if(q!==null)St=q.max.x-q.min.x,ht=q.max.y-q.min.y,vt=q.isBox3?q.max.z-q.min.z:1,Et=q.min.x,zt=q.min.y,Zt=q.isBox3?q.min.z:0;else{let ie=Math.pow(2,-V);St=Math.floor(pe.width*ie),ht=Math.floor(pe.height*ie),b.isDataArrayTexture?vt=pe.depth:b.isData3DTexture?vt=Math.floor(pe.depth*ie):vt=1,Et=0,zt=0,Zt=0}B!==null?(bt=B.x,Jt=B.y,Re=B.z):(bt=0,Jt=0,Re=0);let de=st.convert(U.format),Ze=st.convert(U.type),wt;U.isData3DTexture?(Ot.setTexture3D(U,0),wt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ot.setTexture2DArray(U,0),wt=F.TEXTURE_2D_ARRAY):(Ot.setTexture2D(U,0),wt=F.TEXTURE_2D),mt.activeTexture(F.TEXTURE0),mt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),mt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),mt.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let ii=mt.getParameter(F.UNPACK_ROW_LENGTH),ae=mt.getParameter(F.UNPACK_IMAGE_HEIGHT),Kn=mt.getParameter(F.UNPACK_SKIP_PIXELS),Je=mt.getParameter(F.UNPACK_SKIP_ROWS),na=mt.getParameter(F.UNPACK_SKIP_IMAGES);mt.pixelStorei(F.UNPACK_ROW_LENGTH,pe.width),mt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,pe.height),mt.pixelStorei(F.UNPACK_SKIP_PIXELS,Et),mt.pixelStorei(F.UNPACK_SKIP_ROWS,zt),mt.pixelStorei(F.UNPACK_SKIP_IMAGES,Zt);let In=b.isDataArrayTexture||b.isData3DTexture,jn=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){let ie=Lt.get(b),Ve=Lt.get(U),Di=Lt.get(ie.__renderTarget),be=Lt.get(Ve.__renderTarget);mt.bindFramebuffer(F.READ_FRAMEBUFFER,Di.__webglFramebuffer),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let ze=0;ze<vt;ze++)In&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Lt.get(b).__webglTexture,V,Zt+ze),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Lt.get(U).__webglTexture,dt,Re+ze)),F.blitFramebuffer(Et,zt,Et+St,zt+ht,bt,Jt,bt+St,Jt+ht,F.DEPTH_BUFFER_BIT,F.NEAREST);mt.bindFramebuffer(F.READ_FRAMEBUFFER,null),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||Lt.has(b)){let ie=Lt.get(b),Ve=Lt.get(U);mt.bindFramebuffer(F.READ_FRAMEBUFFER,C),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let Di=0;Di<vt;Di++)In?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ie.__webglTexture,V,Zt+Di):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ie.__webglTexture,V),jn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ve.__webglTexture,dt,Re+Di):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ve.__webglTexture,dt),V!==0?F.blitFramebuffer(Et,zt,Et+St,zt+ht,bt,Jt,bt+St,Jt+ht,F.COLOR_BUFFER_BIT,F.NEAREST):jn?F.copyTexSubImage3D(wt,dt,bt,Jt,Re+Di,Et,zt,St,ht):F.copyTexSubImage2D(wt,dt,bt,Jt,Et,zt,St,ht);mt.bindFramebuffer(F.READ_FRAMEBUFFER,null),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else jn?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(wt,dt,bt,Jt,Re,St,ht,vt,de,Ze,pe.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(wt,dt,bt,Jt,Re,St,ht,vt,de,pe.data):F.texSubImage3D(wt,dt,bt,Jt,Re,St,ht,vt,de,Ze,pe):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,dt,bt,Jt,St,ht,de,Ze,pe.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,dt,bt,Jt,pe.width,pe.height,de,pe.data):F.texSubImage2D(F.TEXTURE_2D,dt,bt,Jt,St,ht,de,Ze,pe);mt.pixelStorei(F.UNPACK_ROW_LENGTH,ii),mt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ae),mt.pixelStorei(F.UNPACK_SKIP_PIXELS,Kn),mt.pixelStorei(F.UNPACK_SKIP_ROWS,Je),mt.pixelStorei(F.UNPACK_SKIP_IMAGES,na),dt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(wt),mt.unbindTexture()},this.initRenderTarget=function(b){Lt.get(b).__webglFramebuffer===void 0&&Ot.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ot.setTextureCube(b,0):b.isData3DTexture?Ot.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ot.setTexture2DArray(b,0):Ot.setTexture2D(b,0),mt.unbindTexture()},this.resetState=function(){k=0,O=0,Q=null,mt.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var ah=new fe;ah.setAttribute("position",new Ht(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));ah.setAttribute("uv",new Ht(new Float32Array([0,0,2,0,0,2]),2));var Kx=new ks(-1,1,1,-1,0,1),jx=`
out vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,Sn=class{constructor(t,e={},i={}){this.material=new ne({vertexShader:jx,fragmentShader:t,uniforms:e,depthTest:!1,depthWrite:!1,glslVersion:ge,blending:i.blending??_n,transparent:!!i.transparent,...i.extra||{}}),this.mesh=new me(ah,this.material),this.mesh.frustumCulled=!1,this.scene=new $i,this.scene.add(this.mesh)}get uniforms(){return this.material.uniforms}render(t,e){t.setRenderTarget(e),t.render(this.scene,Kx)}},Qx=`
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
}`,tv=`
precision highp float;
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uRadius;
in vec2 vUv; out vec4 fragColor;
void main() {
  vec2 o = uTexel * uRadius;
  vec3 c = texture(tSrc, vUv).rgb * 4.0;
  c += (texture(tSrc, vUv + vec2(-o.x, 0)).rgb + texture(tSrc, vUv + vec2(o.x, 0)).rgb + texture(tSrc, vUv + vec2(0, -o.y)).rgb + texture(tSrc, vUv + vec2(0, o.y)).rgb) * 2.0;
  c += texture(tSrc, vUv + vec2(-o.x, -o.y)).rgb + texture(tSrc, vUv + vec2(o.x, -o.y)).rgb + texture(tSrc, vUv + vec2(-o.x, o.y)).rgb + texture(tSrc, vUv + vec2(o.x, o.y)).rgb;
  fragColor = vec4(c / 16.0, 1.0);
}`,ev=`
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
}`,rl=class{constructor(t){this.type=t,this.levels=[],this.down=new Sn(Qx,{tSrc:{value:null},uTexel:{value:new Xt},uThreshold:{value:1},uPrefilter:{value:0}}),this.up=new Sn(tv,{tSrc:{value:null},uTexel:{value:new Xt},uRadius:{value:1}},{blending:Xe,transparent:!0}),this.nLevels=5}setSize(t,e){for(let r of this.levels)r.dispose();this.levels=[];let i=Math.max(1,t>>1),n=Math.max(1,e>>1);for(let r=0;r<this.nLevels;r++)this.levels.push(new Ne(i,n,{type:this.type,depthBuffer:!1,minFilter:oe,magFilter:oe,generateMipmaps:!1})),i=Math.max(1,i>>1),n=Math.max(1,n>>1)}render(t,e,i){let n=e;for(let r=0;r<this.levels.length;r++){let a=this.down.uniforms;a.tSrc.value=n.texture,a.uTexel.value.set(1/n.width,1/n.height),a.uPrefilter.value=r===0?1:0,a.uThreshold.value=i,this.down.render(t,this.levels[r]),n=this.levels[r]}for(let r=this.levels.length-1;r>0;r--){let a=this.up.uniforms;a.tSrc.value=this.levels[r].texture,a.uTexel.value.set(1/this.levels[r].width,1/this.levels[r].height),t.autoClear=!1,this.up.render(t,this.levels[r-1])}return this.levels[0]}},al=class extends Sn{constructor(){super(ev,{tScene:{value:null},tBloom:{value:null},uExposure:{value:1},uBloom:{value:.22},uUseBloom:{value:1},uTime:{value:0}})}};var tn=`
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
`,Td=`
vec3 blackbody(float T) {
  T = clamp(T, 800.0, 60000.0);
  float t = log(T / 1000.0);
  vec3 c;
  c.r = T < 6600.0 ? 1.0 : clamp(1.29 * pow(T / 100.0 - 60.0, -0.1332), 0.0, 1.0);
  c.g = T < 6600.0 ? clamp(0.39 * log(T / 100.0) - 0.631, 0.0, 1.0) : clamp(1.13 * pow(T / 100.0 - 60.0, -0.0755), 0.0, 1.0);
  c.b = T >= 6600.0 ? 1.0 : (T < 1900.0 ? 0.0 : clamp(0.543 * log(T / 100.0 - 10.0) - 1.196, 0.0, 1.0));
  return pow(c, vec3(2.2));
}
`,en=`
#include <common>
#include <logdepthbuf_pars_vertex>
`;var nn=`
#include <logdepthbuf_pars_fragment>
`,sn=`
#include <logdepthbuf_fragment>
`,rn=`
  float _trueW = -mv.z;
  float _L = length(mv.xyz);
  vec3 _ms = _L > 3e7 ? mv.xyz * (3e7 / _L) : mv.xyz;
  gl_Position = projectionMatrix * vec4(_ms, 1.0);
#include <logdepthbuf_vertex>
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
  vFragDepth = 1.0 + max(_trueW, 0.0);
#endif
  if (gl_Position.w > 0.0) gl_Position.z = 0.0;
`;var iv=`
precision highp float;
${tn}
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
}`,ol=class extends Sn{constructor(){super(iv,{tScene:{value:null},tDepth:{value:null},uInvProj:{value:new Bt},uViewToPlanet:{value:new Ct},uLogFar:{value:1},uCamP:{value:new D},uCg:{value:0},uCa:{value:0},uCc:{value:0},uR:{value:1},uRa:{value:1},uRc:{value:1},uFlat:{value:0},uSunP:{value:new D(1,0,0)},uSunI:{value:new D(1,1,1)},uBR:{value:new D},uBM:{value:new D},uBA:{value:new D},uHR:{value:8},uHM:{value:1.2},uG:{value:.76},uMsF:{value:new D},uSteps:{value:12},uInside:{value:0},uCloudOn:{value:0},uCov:{value:.5},uCCol:{value:new D(1,1,1)},uCOp:{value:1},uCScale:{value:5},uCRot:{value:0},uCBands:{value:0},uCSeed:{value:0}})}setup(t){let e=this.uniforms,i=.001,n=t.R*i,r=(t.R+t.atmo.top)*i,a=t.flat||0,o=t.camP.x*i,l=t.camP.y*i,c=t.camP.z*i;e.uCamP.value.set(o,l,c);let u=l/(1-a),d=o*o+u*u+c*c,p=Math.sqrt(d);e.uCg.value=(p-n)*(p+n),e.uCa.value=(p-r)*(p+r),e.uR.value=n,e.uRa.value=r,e.uFlat.value=a,e.uViewToPlanet.value.copy(t.viewToPlanet),e.uSunP.value.copy(t.sunP),e.uSunI.value.copy(t.sunI);let h=t.atmo;e.uBR.value.set(h.rayleigh[0]/i,h.rayleigh[1]/i,h.rayleigh[2]/i),e.uBM.value.set(h.mie[0]/i,h.mie[1]/i,h.mie[2]/i);let g=h.absorb||[0,0,0];e.uBA.value.set(g[0]/i,g[1]/i,g[2]/i);let x=h.mieH||1200;e.uMsF.value.set(1-Math.exp(-(h.rayleigh[0]*h.H+h.mie[0]*x)),1-Math.exp(-(h.rayleigh[1]*h.H+h.mie[1]*x)),1-Math.exp(-(h.rayleigh[2]*h.H+h.mie[2]*x))),e.uHR.value=h.H*i,e.uHM.value=(h.mieH||1200)*i,e.uG.value=h.g??.76,e.uSteps.value=t.steps,e.uInside.value=p<r?1:0;let f=t.clouds;if(f&&t.cloudsEnabled){let m=(t.R+f.alt)*i;e.uCloudOn.value=1,e.uRc.value=m,e.uCc.value=(p-m)*(p+m),e.uCov.value=f.coverage,e.uCCol.value.set(f.color[0],f.color[1],f.color[2]),e.uCOp.value=f.opacity??1,e.uCScale.value=f.scale||5,e.uCRot.value=t.time*(f.speed||1e-5)%(Math.PI*2),e.uCBands.value=f.bands||0,e.uCSeed.value=(f.seed||0)%100}else e.uCloudOn.value=0}};var nv=`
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
}`,sv=`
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
}`;function rv(s){let t=s===2?Ws:Xe,e=new ne({vertexShader:nv,fragmentShader:sv,glslVersion:ge,uniforms:{uCam:{value:new D},uPx:{value:300},uK:{value:1},uFade:{value:800},uMode:{value:s},uScale:{value:1}},blending:t,depthTest:!1,depthWrite:!1,transparent:!0});return s===2&&(e.blendSrc=uo,e.blendDst=rs,e.blendEquation=ki),e}var ll=class{constructor(t,e){this.gal=t,this.group=new Qe,this.mats=[];let i=(a,o,l)=>{if(!a||a.length===0)return;let c=a.length/8,u=new Float32Array(c*3),d=new Float32Array(c*4),p=new Float32Array(c);for(let f=0;f<c;f++)u[f*3]=a[f*8],u[f*3+1]=a[f*8+1],u[f*3+2]=a[f*8+2],p[f]=a[f*8+3],d[f*4]=a[f*8+4],d[f*4+1]=a[f*8+5],d[f*4+2]=a[f*8+6],d[f*4+3]=a[f*8+7];let h=new fe;h.setAttribute("position",new Ht(u,3)),h.setAttribute("pc",new Ht(d,4)),h.setAttribute("psize",new Ht(p,1));let g=rv(o),x=new zi(h,g);x.frustumCulled=!1,x.renderOrder=l,this.group.add(x),this.mats.push(g)};i(e.glow,1,-90),i(e.dust,2,-89),i(e.stars,0,-88);let n=t.rot,r=new Bt().set(n[0],n[1],n[2],0,n[3],n[4],n[5],0,n[6],n[7],n[8],0,0,0,0,1);this.group.quaternion.setFromRotationMatrix(r),this.group.matrixAutoUpdate=!0}setUniforms(t,e,i,n,r=1){for(let a of this.mats){let o=a.uniforms;o.uCam.value.set(t.x,t.y,t.z),o.uPx.value=e,o.uK.value=i*(o.uMode.value===1?.5:1),o.uFade.value=n,o.uScale.value=r}}dispose(){this.group.traverse(t=>{t.geometry&&t.geometry.dispose()});for(let t of this.mats)t.dispose()}},kr=class{constructor(t,e){this.size=t;let i={type:e,generateMipmaps:!1,minFilter:oe,magFilter:oe,depthBuffer:!1};this.rts=[new qn(t,i),new qn(t,i)],this.front=0,this.scene=new $i,this.cams=[];let n=[[1,0,0,0,1,0],[-1,0,0,0,1,0],[0,1,0,0,0,-1],[0,-1,0,0,0,1],[0,0,1,0,1,0],[0,0,-1,0,1,0]];for(let r of n){let a=new Ge(-90,1,.1,1e12);a.up.set(r[3],r[4],r[5]),a.lookAt(r[0],r[1],r[2]),a.updateMatrixWorld(!0),this.cams.push(a)}this.face=6,this.pending=!1,this.content=null,this.ready=!1}get texture(){return this.rts[this.front].texture}setContent(t){this.content&&this.scene.remove(this.content.group),this.content=t,t&&this.scene.add(t.group)}request(){this.pending=!0}step(t,e,i){if(this.face>=6){if(!this.pending)return!1;this.pending=!1,this.face=0}let n=this.rts[1-this.front],r=t.autoClear;t.autoClear=!0;for(let a=0;a<e&&this.face<6;a++,this.face++)i&&i(this.face),t.setRenderTarget(n,this.face),t.setClearColor(0,1),t.clear(!0,!1,!1),this.content&&t.render(this.scene,this.cams[this.face]);return t.autoClear=r,this.face>=6?(this.front=1-this.front,this.ready=!0,!0):!1}};var av=`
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
}`,ov=`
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
}`,cl=class{constructor(){this.geo=new fe,this.material=new ne({vertexShader:av,fragmentShader:ov,glslVersion:ge,uniforms:{uCam:{value:new D},uGain:{value:1},uPx:{value:1},uNear:{value:.003},uMaxSize:{value:28},uMinI:{value:.004}},blending:Xe,depthTest:!1,depthWrite:!1,transparent:!0}),this.points=new zi(this.geo,this.material),this.points.frustumCulled=!1,this.points.renderOrder=-50,this.origin=null,this.version=-1,this.list=[]}rebuild(t,e){this.list=t;let i=t.length,n=new Float32Array(i*3),r=new Float32Array(i),a=new Float32Array(i*3);for(let o=0;o<i;o++){let l=t[o];n[o*3]=l.wx-e.x,n[o*3+1]=l.wy-e.y,n[o*3+2]=l.wz-e.z,r[o]=l.vis,a[o*3]=l.col[0],a[o*3+1]=l.col[1],a[o*3+2]=l.col[2]}this.geo.setAttribute("position",new Ht(n,3)),this.geo.setAttribute("lum",new Ht(r,1)),this.geo.setAttribute("scol",new Ht(a,3)),this.geo.setDrawRange(0,i),this.originLY={...e}}};var lv=`
uniform mat4 uInvProj; uniform mat3 uCamRot;
out vec3 vDir;
void main() {
  vec4 vp = uInvProj * vec4(position.xy, -1.0, 1.0);
  vDir = uCamRot * (vp.xyz / vp.w);
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,cv=`
precision highp float;
uniform samplerCube tSky; uniform float uI; uniform float uOn;
in vec3 vDir; out vec4 fragColor;
void main() {
  vec3 c = uOn > 0.5 ? texture(tSky, normalize(vDir)).rgb * uI : vec3(0.0);
  fragColor = vec4(c, 1.0);
}`,hl={low:{name:"\u041D\u0438\u0437\u043A\u043E\u0435",dprCap:1,scale:.8,terrainN:16,lodFactor:.7,maxChunks:300,atmoSteps:8,bloom:!0,bloomLevels:4,cube:256,stars:.55,galStars:14e3,galGlow:1500,galDust:1500,detail:.6,rays:0,bhSteps:60,nebSteps:24,nebOct:3,clouds:!0},medium:{name:"\u0421\u0440\u0435\u0434\u043D\u0435\u0435",dprCap:1.5,scale:1,terrainN:24,lodFactor:.9,maxChunks:450,atmoSteps:12,bloom:!0,bloomLevels:5,cube:512,stars:.8,galStars:26e3,galGlow:2500,galDust:2500,detail:1,rays:.6,bhSteps:90,nebSteps:40,nebOct:4,clouds:!0},high:{name:"\u0412\u044B\u0441\u043E\u043A\u043E\u0435",dprCap:2,scale:1,terrainN:32,lodFactor:1.1,maxChunks:700,atmoSteps:16,bloom:!0,bloomLevels:6,cube:768,stars:1,galStars:45e3,galGlow:4e3,galDust:4e3,detail:1,rays:1,bhSteps:140,nebSteps:60,nebOct:5,clouds:!0}},ul=class{constructor(t,e){this.canvas=t;let i=new il({canvas:t,antialias:!1,logarithmicDepthBuffer:!0,powerPreference:"high-performance",stencil:!1,alpha:!1,depth:!0,preserveDrawingBuffer:!1});i.autoClear=!1,i.outputColorSpace=ns,i.setPixelRatio(1),this.renderer=i;let n=i.getContext();this.isWebGL2=i.capabilities.isWebGL2!==!1;let r=i.extensions;this.hdrType=r.has("EXT_color_buffer_half_float")||r.has("EXT_color_buffer_float")?Si:qe,this.camera=new Ge(60,1,.5,1e27),this.camera.position.set(0,0,0),this.bgScene=new $i,this.scene=new $i,this.quality={...hl[e]||hl.medium},this.presetName=e,this.renderScale=this.quality.scale;let a=new fe;a.setAttribute("position",new Ht(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.skyMat=new ne({vertexShader:lv,fragmentShader:cv,glslVersion:ge,depthTest:!1,depthWrite:!1,uniforms:{tSky:{value:null},uI:{value:1},uOn:{value:0},uInvProj:{value:new Bt},uCamRot:{value:new Ct}}}),this.skyMesh=new me(a,this.skyMat),this.skyMesh.frustumCulled=!1,this.skyMesh.renderOrder=-100,this.bgScene.add(this.skyMesh),this.sky=new kr(this.quality.cube,this.hdrType),this.starfield=new cl,this.bgScene.add(this.starfield.points),this.atmo=new ol,this.bloom=new rl(this.hdrType),this.bloom.nLevels=this.quality.bloomLevels,this.composite=new al,this.extraPasses=[],this.w=0,this.h=0,this.exposure=1,this.time=0,this.resize()}setPreset(t){let e=hl[t];if(!e)return;let i=e.cube!==this.quality.cube;if(Object.assign(this.quality,e),this.presetName=t,this.renderScale=e.scale,this.bloom.nLevels=e.bloomLevels,i){let n=this.sky.content;this.sky=new kr(e.cube,this.hdrType),this.sky.setContent(n),this.skyExtra&&this.sky.scene.add(this.skyExtra),this.sky.request()}this.resize(!0)}resize(t){let e=this.canvas.clientWidth||window.innerWidth,i=this.canvas.clientHeight||window.innerHeight,n=Math.min(window.devicePixelRatio||1,this.quality.dprCap),r=Math.max(64,Math.round(e*n*this.renderScale)),a=Math.max(64,Math.round(i*n*this.renderScale));if(!t&&r===this.w&&a===this.h)return;this.w=r,this.h=a,this.renderer.setSize(r,a,!1),this.camera.aspect=r/a,this.camera.updateProjectionMatrix(),this.rtScene&&(this.rtScene.dispose(),this.rtA.dispose(),this.rtB.dispose());let o={type:this.hdrType,minFilter:oe,magFilter:oe,generateMipmaps:!1};this.rtScene=new Ne(r,a,{...o,depthBuffer:!0,depthTexture:new Bi(r,a,Mi)}),this.rtA=new Ne(r,a,{...o,depthBuffer:!1}),this.rtB=new Ne(r,a,{...o,depthBuffer:!1}),this.bloom.setSize(r,a)}get pxPerRad(){return this.h/(2*Math.tan(this.camera.fov*Math.PI/360))}setRenderScale(t){t=Math.max(.45,Math.min(1,t)),!(Math.abs(t-this.renderScale)<.02)&&(this.renderScale=t,this.resize(!0))}render(t){let e=this.renderer,i=this.camera;i.updateMatrixWorld(!0),this.skyMat.uniforms.uInvProj.value.copy(i.projectionMatrixInverse),this.skyMat.uniforms.uCamRot.value.setFromMatrix4(i.matrixWorld),this.skyMat.uniforms.tSky.value=this.sky.texture,this.skyMat.uniforms.uOn.value=this.sky.ready?1:0,e.setRenderTarget(this.rtScene),e.setClearColor(0,1),e.clear(!0,!0,!1),e.render(this.bgScene,i),e.clearDepth(),e.render(this.scene,i);let n=this.rtScene;if(t.atmo){let o=this.atmo;o.uniforms.tScene.value=n.texture,o.uniforms.tDepth.value=this.rtScene.depthTexture,o.uniforms.uInvProj.value.copy(i.projectionMatrixInverse),o.uniforms.uLogFar.value=Math.log2(i.far+1),o.render(e,this.rtA),n=this.rtA}for(let o of this.extraPasses){if(!o.active)continue;let l=n===this.rtA?this.rtB:this.rtA;o.render(e,n,l,this.rtScene.depthTexture,i),n=l}let r=null;this.quality.bloom&&(r=this.bloom.render(e,n,1.2/Math.max(this.exposure,1e-6)).texture);let a=this.composite.uniforms;a.tScene.value=n.texture,a.tBloom.value=r,a.uUseBloom.value=r?1:0,a.uExposure.value=this.exposure,a.uTime.value=this.time*60%1e3,this.composite.render(e,null)}};var dl=class{constructor(t,e){this.workers=[],this.queue=[],this.callbacks=new Map,this.nextId=1,this.busy=[];for(let i=0;i<e;i++){let n=new Worker(t);n.onmessage=r=>this._done(i,r.data),n.onerror=r=>{console.error("worker error",r.message),this.busy[i]=Math.max(0,this.busy[i]-1)},this.workers.push(n),this.busy.push(0)}this.maxPerWorker=2}submit(t,e,i,n){let r=this.nextId++;return t.id=r,this.queue.push({id:r,msg:t,priority:e,cb:i,valid:n}),this._pump(),r}cancelWhere(t){this.queue=this.queue.filter(e=>!t(e))}_pump(){if(!this.queue.length)return;let t=!1;for(let e=0;e<this.workers.length;e++)for(;this.busy[e]<this.maxPerWorker&&this.queue.length;){t||(this.queue.sort((n,r)=>n.priority-r.priority),t=!0);let i=this.queue.shift();i.valid&&!i.valid()||(this.callbacks.set(i.id,i.cb),this.busy[e]++,this.workers[e].postMessage(i.msg))}}reprioritize(){this._pump()}_done(t,e){this.busy[t]=Math.max(0,this.busy[t]-1);let i=this.callbacks.get(e.id);this.callbacks.delete(e.id),i&&i(e),this._pump()}get pending(){return this.queue.length+this.busy.reduce((t,e)=>t+e,0)}};var fl=class{constructor(){this.t=Date.now()/1e3-946728e3,this.scale=1,this.paused=!1}step(t){this.paused||(this.t+=t*this.scale);let e=8e15;this.t>e?this.t=e:this.t<-e&&(this.t=-e)}setNow(){this.t=Date.now()/1e3-946728e3}date(){return new Date((this.t+946728e3)*1e3)}format(){let t=this.date();if(isNaN(t.getTime()))return"\u2014";let e=t.getUTCFullYear(),i=r=>String(r).padStart(2,"0"),n=e<0?`${-e} \u0434\u043E \u043D.\u044D.`:String(e);return`${i(t.getUTCDate())}.${i(t.getUTCMonth()+1)}.${n} ${i(t.getUTCHours())}:${i(t.getUTCMinutes())}:${i(t.getUTCSeconds())} UTC`}};var se=class s{constructor(t=0,e=0,i=0,n=0,r=0,a=0){this.sx=t,this.sy=e,this.sz=i,this.x=n,this.y=r,this.z=a}set(t,e,i,n,r,a){return this.sx=t,this.sy=e,this.sz=i,this.x=n,this.y=r,this.z=a,this.norm()}copy(t){return this.sx=t.sx,this.sy=t.sy,this.sz=t.sz,this.x=t.x,this.y=t.y,this.z=t.z,this}clone(){return new s(this.sx,this.sy,this.sz,this.x,this.y,this.z)}norm(){if(this.x>=1e12||this.x<0){let t=Math.floor(this.x/1e12);this.sx+=t,this.x-=t*1e12}if(this.y>=1e12||this.y<0){let t=Math.floor(this.y/1e12);this.sy+=t,this.y-=t*1e12}if(this.z>=1e12||this.z<0){let t=Math.floor(this.z/1e12);this.sz+=t,this.z-=t*1e12}return this}add(t,e,i){return this.x+=t,this.y+=e,this.z+=i,this.norm()}addV(t){return this.add(t.x,t.y,t.z)}addBig(t,e,i){let n=Math.floor(t/1e12),r=Math.floor(e/1e12),a=Math.floor(i/1e12);return this.sx+=n,this.sy+=r,this.sz+=a,this.x+=t-n*1e12,this.y+=e-r*1e12,this.z+=i-a*1e12,this.norm()}sub(t,e){return e.x=(this.sx-t.sx)*1e12+(this.x-t.x),e.y=(this.sy-t.sy)*1e12+(this.y-t.y),e.z=(this.sz-t.sz)*1e12+(this.z-t.z),e}distTo(t){let e=(this.sx-t.sx)*1e12+(this.x-t.x),i=(this.sy-t.sy)*1e12+(this.y-t.y),n=(this.sz-t.sz)*1e12+(this.z-t.z);return Math.sqrt(e*e+i*i+n*n)}toLY(t){return t.x=(this.sx*1e12+this.x)/9460730472580800,t.y=(this.sy*1e12+this.y)/9460730472580800,t.z=(this.sz*1e12+this.z)/9460730472580800,t}static fromLY(t,e,i){return new s().addBig(t*9460730472580800,e*9460730472580800,i*9460730472580800)}key(){return`${this.sx},${this.sy},${this.sz},${this.x.toFixed(3)},${this.y.toFixed(3)},${this.z.toFixed(3)}`}toJSON(){return[this.sx,this.sy,this.sz,this.x,this.y,this.z]}static fromJSON(t){return new s(t[0],t[1],t[2],t[3],t[4],t[5])}};var bi=6674e-14,bn=299792458,It=9460730472580800,$e=149597870700;var si=198847e25,ri=6957e5,Ii=3828e23,Zs=5772,cs=59722e20,Yn=6371e3,hs=189813e22,Ed=69911e3;var Hr=1380649e-29,Vr=16735575e-34,He=86400,Js=365.25*He,Te=Math.PI/180;var pl=23.4392911*Te;function ml(s,t,e,i={}){let n=s,r=Math.cos(pl)*t+Math.sin(pl)*e,a=-Math.sin(pl)*t+Math.cos(pl)*e;return i.x=n,i.y=a,i.z=-r,i}function an(s,t,e={}){let i=s*Te,n=t*Te;return ml(Math.cos(n)*Math.cos(i),Math.cos(n)*Math.sin(i),Math.sin(n),e)}function Ad(){let s=[[-.0548755604,-.8734370902,-.4838350155],[.4941094279,-.44482963,.7469822445],[-.867666149,-.1980763734,.4559837762]],t=ml(s[0][0],s[0][1],s[0][2]),e=ml(s[1][0],s[1][1],s[1][2]),i=ml(s[2][0],s[2][1],s[2][2]);return[t.x,i.x,-e.x,t.y,i.y,-e.y,t.z,i.z,-e.z]}function Vi(s,t,e,i,n={}){return n.x=s[0]*t+s[1]*e+s[2]*i,n.y=s[3]*t+s[4]*e+s[5]*i,n.z=s[6]*t+s[7]*e+s[8]*i,n}function Gi(s,t,e,i,n={}){return n.x=s[0]*t+s[3]*e+s[6]*i,n.y=s[1]*t+s[4]*e+s[7]*i,n.z=s[2]*t+s[5]*e+s[8]*i,n}function us(s,t,e){let i=e,n=0,r=-s,a=Math.hypot(i,n,r);a<1e-9&&(i=1,n=0,r=0,a=1),i/=a,n/=a,r/=a;let o=n*e-r*t,l=r*s-i*e,c=i*t-n*s;return[i,s,o,n,t,l,r,e,c]}function ds(s){return s=s^61^s>>>16,s=Math.imul(s,9),s=s^s>>>4,s=Math.imul(s,668265261),s=s^s>>>15,s>>>0}function $n(...s){let t=2166136261;for(let e of s){if(typeof e=="string")for(let i=0;i<e.length;i++)t^=e.charCodeAt(i),t=Math.imul(t,16777619)>>>0;else{let i=Math.floor(e),n=i|0,r=Math.floor(i/4294967296)|0;t^=n,t=Math.imul(t,16777619)>>>0,t=ds(t),t^=r,t=Math.imul(t,16777619)>>>0;let a=Math.floor((e-i)*1e6)|0;a&&(t^=a,t=Math.imul(t,16777619)>>>0)}t=ds(t^2654435769)}return t>>>0}var xe=class{constructor(t){this.a=2654435769^t,this.b=608135816^ds(t+1),this.c=3084996962^ds(t+2),this.d=t^1779033703;for(let e=0;e<12;e++)this.u32()}u32(){let t=this.a>>>0,e=this.b>>>0,i=this.c>>>0,n=this.d>>>0,r=(t+e>>>0)+n>>>0;return n=n+1>>>0,t=e^e>>>9,e=i+(i<<3)>>>0,i=(i<<21|i>>>11)>>>0,i=i+r>>>0,this.a=t,this.b=e,this.c=i,this.d=n,r}next(){return this.u32()/4294967296}range(t,e){return t+(e-t)*this.next()}int(t,e){return t+Math.floor((e-t+1)*this.next())}chance(t){return this.next()<t}pick(t){return t[Math.floor(this.next()*t.length)]}normal(){let t=0;for(;t===0;)t=this.next();let e=this.next();return Math.sqrt(-2*Math.log(t))*Math.cos(2*Math.PI*e)}logUniform(t,e){return Math.exp(this.range(Math.log(t),Math.log(e)))}poisson(t){if(t<=0)return 0;if(t>40)return Math.max(0,Math.round(t+Math.sqrt(t)*this.normal()));let e=Math.exp(-t),i=0,n=1;do i++,n*=this.next();while(n>e);return i-1}sphere(t){let e=this.range(-1,1),i=this.range(0,Math.PI*2),n=Math.sqrt(1-e*e);return t.x=n*Math.cos(i),t.y=n*Math.sin(i),t.z=e,t}};var hv=1/3,on=1/6,Li=new Float64Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]),Gr=class{constructor(t){let e=new xe(t>>>0),i=new Uint8Array(256);for(let n=0;n<256;n++)i[n]=n;for(let n=255;n>0;n--){let r=Math.floor(e.next()*(n+1)),a=i[n];i[n]=i[r],i[r]=a}this.perm=new Uint8Array(512),this.permMod12=new Uint8Array(512);for(let n=0;n<512;n++)this.perm[n]=i[n&255],this.permMod12[n]=this.perm[n]%12}get(t,e,i){let n=this.perm,r=this.permMod12,a,o,l,c,u=(t+e+i)*hv,d=Math.floor(t+u),p=Math.floor(e+u),h=Math.floor(i+u),g=(d+p+h)*on,x=t-(d-g),f=e-(p-g),m=i-(h-g),_,S,y,E,w,v;x>=f?f>=m?(_=1,S=0,y=0,E=1,w=1,v=0):x>=m?(_=1,S=0,y=0,E=1,w=0,v=1):(_=0,S=0,y=1,E=1,w=0,v=1):f<m?(_=0,S=0,y=1,E=0,w=1,v=1):x<m?(_=0,S=1,y=0,E=0,w=1,v=1):(_=0,S=1,y=0,E=1,w=1,v=0);let T=x-_+on,P=f-S+on,R=m-y+on,L=x-E+2*on,N=f-w+2*on,G=m-v+2*on,C=x-1+3*on,z=f-1+3*on,k=m-1+3*on,O=d&255,Q=p&255,W=h&255,$=.6-x*x-f*f-m*m;if($<0)a=0;else{let X=r[O+n[Q+n[W]]]*3;$*=$,a=$*$*(Li[X]*x+Li[X+1]*f+Li[X+2]*m)}let tt=.6-T*T-P*P-R*R;if(tt<0)o=0;else{let X=r[O+_+n[Q+S+n[W+y]]]*3;tt*=tt,o=tt*tt*(Li[X]*T+Li[X+1]*P+Li[X+2]*R)}let nt=.6-L*L-N*N-G*G;if(nt<0)l=0;else{let X=r[O+E+n[Q+w+n[W+v]]]*3;nt*=nt,l=nt*nt*(Li[X]*L+Li[X+1]*N+Li[X+2]*G)}let _t=.6-C*C-z*z-k*k;if(_t<0)c=0;else{let X=r[O+1+n[Q+1+n[W+1]]]*3;_t*=_t,c=_t*_t*(Li[X]*C+Li[X+1]*z+Li[X+2]*k)}return 32*(a+o+l+c)}fbm(t,e,i,n,r=2,a=.5){let o=1,l=1,c=0,u=0;for(let d=0;d<n;d++)c+=o*this.get(t*l+d*17.13,e*l-d*9.71,i*l+d*3.31),u+=o,o*=a,l*=r;return c/u}ridged(t,e,i,n,r=2,a=.5){let o=1,l=1,c=0,u=0,d=1;for(let p=0;p<n;p++){let h=1-Math.abs(this.get(t*l+p*5.7,e*l+p*11.3,i*l-p*7.1));h*=h,h*=d,d=Math.min(1,Math.max(0,h*2)),c+=o*h,u+=o,o*=a,l*=r}return c/u}};var Rd=Math.PI*2,Ks=class{constructor(t){if(Object.assign(this,{type:"spiral",radius:5e4,Rd:9800,zd:1e3,arms:4,pitch:12*Math.PI/180,armSharp:5,armStrength:2.2,armPhase:0,bulgeR:2500,bulge:120,barLen:0,barAngle:0,axes:[1,1,1],blobs:null,n0:.004,sbh:41e5,youngBias:1,oldBias:1,dust:1},t),this.noise=new Gr(this.seed^30583),this.center=this.center||new se,this.rot=this.rot||[1,0,0,0,1,0,0,0,1],this.pop={y:0,d:0,o:0},this.tanP=Math.tan(this.pitch),this.type==="irregular"&&!this.blobs){let e=new xe(this.seed^45323);this.blobs=[];let i=e.int(4,9);for(let n=0;n<i;n++){let r=this.radius*Math.sqrt(e.next())*.6,a=e.range(0,Rd);this.blobs.push({x:r*Math.cos(a),y:e.normal()*this.radius*.08,z:r*Math.sin(a),s:this.radius*e.range(.12,.35),w:e.range(.4,1.2)})}}if(this._norm=1,this.normAt){let e=this.densityRaw(this.normAt.x,this.normAt.y,this.normAt.z,!0);this._norm=this.n0/Math.max(1e-12,e)}else this._norm=this.n0}armFactor(t,e,i){if(this.arms<=0||i<1)return 0;let n=.5+.5*Math.cos(this._armPh(t,e,i));return Math.pow(n,this.armSharp)*this._armStart(i)}_armStart(t){return this.barLen>0?fs(this.barLen*.45,this.barLen*.95,t):fs(this.bulgeR*.6,this.bulgeR*1.8,t)}_armPh(t,e,i){let n=Math.atan2(e,t),r=this.noise.get(t/this.radius*3,.5,e/this.radius*3)*.6;return this.arms*(n-Math.log(i/1e3)/this.tanP-this.armPhase)+r*2}faceOnAt(t,e,i){i[0]=0,i[1]=0,i[2]=0;let n=Math.sqrt(t*t+e*e);if(this.type==="elliptical"){let _=0;for(let S=0;S<6;S++){let y=Cd[S]*this.bulgeR;_+=this.densityRaw(t,y,e)*Pd[S]*this.bulgeR}return i[0]=_,i[1]=_*.82,i[2]=_*.62,i}if(this.type==="irregular"){let _=0;for(let E of this.blobs){let w=((t-E.x)**2+(e-E.z)**2)/(E.s*E.s);w<9&&(_+=E.w*Math.exp(-w)*E.s)}let S=.55+.45*this.noise.get(t/this.radius*4,.3,e/this.radius*4),y=Math.max(0,this.noise.get(t/this.radius*18,2.1,e/this.radius*18)-.25);return _*=S,i[0]=_*(.75+y*3),i[1]=_*(.82+y*1.2),i[2]=_*(1+y*1.8),i}let r=fs(this.radius*1.15,this.radius*.75,n),a=Math.exp(-n/this.Rd)*r,o=0,l=0;if(this.arms>0&&n>1){let _=this._armPh(t,e,n),S=this._armStart(n);o=Math.pow(.5+.5*Math.cos(_),this.armSharp)*S,l=Math.pow(.5+.5*Math.cos(_+.55),this.armSharp*1.4)*S}let c=1-Math.exp(-n/(this.bulgeR*1.5)),u=a*(.55+.27*this.armStrength*o)*2*this.zd+a*.24*this.zd,d=a*(.01+.08*this.armStrength*o)*this.youngBias*.6*this.zd*c*22,p=this.noise.get(t/420,7.7,e/420),h=d*Math.pow(Math.max(0,p-.3),2)*9*o,g=0;if(n<this.bulgeR*10)for(let _=0;_<6;_++){let S=Cd[_]*this.bulgeR,E=Math.sqrt(n*n+S*S*2.2)/this.bulgeR+.05;g+=this.bulge*.06/(E*Math.pow(1+E,3))*this.oldBias*Pd[_]*this.bulgeR}if(this.barLen>0){let _=Math.cos(this.barAngle),S=Math.sin(this.barAngle),y=t*_+e*S,E=-t*S+e*_,w=(y/this.barLen)**2+(E/(this.barLen*.3))**2;g+=this.bulge*.02*Math.exp(-w*2)*this.zd*1.5}let x=this.dust*a/Math.exp(-8e3/this.Rd)*(.25+2.2*l)*c*.9,f=Math.exp(-x),m=Math.exp(-x*.35);return i[0]=(u*1+d*.55+h*1)*f+g*1*m,i[1]=(u*.9+d*.7+h*.42)*f+g*.8*m,i[2]=(u*.74+d*1+h*.6)*f+g*.55*m,i}faceOnImage(t,e){let i=new Float32Array(t*t*3),n=2*e/t,r=[0,0,0];for(let a=0;a<t;a++){let o=-e+(a+.5)*n;for(let l=0;l<t;l++){this.faceOnAt(-e+(l+.5)*n,o,r);let c=(a*t+l)*3;i[c]=r[0],i[c+1]=r[1],i[c+2]=r[2]}}return i}densityRaw(t,e,i,n=!1){let r=this.pop,a=0,o=0,l=0;if(this.type==="elliptical"){let[u,d,p]=this.axes,h=Math.sqrt((t/u)**2+(e/d)**2+(i/p)**2)/this.bulgeR+.02;l=1/(h*Math.pow(1+h,3)),l*=fs(this.radius*1.2,this.radius*.7,h*this.bulgeR)}else if(this.type==="irregular"){for(let d of this.blobs){let p=((t-d.x)**2+(e-d.y)**2*4+(i-d.z)**2)/(d.s*d.s);p<9&&(o+=d.w*Math.exp(-p))}let u=.6+.4*this.noise.get(t/this.radius*4,e/this.radius*4,i/this.radius*4);o*=u,a=o*.6,o*=.4}else{let u=Math.sqrt(t*t+i*i),d=Math.exp(-u/this.Rd)*Id(e/this.zd)*fs(this.radius*1.15,this.radius*.75,u),p=n?Math.pow(.5,this.armSharp)*2.5:this.armFactor(t,i,u);o=d*(.55+.45*this.armStrength*p*.6),a=d*(.01+.08*this.armStrength*p)*Id(e/(this.zd*.3))*this.youngBias;let h=Math.sqrt(u*u+e*e*2.2),g=h/this.bulgeR+.05;if(l=this.bulge*.06/(g*Math.pow(1+g,3))*this.oldBias,this.barLen>0){let x=Math.cos(this.barAngle),f=Math.sin(this.barAngle),m=t*x+i*f,_=-t*f+i*x,S=(m/this.barLen)**2+(_/(this.barLen*.3))**2+(e/(this.zd*1.2))**2;l+=this.bulge*.02*Math.exp(-S*2)}l+=d*.12+1e-4*Math.exp(-h/(this.radius*.4))}let c=a+o+l;return c>0?(r.y=a/c,r.d=o/c,r.o=l/c):(r.y=0,r.d=0,r.o=1),c}density(t,e,i){return this.densityRaw(t,e,i)*this._norm}toWorld(t,e,i,n=new se){let r=Vi(this.rot,t,e,i,Wr);return n.copy(this.center).addBig(r.x*It,r.y*It,r.z*It)}toLocal(t,e={}){return t.sub(this.center,Wr),Gi(this.rot,Wr.x/It,Wr.y/It,Wr.z/It,e)}dirToWorld(t,e,i,n={}){return Vi(this.rot,t,e,i,n)}sampleParticles(t,e,i){let n=new xe(this.seed^39450),r=new Float32Array(t*8),a=new Float32Array(e*8),o=new Float32Array(i*8),l=this.radius,c=(h,g,x)=>{let f=0,m=0,_=g*400,S=0;for(let y=0;y<2e3;y++){let E=this._propose(n,x),w=this._weight(E,x);w>S&&(S=w)}for(S*=1.5;f<g&&m<_;){m++;let y=this._propose(n,x),E=this._weight(y,x);if(n.next()*S>E)continue;this._color(y,x,n);let w=f*8;h[w]=y.x,h[w+1]=y.y,h[w+2]=y.z,h[w+3]=y.size,h[w+4]=y.r,h[w+5]=y.g,h[w+6]=y.b,h[w+7]=y.lum,f++}return f},u=c(r,t,0),d=c(a,e,1),p=this.dust>0&&this.type!=="elliptical"?c(o,i,2):0;return{stars:r.subarray(0,u*8),glow:a.subarray(0,d*8),dust:o.subarray(0,p*8)}}_propose(t,e){let i=uv,n=this.radius;if(this.type==="elliptical"){let u=t.next()*.98,d=Math.sqrt(u),p=this.bulgeR*d/(1-d);return t.sphere(i),i.x*=p*this.axes[0],i.y*=p*this.axes[1],i.z*=p*this.axes[2],i}if(this.type==="irregular"){let u=this.blobs[Math.floor(t.next()*this.blobs.length)];return i.x=u.x+t.normal()*u.s*.7,i.y=u.y+t.normal()*u.s*.25,i.z=u.z+t.normal()*u.s*.7,i}let r=e===2?0:Math.min(.45,this.bulge/400);if(t.next()<r){let u=t.next()*.97,d=Math.sqrt(u),p=this.bulgeR*d/(1-d);if(t.sphere(i),i.x*=p,i.y*=p*.65,i.z*=p,this.barLen>0&&t.chance(.5)){let h=t.range(-1,1)*this.barLen,g=t.normal()*this.barLen*.22,x=Math.cos(this.barAngle),f=Math.sin(this.barAngle);i.x=h*x-g*f,i.z=h*f+g*x,i.y=t.normal()*this.zd*.8}return i}let a=-this.Rd*Math.log(t.next()*t.next()+1e-12);a>n*1.15&&(a=t.next()*n);let o=t.range(0,Rd);i.x=a*Math.cos(o),i.z=a*Math.sin(o);let l=e===2?this.zd*.25:e===1?this.zd*.7:this.zd,c=t.range(-.999,.999);return i.y=l*.5*Math.log((1+c)/(1-c)),i}_weight(t,e){if(this.type==="elliptical"||this.type==="irregular")return this.type==="irregular",1;let i=Math.sqrt(t.x*t.x+t.z*t.z);if(i>this.radius*1.2)return 0;let n=this.armFactor(t.x,t.z,i),r=fs(this.radius*1.15,this.radius*.6,i);return t.af=n,e===2?(.08+n)*r*fs(this.bulgeR*.5,this.bulgeR*1.5,i):e===1?(.35+n*this.armStrength*.6)*r:(.25+n*this.armStrength)*r}_color(t,e,i){let n=Math.sqrt(t.x*t.x+t.z*t.z),r=Math.sqrt(n*n+t.y*t.y),a=this.type==="spiral"?t.af??this.armFactor(t.x,t.z,n):0,o=this.type==="irregular"?.6:this.type==="elliptical"?0:a*(1-Math.exp(-n/(this.bulgeR*1.5)));o*=this.youngBias;let l=this.type==="elliptical"?1:Math.exp(-r/(this.bulgeR*1.6)),c=1,u=.93,d=.82;c+=(.62-c)*o,u+=(.75-u)*o,d+=(1-d)*o,c+=(1-c)*l*.8,u+=(.8-u)*l*.8,d+=(.55-d)*l*.8;let p=.85+i.next()*.3;if(e===2){t.r=.35,t.g=.27,t.b=.2,t.size=i.range(250,900)*this.radius/5e4,t.lum=i.range(.4,1)*this.dust;return}if(e===0&&o>.3&&i.chance(.06)){t.r=1,t.g=.45,t.b=.62,t.size=i.range(60,200)*this.radius/5e4,t.lum=3;return}t.r=c*p,t.g=u*p,t.b=d*p,e===1?(t.size=i.range(1500,4e3)*this.radius/5e4,t.lum=1):(t.size=i.range(20,80)*this.radius/5e4,t.lum=(.5+o*1.5)*i.range(.3,1.7))}},Wr={x:0,y:0,z:0},uv={x:0,y:0,z:0,size:0,r:0,g:0,b:0,lum:0,af:void 0},Cd=[0,.4,1,2,4,8],Pd=[.4,.7,.8,1.5,3,4];function Id(s){let t=Math.cosh(Math.min(20,Math.abs(s)));return 1/(t*t)}function fs(s,t,e){let i=(e-s)/(t-s);return i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)}function ps(s,t,e,i){let n=(s-t)/(s<t?e:i);return Math.exp(-.5*n*n)}function dv(s){let t=1.056*ps(s,599.8,37.9,31)+.362*ps(s,442,16,26.7)-.065*ps(s,501.1,20.4,26.2),e=.821*ps(s,568.8,46.9,40.5)+.286*ps(s,530.9,16.3,31.1),i=1.217*ps(s,437,11.8,36)+.681*ps(s,459,26,13.8);return[t,e,i]}var Ld=[];for(let s=380;s<=780;s+=5)Ld.push([s,...dv(s)]);var oh=new Map;function fi(s){s=Math.max(1e3,Math.min(6e4,s));let t=Math.round(s/50);if(oh.has(t))return oh.get(t);let e=0,i=0,n=0;for(let[u,d,p,h]of Ld){let g=u*1e-9,x=1/(Math.pow(g,5)*(Math.exp(.014388/(g*s))-1));e+=x*d,i+=x*p,n+=x*h}let r=3.2406*e-1.5372*i-.4986*n,a=-.9689*e+1.8758*i+.0415*n,o=.0557*e-.204*i+1.057*n;r=Math.max(r,0),a=Math.max(a,0),o=Math.max(o,0);let l=Math.max(r,a,o),c=[r/l,a/l,o/l];return oh.set(t,c),c}function ms(s){return s<.43?.23*Math.pow(s,2.3):s<2?Math.pow(s,4):s<55?1.4*Math.pow(s,3.5):32e3*s}function lh(s){return s<1?Math.pow(s,.8):Math.pow(s,.57)}function fv(s){return 1e10*s/ms(s)}function ch(s,t){return Zs*Math.pow(s/(t*t),.25)}function pv(s,t){let e=[["O",3e4,5e4],["B",1e4,3e4],["A",7500,1e4],["F",6e3,7500],["G",5200,6e3],["K",3700,5200],["M",2e3,3700]];for(let[i,n,r]of e)if(s>=n||i==="M"){let a=Math.max(0,Math.min(.999,(r-s)/(r-n)));return`${i}${Math.floor(a*10)}${t}`}return"M9"+t}function mv(s){let a=(Math.pow(.5,-.30000000000000004)-Math.pow(.08,-.30000000000000004))/-.30000000000000004,o=Math.pow(.5,2.3-1.3),l=o*(Math.pow(120,1-2.3)-Math.pow(.5,1-2.3))/(1-2.3),c=s.next()*(a+l);if(c<a)return Math.pow(Math.pow(.08,1-1.3)+c*(1-1.3),1/(1-1.3));let u=(c-a)/o;return Math.pow(Math.pow(.5,1-2.3)+u*(1-2.3),1/(1-2.3))}function hh(s,t,e){let i=fv(s),n={mass0:s,age:t};if(t<i){let r=t/i,a=ms(s)*(.75+.6*r*r),o=lh(s)*(.9+.35*r);n.kind="star",n.stage="ms",n.mass=s,n.lum=a,n.radius=o,n.temp=ch(a,o),n.lumClass="V"}else if(t<i*1.15&&s>=.5){let r=(t-i)/(i*.15);if(s>=8){let a=e?e.chance(.25):!1,o=ms(s)*(1.2+.8*r),l=a?12e3+15e3*(1-r):3400+900*(1-r),c=Math.sqrt(o)*Math.pow(Zs/l,2);n.kind="star",n.stage=a?"bsg":"rsg",n.mass=s*.85,n.lum=o,n.radius=c,n.temp=l,n.lumClass="I"}else{let a=ms(s)*1.35,o=ch(a,lh(s)*1.25),l=Math.max(a*1.6,4*Math.pow(s,1.6)),c=s<2.2?2200:60*Math.pow(s,2.2),u=45*Math.pow(s,1.2),d,p,h="giant",g="III";if(r<.25){let f=r/.25;d=a*Math.pow(l/a,f),p=o+(5e3-o)*f,h="subgiant",g="IV"}else if(r<.55){let f=(r-.25)/.3;d=l*Math.pow(c/l,f*f*f),p=5e3-1300*f*f}else if(r<.92)d=u,p=s<2.2?4800:4800+3e3*Math.sin((r-.55)/.37*Math.PI);else{let f=(r-.92)/.08;d=u*Math.pow(c*1.6/u,f),p=4300-1300*f}let x=Math.sqrt(d)*Math.pow(Zs/p,2);n.kind="star",n.stage=h,n.mass=s*(1-.25*r),n.lum=d,n.radius=x,n.temp=p,n.lumClass=g}}else if(s<.5)n.kind="star",n.stage="ms",n.mass=s,n.lum=ms(s),n.radius=lh(s),n.temp=ch(n.lum,n.radius),n.lumClass="V";else if(s<8){let r=Math.min(1.35,.109*s+.394),a=Math.max(1e6,t-i*1.15),o=Math.max(3500,Math.min(15e4,25e3*Math.pow(a/1e8,-.32))),l=.0126*Math.pow(r/.6,-1/3)*Math.sqrt(Math.max(.05,1-Math.pow(r/1.44,4/3)));n.kind="whitedwarf",n.stage="wd",n.mass=r,n.radius=l,n.temp=o,n.lum=l*l*Math.pow(o/Zs,4),n.lumClass="D"}else if(s<22){let r=Math.max(1e3,t-i*1.15);n.kind="neutron",n.stage="ns",n.mass=1.2+.03*(s-8),n.radius=11e3/ri,n.temp=Math.max(3e4,3e6*Math.pow(r/1e5,-.25)),n.lum=n.radius*n.radius*Math.pow(n.temp/Zs,4),n.pulsar=r<3e8,n.spin=.0015+.5*Math.pow(r/1e7,.5),n.lumClass=""}else n.kind="blackhole",n.stage="bh",n.mass=Math.max(4,.32*s-2),n.radius=2*6674e-14*n.mass*si/299792458**2/ri,n.temp=0,n.lum=0,n.lumClass="";return n}function uh(s){switch(s.kind){case"whitedwarf":return{spec:"D"+Math.min(9,Math.max(1,Math.round(50400/s.temp))),cls:"\u0411\u0435\u043B\u044B\u0439 \u043A\u0430\u0440\u043B\u0438\u043A"};case"neutron":return{spec:s.pulsar?"\u041F\u0443\u043B\u044C\u0441\u0430\u0440":"NS",cls:s.pulsar?"\u041D\u0435\u0439\u0442\u0440\u043E\u043D\u043D\u0430\u044F \u0437\u0432\u0435\u0437\u0434\u0430 (\u043F\u0443\u043B\u044C\u0441\u0430\u0440)":"\u041D\u0435\u0439\u0442\u0440\u043E\u043D\u043D\u0430\u044F \u0437\u0432\u0435\u0437\u0434\u0430"};case"blackhole":return{spec:"BH",cls:"\u0427\u0451\u0440\u043D\u0430\u044F \u0434\u044B\u0440\u0430"}}let t=pv(s.temp,s.lumClass),e=t[0],i;return s.stage==="rsg"?i="\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0441\u0432\u0435\u0440\u0445\u0433\u0438\u0433\u0430\u043D\u0442":s.stage==="bsg"?i="\u0413\u043E\u043B\u0443\u0431\u043E\u0439 \u0441\u0432\u0435\u0440\u0445\u0433\u0438\u0433\u0430\u043D\u0442":s.stage==="giant"?i=s.temp<4300?"\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0433\u0438\u0433\u0430\u043D\u0442":s.temp<5300?"\u041E\u0440\u0430\u043D\u0436\u0435\u0432\u044B\u0439 \u0433\u0438\u0433\u0430\u043D\u0442":"\u0416\u0451\u043B\u0442\u044B\u0439 \u0433\u0438\u0433\u0430\u043D\u0442":s.stage==="subgiant"?i="\u0421\u0443\u0431\u0433\u0438\u0433\u0430\u043D\u0442":i={O:"\u0413\u043E\u043B\u0443\u0431\u0430\u044F \u0437\u0432\u0435\u0437\u0434\u0430",B:"\u0411\u0435\u043B\u043E-\u0433\u043E\u043B\u0443\u0431\u0430\u044F \u0437\u0432\u0435\u0437\u0434\u0430",A:"\u0411\u0435\u043B\u0430\u044F \u0437\u0432\u0435\u0437\u0434\u0430",F:"\u0416\u0451\u043B\u0442\u043E-\u0431\u0435\u043B\u0430\u044F \u0437\u0432\u0435\u0437\u0434\u0430",G:"\u0416\u0451\u043B\u0442\u044B\u0439 \u043A\u0430\u0440\u043B\u0438\u043A",K:"\u041E\u0440\u0430\u043D\u0436\u0435\u0432\u044B\u0439 \u043A\u0430\u0440\u043B\u0438\u043A",M:"\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u043A\u0430\u0440\u043B\u0438\u043A"}[e],{spec:t,cls:i}}var wn=[.01,.04,.16,.63,2.5,10,40,160,640,2560,10240],Pe=wn.length+2,qr=Pe-1;function gv(s){if(s.kind==="blackhole"||s.kind==="neutron")return qr;let t=s.lum,e=0;for(;e<wn.length&&t>=wn[e];)e++;return e}var Dd={young:{ageMin:1e6,ageMax:6e8},disk:{ageMin:1e7,ageMax:1e10},old:{ageMin:7e9,ageMax:13e9}},xv=Object.keys(Dd),Xr=null;function Nd(){if(Xr)return Xr;Xr={};let s=6e4;for(let t of xv){let e=Dd[t],i=new xe(2748+t.length*7919),n=Array.from({length:Pe},()=>[]);for(let r=0;r<s;r++){let a=mv(i),o=Math.exp(i.range(Math.log(e.ageMin),Math.log(e.ageMax)))*.5+i.range(e.ageMin,e.ageMax)*.5,l=hh(a,o,i);n[gv(l)].push([a,o])}Xr[t]={frac:n.map(r=>r.length/s),bands:n}}return Xr}function Tn(s){return(Math.imul(s>>>0,2654435761)>>>0)%100<85}function Zn(s,t=.6){return 300*Math.sqrt(s)*t}var js=26e3,gl=55;function Ud(){let s=Ad(),t=Vi(s,js,-gl,0),e=new se().addBig(t.x*It,t.y*It,t.z*It),i=new Ks({id:"mw",code:"\u041C\u041F",name:"\u041C\u043B\u0435\u0447\u043D\u044B\u0439 \u041F\u0443\u0442\u044C",type:"spiral",seed:20250101,radius:52e3,Rd:9800,zd:1e3,arms:4,pitch:12.5*Math.PI/180,armSharp:4,armStrength:2,armPhase:0,bulgeR:3200,bulge:120,barLen:15e3,barAngle:28*Math.PI/180,n0:.004,sbh:415e4,center:e,rot:s,normAt:{x:-js,y:gl,z:0},cls:"\u0421\u043F\u0438\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u0433\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0430 \u0441 \u043F\u0435\u0440\u0435\u043C\u044B\u0447\u043A\u043E\u0439 (SBbc)"}),n=0,r=1;for(let a=0;a<64;a++){i.armPhase=a/64*Math.PI*2/i.arms;let o=i.armFactor(-js,0,js);Math.abs(o-.35)<Math.abs(r-.35)&&(r=o,n=i.armPhase)}return i.armPhase=n,i._norm=i.n0/i.densityRaw(-js,gl,0,!0),i.sunLocal={x:-js,y:gl,z:0},i}var vv=[["alcen_a","\u0410\u043B\u044C\u0444\u0430 \u0426\u0435\u043D\u0442\u0430\u0432\u0440\u0430 A",219.902,-60.834,4.37,"G2V",1.1,1.52,5790,1.22],["alcen_b","\u0410\u043B\u044C\u0444\u0430 \u0426\u0435\u043D\u0442\u0430\u0432\u0440\u0430 B",219.896,-60.837,4.37,"K1V",.91,.5,5260,.86],["proxima","\u041F\u0440\u043E\u043A\u0441\u0438\u043C\u0430 \u0426\u0435\u043D\u0442\u0430\u0432\u0440\u0430",217.429,-62.68,4.246,"M5.5V",.122,.0017,3042,.154],["barnard","\u0417\u0432\u0435\u0437\u0434\u0430 \u0411\u0430\u0440\u043D\u0430\u0440\u0434\u0430",269.452,4.693,5.96,"M4V",.16,.0035,3134,.196],["wolf359","\u0412\u043E\u043B\u044C\u0444 359",164.12,7.015,7.9,"M6V",.11,.0011,2800,.144],["lalande","\u041B\u0430\u043B\u0430\u043D\u0434 21185",165.836,35.97,8.3,"M2V",.39,.021,3550,.39],["sirius_a","\u0421\u0438\u0440\u0438\u0443\u0441 A",101.287,-16.716,8.6,"A1V",2.06,25.4,9940,1.71],["sirius_b","\u0421\u0438\u0440\u0438\u0443\u0441 B",101.29,-16.713,8.6,"DA2",1.02,.056,25e3,.0084,"whitedwarf"],["eps_eri","\u042D\u043F\u0441\u0438\u043B\u043E\u043D \u042D\u0440\u0438\u0434\u0430\u043D\u0430",53.233,-9.458,10.5,"K2V",.82,.34,5084,.735],["procyon","\u041F\u0440\u043E\u0446\u0438\u043E\u043D",114.825,5.225,11.46,"F5IV",1.5,6.93,6530,2.05],["tau_ceti","\u0422\u0430\u0443 \u041A\u0438\u0442\u0430",26.017,-15.937,11.9,"G8V",.78,.52,5344,.79],["altair","\u0410\u043B\u044C\u0442\u0430\u0438\u0440",297.696,8.868,16.7,"A7V",1.79,10.6,7700,1.8],["vega","\u0412\u0435\u0433\u0430",279.235,38.784,25,"A0V",2.14,40,9600,2.36],["fomalhaut","\u0424\u043E\u043C\u0430\u043B\u044C\u0433\u0430\u0443\u0442",344.413,-29.622,25.1,"A3V",1.92,16.6,8590,1.84],["pollux","\u041F\u043E\u043B\u043B\u0443\u043A\u0441",116.329,28.026,33.8,"K0III",1.91,32.7,4586,8.8],["arcturus","\u0410\u0440\u043A\u0442\u0443\u0440",213.915,19.182,36.7,"K1.5III",1.08,170,4286,25.4],["capella","\u041A\u0430\u043F\u0435\u043B\u043B\u0430",79.172,45.998,42.9,"G3III",2.6,79,4970,12],["aldebaran","\u0410\u043B\u044C\u0434\u0435\u0431\u0430\u0440\u0430\u043D",68.98,16.509,65,"K5III",1.16,439,3910,44],["regulus","\u0420\u0435\u0433\u0443\u043B",152.093,11.967,79,"B8IV",3.8,316,12460,4.35],["spica","\u0421\u043F\u0438\u043A\u0430",201.298,-11.161,250,"B1V",11.4,20500,25300,7.5],["canopus","\u041A\u0430\u043D\u043E\u043F\u0443\u0441",95.988,-52.696,310,"A9II",8,10700,7400,71],["polaris","\u041F\u043E\u043B\u044F\u0440\u043D\u0430\u044F",37.954,89.264,433,"F7Ib",5.4,1260,6015,37.5],["betelgeuse","\u0411\u0435\u0442\u0435\u043B\u044C\u0433\u0435\u0439\u0437\u0435",88.793,7.407,550,"M1Ia",16.5,1e5,3600,764],["antares","\u0410\u043D\u0442\u0430\u0440\u0435\u0441",247.352,-26.432,550,"M1.5Iab",12,75e3,3660,680],["rigel","\u0420\u0438\u0433\u0435\u043B\u044C",78.634,-8.202,860,"B8Ia",21,12e4,12100,79],["deneb","\u0414\u0435\u043D\u0435\u0431",310.358,45.28,2600,"A2Ia",19,196e3,8525,203],["cygx1","\u041B\u0435\u0431\u0435\u0434\u044C X-1",299.59,35.202,7200,"BH",21.2,0,0,0,"blackhole"],["sgra","\u0421\u0442\u0440\u0435\u043B\u0435\u0446 A*",266.417,-29.008,26e3,"BH",415e4,0,0,0,"blackhole"]];function Fd(s){let t=[];for(let e of vv){let[i,n,r,a,o,l,c,u,d,p,h]=e,g=an(r,a),x=g.x*o,f=g.y*o,m=g.z*o,_=h==="blackhole",S=h||"star",y=l.includes("III")?"III":l.includes("I")&&!l.includes("IV")?"I":"V",E={kind:S,mass:c,lum:u,radius:_?2*6674e-14*c*1989e27/299792458**2/ri:p,temp:d,stage:_?"bh":y==="I"?d<5e3?"rsg":"bsg":y==="III"?"giant":S==="whitedwarf"?"wd":"ms",lumClass:y,age:1e9},w={id:"real:"+i,name:n,code:l==="BH"?i==="sgra"?"Sgr A*":"Cyg X-1":n,gal:s,real:!0,wx:x,wy:f,wz:m,phys:E,spec:_?"BH":l,cls:_?i==="sgra"?"\u0421\u0432\u0435\u0440\u0445\u043C\u0430\u0441\u0441\u0438\u0432\u043D\u0430\u044F \u0447\u0451\u0440\u043D\u0430\u044F \u0434\u044B\u0440\u0430 \u0432 \u0446\u0435\u043D\u0442\u0440\u0435 \u0413\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0438":"\u0427\u0451\u0440\u043D\u0430\u044F \u0434\u044B\u0440\u0430 (\u0440\u0435\u043D\u0442\u0433\u0435\u043D\u043E\u0432\u0441\u043A\u0430\u044F \u0434\u0432\u043E\u0439\u043D\u0430\u044F)":null,col:_?fi(8e3):fi(d),vis:_?Zn(c):u,seed:_?_v(i):Od(i),band:-1};t.push(w)}return t}function _v(s){let t=Od(s);for(;!Tn(t);)t=t+1>>>0;return t}function Od(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}var zd=["","","\u043A","\u0442","\u0432","\u0441","\u043B","\u043C","\u043D","\u0440","\u0434","\u0437","\u0431","\u0433","\u0445","\u0444","\u0448","\u0442\u0440","\u043A\u0440","\u0441\u0442","\u0441\u0432","\u0434\u0436","\u0432\u043B","\u0433\u0440","\u0437\u0432","\u043F\u0440","\u0431\u0440"],yv=["\u0430","\u043E","\u0435","\u0438","\u0443","\u044F","\u044E","\u044D","\u044B","\u0430\u0439","\u0435\u0439","\u0430\u0443","\u0438\u044F","\u0435\u043E"],Mv=["","","","\u043D","\u0440","\u043B","\u0441","\u043C","\u0442","\u043A","\u0440\u043D","\u043D\u0442","\u0441\u0442","\u043A\u0441","\u0440\u0442","\u043B\u043C","\u043D\u0434"],Sv=["","\u0430","\u0438\u044F","\u043E\u043D","\u0443\u0441","\u0438\u0441","\u0435\u044F","\u0430\u0440","\u043E\u0440","\u0435\u043D","\u0443\u043C","\u0430\u043D","\u0438\u043D\u0430","\u0435\u043B\u044C","\u0430\u0434\u0430","\u043E\u0441","\u0438\u0440\u0430","\u0435\u0442"];function Yr(s,t=2,e=3){let i=new xe(s^5369127),n=i.int(t,e),r="";for(let a=0;a<n;a++){let o=i.pick(zd);a===0&&o===""&&i.chance(.5)&&(o=i.pick(zd.slice(2))),r+=o+i.pick(yv),a<n-1&&i.chance(.35)&&(r+=i.pick(Mv))}return r+=i.pick(Sv),r=r.replace(/([аоеиуяюэы])([аоеиуяюэы])([аоеиуяюэы])/g,"$1$2"),r.length<3&&(r+=i.pick(["\u0440\u0430","\u043E\u043D","\u0438\u0441"])),r.charAt(0).toUpperCase()+r.slice(1)}var bv=["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX"],Bd=s=>bv[s]||String(s+1),kd=s=>"bcdefghijklmnopqrstuvwxyz"[s]||String(s);function Hd(s){let t=s>>>0;return t%5===0?"\u0413\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0430 "+Yr(t^2465,2,3):null}var En=4e6,Vd=1592598566,An=Math.PI/180,wv=[["m31","\u0410\u043D\u0434\u0440\u043E\u043C\u0435\u0434\u0430 (M31)",10.6847,41.2687,2537e3,"spiral",11e4,77,38,14e7,{arms:2,pitch:9*An,Rd:17e3,bulgeR:6e3,bulge:160,armStrength:1.4,armSharp:3}],["m33","\u0422\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A (M33)",23.4621,30.6599,273e4,"spiral",3e4,54,23,3e3,{arms:2,pitch:22*An,Rd:6e3,bulgeR:800,bulge:20,armStrength:2.4,armSharp:2,youngBias:1.6}],["lmc","\u0411\u043E\u043B\u044C\u0448\u043E\u0435 \u041C\u0430\u0433\u0435\u043B\u043B\u0430\u043D\u043E\u0432\u043E \u041E\u0431\u043B\u0430\u043A\u043E",80.894,-69.756,163e3,"irregular",9e3,35,170,0,{barLen:4e3}],["smc","\u041C\u0430\u043B\u043E\u0435 \u041C\u0430\u0433\u0435\u043B\u043B\u0430\u043D\u043E\u0432\u043E \u041E\u0431\u043B\u0430\u043A\u043E",13.187,-72.829,2e5,"irregular",4500,60,45,0,{}],["m32","M32",10.674,40.865,249e4,"elliptical",4e3,0,0,25e5,{axes:[1,.85,.8]}],["m110","M110",10.092,41.685,269e4,"elliptical",9e3,0,0,0,{axes:[1,.6,.55]}],["m81","\u0413\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0430 \u0411\u043E\u0434\u0435 (M81)",148.888,69.065,118e5,"spiral",45e3,59,157,7e7,{arms:2,pitch:14*An,Rd:9e3,bulgeR:4e3,bulge:140,armSharp:3}],["m82","\u0421\u0438\u0433\u0430\u0440\u0430 (M82)",148.968,69.68,115e5,"irregular",2e4,82,65,3e7,{starburst:!0}],["m51","\u0412\u043E\u0434\u043E\u0432\u043E\u0440\u043E\u0442 (M51)",202.47,47.195,23e6,"spiral",38e3,20,163,1e6,{arms:2,pitch:18*An,Rd:8e3,bulgeR:2e3,bulge:80,armStrength:2.6,armSharp:2.5,youngBias:1.5}],["m104","\u0421\u043E\u043C\u0431\u0440\u0435\u0440\u043E (M104)",189.998,-11.623,311e5,"spiral",5e4,84,90,1e9,{arms:2,pitch:6*An,Rd:9e3,bulgeR:9e3,bulge:400,armStrength:.6,dust:2.5}],["m87","\u0414\u0435\u0432\u0430 A (M87)",187.706,12.391,535e5,"elliptical",12e4,0,0,65e8,{axes:[1,.92,.9]}],["m101","\u0412\u0435\u0440\u0442\u0443\u0448\u043A\u0430 (M101)",210.802,54.349,209e5,"spiral",85e3,18,39,1e6,{arms:4,pitch:20*An,Rd:14e3,bulgeR:2e3,bulge:40,armStrength:2.4,armSharp:2.5,youngBias:1.4}]];function dh(s,t){let e=Math.abs(s.x)<.9?{x:1,y:0,z:0}:{x:0,y:0,z:1};if(t){let o=t.range(0,Math.PI*2);e={x:Math.cos(o),y:t.range(-1,1),z:Math.sin(o)}}let i=e.x*s.x+e.y*s.y+e.z*s.z,n={x:e.x-i*s.x,y:e.y-i*s.y,z:e.z-i*s.z},r=Math.hypot(n.x,n.y,n.z);r<1e-6&&(n={x:s.y,y:-s.x,z:0},r=Math.hypot(n.x,n.y)||1),n.x/=r,n.y/=r,n.z/=r;let a={x:n.y*s.z-n.z*s.y,y:n.z*s.x-n.x*s.z,z:n.x*s.y-n.y*s.x};return[n.x,s.x,a.x,n.y,s.y,a.y,n.z,s.z,a.z]}function Gd(s,t,e,i){let n=an(s,t),r=an(s,Math.min(89.99,t+.05)),a={x:r.x-n.x,y:r.y-n.y,z:r.z-n.z},o=a.x*n.x+a.y*n.y+a.z*n.z;a={x:a.x-o*n.x,y:a.y-o*n.y,z:a.z-o*n.z};let l=Math.hypot(a.x,a.y,a.z)||1;a.x/=l,a.y/=l,a.z/=l;let c={x:a.y*n.z-a.z*n.y,y:a.z*n.x-a.x*n.z,z:a.x*n.y-a.y*n.x},u=i*An,d=e*An,p={x:-Math.sin(u)*a.x+Math.cos(u)*c.x,y:-Math.sin(u)*a.y+Math.cos(u)*c.y,z:-Math.sin(u)*a.z+Math.cos(u)*c.z},h={x:-Math.cos(d)*n.x+Math.sin(d)*p.x,y:-Math.cos(d)*n.y+Math.sin(d)*p.y,z:-Math.cos(d)*n.z+Math.sin(d)*p.z},g=Math.hypot(h.x,h.y,h.z)||1;return{x:h.x/g,y:h.y/g,z:h.z/g}}var Tv={spiral:"\u0421\u043F\u0438\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u0433\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0430",elliptical:"\u042D\u043B\u043B\u0438\u043F\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0433\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0430",irregular:"\u041D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0430\u044F \u0433\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0430"};function Ev(s,t){return s==="elliptical"?25e9*Math.pow(t/5e4,2.2):s==="irregular"?15e8*Math.pow(t/1e4,2):25e9*Math.pow(t/5e4,2)}function fh(s){let t={id:s.id,name:s.name,code:s.code||s.name,type:s.type,real:!!s.real,x:s.x,y:s.y,z:s.z,radius:s.radius,seed:s.seed>>>0,rot:s.rot,sbh:s.sbh||0,extra:s.extra||{},lum:s.lum||Ev(s.type,s.radius),cls:s.cls||Tv[s.type]};return t.col=t.type==="elliptical"?[1,.84,.66]:t.type==="irregular"?[.75,.83,1]:[.95,.9,.86],t}var xl=class{constructor(t){this.mw=t;let e=t.center.toLY({});this.mwDesc=fh({id:"mw",name:"\u041C\u043B\u0435\u0447\u043D\u044B\u0439 \u041F\u0443\u0442\u044C",code:"\u041C\u043B\u0435\u0447\u043D\u044B\u0439 \u041F\u0443\u0442\u044C",type:"spiral",real:!0,x:e.x,y:e.y,z:e.z,radius:t.radius,seed:t.seed,rot:t.rot,sbh:t.sbh,cls:t.cls}),this.mwDesc.model=t,this.real=[this.mwDesc];for(let i of wv){let[n,r,a,o,l,c,u,d,p,h,g]=i,x=an(a,o),f=dh(c==="elliptical"?Gd(a,o,60,p):Gd(a,o,d,p),null);this.real.push(fh({id:n,name:r,code:r,type:c,real:!0,x:x.x*l,y:x.y*l,z:x.z*l,radius:u,seed:$n(Vd,n),rot:f,sbh:h,extra:g}))}this.cells=new Map}cell(t,e,i){let n=t+","+e+","+i,r=this.cells.get(n);if(r)return r;r=[];let a=new xe($n(Vd,t,e,i)),o=a.poisson(1.6);for(let l=0;l<o;l++){let c=(t+a.next())*En,u=(e+a.next())*En,d=(i+a.next())*En,p=!1;for(let w of this.real){let v=w.id==="mw"||w.id==="m31"?32e5:6e5;if((c-w.x)**2+(u-w.y)**2+(d-w.z)**2<v*v){p=!0;break}}if(p)continue;let h=a.next(),g=h<.55?"spiral":h<.8?"elliptical":"irregular",x;g==="spiral"?x=a.range(15e3,9e4):g==="elliptical"?x=Math.exp(a.range(Math.log(5e3),Math.log(15e4))):x=a.range(3e3,18e3);let f={x:a.normal(),y:a.normal(),z:a.normal()},m=Math.hypot(f.x,f.y,f.z)||1,_=dh({x:f.x/m,y:f.y/m,z:f.z/m},a),S=a.u32(),y=`\u0411\u0417\u0413 ${((t&4095)*7919+(e&4095)*104729+(i&4095)*1299709+l*31)%9e5+1e5}`,E=g==="irregular"?0:Math.pow(10,a.range(5.5,7.5)+x/5e4*1.2);r.push(fh({id:`g:${t}:${e}:${i}:${l}`,name:Hd(S)||y,code:y,type:g,x:c,y:u,z:d,radius:x,seed:S,rot:_,sbh:E}))}if(this.cells.set(n,r),this.cells.size>2e4){let l=0;for(let c of this.cells.keys())if(this.cells.delete(c),++l>5e3)break}return r}around(t,e){let i=[],n=Math.floor((t.x-e)/En),r=Math.floor((t.x+e)/En),a=Math.floor((t.y-e)/En),o=Math.floor((t.y+e)/En),l=Math.floor((t.z-e)/En),c=Math.floor((t.z+e)/En),u=e*e;for(let d=n;d<=r;d++)for(let p=a;p<=o;p++)for(let h=l;h<=c;h++)for(let g of this.cell(d,p,h))(g.x-t.x)**2+(g.y-t.y)**2+(g.z-t.z)**2<u&&i.push(g);for(let d of this.real)(d.x-t.x)**2+(d.y-t.y)**2+(d.z-t.z)**2<u&&i.push(d);return i}byId(t){let e=this.real.find(n=>n.id===t);if(e)return e;let i=/^g:(-?\d+):(-?\d+):(-?\d+):(\d+)$/.exec(t);return i&&this.cell(+i[1],+i[2],+i[3]).find(n=>n.id===t)||null}model(t){if(t.model)return t.model;let e=t.extra||{},i=t.radius,n={id:t.id,code:t.code,name:t.name,type:t.type,seed:t.seed,radius:i,rot:t.rot,sbh:t.sbh,center:se.fromLY(t.x,t.y,t.z),cls:t.cls},r=new xe(t.seed^119);if(t.type==="spiral")Object.assign(n,{Rd:i*r.range(.16,.24),zd:Math.max(300,i*.02),arms:r.pick([2,2,3,4]),pitch:r.range(9,24)*An,armSharp:r.range(2,5),armStrength:r.range(1.2,2.6),armPhase:r.range(0,6.28),bulgeR:i*r.range(.03,.1),bulge:r.range(40,200),barLen:r.chance(.5)?i*r.range(.15,.3):0,barAngle:r.range(0,6.28),youngBias:r.range(.7,1.5),dust:r.range(.6,1.6)});else if(t.type==="elliptical"){let o=r.range(.55,1),l=o*r.range(.7,1);Object.assign(n,{bulgeR:i*.12,axes:[1,o,l],youngBias:.05})}else Object.assign(n,{youngBias:1.6,zd:i*.1});Object.assign(n,e),n.n0=t.type==="elliptical"?.003:t.type==="irregular"?.002:.004,n.normAt=t.type==="spiral"?{x:-i*.5,y:0,z:0}:{x:i*.25,y:0,z:0};let a=new Ks(n);if(t.type==="irregular"){let o=0;for(let l of a.blobs)o=Math.max(o,a.densityRaw(l.x,l.y,l.z));a._norm=a.n0/Math.max(o,1e-12),a.normAt=null}return a.desc=t,t.model=a,a}};var Av=`
in float lum; in vec3 gcol; in float grad; in float qd;
uniform vec3 uCam; uniform float uPx; uniform float uK;
out vec3 vCol; out float vI;
void main() {
  vec3 rel = position - uCam;
  float d = max(length(rel), 1.0);
  float rpx = grad / d * uPx;
  float s = clamp(rpx * 2.0, 1.5, 12.0);
  // \u043F\u043E\u043B\u043D\u044B\u0439 \u043F\u043E\u0442\u043E\u043A \u0440\u0430\u0441\u043F\u0440\u0435\u0434\u0435\u043B\u044F\u0435\u043C \u043F\u043E \u043F\u043B\u043E\u0449\u0430\u0434\u0438 \u043F\u044F\u0442\u043D\u0430
  float I = lum / (d * d) * uK / (s * s) * 2.0;
  I *= 1.0 - qd;
  vCol = gcol; vI = I;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(rel / d * 1000.0, 1.0);
  gl_PointSize = I < 2e-4 ? 0.0 : s;
}`,Rv=`
precision highp float;
in vec3 vCol; in float vI; out vec4 fragColor;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;
  fragColor = vec4(vCol * vI * exp(-r2 * 3.0) * 1.6, 1.0);
}`,Cv=`
out vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,Pv=`
precision highp float;
uniform sampler2D tImg; uniform float uI; uniform float uFade;
in vec2 vUv; out vec4 fragColor;
void main() {
  vec3 c = pow(texture(tImg, vUv).rgb, vec3(2.2));
  vec2 e = abs(vUv - 0.5) * 2.0;
  float edge = 1.0 - smoothstep(0.82, 1.0, max(e.x, e.y));
  fragColor = vec4(c * uI * uFade * edge, 1.0);
}`,vl=class{constructor(t=14){this.group=new Qe,this.pmat=new ne({vertexShader:Av,fragmentShader:Rv,glslVersion:ge,uniforms:{uCam:{value:new D},uPx:{value:256},uK:{value:1}},blending:Xe,depthTest:!1,depthWrite:!1,transparent:!0}),this.geo=new fe,this.points=new zi(this.geo,this.pmat),this.points.frustumCulled=!1,this.points.renderOrder=-95,this.group.add(this.points),this.list=[],this.origin={x:0,y:0,z:0},this.quads=[];let e=new vn(2,2);for(let i=0;i<t;i++){let n=new ne({vertexShader:Cv,fragmentShader:Pv,glslVersion:ge,uniforms:{tImg:{value:null},uI:{value:1},uFade:{value:1}},blending:Xe,depthTest:!1,depthWrite:!1,transparent:!0,side:di}),r=new me(e,n);r.frustumCulled=!1,r.renderOrder=-94,r.visible=!1,this.group.add(r),this.quads.push({mesh:r,mat:n,gal:null})}this.textures=new Map}setList(t,e){this.list=t,this.origin={x:e.x,y:e.y,z:e.z};let i=t.length,n=new Float32Array(i*3),r=new Float32Array(i),a=new Float32Array(i*3),o=new Float32Array(i),l=new Float32Array(i);for(let c=0;c<i;c++){let u=t[c];n[c*3]=u.x-e.x,n[c*3+1]=u.y-e.y,n[c*3+2]=u.z-e.z,r[c]=u.lum,o[c]=u.radius,a[c*3]=u.col[0],a[c*3+1]=u.col[1],a[c*3+2]=u.col[2]}this.geo.setAttribute("position",new Ht(n,3)),this.geo.setAttribute("lum",new Ht(r,1)),this.geo.setAttribute("gcol",new Ht(a,3)),this.geo.setAttribute("grad",new Ht(o,1)),this.qdAttr=new Ht(l,1),this.geo.setAttribute("qd",this.qdAttr),this.geo.setDrawRange(0,i);for(let c of this.quads)c.gal=null,c.mesh.visible=!1}hasTexture(t){return this.textures.has(t)}addTexture(t,e,i){let n=new Ji(e,i,i,Ye,qe);if(n.generateMipmaps=!0,n.minFilter=yi,n.magFilter=oe,n.wrapS=n.wrapT=ci,n.needsUpdate=!0,this.textures.set(t,{tex:n,last:performance.now()}),this.textures.size>40){let r=null,a=1/0;for(let[o,l]of this.textures)l.last<a&&!this.quads.some(c=>c.gal&&c.gal.id===o)&&(a=l.last,r=o);r&&(this.textures.get(r).tex.dispose(),this.textures.delete(r))}}update(t,e,i,n,r=null,a=0){let o=this.pmat.uniforms;o.uCam.value.set(t.x-this.origin.x,t.y-this.origin.y,t.z-this.origin.z),o.uPx.value=e,o.uK.value=i;let l=[];for(let p=0;p<this.list.length;p++){let h=this.list[p],g=Math.hypot(h.x-t.x,h.y-t.y,h.z-t.z),x=h.radius/g*e;x>2.5&&l.push([x,p,g])}l.sort((p,h)=>h[0]-p[0]);let c=[];if(r&&a>.01){let p=Math.hypot(r.x-t.x,r.y-t.y,r.z-t.z);l.unshift([1e9,-1,p,r,a])}let u=this.qdAttr?this.qdAttr.array:null;u&&u.fill(0);let d=0;for(let[p,h,g,x,f]of l){let m=x||this.list[h],_=this.textures.get(m.id);if(!_){c.push(m);continue}if(d>=this.quads.length)break;_.last=performance.now();let S=this.quads[d++];S.gal=m,S.mat.uniforms.tImg.value=_.tex;let y=x?f:Math.min(1,(p-2.5)/3);S.mat.uniforms.uFade.value=y,S.mat.uniforms.uI.value=n,u&&h>=0&&(u[h]=y);let E=Math.min(1,1e6/g),w=(m.x-t.x)*E,v=(m.y-t.y)*E,T=(m.z-t.z)*E,P=S.mesh;P.position.set(w,v,T);let R=m.radius*1.3*E;P.scale.set(R,R,R);let L=m.rot;m.type==="elliptical"?P.quaternion.setFromRotationMatrix(ph.lookAt(Iv.set(w,v,T),Lv.set(0,0,0),Dv.set(0,1,0))):(ph.set(L[0],L[2],-L[1],0,L[3],L[5],-L[4],0,L[6],L[8],-L[7],0,0,0,0,1),P.quaternion.setFromRotationMatrix(ph)),P.visible=!0}for(;d<this.quads.length;d++)this.quads[d].mesh.visible=!1,this.quads[d].gal=null;return this.qdAttr&&(this.qdAttr.needsUpdate=!0),c}},ph=new Bt,Iv=new D,Lv=new D,Dv=new D;var Nv={emission:"\u042D\u043C\u0438\u0441\u0441\u0438\u043E\u043D\u043D\u0430\u044F \u0442\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u044C (\u043E\u0431\u043B\u0430\u0441\u0442\u044C H II)",reflection:"\u041E\u0442\u0440\u0430\u0436\u0430\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0442\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u044C",dark:"\u0422\u0451\u043C\u043D\u0430\u044F \u0442\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u044C",planetary:"\u041F\u043B\u0430\u043D\u0435\u0442\u0430\u0440\u043D\u0430\u044F \u0442\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u044C",snr:"\u041E\u0441\u0442\u0430\u0442\u043E\u043A \u0441\u0432\u0435\u0440\u0445\u043D\u043E\u0432\u043E\u0439"},Uv=[["m42","\u0422\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u044C \u041E\u0440\u0438\u043E\u043D\u0430 (M42)",83.822,-5.391,1344,"emission",12],["m8","\u041B\u0430\u0433\u0443\u043D\u0430 (M8)",270.92,-24.38,4100,"emission",50],["m16","\u0422\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u044C \u041E\u0440\u0451\u043B (M16)",274.7,-13.8,5700,"emission",35],["carina","\u0422\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u044C \u041A\u0438\u043B\u044F",161.265,-59.867,7500,"emission",120],["m1","\u041A\u0440\u0430\u0431\u043E\u0432\u0438\u0434\u043D\u0430\u044F \u0442\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u044C (M1)",83.633,22.0145,6500,"snr",5.5],["m57","\u0422\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u044C \u041A\u043E\u043B\u044C\u0446\u043E (M57)",283.396,33.029,2283,"planetary",.65],["m27","\u0413\u0430\u043D\u0442\u0435\u043B\u044C (M27)",299.9,22.72,1360,"planetary",1.4],["helix","\u0422\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u044C \u0423\u043B\u0438\u0442\u043A\u0430",337.41,-20.84,655,"planetary",1.4],["b33","\u041A\u043E\u043D\u0441\u043A\u0430\u044F \u0413\u043E\u043B\u043E\u0432\u0430",85.245,-2.458,1375,"dark",3.5],["pleiades","\u0422\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u044C \u041F\u043B\u0435\u044F\u0434",56.75,24.117,444,"reflection",7],["veil","\u0422\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u044C \u0412\u0443\u0430\u043B\u044C",312.75,30.7,2400,"snr",55]],ei=2500;function Wd(s){let t={...s};t.cls=Nv[t.type];let e=new xe(t.seed^15420),i=e.range(0,Math.PI*2),n=Math.acos(e.range(-1,1)),r=e.range(0,Math.PI*2),a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),u=Math.cos(r),d=Math.sin(r);return t.rot=[a*u-o*l*d,-a*d-o*l*u,o*c,o*u+a*l*d,-o*d+a*l*u,-a*c,c*d,c*u,l],t.shape=e.next(),t}function Fv(s,t,e){let i=0,n=1,r=0;Math.abs(t)>.9&&(i=1,n=0);let a=n*e-r*t,o=r*s-i*e,l=i*t-n*s,c=Math.hypot(a,o,l);a/=c,o/=c,l/=c;let u=t*l-e*o,d=e*a-s*l,p=s*o-t*a;return[a,u,s,o,d,t,l,p,e]}var _l=class{constructor(){this.real=[];for(let[t,e,i,n,r,a,o]of Uv){let l=an(i,n),c=Wd({id:"n:"+t,name:e,type:a,x:l.x*r,y:l.y*r,z:l.z*r,radius:o,seed:$n("neb",t),real:!0,galId:"mw"});a==="dark"&&(c.rot=Fv(-l.x,-l.y,-l.z)),this.real.push(c)}this.cells=new Map,this.gal=null,this.list=[],this.at=null}setGalaxy(t){t!==this.gal&&(this.gal=t,this.cells.clear(),this.at=null,this.list=[])}_cell(t,e,i){let n=t+","+e+","+i,r=this.cells.get(n);if(r)return r;r=[];let a=this.gal,o=(t+.5)*ei,l=(e+.5)*ei,c=(i+.5)*ei,u=a.density(o,l,c),d=a.pop.y,p=ei*ei*ei,h=u*d*p*32e-8,g=u*p*8e-9,x=Math.min(8,h+g),f=h/Math.max(1e-12,h+g),m=new xe($n(a.seed,"neb",t,e,i)),_=m.poisson(x),S=a.centerLY||(a.centerLY=a.center.toLY({}));for(let y=0;y<_;y++){let E=(t+m.next())*ei,w=(e+.5)*ei+m.normal()*Math.min(ei*.3,(a.zd||1e3)*.4),v=(i+m.next())*ei,T=m.next(),P;m.next()<f?P=T<.65?"emission":T<.85?"reflection":"dark":P=T<.75?"planetary":"snr";let R=P==="emission"?m.range(15,140):P==="reflection"?m.range(3,14):P==="dark"?m.range(4,35):P==="planetary"?m.range(.3,2):m.range(4,50),L=Vi(a.rot,E,w,v),N=m.u32(),G=(P==="emission"||P==="snr")&&N%3===0?`\u0422\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u044C ${Yr(N,2,3)}`:`${P==="planetary"?"\u041F\u0422":P==="snr"?"\u041E\u0421\u041D":"\u0422\u041C"} ${N%9e4+1e4}`;r.push(Wd({id:`n:${a.id}:${t}:${e}:${i}:${y}`,name:G,type:P,x:S.x+L.x,y:S.y+L.y,z:S.z+L.z,lx:E,ly:w,lz:v,radius:R,seed:N,galId:a.id}))}return this.cells.set(n,r),this.cells.size>4e3&&this.cells.clear(),r}update(t,e,i=6e3){if(!this.gal)return this.list=[],this.list;if(this.at&&Math.hypot(t.x-this.at.x,t.y-this.at.y,t.z-this.at.z)<300)return this.list;this.at={...t};let n=[],r=Math.floor((t.x-i)/ei),a=Math.floor((t.x+i)/ei),o=Math.floor((t.y-i)/ei),l=Math.floor((t.y+i)/ei),c=Math.floor((t.z-i)/ei),u=Math.floor((t.z+i)/ei);for(let d=r;d<=a;d++)for(let p=o;p<=l;p++)for(let h=c;h<=u;h++)for(let g of this._cell(d,p,h))Math.hypot(g.lx-t.x,g.ly-t.y,g.lz-t.z)<i&&n.push(g);if(this.gal.id==="mw"){let d=this.gal.sunLocal,p=n.filter(h=>Math.hypot(h.lx-d.x,h.ly-d.y,h.lz-d.z)>1500);for(let h of this.real)Math.hypot(h.x-e.x,h.y-e.y,h.z-e.z)<i*1.5&&p.push(h);this.list=p}else this.list=n;return this.list}nearest(t){let e=null,i=1/0;for(let n of this.list){let r=Math.hypot(n.x-t.x,n.y-t.y,n.z-t.z)-n.radius;r<i&&(i=r,e=n)}return e}};var Qs=1e6,Ov={emission:0,reflection:1,dark:2,planetary:3,snr:4},zv=`
uniform vec3 uCamL;
out vec3 vL;
void main() {
  vL = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Bv=`
precision highp float;
uniform vec3 uCamL; uniform float uType; uniform float uSeed; uniform float uShape; uniform float uI; uniform int uSteps; uniform int uOct;
in vec3 vL; out vec4 fragColor;
${tn}
float ridged(vec3 p, int oct) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 6; i++) { if (i >= oct) break; s += a * (1.0 - abs(gnoise(p))); p = p * 2.07 + vec3(3.1, 1.7, -2.3); a *= 0.5; }
  return s;
}
// x \u2014 \u0438\u0437\u043B\u0443\u0447\u0430\u044E\u0449\u0430\u044F \u043F\u043B\u043E\u0442\u043D\u043E\u0441\u0442\u044C, y \u2014 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440 \u0446\u0432\u0435\u0442\u0430, z \u2014 \u043F\u043E\u0433\u043B\u043E\u0449\u0430\u044E\u0449\u0430\u044F \u043F\u043B\u043E\u0442\u043D\u043E\u0441\u0442\u044C (\u043F\u044B\u043B\u044C)
vec3 field(vec3 p) {
  vec3 q = p * 2.2 + vec3(uSeed);
  float r = length(p);
  if (uType < 0.5) {
    // \u044D\u043C\u0438\u0441\u0441\u0438\u043E\u043D\u043D\u0430\u044F: \u043A\u043B\u043E\u0447\u043A\u043E\u0432\u0430\u0442\u043E\u0435 \u043E\u0431\u043B\u0430\u043A\u043E \u0441 \u043F\u043E\u043B\u043E\u0441\u0442\u044C\u044E \u043E\u0442 \u0433\u043E\u0440\u044F\u0447\u0438\u0445 \u0437\u0432\u0451\u0437\u0434
    float n = fbm3(q + 0.6 * vec3(gnoise(q * 0.7), gnoise(q * 0.7 + 4.0), 0.0), uOct);
    float cav = smoothstep(0.15, 0.45, r) * (0.6 + 0.4 * uShape);
    float d = max(0.0, n * 0.9 + 0.42 - r * 0.75) * cav * smoothstep(1.0, 0.75, r);
    d = d * d * 3.5;
    return vec3(d, smoothstep(0.2, 0.7, r + n * 0.4), d * 1.2);
  } else if (uType < 1.5) {
    float n = fbm3(q * 1.3, uOct);
    float d = max(0.0, n * 0.8 + 0.4 - r * 0.8) * smoothstep(1.0, 0.6, r);
    d = d * d * 3.0;
    return vec3(d, r, d * 0.35);
  } else if (uType < 2.5) {
    // \u0442\u0451\u043C\u043D\u0430\u044F: \u043F\u044B\u043B\u0435\u0432\u043E\u0435 \u043E\u0431\u043B\u0430\u043A\u043E (+z, \u043A \u043D\u0430\u0431\u043B\u044E\u0434\u0430\u0442\u0435\u043B\u044E) \u043F\u0435\u0440\u0435\u0434 \u0441\u0432\u0435\u0442\u044F\u0449\u0438\u043C\u0441\u044F \u0441\u043B\u043E\u0435\u043C \u0432\u043E\u0434\u043E\u0440\u043E\u0434\u0430 (\u2212z) \u2014 \u0441\u0438\u043B\u0443\u044D\u0442 \u0441 \u044F\u0440\u043A\u0438\u043C \u043A\u0440\u0430\u0435\u043C
    float n = fbm3(q * 1.1, uOct);
    float edge = -0.05 + 0.25 * fbm3(vec3(p.x * 2.5, uSeed, 1.0), 3);
    float head = exp(-dot(p.xy - vec2(0.12, edge + 0.12), p.xy - vec2(0.12, edge + 0.12)) / 0.012);
    float dy = p.y - edge;
    float slab = smoothstep(0.28, 0.06, abs(p.z - 0.12)) * smoothstep(0.95, 0.6, length(p.xy));
    float dust = (smoothstep(0.03, -0.06, dy) + head) * slab * (0.6 + 0.8 * n) * 16.0;
    float back = smoothstep(-0.95, -0.55, p.z) * smoothstep(0.0, -0.25, p.z);
    float glow = back * smoothstep(1.0, 0.45, length(p.xy)) * (0.35 + 0.35 * fbm3(q * 0.8 + 7.0, 3));
    glow += exp(-dy * dy / 0.0015) * slab * 0.9;
    return vec3(max(glow, 0.0), r, max(dust, 0.0));
  } else if (uType < 3.5) {
    // \u043F\u043B\u0430\u043D\u0435\u0442\u0430\u0440\u043D\u0430\u044F: \u0442\u043E\u043D\u043A\u0430\u044F \u043E\u0431\u043E\u043B\u043E\u0447\u043A\u0430 (\u043B\u0438\u043C\u0431 \u044F\u0440\u0447\u0435 \u0446\u0435\u043D\u0442\u0440\u0430), \u0443 \u0447\u0430\u0441\u0442\u0438 \u2014 \u0431\u0438\u043F\u043E\u043B\u044F\u0440\u043D\u0430\u044F
    vec3 s = p;
    if (uShape > 0.5) s.y *= mix(0.55, 0.35, uShape);
    float rs = length(s);
    float n = fbm3(q * 2.0, uOct);
    float rad = rs - n * 0.08;
    float shell = exp(-pow((rad - 0.6) / 0.09, 2.0));
    float inner = (1.0 - smoothstep(0.3, 0.6, rad)) * 0.18;
    float halo = exp(-pow((rs - 0.9) / 0.07, 2.0)) * 0.1;
    float e = shell * (0.7 + 0.5 * n) + inner + halo;
    return vec3(e, rad, e * 0.3);
  }
  // \u043E\u0441\u0442\u0430\u0442\u043E\u043A \u0441\u0432\u0435\u0440\u0445\u043D\u043E\u0432\u043E\u0439: \u0442\u043E\u043D\u043A\u0438\u0435 \u0432\u043E\u043B\u043E\u043A\u043D\u0430 \u0438 \u0433\u043E\u043B\u0443\u0431\u043E\u0435 \u0441\u0438\u043D\u0445\u0440\u043E\u0442\u0440\u043E\u043D\u043D\u043E\u0435 \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u0435 \u0432\u043D\u0443\u0442\u0440\u0438
  float rr = ridged(q * 1.6, uOct);
  float shell = smoothstep(0.3, 0.8, r) * smoothstep(1.0, 0.86, r);
  float fil = pow(max(rr - 0.62, 0.0) * 3.5, 3.0) * shell * 5.0;
  float inner = (1.0 - smoothstep(0.0, 0.7, r)) * 0.22 * (0.5 + 0.5 * fbm3(q * 3.0, 3));
  return vec3(fil + inner, fil / (fil + inner + 1e-4), (fil + inner) * 0.3);
}
vec3 emitCol(float c, float r) {
  if (uType < 0.5) return mix(vec3(0.28, 0.95, 0.85), vec3(1.0, 0.22, 0.32), c) * (1.0 + 0.6 * (1.0 - c));
  if (uType < 1.5) return vec3(0.42, 0.6, 1.0) * (1.4 - r);
  if (uType < 2.5) return vec3(1.0, 0.22, 0.28) * 0.45;
  if (uType < 3.5) return mix(vec3(0.2, 0.9, 0.75), vec3(1.0, 0.25, 0.3), smoothstep(0.5, 0.68, c));
  return mix(vec3(0.45, 0.6, 1.0), vec3(1.0, 0.5, 0.25), c);
}
vec2 sph(vec3 o, vec3 d) {
  float b = dot(o, d), c = dot(o, o) - 1.0, h = b * b - c;
  if (h < 0.0) return vec2(1.0, -1.0);
  h = sqrt(h);
  return vec2(-b - h, -b + h);
}
void main() {
  vec3 o = uCamL;
  vec3 d = normalize(vL - o);
  vec2 t = sph(o, d);
  t.x = max(t.x, 0.0);
  if (t.y <= t.x) discard;
  int N = uSteps;
  float dt = (t.y - t.x) / float(N);
  // \u0441\u0434\u0432\u0438\u0433 \u0432\u044B\u0431\u043E\u0440\u043A\u0438 \u043F\u0440\u043E\u0442\u0438\u0432 \u043F\u043E\u043B\u043E\u0441
  float jit = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  vec3 col = vec3(0.0);
  float T = 1.0;
  for (int i = 0; i < 96; i++) {
    if (i >= N) break;
    vec3 p = o + d * (t.x + (float(i) + jit) * dt);
    vec3 f = field(p);
    if (f.x + f.z > 0.002) {
      float r = length(p);
      // \u043F\u044B\u043B\u0435\u0432\u044B\u0435 \u043F\u0440\u043E\u0436\u0438\u043B\u043A\u0438 \u0432 \u044D\u043C\u0438\u0441\u0441\u0438\u043E\u043D\u043D\u044B\u0445 \u0442\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u044F\u0445
      float dust = uType < 0.5 && f.x > 0.02 ? smoothstep(0.55, 0.8, fbm3(p * 5.0 + vec3(uSeed * 1.3), 3)) * 7.5 * f.x : 0.0;
      col += T * emitCol(f.y, r) * f.x * dt;
      T *= exp(-(f.z + dust) * dt);
      if (T < 0.01) break;
    }
  }
  fragColor = vec4(col * uI, 1.0 - T);
}`,yl=class{constructor(t,e=8){this.max=e,this.items=[];let i=new kn(2,2,2);for(let n=0;n<e;n++){let r=new ne({vertexShader:zv,fragmentShader:Bv,glslVersion:ge,uniforms:{uCamL:{value:new D},uType:{value:0},uSeed:{value:0},uShape:{value:0},uI:{value:1},uSteps:{value:32},uOct:{value:4}},side:We,depthTest:!1,depthWrite:!1,transparent:!0,blending:Ws,blendSrc:fo,blendDst:rs,blendEquation:ki}),a=new me(i,r);a.frustumCulled=!1,a.renderOrder=-40,a.visible=!1,t.add(a),this.items.push({mesh:a,mat:r,neb:null})}}update(t,e,i,n,r,a){let o=[];for(let c of t){let u=Math.hypot(c.x-e.x,c.y-e.y,c.z-e.z),d=u>c.radius?c.radius/u*i:1e9;d>2&&o.push([d,c,u])}o.sort((c,u)=>u[0]-c[0]);let l=0;for(let[c,u,d]of o){if(l>=this.max)break;let p=this.items[l++],h=p.mesh;p.neb=u;let g=u.radius;h.position.set((u.x-e.x)*Qs,(u.y-e.y)*Qs,(u.z-e.z)*Qs),h.scale.set(g*Qs,g*Qs,g*Qs);let x=u.rot;Xd.set(x[0],x[1],x[2],0,x[3],x[4],x[5],0,x[6],x[7],x[8],0,0,0,0,1),h.quaternion.setFromRotationMatrix(Xd);let f=(e.x-u.x)/g,m=(e.y-u.y)/g,_=(e.z-u.z)/g,S=p.mat.uniforms;S.uCamL.value.set(x[0]*f+x[3]*m+x[6]*_,x[1]*f+x[4]*m+x[7]*_,x[2]*f+x[5]*m+x[8]*_),S.uType.value=Ov[u.type]??0,S.uSeed.value=u.seed%1e3*.137,S.uShape.value=u.shape;let y=Math.min(1,(c-2)/4);S.uI.value=n*y*(u.type==="planetary"?.35:u.type==="snr"?.12:1),S.uSteps.value=c<40?Math.max(12,r>>1):r,S.uOct.value=c<40?Math.max(2,a-1):a,h.visible=!0}for(;l<this.max;l++)this.items[l].mesh.visible=!1,this.items[l].neb=null}hideAll(){for(let t of this.items)t.mesh.visible=!1,t.neb=null}},Xd=new Bt;var qd=9e4,Yd=2500,$r=[];for(let s=0;s<Pe;s++)s===qr?$r.push(0):s===0?$r.push(.004):s>wn.length-1?$r.push(wn[wn.length-1]*3):$r.push(Math.sqrt(wn[s-1]*wn[s]));var Ml=class{constructor(){this.gal=null,this.cache=new Map,this.active=[],this.version=0,this.centers=new Array(Pe).fill(null),this.radCells=new Array(Pe).fill(0),this.extra=[],this.cap=900,this.visScale=1,this.exclude=[],this.pools=Nd(),this.cellSize=[],this.baseD=[];for(let t=0;t<Pe;t++){let e=t===qr?250:Math.max(30,70*Math.sqrt($r[t]));e=Math.min(e,1600),this.baseD.push(e),this.cellSize.push(Math.max(10,Math.round(e/3)))}}setGalaxy(t,e=[],i=[]){this.gal!==t&&(this.gal=t,this.cache.clear(),this.extra=e,this.exclude=i,this.centers.fill(null),this.active=[],this.version++)}setQuality(t){this.visScale=t,this.cap=300+900*t,this.centers.fill(null)}bandRadius(t,e){let i=this.baseD[t]*(t<=3?1:Math.sqrt(this.visScale));return t!==qr&&(i=Math.min(i,this.cap)),Math.max(i/e,this.cellSize[t]*.8)}update(t){if(!this.gal)return!1;let e=this.gal.density(t.x,t.y,t.z),i=Math.cbrt(Math.max(1,e/.004));this._budgetRadii(t,i);let n=!1;for(let o=0;o<Pe;o++){let l=this.cellSize[o],c=Math.floor(t.x/l),u=Math.floor(t.y/l),d=Math.floor(t.z/l),p=Math.ceil(this.bandR[o]/l),h=this.centers[o];(!h||h[0]!==c||h[1]!==u||h[2]!==d||this.radCells[o]!==p)&&(this.centers[o]=[c,u,d],this.radCells[o]=p,n=!0)}let r=1/0;for(let o=0;o<Pe;o++)this.filtered[o]&&(r=Math.min(r,this.bandR[o]));let a=this._lastCam;return r<1/0&&a&&Math.hypot(t.x-a.x,t.y-a.y,t.z-a.z)>r*.25&&(n=!0),n&&(this._rebuild(t,i),this._lastCam={x:t.x,y:t.y,z:t.z}),n}_budgetRadii(t,e){let i=this.gal,n=i.density(t.x,t.y,t.z),r=i.pop,a=this.pools,o=[],l=[],c=[],u=0;for(let g=0;g<Pe;g++){let x=a.young.frac[g]*r.y+a.disk.frac[g]*r.d+a.old.frac[g]*r.o,f=this.cellSize[g],m=Math.min(n*x,Yd/(f*f*f)),_=this.bandRadius(g,e);o.push(_),l.push(m);let S=m*4.19*Math.pow(_+f*.5,3);c.push(S),u+=S}if(this.bandR=this.bandR||new Array(Pe),this.filtered=this.filtered||new Array(Pe),u<=qd){for(let g=0;g<Pe;g++)this.bandR[g]=o[g],this.filtered[g]=!1;return}let d=c.slice().sort((g,x)=>g-x),p=qd,h=0;for(let g=0;g<d.length;g++){let x=d.length-g;if(d[g]*x<=p)p-=d[g];else{h=p/x;break}}for(let g=0;g<Pe;g++)h>0&&c[g]>h?(this.bandR[g]=Math.max(.5,Math.cbrt(h/(l[g]*4.19))),this.filtered[g]=!0):(this.bandR[g]=o[g],this.filtered[g]=!1)}_rebuild(t,e){let i=[],n=new Set;for(let r=0;r<Pe;r++){let a=this.cellSize[r],[o,l,c]=this.centers[r],u=this.radCells[r],d=this.bandR[r],p=(d+a)*(d+a),h=this.filtered[r],g=d*d;for(let x=o-u;x<=o+u;x++)for(let f=l-u;f<=l+u;f++)for(let m=c-u;m<=c+u;m++){let _=(x+.5)*a-t.x,S=(f+.5)*a-t.y,y=(m+.5)*a-t.z;if(_*_+S*S+y*y>p)continue;let E=r+"|"+x+"|"+f+"|"+m;n.add(E);let w=this.cache.get(E);if(w||(w=this.genCell(r,x,f,m),this.cache.set(E,w)),h)for(let v of w){let T=v.lx-t.x,P=v.ly-t.y,R=v.lz-t.z;T*T+P*P+R*R<=g&&i.push(v)}else for(let v of w)i.push(v)}}if(this.cache.size>n.size*2+5e3)for(let r of this.cache.keys())n.has(r)||this.cache.delete(r);for(let r of this.extra)i.push(r);this.active=i,this.version++}genCell(t,e,i,n){let r=this.gal,a=this.cellSize[t],o=(e+.5)*a,l=(i+.5)*a,c=(n+.5)*a,u=r.density(o,l,c),d=r.pop,p=this.pools,h=p.young.frac[t]*d.y,g=p.disk.frac[t]*d.d,x=p.old.frac[t]*d.o,f=u*a*a*a*(h+g+x);if(f<1e-7)return $d;let m=new xe($n(r.seed,t,e,i,n)),_=Math.min(Yd,m.poisson(f));if(!_)return $d;let S=[],y=h+g+x;for(let E=0;E<_;E++){let w=(e+m.next())*a,v=(i+m.next())*a,T=(n+m.next())*a,P=m.next()*y,R=P<h?"young":P<h+g?"disk":"old",L=p[R].bands[t];if(!L.length)continue;let N=L[Math.floor(m.next()*L.length)],G=N[0]*(1+(m.next()-.5)*.04),C=N[1]*(1+(m.next()-.5)*.1),z=!1;for(let k of this.exclude){let O=w-k.x,Q=v-k.y,W=T-k.z;if(O*O+Q*Q+W*W<k.r*k.r){z=!0;break}}z||S.push(this._makeRecord(t,e,i,n,E,w,v,T,G,C,m.u32()))}return S}_makeRecord(t,e,i,n,r,a,o,l,c,u,d){let p=this.gal,h=hh(c,u,new xe(d));h.age=u;let g=Vi(p.rot,a,o,l),x=p.centerLY||(p.centerLY=p.center.toLY({}));return{id:`${p.id}|${t}|${e}|${i}|${n}|${r}`,gal:p,band:t,lx:a,ly:o,lz:l,wx:x.x+g.x,wy:x.y+g.y,wz:x.z+g.z,phys:h,seed:d,col:h.kind==="blackhole"?Tn(d)?fi(8e3):[0,0,0]:fi(h.temp),vis:h.kind==="blackhole"?Tn(d)?Zn(h.mass):0:h.lum,_name:null,code:`${p.code} ${t}:${e}:${i}:${n}:${r}`}}byId(t){if(t.startsWith("real:"))return this.extra.find(l=>l.id===t)||null;let e=t.split("|");if(e.length!==6||!this.gal||e[0]!==this.gal.id)return null;let[i,n,r,a,o]=e.slice(1).map(Number);return this.cellStar(i,n,r,a,o)}cellStar(t,e,i,n,r){if(!(t>=0&&t<Pe))return null;let a=t+"|"+e+"|"+i+"|"+n,o=this.cache.get(a);return o||(o=this.genCell(t,e,i,n),this.cache.set(a,o)),o.find(l=>l.id.endsWith(`|${r}`))||null}byCode(t){let e=t.trim().match(/^(\S+)\s+(\d+):(-?\d+):(-?\d+):(-?\d+):(\d+)$/);return!e||!this.gal||e[1].toUpperCase()!==this.gal.code.toUpperCase()?null:this.cellStar(+e[2],+e[3],+e[4],+e[5],+e[6])}findNearest(t,e,i=3e3,n=6e4){let r=null,a=1/0;for(let l of this.active){if(!e(l))continue;let c=Math.hypot(l.wx-t.wx,l.wy-t.wy,l.wz-t.wz);c>.001&&c<a&&(a=c,r=l)}if(r)return r;let o=0;for(let l=Pe-1;l>=0;l--){let c=this.cellSize[l],u=Math.floor(t.x/c),d=Math.floor(t.y/c),p=Math.floor(t.z/c),h=Math.min(Math.ceil(i/c),40);for(let g=0;g<=h&&o<n;g++){for(let x=-g;x<=g;x++)for(let f=-g;f<=g;f++)for(let m=-g;m<=g;m++){if(Math.max(Math.abs(x),Math.abs(f),Math.abs(m))!==g)continue;o++;let _=this.genCell(l,u+x,d+f,p+m);for(let S of _){if(!e(S))continue;let y=Math.hypot(S.lx-t.x,S.ly-t.y,S.lz-t.z);y<a&&(a=y,r=S)}}if(r&&a<(g-1)*c)break}}return r}},$d=[];function ai(s){return s._name?s._name:s.real?s._name=s.name:(s._name=Yr(s.seed),s._name)}function gs(s){if(s._info)return s._info;let t=s.real&&s.spec?{spec:s.spec,cls:s.cls||uh(s.phys).cls}:uh(s.phys);return s._info=t,t}function tr(s){return s._upos||(s._upos=se.fromLY(s.wx,s.wy,s.wz)),s._upos}var Zd=Math.PI*2,kv=0,Wi=class{constructor(t){this.id=t.id||`b${++kv}`,this.name=t.name,this.kind=t.kind,this.cls=t.cls||"",this.mass=t.mass,this.radius=t.radius,this.orbit=t.orbit||null,this.parent=null,this.children=[],this.system=null;let e=t.rot||{};this.rotPeriod=e.period||86400,this.pole=e.pole||{x:0,y:1,z:0},this.W0=e.W0||0,this.locked=!!e.locked,this.poleM=us(this.pole.x,this.pole.y,this.pole.z),this.star=t.star||null,this.surf=t.surf||null,this.atmo=t.atmo||null,this.clouds=t.clouds||null,this.rings=t.rings||null,this.phys=t.phys||{},this.seed=t.seed>>>0||1,this.rel={x:0,y:0,z:0},this.orient=new Array(9).fill(0),this.real=!!t.real}add(t){return t.parent=this,this.children.push(t),t}get gravity(){return bi*this.mass/(this.radius*this.radius)}get escapeV(){return Math.sqrt(2*bi*this.mass/this.radius)}hillRadius(){return!this.parent||!this.orbit?1/0:this.orbit.a*(1-this.orbit.e)*Math.cbrt(this.mass/(3*this.parent.mass))}influence(){let t=this.hillRadius();return Math.min(isFinite(t)?t*.6:1/0,this.radius*80)}updateOrient(t){let e;if(this.locked&&this.parent){let u=this.rel,d=this.parent.rel,p=d.x-u.x,h=d.y-u.y,g=d.z-u.z,x=this.poleM,f=x[0],m=x[3],_=x[6],S=x[2],y=x[5],E=x[8],w=p*f+h*m+g*_,v=p*S+h*y+g*E;e=Math.atan2(-v,w)}else e=this.W0+Zd*(t/this.rotPeriod),e=e%Zd;let i=this.poleM,n=Math.cos(e),r=Math.sin(e),a=[n*i[0]-r*i[2],n*i[3]-r*i[5],n*i[6]-r*i[8]],o=[i[1],i[4],i[7]],l=[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],c=this.orient;c[0]=a[0],c[1]=o[0],c[2]=l[0],c[3]=a[1],c[4]=o[1],c[5]=l[1],c[6]=a[2],c[7]=o[2],c[8]=l[2]}upos(t=new se){return t.copy(this.system.origin).add(this.rel.x,this.rel.y,this.rel.z)}isStarLike(){return this.kind==="star"||this.kind==="whitedwarf"||this.kind==="neutron"||this.kind==="blackhole"}hasSurface(){return this.surf&&this.surf.kind==="terrain"}},er=class{constructor(t){this.id=t.id,this.name=t.name,this.origin=t.origin||new se,this.bodies=[],this.root=null,this.ref=t.ref||null,this._tmp={x:0,y:0,z:0}}setRoot(t){return this.root=t,this.register(t),t}register(t){t.system=this,this.bodies.push(t);for(let e of t.children)this.register(e)}update(t){let e=this._tmp;for(let i of this.bodies)!i.parent||!i.orbit?(i.rel.x=0,i.rel.y=0,i.rel.z=0):(i.orbit.position(t,e),i.rel.x=i.parent.rel.x+e.x,i.rel.y=i.parent.rel.y+e.y,i.rel.z=i.parent.rel.z+e.z);for(let i of this.bodies)i.updateOrient(t)}find(t){return this.bodies.find(e=>e.id===t)}get star(){return this.root}};var Zr=Math.PI*2;function Hv(s,t){s=s%Zr,s<-Math.PI?s+=Zr:s>Math.PI&&(s-=Zr);let e=t<.8?s:s>=0?Math.PI:-Math.PI;for(let i=0;i<30;i++){let n=(e-t*Math.sin(e)-s)/(1-t*Math.cos(e));if(e-=n,Math.abs(n)<1e-12)break}return e}var Rn=class{constructor(t){this.a=t.a,this.e=t.e||0,this.i=t.i||0,this.node=t.node||0,this.peri=t.peri||0,this.M0=t.M0||0,this.epoch=t.epoch||0,this.period=t.period,this.frame=t.frame||null,this.dNode=t.dNode||0,this.dPeri=t.dPeri||0,this.da=t.da||0,this.de=t.de||0,this.di=t.di||0,this.retro=t.retro||!1}meanMotion(){return Zr/this.period}position(t,e){let i=t-this.epoch,n=this.a+this.da*i,r=Math.min(.99,Math.max(0,this.e+this.de*i)),a=this.i+this.di*i,o=this.node+this.dNode*i,l=this.peri+this.dPeri*i,c=this.M0+Zr*i/this.period,u=Hv(c,r),d=n*(Math.cos(u)-r),p=n*Math.sqrt(1-r*r)*Math.sin(u),h=Math.cos(o),g=Math.sin(o),x=Math.cos(l),f=Math.sin(l),m=Math.cos(a),_=Math.sin(a),S=(h*x-g*f*m)*d+(-h*f-g*x*m)*p,y=(g*x+h*f*m)*d+(-g*f+h*x*m)*p,E=f*_*d+x*_*p,w=S,v=E,T=-y;if(this.frame){let P=this.frame,R=P[0]*w+P[1]*v+P[2]*T,L=P[3]*w+P[4]*v+P[5]*T,N=P[6]*w+P[7]*v+P[8]*T;w=R,v=L,T=N}return e.x=w,e.y=v,e.z=T,e}samplePath(t,e){let i=new Float64Array(e*3),n={x:0,y:0,z:0};for(let r=0;r<e;r++)this.position(t+this.period*r/e,n),i[r*3]=n.x,i[r*3+1]=n.y,i[r*3+2]=n.z;return i}};var ir=36525*He,ln=1e3,Jd=[["mercury","\u041C\u0435\u0440\u043A\u0443\u0440\u0438\u0439",[.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593],[37e-8,1906e-8,-.00594749,149472.67411175,.16047689,-.12534081]],["venus","\u0412\u0435\u043D\u0435\u0440\u0430",[.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255],[39e-7,-4107e-8,-7889e-7,58517.81538729,.00268329,-.27769418]],["earth","\u0417\u0435\u043C\u043B\u044F",[1.00000261,.01671123,-1531e-8,100.46457166,102.93768193,0],[562e-8,-4392e-8,-.01294668,35999.37244981,.32327364,0]],["mars","\u041C\u0430\u0440\u0441",[1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891],[1847e-8,7882e-8,-.00813131,19140.30268499,.44441088,-.29257343]],["jupiter","\u042E\u043F\u0438\u0442\u0435\u0440",[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909],[-11607e-8,-13253e-8,-.00183714,3034.74612775,.21252668,.20469106]],["saturn","\u0421\u0430\u0442\u0443\u0440\u043D",[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448],[-.0012506,-50991e-8,.00193609,1222.49362201,-.41897216,-.28867794]],["uranus","\u0423\u0440\u0430\u043D",[19.18916464,.04725744,.77263783,313.23810451,170.9542763,74.01692503],[-.00196176,-4397e-8,-.00242939,428.48202785,.40805281,.04240589]],["neptune","\u041D\u0435\u043F\u0442\u0443\u043D",[30.06992276,.00859048,1.77004347,-55.12002969,44.96476227,131.78422574],[26291e-8,5105e-8,35372e-8,218.45945325,-.32241464,-.00508664]],["pluto","\u041F\u043B\u0443\u0442\u043E\u043D",[39.48211675,.2488273,17.14001206,238.92903833,224.06891629,110.30393684],[-31596e-8,517e-7,4818e-8,145.20780515,-.04062942,-.01183482]]],Vv={mercury:{r:2439.7,m:33011e19,rot:1407.6,ra:281.01,dec:61.45,cls:"\u041A\u0430\u043C\u0435\u043D\u0438\u0441\u0442\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430",T:440,P:0,A:.088,surf:{kind:"terrain",preset:"mercury",amp:4500,craters:1}},venus:{r:6051.8,m:48675e20,rot:-5832.5,ra:272.76,dec:67.16,cls:"\u041A\u0430\u043C\u0435\u043D\u0438\u0441\u0442\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430",T:737,P:92,A:.76,surf:{kind:"terrain",preset:"venus",amp:5e3,craters:.05},atmo:{H:15900,top:25e4,rayleigh:[9e-6,75e-7,4e-6],mie:[8e-6,7e-6,5e-6],mieH:15e3,g:.7,absorb:[6e-7,14e-7,45e-7],thick:!0},clouds:{coverage:1,alt:6e4,color:[.96,.88,.7],opacity:1,scale:3,speed:4e-6,bands:.6}},earth:{r:6371,m:59722e20,rot:23.9344696,ra:0,dec:90,cls:"\u041A\u0430\u043C\u0435\u043D\u0438\u0441\u0442\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430 (\u043E\u0431\u0438\u0442\u0430\u0435\u043C\u0430\u044F)",T:288,P:1,A:.306,W0:280.46+180,surf:{kind:"terrain",preset:"earth",amp:8e3,sea:!0,craters:0},atmo:{H:8e3,top:1e5,rayleigh:[58e-7,135e-7,331e-7],mie:[21e-6,21e-6,21e-6],mieH:1200,g:.76,absorb:[65e-8,188e-8,85e-9]},clouds:{coverage:.46,alt:7e3,color:[1,1,1],opacity:.92,scale:5,speed:1e-5}},mars:{r:3389.5,m:64171e19,rot:24.6229,ra:317.68,dec:52.89,cls:"\u041A\u0430\u043C\u0435\u043D\u0438\u0441\u0442\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430",T:210,P:.006,A:.25,surf:{kind:"terrain",preset:"mars",amp:1e4,craters:.45},atmo:{H:11100,top:9e4,rayleigh:[25e-8,45e-8,9e-7],mie:[17e-6,115e-7,65e-7],mieH:11e3,g:.65,absorb:[0,4e-7,13e-7]},clouds:{coverage:.08,alt:2e4,color:[1,.95,.9],opacity:.5,scale:4,speed:1e-5}},jupiter:{r:69911,m:189819e22,rot:9.925,ra:268.06,dec:64.5,cls:"\u0413\u0430\u0437\u043E\u0432\u044B\u0439 \u0433\u0438\u0433\u0430\u043D\u0442",T:165,P:null,A:.343,surf:{kind:"gas",preset:"jupiter"},atmo:{H:27e3,top:4e5,rayleigh:[12e-7,24e-7,5e-6],mie:[2e-6,2e-6,2e-6],mieH:2e4,g:.7,absorb:[0,0,0]},rings:{bands:[[122500,129e3,.03]],color:[.55,.47,.4],seed:5}},saturn:{r:58232,m:56834e22,rot:10.656,ra:40.59,dec:83.54,cls:"\u0413\u0430\u0437\u043E\u0432\u044B\u0439 \u0433\u0438\u0433\u0430\u043D\u0442",T:134,P:null,A:.342,surf:{kind:"gas",preset:"saturn"},atmo:{H:59500,top:6e5,rayleigh:[1e-6,18e-7,35e-7],mie:[15e-7,15e-7,15e-7],mieH:4e4,g:.7,absorb:[0,0,0]},rings:{bands:[[66900,74658,.02],[74658,92e3,.16],[92e3,117580,.92],[117580,122170,.1],[122170,133400,.62],[133400,133700,.02],[133700,136775,.55],[140180,140300,.6]],color:[.82,.74,.6],seed:7}},uranus:{r:25362,m:8681e22,rot:-17.24,ra:257.31,dec:-15.18,cls:"\u041B\u0435\u0434\u044F\u043D\u043E\u0439 \u0433\u0438\u0433\u0430\u043D\u0442",T:76,P:null,A:.3,surf:{kind:"gas",preset:"uranus"},atmo:{H:27700,top:3e5,rayleigh:[15e-7,4e-6,6e-6],mie:[1e-6,1e-6,1e-6],mieH:2e4,g:.7,absorb:[25e-7,3e-7,2e-7]},rings:{bands:[[41837,42e3,.25],[42200,42300,.2],[44700,44800,.2],[47100,47200,.3],[5e4,51149,.45]],color:[.35,.35,.36],seed:9}},neptune:{r:24622,m:102413e21,rot:16.11,ra:299.36,dec:43.46,cls:"\u041B\u0435\u0434\u044F\u043D\u043E\u0439 \u0433\u0438\u0433\u0430\u043D\u0442",T:72,P:null,A:.29,surf:{kind:"gas",preset:"neptune"},atmo:{H:19700,top:25e4,rayleigh:[12e-7,35e-7,8e-6],mie:[1e-6,1e-6,1e-6],mieH:2e4,g:.7,absorb:[35e-7,4e-7,1e-7]},rings:{bands:[[41900,42e3,.12],[53200,53300,.1],[62900,63e3,.15]],color:[.4,.38,.36],seed:11}},pluto:{r:1188.3,m:1303e19,rot:-153.2935,ra:132.99,dec:-6.16,cls:"\u041A\u0430\u0440\u043B\u0438\u043A\u043E\u0432\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430",T:44,P:1e-5,A:.72,surf:{kind:"terrain",preset:"pluto",amp:4e3,craters:.5},atmo:{H:5e4,top:2e5,rayleigh:[5e-8,12e-8,3e-7],mie:[6e-8,6e-8,6e-8],mieH:3e4,g:.7,absorb:[0,0,0]}}},Gv=[["phobos","\u0424\u043E\u0431\u043E\u0441","mars",9376,.0151,1.08,.31891023,11.27,10659e12,"rock",0],["deimos","\u0414\u0435\u0439\u043C\u043E\u0441","mars",23463,33e-5,1.79,1.263,6.2,14762e11,"rock",120],["io","\u0418\u043E","jupiter",421700,.0041,.05,1.769138,1821.6,89319e18,"io",106.08],["europa","\u0415\u0432\u0440\u043E\u043F\u0430","jupiter",671034,.009,.47,3.551181,1560.8,47998e18,"europa",175.73],["ganymede","\u0413\u0430\u043D\u0438\u043C\u0435\u0434","jupiter",1070412,.0013,.2,7.154553,2634.1,14819e19,"ganymede",120.56],["callisto","\u041A\u0430\u043B\u043B\u0438\u0441\u0442\u043E","jupiter",1882709,.0074,.19,16.689018,2410.3,10759e19,"callisto",84.44],["mimas","\u041C\u0438\u043C\u0430\u0441","saturn",185539,.0196,1.57,.942422,198.2,375e17,"ice",10],["enceladus","\u042D\u043D\u0446\u0435\u043B\u0430\u0434","saturn",237948,.0047,.01,1.370218,252.1,108e18,"enceladus",77],["tethys","\u0422\u0435\u0444\u0438\u044F","saturn",294619,1e-4,1.12,1.887802,531.1,617e18,"ice",150],["dione","\u0414\u0438\u043E\u043D\u0430","saturn",377396,.0022,.02,2.736915,561.4,1095e18,"ice",220],["rhea","\u0420\u0435\u044F","saturn",527108,.0013,.35,4.518212,763.8,2306e18,"ice",300],["titan","\u0422\u0438\u0442\u0430\u043D","saturn",1221870,.0288,.35,15.945,2574.7,13452e19,"titan",30],["iapetus","\u042F\u043F\u0435\u0442","saturn",3560820,.0283,15.47,79.3215,734.5,1806e18,"iapetus",200],["miranda","\u041C\u0438\u0440\u0430\u043D\u0434\u0430","uranus",129390,.0013,4.23,1.413479,235.8,64e18,"ice",40],["ariel","\u0410\u0440\u0438\u044D\u043B\u044C","uranus",191020,.0012,.26,2.520379,578.9,125e19,"ice",100],["umbriel","\u0423\u043C\u0431\u0440\u0438\u044D\u043B\u044C","uranus",266e3,.0039,.13,4.144177,584.7,127e19,"rock",190],["titania","\u0422\u0438\u0442\u0430\u043D\u0438\u044F","uranus",435910,.0011,.34,8.705872,788.4,34e20,"ice",260],["oberon","\u041E\u0431\u0435\u0440\u043E\u043D","uranus",583520,.0014,.06,13.463239,761.4,308e19,"ice",330],["triton","\u0422\u0440\u0438\u0442\u043E\u043D","neptune",354759,16e-6,156.885,5.876854,1353.4,214e20,"triton",60],["charon","\u0425\u0430\u0440\u043E\u043D","pluto",19591,2e-4,.08,6.38723,606,1586e18,"ice",0]];function mh(s,t){return an(s,t)}var Wv={mercury:"\u044D\u043A\u0437\u043E\u0441\u0444\u0435\u0440\u0430 (Na, K, O)",venus:"CO\u2082 96,5%, N\u2082 3,5%",earth:"N\u2082 78%, O\u2082 21%, Ar 0,9%",mars:"CO\u2082 95%, N\u2082 2,8%, Ar 2%",jupiter:"H\u2082 90%, He 10%, CH\u2084, NH\u2083",saturn:"H\u2082 96%, He 3%, CH\u2084",uranus:"H\u2082 83%, He 15%, CH\u2084 2,3%",neptune:"H\u2082 80%, He 19%, CH\u2084 1,5%",pluto:"N\u2082, CH\u2084, CO (\u0440\u0430\u0437\u0440\u0435\u0436\u0435\u043D\u043D\u0430\u044F)"};function Kd(){let s=new er({id:"sol",name:"\u0421\u043E\u043B\u043D\u0435\u0447\u043D\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430",origin:new se}),t=new Wi({id:"sun",name:"\u0421\u043E\u043B\u043D\u0446\u0435",kind:"star",cls:"\u0416\u0451\u043B\u0442\u044B\u0439 \u043A\u0430\u0440\u043B\u0438\u043A G2V",mass:si,radius:ri,real:!0,rot:{period:25.38*He,pole:mh(286.13,63.87)},star:{temp:5772,lum:Ii,spec:"G2V",color:fi(5772),age:46e8},phys:{T:5772},seed:1}),e={};for(let[n,r,a,o]of Jd){let[l,c,u,d,p,h]=a,[g,x,f,m,_,S]=o,y=Vv[n],E=new Rn({a:l*$e,e:c,i:u*Te,node:h*Te,peri:(p-h)*Te,M0:(d-p)*Te,epoch:0,period:360/(m-_)*ir,da:g*$e/ir,de:x/ir,di:f*Te/ir,dNode:S*Te/ir,dPeri:(_-S)*Te/ir}),w=new Wi({id:n,name:r,kind:n==="pluto"?"dwarf":"planet",cls:y.cls,mass:y.m,radius:y.r*ln,orbit:E,real:!0,rot:{period:y.rot*3600,pole:mh(y.ra,y.dec),W0:(y.W0||0)*Te},surf:{...y.surf,seed:1e3+n.length*37+n.charCodeAt(0)},atmo:y.atmo||null,clouds:y.clouds||null,rings:y.rings?{...y.rings,bands:y.rings.bands.map(([v,T,P])=>[v*ln,T*ln,P]),inner:y.rings.bands[0][0]*ln,outer:y.rings.bands[y.rings.bands.length-1][1]*ln}:null,phys:{T:y.T,P:y.P,albedo:y.A,comp:Wv[n]},seed:1e3+n.charCodeAt(0)*13+n.length});t.add(w),e[n]=w}let i=new Wi({id:"moon",name:"\u041B\u0443\u043D\u0430",kind:"moon",cls:"\u0421\u043F\u0443\u0442\u043D\u0438\u043A \u0417\u0435\u043C\u043B\u0438",mass:7342e19,radius:1737.4*ln,real:!0,orbit:new Rn({a:384400*ln,e:.0549,i:5.145*Te,node:125.0445*Te,peri:318.15*Te,M0:134.963*Te,epoch:0,period:27.321661*He,dNode:-2*Math.PI/(18.612958*365.25*He),dPeri:2*Math.PI/(5.997*365.25*He)}),rot:{period:27.321661*He,pole:mh(269.9949,66.5392),locked:!0},surf:{kind:"terrain",preset:"moon",amp:6e3,craters:1,seed:4242},phys:{T:250,P:0,albedo:.11},seed:4242});e.earth.add(i);for(let[n,r,a,o,l,c,u,d,p,h,g]of Gv){let x=e[a],f=us(x.pole.x,x.pole.y,x.pole.z),m=5e3+n.charCodeAt(0)*31+n.charCodeAt(1)*7+n.length,_=new Wi({id:n,name:r,kind:"moon",cls:`\u0421\u043F\u0443\u0442\u043D\u0438\u043A (${x.name})`,mass:p,radius:d*ln,real:!0,orbit:new Rn({a:o*ln,e:l,i:c*Te,node:0,peri:0,M0:g*Te,epoch:0,period:u*He,frame:f}),rot:{period:u*He,pole:x.pole,locked:n!=="triton"||!0},surf:{kind:"terrain",preset:h,amp:Math.min(8e3,d*ln*.012),craters:h==="io"||h==="titan"||h==="europa"?.05:h==="enceladus"?.4:.9,seed:m},atmo:h==="titan"?{H:21e3,top:4e5,rayleigh:[2e-6,26e-7,35e-7],mie:[9e-6,65e-7,3e-6],mieH:4e4,g:.75,absorb:[3e-7,16e-7,45e-7],thick:!0}:null,phys:{comp:h==="titan"?"N\u2082 95%, CH\u2084 5%":h==="io"?"SO\u2082 (\u0441\u043B\u0435\u0434\u044B)":"\u043D\u0435\u0442",T:h==="titan"?94:h==="io"||d>1e3?110:80,P:h==="titan"?1.45:0,albedo:.3},seed:m});x.add(_)}return s.setRoot(t),s}var Pb=Jd.map(s=>s[0]);var rt=s=>[(s>>16&255)/255,(s>>8&255)/255,(s&255)/255],Xv={earth:{deep:rt(666202),shallow:rt(1929120),beach:rt(14207386),grass:rt(5208622),forest:rt(2377244),dry:rt(11048284),desert:rt(13808250),rock:rt(7234906),snow:rt(15922424),tundra:rt(8224867)},mars:{a:rt(11818542),b:rt(9059616),c:rt(13797976),dark:rt(5123618),ice:rt(15789286)},moon:{a:rt(9144967),b:rt(5921111),c:rt(12039600),dark:rt(4078908)},mercury:{a:rt(9208696),b:rt(6248528),c:rt(11774622),dark:rt(4340790)},venus:{a:rt(9067058),b:rt(6044194),c:rt(11565640),dark:rt(3875860)},io:{a:rt(14862670),b:rt(13208108),c:rt(15985840),dark:rt(3810322),red:rt(11683114)},europa:{a:rt(15260875),b:rt(12030058),c:rt(16184042),dark:rt(9067066)},ganymede:{a:rt(10129280),b:rt(5984840),c:rt(13616824),dark:rt(4011566)},callisto:{a:rt(6182219),b:rt(3945774),c:rt(12169379),dark:rt(2761760)},titan:{a:rt(8018482),b:rt(4863008),c:rt(11045466),dark:rt(1971728),liquid:rt(1314828)},ice:{a:rt(13225426),b:rt(10462378),c:rt(15659508),dark:rt(7172471)},rock:{a:rt(7103579),b:rt(4932927),c:rt(9340539),dark:rt(3157032)},enceladus:{a:rt(15922680),b:rt(14015974),c:rt(16777215),dark:rt(10466504)},iapetus:{a:rt(14209734),b:rt(10985102),c:rt(15789284),dark:rt(2760214)},triton:{a:rt(14137512),b:rt(11044984),c:rt(15786712),dark:rt(6967368)},pluto:{a:rt(13150344),b:rt(9067066),c:rt(16051942),dark:rt(4860444)},desert:{a:rt(13212250),b:rt(10119738),c:rt(14992784),dark:rt(5913122)},lava:{a:rt(2762018),b:rt(1380623),c:rt(4866106),dark:rt(657415),lava:rt(16734736)},frozen:{a:rt(14673646),b:rt(11188424),c:rt(16777215),dark:rt(7901352)}},Nb=Object.keys(Xv);var Sl=Math.PI/4;function jd(s,t,e,i){let n=Math.tan(t*Sl),r=Math.tan(e*Sl);switch(s){case 0:i[0]=1,i[1]=r,i[2]=-n;break;case 1:i[0]=-1,i[1]=r,i[2]=n;break;case 2:i[0]=n,i[1]=1,i[2]=-r;break;case 3:i[0]=n,i[1]=-1,i[2]=r;break;case 4:i[0]=n,i[1]=r,i[2]=1;break;default:i[0]=-n,i[1]=r,i[2]=-1;break}let a=Math.hypot(i[0],i[1],i[2]);return i[0]/=a,i[1]/=a,i[2]/=a,i}function Qd(s,t,e,i){let n=Math.abs(s),r=Math.abs(t),a=Math.abs(e),o,l,c;return n>=r&&n>=a?s>0?(o=0,l=-e/s,c=t/s):(o=1,l=e/-s,c=t/-s):r>=a?t>0?(o=2,l=s/t,c=-e/t):(o=3,l=s/-t,c=e/-t):e>0?(o=4,l=s/e,c=t/e):(o=5,l=-s/-e,c=t/-e),i.face=o,i.u=Math.atan(l)/Sl,i.v=Math.atan(c)/Sl,i}function tf(s,t){let e=[],i=(o,l)=>l*(s+1)+o;for(let o=0;o<s;o++)for(let l=0;l<s;l++){let c=i(l,o),u=i(l+1,o),d=i(l,o+1),p=i(l+1,o+1);l+o&1?e.push(c,u,p,c,p,d):e.push(c,u,d,u,p,d)}let n=(s+1)*(s+1),r=[];for(let o=0;o<s;o++)r.push(i(o,0));for(let o=0;o<s;o++)r.push(i(s,o));for(let o=s;o>0;o--)r.push(i(o,s));for(let o=s;o>0;o--)r.push(i(0,o));let a=r.length;for(let o=0;o<a;o++){let l=r[o],c=r[(o+1)%a],u=n+o,d=n+(o+1)%a;e.push(l,u,c,c,u,d)}if(t)for(let o=0;o<e.length;o+=3){let l=e[o+1];e[o+1]=e[o+2],e[o+2]=l}return new Uint32Array(e)}var Xi=null;function qv(){if(Xi)return Xi;let s=256,t=(o,l,c,u)=>(o=(o%c+c)%c,l=(l%c+c)%c,(ds(o*7919+l*104729+u*1299709)&65535)/65535),e=(o,l,c,u)=>{let d=Math.floor(o),p=Math.floor(l),h=o-d,g=l-p,x=h*h*(3-2*h),f=g*g*(3-2*g),m=t(d,p,c,u),_=t(d+1,p,c,u),S=t(d,p+1,c,u),y=t(d+1,p+1,c,u);return m+(_-m)*x+(S+(y-S)*x-(m+(_-m)*x))*f},i=(o,l,c)=>{let u=0,d=.5,p=0;for(let h=0;h<5;h++){let g=8<<h;u+=d*e(o*g,l*g,g,c+h),p+=d,d*=.55}return u/p},n=new Float32Array(s*s),r=new Float32Array(s*s);for(let o=0;o<s;o++)for(let l=0;l<s;l++)n[o*s+l]=i(l/s,o/s,11),r[o*s+l]=i(l/s,o/s,97);let a=new Uint8Array(s*s*4);for(let o=0;o<s;o++)for(let l=0;l<s;l++){let c=o*s+l,u=n[o*s+(l+1)%s]-n[o*s+(l+s-1)%s],d=n[(o+1)%s*s+l]-n[(o+s-1)%s*s+l];a[c*4]=n[c]*255,a[c*4+1]=Math.max(0,Math.min(255,128+u*900)),a[c*4+2]=Math.max(0,Math.min(255,128+d*900)),a[c*4+3]=r[c]*255}return Xi=new Ji(a,s,s,Ye),Xi.wrapS=Xi.wrapT=Ns,Xi.magFilter=oe,Xi.minFilter=yi,Xi.generateMipmaps=!0,Xi.anisotropy=4,Xi.needsUpdate=!0,Xi}var gh=`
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
`,Yv=`
${en}
in vec4 tcol; in vec2 taux; in vec3 dpos;
out vec3 vCol; out float vWater; out float vEmis; out float vDepth; out vec3 vN; out vec3 vNv; out vec3 vView; out vec3 vD;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vView = mv.xyz;
  vN = normal;
  vNv = normalize(normalMatrix * normal);
  vCol = tcol.rgb; vWater = tcol.a; vEmis = taux.x; vDepth = taux.y;
  vD = dpos;
  ${rn}
}`,$v=`
precision highp float;
${nn}
uniform vec3 uSunDirV; uniform vec3 uSunCol; uniform sampler2D tDetail; uniform float uTime; uniform vec3 uSkyCol;
uniform float uAirless; uniform vec3 uLavaCol; uniform float uAmbient; uniform float uDetail;
${gh}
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
  ${sn}
}`;function ef(s){let t=s.surf.preset==="io"?new Gt(1,.45,.12):new Gt(1,.32,.06);return new ne({vertexShader:Yv,fragmentShader:$v,glslVersion:ge,uniforms:{uSunDirV:{value:new D(0,0,1)},uSunCol:{value:new D(1,1,1)},tDetail:{value:qv()},uTime:{value:0},uSkyCol:{value:new D(.3,.5,.9)},uAirless:{value:s.atmo?0:1},uLavaCol:{value:t},uAmbient:{value:.0015},uDetail:{value:1},uOcc:{value:[new $t,new $t,new $t,new $t]},uNOcc:{value:0},uSunV:{value:new $t(0,0,-1e12,7e8)}}})}var Zv=`
${en}
out vec3 vP; out vec3 vNv; out vec3 vView;
void main() {
  vP = position;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vView = mv.xyz;
  vNv = normalize(normalMatrix * normal);
  ${rn}
}`,Jv=`
precision highp float;
${nn}
${tn}
${gh}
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
  ${sn}
}`,xh=s=>new D((s>>16&255)/255,(s>>8&255)/255,(s&255)/255),nf={jupiter:{cols:[7227955,11042910,14271653,15920092,10132120],freq:22,turb:1,contrast:1,spots:[[-22,1.2,.11,1],[33,-2,.03,.8],[-40,2.5,.025,.7]],spot:12610116,flat:.0649},saturn:{cols:[11045984,12888184,14469276,15260856,11577488],freq:26,turb:.45,contrast:.55,spots:[],spot:16777215,flat:.098},uranus:{cols:[9224392,10473686,11196638,12116196,10933466],freq:14,turb:.15,contrast:.2,spots:[],spot:16777215,flat:.023},neptune:{cols:[2771610,3430840,4878540,6982360,3824304],freq:16,turb:.5,contrast:.45,spots:[[-20,.5,.06,.9],[-45,2,.025,.9]],spot:1582682,flat:.017}};function sf(s,t,e){let i=new xe(s),n;t>1100?n=[2759188,4860446,6961702,9062954,3810336]:t>400?n=[5925514,8030888,10135744,12634328,6978200]:t>150?n=i.chance(.5)?[7227955,11042910,14271653,15920092,10132120]:[8413242,11571304,14205080,15524036,10522744]:t>90?n=[11045984,12888184,14469276,15260856,11577488]:n=i.chance(.5)?[2771610,3430840,4878540,6982360,3824304]:[9224392,10473686,11196638,12116196,10933466];let r=l=>{let c=xh(l),u=i.range(.85,1.12),d=i.range(-.05,.05);return[Math.min(1,c.x*u+d),Math.min(1,c.y*u),Math.min(1,c.z*u-d)]},a=[],o=i.int(0,3);for(let l=0;l<o;l++)a.push([i.range(-55,55),i.range(-3,3),i.range(.02,.12),i.range(.5,1)]);return{cols:n.map(r),freq:i.range(12,30),turb:t>1100?.3:i.range(.3,1.1),contrast:i.range(.3,1),spots:a,spot:i.pick([12610116,15788248,2767466,9067066]),flat:Math.min(.12,.02+.08*i.next()/Math.max(.3,e)),emis:t>1e3?Math.min(1,(t-1e3)/1500):0}}function rf(s,t){let e=s.surf,i=e.gas||nf[e.preset]||nf.jupiter,n=i.cols.map(o=>Array.isArray(o)?new D(o[0],o[1],o[2]):xh(o)),r=[0,1,2].map(o=>{let l=i.spots[o];return l?new $t(l[0]*Math.PI/180,l[1],l[2],l[3]):new $t(0,0,0,0)}),a=Array.isArray(i.spot)?new D(...i.spot):xh(i.spot);return new ne({vertexShader:Zv,fragmentShader:Jv,glslVersion:ge,uniforms:{uCols:{value:n},uBandFreq:{value:i.freq},uTurb:{value:i.turb},uContrast:{value:i.contrast},uTime:{value:0},uSeed:{value:s.seed%1e3*.137},uSpots:{value:r},uSpotCol:{value:a},uSunDirV:{value:new D(0,0,1)},uSunDirP:{value:new D(0,0,1)},uSunCol:{value:new D(1,1,1)},tRing:{value:t||null},uRing:{value:new Xt(1,2)},uHasRing:{value:t?1:0},uEmis:{value:i.emis||0},uEmisCol:{value:new D(.9,.25,.08)},uFlat:{value:i.flat||0},uOcc:{value:[new $t,new $t,new $t,new $t]},uNOcc:{value:0},uSunV:{value:new $t(0,0,-1e12,7e8)}}})}function af(s,t){let i=new Uint8Array(4096),n=new xe(s.seed||3),r=s.inner,a=s.outer,o=[];for(let u=0;u<40;u++)o.push([n.range(20,400),n.range(0,6.28),n.range(.05,.3)]);let l=s.color||[.8,.75,.65];for(let u=0;u<1024;u++){let d=r+(a-r)*(u+.5)/1024,p=0;for(let[f,m,_]of s.bands)d>=f&&d<=m&&(p=Math.max(p,_));let h=u/1024,g=1;for(let[f,m,_]of o)g+=Math.sin(h*f+m)*_/4;p*=Math.max(0,Math.min(1.2,g)),p=Math.min(1,p);let x=.85+.25*Math.sin(h*37+1)*Math.sin(h*11);i[u*4]=Math.min(255,l[0]*x*255),i[u*4+1]=Math.min(255,l[1]*x*255),i[u*4+2]=Math.min(255,l[2]*x*255),i[u*4+3]=p*255}let c=new Ji(i,1024,1,Ye);return c.magFilter=oe,c.minFilter=oe,c.needsUpdate=!0,c.wrapS=ci,c}var Kv=`
${en}
out vec3 vL; out vec3 vView;
void main() {
  vL = position;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vView = mv.xyz;
  ${rn}
}`,jv=`
precision highp float;
${nn}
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
  ${sn}
}`;function of(s,t,e,i,n){return new ne({vertexShader:Kv,fragmentShader:jv,glslVersion:ge,uniforms:{tRing:{value:s},uRing:{value:new Xt(t,e)},uSunDirP:{value:new D(1,0,0)},uCamP:{value:new D},uSunCol:{value:new D(1,1,1)},uR:{value:i},uFlat:{value:n||0}},transparent:!0,depthWrite:!1,side:di})}var Qv=`
${en}
out vec3 vP; out vec3 vNv; out vec3 vView;
void main() {
  vP = position;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vView = mv.xyz;
  vNv = normalize(normalMatrix * normal);
  ${rn}
}`,t_=`
precision highp float;
${nn}
${tn}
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
  ${sn}
}`;function lf(s){let t=s.star.color;return new ne({vertexShader:Qv,fragmentShader:t_,glslVersion:ge,uniforms:{uCol:{value:new D(t[0],t[1],t[2])},uI:{value:30},uTime:{value:0},uSeed:{value:s.seed%997*.31},uGran:{value:s.kind==="star"?Math.min(160,40+s.radius/1e7):10},uSpots:{value:s.star.temp<7e3&&s.kind==="star"?.6:0}}})}var e_=`
${en}
uniform float uSize; out vec2 vUv;
void main() {
  vUv = position.xy;
  vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  mv.xy += position.xy * uSize;
  ${rn}
}`,i_=`
precision highp float;
${nn}
${tn}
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
  ${sn}
}`,n_=new vn(2,2);function cf(s){let t=new ne({vertexShader:e_,fragmentShader:i_,glslVersion:ge,uniforms:{uSize:{value:1},uCol:{value:new D(s[0],s[1],s[2])},uI:{value:1},uCore:{value:0},uRays:{value:1},uTime:{value:0},uSeed:{value:Math.random()*10}},blending:Xe,transparent:!0,depthWrite:!1}),e=new me(n_,t);return e.frustumCulled=!1,e.renderOrder=10,e}var Cn=Math.PI*2,vh=(s,t)=>Math.sqrt(2*Hr*s/(t*Vr));function uf(s,t,e){let i=Math.min(Math.PI,Math.abs(s.normal()*t)),n=s.range(0,Cn),r=e||{x:0,y:1,z:0},a=us(r.x,r.y,r.z),o=Math.sin(i)*Math.cos(n),l=Math.cos(i),c=Math.sin(i)*Math.sin(n);return{x:a[0]*o+a[1]*l+a[2]*c,y:a[3]*o+a[4]*l+a[5]*c,z:a[6]*o+a[7]*l+a[8]*c,tilt:i}}function s_(s){let t=s.phys,e=gs(s),i=new xe(s.seed^22295),n=25*He;t.kind==="whitedwarf"?n=i.range(.5,30)*3600:t.kind==="neutron"?n=t.spin||1:t.kind==="blackhole"?n=1:t.stage==="giant"||t.stage==="rsg"?n=i.range(1,20)*Js:t.temp>7e3?n=i.range(.5,3)*He:n=i.range(10,45)*He;let r=uf(i,1),a=new Wi({id:s.id+"/*",name:ai(s),kind:t.kind==="star"?"star":t.kind,cls:`${e.cls}${e.spec&&e.spec!=="BH"?" "+e.spec:""}`,mass:t.mass*si,radius:Math.max(t.radius*ri,1),rot:{period:n,pole:r},star:{temp:t.temp,lum:t.lum*Ii,spec:e.spec,color:s.col,age:t.age,pulsar:t.pulsar,stage:t.stage},phys:{T:t.temp},seed:s.seed});if(t.kind==="blackhole"){let o=Tn(s.seed),l=i.range(.3,1);a.bh={disk:o,diskIn:3,diskOut:i.range(12,30),accretion:l,spinDir:i.chance(.5)?1:-1,diskT:3800+4500*l},o?(a.star.lum=Zn(t.mass,l)*Ii,a.star.temp=a.bh.diskT,a.star.color=fi(a.bh.diskT)):a.star.lum=0}return a}function df(s){let t=s.phys,e=new xe(s.seed^12648430),i=new er({id:s.id,name:`\u0421\u0438\u0441\u0442\u0435\u043C\u0430 ${ai(s)}`,origin:tr(s),ref:s}),n=s_(s);i.setRoot(n);let r=t.mass0||t.mass,a=.85;if(t.kind==="neutron"?a=.06:t.kind==="blackhole"?a=.04:t.kind==="whitedwarf"?a=.4:r>8&&(a=.25),!e.chance(a))return i.register(n),hf(i);let o=ms(Math.min(r,60)),l=Math.max(t.lum,1e-6),c=t.mass,u=Math.pow(10,e.normal()*.2)*(s.gal&&s.phys.age>9e9?.5:1),d=.012*Math.min(r,8)*Math.pow(10,e.normal()*.35),p=2.7*Math.sqrt(o),h=Math.max(.015,Math.sqrt(o)*e.logUniform(.03,.5)),g=35*Math.cbrt(Math.min(r,8))*e.range(.6,1.4),x=70*(d/.012)*u,f=[],m=h,_=0;for(;m<g&&f.length<11;){let R=m>p,L=x*Math.pow(m,-1.5)*(R?3.5:1),N=.1*Math.pow(L/70,1.5)*Math.pow(m,3)/Math.sqrt(Math.max(.08,c)),G=Math.pow(m/5,2.5)*3e6/Math.max(.3,L/30),C=Math.min(1,6e6/G),z=N*(R?e.range(2,6)*(.3+.7*C):e.range(3,14)*(1+.6/(m+.05)));z=Math.max(.01,z*Math.pow(10,e.normal()*.25));let k="rocky",O=z,Q,W=e.range(.18,.42),$=0;Q=R?e.range(.15,.5):Math.pow(10,e.range(-5,-1.7));let tt=6*e.range(.7,1.5),nt=e.next()<Math.exp(-_*.5)*Math.min(1,d/.005);if(z>tt&&R&&nt&&C>.15){k="gas";let ft=Math.exp(e.range(Math.log(30),Math.log(1500)))*Math.min(2,d/.012)*Math.sqrt(Math.min(r,4));O=z+ft,_++}else z>2&&R?(k="icegiant",$=e.range(.05,.2),O=z*(1+$*1.5)):z>3&&!R&&e.chance(.45)&&(k="subnep",$=e.range(.005,.05),O=z*(1+$));f.push({a:m,Mp:O,kind:k,wmf:Q,cmf:W,env:$,formed:m});let _t=O*cs/(c*si),X=(k==="gas"?e.range(9,14):e.range(14,26))*Math.cbrt(2*_t/3);m*=Math.max(1.3,1+X)*e.range(1.05,1.6)}let S=f.findIndex(R=>R.kind==="gas");if(S>=0&&e.chance(.12*Math.min(2,d/.012))){let R=f[S];R.a=e.range(.025,.09)*Math.max(.6,Math.sqrt(o)*.8),R.migrated=!0;for(let L=S-1;L>=0;L--)f.splice(L,1)}let y=_>=2&&e.chance(.35);f.sort((R,L)=>R.a-L.a);let E=t.radius*ri/$e,w=t.stage==="giant"||t.stage==="rsg"||t.kind==="whitedwarf"||t.kind==="neutron"||t.kind==="blackhole"?Math.max(E*1.5,t.kind==="star"?0:1.5):E*3,v=f.filter(R=>R.a>w);if(t.kind==="whitedwarf"||t.kind==="neutron")for(let R of v)R.a*=r/Math.max(.5,t.mass)*.5+.5;let T=0,P=ai(s);for(let R of v){let L=r_(R,T,P,s,n,e,l,y,p);n.add(L),T++}return i.register(n),i.bodies=[...new Set(i.bodies)],hf(i)}function hf(s){return s.bodies=[...new Set(s.bodies)],s.update(0),s}function r_(s,t,e,i,n,r,a,o,l){let c=i.phys,u=n.mass,d=s.a*$e,p=o&&s.kind!=="rocky"?Math.min(.6,Math.abs(r.normal()*.2)):Math.min(.3,Math.abs(r.normal()*.035)),h=Math.abs(r.normal()*1.5)*Te,g=Cn*Math.sqrt(d*d*d/(bi*u)),x=new Rn({a:d,e:p,i:h,node:r.range(0,Cn),peri:r.range(0,Cn),M0:r.range(0,Cn),epoch:0,period:g}),f=s.Mp*cs,m;if(s.kind==="gas"){let yt=f/hs;m=Ed*Math.max(.75,Math.min(1.12,.96+.13*Math.log10(yt)))}else s.kind==="icegiant"?m=Yn*3.9*Math.pow(s.Mp/17,.28)*(1+s.env):s.kind==="subnep"?m=Yn*(1.07-.21*s.cmf)*Math.pow(s.Mp,1/3.7)*(1+1.6*Math.pow(s.env,.45)):m=Yn*(1.07-.21*s.cmf)*Math.pow(s.Mp,1/3.7)*(1+.5*Math.min(.5,s.wmf));let _=Math.max(c.temp,100),S=c.radius*ri,y=a,E=s.kind==="gas"?.4:(s.kind==="icegiant",.3),w=278.6*Math.pow(y,.25)/Math.sqrt(s.a),v=w*Math.pow(1-E,.25);s.kind==="gas"&&v>1e3&&(m*=1+.35*Math.min(1,(v-1e3)/1e3));let T=bi*f/(m*m),P=Math.sqrt(2*bi*f/m),R=.5*Math.cbrt(u/si)*Math.pow(Math.max(c.age||4e9,1e8)/45e8,1/6)*Math.pow(s.Mp,-.08),L=s.a<R&&s.kind!=="gas",N=L?g:(s.kind==="gas"||s.kind==="icegiant"?r.range(8,18)*3600:Math.exp(r.range(Math.log(10),Math.log(80)))*3600)*(r.chance(.1)?-1:1),G=L?{x:0,y:1,z:0}:uf(r,.45),C=`${e} ${kd(t)}`,z=(i.seed^t*2654435761)>>>0,k={id:`${i.id}/${t}`,name:C,kind:"planet",mass:f,radius:m,orbit:x,rot:{period:N,pole:G},seed:z},O,Q,W=null,$=null,tt=null,nt=0,_t=v,X="";if(s.kind==="gas"||s.kind==="icegiant"||s.kind==="subnep"){let yt=f/hs;s.kind==="gas"?O=v>1e3?"\u0413\u043E\u0440\u044F\u0447\u0438\u0439 \u044E\u043F\u0438\u0442\u0435\u0440":v>400?"\u0422\u0451\u043F\u043B\u044B\u0439 \u0433\u0430\u0437\u043E\u0432\u044B\u0439 \u0433\u0438\u0433\u0430\u043D\u0442":"\u0413\u0430\u0437\u043E\u0432\u044B\u0439 \u0433\u0438\u0433\u0430\u043D\u0442":s.kind==="icegiant"?O="\u041B\u0435\u0434\u044F\u043D\u043E\u0439 \u0433\u0438\u0433\u0430\u043D\u0442":O="\u041C\u0438\u043D\u0438-\u043D\u0435\u043F\u0442\u0443\u043D",Q={kind:"gas",preset:"proc",gas:sf(z,v,s.kind==="gas"?yt:.08)};let pt=Hr*Math.max(v,60)/(2.3*Vr*T),Ut=v>400?[1e-6,15e-7,22e-7]:[12e-7,24e-7,5e-6];W={H:pt,top:pt*14,rayleigh:Ut,mie:[15e-7,15e-7,15e-7],mieH:pt*.8,g:.7,absorb:s.kind!=="gas"||v<90?[3e-6,4e-7,1e-7]:[0,0,0]},X="H\u2082, He"+(v<150?", CH\u2084":"")+(v<200&&s.kind==="gas"?", NH\u2083":"");let jt=s.kind==="gas"?v<200?.45:.15:.25;if(r.chance(jt)){let Tt=m*r.range(1.15,1.5),qt=m*r.range(1.9,2.4),Qt=[],Mt=Tt;for(;Mt<qt;){let ue=(qt-Tt)*r.range(.04,.3);Qt.push([Mt,Math.min(qt,Mt+ue),r.chance(.2)?r.range(.02,.1):r.range(.25,.95)]),Mt+=ue+(r.chance(.3)?(qt-Tt)*r.range(.01,.06):0)}let Se=s.formed>l;if(tt={bands:Qt,inner:Tt,outer:qt,color:Se?[.86,.8,.7]:[.5,.42,.36],seed:z+7},s.kind!=="gas")for(let ue of Qt)ue[2]*=.4}E=s.kind==="gas"?v>1e3?.1:.4:.3,v=w*Math.pow(1-E,.25),_t=v,nt=null}else{let yt=v*2.2+(s.a<.1?600:0),Rt=P>6*vh(yt,28),pt=P>6*vh(yt,44),Ut=c.temp<3800&&s.a<.08&&r.chance(.6),jt=s.wmf;s.formed>l&&s.a<l&&(jt=Math.max(jt,.1));let Tt=!1;(Rt||pt)&&!Ut&&(nt=Math.pow(10,r.normal()*.6)*Math.pow(s.Mp,1.1)*(jt>.1?3:1),Rt||(nt*=.05,Tt=!0),v>300&&jt<.05&&r.chance(.55)&&(nt=r.range(30,120)*Math.pow(s.Mp,.5),Tt=!0),s.Mp<.2&&(nt*=.02)),nt=nt||0;let qt=Tt&&nt>5?.84*Math.pow(nt,.9):.84*Math.pow(nt,.6);E=nt>30?.7:jt>.1?.32:nt>.1?.3:.12,v=w*Math.pow(1-E,.25),_t=v*Math.pow(1+.75*qt,.25);let Qt=nt>.006,Mt,Se=!1,ue=0,Ae=null;if(_t>1e3)Mt="lava",O="\u041B\u0430\u0432\u043E\u0432\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430";else if(!Qt)_t<160&&jt>.05?(Mt="frozen",O="\u041B\u0435\u0434\u044F\u043D\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430"):(Mt=r.chance(.5)?"mercury":"rock",O="\u041A\u0430\u043C\u0435\u043D\u0438\u0441\u0442\u0430\u044F \u0431\u0435\u0437\u0430\u0442\u043C\u043E\u0441\u0444\u0435\u0440\u043D\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430");else if(nt>15&&_t>400)Mt="venus",O="\u041F\u043B\u0430\u043D\u0435\u0442\u0430 \u0441 \u043F\u043B\u043E\u0442\u043D\u043E\u0439 \u0430\u0442\u043C\u043E\u0441\u0444\u0435\u0440\u043E\u0439 (\u0432\u0435\u043D\u0435\u0440\u043E\u043F\u043E\u0434\u043E\u0431\u043D\u0430\u044F)";else if(jt>.1)_t>=273&&_t<400?(Mt="ocean",Se=!0,O="\u041E\u043A\u0435\u0430\u043D\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430"):_t<273?(Mt="frozen",O="\u041B\u0435\u0434\u044F\u043D\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430 (\u043F\u043E\u0434\u043B\u0451\u0434\u043D\u044B\u0439 \u043E\u043A\u0435\u0430\u043D)"):(Mt="venus",O="\u041F\u0430\u0440\u043E\u0432\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430");else if(jt>3e-4&&_t>=268&&_t<373)if(Mt="earth",Se=!0,ue=Math.max(-.25,Math.min(.35,(Math.log10(jt)+3)*.12)),_t<330&&(c.age||0)>1e9&&c.kind==="star"){O="\u0417\u0435\u043C\u043B\u0435\u043F\u043E\u0434\u043E\u0431\u043D\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430 (\u0441 \u0436\u0438\u0437\u043D\u044C\u044E)";let Yt=[[[.31,.48,.18],[.14,.27,.11]],[[.45,.25,.42],[.25,.12,.25]],[[.55,.35,.15],[.35,.18,.08]],[[.18,.42,.4],[.08,.25,.24]],[[.5,.45,.2],[.3,.27,.1]]];Ae=r.chance(.55)?Yt[0]:r.pick(Yt)}else O="\u041F\u043B\u0430\u043D\u0435\u0442\u0430 \u0437\u0435\u043C\u043D\u043E\u0433\u043E \u0442\u0438\u043F\u0430",Ae=[[.55,.47,.35],[.42,.36,.28]];else _t<130&&nt>.5?(Mt="titan",O="\u0425\u043E\u043B\u043E\u0434\u043D\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430 \u0441 \u043C\u0435\u0442\u0430\u043D\u043E\u0432\u043E\u0439 \u0434\u044B\u043C\u043A\u043E\u0439"):_t<250?(Mt=jt>.01?"frozen":"mars",O=jt>.01?"\u041B\u0435\u0434\u044F\u043D\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430":"\u0425\u043E\u043B\u043E\u0434\u043D\u0430\u044F \u043F\u0443\u0441\u0442\u044B\u043D\u043D\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430"):(Mt="desert",O="\u041F\u0443\u0441\u0442\u044B\u043D\u043D\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430");let ve=Math.min(15e3,8e3/Math.sqrt(Math.max(.2,T/9.8)));if(Q={kind:"terrain",preset:Mt,amp:ve,sea:Se,seaBias:ue,craters:Qt?nt<.05?.3:.02:.9,seed:z,lifeHue:Ae,tempK:_t},Qt){let pi=Tt?44:28.5,Yt=Hr*_t/(pi*Vr*T),Ie=nt/Math.max(_t,50)*288*(Tt?2.4:1);Mt==="venus"?W={H:Yt,top:Yt*12,rayleigh:[9e-6,75e-7,4e-6],mie:[8e-6,7e-6,5e-6],mieH:Yt,g:.7,absorb:[6e-7,14e-7,45e-7],thick:!0}:Mt==="titan"?W={H:Yt,top:Yt*12,rayleigh:[2e-6,26e-7,35e-7],mie:[9e-6,65e-7,3e-6],mieH:Yt*1.5,g:.75,absorb:[3e-7,16e-7,45e-7],thick:!0}:Mt==="mars"||Mt==="desert"?W={H:Yt,top:Yt*10,rayleigh:[58e-7*Ie,135e-7*Ie,331e-7*Ie],mie:[17e-6*Math.min(1,nt*3+.3),115e-7*Math.min(1,nt*3+.3),65e-7*Math.min(1,nt*3+.3)],mieH:Yt,g:.65,absorb:[0,2e-7,6e-7]}:W={H:Yt,top:Yt*12,rayleigh:[58e-7*Math.min(Ie,8),135e-7*Math.min(Ie,8),331e-7*Math.min(Ie,8)],mie:[21e-6,21e-6,21e-6],mieH:1200*Yt/8e3,g:.76,absorb:Mt==="earth"&&Ae&&O.includes("\u0436\u0438\u0437\u043D\u044C\u044E")?[65e-8,188e-8,85e-9]:[0,0,0]},Mt==="earth"||Mt==="ocean"?$={coverage:r.range(.35,.7),alt:Yt*.9,color:[1,1,1],opacity:.95,scale:r.range(3.5,6),speed:r.range(.5,2)*1e-5,seed:z%97}:Mt==="venus"?$={coverage:1,alt:Yt*3.5,color:Mt==="venus"&&_t<600?[.95,.93,.85]:[.96,.86,.66],opacity:1,scale:3,speed:4e-6,bands:.6,seed:z%97}:(Mt==="frozen"||Mt==="mars"||Mt==="desert")&&($={coverage:r.range(.03,.15),alt:Yt*1.5,color:[1,.97,.94],opacity:.6,scale:4,speed:1e-5,seed:z%97}),X=Mt==="titan"?"N\u2082, CH\u2084":Tt?"CO\u2082, N\u2082":Ae&&O.includes("\u0436\u0438\u0437\u043D\u044C\u044E")?"N\u2082, O\u2082, Ar":"N\u2082, CO\u2082, Ar"}else X="\u043D\u0435\u0442 (\u0441\u043B\u0435\u0434\u044B)";k.phys={T:_t,Teq:v,P:nt,albedo:E,wmf:jt,comp:X,locked:L}}k.cls=O,k.surf=Q,k.atmo=W,k.clouds=$,k.rings=tt,k.phys=k.phys||{T:_t,Teq:v,P:nt,albedo:E,comp:X,locked:L},k.phys.hz=s.a/Math.sqrt(Math.max(a,1e-6));let ft=new Wi(k);return a_(ft,s,r,i,n,w),ft}function a_(s,t,e,i,n,r){let a=s.mass,o=s.radius,c=s.orbit.a*(1-s.orbit.e)*Math.cbrt(a/(3*n.mass))*.35,u=[];if(t.kind==="gas"||t.kind==="icegiant"){let h=t.kind==="gas"?e.int(1,6):e.int(0,4),g=a*(t.kind==="gas"?2e-4:1e-4),x=o*e.range(3.5,6);for(let f=0;f<h&&x<c;f++){let m=g*Math.exp(e.normal()*.8)/h;u.push({a:x,m}),x*=e.range(1.5,2.3)}}else t.kind==="rocky"&&a>.05*cs&&(e.chance(.22)&&u.push({a:o*e.range(20,70),m:a*e.range(.003,.03)}),e.chance(.15)&&u.push({a:o*e.range(2.5,8),m:e.range(1e15,1e18),tiny:!0}));let d=0,p=us(s.pole.x,s.pole.y,s.pole.z);for(let h of u){if(h.a>c||h.a<o*2.5)continue;let g=r<180,x=g?1800:3300,f=Math.cbrt(3*h.m/(4*Math.PI*x)),m=Cn*Math.sqrt(h.a**3/(bi*(a+h.m))),_=(s.seed^(d+1)*2246822507)>>>0,S=Math.abs(e.normal()*.01),y=a/hs*Math.pow(o*6/h.a,5)*(S+.004)*400,E=g?e.pick(["ice","ice","europa","callisto","ganymede","enceladus"]):e.pick(["moon","moon","rock","mercury"]);y>1&&f>6e5&&(E=g?"europa":"io");let w=null,v="\u0421\u043F\u0443\u0442\u043D\u0438\u043A",T=0,P=r*Math.pow(.7,.25),R=Math.sqrt(2*bi*h.m/f);if(f>15e5&&P<130&&R>6*vh(P*1.5,28)&&e.chance(.4)){E="titan";let N=bi*h.m/(f*f),G=Hr*P/(28*Vr*N);w={H:G,top:G*12,rayleigh:[2e-6,26e-7,35e-7],mie:[9e-6,65e-7,3e-6],mieH:G*1.5,g:.75,absorb:[3e-7,16e-7,45e-7],thick:!0},T=e.range(.5,3),v="\u0421\u043F\u0443\u0442\u043D\u0438\u043A \u0441 \u043F\u043B\u043E\u0442\u043D\u043E\u0439 \u0430\u0442\u043C\u043E\u0441\u0444\u0435\u0440\u043E\u0439"}else E==="io"?v="\u0412\u0443\u043B\u043A\u0430\u043D\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0441\u043F\u0443\u0442\u043D\u0438\u043A":g?v="\u041B\u0435\u0434\u044F\u043D\u043E\u0439 \u0441\u043F\u0443\u0442\u043D\u0438\u043A":v="\u041A\u0430\u043C\u0435\u043D\u0438\u0441\u0442\u044B\u0439 \u0441\u043F\u0443\u0442\u043D\u0438\u043A";let L=new Wi({id:`${s.id}/${d}`,name:`${s.name} ${Bd(d)}`,kind:"moon",cls:v,mass:h.m,radius:f,orbit:new Rn({a:h.a,e:S,i:Math.abs(e.normal()*.5)*Te,node:e.range(0,Cn),peri:e.range(0,Cn),M0:e.range(0,Cn),epoch:0,period:m,frame:p}),rot:{period:m,pole:s.pole,locked:!0},surf:{kind:"terrain",preset:E,amp:Math.min(8e3,f*.012),craters:E==="io"||E==="titan"||E==="europa"?.05:.9,seed:_},atmo:w,phys:{T:P,P:T,albedo:g?.6:.12,comp:w?"N\u2082, CH\u2084":"\u043D\u0435\u0442",locked:!0},seed:_});s.add(L),d++}}var _h=new Map;function o_(s,t){let e=s*2+(t?1:0);return _h.has(e)||_h.set(e,new Ht(tf(s,t),1)),_h.get(e)}var xs=class{constructor(t,e,i,n,r){this.lod=t,this.face=e,this.level=i,this.ix=n,this.iy=r,this.children=null,this.mesh=null,this.state=0,this.lastUsed=0;let a=1<<i,o=2/a;this.u0=-1+n*o,this.v0=-1+r*o,this.size=o;let l=jd(e,this.u0+o/2,this.v0+o/2,[0,0,0]);this.dir=l,this.edge=t.R*(Math.PI/2)/a,this.ang=Math.PI/2/a*.75+.02/a,this.hmin=-t.amp,this.hmax=t.amp,this.hgrid=null}},bl=class{constructor(t,e,i={}){this.body=t,this.pool=e,this.R=t.radius;let n=t.surf;this.amp=n.amp*1.3+(n.craters||0)*.02*t.radius+(t.radius<32e4?t.radius*.3*(1-t.radius/32e4):0),this.params={key:t.id+":"+(n.seed||t.seed),R:t.radius,preset:n.preset,amp:n.amp,sea:!!n.sea,craters:n.craters||0,seed:n.seed||t.seed,palette:n.palette,lifeHue:n.lifeHue,tempK:n.tempK,seaBias:n.seaBias},this.N=i.N||32,this.group=new Qe,this.material=ef(t),this.roots=[];for(let r=0;r<6;r++)this.roots.push(new xs(this,r,0,0,0));this.maxLevel=Math.min(24,Math.max(0,Math.floor(Math.log2(this.R*Math.PI/2/this.N/.7)))),this.frame=0,this.visible=[],this.loaded=0,this.maxChunks=i.maxChunks||600,this.lodFactor=i.lodFactor||1,this.disposed=!1,this._fc={face:0,u:0,v:0}}setQuality(t,e,i){t!==this.N&&(this.N=t,this.clear()),this.lodFactor=e,this.maxChunks=i}clear(){let t=e=>{this._drop(e),e.children&&e.children.forEach(t),e.children=null};this.roots.forEach(t)}_drop(t){t.mesh&&(this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh=null,this.loaded--),t.state=0,t.hgrid=null}update(t,e){if(this.disposed)return;this.frame++;let i=Math.hypot(t.x,t.y,t.z);this.cam={x:t.x,y:t.y,z:t.z},this.camD=i,this.cdx=t.x/i,this.cdy=t.y/i,this.cdz=t.z/i;let n=this.R-this.amp,r=this.R+this.amp;this.horizon=i>n?Math.acos(Math.min(1,n/i))+Math.acos(Math.min(1,n/r)):Math.PI,this.k=Math.max(300,e)*this.lodFactor/(this.N*10);let a=this.visible;this.visible=[];for(let o of this.roots)this._select(o);for(let o of a)o.visible=!1;for(let o of this.visible)o.visible=!0;(this.frame%30===0||this.loaded>this.maxChunks)&&this._sweep()}_culled(t){let e=t.dir[0]*this.cdx+t.dir[1]*this.cdy+t.dir[2]*this.cdz;return Math.acos(Math.max(-1,Math.min(1,e)))-t.ang>this.horizon}_dist(t){let e=this.R+(t.hmin+t.hmax)*.5,i=t.dir[0]*e-this.cam.x,n=t.dir[1]*e-this.cam.y,r=t.dir[2]*e-this.cam.z;return Math.max(0,Math.sqrt(i*i+n*n+r*r)-t.edge*.71-(t.hmax-t.hmin)*.5)}_select(t){if(t.lastUsed=this.frame,t.level>0&&this._culled(t))return;let e=this._dist(t);if(t.level<this.maxLevel&&e<this.k*t.edge){if(!t.children){let r=t.level+1,a=t.ix*2,o=t.iy*2;t.children=[new xs(this,t.face,r,a,o),new xs(this,t.face,r,a+1,o),new xs(this,t.face,r,a,o+1),new xs(this,t.face,r,a+1,o+1)]}let n=!0;for(let r of t.children)r.lastUsed=this.frame,!r.mesh&&!this._culled(r)&&(n=!1,this._request(r,e));if((n||!t.mesh)&&n){for(let r of t.children)this._select(r);return}}t.mesh?this.visible.push(t.mesh):this._request(t,e)}_request(t,e){if(t.state!==0)return;t.state=1;let i=Math.min(e/t.edge,40)+t.level*.03;this.pool.submit({type:"chunk",params:this.params,face:t.face,level:t.level,ix:t.ix,iy:t.iy,N:this.N},i,n=>this._onChunk(t,n.r),()=>{let n=!this.disposed&&t.lastUsed>=this.frame-3;return n||(t.state=0),n})}_onChunk(t,e){if(this.disposed||t.state!==1)return;if(e.pos.length!==((this.N+1)**2+4*this.N)*3){t.state=0;return}let i=new fe;i.setAttribute("position",new Ht(e.pos,3)),i.setAttribute("normal",new Ht(e.nor,3)),i.setAttribute("tcol",new Ht(e.col,4,!0)),i.setAttribute("taux",new Ht(e.aux,2,!0)),i.setAttribute("dpos",new Ht(e.dpos,3)),i.setIndex(o_(this.N,e.flip)),i.boundingSphere=new Zi(new D,e.radius);let n=new me(i,this.material);n.position.set(e.center[0],e.center[1],e.center[2]),n.visible=!1,n.renderOrder=0,this.group.add(n),t.mesh=n,t.state=2,t.hgrid=e.hgrid,t.hmin=e.hmin,t.hmax=e.hmax,this.loaded++}_sweep(){let t=this.frame-(this.loaded>this.maxChunks?10:90),e=i=>{if(i.children){for(let n of i.children)e(n);i.children.every(n=>!n.mesh&&!n.children&&n.lastUsed<t&&n.state!==1)&&(i.children=null)}i.level>0&&i.lastUsed<t&&i.mesh&&this._drop(i)};this.roots.forEach(e)}get ready(){return this.roots.every(t=>t.mesh)}heightAt(t,e,i){let n=Math.hypot(t,e,i);t/=n,e/=n,i/=n;let r=Qd(t,e,i,this._fc),a=this.roots[r.face];if(!a.hgrid)return 0;for(;a.children;){let y=(r.u-a.u0)/a.size>=.5?1:0,E=(r.v-a.v0)/a.size>=.5?1:0,w=a.children[E*2+y];if(!w||!w.hgrid)break;a=w}let o=this.N,l=Math.min(o-1e-6,Math.max(0,(r.u-a.u0)/a.size*o)),c=Math.min(o-1e-6,Math.max(0,(r.v-a.v0)/a.size*o)),u=Math.floor(l),d=Math.floor(c),p=l-u,h=c-d,g=a.hgrid,x=o+1,f=g[d*x+u],m=g[d*x+u+1],_=g[(d+1)*x+u],S=g[(d+1)*x+u+1];return(f*(1-p)+m*p)*(1-h)+(_*(1-p)+S*p)*h}dispose(){this.disposed=!0,this.clear(),this.material.dispose()}};var ff=new Bt;function pf(s,t){let e=s.orient;return ff.set(e[0],e[1],e[2],0,e[3],e[4],e[5],0,e[6],e[7],e[8],0,0,0,0,1),t.setFromRotationMatrix(ff)}var wl=class{constructor(t){this.body=t,this.group=new Qe;let e=new Bs(1,64,32);this.mat=lf(t),this.mesh=new me(e,this.mat),this.mesh.scale.setScalar(t.radius),this.group.add(this.mesh),this.glow=cf(t.star.color),this.group.add(this.glow)}dispose(){this.mesh.geometry.dispose(),this.mat.dispose(),this.glow.material.dispose()}},Jr=class{constructor(t,e,i){this.body=t,this.lod=new bl(t,e,{N:i.terrainN,lodFactor:i.lodFactor,maxChunks:i.maxChunks}),this.group=this.lod.group,this.mat=this.lod.material,this.flat=0}dispose(){this.lod.dispose()}},Kr=class{constructor(t){this.body=t,this.group=new Qe,this.ringTex=t.rings?af(t.rings,t.radius):null,this.mat=rf(t,this.ringTex),this.flat=this.mat.uniforms.uFlat.value;let e=new Bs(1,128,80);this.mesh=new me(e,this.mat),this.mesh.scale.set(t.radius,t.radius*(1-this.flat),t.radius),this.group.add(this.mesh),t.rings&&(this.mat.uniforms.uRing.value.set(t.rings.inner/t.radius,t.rings.outer/t.radius),this.ring=l_(t,this.ringTex,this.flat),this.group.add(this.ring))}dispose(){this.mesh.geometry.dispose(),this.mat.dispose(),this.ring&&(this.ring.geometry.dispose(),this.ring.material.dispose(),this.ringTex.dispose())}};function l_(s,t,e){let i=s.rings,n=new Tr(i.inner,i.outer,256,4);n.rotateX(-Math.PI/2);let r=of(t,i.inner,i.outer,s.radius,e),a=new me(n,r);return a.renderOrder=5,a.frustumCulled=!1,a}var c_=`
${en}
uniform vec3 uBody; uniform float uFadeR;
out float vA;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float db = length(position - uBody);
  vA = smoothstep(uFadeR * 0.2, uFadeR, db);
  ${rn}
}`,h_=`
precision highp float;
${nn}
uniform vec3 uCol; uniform float uAlpha; in float vA; out vec4 fragColor;
void main() { fragColor = vec4(uCol * uAlpha * vA, 1.0); ${sn} }`,Tl=class{constructor(t,e){this.body=t,this.n=360,this.geo=new fe,this.pos=new Float32Array(this.n*3),this.geo.setAttribute("position",new Ht(this.pos,3)),this.mat=new ne({vertexShader:c_,fragmentShader:h_,glslVersion:ge,uniforms:{uCol:{value:new Gt(e)},uAlpha:{value:.5},uBody:{value:new D},uFadeR:{value:1}},blending:Xe,transparent:!0,depthWrite:!1}),this.line=new Mr(this.geo,this.mat),this.line.frustumCulled=!1,this.line.renderOrder=3,this.lastT=-1/0}rebuild(t){let e=this.body.orbit,i={x:0,y:0,z:0},n=e.e,r=t-e.epoch,a=e.M0+2*Math.PI*r/e.period;for(let o=0;o<this.n;o++){let l=o/this.n*Math.PI*2,u=l-n*Math.sin(l)-a;u=(u%(2*Math.PI)+2*Math.PI)%(2*Math.PI),e.position(t+u/(2*Math.PI)*e.period,i),this.pos[o*3]=i.x,this.pos[o*3+1]=i.y,this.pos[o*3+2]=i.z}this.geo.attributes.position.needsUpdate=!0,this.lastT=t}dispose(){this.geo.dispose(),this.mat.dispose()}},u_=`
${en}
in vec3 dcol; in float dI;
out vec3 vC; out float vI;
void main() {
  vC = dcol; vI = dI;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  ${rn}
  gl_PointSize = dI > 0.0005 ? clamp(2.5 + log2(max(dI, 1.0)) * 1.5, 2.5, 10.0) : 0.0;
}`,d_=`
precision highp float;
${nn}
in vec3 vC; in float vI; out vec4 fragColor;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0; float r2 = dot(p, p); if (r2 > 1.0) discard;
  float f = exp(-r2 * 4.0);
  fragColor = vec4(vC * min(vI, 6.0) * f * 1.4, 1.0);
  ${sn}
}`,El=class{constructor(t=128){this.max=t,this.geo=new fe,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.I=new Float32Array(t),this.geo.setAttribute("position",new Ht(this.pos,3)),this.geo.setAttribute("dcol",new Ht(this.col,3)),this.geo.setAttribute("dI",new Ht(this.I,1)),this.mat=new ne({vertexShader:u_,fragmentShader:d_,glslVersion:ge,blending:Xe,transparent:!0,depthTest:!0,depthWrite:!1}),this.points=new zi(this.geo,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=20,this.n=0}begin(){this.n=0}add(t,e,i,n,r,a=0){if(this.n>=this.max)return;let o=Math.hypot(t,e,i)||1,l=this.n*3,c=Math.max(.5,1-a*1.01/o);this.pos[l]=t*c,this.pos[l+1]=e*c,this.pos[l+2]=i*c,this.col[l]=n[0],this.col[l+1]=n[1],this.col[l+2]=n[2],this.I[this.n]=r,this.n++}end(){this.geo.setDrawRange(0,this.n),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.dcol.needsUpdate=!0,this.geo.attributes.dI.needsUpdate=!0}};var f_={planet:5214168,dwarf:10452952,moon:5812368},oi=new D,_w=new we,jr=new we,wi={x:0,y:0,z:0},Al=class{constructor(t,e){this.engine=t,this.pool=e,this.scene=t.scene,this.system=null,this.views=new Map,this.orbits=new Map,this.dots=new El(160),this.scene.add(this.dots.points),this.labels=[],this.atmoTarget=null,this.focus=null,this.quality=t.quality}setSystem(t){if(this.system!==t){for(let e of this.views.values())this.scene.remove(e.group),e.dispose();for(let e of this.orbits.values())this.scene.remove(e.line),e.dispose();this.views.clear(),this.orbits.clear(),this.system=t}}_view(t){let e=this.views.get(t);if(!e){if(t.isStarLike()?e=t.kind==="blackhole"?null:new wl(t):t.surf&&t.surf.kind==="gas"?e=new Kr(t):t.surf&&t.surf.kind==="terrain"&&(e=new Jr(t,this.pool,this.quality)),!e)return null;e.lastSeen=performance.now(),this.views.set(t,e),this.scene.add(e.group)}return e}update(t,e){let i=this.system;if(this.labels.length=0,this.dots.begin(),this.atmoTarget=null,this.bh=null,!i){this.dots.end();return}let n=e.camQuat;jr.copy(n).invert();let r=e.px,a=i.origin.sub(t,{x:0,y:0,z:0}),o=i.root,l=o.star?o.star.lum/Ii:0,c=performance.now(),u=0,d=null,p=0;for(let h of i.bodies){let g=a.x+h.rel.x,x=a.y+h.rel.y,f=a.z+h.rel.z,m=Math.sqrt(g*g+x*x+f*f);h._rel=h._rel||{x:0,y:0,z:0},h._rel.x=g,h._rel.y=x,h._rel.z=f,h._dist=m;let S=h.radius/m*r;if(h._px=S,h.kind==="planet"||h.kind==="dwarf"){let y=h.radius*50/m;y>p&&(p=y,d=h)}}d&&p<.05&&(d=null),this.bh=null;for(let h of i.bodies)h.kind==="blackhole"&&(!this.bh||h._dist<this.bh._dist)&&(this.bh=h);this.focus=d;for(let h of i.bodies){let g=h._rel.x,x=h._rel.y,f=h._rel.z,m=h._dist,_=h._px,S=o.rel.x-h.rel.x,y=o.rel.y-h.rel.y,E=o.rel.z-h.rel.z,w=Math.sqrt(S*S+y*y+E*E)||1,v=h===o?0:l/Math.pow(w/$e,2),T=o.star?o.star.color:[1,1,1],P=null,R=h.isStarLike();if(R?_>.25||m<.05*It:_>.45)P=this._view(h);else{let N=this.views.get(h);N&&(N.group.visible=!1,c-N.lastSeen>15e3&&(this.scene.remove(N.group),N.dispose(),this.views.delete(h)))}if(P)if(P.lastSeen=c,P.group.visible=!0,P.group.position.set(g,x,f),pf(h,P.group.quaternion),oi.set(S/w,y/w,E/w).applyQuaternion(jr),R)this._updateStar(P,h,m,_,e);else{let N=P.mat.uniforms;N.uSunDirV.value.copy(oi);let G=v*e.lightK;if(N.uSunCol.value.set(T[0]*G,T[1]*G,T[2]*G),N.uTime.value=e.time,this._occluders(h,N,a,o),P instanceof Jr){Gi(h.orient,-g,-x,-f,wi),P.lod.update(wi,r);let C=h.atmo;C?N.uSkyCol.value.set(C.rayleigh[0],C.rayleigh[1],C.rayleigh[2]).multiplyScalar(22e3*G*.3):N.uSkyCol.value.set(0,0,0),N.uDetail.value=e.quality.detail}else if(P instanceof Kr&&(Gi(h.orient,S/w,y/w,E/w,wi),N.uSunDirP.value.set(wi.x,wi.y,wi.z),P.ring)){let C=P.ring.material.uniforms;C.uSunDirP.value.set(wi.x,wi.y,wi.z),Gi(h.orient,-g,-x,-f,wi),C.uCamP.value.set(wi.x,wi.y,wi.z),C.uSunCol.value.copy(N.uSunCol.value)}}if(h.atmo&&!R){let N=(h.radius+h.atmo.top)/m;N>.0015&&N>u&&(u=N,this.atmoTarget={body:h,F:v,starCol:T,view:P})}if(!R&&_<=.6){let G=(1+(S*-g+y*-x+E*-f)/(w*m))*.5,k=(h.phys.albedo??.3)*v*G*Math.PI*p_(h.radius,m)*r*r*e.dotBoost,O=h.surf&&h.surf.kind==="gas"?[1,.92,.8]:[.95,.95,.95];k>1e-4&&this.dots.add(g,x,f,O,k,h.radius)}if(this._label(h,g,x,f,m,_,e),h.orbit&&e.showOrbits&&(e.uiK??1)>.005&&(h.parent===o||h.parent===d&&h.kind==="moon")){let N=this.orbits.get(h);N||(N=new Tl(h,f_[h.kind]||8952234),this.orbits.set(h,N),this.scene.add(N.line)),(Math.abs(e.time-N.lastT)>Math.max(N.body.orbit.period*.002,3600)||e.timeJump)&&N.rebuild(e.time);let G=h.parent._rel;N.line.position.set(G.x,G.y,G.z),N.line.visible=!0;let C=h.rel.x-h.parent.rel.x,z=h.rel.y-h.parent.rel.y,k=h.rel.z-h.parent.rel.z;N.mat.uniforms.uBody.value.set(C,z,k),N.mat.uniforms.uFadeR.value=Math.min(m*.6,h.orbit.a*.08);let O=e.selected===h;N.mat.uniforms.uAlpha.value=(O?.9:.4)*(h.kind==="moon"?.6:1)*(e.uiK??1)}else{let N=this.orbits.get(h);N&&(N.line.visible=!1)}}this.dots.end()}_updateStar(t,e,i,n,r){let a=e.star,o=a.lum/Ii/Math.pow(i/It,2);t.mat.uniforms.uI.value=Math.min(4e3,60+Math.sqrt(a.temp/5772)*400)*r.starDiskK,t.mat.uniforms.uTime.value=r.time*.002%1e3,t.mesh.visible=n>.5;let l=t.glow,c=Math.log10(Math.max(o,1e-8)),u=Math.min(.6,Math.max(.006,.012*Math.pow(Math.max(o,1e-6),.12))),d=Math.max(e.radius*3.2,i*u);l.material.uniforms.uSize.value=d,l.material.uniforms.uCore.value=Math.min(.95,e.radius/d),l.material.uniforms.uI.value=Math.min(30,.15*Math.pow(Math.max(o,1e-8),.35))*r.glowK,l.material.uniforms.uTime.value=r.time*.01%1e3,l.material.uniforms.uRays.value=r.quality.rays,l.visible=!0}_occluders(t,e,i,n){let r=[];t.parent&&t.parent!==n&&r.push(t.parent);for(let o of t.children)r.push(o);if(t.parent&&t.parent!==n)for(let o of t.parent.children)o!==t&&r.push(o);let a=0;for(let o of r){if(a>=4)break;oi.set(o._rel.x,o._rel.y,o._rel.z).applyQuaternion(jr),e.uOcc.value[a].set(oi.x,oi.y,oi.z,o.radius),a++}e.uNOcc.value=a,oi.set(n._rel.x,n._rel.y,n._rel.z).applyQuaternion(jr),e.uSunV.value.set(oi.x,oi.y,oi.z,n.radius)}_label(t,e,i,n,r,a,o){!o.labels||(oi.set(e,i,n).applyQuaternion(jr),oi.z>=0)||!(t.kind==="star"||t.kind==="planet"||t.kind==="dwarf"||o.selected===t||t.kind==="moon"&&t.parent===this.focus)||this.labels.push({body:t,vx:oi.x,vy:oi.y,vz:oi.z,d:r,px:a,name:t.name,kind:t.kind})}};function p_(s,t){let e=s/t;return e*e}var m_=`
precision highp float;
uniform sampler2D tScene; uniform sampler2D tDepth; uniform samplerCube tSky;
uniform mat4 uInvProj; uniform mat4 uProj; uniform mat3 uCamRot; uniform float uLogFar;
uniform vec3 uBH; uniform float uRs; uniform float uRmax;
uniform float uDiskOn; uniform vec3 uDiskN; uniform vec3 uDiskX; uniform float uDiskIn; uniform float uDiskOut;
uniform float uDiskT; uniform float uDiskI; uniform float uSpin; uniform float uTime;
uniform int uSteps; uniform float uSkyOn; uniform float uSkyI;
in vec2 vUv; out vec4 fragColor;
${tn}
${Td}

// \u0444\u043E\u043D \u0432 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0438 d (\u0432\u0438\u0434): \u0438\u0437 \u044D\u043A\u0440\u0430\u043D\u043D\u043E\u0433\u043E \u0431\u0443\u0444\u0435\u0440\u0430, \u0435\u0441\u043B\u0438 \u043F\u043E\u043F\u0430\u0434\u0430\u0435\u0442 \u0432 \u043A\u0430\u0434\u0440, \u0438\u043D\u0430\u0447\u0435 \u0438\u0437 \u043A\u0443\u0431\u0438\u0447\u0435\u0441\u043A\u043E\u0439 \u043A\u0430\u0440\u0442\u044B
vec3 background(vec3 d) {
  if (d.z < -1e-4) {
    vec4 c = uProj * vec4(d, 1.0);
    vec2 uv = c.xy / c.w * 0.5 + 0.5;
    if (uv.x > 0.002 && uv.x < 0.998 && uv.y > 0.002 && uv.y < 0.998) {
      // \u043D\u0435 \u0431\u0435\u0440\u0451\u043C \u043F\u0438\u043A\u0441\u0435\u043B\u0438, \u0437\u0430\u043A\u0440\u044B\u0442\u044B\u0435 \u0441\u0430\u043C\u043E\u0439 \u0434\u044B\u0440\u043E\u0439 (\u0442\u0430\u043C \u0443\u0436\u0435 \u0447\u0451\u0440\u043D\u043E\u0435)
      return texture(tScene, uv).rgb;
    }
  }
  return uSkyOn > 0.5 ? texture(tSky, normalize(uCamRot * d)).rgb * uSkyI : vec3(0.0);
}

// \u0438\u0437\u043B\u0443\u0447\u0435\u043D\u0438\u0435 \u0434\u0438\u0441\u043A\u0430 \u0432 \u0442\u043E\u0447\u043A\u0435 q (\u0441\u0438\u0441\u0442\u0435\u043C\u0430 \u0434\u044B\u0440\u044B), v \u2014 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u043B\u0443\u0447\u0430 (\u043E\u0442 \u043A\u0430\u043C\u0435\u0440\u044B)
vec4 diskAt(vec3 q, vec3 v) {
  float r = length(q);
  if (r < uDiskIn || r > uDiskOut) return vec4(0.0);
  // \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C \u0442\u043E\u043D\u043A\u043E\u0433\u043E \u0434\u0438\u0441\u043A\u0430
  float x = uDiskIn / r;
  float prof = pow(x, 0.75) * pow(max(1.0 - sqrt(x), 0.0), 0.25) * 2.2;
  // \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0432\u0440\u0430\u0449\u0435\u043D\u0438\u044F (\u0434\u043E\u043B\u0438 c) \u0438 \u0434\u043E\u043F\u043B\u0435\u0440
  vec3 tang = normalize(cross(uDiskN, q)) * uSpin;
  float beta = clamp(sqrt(0.5 / max(r - 1.0, 0.05)), 0.0, 0.95);
  float gam = 1.0 / sqrt(1.0 - beta * beta);
  float D = 1.0 / (gam * (1.0 + beta * dot(tang, v)));
  float g = D * sqrt(max(1.0 - 1.0 / r, 0.0));
  // \u0443\u0437\u043E\u0440: \u0441\u043F\u0438\u0440\u0430\u043B\u044C\u043D\u044B\u0435 \u0432\u043E\u043B\u043E\u043A\u043D\u0430, \u0432\u0440\u0430\u0449\u0430\u044E\u0449\u0438\u0435\u0441\u044F \u0441 \u043A\u0435\u043F\u043B\u0435\u0440\u043E\u0432\u0441\u043A\u043E\u0439 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C\u044E
  float ang = atan(dot(q, cross(uDiskN, uDiskX)), dot(q, uDiskX));
  float om = beta / r * 0.9;
  float ph = ang - om * uTime * uSpin * 6.0;
  vec3 np = vec3(log(r) * 11.0, cos(ph) * 3.0, sin(ph) * 3.0);
  float n = fbm3(np, 4) * 1.1 + 0.5;
  float rings = 0.75 + 0.25 * sin(log(r) * 40.0 + n * 3.0);
  float edge = smoothstep(uDiskIn, uDiskIn * 1.12, r) * smoothstep(uDiskOut, uDiskOut * 0.45, r);
  float dens = clamp(n * rings, 0.0, 1.5) * edge;
  float T = uDiskT * prof * g;
  vec3 col = blackbody(T) * pow(max(g, 0.0), 4.0) * prof * prof * dens * uDiskI;
  float a = clamp(dens * 0.75 * (0.4 + 0.6 * prof), 0.0, 0.9);
  return vec4(col, a);
}

void main() {
  vec3 scene = texture(tScene, vUv).rgb;
  vec4 vp = uInvProj * vec4(vUv * 2.0 - 1.0, -1.0, 1.0);
  vec3 dv = vp.xyz / vp.w;
  vec3 dir = normalize(dv);
  vec3 C = uBH;                  // \u0446\u0435\u043D\u0442\u0440 \u0434\u044B\u0440\u044B \u043E\u0442\u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u043A\u0430\u043C\u0435\u0440\u044B (\u0432\u0438\u0434, \u0432 Rs)
  float camR = length(C);
  float tc = dot(C, dir);
  vec3 cp = dir * tc - C;        // \u043E\u0442 \u0446\u0435\u043D\u0442\u0440\u0430 \u043A \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0435\u0439 \u0442\u043E\u0447\u043A\u0435 \u043B\u0443\u0447\u0430
  float b = length(cp);
  // \u043E\u0431\u044A\u0435\u043A\u0442 \u043F\u0435\u0440\u0435\u0434 \u0434\u044B\u0440\u043E\u0439 \u2014 \u043D\u0435 \u0442\u0440\u043E\u0433\u0430\u0435\u043C
  float dep = texture(tDepth, vUv).x;
  if (dep < 0.9999999) {
    float w = (exp2(dep * uLogFar) - 1.0) / uRs;
    float dist = w / max(-dir.z, 1e-6);
    if (dist < camR - uDiskOut * 1.2) { fragColor = vec4(scene, 1.0); return; }
  }
  float Rm = uRmax;
  if (b > Rm || (tc < 0.0 && camR > Rm)) {
    // \u0441\u043B\u0430\u0431\u043E\u0435 \u043F\u043E\u043B\u0435: \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0435 \u043D\u0430 \u0443\u0433\u043E\u043B (1+cos\u03B8)\xB7Rs/b
    float cth = clamp(dot(dir, C / camR), -1.0, 1.0);
    float alpha = (1.0 + cth) / max(b, 1e-3);
    if (alpha < 2e-4) { fragColor = vec4(scene, 1.0); return; }
    vec3 toB = -cp / b;
    vec3 d2 = normalize(dir * cos(alpha) + toB * sin(alpha));
    fragColor = vec4(background(d2), 1.0);
    return;
  }
  // \u0441\u0438\u043B\u044C\u043D\u043E\u0435 \u043F\u043E\u043B\u0435: \u0438\u043D\u0442\u0435\u0433\u0440\u0438\u0440\u0443\u0435\u043C \u043B\u0443\u0447
  vec3 p = -C;
  if (camR > Rm) p = dir * (tc - sqrt(max(Rm * Rm - b * b, 0.0))) - C;
  vec3 v = dir;
  vec3 hv = cross(p, v);
  float h2 = dot(hv, hv);
  vec3 acc = vec3(0.0);
  float T = 1.0;
  bool captured = false;
  for (int i = 0; i < 400; i++) {
    if (i >= uSteps) break;
    float r = length(p);
    if (r < 1.0) { captured = true; break; }
    if (r > Rm * 1.01 && dot(p, v) > 0.0) break;
    float dt = clamp(0.12 * (r - 0.6), 0.015, 4.0);
    // RK2 (\u0441\u0440\u0435\u0434\u043D\u044F\u044F \u0442\u043E\u0447\u043A\u0430)
    vec3 a1 = -1.5 * h2 * p / pow(r, 5.0);
    vec3 pm = p + v * dt * 0.5;
    vec3 vm = v + a1 * dt * 0.5;
    float rm = length(pm);
    vec3 a2 = -1.5 * h2 * pm / pow(rm, 5.0);
    vec3 pn = p + vm * dt;
    vec3 vn = normalize(v + a2 * dt);
    // \u043F\u0435\u0440\u0435\u0441\u0435\u0447\u0435\u043D\u0438\u0435 \u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u0438 \u0434\u0438\u0441\u043A\u0430
    if (uDiskOn > 0.5) {
      float s0 = dot(p, uDiskN), s1 = dot(pn, uDiskN);
      if (s0 * s1 < 0.0) {
        vec3 q = mix(p, pn, s0 / (s0 - s1));
        vec4 e = diskAt(q, vn);
        acc += T * e.rgb;
        T *= 1.0 - e.a;
        if (T < 0.02) break;
      }
    }
    p = pn; v = vn;
  }
  vec3 bg = captured ? vec3(0.0) : background(v);
  fragColor = vec4(acc + T * bg, 1.0);
}`,Rl=class{constructor(){this.pass=new Sn(m_,{tScene:{value:null},tDepth:{value:null},tSky:{value:null},uInvProj:{value:new Bt},uProj:{value:new Bt},uCamRot:{value:new Ct},uLogFar:{value:1},uBH:{value:new D},uRs:{value:1},uRmax:{value:40},uDiskOn:{value:0},uDiskN:{value:new D(0,1,0)},uDiskX:{value:new D(1,0,0)},uDiskIn:{value:3},uDiskOut:{value:20},uDiskT:{value:9e3},uDiskI:{value:1},uSpin:{value:1},uTime:{value:0},uSteps:{value:90},uSkyOn:{value:0},uSkyI:{value:1}}),this.active=!1}get uniforms(){return this.pass.uniforms}render(t,e,i,n,r){let a=this.pass.uniforms;a.tScene.value=e.texture,a.tDepth.value=n,a.uInvProj.value.copy(r.projectionMatrixInverse),a.uProj.value.copy(r.projectionMatrix),a.uCamRot.value.setFromMatrix4(r.matrixWorld),a.uLogFar.value=Math.log2(r.far+1),this.pass.render(t,i)}};var Ti=new we,Qr=new we,nr=new Bt,Ei=new D,Cl=new D,mf=new D,gf=new D(1,0,0),g_=new D(0,1,0),Pl=new D(0,0,-1),x_={x:0,y:0,z:0};function xf(s,t){let e=s.orient;return nr.set(e[0],e[1],e[2],0,e[3],e[4],e[5],0,e[6],e[7],e[8],0,0,0,0,1),t.setFromRotationMatrix(nr)}var Il=class{constructor(){this.pos=new se,this.frame=null,this.corot=!1,this.local={x:0,y:0,z:0},this.q=new we,this.qW=new we,this.userSpeed=2e6,this.speed=0,this.limiter=!0,this.landed=!1,this.eye=1.7,this.auto=null,this.alt=1/0,this.nearBody=null,this.prev=new se,this.vel=0,this.surfaceFn=null,this.events=[]}emit(t){this.events.push(t)}worldOffsetOfLocal(t){return this.frame?this.corot?Vi(this.frame.orient,this.local.x,this.local.y,this.local.z,t):(t.x=this.local.x,t.y=this.local.y,t.z=this.local.z,t):null}attach(t,e){let i=t.upos(new se),n=this.pos.sub(i,{});this._qWorld(this.qW),this.frame=t,this.corot=!!e,this.corot?(Gi(t.orient,n.x,n.y,n.z,this.local),xf(t,Ti).invert(),this.q.copy(Ti).multiply(this.qW)):(this.local.x=n.x,this.local.y=n.y,this.local.z=n.z,this.q.copy(this.qW))}detach(){this.frame&&(this._qWorld(this.qW),this._updatePos(),this.frame=null,this.corot=!1,this.q.copy(this.qW))}setCorot(t){!this.frame||t===this.corot||this.attach(this.frame,t)}_qWorld(t){return this.frame&&this.corot?t.copy(xf(this.frame,Ti)).multiply(this.q):t.copy(this.q)}_updatePos(){if(!this.frame)return;let t=this.worldOffsetOfLocal(x_);this.frame.upos(this.pos).add(t.x,t.y,t.z)}radialUp(t){let e=Math.hypot(this.local.x,this.local.y,this.local.z)||1;return t.set(this.local.x/e,this.local.y/e,this.local.z/e)}look(t,e){if(this.auto&&this.auto.phase!=="done"&&this.cancelAuto(),this.frame&&this.horizonLock){let n=this.radialUp(Ei);Ti.setFromAxisAngle(n,-t),this.q.premultiply(Ti);let r=Cl.copy(Pl).applyQuaternion(this.q),a=Math.asin(Math.max(-1,Math.min(1,r.dot(n)))),o=a-e;o=Math.max(-1.5,Math.min(1.5,o)),Ti.setFromAxisAngle(gf,o-a),this.q.multiply(Ti)}else Ti.setFromAxisAngle(g_,-t),this.q.multiply(Ti),Ti.setFromAxisAngle(gf,-e),this.q.multiply(Ti);this.q.normalize()}roll(t){Ti.setFromAxisAngle(Pl,t),this.q.multiply(Ti)}move(t,e,i,n){if(!t&&!e&&!i)return;this.auto&&this.auto.phase!=="done"&&this.cancelAuto();let r=this.effSpeed()*n;if(this.landed){let a=this.radialUp(Ei),o=Cl.copy(Pl).applyQuaternion(this.q);o.addScaledVector(a,-o.dot(a)).normalize();let l=mf.crossVectors(o,a).normalize(),c=Math.min(this.userSpeed,30)*n;this.local.x+=(o.x*i+l.x*t)*c,this.local.y+=(o.y*i+l.y*t)*c,this.local.z+=(o.z*i+l.z*t)*c,e>.3&&this.takeoff();return}Ei.set(t,e,-i).applyQuaternion(this.q).multiplyScalar(r),this.frame?(this.local.x+=Ei.x,this.local.y+=Ei.y,this.local.z+=Ei.z):this.pos.add(Ei.x,Ei.y,Ei.z)}effSpeed(){let t=this.userSpeed;return this.limiter&&isFinite(this.alt)&&(t=Math.min(t,Math.max(2,this.alt*1.2))),t}takeoff(){if(!this.landed)return;this.landed=!1;let t=this.radialUp(Ei),e=5;this.local.x+=t.x*e,this.local.y+=t.y*e,this.local.z+=t.z*e,this.emit({type:"toast",text:"\u0412\u0437\u043B\u0451\u0442"})}flyTo(t){this.landed=!1;let e=t.getUPos(),i=Math.max(1,this.pos.distTo(e)-t.radius),n=Math.max(1,t.arrive??t.radius*2.5),r=Math.min(n,i),a=Math.min(14,Math.max(2.5,1.8+.45*Math.log(Math.max(1,i/Math.max(r,1)))));this._qWorld(this.qW),this.frame&&this.detach();let o=this.pos.sub(e,{}),l=Math.hypot(o.x,o.y,o.z)||1;this.auto={target:t,phase:"turn",t:0,T:a,d0:i,d1:r,dir:{x:o.x/l,y:o.y/l,z:o.z/l},q0:this.qW.clone()},this.emit({type:"toast",text:`\u0410\u0432\u0442\u043E\u043F\u043E\u043B\u0451\u0442: ${t.name}`})}cancelAuto(){this.auto&&(this.auto=null,this.emit({type:"toast",text:"\u0410\u0432\u0442\u043E\u043F\u043E\u043B\u0451\u0442 \u043E\u0442\u043C\u0435\u043D\u0451\u043D"}))}_stepAuto(t){let e=this.auto,i=e.target.getUPos(),n=i.sub(this.pos,{}),r=Math.hypot(n.x,n.y,n.z)||1;if(Ei.set(n.x/r,n.y/r,n.z/r),nr.lookAt(new D(0,0,0),Ei,Cl.set(0,1,0).applyQuaternion(this.q)),Qr.setFromRotationMatrix(nr),e.phase==="turn"){e.t+=t;let a=Math.min(1,e.t/.9);this.q.slerpQuaternions(e.q0,Qr,a*a*(3-2*a)),a>=1&&(e.phase="fly",e.t=0);return}if(e.phase==="fly"){e.t+=t;let a=Math.min(1,e.t/e.T);a=a*a*(3-2*a);let o=Math.exp(Math.log(e.d0)*(1-a)+Math.log(e.d1)*a),l=e.target.radius;this.pos.copy(i).add(e.dir.x*(o+l),e.dir.y*(o+l),e.dir.z*(o+l)),this.q.slerp(Qr,Math.min(1,t*4)),e.t>=e.T&&(e.phase="done",this.auto=null,e.target.body&&this.attach(e.target.body,!1),this.emit({type:"arrive",target:e.target}))}}_level(t){let e=this.radialUp(Ei),i=Cl.copy(Pl).applyQuaternion(this.q),n=mf.crossVectors(i,e),r=n.length();if(r<.05)return;n.multiplyScalar(1/r);let a=new D().crossVectors(n,i).normalize();nr.makeBasis(n,a,i.clone().negate()),Qr.setFromRotationMatrix(nr),this.q.slerp(Qr,Math.min(1,t*2.5)),this.q.normalize()}update(t,e){if(this.prev.copy(this.pos),this.auto&&(this.frame&&this.detach(),this._stepAuto(e)),!this.auto&&t&&this._frames(t),this.frame&&(this._surface(),this._updatePos()),this.frame&&this.horizonLock&&!this.auto&&this._level(e),this._qWorld(this.qW),this._nearest(t),this.frame&&this._pf===this.frame&&this._pc===this.corot){let i=this.local,n=this._pl;this.vel=e>0?Math.hypot(i.x-n.x,i.y-n.y,i.z-n.z)/e:0}else!this.frame&&t&&this._pf===null?this.vel=e>0?this.pos.distTo(this.prev)/e:0:this.vel=this.vel||0;this._pf=this.frame,this._pc=this.corot,this._pl=this._pl||{x:0,y:0,z:0},this._pl.x=this.local.x,this._pl.y=this.local.y,this._pl.z=this.local.z,!this.frame&&!t&&(this.vel=e>0?this.pos.distTo(this.prev)/e:0)}_frames(t){if(this.frame&&this.frame.system!==t&&this.detach(),this.frame&&Math.hypot(this.local.x,this.local.y,this.local.z)>this.frame.influence()*1.3){let r=this.frame.parent;this.detach(),this.landed=!1,r&&r.kind!=="star"&&this.pos.distTo(r.upos(new se))<r.influence()&&this.attach(r,!1)}let e=null,i=1/0;for(let n of t.bodies){if(n===this.frame||n.isStarLike()&&n===t.root)continue;let r=this.pos.distTo(n.upos(vf)),a=n.influence();r<a&&r/a<i&&(i=r/a,e=n)}if(e&&(!this.frame||e.parent===this.frame)&&this.attach(e,!1),this.frame&&this.frame.surf&&this.frame.surf.kind==="terrain"){let n=Math.hypot(this.local.x,this.local.y,this.local.z),r=this.frame.radius,a=n<r*1.12+2e4;a!==this.corot&&this.setCorot(a),this.horizonLock=n<r*1.05+5e4}else this.horizonLock=!1}_surface(){let t=this.frame;if(!t||!t.surf)return;let e=Math.hypot(this.local.x,this.local.y,this.local.z),i=t.radius;if(t.surf.kind==="terrain"&&this.corot&&this.surfaceFn){let r=this.surfaceFn(t,this.local);r!=null&&(i=t.radius+r)}else t.surf.kind==="gas"&&(i=t.radius*.985);let n=i+(t.surf.kind==="terrain"?this.eye:0);if(this.landed){let r=n/e;this.local.x*=r,this.local.y*=r,this.local.z*=r,this.alt=this.eye;return}if(e<n){let r=n/e;this.local.x*=r,this.local.y*=r,this.local.z*=r,t.surf.kind==="terrain"&&this.corot?(this.landed=!0,this.emit({type:"landed",body:t})):t.surf.kind==="gas"&&this.emit({type:"toast",text:"\u041F\u043E\u0441\u0430\u0434\u043A\u0430 \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u0430: \u0443 \u0433\u0430\u0437\u043E\u0432\u043E\u0433\u043E \u0433\u0438\u0433\u0430\u043D\u0442\u0430 \u043D\u0435\u0442 \u0442\u0432\u0451\u0440\u0434\u043E\u0439 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438",once:"gas"})}}_nearest(t){if(this.alt=1/0,this.nearBody=null,!!t){for(let e of t.bodies){let i;e===this.frame?i=Math.hypot(this.local.x,this.local.y,this.local.z):i=this.pos.distTo(e.upos(vf));let n=i-e.radius;e===this.frame&&this.landed&&(n=this.eye),n<this.alt&&(this.alt=n,this.nearBody=e)}if(this.frame&&this.frame.surf&&this.frame.surf.kind==="terrain"&&this.surfaceFn&&this.corot){let e=this.surfaceFn(this.frame,this.local);e!=null&&(this.alt=Math.min(this.alt,Math.hypot(this.local.x,this.local.y,this.local.z)-this.frame.radius-e))}}}serialize(){return this._updatePos(),{pos:this.pos.toJSON(),q:this.qW.toArray(),speed:this.userSpeed,frame:this.frame?this.frame.id:null}}},vf=new se;var Ll=class{constructor(t,e,i){this.canvas=t,this.joy={x:0,y:0,active:!1,id:null},this.vert=0,this.lookDX=0,this.lookDY=0,this.speedMul=1,this.taps=[],this.keys=new Set,this.touches=new Map,this.pinch=null,this.opts=i||{},this.sens=.0042,this._bindTouch(),this._bindMouse(),this._bindKeys(),this._bindJoystick(e)}_bindTouch(){let t=this.canvas;t.addEventListener("touchstart",i=>{i.preventDefault();for(let n of i.changedTouches)this.touches.set(n.identifier,{x:n.clientX,y:n.clientY,x0:n.clientX,y0:n.clientY,t0:performance.now(),moved:0});if(this.touches.size===2){let[n,r]=[...this.touches.values()];this.pinch={d:Math.hypot(n.x-r.x,n.y-r.y)};for(let a of this.touches.values())a.moved=999}},{passive:!1}),t.addEventListener("touchmove",i=>{i.preventDefault();for(let n of i.changedTouches){let r=this.touches.get(n.identifier);if(!r)continue;let a=n.clientX-r.x,o=n.clientY-r.y;r.moved+=Math.abs(a)+Math.abs(o),r.x=n.clientX,r.y=n.clientY,this.touches.size===1&&(this.lookDX+=a*this.sens,this.lookDY+=o*this.sens)}if(this.touches.size===2&&this.pinch){let[n,r]=[...this.touches.values()],a=Math.hypot(n.x-r.x,n.y-r.y);this.pinch.d>10&&(this.speedMul*=Math.pow(a/this.pinch.d,2.2)),this.pinch.d=a}},{passive:!1});let e=i=>{i.preventDefault();for(let n of i.changedTouches){let r=this.touches.get(n.identifier);r&&r.moved<12&&performance.now()-r.t0<450&&this.touches.size===1&&this.taps.push({x:n.clientX,y:n.clientY}),this.touches.delete(n.identifier)}this.touches.size<2&&(this.pinch=null)};t.addEventListener("touchend",e,{passive:!1}),t.addEventListener("touchcancel",e,{passive:!1})}_bindMouse(){let t=this.canvas,e=null;t.addEventListener("mousedown",i=>{e={x:i.clientX,y:i.clientY,moved:0,t0:performance.now(),b:i.button}}),window.addEventListener("mousemove",i=>{if(!e)return;let n=i.clientX-e.x,r=i.clientY-e.y;e.moved+=Math.abs(n)+Math.abs(r),e.x=i.clientX,e.y=i.clientY,this.lookDX+=n*this.sens*.8,this.lookDY+=r*this.sens*.8}),window.addEventListener("mouseup",i=>{e&&e.moved<5&&performance.now()-e.t0<400&&this.taps.push({x:i.clientX,y:i.clientY}),e=null}),t.addEventListener("wheel",i=>{i.preventDefault(),this.speedMul*=Math.pow(1.25,-Math.sign(i.deltaY))},{passive:!1}),t.addEventListener("contextmenu",i=>i.preventDefault())}_bindKeys(){window.addEventListener("keydown",t=>{t.target&&(t.target.tagName==="INPUT"||t.target.tagName==="TEXTAREA")||(this.keys.add(t.code),(t.code==="Equal"||t.code==="NumpadAdd")&&(this.speedMul*=3),(t.code==="Minus"||t.code==="NumpadSubtract")&&(this.speedMul/=3),this.opts.onKey&&this.opts.onKey(t))}),window.addEventListener("keyup",t=>this.keys.delete(t.code)),window.addEventListener("blur",()=>this.keys.clear())}_bindJoystick(t){if(!t)return;let e=t.querySelector(".knob"),i=()=>t.clientWidth/2,n=(o,l)=>{let c=t.getBoundingClientRect(),u=(o-(c.left+c.width/2))/i(),d=(l-(c.top+c.height/2))/i(),p=Math.hypot(u,d);p>1&&(u/=p,d/=p),this.joy.x=u,this.joy.y=-d,e.style.transform=`translate(${u*i()*.6}px, ${d*i()*.6}px)`},r=()=>{this.joy.x=0,this.joy.y=0,this.joy.active=!1,this.joy.id=null,e.style.transform=""};t.addEventListener("touchstart",o=>{o.preventDefault(),o.stopPropagation();let l=o.changedTouches[0];this.joy.id=l.identifier,this.joy.active=!0,n(l.clientX,l.clientY)},{passive:!1}),t.addEventListener("touchmove",o=>{o.preventDefault(),o.stopPropagation();for(let l of o.changedTouches)l.identifier===this.joy.id&&n(l.clientX,l.clientY)},{passive:!1}),t.addEventListener("touchend",o=>{o.preventDefault();for(let l of o.changedTouches)l.identifier===this.joy.id&&r()},{passive:!1}),t.addEventListener("touchcancel",r);let a=!1;t.addEventListener("mousedown",o=>{a=!0,o.stopPropagation(),n(o.clientX,o.clientY)}),window.addEventListener("mousemove",o=>{a&&n(o.clientX,o.clientY)}),window.addEventListener("mouseup",()=>{a&&(a=!1,r())})}bindHold(t,e){let i=r=>{r.preventDefault(),e(!0),t.classList.add("on")},n=r=>{r.preventDefault(),e(!1),t.classList.remove("on")};t.addEventListener("touchstart",i,{passive:!1}),t.addEventListener("touchend",n),t.addEventListener("touchcancel",n),t.addEventListener("mousedown",i),t.addEventListener("mouseup",n),t.addEventListener("mouseleave",n)}consume(){let t=this.keys,e=this.joy.x,i=this.joy.y,n=this.vert;(t.has("KeyW")||t.has("ArrowUp"))&&(i+=1),(t.has("KeyS")||t.has("ArrowDown"))&&(i-=1),(t.has("KeyA")||t.has("ArrowLeft"))&&(e-=1),(t.has("KeyD")||t.has("ArrowRight"))&&(e+=1),(t.has("KeyR")||t.has("Space"))&&(n+=1),(t.has("KeyF")||t.has("KeyC"))&&(n-=1);let r=0;t.has("KeyQ")&&(r+=1),t.has("KeyE")&&(r-=1);let a={mx:e,my:n,mz:i,roll:r,lookDX:this.lookDX,lookDY:this.lookDY,speedMul:this.speedMul,taps:this.taps};return this.lookDX=0,this.lookDY=0,this.speedMul=1,this.taps=[],a}};var he=(s,t=2)=>{if(!isFinite(s))return"\u221E";let e=Math.abs(s);return e!==0&&(e>=1e6||e<.001)?s.toExponential(t).replace("e+","\xB710^").replace("e-","\xB710^-"):s.toLocaleString("ru-RU",{maximumFractionDigits:t,minimumFractionDigits:0})},Ee=he;function re(s){let t=Math.abs(s);return t<1e3?`${he(s,1)} \u043C`:t<1e7*1e3&&t<.05*$e?`${he(s/1e3,t<1e5?2:0)} \u043A\u043C`:t<.2*It?`${he(s/$e,t<10*$e?3:1)} \u0430.\u0435.`:t<1e3*It?`${he(s/It,2)} \u0441\u0432. \u043B\u0435\u0442`:t<1e6*It?`${he(s/It/1e3,2)} \u0442\u044B\u0441. \u0441\u0432. \u043B\u0435\u0442`:t<1e9*It?`${he(s/It/1e6,2)} \u043C\u043B\u043D \u0441\u0432. \u043B\u0435\u0442`:`${he(s/It/1e9,2)} \u043C\u043B\u0440\u0434 \u0441\u0432. \u043B\u0435\u0442`}function sr(s){let t=Math.abs(s);return t<.05?"0 \u043C/\u0441":t<1e3?`${he(s,1)} \u043C/\u0441`:t<.01*bn?`${he(s/1e3,1)} \u043A\u043C/\u0441`:t<100*bn?`${he(s/bn,2)} c`:t<.1*It?`${he(s/$e,2)} \u0430.\u0435./\u0441`:t<1e3*It?`${he(s/It,2)} \u0441\u0432.\u0433./\u0441`:t<1e6*It?`${he(s/It/1e3,2)} \u0442\u044B\u0441. \u0441\u0432.\u0433./\u0441`:`${he(s/It/1e6,2)} \u043C\u043B\u043D \u0441\u0432.\u0433./\u0441`}function rr(s){return s>.05*si?`${he(s/si,3)} M\u2609`:s>.1*hs?`${he(s/hs,3)} M\u2643`:s>1e-4*cs?`${he(s/cs,3)} M\u2295`:`${he(s,2)} \u043A\u0433`}function ta(s){return s>2e8?`${he(s/6957e5,3)} R\u2609 (${re(s)})`:s>.3*Yn?`${he(s/1e3,0)} \u043A\u043C (${he(s/Yn,2)} R\u2295)`:re(s)}function vs(s){let t=Math.abs(s),e=s<0?"\u2212":"";return t<120?`${e}${he(t,1)} \u0441`:t<2*3600?`${e}${he(t/60,1)} \u043C\u0438\u043D`:t<2*He?`${e}${he(t/3600,2)} \u0447`:t<Js?`${e}${he(t/He,2)} \u0441\u0443\u0442`:`${e}${he(t/Js,2)} \u043B\u0435\u0442`}function yh(s){return`${he(s,0)} K (${he(s-273.15,0)} \xB0C)`}var Nt=s=>document.getElementById(s),Dl=class{constructor(t){this.g=t,this.open=null,this._toastT=0,this.onceShown=new Set,document.querySelectorAll("[data-close]").forEach(e=>e.addEventListener("click",()=>this.close(e.dataset.close))),Nt("bSearch").onclick=()=>this.toggle("searchPanel"),Nt("bTime").onclick=()=>this.toggle("timePanel"),Nt("bSet").onclick=()=>this.toggle("settingsPanel"),Nt("bMap").onclick=()=>{this.close(),this.g.map.show()},Nt("bHome").onclick=()=>this.g.goHome(),Nt("pGo").onclick=()=>{this.g.selected&&(this.g.flyToSelected(),this.close("panel"))},Nt("pMore").onclick=()=>this.g.selectedMore(),Nt("bLand").onclick=()=>this.g.cam.takeoff(),Nt("bStop").onclick=()=>this.g.cam.cancelAuto(),Nt("bSlow").onclick=()=>this.g.speedStep(-1),Nt("bFast").onclick=()=>this.g.speedStep(1),this._buildTime(),this._buildSettings(),this._buildSearch();for(let e of["panel","searchPanel","timePanel","settingsPanel","side","vbtns","speedbar","ctx"])Nt(e).addEventListener("touchstart",n=>n.stopPropagation(),{passive:!0})}toggle(t){this.open===t?this.close(t):(this.close(),Nt(t).classList.remove("hidden"),this.open=t,t==="searchPanel"&&(this.renderSearch(""),setTimeout(()=>Nt("sInput").focus(),50)),t==="timePanel"&&this.refreshTime(),t==="settingsPanel"&&this._buildSettings())}close(t){let e=t?[t]:["panel","searchPanel","timePanel","settingsPanel"];if(t==="mapPanel"){this.g.map.hide();return}for(let i of e)Nt(i).classList.add("hidden");(!t||t===this.open)&&(this.open=null),(t==="panel"||!t)&&this.g.selectedPanelClosed?.()}toast(t,e){if(e){if(this.onceShown.has(e))return;this.onceShown.add(e)}let i=Nt("toast");i.textContent=t,i.classList.add("show"),clearTimeout(this._toastT),this._toastT=setTimeout(()=>i.classList.remove("show"),2600)}loading(t,e){let i=Nt("loading");if(e){i.style.opacity="0",setTimeout(()=>i.remove(),700);return}Nt("loadMsg").textContent=t}hud(t){Nt("locName").textContent=t.loc,Nt("locSub").textContent=t.locSub,Nt("spdVal").textContent=t.speed,Nt("spdSub").textContent=t.speedSub,Nt("speedTxt").textContent=t.speedSet,Nt("dateVal").textContent=t.date,Nt("tsVal").textContent=t.ts,Nt("fps").textContent=t.fps,Nt("bLand").classList.toggle("hidden",!t.landed),Nt("bStop").classList.toggle("hidden",!t.auto),this.open==="timePanel"&&(Nt("tDate").textContent=t.date)}showObject(t){Nt("pName").textContent=t.name,Nt("pClass").textContent=t.cls||"";let e=t.rows.filter(i=>i&&i[1]!=null&&i[1]!=="").map(([i,n])=>`<tr><td>${i}</td><td>${n}</td></tr>`).join("");if(Nt("pBody").innerHTML=`${e?`<table class="kv">${e}</table>`:""}${t.note?`<div class="note">${t.note}</div>`:""}`,t.list)for(let i of t.list){let n=document.createElement("div");n.className="res",n.innerHTML=`<div>${i.name}<div class="k" style="text-align:left">${i.sub||""}</div></div><div class="k">\u203A</div>`,n.onclick=i.onClick,Nt("pBody").appendChild(n)}Nt("pBody").scrollTop=0,Nt("pGo").textContent=t.goText||"\u041B\u0435\u0442\u0435\u0442\u044C \u0441\u044E\u0434\u0430",Nt("pGo").classList.toggle("hidden",!!t.noGo),Nt("pMore").textContent=t.moreText||"",Nt("pMore").classList.toggle("hidden",!t.moreText),this.open!=="panel"&&(this.close(),Nt("panel").classList.remove("hidden"),this.open="panel")}_buildTime(){let t=[["\u25FC \u041F\u0430\u0443\u0437\u0430",0],["\xD71",1],["\xD710",10],["\xD7100",100],["\xD71000",1e3],["\xD710\u2074",1e4],["\xD710\u2075",1e5],["\xD710\u2076",1e6],["\xD710\u2077",1e7],["\u2212\xD71000",-1e3],["\u2212\xD710\u2075",-1e5],["\u0421\u0435\u0439\u0447\u0430\u0441","now"]],e=Nt("tBtns");e.innerHTML="";for(let[i,n]of t){let r=document.createElement("button");r.textContent=i,r.onclick=()=>{this.g.setTimeScale(n),this.refreshTime()},r.dataset.v=n,e.appendChild(r)}}refreshTime(){let t=this.g.clock;for(let e of Nt("tBtns").children){let i=e.dataset.v;e.classList.toggle("sel",i==="now"?!1:Number(i)===0?t.paused:!t.paused&&Number(i)===t.scale)}}_buildSettings(){let t=this.g.settings,e=(i,n)=>`<div class="seg">${n.map(([r,a])=>`<button data-k="${i}" data-v="${r}" class="${String(t[i])===String(r)?"sel":""}">${a}</button>`).join("")}</div>`;Nt("setBody").innerHTML=`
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
      <div class="note">\u0411\u0435\u0437\u0431\u0440\u0435\u0436\u044C\u0435 \xB7 \u0432\u0441\u0435 \u0442\u0435\u043A\u0441\u0442\u0443\u0440\u044B \u0438 \u043E\u0431\u044A\u0435\u043A\u0442\u044B \u0433\u0435\u043D\u0435\u0440\u0438\u0440\u0443\u044E\u0442\u0441\u044F \u043F\u0440\u043E\u0446\u0435\u0434\u0443\u0440\u043D\u043E.</div>`,Nt("setBody").querySelectorAll("button[data-k]").forEach(i=>{i.onclick=()=>{let n=i.dataset.v;n==="true"?n=!0:n==="false"?n=!1:isNaN(Number(n))||(n=Number(n)),this.g.setSetting(i.dataset.k,n),this._buildSettings()}})}_buildSearch(){let t=Nt("sInput");t.addEventListener("input",()=>this.renderSearch(t.value)),t.addEventListener("keydown",i=>{if(i.key==="Enter"){let n=this._results&&this._results[0];n&&this._pick(n)}});let e=this.g.searchChips();Nt("sChips").innerHTML="";for(let[i,n]of e){let r=document.createElement("button");r.textContent=i,r.onclick=()=>this.g.findNearest(n),Nt("sChips").appendChild(r)}}renderSearch(t){let e=this.g.search(t);this._results=e,Nt("sResults").innerHTML=e.length?"":`<div class="note">${t?"\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E \u0441\u0440\u0435\u0434\u0438 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0438\u0445 \u043E\u0431\u044A\u0435\u043A\u0442\u043E\u0432. \u041A\u043E\u0434 \u0437\u0432\u0435\u0437\u0434\u044B \u0438\u043C\u0435\u0435\u0442 \u0432\u0438\u0434 \xAB\u041C\u041F 5:-1003:2:15:0\xBB.":"\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435. \u041D\u0438\u0436\u0435 \u2014 \u043E\u0431\u044A\u0435\u043A\u0442\u044B \u0440\u044F\u0434\u043E\u043C."}</div>`;for(let i of e){let n=document.createElement("div");n.className="res",n.innerHTML=`<div>${i.name}<div class="k" style="text-align:left">${i.kind}</div></div><div class="k">${i.dist||""}</div>`,n.onclick=()=>this._pick(i),Nt("sResults").appendChild(n)}}_pick(t){this.close("searchPanel"),this.g.select(t.sel)}};var Nl=class{constructor(t){this.c=t,this.ctx=t.getContext("2d"),this.w=1,this.h=1,this.dpr=1,this.f=1,this.rects=[],this.resize()}resize(){let t=Math.min(2,window.devicePixelRatio||1);this.dpr=t,this.w=window.innerWidth,this.h=window.innerHeight,this.c.width=Math.round(this.w*t),this.c.height=Math.round(this.h*t)}begin(t){let e=this.ctx;e.setTransform(this.dpr,0,0,this.dpr,0,0),e.clearRect(0,0,this.w,this.h),this.f=this.h/2/Math.tan(t*Math.PI/360),this.rects.length=0}project(t,e,i,n){if(i>=0)return null;let r=this.f/-i;return n.x=this.w/2+t*r,n.y=this.h/2-e*r,n}onScreen(t,e=0){return t.x>-e&&t.x<this.w+e&&t.y>-e&&t.y<this.h+e}_free(t,e,i,n){for(let r of this.rects)if(t<r[2]&&i>r[0]&&e<r[3]&&n>r[1])return!1;return this.rects.push([t,e,i,n]),!0}label(t,e,i,n={}){let r=this.ctx,a=Math.max(n.r||0,0);r.font=`${n.bold?"600 ":""}${n.size||12}px system-ui, sans-serif`;let o=r.measureText(i).width,l=a>22,c=l?t-o/2:t+Math.max(a,4)+6,u=l?e-a-8:e+4;return!n.force&&!this._free(c-2,u-12,c+o+2,u+4)?!1:(r.globalAlpha=n.alpha??.9,n.ring!==!1&&!l&&(r.strokeStyle=n.color||"rgba(160,200,255,0.8)",r.lineWidth=1,r.beginPath(),r.arc(t,e,Math.max(a+3,5),0,Math.PI*2),r.stroke()),r.fillStyle="rgba(0,0,0,0.55)",r.fillText(i,c+1,u+1),r.fillStyle=n.color||"#cfe0ff",r.fillText(i,c,u),n.sub&&(r.font="10px system-ui, sans-serif",r.fillStyle="rgba(170,185,220,0.85)",r.fillText(n.sub,c,u+12)),r.globalAlpha=1,!0)}brackets(t,e,i,n="#ffb86b"){let r=this.ctx,a=Math.max(i+8,14),o=Math.min(10,a*.6);r.strokeStyle=n,r.lineWidth=1.5,r.globalAlpha=.95,r.beginPath();for(let[l,c]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let u=t+l*a,d=e+c*a;r.moveTo(u,d-c*o),r.lineTo(u,d),r.lineTo(u-l*o,d)}r.stroke(),r.globalAlpha=1}edgeArrow(t,e,i,n,r="#ffb86b"){let a=this.ctx,o=t,l=-e;i>0&&Math.abs(o)+Math.abs(l)<1e-9&&(o=1);let c=Math.hypot(o,l)||1;o/=c,l/=c;let u=34,d=this.w/2-u,p=this.h/2-u,h=Math.min(d/Math.max(Math.abs(o),1e-6),p/Math.max(Math.abs(l),1e-6)),g=this.w/2+o*h,x=this.h/2+l*h;a.save(),a.translate(g,x),a.rotate(Math.atan2(l,o)),a.fillStyle=r,a.globalAlpha=.85,a.beginPath(),a.moveTo(12,0),a.lineTo(-6,-8),a.lineTo(-6,8),a.closePath(),a.fill(),a.restore(),a.font="11px system-ui, sans-serif",a.fillStyle=r;let f=a.measureText(n).width;a.fillText(n,Math.min(this.w-f-6,Math.max(6,g-f/2)),x+(l>0?-16:22)),a.globalAlpha=1}diamond(t,e,i="#7fd0ff"){let n=this.ctx;n.strokeStyle=i,n.lineWidth=1.5,n.beginPath(),n.moveTo(t,e-9),n.lineTo(t+9,e),n.lineTo(t,e+9),n.lineTo(t-9,e),n.closePath(),n.stroke()}};var li=s=>document.getElementById(s),Ul=class{constructor(t){this.g=t,this.panel=li("mapPanel"),this.canvas=li("mapCanvas"),this.ctx=this.canvas.getContext("2d"),this.open=!1,this.cx=0,this.cz=0,this.scale=120,this.img=null,this.imgL=1,this.stars=[],this.starsKey="",this.sel=null,this.cellCache=new Map,this.dirty=!0,this._t=0,li("mapZoomIn").onclick=()=>this.zoom(1/2.5),li("mapZoomOut").onclick=()=>this.zoom(2.5),li("mapCenter").onclick=()=>{this._center(),this.dirty=!0},this.mode="galaxy",this.uScale=2e4,li("mapMode").onclick=()=>{this.setMode(this.mode==="galaxy"?"universe":"galaxy")},this._bind()}resize(){let t=Math.min(2,window.devicePixelRatio||1);this.dpr=t,this.w=window.innerWidth,this.h=window.innerHeight,this.canvas.width=Math.round(this.w*t),this.canvas.height=Math.round(this.h*t),this.canvas.style.width=this.w+"px",this.canvas.style.height=this.h+"px",this.dirty=!0}show(){this.g.ui.close(),this.panel.classList.remove("hidden"),this.open=!0,this._shownOnce||(this.scale=120,this._shownOnce=!0),this.setMode(this.g.galModel?this.mode:"universe"),this.resize()}setMode(t){t==="galaxy"&&!this.g.galModel&&(this.g.ui.toast("\u0412\u044B \u0432\u043D\u0435 \u0433\u0430\u043B\u0430\u043A\u0442\u0438\u043A \u2014 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u043A\u0430\u0440\u0442\u0430 \u0412\u0441\u0435\u043B\u0435\u043D\u043D\u043E\u0439"),t="universe"),t!==this.mode&&(t==="universe"?(this.gScale=this.scale,this.scale=this.uScale):(this.uScale=this.scale,this.scale=this.gScale||120)),this.mode=t,this.sel=null,li("mapMode").textContent=t==="galaxy"?"\u0412\u0441\u0435\u043B\u0435\u043D\u043D\u0430\u044F":"\u0413\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0430",this._center(),this.dirty=!0,this._info()}_center(){if(this.mode==="universe"){let t=this.g.camLY;this.cx=t.x,this.cz=t.z}else{let t=this.g.camLocal;this.cx=t.x,this.cz=t.z}}hide(){this.panel.classList.add("hidden"),this.open=!1}zoom(t,e,i){let n=this.mode==="universe"?Math.min(2e5,Math.max(300,this.scale*t)):Math.min(400,Math.max(.02,this.scale*t));if(e!=null){let r=this.cx+(e-this.w/2)*this.scale,a=this.cz+(i-this.h/2)*this.scale;this.cx=r-(e-this.w/2)*n,this.cz=a-(i-this.h/2)*n}this.scale=n,this.dirty=!0}setGalaxyData(t,e){if(this.imgGal=t,e.img&&e.imgN)return this._setAnalytic(t,e);let i=768,n=t.radius*1.3,r=new Float32Array(i*i*3),a=new Float32Array(i*i),o=2*n/i,l=(x,f)=>{for(let m=0;m<x.length;m+=8){let _=x[m],S=x[m+2],y=(_+n)/o,E=(S+n)/o;if(y<0||E<0||y>=i||E>=i)continue;let w=Math.max(.7,Math.min(10,x[m+3]/o*(f===0?.5:.8))),v=x[m+7],T=Math.ceil(w*1.5),P=Math.floor(y),R=Math.floor(E),L=0,N=[];for(let C=-T;C<=T;C++)for(let z=-T;z<=T;z++){let k=Math.exp(-(z*z+C*C)/(w*w));N.push(k),L+=k}let G=0;for(let C=-T;C<=T;C++)for(let z=-T;z<=T;z++){let k=N[G++]/L,O=P+z,Q=R+C;if(O<0||Q<0||O>=i||Q>=i)continue;let W=Q*i+O;f===2?a[W]+=k*v*1.6:(r[W*3]+=x[m+4]*v*k,r[W*3+1]+=x[m+5]*v*k,r[W*3+2]+=x[m+6]*v*k)}}};l(e.glow,1),l(e.stars,0),l(e.dust,2);let c=0,u=[];for(let x=0;x<i*i;x+=7){let f=r[x*3]+r[x*3+1]+r[x*3+2];f>0&&u.push(f)}u.sort((x,f)=>x-f),c=u.length?u[Math.floor(u.length*.995)]:1;let d=document.createElement("canvas");d.width=i,d.height=i;let p=d.getContext("2d"),h=p.createImageData(i,i),g=3/Math.max(c,1e-9);for(let x=0;x<i*i;x++){let f=Math.exp(-a[x]*.9);for(let m=0;m<3;m++){let _=1-Math.exp(-r[x*3+m]*g*f);h.data[x*4+m]=Math.round(255*Math.pow(_,.65))}h.data[x*4+3]=255}p.putImageData(h,0,0),this.img=d,this.imgL=n,this.dirty=!0}_setAnalytic(t,e){let i=e.imgN,n=t.radius*1.3,r=2*n/i,a=e.img.slice(),o=e.stars,l=0;for(let f=0;f<i*i*3;f+=3)l+=a[f]+a[f+1]+a[f+2];l/=i*i;let c=l*i*i/Math.max(1,o.length/8)*.1;for(let f=0;f<o.length;f+=8){let m=Math.floor((o[f]+n)/r),_=Math.floor((o[f+2]+n)/r);if(m<0||_<0||m>=i||_>=i)continue;let S=(_*i+m)*3,y=e.img[S]+e.img[S+1]+e.img[S+2],E=Math.min(o[f+7]*c,y*.6);a[S]+=o[f+4]*E,a[S+1]+=o[f+5]*E,a[S+2]+=o[f+6]*E}let u=[];for(let f=0;f<i*i;f+=5){let m=a[f*3]+a[f*3+1]+a[f*3+2];m>0&&u.push(m)}u.sort((f,m)=>f-m);let d=u.length?u[Math.floor(u.length*.997)]:1,p=document.createElement("canvas");p.width=i,p.height=i;let h=p.getContext("2d"),g=h.createImageData(i,i),x=2.2/Math.max(d,1e-12);for(let f=0;f<i*i;f++){for(let m=0;m<3;m++){let _=1-Math.exp(-a[f*3+m]*x*3);g.data[f*4+m]=Math.round(255*Math.pow(_,.8))}g.data[f*4+3]=Math.min(255,Math.max(g.data[f*4],g.data[f*4+1],g.data[f*4+2])*4)}h.putImageData(g,0,0),this.img=p,this.imgL=n,this.dirty=!0}_bind(){let t=this.canvas,e=new Map,i=null,n=0,r=0;t.addEventListener("touchstart",l=>{l.preventDefault();for(let c of l.changedTouches)e.set(c.identifier,{x:c.clientX,y:c.clientY});if(e.size===1&&(n=0,r=performance.now()),e.size===2){let[c,u]=[...e.values()];i={d:Math.hypot(c.x-u.x,c.y-u.y),x:(c.x+u.x)/2,y:(c.y+u.y)/2},n=999}},{passive:!1}),t.addEventListener("touchmove",l=>{l.preventDefault();for(let c of l.changedTouches){let u=e.get(c.identifier);if(!u)continue;let d=c.clientX-u.x,p=c.clientY-u.y;u.x=c.clientX,u.y=c.clientY,e.size===1&&(this.cx-=d*this.scale,this.cz-=p*this.scale,n+=Math.abs(d)+Math.abs(p),this.dirty=!0)}if(e.size===2&&i){let[c,u]=[...e.values()],d=Math.hypot(c.x-u.x,c.y-u.y);i.d>10&&this.zoom(i.d/d,(c.x+u.x)/2,(c.y+u.y)/2),i.d=d}},{passive:!1});let a=l=>{l.preventDefault();for(let c of l.changedTouches)e.size===1&&n<10&&performance.now()-r<450&&this._tap(c.clientX,c.clientY),e.delete(c.identifier);e.size<2&&(i=null)};t.addEventListener("touchend",a,{passive:!1}),t.addEventListener("touchcancel",a,{passive:!1});let o=null;t.addEventListener("mousedown",l=>{o={x:l.clientX,y:l.clientY,m:0}}),window.addEventListener("mousemove",l=>{if(!o||!this.open)return;let c=l.clientX-o.x,u=l.clientY-o.y;o.x=l.clientX,o.y=l.clientY,o.m+=Math.abs(c)+Math.abs(u),this.cx-=c*this.scale,this.cz-=u*this.scale,this.dirty=!0}),window.addEventListener("mouseup",l=>{o&&o.m<5&&this.open&&this._tap(l.clientX,l.clientY),o=null}),t.addEventListener("wheel",l=>{l.preventDefault(),this.zoom(l.deltaY>0?1.25:.8,l.clientX,l.clientY)},{passive:!1})}_collectStars(){let t=this.g.catalog,e=this.g.galModel,i=this.w*this.scale,n=this.h*this.scale,r=`${Math.round(this.cx/(i/8))}|${Math.round(this.cz/(n/8))}|${Math.round(Math.log2(this.scale)*2)}`;if(r===this.starsKey)return;this.starsKey=r;let a=this.g.camLocal.y,o=Math.max(20,Math.min(i,n)*.12),l=e.density(this.cx,a,this.cz),c=e.pop,u=t.pools,d=i*1.2*n*1.2*2*o,p=[],h=0,g=0;for(let x=Pe-1;x>=0;x--){if(x===Pe-1&&this.scale>.25)continue;let f=u.young.frac[x]*c.y+u.disk.frac[x]*c.d+u.old.frac[x]*c.o,m=l*f*d;if(h+m>2200&&(h>50||m>2e4))break;let _=t.cellSize[x],S=Math.floor((this.cx-i*.6)/_),y=Math.floor((this.cx+i*.6)/_),E=Math.floor((this.cz-n*.6)/_),w=Math.floor((this.cz+n*.6)/_),v=Math.floor((a-o)/_),T=Math.floor((a+o)/_),P=(y-S+1)*(w-E+1)*(T-v+1);if(g+P>6e3)break;g+=P,h+=m;for(let R=S;R<=y;R++)for(let L=E;L<=w;L++)for(let N=v;N<=T;N++){let G=x+"|"+R+"|"+N+"|"+L,C=this.cellCache.get(G);C||(C=t.cache.get(G)||t.genCell(x,R,N,L),this.cellCache.set(G,C));for(let z of C)Math.abs(z.ly-a)<=o&&p.push(z)}}this.cellCache.size>3e4&&this.cellCache.clear();for(let x of t.extra)p.push(x);this.stars=p}_w2s(t,e){return[this.w/2+(t-this.cx)/this.scale,this.h/2+(e-this.cz)/this.scale]}tick(t){this._t+=t,this._t>.5&&(this._t=0,this.dirty=!0),this.dirty&&(this.dirty=!1,this.draw())}draw(){let t=this.ctx;if(t.setTransform(this.dpr,0,0,this.dpr,0,0),t.fillStyle="#02030a",t.fillRect(0,0,this.w,this.h),this.mode==="universe"){this._drawUniverse(t);return}let e=this.g.galModel,i=e===this.g.mw;if(this.img&&this.imgGal===e){let g=this.imgL,[x,f]=this._w2s(-g,-g),m=2*g/this.scale;t.globalAlpha=this.scale<1?Math.max(.15,this.scale):1,t.imageSmoothingEnabled=!0,t.drawImage(this.img,x,f,m,m),t.globalAlpha=1}let n=this.w*this.scale,r=Math.pow(10,Math.floor(Math.log10(n/3)));t.strokeStyle="rgba(120,150,220,0.10)",t.lineWidth=1,t.beginPath();let a=Math.floor((this.cx-n/2)/r)*r;for(let g=a;g<this.cx+n/2+r;g+=r){let[x]=this._w2s(g,0);t.moveTo(x,0),t.lineTo(x,this.h)}let o=this.h*this.scale,l=Math.floor((this.cz-o/2)/r)*r;for(let g=l;g<this.cz+o/2+r;g+=r){let[,x]=this._w2s(0,g);t.moveTo(0,x),t.lineTo(this.w,x)}t.stroke();let c=this.scale<6;if(this.drawn=[],c){this._collectStars();let g=[];for(let f of this.stars){let[m,_]=this._w2s(f.lx,f.lz);if(m<-10||_<-10||m>this.w+10||_>this.h+10)continue;let S=Math.max(f.phys.lum,1e-5),y=f.phys.kind==="blackhole",E=y?3:Math.max(.6,Math.min(4.5,1.2+.45*Math.log10(S))),w=y?[.7,.4,1]:f.col;t.fillStyle=`rgb(${Math.round(255*Math.min(1,w[0]))},${Math.round(255*Math.min(1,w[1]))},${Math.round(255*Math.min(1,w[2]))})`,t.beginPath(),t.arc(m,_,E,0,Math.PI*2),t.fill(),y&&(t.strokeStyle="#b08cff",t.beginPath(),t.arc(m,_,6,0,Math.PI*2),t.stroke()),this.drawn.push([m,_,f,S]),g.push([S*(f.real?1e4:1),m,_,f])}g.sort((f,m)=>m[0]-f[0]),t.font="11px system-ui, sans-serif";let x=[];for(let[,f,m,_]of g.slice(0,40)){let S=ai(_),y=t.measureText(S).width,E=[f+6,m-10,f+8+y,m+3];x.some(w=>E[0]<w[2]&&E[2]>w[0]&&E[1]<w[3]&&E[3]>w[1])||(x.push(E),t.fillStyle="rgba(220,230,255,0.75)",t.fillText(S,f+6,m-1))}}else{t.font="12px system-ui, sans-serif",t.fillStyle="rgba(200,215,255,0.55)";let[g,x]=this._w2s(0,0);t.fillText(i?"\u0426\u0435\u043D\u0442\u0440 \u0413\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0438 (\u0421\u0442\u0440\u0435\u043B\u0435\u0446 A*)":"\u0426\u0435\u043D\u0442\u0440 \u0433\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0438",g+8,x-8)}let u=this.g.sunRec;if(i){let[g,x]=this._w2s(u.lx,u.lz);t.strokeStyle="#ffd27a",t.lineWidth=1.5,t.beginPath(),t.arc(g,x,5,0,Math.PI*2),t.stroke(),t.fillStyle="#ffd27a",t.font="12px system-ui, sans-serif",t.fillText("\u0421\u043E\u043B\u043D\u0446\u0435",g+8,x+14)}let d=this.g.camLocal;{let[g,x]=this._w2s(d.x,d.z);t.strokeStyle="#6fd0ff",t.lineWidth=2,t.beginPath(),t.moveTo(g-9,x),t.lineTo(g+9,x),t.moveTo(g,x-9),t.lineTo(g,x+9),t.stroke(),t.beginPath(),t.arc(g,x,4,0,Math.PI*2),t.stroke()}if(this.sel){let g=this.sel.star?[this.sel.star.lx,this.sel.star.lz]:[this.sel.x,this.sel.z],[x,f]=this._w2s(g[0],g[1]);t.strokeStyle="#ffb86b",t.lineWidth=1.5,t.beginPath(),t.arc(x,f,10,0,Math.PI*2),t.stroke();let[m,_]=this._w2s(d.x,d.z);t.setLineDash([4,4]),t.beginPath(),t.moveTo(m,_),t.lineTo(x,f),t.stroke(),t.setLineDash([])}let p=r,h=p/this.scale;t.strokeStyle="#9fb3e6",t.lineWidth=2,t.beginPath(),t.moveTo(16,this.h-80),t.lineTo(16+h,this.h-80),t.stroke(),t.fillStyle="#9fb3e6",t.font="11px system-ui, sans-serif",t.fillText(re(p*It),16,this.h-86),li("mapTitle").textContent=c?"\u041A\u0430\u0440\u0442\u0430: \u043E\u043A\u0440\u0435\u0441\u0442\u043D\u043E\u0441\u0442\u0438":`\u041A\u0430\u0440\u0442\u0430: ${this.g.galDesc?this.g.galDesc.name:""}`}_drawUniverse(t){let e=this.w*this.scale,i=this.h*this.scale,n=Math.min(4e7,Math.hypot(e,i)*.6),r={x:this.cx,y:this.g.camLY.y,z:this.cz},a=`${Math.round(this.cx/(n/4))}|${Math.round(this.cz/(n/4))}|${Math.round(Math.log2(n))}`;if(a!==this.uKey){this.uKey=a,this.uList=this.g.cosmos.around(r,n);for(let f of this.g.cosmos.real)this.uList.includes(f)||this.uList.push(f)}let o=Math.pow(10,Math.floor(Math.log10(e/3)));t.strokeStyle="rgba(120,150,220,0.10)",t.lineWidth=1,t.beginPath();let l=Math.floor((this.cx-e/2)/o)*o;for(let f=l;f<this.cx+e/2+o;f+=o){let[m]=this._w2s(f,0);t.moveTo(m,0),t.lineTo(m,this.h)}let c=Math.floor((this.cz-i/2)/o)*o;for(let f=c;f<this.cz+i/2+o;f+=o){let[,m]=this._w2s(0,f);t.moveTo(0,m),t.lineTo(this.w,m)}t.stroke(),this.uDrawn=[];let u=[];for(let f of this.uList){let[m,_]=this._w2s(f.x,f.z);if(m<-30||_<-30||m>this.w+30||_>this.h+30)continue;let S=f.radius/this.scale,y=f.rot,E=Math.abs(y[4]),w=Math.max(1.5,S*1.3),v=f.type==="elliptical"?w*.85:Math.max(1.2,w*Math.max(.15,E)),T=Math.atan2(y[6],y[0]),P=f.col,R=t.createRadialGradient(m,_,0,m,_,w),L=`${Math.round(255*P[0])},${Math.round(255*P[1])},${Math.round(255*P[2])}`;R.addColorStop(0,`rgba(${L},0.95)`),R.addColorStop(.35,`rgba(${L},0.45)`),R.addColorStop(1,`rgba(${L},0)`),t.save(),t.translate(m,_),t.rotate(T),t.scale(1,v/w),t.translate(-m,-_),t.fillStyle=R,t.beginPath(),t.arc(m,_,w,0,Math.PI*2),t.fill(),t.restore(),this.uDrawn.push([m,_,f]),u.push([(f.real?1e12:0)+f.lum,m,_,f,w])}u.sort((f,m)=>m[0]-f[0]),t.font="11px system-ui, sans-serif";let d=[];for(let[,f,m,_,S]of u.slice(0,50)){let y=_.name,E=t.measureText(y).width,w=[f+S+3,m-10,f+S+5+E,m+3];d.some(v=>w[0]<v[2]&&w[2]>v[0]&&w[1]<v[3]&&w[3]>v[1])||(d.push(w),t.fillStyle=_===this.g.galDesc?"#ffd27a":"rgba(220,230,255,0.75)",t.fillText(y,w[0],m-1))}let p=this.g.camLY,[h,g]=this._w2s(p.x,p.z);if(t.strokeStyle="#6fd0ff",t.lineWidth=2,t.beginPath(),t.moveTo(h-9,g),t.lineTo(h+9,g),t.moveTo(h,g-9),t.lineTo(h,g+9),t.stroke(),this.sel&&this.sel.gal){let[f,m]=this._w2s(this.sel.gal.x,this.sel.gal.z);t.strokeStyle="#ffb86b",t.lineWidth=1.5,t.beginPath(),t.arc(f,m,12,0,Math.PI*2),t.stroke(),t.setLineDash([4,4]),t.beginPath(),t.moveTo(h,g),t.lineTo(f,m),t.stroke(),t.setLineDash([])}let x=o/this.scale;t.strokeStyle="#9fb3e6",t.lineWidth=2,t.beginPath(),t.moveTo(16,this.h-80),t.lineTo(16+x,this.h-80),t.stroke(),t.fillStyle="#9fb3e6",t.font="11px system-ui, sans-serif",t.fillText(re(o*It),16,this.h-86),li("mapTitle").textContent="\u041A\u0430\u0440\u0442\u0430 \u0412\u0441\u0435\u043B\u0435\u043D\u043D\u043E\u0439"}_tap(t,e){if(this.mode==="universe"){let r=null,a=26;for(let[o,l,c]of this.uDrawn||[]){let u=Math.hypot(o-t,l-e);u<a&&(a=u,r=c)}this.sel=r?{gal:r}:null,this.dirty=!0,this._info();return}let i=null,n=22;if(this.drawn)for(let[r,a,o]of this.drawn){let l=Math.hypot(r-t,a-e);l<n&&(n=l,i=o)}if(i)this.sel={star:i};else{let r=this.cx+(t-this.w/2)*this.scale,a=this.cz+(e-this.h/2)*this.scale;this.sel={x:r,z:a}}this.dirty=!0,this._info()}_info(){let t=li("mapInfo"),e=this.sel;if(this.mode==="universe"){if(!e||!e.gal){t.innerHTML='<div class="note">\u0413\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0438 \u0432\u043E\u043A\u0440\u0443\u0433 \u0432\u0430\u0441. \u0422\u0430\u043F \u2014 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0433\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0443, \u0449\u0438\u043F\u043E\u043A \u2014 \u043C\u0430\u0441\u0448\u0442\u0430\u0431.</div>';return}let n=e.gal,r=this.g.camLY,a=Math.hypot(n.x-r.x,n.y-r.y,n.z-r.z);t.innerHTML=`<div><b>${n.name}</b> <span class="k">${n.cls}</span></div><div class="k">${re(a*It)} \u043E\u0442 \u0432\u0430\u0441 \xB7 \u0434\u0438\u0430\u043C\u0435\u0442\u0440 ${re(n.radius*2*It)}</div><div class="sheetBtns"><button id="mGo" class="primary">\u041B\u0435\u0442\u0435\u0442\u044C</button><button id="mInfo">\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435</button></div>`,li("mGo").onclick=()=>{this.hide(),this.g.select({type:"galaxy",gal:n}),this.g.flyToSelected(),this.g.ui.close("panel")},li("mInfo").onclick=()=>{this.hide(),this.g.select({type:"galaxy",gal:n})};return}if(!e){t.innerHTML='<div class="note">\u041F\u0435\u0440\u0435\u0442\u0430\u0441\u043A\u0438\u0432\u0430\u0439\u0442\u0435 \u043A\u0430\u0440\u0442\u0443, \u0449\u0438\u043F\u043E\u043A \u2014 \u043C\u0430\u0441\u0448\u0442\u0430\u0431. \u0422\u0430\u043F \u2014 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0437\u0432\u0435\u0437\u0434\u0443 \u0438\u043B\u0438 \u0442\u043E\u0447\u043A\u0443.</div>';return}let i=this.g.camLocal;if(e.star){let n=e.star,r=Math.hypot(n.lx-i.x,n.ly-i.y,n.lz-i.z);t.innerHTML=`<div><b>${ai(n)}</b> <span class="k">${gs(n).cls}</span></div><div class="k">${re(r*It)} \u043E\u0442 \u0432\u0430\u0441</div><div class="sheetBtns"><button id="mGo" class="primary">\u041B\u0435\u0442\u0435\u0442\u044C</button><button id="mInfo">\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435</button></div>`,li("mGo").onclick=()=>{this.hide(),this.g.select({type:"star",rec:n}),this.g.flyToSelected(),this.g.ui.close("panel")},li("mInfo").onclick=()=>{this.hide(),this.g.select({type:"star",rec:n})}}else{let n=Math.hypot(e.x-i.x,e.z-i.z),r=Math.hypot(e.x,e.z);t.innerHTML=`<div><b>\u0422\u043E\u0447\u043A\u0430 \u0432 \u0413\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0435</b></div><div class="k">${re(r*It)} \u043E\u0442 \u0446\u0435\u043D\u0442\u0440\u0430 \xB7 ${re(n*It)} \u043E\u0442 \u0432\u0430\u0441</div><div class="sheetBtns"><button id="mGo" class="primary">\u041B\u0435\u0442\u0435\u0442\u044C \u043A \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0435\u0439 \u0437\u0432\u0435\u0437\u0434\u0435</button></div>`,li("mGo").onclick=()=>{let a=this.g.catalog,o=Math.max(-300,Math.min(300,i.y)),l=a.findNearest({x:e.x,y:o,z:e.z,wx:NaN,wy:NaN,wz:NaN},c=>c.phys.kind==="star"&&c.phys.lum>.3,3e3,4e4);if(!l){this.g.ui.toast("\u0417\u0432\u0451\u0437\u0434 \u0440\u044F\u0434\u043E\u043C \u0441 \u0442\u043E\u0447\u043A\u043E\u0439 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E");return}this.hide(),this.g.select({type:"star",rec:l}),this.g.flyToSelected(),this.g.ui.close("panel")}}}};var v_={preset:"medium",adaptive:!0,fpsTarget:45,orbits:!0,labels:!0,limiter:!0,clouds:!0,showFps:!1,sens:1},_f={star:"\u0417\u0432\u0435\u0437\u0434\u0430",planet:"\u041F\u043B\u0430\u043D\u0435\u0442\u0430",dwarf:"\u041A\u0430\u0440\u043B\u0438\u043A\u043E\u0432\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430",moon:"\u0421\u043F\u0443\u0442\u043D\u0438\u043A",whitedwarf:"\u0411\u0435\u043B\u044B\u0439 \u043A\u0430\u0440\u043B\u0438\u043A",neutron:"\u041D\u0435\u0439\u0442\u0440\u043E\u043D\u043D\u0430\u044F \u0437\u0432\u0435\u0437\u0434\u0430",blackhole:"\u0427\u0451\u0440\u043D\u0430\u044F \u0434\u044B\u0440\u0430"},pT=new we,Mh=new we,ea=new D,yf=new Ct,Fl=new Bt,ee={x:0,y:0};var Sh=new we,bh=1e7*It,__=3e-8,y_=.35,M_=.4;function Mf(s){let t=["id","code","name","type","seed","radius","Rd","zd","arms","pitch","armSharp","armStrength","armPhase","bulgeR","bulge","barLen","barAngle","axes","blobs","n0","sbh","youngBias","oldBias","dust","normAt","rot"],e={};for(let i of t)s[i]!==void 0&&(e[i]=s[i]);return JSON.parse(JSON.stringify(e))}var Ol=class{constructor(){this.settings={...v_,...this._loadSettings()},this.canvas=document.getElementById("gl"),this.engine=new ul(this.canvas,this.settings.preset),this.ui=new Dl(this),this.ui.loading("\u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u0412\u0441\u0435\u043B\u0435\u043D\u043D\u043E\u0439\u2026"),this.overlay=new Nl(document.getElementById("overlay"));let t=Math.max(1,Math.min(3,(navigator.hardwareConcurrency||4)-1));this.pool=new dl("worker.js",t),this.clock=new fl,this.mw=Ud(),this.galaxies=[this.mw],this.sunRec={id:"real:sun",name:"\u0421\u043E\u043B\u043D\u0446\u0435",code:"\u0421\u043E\u043B\u043D\u0446\u0435",real:!0,gal:this.mw,wx:0,wy:0,wz:0,phys:{kind:"star",mass:1,lum:1,radius:1,temp:5772,stage:"ms",lumClass:"V",age:46e8},spec:"G2V",cls:"\u0416\u0451\u043B\u0442\u044B\u0439 \u043A\u0430\u0440\u043B\u0438\u043A",col:fi(5772),vis:1,seed:1,band:-1},this.realStars=[this.sunRec,...Fd(this.mw)];let e=[];for(let n of this.realStars){let r=this.mw.toLocal(se.fromLY(n.wx,n.wy,n.wz));n.lx=r.x,n.ly=r.y,n.lz=r.z,e.push({x:r.x,y:r.y,z:r.z,r:n===this.sunRec?9:1.5})}this._mwExclude=e,this.cosmos=new xl(this.mw),this.galDesc=this.cosmos.mwDesc,this.galModel=this.mw,this.impostors=new vl,this.engine.skyExtra=this.impostors.group,this.engine.sky.scene.add(this.impostors.group),this.galList=null,this.galListAt=null,this._galTexPending=0,this.nebulae=new _l,this.nebulae.setGalaxy(this.mw),this.nebR=new yl(this.engine.bgScene),this.catalog=new Ml,this.catalog.setGalaxy(this.mw,this.realStars,e),this.catalog.setQuality(this.engine.quality.stars),this.sol=Kd(),this.sol.ref=this.sunRec,this.sysCache=new Map,this.system=null,this.sysRender=new Al(this.engine,this.pool),this.cam=new Il,this.cam.limiter=this.settings.limiter,this.cam.surfaceFn=(n,r)=>{let a=this.sysRender.views.get(n);return a&&a.lod?a.lod.heightAt(r.x,r.y,r.z):null},this.input=new Ll(this.canvas,document.getElementById("joy"),{onKey:n=>this._key(n)}),this.input.sens=.0042*this.settings.sens,this.input.bindHold(document.getElementById("bUp"),n=>{this.input.vert=n?1:this.input.vert>0?0:this.input.vert}),this.input.bindHold(document.getElementById("bDn"),n=>{this.input.vert=n?-1:this.input.vert<0?0:this.input.vert}),this.map=new Ul(this),this.selected=null,this.exposure=2.5,this.camLY={x:0,y:0,z:0},this.camLocal={x:0,y:0,z:0},this.frameN=0,this.fpsAvg=60,this.dtAvg=1/60,this._adaptT=0,this._fpsShow=0,this.starLabels=[],this.sfOrigin=null,this.sfVersion=-1,this.sfSys=void 0,this.cubeAt=null,this.cubePending=null,this.timeJump=!1,this._applyFps(),this._startPosition(),this._requestGalaxy(),window.addEventListener("resize",()=>this._resize()),this._resize(),this.last=performance.now(),this.ui.loading("",!0),this.ui.toast("\u0414\u043E\u0431\u0440\u043E \u043F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C \u0432 \u0411\u0435\u0437\u0431\u0440\u0435\u0436\u044C\u0435! \u0422\u0430\u043F \u043F\u043E \u043E\u0431\u044A\u0435\u043A\u0442\u0443 \u2014 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F, \u0434\u0436\u043E\u0439\u0441\u0442\u0438\u043A \u2014 \u043F\u043E\u043B\u0451\u0442, \u0449\u0438\u043F\u043E\u043A \u2014 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C.");let i=n=>{requestAnimationFrame(i),this._frame(n)};requestAnimationFrame(i)}_loadSettings(){try{return JSON.parse(localStorage.getItem("bzb.settings")||"{}")}catch{return{}}}setSetting(t,e){this.settings[t]=e;try{localStorage.setItem("bzb.settings",JSON.stringify(this.settings))}catch{}if(t==="preset"){this.engine.setPreset(e),this.catalog.setQuality(this.engine.quality.stars);for(let i of this.sysRender.views.values())i.lod&&i.lod.setQuality(this.engine.quality.terrainN,this.engine.quality.lodFactor,this.engine.quality.maxChunks);this._requestGalaxy(),this._resize()}t==="sens"&&(this.input.sens=.0042*e),t==="limiter"&&(this.cam.limiter=e),t==="showFps"&&this._applyFps(),t==="adaptive"&&!e&&this.engine.setRenderScale(this.engine.quality.scale)}_applyFps(){document.getElementById("fps").classList.toggle("hidden",!this.settings.showFps)}_resize(){let t=this.engine,e=window.innerWidth/Math.max(1,window.innerHeight),i=2*Math.atan(Math.tan(33*Math.PI/180)/Math.min(1,e))*180/Math.PI;t.camera.fov=Math.max(50,Math.min(80,i)),t.resize(!0),this.overlay.resize(),this.map.resize()}_startPosition(){this.sol.update(this.clock.t),this._setSystem(this.sol),this.placeNear(this.sol.find("earth"),3.6,.68,.22),this.cam.look(.18,-.05),this.cam.userSpeed=2e6}placeNear(t,e,i=.6,n=.2){let r=t.system;r!==this.system&&(r.update(this.clock.t),this._setSystem(r));let a=r.root,o=a.rel.x-t.rel.x,l=a.rel.y-t.rel.y,c=a.rel.z-t.rel.z,u=Math.hypot(o,l,c);u<1&&(o=1,l=0,c=0,u=1);let d=o/u,p=c/u,h=Math.cos(i),g=Math.sin(i),x=d*h-p*g,f=n,m=p*h+d*g,_=Math.hypot(x,f,m);x/=_,f/=_,m/=_;let S=e*t.radius;this.cam.cancelAuto&&(this.cam.auto=null),this.cam.frame&&this.cam.detach(),this.cam.landed=!1,this.cam.pos.copy(t.upos(new se)).add(x*S,f*S,m*S),Fl.lookAt(new D(0,0,0),ea.set(-x,-f,-m),new D(0,1,0)),this.cam.q.setFromRotationMatrix(Fl),t.isStarLike()||this.cam.attach(t,!1)}_requestGalaxy(){let t=this.engine.quality,e=this.galModel;this._galReq=(this._galReq||0)+1;let i=this._galReq;if(!e){this.galParticles&&(this.engine.sky.setContent(null),this.galParticles.dispose(),this.galParticles=null),this.cubeAt=null;return}this.pool.submit({type:"galaxy",params:Mf(e),nStars:t.galStars,nGlow:t.galGlow,nDust:t.galDust,imgN:640},-1e3,n=>{i===this._galReq&&(this.galParticles&&this.galParticles.dispose(),this.galParticles=new ll(e,n),this.galData=n,this.engine.sky.setContent(this.galParticles),this.cubeAt=null,this.map.setGalaxyData(e,n))})}_updateSky(){let t=this.engine.sky;if(this.galModel&&!this.galParticles)return;let e=this.camLY;if(!this.cubeAt)this.cubePending={...e,local:{...this.camLocal}},t.request(),this.cubeAt={...e},this._cubeFull=!0;else{let r=Math.hypot(e.x-this.cubeAt.x,e.y-this.cubeAt.y,e.z-this.cubeAt.z),a=this._skyRefD||1e9;r>Math.max(25,a*.01)&&t.face>=6&&(this.cubePending={...e,local:{...this.camLocal}},t.request(),this.cubeAt={...e})}let i=this._cubeFull||!t.ready?6:1;t.step(this.engine.renderer,i,r=>{if(r===0){let a=this._outsideK(this.cubePending.local);this.galParticles&&this.galParticles.setUniforms(this.cubePending.local,t.size/2,1-.85*a,this.catalog.cap*.75,1);let o=this.impostors.update(this.cubePending,t.size/2,__,y_,this.galDesc,a);for(let l of o)this._requestGalImage(l)}})&&(this._cubeFull=!1)}_outsideK(t){let e=this.galModel;if(!e||!t)return 0;let i=(r,a,o)=>{let l=Math.max(0,Math.min(1,(o-r)/(a-r)));return l*l*(3-2*l)},n=Math.hypot(t.x,t.y,t.z);return e.type==="spiral"?Math.max(i(e.zd*2,e.zd*9,Math.abs(t.y)),i(e.radius*.95,e.radius*1.35,Math.hypot(t.x,t.z))):i(e.radius*.7,e.radius*1.4,n)}_requestGalImage(t){if(this._galTexPending>=2||this._galTexReq?.has(t.id))return;this._galTexReq=this._galTexReq||new Set,this._galTexReq.add(t.id),this._galTexPending++;let e=this.cosmos.model(t),i=this.engine.quality.cube>=768?256:128;this.pool.submit({type:"galimg",params:Mf(e),norm:e._norm,N:i},-500,n=>{this._galTexPending--,this._galTexReq.delete(t.id),this.impostors.addTexture(t.id,n.rgba,n.N),this.cubeAt=this.cubeAt?{...this.cubeAt,x:this.cubeAt.x+1e9}:null})}_updateGalaxies(t){let e=this.camLY;if(t||!this.galListAt||Math.hypot(e.x-this.galListAt.x,e.y-this.galListAt.y,e.z-this.galListAt.z)>15e5){this.galListAt={...e},this.galAll=this.cosmos.around(e,3e7);for(let o of this.cosmos.real)this.galAll.includes(o)||this.galAll.push(o);this._setImpostorList()}let i=this.galDesc,n=null,r=1.6,a=1/0;for(let o of this.galAll){let l=Math.hypot(o.x-e.x,o.y-e.y,o.z-e.z);a=Math.min(a,Math.max(l-o.radius,o.radius*.2));let c=l/o.radius;c<r&&(r=c,n=o)}if(i){let o=Math.hypot(i.x-e.x,i.y-e.y,i.z-e.z);o<i.radius*1.8&&(!n||n===i||o/i.radius<1.2)&&(n=i)}this._skyRefD=a,n!==i&&this._switchGalaxy(n)}_setImpostorList(){let t=this.galAll.filter(e=>e!==this.galDesc);this.impostors.setList(t,this.galListAt),this.cubeAt=null}_switchGalaxy(t){let e=this.galDesc;if(this.galDesc=t,this.galModel=t?this.cosmos.model(t):null,t===this.cosmos.mwDesc)this.catalog.setGalaxy(this.mw,this.realStars,this._mwExclude);else if(t){let i=[];t.sbh>0&&i.push(this._smbhRec(t)),this.catalog.setGalaxy(this.galModel,i,[])}else this.catalog.setGalaxy(null,[],[]);this.catalog.setQuality(this.engine.quality.stars),this.nebulae.setGalaxy(this.galModel),this.galParticles&&(this.engine.sky.setContent(null),this.galParticles.dispose(),this.galParticles=null),this._requestGalaxy(),this._setImpostorList(),this.sfVersion=-1,this.galModel&&this.galModel.toLocal(this.cam.pos,this.camLocal),t?this.ui.toast(`${t.name}: ${t.cls.toLowerCase()}`):e&&this.ui.toast(`\u0412\u044B \u043F\u043E\u043A\u0438\u043D\u0443\u043B\u0438 \u0433\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0443 ${e.name}. \u041C\u0435\u0436\u0433\u0430\u043B\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0435 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u043E.`)}_smbhRec(t){let e=t.sbh,i=(t.seed^45484)>>>0;for(;!Tn(i);)i=i+1>>>0;return{id:"smbh:"+t.id,name:`\u0426\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u0447\u0451\u0440\u043D\u0430\u044F \u0434\u044B\u0440\u0430 (${t.name})`,code:"\u0427\u0414 "+t.code,real:!0,gal:this.galModel,wx:t.x,wy:t.y,wz:t.z,lx:0,ly:0,lz:0,phys:{kind:"blackhole",mass:e,lum:0,radius:2*bi*e*si/(bn*bn)/ri,temp:0,stage:"bh",age:1e10},spec:"BH",cls:"\u0421\u0432\u0435\u0440\u0445\u043C\u0430\u0441\u0441\u0438\u0432\u043D\u0430\u044F \u0447\u0451\u0440\u043D\u0430\u044F \u0434\u044B\u0440\u0430",col:fi(8e3),vis:Zn(e),seed:i,band:-1}}getSystem(t){if(t===this.sunRec||t.id==="real:sun")return this.sol;let e=this.sysCache.get(t.id);if(e)return this.sysCache.delete(t.id),this.sysCache.set(t.id,e),e;if(e=df(t),this.sysCache.set(t.id,e),this.sysCache.size>60){for(let[i,n]of this.sysCache)if(n!==this.system){this.sysCache.delete(i);break}}return e}_actR(t){return Math.max(.02,.006*Math.sqrt(Math.max(t.vis||t.phys.lum||0,0)))}_updateSystem(){let t=this.camLY,e=this.system;if(e&&e.ref){let a=e.ref;if(Math.hypot(a.wx-t.x,a.wy-t.y,a.wz-t.z)<this._actR(a)*1.5)return}let i=null,n=1;for(let a of this.catalog.active){let o=a.wx-t.x,l=a.wy-t.y,c=a.wz-t.z,u=this._actR(a);if(Math.abs(o)>u||Math.abs(l)>u||Math.abs(c)>u)continue;let d=Math.sqrt(o*o+l*l+c*c)/u;d<n&&(n=d,i=a)}let r=i?this.getSystem(i):null;r!==this.system&&this._setSystem(r)}_setSystem(t){if(this.system=t,t&&t.update(this.clock.t),this.sysRender.setSystem(t),t){let e=t.bodies.filter(i=>i.kind==="planet"||i.kind==="dwarf").length;this.ui.toast(`${t.name}: ${e?e+" "+wh(e,"\u043F\u043B\u0430\u043D\u0435\u0442\u0430","\u043F\u043B\u0430\u043D\u0435\u0442\u044B","\u043F\u043B\u0430\u043D\u0435\u0442"):"\u043F\u043B\u0430\u043D\u0435\u0442 \u043D\u0435\u0442"}`)}}_frame(t){let e=(t-this.last)/1e3;this.last=t,e>0||(e=1/60);let i=e;e=Math.min(e,.1),this.frameN++;let n=this.cam,r=this.input.consume();r.speedMul!==1&&(n.userSpeed=Math.min(bh,Math.max(.5,n.userSpeed*r.speedMul))),(r.lookDX||r.lookDY)&&n.look(-r.lookDX,-r.lookDY),r.roll&&n.roll(r.roll*e*1.2),n.move(r.mx,r.my,r.mz,e),this.clock.step(e),this.system&&this.system.update(this.clock.t),n.update(this.system,e);for(let f of n.events.splice(0))this._camEvent(f);n.pos.toLY(this.camLY),(this.frameN%10===1||!this.galAll)&&this._updateGalaxies(),this.galModel&&(this.galModel.toLocal(n.pos,this.camLocal),this.catalog.update(this.camLocal)),(this.frameN%3===0||!this.system)&&this._updateSystem();let a=this.engine;this._updateStarfield(),this._updateSky();let o=this._daylight();this._dayK=o;let l=Math.max(.15,Math.min(1,(this._sunEl+.12)/.4)),c=this._fluxAtCamera()*(1-this._airK*(1-l)),u=Math.min(3e3,Math.max(.02,1.6*Math.pow(Math.max(c,1e-12),-.85)));this.exposure=Math.exp(Math.log(this.exposure)+(Math.log(u)-Math.log(this.exposure))*(1-Math.exp(-e*2.5))),a.exposure=this.exposure;let d=Math.pow(2.5/this.exposure,.8);a.camera.quaternion.copy(n.qW),a.camera.near=n.alt<50?.05:.5,a.camera.updateProjectionMatrix();let p=a.pxPerRad,h=a.starfield.material.uniforms;if(h.uGain.value=14*d*(1-.985*o),h.uPx.value=Math.max(1,a.h/900),this.sfOrigin&&h.uCam.value.set(this.camLY.x-this.sfOrigin.x,this.camLY.y-this.sfOrigin.y,this.camLY.z-this.sfOrigin.z),a.skyMat.uniforms.uI.value=1*d*(1-.99*o),this.galModel){let f=this.nebulae.update(this.camLocal,this.camLY);this.nebR.update(f,this.camLY,p,M_*d*(1-.995*o),a.quality.nebSteps,a.quality.nebOct)}else this.nebR.hideAll();let g=a.quality;this.sysRender.quality=g,this.sysRender.update(n.pos,{camQuat:n.qW,px:p,time:this.clock.t,lightK:1,quality:g,showOrbits:this.settings.orbits,selected:this.selected&&this.selected.type==="body"?this.selected.body:null,labels:this.settings.labels,dotBoost:2,starDiskK:2.5/this.exposure,glowK:d,timeJump:this.timeJump,uiK:1.5/this.exposure*Math.max(0,1-1.5*this._dayK)}),this.timeJump=!1;let x=this._setupAtmosphere();this._setupBlackHole(p,d),a.time=t/1e3,a.render({atmo:x}),this._drawOverlay();for(let f of r.taps)this._tap(f.x,f.y);this._hud(i),this._adaptive(i),this.map.open&&this.map.tick(i)}_fluxAtCamera(){let t=this.system;if(!t||!t.root.star)return 1e-9;let e=t.root,i=Math.max(this.cam.pos.distTo(e.upos(S_)),e.radius*1.5);return e.star.lum/Ii/Math.pow(i/$e,2)+1e-9}_daylight(){let t=this.cam,e=t.frame;if(this._airK=0,this._sunEl=1,!e||!e.atmo||!this.system)return 0;let i=Math.hypot(t.local.x,t.local.y,t.local.z),n=i-e.radius,r=e.atmo.top;if(n>r*.6)return 0;let a=this.system.root,o=a.rel.x-e.rel.x,l=a.rel.y-e.rel.y,c=a.rel.z-e.rel.z,u=Math.hypot(o,l,c)||1,d=t.local.x/i,p=t.local.y/i,h=t.local.z/i;if(t.corot){let m=e.orient,_=m[0]*d+m[1]*p+m[2]*h,S=m[3]*d+m[4]*p+m[5]*h,y=m[6]*d+m[7]*p+m[8]*h;d=_,p=S,h=y}let g=(d*o+p*l+h*c)/u,x=Math.min(1,(e.atmo.rayleigh[2]*e.atmo.H+e.atmo.mie[1]*(e.atmo.mieH||1200))/.29*1.2+(e.atmo.thick?1:0)),f=Math.min(1,Math.exp(-Math.max(0,n)/e.atmo.H)*6);return this._sunEl=g,this._airK=x*f,Math.min(1,Math.max(0,(g+.12)/.22))*x*f}_setupBlackHole(t,e){let i=this.engine;this.bhPass||(this.bhPass=new Rl,i.extraPasses.push(this.bhPass));let n=this.bhPass,r=this.sysRender.bh;if(n.active=!1,!r)return;let a=r.radius,o=r._dist,l=r.bh||{},c=40;if(Math.max(c,l.disk?l.diskOut*1.2:0)*a/o*t<1.5)return;n.active=!0;let d=n.uniforms;ea.set(r._rel.x,r._rel.y,r._rel.z).applyQuaternion(Sh.copy(this.cam.qW).invert()).multiplyScalar(1/a),d.uBH.value.copy(ea),d.uRs.value=a,d.uRmax.value=c;let p=r.orient;d.uDiskN.value.set(p[1],p[4],p[7]).applyQuaternion(Sh).normalize(),d.uDiskX.value.set(p[0],p[3],p[6]).applyQuaternion(Sh).normalize(),d.uDiskOn.value=l.disk?1:0,d.uDiskIn.value=l.diskIn||3,d.uDiskOut.value=l.diskOut||20,d.uDiskT.value=l.diskT||8e3,d.uDiskI.value=2.5/this.exposure*.45,d.uSpin.value=l.spinDir||1,d.uTime.value=performance.now()/1e3%1e4,d.uSteps.value=i.quality.bhSteps,d.tSky.value=i.sky.texture,d.uSkyOn.value=i.sky.ready?1:0,d.uSkyI.value=i.skyMat.uniforms.uI.value}_setupAtmosphere(){let t=this.sysRender.atmoTarget;if(!t||!this.system)return!1;let e=t.body,i=this.engine,n=Gi(e.orient,-e._rel.x,-e._rel.y,-e._rel.z,{});Fl.makeRotationFromQuaternion(this.cam.qW);let r=e.orient;yf.set(r[0],r[3],r[6],r[1],r[4],r[7],r[2],r[5],r[8]);let a=new Ct().setFromMatrix4(Fl),o=yf.multiply(a),l=this.system.root,c=Gi(r,l.rel.x-e.rel.x,l.rel.y-e.rel.y,l.rel.z-e.rel.z,{}),u=Math.hypot(c.x,c.y,c.z)||1,d=t.F*4.5,p=t.starCol;return i.atmo.setup({camP:n,viewToPlanet:o,R:e.radius,atmo:e.atmo,clouds:e.clouds,cloudsEnabled:this.settings.clouds&&i.quality.clouds,sunP:ea.set(c.x/u,c.y/u,c.z/u),sunI:new D(p[0]*d,p[1]*d,p[2]*d),flat:t.view&&t.view.flat||0,time:this.clock.t,steps:i.quality.atmoSteps}),!0}_updateStarfield(){let t=this.catalog,e=this.system?this.system.ref:null,i=this.camLY,n=!this.sfOrigin||Math.hypot(i.x-this.sfOrigin.x,i.y-this.sfOrigin.y,i.z-this.sfOrigin.z)>2e3;if(t.version===this.sfVersion&&e===this.sfSys&&!n)return;this.sfVersion=t.version,this.sfSys=e,this.sfOrigin={x:Math.round(i.x),y:Math.round(i.y),z:Math.round(i.z)};let r=e?t.active.filter(a=>a!==e):t.active;this.engine.starfield.rebuild(r,this.sfOrigin),this._starLabelT=0}_viewDir(t,e,i){return ea.set(t,e,i).applyQuaternion(Mh)}_drawOverlay(){let t=this.overlay,e=this.engine;t.begin(e.camera.fov),Mh.copy(this.cam.qW).invert();let i=t.h/e.h,n=this.selected,r=this.settings.labels;if(r){let l=this.sysRender.labels.slice().sort((c,u)=>(u.kind==="star")-(c.kind==="star")||u.px-c.px);for(let c of l){if(!t.project(c.vx,c.vy,c.vz,ee)||!t.onScreen(ee,20))continue;let u=c.px*i;if(u>t.h*.35)continue;let d=c.kind==="moon"?"#9fd8c0":c.kind==="star"?"#ffe2a8":c.kind==="dwarf"?"#c8b0ff":"#cfe0ff";t.label(ee.x,ee.y,c.name,{r:u,color:d,alpha:c.kind==="moon"?.75:.9})}}this._starLabelT=(this._starLabelT||0)-1,this._starLabelT<=0&&(this._pickStarLabels(),this._starLabelT=20);let a=[];if(this.system)for(let l of this.system.bodies){if(!l._rel||!(l._px>2))continue;let c=this._viewDir(l._rel.x,l._rel.y,l._rel.z);t.project(c.x,c.y,c.z,ee)&&a.push([ee.x,ee.y,l._px*i*(l.atmo?1.03:1)])}if(this.disks=a,r)for(let l of this.starLabels){let c=this._viewDir(l.wx-this.camLY.x,l.wy-this.camLY.y,l.wz-this.camLY.z);!t.project(c.x,c.y,c.z,ee)||!t.onScreen(ee)||a.some(u=>Math.hypot(u[0]-ee.x,u[1]-ee.y)<u[2]+4)||this._dayK>.3||t.label(ee.x,ee.y,ai(l),{r:2,color:"#ffe9c4",alpha:.7,ring:!1,size:11})}if(n){let l=this._selView(n);l&&(t.project(l.x,l.y,l.z,ee)&&t.onScreen(ee)?(t.brackets(ee.x,ee.y,l.r*i),(!r||n.type!=="body")&&t.label(ee.x,ee.y,this._selName(n),{r:l.r*i+6,color:"#ffcf96",force:!0,ring:!1,sub:re(l.d)})):t.edgeArrow(l.x,l.y,l.z,this._selName(n)))}let o=this.cam.auto;if(o){let c=o.target.getUPos().sub(this.cam.pos,{}),u=this._viewDir(c.x,c.y,c.z);t.project(u.x,u.y,u.z,ee)&&t.onScreen(ee)&&t.diamond(ee.x,ee.y)}}_pickStarLabels(){let t=this.camLY,e=this.system?this.system.ref:null,i=[];for(let r of this.catalog.active){if(r===e||!(r.vis>0))continue;let a=(r.wx-t.x)**2+(r.wy-t.y)**2+(r.wz-t.z)**2,o=r.vis/Math.max(a,1e-10);(i.length<10||o>i[i.length-1].I)&&(i.push({s:r,I:o}),i.sort((l,c)=>c.I-l.I),i.length>10&&i.pop())}let n=.002;this.starLabels=i.filter(r=>r.I>n||r.s.real).map(r=>r.s)}_selName(t){return t.type==="body"?t.body.name:t.type==="galaxy"?t.gal.name:t.type==="nebula"?t.neb.name:ai(t.rec)}_selView(t){if(t.type==="body"){let a=t.body;if(a.system!==this.system||!a._rel){let l=a.system;l!==this.system&&l.update(this.clock.t);let c=a.upos(new se).sub(this.cam.pos,{}),u=Math.hypot(c.x,c.y,c.z),d=this._viewDir(c.x,c.y,c.z);return{x:d.x,y:d.y,z:d.z,r:a.radius/u*this.engine.pxPerRad,d:u}}let o=this._viewDir(a._rel.x,a._rel.y,a._rel.z);return{x:o.x,y:o.y,z:o.z,r:a._px||0,d:a._dist}}if(t.type==="nebula"){let a=t.neb,o=this.camLY,l=a.x-o.x,c=a.y-o.y,u=a.z-o.z,d=Math.hypot(l,c,u),p=this._viewDir(l,c,u);return{x:p.x,y:p.y,z:p.z,r:Math.max(2,a.radius/d*this.engine.pxPerRad),d:d*It}}if(t.type==="galaxy"){let a=t.gal,o=this.camLY,l=a.x-o.x,c=a.y-o.y,u=a.z-o.z,d=Math.hypot(l,c,u),p=this._viewDir(l,c,u);return{x:p.x,y:p.y,z:p.z,r:Math.max(2,a.radius/d*this.engine.pxPerRad),d:d*It}}let e=t.rec,i=tr(e).sub(this.cam.pos,{}),n=Math.hypot(i.x,i.y,i.z),r=this._viewDir(i.x,i.y,i.z);return{x:r.x,y:r.y,z:r.z,r:2,d:n}}_tap(t,e){let i=this.overlay;Mh.copy(this.cam.qW).invert();let n=i.h/this.engine.h,r=null,a=1/0;if(this.system){let u=null,d=1/0;for(let p of this.system.bodies){if(!p._rel)continue;let h=this._viewDir(p._rel.x,p._rel.y,p._rel.z);if(!i.project(h.x,h.y,h.z,ee))continue;let g=(p._px||0)*n,x=Math.hypot(ee.x-t,ee.y-e);if(x<g&&p._dist<d&&(u=p,d=p._dist),!(p.isStarLike()||p.kind==="planet"||p.kind==="dwarf"||p.kind==="moon"&&(p.parent===this.sysRender.focus||g>1.5)))continue;let m=x-g-(p.kind==="moon"?0:4);x<g+26&&m<a&&(a=m,r={type:"body",body:p})}u&&(!r||r.body!==u)&&a>-2&&(r={type:"body",body:u},a=-1)}let o=this.camLY,l=this.system?this.system.ref:null,c=this.engine.starfield.material.uniforms.uGain.value;for(let u of this.catalog.active){if(u===l)continue;let d=u.wx-o.x,p=u.wy-o.y,h=u.wz-o.z,g=d*d+p*p+h*h,x=(u.vis||0)/Math.max(g,1e-12)*c,f=u.phys.kind==="blackhole";if(x<.01&&!(f&&g<400))continue;let m=this._viewDir(d,p,h);if(!i.project(m.x,m.y,m.z,ee))continue;let _=Math.hypot(ee.x-t,ee.y-e);if(_>24)continue;let S=_-Math.min(10,3*Math.log10(1+x*10));S<a&&(a=S,r={type:"star",rec:u})}if(!r){let u=null,d=1/0;for(let p of this.nebR.items){let h=p.neb;if(!h)continue;let g=h.x-o.x,x=h.y-o.y,f=h.z-o.z,m=Math.hypot(g,x,f),_=this._viewDir(g,x,f);if(!i.project(_.x,_.y,_.z,ee))continue;let S=Math.max(14,h.radius/m*this.engine.pxPerRad*n*.8),y=Math.hypot(ee.x-t,ee.y-e);y<S&&y/S<d&&(d=y/S,u={type:"nebula",neb:h})}for(let p of this.impostors.quads){let h=p.gal;if(!h||!p.mesh.visible)continue;let g=h.x-o.x,x=h.y-o.y,f=h.z-o.z,m=Math.hypot(g,x,f),_=this._viewDir(g,x,f);if(!i.project(_.x,_.y,_.z,ee))continue;let S=Math.max(14,h.radius/m*this.engine.pxPerRad*n*.7),y=Math.hypot(ee.x-t,ee.y-e);y<S&&y/S<d&&(d=y/S,u={type:"galaxy",gal:h})}r=u}r?this.select(r):this.ui.open==="panel"&&this.ui.close("panel")}select(t){t&&(t.type==="star"&&this.system&&this.system.ref===t.rec&&(t={type:"body",body:this.system.root}),this.selected=t,this.ui.showObject(this.objectInfo(t)))}selectedPanelClosed(){}objectInfo(t){return t.type==="star"?this._starInfo(t.rec):t.type==="galaxy"?this._galInfo(t.gal):t.type==="nebula"?this._nebInfo(t.neb):this._bodyInfo(t.body)}_distTo(t){return this.cam.pos.distTo(t)}_nebInfo(t){let e=this.camLY,i=Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z),n=[["\u0420\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435",i<t.radius?"\u0432\u044B \u0432\u043D\u0443\u0442\u0440\u0438":re(i*It)],["\u0414\u0438\u0430\u043C\u0435\u0442\u0440",re(t.radius*2*It)]],r={emission:"\u041E\u0431\u043B\u0430\u043A\u043E \u0432\u043E\u0434\u043E\u0440\u043E\u0434\u0430, \u0438\u043E\u043D\u0438\u0437\u043E\u0432\u0430\u043D\u043D\u043E\u0435 \u0433\u043E\u0440\u044F\u0447\u0438\u043C\u0438 \u043C\u043E\u043B\u043E\u0434\u044B\u043C\u0438 \u0437\u0432\u0451\u0437\u0434\u0430\u043C\u0438: \u043A\u0440\u0430\u0441\u043D\u043E\u0435 \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u0435 H-\u0430\u043B\u044C\u0444\u0430 \u0438 \u0441\u0438\u043D\u0435-\u0437\u0435\u043B\u0451\u043D\u043E\u0435 \u2014 \u043A\u0438\u0441\u043B\u043E\u0440\u043E\u0434\u0430.",reflection:"\u041F\u044B\u043B\u044C, \u043E\u0442\u0440\u0430\u0436\u0430\u044E\u0449\u0430\u044F \u0441\u0432\u0435\u0442 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0445 \u0437\u0432\u0451\u0437\u0434, \u2014 \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0433\u043E\u043B\u0443\u0431\u0430\u044F.",dark:"\u041F\u043B\u043E\u0442\u043D\u043E\u0435 \u043E\u0431\u043B\u0430\u043A\u043E \u043F\u044B\u043B\u0438 \u0438 \u0433\u0430\u0437\u0430, \u0437\u0430\u0441\u043B\u043E\u043D\u044F\u044E\u0449\u0435\u0435 \u0437\u0432\u0451\u0437\u0434\u044B \u043F\u043E\u0437\u0430\u0434\u0438.",planetary:"\u0421\u0431\u0440\u043E\u0448\u0435\u043D\u043D\u0430\u044F \u043E\u0431\u043E\u043B\u043E\u0447\u043A\u0430 \u0443\u043C\u0438\u0440\u0430\u044E\u0449\u0435\u0439 \u0437\u0432\u0435\u0437\u0434\u044B; \u0432 \u0446\u0435\u043D\u0442\u0440\u0435 \u2014 \u0431\u0435\u043B\u044B\u0439 \u043A\u0430\u0440\u043B\u0438\u043A.",snr:"\u0420\u0430\u0441\u0448\u0438\u0440\u044F\u044E\u0449\u0430\u044F\u0441\u044F \u043E\u0431\u043E\u043B\u043E\u0447\u043A\u0430 \u043F\u043E\u0441\u043B\u0435 \u0432\u0437\u0440\u044B\u0432\u0430 \u0441\u0432\u0435\u0440\u0445\u043D\u043E\u0432\u043E\u0439."},a=t.type==="emission"?Math.pow(t.radius,2)*8:t.type==="dark"?Math.pow(t.radius,2)*15:t.type==="reflection"?t.radius*30:t.type==="planetary"?.3:5;return n.push(["\u041C\u0430\u0441\u0441\u0430 \u0433\u0430\u0437\u0430",`\u2248 ${Ee(a,a<10?1:0)} M\u2609`]),t.real&&n.push(["\u0414\u0430\u043D\u043D\u044B\u0435","\u0440\u0435\u0430\u043B\u044C\u043D\u044B\u0435 \u043A\u043E\u043E\u0440\u0434\u0438\u043D\u0430\u0442\u044B \u0438 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435"]),{name:t.name,cls:t.cls,rows:n,note:r[t.type],goText:"\u041B\u0435\u0442\u0435\u0442\u044C \u0441\u044E\u0434\u0430"}}_galInfo(t){let e=this.camLY,i=Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z),n=[["\u0420\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435",re(i*It)],["\u0414\u0438\u0430\u043C\u0435\u0442\u0440",re(t.radius*2*It)]],r=t.lum*(t.type==="elliptical"?8:t.type==="irregular"?3:5)*6;n.push(["\u041C\u0430\u0441\u0441\u0430 (\u0441 \u0442\u0451\u043C\u043D\u043E\u0439 \u043C\u0430\u0442\u0435\u0440\u0438\u0435\u0439)",`\u2248 ${Ee(r/1e9,0)} \u043C\u043B\u0440\u0434 M\u2609`]),n.push(["\u0417\u0432\u0451\u0437\u0434",`\u2248 ${Ee(t.lum/.6/1e9,0)} \u043C\u043B\u0440\u0434`]),n.push(["\u0421\u0432\u0435\u0442\u0438\u043C\u043E\u0441\u0442\u044C",`${Ee(t.lum/1e9,1)} \u043C\u043B\u0440\u0434 L\u2609`]),t.sbh>0&&n.push(["\u0426\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u0447\u0451\u0440\u043D\u0430\u044F \u0434\u044B\u0440\u0430",rr(t.sbh*si)]),t.real&&t.id!=="mw"&&n.push(["\u0414\u0430\u043D\u043D\u044B\u0435","\u0440\u0435\u0430\u043B\u044C\u043D\u044B\u0435 \u043A\u043E\u043E\u0440\u0434\u0438\u043D\u0430\u0442\u044B \u0438 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435"]);let a=t===this.galDesc;return{name:t.name,cls:t.cls+(a?" \xB7 \u0432\u044B \u0437\u0434\u0435\u0441\u044C":""),rows:n,noGo:a,goText:"\u041B\u0435\u0442\u0435\u0442\u044C \u0441\u044E\u0434\u0430"}}_starInfo(t){let e=t.phys,i=gs(t),n=this._distTo(tr(t)),r=[];if(r.push(["\u0420\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435",re(n)]),e.kind==="blackhole"){let c=2*bi*e.mass*si/(bn*bn);r.push(["\u041C\u0430\u0441\u0441\u0430",`${Ee(e.mass,2)} M\u2609`],["\u0420\u0430\u0434\u0438\u0443\u0441 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430",re(c)])}else r.push(["\u0421\u043F\u0435\u043A\u0442\u0440\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u043B\u0430\u0441\u0441",i.spec],["\u041C\u0430\u0441\u0441\u0430",`${Ee(e.mass,3)} M\u2609`],["\u0420\u0430\u0434\u0438\u0443\u0441",ta(e.radius*ri)],["\u0421\u0432\u0435\u0442\u0438\u043C\u043E\u0441\u0442\u044C",`${Ee(e.lum,4)} L\u2609`],["\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430",`${Ee(e.temp,0)} K`]);e.age&&r.push(["\u0412\u043E\u0437\u0440\u0430\u0441\u0442",`${Ee(e.age/1e9,2)} \u043C\u043B\u0440\u0434 \u043B\u0435\u0442`]),e.pulsar&&r.push(["\u041F\u0443\u043B\u044C\u0441\u0430\u0440",`\u043F\u0435\u0440\u0438\u043E\u0434 ${vs(e.spin||1)}`]);let o=this.getSystem(t).bodies.filter(c=>c.kind==="planet"||c.kind==="dwarf").length;r.push(["\u041F\u043B\u0430\u043D\u0435\u0442",String(o)]),r.push(["\u041A\u043E\u0434",t.code]);let l=t===this.sunRec?"\u041D\u0430\u0448\u0430 \u0437\u0432\u0435\u0437\u0434\u0430.":t.real?"\u0420\u0435\u0430\u043B\u044C\u043D\u0430\u044F \u0437\u0432\u0435\u0437\u0434\u0430; \u043F\u043B\u0430\u043D\u0435\u0442\u043D\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430 \u0441\u0433\u0435\u043D\u0435\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u0430.":null;return{name:ai(t),cls:i.cls+(i.spec&&i.spec!=="BH"?` \xB7 ${i.spec}`:""),rows:r,note:l,moreText:o?"\u041F\u043B\u0430\u043D\u0435\u0442\u044B":""}}_bodyInfo(t){let e=[],i=t.system===this.system&&t._dist!=null?t._dist:this._distTo(t.upos(new se));e.push(["\u0420\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435",re(Math.max(0,i-t.radius))]);let n=t.phys||{};if(t.isStarLike()){let a=t.star||{};t.kind==="blackhole"?e.push(["\u041C\u0430\u0441\u0441\u0430",rr(t.mass)],["\u0420\u0430\u0434\u0438\u0443\u0441 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430",re(t.radius)]):e.push(["\u041C\u0430\u0441\u0441\u0430",rr(t.mass)],["\u0420\u0430\u0434\u0438\u0443\u0441",ta(t.radius)],["\u0421\u0432\u0435\u0442\u0438\u043C\u043E\u0441\u0442\u044C",`${Ee(a.lum/Ii,4)} L\u2609`],["\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438",`${Ee(a.temp,0)} K`]),a.age&&e.push(["\u0412\u043E\u0437\u0440\u0430\u0441\u0442",`${Ee(a.age/1e9,2)} \u043C\u043B\u0440\u0434 \u043B\u0435\u0442`]),e.push(["\u041F\u0435\u0440\u0438\u043E\u0434 \u0432\u0440\u0430\u0449\u0435\u043D\u0438\u044F",vs(Math.abs(t.rotPeriod))])}else{e.push(["\u041C\u0430\u0441\u0441\u0430",rr(t.mass)],["\u0420\u0430\u0434\u0438\u0443\u0441",ta(t.radius)]),e.push(["\u041F\u043B\u043E\u0442\u043D\u043E\u0441\u0442\u044C",`${Ee(t.mass/(4/3*Math.PI*t.radius**3),0)} \u043A\u0433/\u043C\xB3`]),e.push(["\u0423\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0433\u043E \u043F\u0430\u0434\u0435\u043D\u0438\u044F",`${Ee(t.gravity,2)} \u043C/\u0441\xB2 (${Ee(t.gravity/9.81,2)} g)`]),e.push(["\u0412\u0442\u043E\u0440\u0430\u044F \u043A\u043E\u0441\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F",sr(t.escapeV)]),t.orbit&&e.push(["\u0411\u043E\u043B\u044C\u0448\u0430\u044F \u043F\u043E\u043B\u0443\u043E\u0441\u044C",re(t.orbit.a)],["\u042D\u043A\u0441\u0446\u0435\u043D\u0442\u0440\u0438\u0441\u0438\u0442\u0435\u0442",Ee(t.orbit.e,3)],["\u041E\u0440\u0431\u0438\u0442\u0430\u043B\u044C\u043D\u044B\u0439 \u043F\u0435\u0440\u0438\u043E\u0434",vs(t.orbit.period)]),e.push(["\u0421\u0443\u0442\u043A\u0438 (\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435)",t.locked?`${vs(Math.abs(t.rotPeriod))} (\u043F\u0440\u0438\u043B\u0438\u0432\u043D\u044B\u0439 \u0437\u0430\u0445\u0432\u0430\u0442)`:`${vs(Math.abs(t.rotPeriod))}${t.rotPeriod<0?", \u043E\u0431\u0440\u0430\u0442\u043D\u043E\u0435":""}`]),n.T&&e.push(["\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0430",yh(n.T)]),n.P!=null&&n.P>0&&e.push(["\u0414\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0443 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438",`${Ee(n.P,n.P<.01?6:2)} \u0431\u0430\u0440`]),n.comp&&e.push(["\u0410\u0442\u043C\u043E\u0441\u0444\u0435\u0440\u0430",n.comp]),n.albedo!=null&&e.push(["\u0410\u043B\u044C\u0431\u0435\u0434\u043E",Ee(n.albedo,2)]),n.wmf!=null&&n.wmf>.001&&e.push(["\u0414\u043E\u043B\u044F \u0432\u043E\u0434\u044B \u043F\u043E \u043C\u0430\u0441\u0441\u0435",`${Ee(n.wmf*100,1)}%`]),t.rings&&e.push(["\u041A\u043E\u043B\u044C\u0446\u0430",`${re(t.rings.inner)} \u2013 ${re(t.rings.outer)}`]);let a=t.children.length;a&&e.push(["\u0421\u043F\u0443\u0442\u043D\u0438\u043A\u043E\u0432",String(a)])}let r=null;return t.surf&&t.surf.kind==="terrain"?r="\u041C\u043E\u0436\u043D\u043E \u043F\u0440\u0438\u0437\u0435\u043C\u043B\u0438\u0442\u044C\u0441\u044F: \u043F\u043E\u0434\u043B\u0435\u0442\u0438\u0442\u0435 \u043A \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438.":t.surf&&t.surf.kind==="gas"&&(r="\u0413\u0430\u0437\u043E\u0432\u044B\u0439 \u0433\u0438\u0433\u0430\u043D\u0442: \u0442\u0432\u0451\u0440\u0434\u043E\u0439 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438 \u043D\u0435\u0442."),{name:t.name,cls:t.cls||_f[t.kind],rows:e,note:r,moreText:t.children.length?t.isStarLike()?"\u041F\u043B\u0430\u043D\u0435\u0442\u044B":`\u0421\u043F\u0443\u0442\u043D\u0438\u043A\u0438 (${t.children.length})`:""}}selectedMore(){let t=this.selected;if(!t)return;let e=[],i="",n;t.type==="star"?(n=this.getSystem(t.rec).root,i=`\u0421\u0438\u0441\u0442\u0435\u043C\u0430 ${ai(t.rec)}`):(n=t.body,i=n.isStarLike()?n.system.name:`\u0421\u043F\u0443\u0442\u043D\u0438\u043A\u0438: ${n.name}`),n.system.update(this.clock.t);for(let a of n.children)e.push({name:a.name,sub:`${a.cls} \xB7 ${re(a.orbit?a.orbit.a:0)}`,onClick:()=>this.select({type:"body",body:a})});this.ui.showObject({name:i,cls:`${e.length} ${n.isStarLike()?wh(e.length,"\u043E\u0431\u044A\u0435\u043A\u0442","\u043E\u0431\u044A\u0435\u043A\u0442\u0430","\u043E\u0431\u044A\u0435\u043A\u0442\u043E\u0432"):wh(e.length,"\u0441\u043F\u0443\u0442\u043D\u0438\u043A","\u0441\u043F\u0443\u0442\u043D\u0438\u043A\u0430","\u0441\u043F\u0443\u0442\u043D\u0438\u043A\u043E\u0432")}`,rows:[],list:e,noGo:!1,goText:`\u041B\u0435\u0442\u0435\u0442\u044C: ${n.name}`,moreText:""}),this.selected={type:"body",body:n}}_target(t){if(t.type==="body"){let a=t.body,o=a.system,l;a.isStarLike()?l=a.kind==="blackhole"?a.radius*60:Math.max(a.radius*8,.25*$e*Math.sqrt(Math.max(a.star.lum/Ii,1e-4))*.2):a.rings?l=a.rings.outer*2.4:a.surf&&a.surf.kind==="gas"?l=a.radius*3.5:l=a.radius*3.2;let c=new se;return{name:a.name,radius:a.radius,body:a.isStarLike()?null:a,arrive:l,getUPos:()=>(o!==this.system&&o.update(this.clock.t),a.upos(c))}}if(t.type==="nebula"){let a=t.neb,o=se.fromLY(a.x,a.y,a.z);return{name:a.name,radius:a.radius*It,arrive:a.radius*It*.7,getUPos:()=>o,neb:a}}if(t.type==="galaxy"){let a=t.gal,o=se.fromLY(a.x,a.y,a.z);return{name:a.name,radius:a.radius*It,arrive:a.radius*It*.45,getUPos:()=>o,gal:a}}let e=t.rec,i=e.phys,n=Math.max(i.radius*ri,1),r;return i.kind==="blackhole"?r=n*60:r=Math.max(n*20,1.2*$e*Math.sqrt(Math.max(i.lum,1e-5))),{name:ai(e),radius:n,arrive:r,getUPos:()=>tr(e),rec:e}}flyToSelected(){this.selected&&this.cam.flyTo(this._target(this.selected))}goHome(){this.select({type:"body",body:this.sol.find("earth")}),this.flyToSelected(),this.ui.close("panel")}_camEvent(t){if(t.type==="toast")this.ui.toast(t.text,t.once);else if(t.type==="arrive"){let e=t.target;this.cam.userSpeed=Math.min(bh,Math.max(10,(e.arrive||1e7)/4)),e.gal&&this._updateGalaxies(),e.rec&&(this._updateSystem(),this.system&&this.system.ref===e.rec&&(this.selected={type:"body",body:this.system.root})),this.ui.toast(`\u041F\u0440\u0438\u0431\u044B\u0442\u0438\u0435: ${e.name}`)}else t.type==="landed"&&this.ui.toast(`\u041F\u043E\u0441\u0430\u0434\u043A\u0430: ${t.body.name}. \u0414\u0436\u043E\u0439\u0441\u0442\u0438\u043A \u2014 \u0438\u0434\u0442\u0438, \u25B2 \u0438\u043B\u0438 \xAB\u0412\u0437\u043B\u0451\u0442\xBB \u2014 \u043F\u043E\u0434\u043D\u044F\u0442\u044C\u0441\u044F.`)}speedStep(t){this.cam.userSpeed=Math.min(bh,Math.max(.5,this.cam.userSpeed*Math.pow(10,t*.5)))}setTimeScale(t){let e=this.clock;if(t==="now"){e.setNow(),e.scale=1,e.paused=!1,this.timeJump=!0;return}if(t===0){e.paused=!e.paused;return}e.paused=!1,e.scale=t}_allBodies(){let t=[...this.sol.bodies];if(this.system&&this.system!==this.sol)for(let e of this.system.bodies)t.push(e);return t}search(t){t=(t||"").trim().toLowerCase();let e=[],i=this.camLY,n=h=>({name:ai(h),kind:gs(h).cls,dist:re(Math.hypot(h.wx-i.x,h.wy-i.y,h.wz-i.z)*It),sel:{type:"star",rec:h},_d:Math.hypot(h.wx-i.x,h.wy-i.y,h.wz-i.z)}),r=h=>{let g=h.system;g!==this.system&&g.update(this.clock.t);let x=this._distTo(h.upos(new se));return{name:h.name,kind:`${h.cls||_f[h.kind]}${g!==this.system?" \xB7 "+g.name:""}`,dist:re(x),sel:{type:"body",body:h},_d:x/It}};if(!t){if(this.system)for(let g of this.system.bodies)(g.kind!=="moon"||g.children.length)&&e.push(r(g));let h=this.catalog.active.filter(g=>!this.system||g!==this.system.ref).map(g=>[g,Math.hypot(g.wx-i.x,g.wy-i.y,g.wz-i.z)]).sort((g,x)=>g[1]-x[1]).slice(0,12);for(let[g]of h)e.push(n(g));return e.slice(0,40)}let a=h=>{let g=Math.hypot(h.x-i.x,h.y-i.y,h.z-i.z);return{name:h.name,kind:h.cls,dist:re(g*It),sel:{type:"galaxy",gal:h},_d:g}};for(let h of this.cosmos.real)(h.name.toLowerCase().includes(t)||h.id===t)&&e.push(a(h));let o=h=>{let g=Math.hypot(h.x-i.x,h.y-i.y,h.z-i.z);return{name:h.name,kind:h.cls,dist:re(g*It),sel:{type:"nebula",neb:h},_d:g}},l=new Set([...this.nebulae.real,...this.nebulae.list]);for(let h of l)h.name.toLowerCase().includes(t)&&e.push(o(h));if("\u0442\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u044C".startsWith(t)||t==="\u0442\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u0438")for(let h of[...this.nebulae.list].sort((g,x)=>o(g)._d-o(x)._d).slice(0,15))e.push(o(h));if(this.galAll)for(let h of this.galAll)!h.real&&(h.name.toLowerCase().includes(t)||h.code.toLowerCase().includes(t))&&e.push(a(h));if("\u0433\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0430".startsWith(t)||t==="\u0433\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0438")for(let h of(this.galAll||[]).slice().sort((g,x)=>a(g)._d-a(x)._d).slice(0,12))e.push(a(h));let c=this.catalog.byCode(t.toUpperCase())||this.catalog.byCode(t);c&&e.push(n(c));for(let h of this._allBodies())h.name.toLowerCase().includes(t)&&e.push(r(h));for(let h of this.realStars)(h.name.toLowerCase().includes(t)||h.code&&h.code.toLowerCase().includes(t))&&e.push(n(h));let u=0;for(let h of this.catalog.active)if(!h.real&&ai(h).toLowerCase().startsWith(t)&&(e.push(n(h)),++u>30))break;let d=new Set,p=[];for(let h of e){let g=h.sel.type==="body"?h.sel.body.id:h.sel.type==="galaxy"?"G"+h.sel.gal.id:h.sel.type==="nebula"?h.sel.neb.id:h.sel.rec.id;d.has(g)||(d.add(g),p.push(h))}return p.sort((h,g)=>g.name.toLowerCase().startsWith(t)-h.name.toLowerCase().startsWith(t)||h._d-g._d),p.slice(0,40)}searchChips(){return[["\u0411\u043B\u0438\u0436\u0430\u0439\u0448\u0430\u044F \u0447\u0451\u0440\u043D\u0430\u044F \u0434\u044B\u0440\u0430","blackhole"],["\u041D\u0435\u0439\u0442\u0440\u043E\u043D\u043D\u0430\u044F \u0437\u0432\u0435\u0437\u0434\u0430","neutron"],["\u0411\u0435\u043B\u044B\u0439 \u043A\u0430\u0440\u043B\u0438\u043A","whitedwarf"],["\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0433\u0438\u0433\u0430\u043D\u0442","giant"],["\u0413\u043E\u043B\u0443\u0431\u0430\u044F \u0437\u0432\u0435\u0437\u0434\u0430","blue"],["\u0417\u0435\u043C\u043B\u0435\u043F\u043E\u0434\u043E\u0431\u043D\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430","earthlike"],["\u0413\u0430\u0437\u043E\u0432\u044B\u0439 \u0433\u0438\u0433\u0430\u043D\u0442 \u0441 \u043A\u043E\u043B\u044C\u0446\u0430\u043C\u0438","ringed"],["\u0422\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u044C","nebula"],["\u0411\u043B\u0438\u0436\u0430\u0439\u0448\u0430\u044F \u0433\u0430\u043B\u0430\u043A\u0442\u0438\u043A\u0430","galaxy"],["\u0410\u043D\u0434\u0440\u043E\u043C\u0435\u0434\u0430","g:m31"]]}findNearest(t){let e=this.camLY,i=this.camLocal;if(t.startsWith("g:")){let c=this.cosmos.byId(t.slice(2));c&&(this.ui.close("searchPanel"),this.select({type:"galaxy",gal:c}));return}if(t==="galaxy"){let c=null,u=1/0;for(let d of this.galAll||[]){if(d===this.galDesc)continue;let p=Math.hypot(d.x-e.x,d.y-e.y,d.z-e.z);p<u&&(u=p,c=d)}c&&(this.ui.close("searchPanel"),this.select({type:"galaxy",gal:c}));return}if(t==="nebula"){let c=this.nebulae?this.nebulae.nearest(e):null;if(!c){this.ui.toast("\u0422\u0443\u043C\u0430\u043D\u043D\u043E\u0441\u0442\u0435\u0439 \u043F\u043E\u0431\u043B\u0438\u0437\u043E\u0441\u0442\u0438 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E");return}this.ui.close("searchPanel"),this.select({type:"nebula",neb:c});return}if(!this.galModel){this.ui.toast("\u0412\u044B \u0432\u043D\u0435 \u0433\u0430\u043B\u0430\u043A\u0442\u0438\u043A: \u0437\u0434\u0435\u0441\u044C \u043D\u0435\u0442 \u0437\u0432\u0451\u0437\u0434");return}let n={x:i.x,y:i.y,z:i.z,wx:e.x,wy:e.y,wz:e.z},r={blackhole:c=>c.phys.kind==="blackhole",neutron:c=>c.phys.kind==="neutron",whitedwarf:c=>c.phys.kind==="whitedwarf",giant:c=>c.phys.kind==="star"&&(c.phys.stage==="giant"||c.phys.stage==="rsg")&&c.phys.temp<5200,blue:c=>c.phys.kind==="star"&&c.phys.temp>1e4};if(r[t]){let c=this.catalog.findNearest(n,r[t],5e3,8e4);if(!c){this.ui.toast("\u041D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E \u043F\u043E\u0431\u043B\u0438\u0437\u043E\u0441\u0442\u0438");return}this.ui.close("searchPanel"),this.select({type:"star",rec:c});return}let a=t==="earthlike"?c=>/Землеподобная|Океаническая/.test(c.cls)||/земного типа/.test(c.cls)&&c.mass<3*597e22&&c.phys.T>240&&c.phys.T<330:c=>!!c.rings&&c.surf&&c.surf.kind==="gas"&&Math.max(...c.rings.bands.map(u=>u[2]))>.3,o=this.catalog.active.filter(c=>c.phys.kind==="star"&&c.phys.mass<8).map(c=>[c,Math.hypot(c.wx-e.x,c.wy-e.y,c.wz-e.z)]).sort((c,u)=>c[1]-u[1]),l=performance.now();for(let[c]of o){let u=this.getSystem(c),d=u.bodies.find(p=>p.kind==="planet"&&a(p)&&!(u===this.sol&&t==="earthlike"&&p.id==="earth"));if(d){this.ui.close("searchPanel"),this.select({type:"body",body:d});return}if(performance.now()-l>400)break}this.ui.toast("\u041D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E \u0441\u0440\u0435\u0434\u0438 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0438\u0445 \u0437\u0432\u0451\u0437\u0434 \u2014 \u043E\u0442\u043B\u0435\u0442\u0438\u0442\u0435 \u0434\u0430\u043B\u044C\u0448\u0435 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435")}_key(t){t.code==="KeyM"?this.map.open?this.map.hide():this.map.show():t.code==="KeyH"?this.goHome():t.code==="KeyG"?this.flyToSelected():t.code==="Escape"?(this.ui.close(),this.map.hide()):t.code==="KeyT"?this.ui.toggle("timePanel"):(t.code==="Slash"||t.code==="KeyK")&&(t.preventDefault?.(),this.ui.toggle("searchPanel"))}_hud(t){if(this._fpsShow+=t,this.fpsAvg=this.fpsAvg*.95+1/Math.max(t,.001)*.05,this.frameN%6!==0)return;let e=this.cam,i,n;if(e.frame)i=e.frame.name,n=e.landed?`\u043D\u0430 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438 \xB7 ${this.system?this.system.name:""}`:`\u0432\u044B\u0441\u043E\u0442\u0430 ${re(Math.max(0,e.alt))}`;else if(this.system){i=this.system.name;let a=e.nearBody;n=a?`${a.name}: ${re(Math.max(0,e.alt))}`:""}else{let a=this.camLocal,o=Math.hypot(a.x,a.z),l=this.galModel,c=this.galDesc?this.galDesc.name:"";l?l.type!=="spiral"?i=Math.hypot(o,a.y)<l.radius?c:`${c} \xB7 \u0433\u0430\u043B\u043E`:o<l.bulgeR*1.3&&Math.abs(a.y)<l.bulgeR?i=`${c} \xB7 \u0431\u0430\u043B\u0434\u0436`:o<l.radius&&Math.abs(a.y)<l.zd*2.5?i=`${c} \xB7 \u0434\u0438\u0441\u043A`:i=`${c} \xB7 \u0433\u0430\u043B\u043E`:i="\u041C\u0435\u0436\u0433\u0430\u043B\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0435 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u043E",n=`\u0434\u043E \u0421\u043E\u043B\u043D\u0446\u0430 ${re(this.cam.pos.distTo(b_))}`}let r=!!e.auto;this.ui.hud({loc:i,locSub:n,speed:sr(e.vel),speedSub:r?"\u0430\u0432\u0442\u043E\u043F\u043E\u043B\u0451\u0442":e.landed?"\u043F\u0435\u0448\u043A\u043E\u043C":e.effSpeed()<e.userSpeed*.99?"\u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u043E \u0443 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438":"\u043C\u0430\u043A\u0441. "+sr(e.userSpeed),speedSet:sr(e.landed?Math.min(e.userSpeed,30):e.effSpeed()),date:this.clock.format(),ts:this.clock.paused?"\u23F8 \u043F\u0430\u0443\u0437\u0430":`\xD7${Ee(this.clock.scale,0)}`,fps:`${Math.round(this.fpsAvg)} FPS \xB7 ${Math.round(this.engine.renderScale*100)}% \xB7 ${this.engine.w}\xD7${this.engine.h}`,landed:e.landed,auto:r})}_adaptive(t){if(!this.settings.adaptive||(this.dtAvg=this.dtAvg*.9+Math.min(t,.25)*.1,this._adaptT+=t,this._adaptT<1))return;this._adaptT=0;let e=1/this.dtAvg,i=this.settings.fpsTarget,n=this.engine,r=n.renderScale;if(e<i*.9)r*=Math.max(.8,Math.min(.95,e/i));else if(e>i*1.12&&r<n.quality.scale)r=Math.min(n.quality.scale,r*1.06);else return;n.setRenderScale(r)}},S_=new se,b_=new se;function wh(s,t,e,i){let n=s%10,r=s%100;return n===1&&r!==11?t:n>=2&&n<=4&&(r<10||r>=20)?e:i}function Th(s){let t=document.getElementById("loadMsg");t&&(t.textContent=s,t.style.color="#ff9a8a",t.style.maxWidth="86vw",t.style.textAlign="center")}function Sf(){if(!document.createElement("canvas").getContext("webgl2")){Th("\u0412\u0430\u0448 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 WebGL2. \u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0438\u0433\u0440\u0443 \u0432 \u0430\u043A\u0442\u0443\u0430\u043B\u044C\u043D\u043E\u043C Chrome.");return}try{window.game=new Ol}catch(t){console.error(t),Th("\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u043F\u0443\u0441\u043A\u0430: "+(t&&t.message?t.message:t))}}window.addEventListener("error",s=>{window.game||Th("\u041E\u0448\u0438\u0431\u043A\u0430: "+s.message)});document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Sf):Sf();"serviceWorker"in navigator&&location.protocol!=="file:"&&window.addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").then(s=>{s.addEventListener("updatefound",()=>{let t=s.installing;t&&t.addEventListener("statechange",()=>{t.state==="installed"&&navigator.serviceWorker.controller&&window.game&&window.game.ui.toast("\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u043D\u043E\u0432\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u2014 \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435")})})}).catch(()=>{})});})();
