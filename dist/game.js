(()=>{var tu=0,fc=1,eu=2;var Tr=1,iu=2,Vs=3,ln=0,ii=1,$i=2,Zi=0,Jn=1,pc=2,mc=3,gc=4,nu=5;var Rn=100,su=101,ru=102,ou=103,au=104,lu=200,cu=201,hu=202,uu=203,So=204,wo=205,du=206,fu=207,pu=208,mu=209,gu=210,xu=211,_u=212,yu=213,vu=214,Eo=0,To=1,Ao=2,jn=3,Co=4,Ro=5,Io=6,Po=7,xc=0,Mu=1,bu=2,Ni=0,_c=1,yc=2,vc=3,Mc=4,bc=5,Sc=6,wc=7;var Ec=300,Nn=301,ns=302,la=303,ca=304,Ar=306,Ns=1e3,Hi=1001,Lo=1002,Re=1003,Su=1004;var Cr=1005;var Ue=1006,ha=1007;var Ki=1008;var ni=1009,Tc=1010,Ac=1011,Gs=1012,ua=1013,Ui=1014,mi=1015,Ti=1016,da=1017,fa=1018,Hs=1020,Cc=35902,Rc=35899,Ic=1021,Pc=1022,si=1023,Wi=1026,Un=1027,Lc=1028,pa=1029,Fn=1030,ma=1031;var ga=1033,Rr=33776,Ir=33777,Pr=33778,Lr=33779,xa=35840,_a=35841,ya=35842,va=35843,Ma=36196,ba=37492,Sa=37496,wa=37488,Ea=37489,Dr=37490,Ta=37491,Aa=37808,Ca=37809,Ra=37810,Ia=37811,Pa=37812,La=37813,Da=37814,Na=37815,Ua=37816,Fa=37817,Oa=37818,Ba=37819,ka=37820,za=37821,Va=36492,Ga=36494,Ha=36495,Wa=36283,Xa=36284,Nr=36285,qa=36286;var ar=2300,Do=2301,bo=2302,rc=2303,oc=2400,ac=2401,lc=2402;var wu=3200;var Dc=0,Eu=1,un="",Ne="srgb",lr="srgb-linear",cr="linear",ee="srgb";var Zn=7680;var cc=519,Tu=512,Au=513,Cu=514,Ya=515,Ru=516,Iu=517,$a=518,Pu=519,hc=35044;var Nc="300 es",Di=2e3,hr=2001;function ff(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function pf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ur(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Lu(){let s=ur("canvas");return s.style.display="block",s}var Lh={},Us=null;function Uc(...s){let t="THREE."+s.shift();Us?Us("log",t,...s):console.log(t,...s)}function Du(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Dt(...s){s=Du(s);let t="THREE."+s.shift();if(Us)Us("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ut(...s){s=Du(s);let t="THREE."+s.shift();if(Us)Us("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Kn(...s){let t=s.join(" ");t in Lh||(Lh[t]=!0,Dt(...s))}function Nu(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Uu={[Eo]:To,[Ao]:Io,[Co]:Po,[jn]:Ro,[To]:Eo,[Io]:Ao,[Po]:Co,[Ro]:jn},Xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dh=1234567,nr=Math.PI/180,Fs=180/Math.PI;function Ws(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ye[s&255]+Ye[s>>8&255]+Ye[s>>16&255]+Ye[s>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]).toLowerCase()}function Wt(s,t,e){return Math.max(t,Math.min(e,s))}function Fc(s,t){return(s%t+t)%t}function mf(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function gf(s,t,e){return s!==t?(e-s)/(t-s):0}function sr(s,t,e){return(1-e)*s+e*t}function xf(s,t,e,i){return sr(s,t,1-Math.exp(-e*i))}function _f(s,t=1){return t-Math.abs(Fc(s,t*2)-t)}function yf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function vf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Mf(s,t){return s+Math.floor(Math.random()*(t-s+1))}function bf(s,t){return s+Math.random()*(t-s)}function Sf(s){return s*(.5-Math.random())}function wf(s){s!==void 0&&(Dh=s);let t=Dh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ef(s){return s*nr}function Tf(s){return s*Fs}function Af(s){return(s&s-1)===0&&s!==0}function Cf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Rf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function If(s,t,e,i,n){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),m=o((i-t)/2);switch(n){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*m,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*m,a*c);break;case"ZYZ":s.set(l*m,l*f,a*h,a*c);break;default:Dt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Ls(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function je(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Oc={DEG2RAD:nr,RAD2DEG:Fs,generateUUID:Ws,clamp:Wt,euclideanModulo:Fc,mapLinear:mf,inverseLerp:gf,lerp:sr,damp:xf,pingpong:_f,smoothstep:yf,smootherstep:vf,randInt:Mf,randFloat:bf,randFloatSpread:Sf,seededRandom:wf,degToRad:Ef,radToDeg:Tf,isPowerOfTwo:Af,ceilPowerOfTwo:Cf,floorPowerOfTwo:Rf,setQuaternionFromProperEuler:If,normalize:je,denormalize:Ls},Hc=class Hc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Wt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Wt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hc.prototype.isVector2=!0;var wt=Hc,Mi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[o+0],f=r[o+1],m=r[o+2],y=r[o+3];if(u!==y||l!==d||c!==f||h!==m){let p=l*d+c*f+h*m+u*y;p<0&&(d=-d,f=-f,m=-m,y=-y,p=-p);let g=1-a;if(p<.9995){let S=Math.acos(p),b=Math.sin(S);g=Math.sin(g*S)/b,a=Math.sin(a*S)/b,l=l*g+d*a,c=c*g+f*a,h=h*g+m*a,u=u*g+y*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+m*a,u=u*g+y*a;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-a*f,t[e+2]=c*m+h*f+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(r/2),d=l(i/2),f=l(n/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-n)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wc=class Wc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=n+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Wt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ul.copy(this).projectOnVector(t),this.sub(Ul)}reflect(t){return this.sub(Ul.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Wt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wc.prototype.isVector3=!0;var I=Wc,Ul=new I,Nh=new Mi,Xc=class Xc{constructor(t,e,i,n,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],y=n[0],p=n[3],g=n[6],S=n[1],b=n[4],v=n[7],T=n[2],E=n[5],C=n[8];return r[0]=o*y+a*S+l*T,r[3]=o*p+a*b+l*E,r[6]=o*g+a*v+l*C,r[1]=c*y+h*S+u*T,r[4]=c*p+h*b+u*E,r[7]=c*g+h*v+u*C,r[2]=d*y+f*S+m*T,r[5]=d*p+f*b+m*E,r[8]=d*g+f*v+m*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=e*u+i*d+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=u*y,t[1]=(n*c-h*i)*y,t[2]=(a*i-n*o)*y,t[3]=d*y,t[4]=(h*e-n*l)*y,t[5]=(n*r-a*e)*y,t[6]=f*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fl.makeScale(t,e)),this}rotate(t){return Kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fl.makeRotation(-t)),this}translate(t,e){return Kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Xc.prototype.isMatrix3=!0;var Ft=Xc,Fl=new Ft,Uh=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fh=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pf(){let s={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ee&&(n.r=an(n.r),n.g=an(n.g),n.b=an(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ee&&(n.r=Ds(n.r),n.g=Ds(n.g),n.b=Ds(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===un?cr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return Kn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return Kn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[lr]:{primaries:t,whitePoint:i,transfer:cr,toXYZ:Uh,fromXYZ:Fh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:i,transfer:ee,toXYZ:Uh,fromXYZ:Fh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),s}var Yt=Pf();function an(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ds(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var vs,No=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{vs===void 0&&(vs=ur("canvas")),vs.width=t.width,vs.height=t.height;let n=vs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=vs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ur("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=an(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(an(e[i]/255)*255):e[i]=an(e[i]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lf=0,Os=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Ol(n[o].image)):r.push(Ol(n[o]))}else r=Ol(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ol(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?No.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var Df=0,Bl=new I,ti=class s extends Xi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Hi,n=Hi,r=Ue,o=Ki,a=si,l=ni,c=s.DEFAULT_ANISOTROPY,h=un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Ws(),this.name="",this.source=new Os(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Bl).x}get height(){return this.source.getSize(Bl).y}get depth(){return this.source.getSize(Bl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ec)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ns:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case Lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ns:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case Lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=Ec;ti.DEFAULT_ANISOTROPY=1;var qc=class qc{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],y=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(f+1)/2,T=(g+1)/2,E=(h+d)/4,C=(u+y)/4,x=(m+p)/4;return b>v&&b>T?b<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(b),n=E/i,r=C/i):v>T?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=E/n,r=x/n):T<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(T),i=C/r,n=x/r),this.set(i,n,r,e),this}let S=Math.sqrt((p-m)*(p-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(p-m)/S,this.y=(u-y)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Wt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};qc.prototype.isVector4=!0;var Me=qc,Uo=class extends Xi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let n={width:t,height:e,depth:i.depth},r=new ti(n),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Os(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends Uo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},dr=class extends ti{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Re,this.minFilter=Re,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fo=class extends ti{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Re,this.minFilter=Re,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var aa=class aa{constructor(t,e,i,n,r,o,a,l,c,h,u,d,f,m,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,u,d,f,m,y,p)}set(t,e,i,n,r,o,a,l,c,h,u,d,f,m,y,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=y,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new aa().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),o=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,y=c*u;e[0]=d+y*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,y=c*u;e[0]=d-y*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,y=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=y-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-y*u}else if(t.order==="XZY"){let d=o*l,f=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nf,t,Uf)}lookAt(t,e,i){let n=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),bn.crossVectors(i,ui),bn.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),bn.crossVectors(i,ui)),bn.normalize(),eo.crossVectors(ui,bn),n[0]=bn.x,n[4]=eo.x,n[8]=ui.x,n[1]=bn.y,n[5]=eo.y,n[9]=ui.y,n[2]=bn.z,n[6]=eo.z,n[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],y=i[6],p=i[10],g=i[14],S=i[3],b=i[7],v=i[11],T=i[15],E=n[0],C=n[4],x=n[8],w=n[12],R=n[1],P=n[5],D=n[9],q=n[13],W=n[2],F=n[6],X=n[10],z=n[14],K=n[3],et=n[7],nt=n[11],at=n[15];return r[0]=o*E+a*R+l*W+c*K,r[4]=o*C+a*P+l*F+c*et,r[8]=o*x+a*D+l*X+c*nt,r[12]=o*w+a*q+l*z+c*at,r[1]=h*E+u*R+d*W+f*K,r[5]=h*C+u*P+d*F+f*et,r[9]=h*x+u*D+d*X+f*nt,r[13]=h*w+u*q+d*z+f*at,r[2]=m*E+y*R+p*W+g*K,r[6]=m*C+y*P+p*F+g*et,r[10]=m*x+y*D+p*X+g*nt,r[14]=m*w+y*q+p*z+g*at,r[3]=S*E+b*R+v*W+T*K,r[7]=S*C+b*P+v*F+T*et,r[11]=S*x+b*D+v*X+T*nt,r[15]=S*w+b*q+v*z+T*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],y=t[7],p=t[11],g=t[15],S=l*f-c*d,b=a*f-c*u,v=a*d-l*u,T=o*f-c*h,E=o*d-l*h,C=o*u-a*h;return e*(y*S-p*b+g*v)-i*(m*S-p*T+g*E)+n*(m*b-y*T+g*C)-r*(m*v-y*E+p*C)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+n*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],y=t[13],p=t[14],g=t[15],S=e*a-i*o,b=e*l-n*o,v=e*c-r*o,T=i*l-n*a,E=i*c-r*a,C=n*c-r*l,x=h*y-u*m,w=h*p-d*m,R=h*g-f*m,P=u*p-d*y,D=u*g-f*y,q=d*g-f*p,W=S*q-b*D+v*P+T*R-E*w+C*x;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/W;return t[0]=(a*q-l*D+c*P)*F,t[1]=(n*D-i*q-r*P)*F,t[2]=(y*C-p*E+g*T)*F,t[3]=(d*E-u*C-f*T)*F,t[4]=(l*R-o*q-c*w)*F,t[5]=(e*q-n*R+r*w)*F,t[6]=(p*v-m*C-g*b)*F,t[7]=(h*C-d*v+f*b)*F,t[8]=(o*D-a*R+c*x)*F,t[9]=(i*R-e*D-r*x)*F,t[10]=(m*E-y*v+g*S)*F,t[11]=(u*v-h*E-f*S)*F,t[12]=(a*w-o*P-l*x)*F,t[13]=(e*P-i*w+n*x)*F,t[14]=(y*b-m*T-p*S)*F,t[15]=(h*T-u*b+d*S)*F,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,y=o*h,p=o*u,g=a*u,S=l*c,b=l*h,v=l*u,T=i.x,E=i.y,C=i.z;return n[0]=(1-(y+g))*T,n[1]=(f+v)*T,n[2]=(m-b)*T,n[3]=0,n[4]=(f-v)*E,n[5]=(1-(d+g))*E,n[6]=(p+S)*E,n[7]=0,n[8]=(m+b)*C,n[9]=(p-S)*C,n[10]=(1-(d+y))*C,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Ms.set(n[0],n[1],n[2]).length(),a=Ms.set(n[4],n[5],n[6]).length(),l=Ms.set(n[8],n[9],n[10]).length();r<0&&(o=-o),Ii.copy(this);let c=1/o,h=1/a,u=1/l;return Ii.elements[0]*=c,Ii.elements[1]*=c,Ii.elements[2]*=c,Ii.elements[4]*=h,Ii.elements[5]*=h,Ii.elements[6]*=h,Ii.elements[8]*=u,Ii.elements[9]*=u,Ii.elements[10]*=u,e.setFromRotationMatrix(Ii),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,n,r,o,a=Di,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===Di)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===hr)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Di,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===Di)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===hr)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};aa.prototype.isMatrix4=!0;var ve=aa,Ms=new I,Ii=new ve,Nf=new I(0,0,0),Uf=new I(1,1,1),bn=new I,eo=new I,ui=new I,Oh=new ve,Bh=new Mi,qi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Oh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Oh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bh.setFromEuler(this),this.setFromQuaternion(Bh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qi.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ff=0,kh=new I,bs=new Mi,en=new ve,io=new I,Qs=new I,Of=new I,Bf=new Mi,zh=new I(1,0,0),Vh=new I(0,1,0),Gh=new I(0,0,1),Hh={type:"added"},kf={type:"removed"},Ss={type:"childadded",child:null},kl={type:"childremoved",child:null},bi=class s extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new qi,i=new Mi,n=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ve},normalMatrix:{value:new Ft}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(zh,t)}rotateY(t){return this.rotateOnAxis(Vh,t)}rotateZ(t){return this.rotateOnAxis(Gh,t)}translateOnAxis(t,e){return kh.copy(t).applyQuaternion(this.quaternion),this.position.add(kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zh,t)}translateY(t){return this.translateOnAxis(Vh,t)}translateZ(t){return this.translateOnAxis(Gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(en.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?io.copy(t):io.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?en.lookAt(Qs,io,this.up):en.lookAt(io,Qs,this.up),this.quaternion.setFromRotationMatrix(en),n&&(en.extractRotation(n.matrixWorld),bs.setFromRotationMatrix(en),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hh),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kf),kl.child=t,this.dispatchEvent(kl),kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),en.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),en.multiply(t.parent.matrixWorld)),t.applyMatrix4(en),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hh),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,Of),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,Bf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),this.static!==!1&&(n.static=this.static),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};bi.DEFAULT_UP=new I(0,1,0);bi.DEFAULT_MATRIX_AUTO_UPDATE=!0;bi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qe=class extends bi{constructor(){super(),this.isGroup=!0,this.type="Group"}},zf={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,i),g=this._getHandJoint(c,y);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zf)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Qe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},no={h:0,s:0,l:0};function zl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Xt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Yt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Yt.workingColorSpace){if(t=Fc(t,1),e=Wt(e,0,1),i=Wt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=zl(o,r,t+1/3),this.g=zl(o,r,t),this.b=zl(o,r,t-1/3)}return Yt.colorSpaceToWorking(this,n),this}setStyle(t,e=Ne){function i(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let i=Fu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=an(t.r),this.g=an(t.g),this.b=an(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return Yt.workingToColorSpace($e.copy(this),t),Math.round(Wt($e.r*255,0,255))*65536+Math.round(Wt($e.g*255,0,255))*256+Math.round(Wt($e.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.workingToColorSpace($e.copy(this),e);let i=$e.r,n=$e.g,r=$e.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=Ne){Yt.workingToColorSpace($e.copy(this),t);let e=$e.r,i=$e.g,n=$e.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Sn),this.setHSL(Sn.h+t,Sn.s+e,Sn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Sn),t.getHSL(no);let i=sr(Sn.h,no.h,e),n=sr(Sn.s,no.s,e),r=sr(Sn.l,no.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new Xt;Xt.NAMES=Fu;var Qn=class extends bi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pi=new I,nn=new I,Vl=new I,sn=new I,ws=new I,Es=new I,Wh=new I,Gl=new I,Hl=new I,Wl=new I,Xl=new Me,ql=new Me,Yl=new Me,Cn=class s{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Pi.subVectors(t,e),n.cross(Pi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Pi.subVectors(n,e),nn.subVectors(i,e),Vl.subVectors(t,e);let o=Pi.dot(Pi),a=Pi.dot(nn),l=Pi.dot(Vl),c=nn.dot(nn),h=nn.dot(Vl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,sn)===null?!1:sn.x>=0&&sn.y>=0&&sn.x+sn.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,sn.x),l.addScaledVector(o,sn.y),l.addScaledVector(a,sn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return Xl.setScalar(0),ql.setScalar(0),Yl.setScalar(0),Xl.fromBufferAttribute(t,e),ql.fromBufferAttribute(t,i),Yl.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Xl,r.x),o.addScaledVector(ql,r.y),o.addScaledVector(Yl,r.z),o}static isFrontFacing(t,e,i,n){return Pi.subVectors(i,e),nn.subVectors(t,e),Pi.cross(nn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),nn.subVectors(this.a,this.b),Pi.cross(nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;ws.subVectors(n,i),Es.subVectors(r,i),Gl.subVectors(t,i);let l=ws.dot(Gl),c=Es.dot(Gl);if(l<=0&&c<=0)return e.copy(i);Hl.subVectors(t,n);let h=ws.dot(Hl),u=Es.dot(Hl);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(ws,o);Wl.subVectors(t,r);let f=ws.dot(Wl),m=Es.dot(Wl);if(m>=0&&f<=m)return e.copy(r);let y=f*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(Es,a);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return Wh.subVectors(r,n),a=(u-h)/(u-h+(f-m)),e.copy(n).addScaledVector(Wh,a);let g=1/(p+y+d);return o=y*g,a=d*g,e.copy(i).addScaledVector(ws,o).addScaledVector(Es,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},In=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Li):Li.fromBufferAttribute(r,o),Li.applyMatrix4(t.matrixWorld),this.expandByPoint(Li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),so.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),so.copy(i.boundingBox)),so.applyMatrix4(t.matrixWorld),this.union(so)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Li),Li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(tr),ro.subVectors(this.max,tr),Ts.subVectors(t.a,tr),As.subVectors(t.b,tr),Cs.subVectors(t.c,tr),wn.subVectors(As,Ts),En.subVectors(Cs,As),Xn.subVectors(Ts,Cs);let e=[0,-wn.z,wn.y,0,-En.z,En.y,0,-Xn.z,Xn.y,wn.z,0,-wn.x,En.z,0,-En.x,Xn.z,0,-Xn.x,-wn.y,wn.x,0,-En.y,En.x,0,-Xn.y,Xn.x,0];return!$l(e,Ts,As,Cs,ro)||(e=[1,0,0,0,1,0,0,0,1],!$l(e,Ts,As,Cs,ro))?!1:(oo.crossVectors(wn,En),e=[oo.x,oo.y,oo.z],$l(e,Ts,As,Cs,ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},rn=[new I,new I,new I,new I,new I,new I,new I,new I],Li=new I,so=new In,Ts=new I,As=new I,Cs=new I,wn=new I,En=new I,Xn=new I,tr=new I,ro=new I,oo=new I,qn=new I;function $l(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){qn.fromArray(s,r);let a=n.x*Math.abs(qn.x)+n.y*Math.abs(qn.y)+n.z*Math.abs(qn.z),l=t.dot(qn),c=e.dot(qn),h=i.dot(qn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var De=new I,ao=new wt,Vf=0,Be=class extends Xi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=hc,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix3(t),this.setXY(e,ao.x,ao.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ls(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=je(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ls(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ls(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ls(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ls(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array),n=je(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array),n=je(n,this.array),r=je(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hc&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}};var pr=class extends Be{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var mr=class extends Be{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var $t=class extends Be{constructor(t,e,i){super(new Float32Array(t),e,i)}},Gf=new In,er=new I,Zl=new I,ks=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Gf.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;er.subVectors(t,this.center);let e=er.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(er,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(er.copy(t.center).add(Zl)),this.expandByPoint(er.copy(t.center).sub(Zl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Hf=0,vi=new ve,Kl=new bi,Rs=new I,di=new In,ir=new In,Ge=new I,Ie=class s extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ff(t)?mr:pr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ft().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,e,i){return vi.makeTranslation(t,e,i),this.applyMatrix4(vi),this}scale(t,e,i){return vi.makeScale(t,e,i),this.applyMatrix4(vi),this}lookAt(t){return Kl.lookAt(t),Kl.updateMatrix(),this.applyMatrix4(Kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];di.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ks);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ir.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(di.min,ir.min),di.expandByPoint(Ge),Ge.addVectors(di.max,ir.max),di.expandByPoint(Ge)):(di.expandByPoint(ir.min),di.expandByPoint(ir.max))}di.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ge.fromBufferAttribute(a,c),l&&(Rs.fromBufferAttribute(t,c),Ge.add(Rs)),n=Math.max(n,i.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Be(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let x=0;x<i.count;x++)a[x]=new I,l[x]=new I;let c=new I,h=new I,u=new I,d=new wt,f=new wt,m=new wt,y=new I,p=new I;function g(x,w,R){c.fromBufferAttribute(i,x),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,R),d.fromBufferAttribute(r,x),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,R),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(y.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(P),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(P),a[x].add(y),a[w].add(y),a[R].add(y),l[x].add(p),l[w].add(p),l[R].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let x=0,w=S.length;x<w;++x){let R=S[x],P=R.start,D=R.count;for(let q=P,W=P+D;q<W;q+=3)g(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let b=new I,v=new I,T=new I,E=new I;function C(x){T.fromBufferAttribute(n,x),E.copy(T);let w=a[x];b.copy(w),b.sub(T.multiplyScalar(T.dot(w))).normalize(),v.crossVectors(E,w);let P=v.dot(l[x])<0?-1:1;o.setXYZW(x,b.x,b.y,b.z,P)}for(let x=0,w=S.length;x<w;++x){let R=S[x],P=R.start,D=R.count;for(let q=P,W=P+D;q<W;q+=3)C(t.getX(q+0)),C(t.getX(q+1)),C(t.getX(q+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),y=t.getX(d+1),p=t.getX(d+2);n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new Be(d,h,u)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Wf=0,ts=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Ws(),this.name="",this.type="Material",this.blending=Jn,this.side=ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=So,this.blendDst=wo,this.blendEquation=Rn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=jn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zn,this.stencilZFail=Zn,this.stencilZPass=Zn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Jn&&(i.blending=this.blending),this.side!==ln&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==So&&(i.blendSrc=this.blendSrc),this.blendDst!==wo&&(i.blendDst=this.blendDst),this.blendEquation!==Rn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==jn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Zn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Zn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new wt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var on=new I,Jl=new I,lo=new I,Tn=new I,jl=new I,co=new I,Ql=new I,Oo=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,on)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=on.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(on.copy(this.origin).addScaledVector(this.direction,e),on.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Jl.copy(t).add(e).multiplyScalar(.5),lo.copy(e).sub(t).normalize(),Tn.copy(this.origin).sub(Jl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(lo),a=Tn.dot(this.direction),l=-Tn.dot(lo),c=Tn.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Jl).addScaledVector(lo,d),f}intersectSphere(t,e){on.subVectors(t.center,this.origin);let i=on.dot(this.direction),n=on.dot(on)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,on)!==null}intersectTriangle(t,e,i,n,r){jl.subVectors(e,t),co.subVectors(i,t),Ql.crossVectors(jl,co);let o=this.direction.dot(Ql),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Tn.subVectors(this.origin,t);let l=a*this.direction.dot(co.crossVectors(Tn,co));if(l<0)return null;let c=a*this.direction.dot(jl.cross(Tn));if(c<0||l+c>o)return null;let h=-a*Tn.dot(Ql);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gr=class extends ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Xh=new ve,Yn=new Oo,ho=new ks,qh=new I,uo=new I,fo=new I,po=new I,tc=new I,mo=new I,Yh=new I,go=new I,Pe=class extends bi{constructor(t=new Ie,e=new gr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){mo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(tc.fromBufferAttribute(u,t),o?mo.addScaledVector(tc,h):mo.addScaledVector(tc.sub(e),h))}e.add(mo)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ho.copy(i.boundingSphere),ho.applyMatrix4(r),Yn.copy(t.ray).recast(t.near),!(ho.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(ho,qh)===null||Yn.origin.distanceToSquared(qh)>(t.far-t.near)**2))&&(Xh.copy(r).invert(),Yn.copy(t.ray).applyMatrix4(Xh),!(i.boundingBox!==null&&Yn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Yn)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let p=d[m],g=o[p.materialIndex],S=Math.max(p.start,f.start),b=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=S,T=b;v<T;v+=3){let E=a.getX(v),C=a.getX(v+1),x=a.getX(v+2);n=xo(this,g,t,i,c,h,u,E,C,x),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let p=m,g=y;p<g;p+=3){let S=a.getX(p),b=a.getX(p+1),v=a.getX(p+2);n=xo(this,o,t,i,c,h,u,S,b,v),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let p=d[m],g=o[p.materialIndex],S=Math.max(p.start,f.start),b=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=S,T=b;v<T;v+=3){let E=v,C=v+1,x=v+2;n=xo(this,g,t,i,c,h,u,E,C,x),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=m,g=y;p<g;p+=3){let S=p,b=p+1,v=p+2;n=xo(this,o,t,i,c,h,u,S,b,v),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function Xf(s,t,e,i,n,r,o,a){let l;if(t.side===ii?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===ln,a),l===null)return null;go.copy(a),go.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(go);return c<e.near||c>e.far?null:{distance:c,point:go.clone(),object:s}}function xo(s,t,e,i,n,r,o,a,l,c){s.getVertexPosition(a,uo),s.getVertexPosition(l,fo),s.getVertexPosition(c,po);let h=Xf(s,t,e,i,uo,fo,po,Yh);if(h){let u=new I;Cn.getBarycoord(Yh,uo,fo,po,u),n&&(h.uv=Cn.getInterpolatedAttribute(n,a,l,c,u,new wt)),r&&(h.uv1=Cn.getInterpolatedAttribute(r,a,l,c,u,new wt)),o&&(h.normal=Cn.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new I,materialIndex:0};Cn.getNormal(uo,fo,po,d.normal),h.face=d,h.barycoord=u}return h}var es=class extends ti{constructor(t=null,e=1,i=1,n,r,o,a,l,c=Re,h=Re,u,d){super(null,o,a,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ec=new I,qf=new I,Yf=new Ft,Gi=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=ec.subVectors(i,e).cross(qf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(ec),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Yf.getNormalMatrix(t),n=this.coplanarPoint(ec).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},$n=new ks,$f=new wt(.5,.5),_o=new I,xr=class{constructor(t=new Gi,e=new Gi,i=new Gi,n=new Gi,r=new Gi,o=new Gi){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Di,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],y=r[9],p=r[10],g=r[11],S=r[12],b=r[13],v=r[14],T=r[15];if(n[0].setComponents(c-o,f-h,g-m,T-S).normalize(),n[1].setComponents(c+o,f+h,g+m,T+S).normalize(),n[2].setComponents(c+a,f+u,g+y,T+b).normalize(),n[3].setComponents(c-a,f-u,g-y,T-b).normalize(),i)n[4].setComponents(l,d,p,v).normalize(),n[5].setComponents(c-l,f-d,g-p,T-v).normalize();else if(n[4].setComponents(c-l,f-d,g-p,T-v).normalize(),e===Di)n[5].setComponents(c+l,f+d,g+p,T+v).normalize();else if(e===hr)n[5].setComponents(l,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$n.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$n.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($n)}intersectsSprite(t){$n.center.set(0,0,0);let e=$f.distanceTo(t.center);return $n.radius=.7071067811865476+e,$n.applyMatrix4(t.matrixWorld),this.intersectsSphere($n)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(_o.x=n.normal.x>0?t.max.x:t.min.x,_o.y=n.normal.y>0?t.max.y:t.min.y,_o.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(_o)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var _r=class extends ti{constructor(t=[],e=Nn,i,n,r,o,a,l,c,h){super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yi=class extends ti{constructor(t,e,i,n,r,o,a,l,c){super(t,e,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var cn=class extends ti{constructor(t,e,i=Ui,n,r,o,a=Re,l=Re,c,h=Wi,u=1){if(h!==Wi&&h!==Un)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Os(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Bo=class extends cn{constructor(t,e=Ui,i=Nn,n,r,o=Re,a=Re,l,c=Wi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},yr=class extends ti{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Si=class s extends Ie{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,n,o,2),m("x","z","y",1,-1,t,i,-e,n,o,3),m("x","y","z",1,-1,t,e,i,n,r,4),m("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function m(y,p,g,S,b,v,T,E,C,x,w){let R=v/C,P=T/x,D=v/2,q=T/2,W=E/2,F=C+1,X=x+1,z=0,K=0,et=new I;for(let nt=0;nt<X;nt++){let at=nt*P-q;for(let yt=0;yt<F;yt++){let jt=yt*R-D;et[y]=jt*S,et[p]=at*b,et[g]=W,c.push(et.x,et.y,et.z),et[y]=0,et[p]=0,et[g]=E>0?1:-1,h.push(et.x,et.y,et.z),u.push(yt/C),u.push(1-nt/x),z+=1}}for(let nt=0;nt<x;nt++)for(let at=0;at<C;at++){let yt=d+at+F*nt,jt=d+at+F*(nt+1),$=d+(at+1)+F*(nt+1),gt=d+(at+1)+F*nt;l.push(yt,jt,gt),l.push(jt,$,gt),K+=6}a.addGroup(f,K,w),f+=K,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var vr=class s extends Ie{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new I,h=new wt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ke=class s extends Ie{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,y=[],p=i/2,g=0;S(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function S(){let v=new I,T=new I,E=0,C=(e-t)/i;for(let x=0;x<=r;x++){let w=[],R=x/r,P=R*(e-t)+t;for(let D=0;D<=n;D++){let q=D/n,W=q*l+a,F=Math.sin(W),X=Math.cos(W);T.x=P*F,T.y=-R*i+p,T.z=P*X,u.push(T.x,T.y,T.z),v.set(F,C,X).normalize(),d.push(v.x,v.y,v.z),f.push(q,1-R),w.push(m++)}y.push(w)}for(let x=0;x<n;x++)for(let w=0;w<r;w++){let R=y[w][x],P=y[w+1][x],D=y[w+1][x+1],q=y[w][x+1];(t>0||w!==0)&&(h.push(R,P,q),E+=3),(e>0||w!==r-1)&&(h.push(P,D,q),E+=3)}c.addGroup(g,E,0),g+=E}function b(v){let T=m,E=new wt,C=new I,x=0,w=v===!0?t:e,R=v===!0?1:-1;for(let D=1;D<=n;D++)u.push(0,p*R,0),d.push(0,R,0),f.push(.5,.5),m++;let P=m;for(let D=0;D<=n;D++){let W=D/n*l+a,F=Math.cos(W),X=Math.sin(W);C.x=w*X,C.y=p*R,C.z=w*F,u.push(C.x,C.y,C.z),d.push(0,R,0),E.x=F*.5+.5,E.y=X*.5*R+.5,f.push(E.x,E.y),m++}for(let D=0;D<n;D++){let q=T+D,W=P+D;v===!0?h.push(W,W+1,q):h.push(W+1,W,q),x+=3}c.addGroup(g,x,v===!0?1:2),g+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var wi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Dt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(r-1);let h=i[n],d=i[n+1]-h,f=(o-h)/d;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let o=this.getPoint(n),a=this.getPoint(r),l=e||(o.isVector2?new wt:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new I,n=[],r=[],o=[],a=new I,l=new ve;for(let f=0;f<=t;f++){let m=f/t;n[f]=this.getTangentAt(m,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(n[f-1],n[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Wt(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(Wt(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(n[m],f*m)),o[m].crossVectors(n[m],r[m])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Mr=class extends wi{constructor(t=0,e=0,i=1,n=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new wt){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(o?r=0:r=n),this.aClockwise===!0&&!o&&(r===n?r=-n:r=r-n);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ko=class extends Mr{constructor(t,e,i,n,r,o){super(t,e,i,i,n,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Bc(){let s=0,t=0,e=0,i=0;function n(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){n(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,n(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+i*a}}}var $h=new I,Zh=new I,ic=new Bc,nc=new Bc,sc=new Bc,zs=class extends wi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new I){let i=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%r]:(Zh.subVectors(n[0],n[1]).add(n[0]),c=Zh);let u=n[a%r],d=n[(a+1)%r];if(this.closed||a+2<r?h=n[(a+2)%r]:($h.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=$h),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),m<1e-4&&(m=y),p<1e-4&&(p=y),ic.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,y,p),nc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,y,p),sc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,y,p)}else this.curveType==="catmullrom"&&(ic.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),nc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),sc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(ic.calc(l),nc.calc(l),sc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new I().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Kh(s,t,e,i,n){let r=(i-t)*.5,o=(n-e)*.5,a=s*s,l=s*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*s+e}function Zf(s,t){let e=1-s;return e*e*t}function Kf(s,t){return 2*(1-s)*s*t}function Jf(s,t){return s*s*t}function rr(s,t,e,i){return Zf(s,t)+Kf(s,e)+Jf(s,i)}function jf(s,t){let e=1-s;return e*e*e*t}function Qf(s,t){let e=1-s;return 3*e*e*s*t}function tp(s,t){return 3*(1-s)*s*s*t}function ep(s,t){return s*s*s*t}function or(s,t,e,i,n){return jf(s,t)+Qf(s,e)+tp(s,i)+ep(s,n)}var zo=class extends wi{constructor(t=new wt,e=new wt,i=new wt,n=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new wt){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(or(t,n.x,r.x,o.x,a.x),or(t,n.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vo=class extends wi{constructor(t=new I,e=new I,i=new I,n=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new I){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(or(t,n.x,r.x,o.x,a.x),or(t,n.y,r.y,o.y,a.y),or(t,n.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Go=class extends wi{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends wi{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends wi{constructor(t=new wt,e=new wt,i=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new wt){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(rr(t,n.x,r.x,o.x),rr(t,n.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},br=class extends wi{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(rr(t,n.x,r.x,o.x),rr(t,n.y,r.y,o.y),rr(t,n.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xo=class extends wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let i=e,n=this.points,r=(n.length-1)*t,o=Math.floor(r),a=r-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(Kh(a,l.x,c.x,h.x,u.x),Kh(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new wt().fromArray(n))}return this}},ip=Object.freeze({__proto__:null,ArcCurve:ko,CatmullRomCurve3:zs,CubicBezierCurve:zo,CubicBezierCurve3:Vo,EllipseCurve:Mr,LineCurve:Go,LineCurve3:Ho,QuadraticBezierCurve:Wo,QuadraticBezierCurve3:br,SplineCurve:Xo});var hn=class s extends Ie{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,d=e/l,f=[],m=[],y=[],p=[];for(let g=0;g<h;g++){let S=g*d-o;for(let b=0;b<c;b++){let v=b*u-r;m.push(v,-S,0),y.push(0,0,1),p.push(b/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<a;S++){let b=S+c*g,v=S+c*(g+1),T=S+1+c*(g+1),E=S+1+c*g;f.push(b,v,E),f.push(v,T,E)}this.setIndex(f),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ei=class s extends Ie{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new I,d=new I,f=[],m=[],y=[],p=[];for(let g=0;g<=i;g++){let S=[],b=g/i,v=o+b*a,T=t*Math.cos(v),E=Math.sqrt(t*t-T*T),C=0;g===0&&o===0?C=.5/e:g===i&&l===Math.PI&&(C=-.5/e);for(let x=0;x<=e;x++){let w=x/e,R=n+w*r;u.x=-E*Math.cos(R),u.y=T,u.z=E*Math.sin(R),m.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),p.push(w+C,1-b),S.push(c++)}h.push(S)}for(let g=0;g<i;g++)for(let S=0;S<e;S++){let b=h[g][S+1],v=h[g][S],T=h[g+1][S],E=h[g+1][S+1];(g!==0||o>0)&&f.push(b,v,E),(g!==i-1||l<Math.PI)&&f.push(v,T,E)}this.setIndex(f),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fi=class s extends Ie{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],d=new I,f=new I,m=new I;for(let y=0;y<=i;y++){let p=o+y/i*a;for(let g=0;g<=n;g++){let S=g/n*r;f.x=(t+e*Math.cos(p))*Math.cos(S),f.y=(t+e*Math.cos(p))*Math.sin(S),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(S),d.y=t*Math.sin(S),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(g/n),u.push(y/i)}}for(let y=1;y<=i;y++)for(let p=1;p<=n;p++){let g=(n+1)*y+p-1,S=(n+1)*(y-1)+p-1,b=(n+1)*(y-1)+p,v=(n+1)*y+p;l.push(g,S,v),l.push(S,b,v)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Sr=class s extends Ie{constructor(t=new br(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,c=new wt,h=new I,u=[],d=[],f=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function y(){for(let b=0;b<e;b++)p(b);p(r===!1?e:0),S(),g()}function p(b){h=t.getPointAt(b/e,h);let v=o.normals[b],T=o.binormals[b];for(let E=0;E<=n;E++){let C=E/n*Math.PI*2,x=Math.sin(C),w=-Math.cos(C);l.x=w*v.x+x*T.x,l.y=w*v.y+x*T.y,l.z=w*v.z+x*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=e;b++)for(let v=1;v<=n;v++){let T=(n+1)*(b-1)+(v-1),E=(n+1)*b+(v-1),C=(n+1)*b+v,x=(n+1)*(b-1)+v;m.push(T,E,x),m.push(E,C,x)}}function S(){for(let b=0;b<=e;b++)for(let v=0;v<=n;v++)c.x=b/e,c.y=v/n,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new ip[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ss(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Jh(n))n.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Jh(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Je(s){let t={};for(let e=0;e<s.length;e++){let i=ss(s[e]);for(let n in i)t[n]=i[n]}return t}function Jh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function np(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function kc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var Ou={clone:ss,merge:Je},sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sp,this.fragmentShader=rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=np(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Xt().setHex(n.value);break;case"v2":this.uniforms[i].value=new wt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new I().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Me().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ft().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ve().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qo=class extends Le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Yo=class extends ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$o=class extends ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function yo(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}var Pn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zo=class extends Pn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oc,endingEnd:oc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case ac:r=t,a=2*e-i;break;case lc:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ac:o=t,l=2*i-e;break;case lc:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-e)/(n-e),y=m*m,p=y*m,g=-d*p+2*d*y-d*m,S=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*m+1,b=(-1-f)*p+(1.5+f)*y+.5*m,v=f*p-f*y;for(let T=0;T!==a;++T)r[T]=g*o[h+T]+S*o[c+T]+b*o[l+T]+v*o[u+T];return r}},Ko=class extends Pn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Jo=class extends Pn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},jo=class extends Pn{interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(n-e),y=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*y+o[l+p]*m;return r}let d=a*2,f=t-1;for(let m=0;m!==a;++m){let y=o[c+m],p=o[l+m],g=f*d+m*2,S=u[g],b=u[g+1],v=t*d+m*2,T=h[v],E=h[v+1],C=(i-e)/(n-e),x,w,R,P,D;for(let q=0;q<8;q++){x=C*C,w=x*C,R=1-C,P=R*R,D=P*R;let F=D*e+3*P*C*S+3*R*x*T+w*n-i;if(Math.abs(F)<1e-10)break;let X=3*P*(S-e)+6*R*C*(T-S)+3*x*(n-T);if(Math.abs(X)<1e-10)break;C=C-F/X,C=Math.max(0,Math.min(1,C))}r[m]=D*y+3*P*C*b+3*R*x*E+w*p}return r}},pi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yo(e,this.TimeBufferType),this.values=yo(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:yo(t.times,Array),values:yo(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new jo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ar:e=this.InterpolantFactoryMethodDiscrete;break;case Do:e=this.InterpolantFactoryMethodLinear;break;case bo:e=this.InterpolantFactoryMethodSmooth;break;case rc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Dt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return Do;case this.InterpolantFactoryMethodSmooth:return bo;case this.InterpolantFactoryMethodBezier:return rc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Ut("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ut("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&pf(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){Ut("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===bo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let y=e[u+m];if(y!==e[d+m]||y!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=Do;var Ln=class extends pi{constructor(t,e,i){super(t,e,i)}};Ln.prototype.ValueTypeName="bool";Ln.prototype.ValueBufferType=Array;Ln.prototype.DefaultInterpolation=ar;Ln.prototype.InterpolantFactoryMethodLinear=void 0;Ln.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends pi{constructor(t,e,i,n){super(t,e,i,n)}};Qo.prototype.ValueTypeName="color";var ta=class extends pi{constructor(t,e,i,n){super(t,e,i,n)}};ta.prototype.ValueTypeName="number";var ea=class extends Pn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)Mi.slerpFlat(r,0,o,c-a,o,c,l);return r}},wr=class extends pi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new ea(this.times,this.values,this.getValueSize(),t)}};wr.prototype.ValueTypeName="quaternion";wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Dn=class extends pi{constructor(t,e,i){super(t,e,i)}};Dn.prototype.ValueTypeName="string";Dn.prototype.ValueBufferType=Array;Dn.prototype.DefaultInterpolation=ar;Dn.prototype.InterpolantFactoryMethodLinear=void 0;Dn.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends pi{constructor(t,e,i,n){super(t,e,i,n)}};ia.prototype.ValueTypeName="vector";var na=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bu=new na,sa=class{constructor(t){this.manager=t!==void 0?t:Bu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var vo=new I,Mo=new Mi,Vi=new I,Er=class extends bi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(vo,Mo,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,Mo,Vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(vo,Mo,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,Mo,Vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},An=new I,jh=new wt,Qh=new wt,Ze=class extends Er{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){An.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(An.x,An.y).multiplyScalar(-t/An.z),An.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(An.x,An.y).multiplyScalar(-t/An.z)}getViewSize(t,e){return this.getViewBounds(t,jh,Qh),e.subVectors(Qh,jh)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var is=class extends Er{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Is=-90,Ps=1,ra=class extends bi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ze(Is,Ps,t,e);n.layers=this.layers,this.add(n);let r=new Ze(Is,Ps,t,e);r.layers=this.layers,this.add(r);let o=new Ze(Is,Ps,t,e);o.layers=this.layers,this.add(o);let a=new Ze(Is,Ps,t,e);a.layers=this.layers,this.add(a);let l=new Ze(Is,Ps,t,e);l.layers=this.layers,this.add(l);let c=new Ze(Is,Ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Di)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===hr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},oa=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var zc="\\[\\]\\.:\\/",op=new RegExp("["+zc+"]","g"),Vc="[^"+zc+"]",ap="[^"+zc.replace("\\.","")+"]",lp=/((?:WC+[\/:])*)/.source.replace("WC",Vc),cp=/(WCOD+)?/.source.replace("WCOD",ap),hp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vc),up=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vc),dp=new RegExp("^"+lp+cp+hp+up+"$"),fp=["material","materials","bones","map"],uc=class{constructor(t,e,i){let n=i||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},xe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(op,"")}static parseTrackName(t){let e=dp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);fp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;Ut("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=uc;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sy=new Float32Array(1);var Yc=class Yc{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};Yc.prototype.isMatrix2=!0;var dc=Yc;function Gc(s,t,e,i){let n=pp(i);switch(e){case Ic:return s*t;case Lc:return s*t/n.components*n.byteLength;case pa:return s*t/n.components*n.byteLength;case Fn:return s*t*2/n.components*n.byteLength;case ma:return s*t*2/n.components*n.byteLength;case Pc:return s*t*3/n.components*n.byteLength;case si:return s*t*4/n.components*n.byteLength;case ga:return s*t*4/n.components*n.byteLength;case Rr:case Ir:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Pr:case Lr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case _a:case va:return Math.max(s,16)*Math.max(t,8)/4;case xa:case ya:return Math.max(s,8)*Math.max(t,8)/2;case Ma:case ba:case wa:case Ea:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Sa:case Dr:case Ta:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Aa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case La:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Da:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Na:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ua:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ba:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ka:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case za:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Va:case Ga:case Ha:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Wa:case Xa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Nr:case qa:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pp(s){switch(s){case ni:case Tc:return{byteLength:1,components:1};case Gs:case Ac:case Ti:return{byteLength:2,components:1};case da:case fa:return{byteLength:2,components:4};case Ui:case ua:case mi:return{byteLength:4,components:1};case Cc:case Rc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function ad(){let s=null,t=!1,e=null,i=null;function n(r,o){e(r,o),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function bp(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],y=u[f];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let y=u[f];s.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:r,update:o}}var Sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wp=`#ifdef USE_ALPHAHASH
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
#endif`,Ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rp=`#ifdef USE_AOMAP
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
#endif`,Ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pp=`#ifdef USE_BATCHING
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
#endif`,Lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fp=`#ifdef USE_IRIDESCENCE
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
#endif`,Op=`#ifdef USE_BUMPMAP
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qp=`#define PI 3.141592653589793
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
} // validated`,Yp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$p=`vec3 transformedNormal = objectNormal;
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
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",t0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h0=`#ifdef USE_GRADIENTMAP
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
}`,u0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,m0=`#ifdef USE_ENVMAP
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
	#endif
#endif`,g0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v0=`PhysicalMaterial material;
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
#endif`,M0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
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
}`,b0=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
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
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,w0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E0=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D0=`#if defined( USE_POINTS_UV )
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
#endif`,N0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,O0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,B0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`#ifdef USE_MORPHTARGETS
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
#endif`,z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,q0=`#ifdef USE_NORMALMAP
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
#endif`,Y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,lm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wm=`uniform sampler2D t2D;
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`#include <common>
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
}`,Im=`#if DEPTH_PACKING == 3200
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
}`,Pm=`#define DISTANCE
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
}`,Lm=`#define DISTANCE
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`uniform float scale;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,Bm=`uniform vec3 diffuse;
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
}`,km=`#define LAMBERT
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
}`,zm=`#define LAMBERT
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
}`,Vm=`#define MATCAP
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
}`,Gm=`#define MATCAP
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
}`,Hm=`#define NORMAL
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
}`,Wm=`#define NORMAL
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
}`,Xm=`#define PHONG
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
}`,qm=`#define PHONG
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
}`,Ym=`#define STANDARD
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
}`,$m=`#define STANDARD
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
}`,Zm=`#define TOON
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
}`,Km=`#define TOON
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
}`,Jm=`uniform float size;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,tg=`uniform vec3 color;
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
}`,eg=`uniform float rotation;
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
}`,ig=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:Sp,alphahash_pars_fragment:wp,alphamap_fragment:Ep,alphamap_pars_fragment:Tp,alphatest_fragment:Ap,alphatest_pars_fragment:Cp,aomap_fragment:Rp,aomap_pars_fragment:Ip,batching_pars_vertex:Pp,batching_vertex:Lp,begin_vertex:Dp,beginnormal_vertex:Np,bsdfs:Up,iridescence_fragment:Fp,bumpmap_pars_fragment:Op,clipping_planes_fragment:Bp,clipping_planes_pars_fragment:kp,clipping_planes_pars_vertex:zp,clipping_planes_vertex:Vp,color_fragment:Gp,color_pars_fragment:Hp,color_pars_vertex:Wp,color_vertex:Xp,common:qp,cube_uv_reflection_fragment:Yp,defaultnormal_vertex:$p,displacementmap_pars_vertex:Zp,displacementmap_vertex:Kp,emissivemap_fragment:Jp,emissivemap_pars_fragment:jp,colorspace_fragment:Qp,colorspace_pars_fragment:t0,envmap_fragment:e0,envmap_common_pars_fragment:i0,envmap_pars_fragment:n0,envmap_pars_vertex:s0,envmap_physical_pars_fragment:m0,envmap_vertex:r0,fog_vertex:o0,fog_pars_vertex:a0,fog_fragment:l0,fog_pars_fragment:c0,gradientmap_pars_fragment:h0,lightmap_pars_fragment:u0,lights_lambert_fragment:d0,lights_lambert_pars_fragment:f0,lights_pars_begin:p0,lights_toon_fragment:g0,lights_toon_pars_fragment:x0,lights_phong_fragment:_0,lights_phong_pars_fragment:y0,lights_physical_fragment:v0,lights_physical_pars_fragment:M0,lights_fragment_begin:b0,lights_fragment_maps:S0,lights_fragment_end:w0,lightprobes_pars_fragment:E0,logdepthbuf_fragment:T0,logdepthbuf_pars_fragment:A0,logdepthbuf_pars_vertex:C0,logdepthbuf_vertex:R0,map_fragment:I0,map_pars_fragment:P0,map_particle_fragment:L0,map_particle_pars_fragment:D0,metalnessmap_fragment:N0,metalnessmap_pars_fragment:U0,morphinstance_vertex:F0,morphcolor_vertex:O0,morphnormal_vertex:B0,morphtarget_pars_vertex:k0,morphtarget_vertex:z0,normal_fragment_begin:V0,normal_fragment_maps:G0,normal_pars_fragment:H0,normal_pars_vertex:W0,normal_vertex:X0,normalmap_pars_fragment:q0,clearcoat_normal_fragment_begin:Y0,clearcoat_normal_fragment_maps:$0,clearcoat_pars_fragment:Z0,iridescence_pars_fragment:K0,opaque_fragment:J0,packing:j0,premultiplied_alpha_fragment:Q0,project_vertex:tm,dithering_fragment:em,dithering_pars_fragment:im,roughnessmap_fragment:nm,roughnessmap_pars_fragment:sm,shadowmap_pars_fragment:rm,shadowmap_pars_vertex:om,shadowmap_vertex:am,shadowmask_pars_fragment:lm,skinbase_vertex:cm,skinning_pars_vertex:hm,skinning_vertex:um,skinnormal_vertex:dm,specularmap_fragment:fm,specularmap_pars_fragment:pm,tonemapping_fragment:mm,tonemapping_pars_fragment:gm,transmission_fragment:xm,transmission_pars_fragment:_m,uv_pars_fragment:ym,uv_pars_vertex:vm,uv_vertex:Mm,worldpos_vertex:bm,background_vert:Sm,background_frag:wm,backgroundCube_vert:Em,backgroundCube_frag:Tm,cube_vert:Am,cube_frag:Cm,depth_vert:Rm,depth_frag:Im,distance_vert:Pm,distance_frag:Lm,equirect_vert:Dm,equirect_frag:Nm,linedashed_vert:Um,linedashed_frag:Fm,meshbasic_vert:Om,meshbasic_frag:Bm,meshlambert_vert:km,meshlambert_frag:zm,meshmatcap_vert:Vm,meshmatcap_frag:Gm,meshnormal_vert:Hm,meshnormal_frag:Wm,meshphong_vert:Xm,meshphong_frag:qm,meshphysical_vert:Ym,meshphysical_frag:$m,meshtoon_vert:Zm,meshtoon_frag:Km,points_vert:Jm,points_frag:jm,shadow_vert:Qm,shadow_frag:tg,sprite_vert:eg,sprite_frag:ig},dt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new I},probesMax:{value:new I},probesResolution:{value:new I}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},ji={basic:{uniforms:Je([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Je([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Je([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Je([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Je([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Je([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Je([dt.points,dt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Je([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Je([dt.common,dt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Je([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Je([dt.sprite,dt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distance:{uniforms:Je([dt.common,dt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distance_vert,fragmentShader:Vt.distance_frag},shadow:{uniforms:Je([dt.lights,dt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};ji.physical={uniforms:Je([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var Za={r:0,b:0,g:0},ng=new ve,ld=new Ft;ld.set(-1,0,0,0,1,0,0,0,1);function sg(s,t,e,i,n,r){let o=new Xt(0),a=n===!0?0:1,l,c,h=null,u=0,d=null;function f(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let v=S.backgroundBlurriness>0;b=t.get(b,v)}return b}function m(S){let b=!1,v=f(S);v===null?p(o,a):v&&v.isColor&&(p(v,1),b=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(S,b){let v=f(b);v&&(v.isCubeTexture||v.mapping===Ar)?(c===void 0&&(c=new Pe(new Si(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:ss(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ld),c.material.toneMapped=Yt.getTransfer(v.colorSpace)!==ee,(h!==v||u!==v.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Pe(new hn(2,2),new Le({name:"BackgroundMaterial",uniforms:ss(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Yt.getTransfer(v.colorSpace)!==ee,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,b){S.getRGB(Za,kc(s)),e.buffers.color.setClear(Za.r,Za.g,Za.b,b,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),a=b,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,p(o,a)},render:m,addToRenderList:y,dispose:g}}function rg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,o=!1;function a(P,D,q,W,F){let X=!1,z=u(P,W,q,D);r!==z&&(r=z,c(r.object)),X=f(P,W,q,F),X&&m(P,W,q,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(P,D,q,W),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function h(P){return s.deleteVertexArray(P)}function u(P,D,q,W){let F=W.wireframe===!0,X=i[D.id];X===void 0&&(X={},i[D.id]=X);let z=P.isInstancedMesh===!0?P.id:0,K=X[z];K===void 0&&(K={},X[z]=K);let et=K[q.id];et===void 0&&(et={},K[q.id]=et);let nt=et[F];return nt===void 0&&(nt=d(l()),et[F]=nt),nt}function d(P){let D=[],q=[],W=[];for(let F=0;F<e;F++)D[F]=0,q[F]=0,W[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:q,attributeDivisors:W,object:P,attributes:{},index:null}}function f(P,D,q,W){let F=r.attributes,X=D.attributes,z=0,K=q.getAttributes();for(let et in K)if(K[et].location>=0){let at=F[et],yt=X[et];if(yt===void 0&&(et==="instanceMatrix"&&P.instanceMatrix&&(yt=P.instanceMatrix),et==="instanceColor"&&P.instanceColor&&(yt=P.instanceColor)),at===void 0||at.attribute!==yt||yt&&at.data!==yt.data)return!0;z++}return r.attributesNum!==z||r.index!==W}function m(P,D,q,W){let F={},X=D.attributes,z=0,K=q.getAttributes();for(let et in K)if(K[et].location>=0){let at=X[et];at===void 0&&(et==="instanceMatrix"&&P.instanceMatrix&&(at=P.instanceMatrix),et==="instanceColor"&&P.instanceColor&&(at=P.instanceColor));let yt={};yt.attribute=at,at&&at.data&&(yt.data=at.data),F[et]=yt,z++}r.attributes=F,r.attributesNum=z,r.index=W}function y(){let P=r.newAttributes;for(let D=0,q=P.length;D<q;D++)P[D]=0}function p(P){g(P,0)}function g(P,D){let q=r.newAttributes,W=r.enabledAttributes,F=r.attributeDivisors;q[P]=1,W[P]===0&&(s.enableVertexAttribArray(P),W[P]=1),F[P]!==D&&(s.vertexAttribDivisor(P,D),F[P]=D)}function S(){let P=r.newAttributes,D=r.enabledAttributes;for(let q=0,W=D.length;q<W;q++)D[q]!==P[q]&&(s.disableVertexAttribArray(q),D[q]=0)}function b(P,D,q,W,F,X,z){z===!0?s.vertexAttribIPointer(P,D,q,F,X):s.vertexAttribPointer(P,D,q,W,F,X)}function v(P,D,q,W){y();let F=W.attributes,X=q.getAttributes(),z=D.defaultAttributeValues;for(let K in X){let et=X[K];if(et.location>=0){let nt=F[K];if(nt===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(nt=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(nt=P.instanceColor)),nt!==void 0){let at=nt.normalized,yt=nt.itemSize,jt=t.get(nt);if(jt===void 0)continue;let $=jt.buffer,gt=jt.type,G=jt.bytesPerElement,it=gt===s.INT||gt===s.UNSIGNED_INT||nt.gpuType===ua;if(nt.isInterleavedBufferAttribute){let Q=nt.data,Pt=Q.stride,Ot=nt.offset;if(Q.isInstancedInterleavedBuffer){for(let Lt=0;Lt<et.locationSize;Lt++)g(et.location+Lt,Q.meshPerAttribute);P.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Lt=0;Lt<et.locationSize;Lt++)p(et.location+Lt);s.bindBuffer(s.ARRAY_BUFFER,$);for(let Lt=0;Lt<et.locationSize;Lt++)b(et.location+Lt,yt/et.locationSize,gt,at,Pt*G,(Ot+yt/et.locationSize*Lt)*G,it)}else{if(nt.isInstancedBufferAttribute){for(let Q=0;Q<et.locationSize;Q++)g(et.location+Q,nt.meshPerAttribute);P.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Q=0;Q<et.locationSize;Q++)p(et.location+Q);s.bindBuffer(s.ARRAY_BUFFER,$);for(let Q=0;Q<et.locationSize;Q++)b(et.location+Q,yt/et.locationSize,gt,at,yt*G,yt/et.locationSize*Q*G,it)}}else if(z!==void 0){let at=z[K];if(at!==void 0)switch(at.length){case 2:s.vertexAttrib2fv(et.location,at);break;case 3:s.vertexAttrib3fv(et.location,at);break;case 4:s.vertexAttrib4fv(et.location,at);break;default:s.vertexAttrib1fv(et.location,at)}}}}S()}function T(){w();for(let P in i){let D=i[P];for(let q in D){let W=D[q];for(let F in W){let X=W[F];for(let z in X)h(X[z].object),delete X[z];delete W[F]}}delete i[P]}}function E(P){if(i[P.id]===void 0)return;let D=i[P.id];for(let q in D){let W=D[q];for(let F in W){let X=W[F];for(let z in X)h(X[z].object),delete X[z];delete W[F]}}delete i[P.id]}function C(P){for(let D in i){let q=i[D];for(let W in q){let F=q[W];if(F[P.id]===void 0)continue;let X=F[P.id];for(let z in X)h(X[z].object),delete X[z];delete F[P.id]}}}function x(P){for(let D in i){let q=i[D],W=P.isInstancedMesh===!0?P.id:0,F=q[W];if(F!==void 0){for(let X in F){let z=F[X];for(let K in z)h(z[K].object),delete z[K];delete F[X]}delete q[W],Object.keys(q).length===0&&delete i[D]}}}function w(){R(),o=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:w,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:x,releaseStatesOfProgram:C,initAttributes:y,enableAttribute:p,disableUnusedAttributes:S}}function og(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ag(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(C){return!(C!==si&&i.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let x=C===Ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ni&&i.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==mi&&!x)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:v,maxSamples:T,samples:E}}function lg(s){let t=this,e=null,i=0,n=!1,r=!1,o=new Gi,a=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,g=s.get(u);if(!n||m===null||m.length===0||r&&!p)r?h(null):c();else{let S=r?0:i,b=S*4,v=g.clippingState||null;l.value=v,v=h(m,d,b,f);for(let T=0;T!==b;++T)v[T]=e[T];g.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=l.value,m!==!0||p===null){let g=f+y*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<g)&&(p=new Float32Array(g));for(let b=0,v=f;b!==y;++b,v+=4)o.copy(u[b]).applyMatrix4(S,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var On=4,ku=[.125,.215,.35,.446,.526,.582],rs=20,cg=256,Ur=new is,zu=new Xt,$c=null,Zc=0,Kc=0,Jc=!1,hg=new I,Ja=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=hg}=r;$c=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),Kc=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,n,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget($c,Zc,Kc),this._renderer.xr.enabled=Jc,t.scissorTest=!1,Xs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Nn||t.mapping===ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$c=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),Kc=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ue,minFilter:Ue,generateMipmaps:!1,type:Ti,format:si,colorSpace:lr,depthBuffer:!1},n=Vu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vu(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=ug(r)),this._blurMaterial=fg(r,t,e),this._ggxMaterial=dg(r,t,e)}return n}_compileMaterial(t){let e=new Pe(new Ie,t);this._renderer.compile(e,Ur)}_sceneToCubeUV(t,e,i,n,r){let l=new Ze(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(zu),u.toneMapping=Ni,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Pe(new Si,new gr({name:"PMREM.Background",side:ii,depthWrite:!1,depthTest:!1})));let y=this._backgroundBox,p=y.material,g=!1,S=t.background;S?S.isColor&&(p.color.copy(S),t.background=null,g=!0):(p.color.copy(zu),g=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):v===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let T=this._cubeSize;Xs(n,v*T,b>2?T:0,T,T),u.setRenderTarget(n),g&&u.render(y,l),u.render(t,l)}u.toneMapping=f,u.autoClear=d,t.background=S}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Nn||t.mapping===ns;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gu());let r=n?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Xs(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Ur)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodMeshes.length;for(let r=1;r<n;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let n=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=0+c*1.25,f=u*d,{_lodMax:m}=this,y=this._sizeLods[i],p=3*y*(i>m-On?i-m+On:0),g=4*(this._cubeSize-y);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=m-e,Xs(r,p,g,3*y,2*y),n.setRenderTarget(r),n.render(a,Ur),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-i,Xs(t,p,g,3*y,2*y),n.setRenderTarget(t),n.render(a,Ur)}_blur(t,e,i,n,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",r),this._halfBlur(o,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Ut("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[n];u.material=c;let d=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*rs-1),y=r/m,p=isFinite(r)?1+Math.floor(h*y):rs;p>rs&&Dt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${rs}`);let g=[],S=0;for(let C=0;C<rs;++C){let x=C/y,w=Math.exp(-x*x/2);g.push(w),C===0?S+=w:C<p&&(S+=2*w)}for(let C=0;C<g.length;C++)g[C]=g[C]/S;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=m,d.mipInt.value=b-i;let v=this._sizeLods[n],T=3*v*(n>b-On?n-b+On:0),E=4*(this._cubeSize-v);Xs(e,T,E,3*v,2*v),l.setRenderTarget(e),l.render(u,Ur)}};function ug(s){let t=[],e=[],i=[],n=s,r=s-On+1+ku.length;for(let o=0;o<r;o++){let a=Math.pow(2,n);t.push(a);let l=1/a;o>s-On?l=ku[o-s+On-1]:o===0&&(l=0),e.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,y=3,p=2,g=1,S=new Float32Array(y*m*f),b=new Float32Array(p*m*f),v=new Float32Array(g*m*f);for(let E=0;E<f;E++){let C=E%3*2/3-1,x=E>2?0:-1,w=[C,x,0,C+2/3,x,0,C+2/3,x+1,0,C,x,0,C+2/3,x+1,0,C,x+1,0];S.set(w,y*m*E),b.set(d,p*m*E);let R=[E,E,E,E,E,E];v.set(R,g*m*E)}let T=new Ie;T.setAttribute("position",new Be(S,y)),T.setAttribute("uv",new Be(b,p)),T.setAttribute("faceIndex",new Be(v,g)),i.push(new Pe(T,null)),n>On&&n--}return{lodMeshes:i,sizeLods:t,sigmas:e}}function Vu(s,t,e){let i=new ei(s,t,e);return i.texture.mapping=Ar,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xs(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function dg(s,t,e){return new Le({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:cg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:tl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function fg(s,t,e){let i=new Float32Array(rs),n=new I(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Gu(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Hu(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function tl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var ja=class extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new _r(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Si(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ii,blending:Zi});r.uniforms.tEquirect.value=e;let o=new Pe(n,r),a=e.minFilter;return e.minFilter===Ki&&(e.minFilter=Ue),new ra(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}};function pg(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===la||f===ca)if(t.has(d)){let m=t.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let y=new ja(m.height);return y.fromEquirectangularTexture(s,d),t.set(d,y),d.addEventListener("dispose",c),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let f=d.mapping,m=f===la||f===ca,y=f===Nn||f===ns;if(m||y){let p=e.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Ja(s)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let S=d.image;return m&&S&&S.height>0||y&&S&&l(S)?(i===null&&(i=new Ja(s)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,f){return f===la?d.mapping=Nn:f===ca&&(d.mapping=ns),d}function l(d){let f=0,m=6;for(let y=0;y<m;y++)d[y]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function mg(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Kn("WebGLRenderer: "+i+" extension not supported."),n}}}function gg(s,t,e,i){let n={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete n[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return n[d.id]===!0||(d.addEventListener("dispose",o),n[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],s.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,m=u.attributes.position,y=0;if(m===void 0)return;if(f!==null){let S=f.array;y=f.version;for(let b=0,v=S.length;b<v;b+=3){let T=S[b+0],E=S[b+1],C=S[b+2];d.push(T,E,E,C,C,T)}}else{let S=m.array;y=m.version;for(let b=0,v=S.length/3-1;b<v;b+=3){let T=b+0,E=b+1,C=b+2;d.push(T,E,E,C,C,T)}}let p=new(m.count>=65535?mr:pr)(d,1);p.version=y;let g=r.get(u);g&&t.remove(g),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function xg(s,t,e){let i;function n(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*o,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let y=0;for(let p=0;p<f;p++)y+=d[p];e.update(y,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _g(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Ut("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function yg(s,t,e){let i=new WeakMap,n=new Me;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let w=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),y===!0&&(b=3);let v=a.attributes.position.count*b,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*T*4*u),C=new dr(E,v,T,u);C.type=mi,C.needsUpdate=!0;let x=b*4;for(let R=0;R<u;R++){let P=p[R],D=g[R],q=S[R],W=v*T*4*R;for(let F=0;F<P.count;F++){let X=F*x;f===!0&&(n.fromBufferAttribute(P,F),E[W+X+0]=n.x,E[W+X+1]=n.y,E[W+X+2]=n.z,E[W+X+3]=0),m===!0&&(n.fromBufferAttribute(D,F),E[W+X+4]=n.x,E[W+X+5]=n.y,E[W+X+6]=n.z,E[W+X+7]=0),y===!0&&(n.fromBufferAttribute(q,F),E[W+X+8]=n.x,E[W+X+9]=n.y,E[W+X+10]=n.z,E[W+X+11]=q.itemSize===4?n.w:1)}}d={count:u,texture:C,size:new wt(v,T)},i.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function vg(s,t,e,i,n){let r=new WeakMap;function o(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Mg={[_c]:"LINEAR_TONE_MAPPING",[yc]:"REINHARD_TONE_MAPPING",[vc]:"CINEON_TONE_MAPPING",[Mc]:"ACES_FILMIC_TONE_MAPPING",[Sc]:"AGX_TONE_MAPPING",[wc]:"NEUTRAL_TONE_MAPPING",[bc]:"CUSTOM_TONE_MAPPING"};function bg(s,t,e,i,n,r){let o=new ei(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,depthTexture:n?new cn(t,e):void 0}),a=new ei(t,e,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),l=new Ie;l.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new $t([0,2,0,0,2,0],2));let c=new qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Pe(l,c),u=new is(-1,1,1,-1,0,1),d=null,f=null,m=!1,y,p=null,g=[],S=!1;this.setSize=function(b,v){o.setSize(b,v),a.setSize(b,v);for(let T=0;T<g.length;T++){let E=g[T];E.setSize&&E.setSize(b,v)}},this.setEffects=function(b){g=b,S=g.length>0&&g[0].isRenderPass===!0;let v=o.width,T=o.height;for(let E=0;E<g.length;E++){let C=g[E];C.setSize&&C.setSize(v,T)}},this.begin=function(b,v){if(m||b.toneMapping===Ni&&g.length===0)return!1;if(p=v,v!==null){let T=v.width,E=v.height;(o.width!==T||o.height!==E)&&this.setSize(T,E)}return S===!1&&b.setRenderTarget(o),y=b.toneMapping,b.toneMapping=Ni,!0},this.hasRenderPass=function(){return S},this.end=function(b,v){b.toneMapping=y,m=!0;let T=o,E=a;for(let C=0;C<g.length;C++){let x=g[C];if(x.enabled!==!1&&(x.render(b,E,T,v),x.needsSwap!==!1)){let w=T;T=E,E=w}}if(d!==b.outputColorSpace||f!==b.toneMapping){d=b.outputColorSpace,f=b.toneMapping,c.defines={},Yt.getTransfer(d)===ee&&(c.defines.SRGB_TRANSFER="");let C=Mg[f];C&&(c.defines[C]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=T.texture,b.setRenderTarget(p),b.render(h,u),p=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),a.dispose(),l.dispose(),c.dispose()}}var cd=new ti,th=new cn(1,1),hd=new dr,ud=new Fo,dd=new _r,Wu=[],Xu=[],qu=new Float32Array(16),Yu=new Float32Array(9),$u=new Float32Array(4);function Ys(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Wu[n];if(r===void 0&&(r=new Float32Array(n),Wu[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function ke(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function ze(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function el(s,t){let e=Xu[t];e===void 0&&(e=new Int32Array(t),Xu[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Sg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function wg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2fv(this.addr,t),ze(e,t)}}function Eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;s.uniform3fv(this.addr,t),ze(e,t)}}function Tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4fv(this.addr,t),ze(e,t)}}function Ag(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,i))return;$u.set(i),s.uniformMatrix2fv(this.addr,!1,$u),ze(e,i)}}function Cg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,i))return;Yu.set(i),s.uniformMatrix3fv(this.addr,!1,Yu),ze(e,i)}}function Rg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,i))return;qu.set(i),s.uniformMatrix4fv(this.addr,!1,qu),ze(e,i)}}function Ig(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Pg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2iv(this.addr,t),ze(e,t)}}function Lg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3iv(this.addr,t),ze(e,t)}}function Dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4iv(this.addr,t),ze(e,t)}}function Ng(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Ug(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2uiv(this.addr,t),ze(e,t)}}function Fg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3uiv(this.addr,t),ze(e,t)}}function Og(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4uiv(this.addr,t),ze(e,t)}}function Bg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(th.compareFunction=e.isReversedDepthBuffer()?$a:Ya,r=th):r=cd,e.setTexture2D(t||r,n)}function kg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||ud,n)}function zg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||dd,n)}function Vg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||hd,n)}function Gg(s){switch(s){case 5126:return Sg;case 35664:return wg;case 35665:return Eg;case 35666:return Tg;case 35674:return Ag;case 35675:return Cg;case 35676:return Rg;case 5124:case 35670:return Ig;case 35667:case 35671:return Pg;case 35668:case 35672:return Lg;case 35669:case 35673:return Dg;case 5125:return Ng;case 36294:return Ug;case 36295:return Fg;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return kg;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return Vg}}function Hg(s,t){s.uniform1fv(this.addr,t)}function Wg(s,t){let e=Ys(t,this.size,2);s.uniform2fv(this.addr,e)}function Xg(s,t){let e=Ys(t,this.size,3);s.uniform3fv(this.addr,e)}function qg(s,t){let e=Ys(t,this.size,4);s.uniform4fv(this.addr,e)}function Yg(s,t){let e=Ys(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function $g(s,t){let e=Ys(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Zg(s,t){let e=Ys(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Kg(s,t){s.uniform1iv(this.addr,t)}function Jg(s,t){s.uniform2iv(this.addr,t)}function jg(s,t){s.uniform3iv(this.addr,t)}function Qg(s,t){s.uniform4iv(this.addr,t)}function tx(s,t){s.uniform1uiv(this.addr,t)}function ex(s,t){s.uniform2uiv(this.addr,t)}function ix(s,t){s.uniform3uiv(this.addr,t)}function nx(s,t){s.uniform4uiv(this.addr,t)}function sx(s,t,e){let i=this.cache,n=t.length,r=el(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),ze(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=th:o=cd;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,r[a])}function rx(s,t,e){let i=this.cache,n=t.length,r=el(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||ud,r[o])}function ox(s,t,e){let i=this.cache,n=t.length,r=el(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||dd,r[o])}function ax(s,t,e){let i=this.cache,n=t.length,r=el(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||hd,r[o])}function lx(s){switch(s){case 5126:return Hg;case 35664:return Wg;case 35665:return Xg;case 35666:return qg;case 35674:return Yg;case 35675:return $g;case 35676:return Zg;case 5124:case 35670:return Kg;case 35667:case 35671:return Jg;case 35668:case 35672:return jg;case 35669:case 35673:return Qg;case 5125:return tx;case 36294:return ex;case 36295:return ix;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return ax}}var eh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Gg(e.type)}},ih=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lx(e.type)}},nh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},jc=/(\w+)(\])?(\[|\.)?/g;function Zu(s,t){s.seq.push(t),s.map[t.id]=t}function cx(s,t,e){let i=s.name,n=i.length;for(jc.lastIndex=0;;){let r=jc.exec(i),o=jc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){Zu(e,c===void 0?new eh(a,s,t):new ih(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new nh(a),Zu(e,u)),e=u}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);cx(a,l,this)}let n=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function Ku(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var hx=37297,ux=0;function dx(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Ju=new Ft;function fx(s){Yt._getMatrix(Ju,Yt.workingColorSpace,s);let t=`mat3( ${Ju.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(s)){case cr:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ju(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+dx(s.getShaderSource(t),a)}else return r}function px(s,t){let e=fx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var mx={[_c]:"Linear",[yc]:"Reinhard",[vc]:"Cineon",[Mc]:"ACESFilmic",[Sc]:"AgX",[wc]:"Neutral",[bc]:"Custom"};function gx(s,t){let e=mx[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ka=new I;function xx(){Yt.getLuminanceCoefficients(Ka);let s=Ka.x.toFixed(4),t=Ka.y.toFixed(4),e=Ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _x(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function yx(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function vx(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Or(s){return s!==""}function Qu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function td(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function sh(s){return s.replace(Mx,Sx)}var bx=new Map;function Sx(s,t){let e=Vt[t];if(e===void 0){let i=bx.get(t);if(i!==void 0)e=Vt[i],Dt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return sh(e)}var wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ed(s){return s.replace(wx,Ex)}function Ex(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function id(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Tx={[Tr]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function Ax(s){return Tx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cx={[Nn]:"ENVMAP_TYPE_CUBE",[ns]:"ENVMAP_TYPE_CUBE",[Ar]:"ENVMAP_TYPE_CUBE_UV"};function Rx(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":Cx[s.envMapMode]||"ENVMAP_TYPE_CUBE"}var Ix={[ns]:"ENVMAP_MODE_REFRACTION"};function Px(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Ix[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Lx={[xc]:"ENVMAP_BLENDING_MULTIPLY",[Mu]:"ENVMAP_BLENDING_MIX",[bu]:"ENVMAP_BLENDING_ADD"};function Dx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Lx[s.combine]||"ENVMAP_BLENDING_NONE"}function Nx(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Ux(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ax(e),c=Rx(e),h=Px(e),u=Dx(e),d=Nx(e),f=_x(e),m=yx(r),y=n.createProgram(),p,g,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Or).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Or).join(`
`),g.length>0&&(g+=`
`)):(p=[id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),g=[id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Ni?gx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,px("linearToOutputTexel",e.outputColorSpace),xx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Or).join(`
`)),o=sh(o),o=Qu(o,e),o=td(o,e),a=sh(a),a=Qu(a,e),a=td(a,e),o=ed(o),a=ed(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===Nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=S+p+o,v=S+g+a,T=Ku(n,n.VERTEX_SHADER,b),E=Ku(n,n.FRAGMENT_SHADER,v);n.attachShader(y,T),n.attachShader(y,E),e.index0AttributeName!==void 0?n.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(y,0,"position"),n.linkProgram(y);function C(P){if(s.debug.checkShaderErrors){let D=n.getProgramInfoLog(y)||"",q=n.getShaderInfoLog(T)||"",W=n.getShaderInfoLog(E)||"",F=D.trim(),X=q.trim(),z=W.trim(),K=!0,et=!0;if(n.getProgramParameter(y,n.LINK_STATUS)===!1)if(K=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,y,T,E);else{let nt=ju(n,T,"vertex"),at=ju(n,E,"fragment");Ut("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(y,n.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+nt+`
`+at)}else F!==""?Dt("WebGLProgram: Program Info Log:",F):(X===""||z==="")&&(et=!1);et&&(P.diagnostics={runnable:K,programLog:F,vertexShader:{log:X,prefix:p},fragmentShader:{log:z,prefix:g}})}n.deleteShader(T),n.deleteShader(E),x=new qs(n,y),w=vx(n,y)}let x;this.getUniforms=function(){return x===void 0&&C(this),x};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(y,hx)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ux++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=T,this.fragmentShader=E,this}var Fx=0,rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new oh(t),e.set(t,i)),i}},oh=class{constructor(t){this.id=Fx++,this.code=t,this.usedTimes=0}};function Ox(s){return s===Fn||s===Dr||s===Nr}function Bx(s,t,e,i,n,r){let o=new fr,a=new rh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function y(x,w,R,P,D,q){let W=P.fog,F=D.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,K=t.get(x.envMap||X,z),et=K&&K.mapping===Ar?K.image.height:null,nt=f[x.type];x.precision!==null&&(d=i.getMaxPrecision(x.precision),d!==x.precision&&Dt("WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let at=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,yt=at!==void 0?at.length:0,jt=0;F.morphAttributes.position!==void 0&&(jt=1),F.morphAttributes.normal!==void 0&&(jt=2),F.morphAttributes.color!==void 0&&(jt=3);let $,gt,G,it;if(nt){let bt=ji[nt];$=bt.vertexShader,gt=bt.fragmentShader}else{$=x.vertexShader,gt=x.fragmentShader;let bt=a.getVertexShaderStage(x),be=a.getFragmentShaderStage(x);a.update(x,bt,be),G=bt.id,it=be.id}let Q=s.getRenderTarget(),Pt=s.state.buffers.depth.getReversed(),Ot=D.isInstancedMesh===!0,Lt=D.isBatchedMesh===!0,me=!!x.map,Bt=!!x.matcap,te=!!K,Kt=!!x.aoMap,qt=!!x.lightMap,he=!!x.bumpMap&&x.wireframe===!1,Ee=!!x.normalMap,ge=!!x.displacementMap,Te=!!x.emissiveMap,oe=!!x.metalnessMap,ye=!!x.roughnessMap,N=x.anisotropy>0,ai=x.clearcoat>0,ne=x.dispersion>0,A=x.iridescence>0,_=x.sheen>0,O=x.transmission>0,V=N&&!!x.anisotropyMap,Y=ai&&!!x.clearcoatMap,st=ai&&!!x.clearcoatNormalMap,ot=ai&&!!x.clearcoatRoughnessMap,Z=A&&!!x.iridescenceMap,j=A&&!!x.iridescenceThicknessMap,lt=_&&!!x.sheenColorMap,Tt=_&&!!x.sheenRoughnessMap,ut=!!x.specularMap,ct=!!x.specularColorMap,It=!!x.specularIntensityMap,Nt=O&&!!x.transmissionMap,kt=O&&!!x.thicknessMap,L=!!x.gradientMap,rt=!!x.alphaMap,J=x.alphaTest>0,ht=!!x.alphaHash,mt=!!x.extensions,tt=Ni;x.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(tt=s.toneMapping);let Et={shaderID:nt,shaderType:x.type,shaderName:x.name,vertexShader:$,fragmentShader:gt,defines:x.defines,customVertexShaderID:G,customFragmentShaderID:it,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:Lt,batchingColor:Lt&&D._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&D.instanceColor!==null,instancingMorph:Ot&&D.morphTexture!==null,outputColorSpace:Q===null?s.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:me,matcap:Bt,envMap:te,envMapMode:te&&K.mapping,envMapCubeUVHeight:et,aoMap:Kt,lightMap:qt,bumpMap:he,normalMap:Ee,displacementMap:ge,emissiveMap:Te,normalMapObjectSpace:Ee&&x.normalMapType===Eu,normalMapTangentSpace:Ee&&x.normalMapType===Dc,packedNormalMap:Ee&&x.normalMapType===Dc&&Ox(x.normalMap.format),metalnessMap:oe,roughnessMap:ye,anisotropy:N,anisotropyMap:V,clearcoat:ai,clearcoatMap:Y,clearcoatNormalMap:st,clearcoatRoughnessMap:ot,dispersion:ne,iridescence:A,iridescenceMap:Z,iridescenceThicknessMap:j,sheen:_,sheenColorMap:lt,sheenRoughnessMap:Tt,specularMap:ut,specularColorMap:ct,specularIntensityMap:It,transmission:O,transmissionMap:Nt,thicknessMap:kt,gradientMap:L,opaque:x.transparent===!1&&x.blending===Jn&&x.alphaToCoverage===!1,alphaMap:rt,alphaTest:J,alphaHash:ht,combine:x.combine,mapUv:me&&m(x.map.channel),aoMapUv:Kt&&m(x.aoMap.channel),lightMapUv:qt&&m(x.lightMap.channel),bumpMapUv:he&&m(x.bumpMap.channel),normalMapUv:Ee&&m(x.normalMap.channel),displacementMapUv:ge&&m(x.displacementMap.channel),emissiveMapUv:Te&&m(x.emissiveMap.channel),metalnessMapUv:oe&&m(x.metalnessMap.channel),roughnessMapUv:ye&&m(x.roughnessMap.channel),anisotropyMapUv:V&&m(x.anisotropyMap.channel),clearcoatMapUv:Y&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:st&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&m(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Z&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:j&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&m(x.sheenRoughnessMap.channel),specularMapUv:ut&&m(x.specularMap.channel),specularColorMapUv:ct&&m(x.specularColorMap.channel),specularIntensityMapUv:It&&m(x.specularIntensityMap.channel),transmissionMapUv:Nt&&m(x.transmissionMap.channel),thicknessMapUv:kt&&m(x.thicknessMap.channel),alphaMapUv:rt&&m(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ee||N),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(me||rt),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&Ee===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Pt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:jt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:q.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:tt,decodeVideoTexture:me&&x.map.isVideoTexture===!0&&Yt.getTransfer(x.map.colorSpace)===ee,decodeVideoTextureEmissive:Te&&x.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(x.emissiveMap.colorSpace)===ee,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===$i,flipSided:x.side===ii,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:mt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&x.extensions.multiDraw===!0||Lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function p(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)w.push(R),w.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(g(w,x),S(w,x),w.push(s.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function g(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapCubeUVHeight),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.morphAttributeCount),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function S(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function b(x){let w=f[x.type],R;if(w){let P=ji[w];R=Ou.clone(P.uniforms)}else R=x.uniforms;return R}function v(x,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new Ux(s,w,x,n),c.push(R),h.set(w,R)),R}function T(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function C(){a.dispose()}return{getParameters:y,getProgramCacheKey:p,getUniforms:b,acquireProgram:v,releaseProgram:T,releaseShaderCache:E,programs:c,dispose:C}}function kx(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function zx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function nd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function sd(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,y,p,g){let S=s[t];return S===void 0?(S={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:p,group:g},s[t]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=m,S.materialVariant=o(d),S.groupOrder=y,S.renderOrder=d.renderOrder,S.z=p,S.group=g),t++,S}function l(d,f,m,y,p,g){let S=a(d,f,m,y,p,g);m.transmission>0?i.push(S):m.transparent===!0?n.push(S):e.push(S)}function c(d,f,m,y,p,g){let S=a(d,f,m,y,p,g);m.transmission>0?i.unshift(S):m.transparent===!0?n.unshift(S):e.unshift(S)}function h(d,f,m){e.length>1&&e.sort(d||zx),i.length>1&&i.sort(f||nd),n.length>1&&n.sort(f||nd),m&&(e.reverse(),i.reverse(),n.reverse())}function u(){for(let d=t,f=s.length;d<f;d++){let m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function Vx(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new sd,s.set(i,[o])):n>=r.length?(o=new sd,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Gx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Xt};break;case"SpotLight":e={position:new I,direction:new I,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function Hx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Wx=0;function Xx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function qx(s){let t=new Gx,e=Hx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let n=new I,r=new ve,o=new ve;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,m=0,y=0,p=0,g=0,S=0,b=0,v=0,T=0,E=0,C=0;c.sort(Xx);for(let w=0,R=c.length;w<R;w++){let P=c[w],D=P.color,q=P.intensity,W=P.distance,F=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Fn?F=P.shadow.map.texture:F=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=D.r*q,u+=D.g*q,d+=D.b*q;else if(P.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(P.sh.coefficients[X],q);C++}else if(P.isDirectionalLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,K=e.get(P);K.shadowIntensity=z.intensity,K.shadowBias=z.bias,K.shadowNormalBias=z.normalBias,K.shadowRadius=z.radius,K.shadowMapSize=z.mapSize,i.directionalShadow[f]=K,i.directionalShadowMap[f]=F,i.directionalShadowMatrix[f]=P.shadow.matrix,S++}i.directional[f]=X,f++}else if(P.isSpotLight){let X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(D).multiplyScalar(q),X.distance=W,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[y]=X;let z=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,z.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[y]=z.matrix,P.castShadow){let K=e.get(P);K.shadowIntensity=z.intensity,K.shadowBias=z.bias,K.shadowNormalBias=z.normalBias,K.shadowRadius=z.radius,K.shadowMapSize=z.mapSize,i.spotShadow[y]=K,i.spotShadowMap[y]=F,v++}y++}else if(P.isRectAreaLight){let X=t.get(P);X.color.copy(D).multiplyScalar(q),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[p]=X,p++}else if(P.isPointLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let z=P.shadow,K=e.get(P);K.shadowIntensity=z.intensity,K.shadowBias=z.bias,K.shadowNormalBias=z.normalBias,K.shadowRadius=z.radius,K.shadowMapSize=z.mapSize,K.shadowCameraNear=z.camera.near,K.shadowCameraFar=z.camera.far,i.pointShadow[m]=K,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=P.shadow.matrix,b++}i.point[m]=X,m++}else if(P.isHemisphereLight){let X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(q),X.groundColor.copy(P.groundColor).multiplyScalar(q),i.hemi[g]=X,g++}}p>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=dt.LTC_FLOAT_1,i.rectAreaLTC2=dt.LTC_FLOAT_2):(i.rectAreaLTC1=dt.LTC_HALF_1,i.rectAreaLTC2=dt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let x=i.hash;(x.directionalLength!==f||x.pointLength!==m||x.spotLength!==y||x.rectAreaLength!==p||x.hemiLength!==g||x.numDirectionalShadows!==S||x.numPointShadows!==b||x.numSpotShadows!==v||x.numSpotMaps!==T||x.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=y,i.rectArea.length=p,i.point.length=m,i.hemi.length=g,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=v+T-E,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,x.directionalLength=f,x.pointLength=m,x.spotLength=y,x.rectAreaLength=p,x.hemiLength=g,x.numDirectionalShadows=S,x.numPointShadows=b,x.numSpotShadows=v,x.numSpotMaps=T,x.numLightProbes=C,i.version=Wx++)}function l(c,h){let u=0,d=0,f=0,m=0,y=0,p=h.matrixWorldInverse;for(let g=0,S=c.length;g<S;g++){let b=c[g];if(b.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(p),u++}else if(b.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(p),f++}else if(b.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){let v=i.hemi[y];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(p),y++}}}return{setup:a,setupView:l,state:i}}function rd(s){let t=new qx(s),e=[],i=[],n=[];function r(d){u.camera=d,e.length=0,i.length=0,n.length=0}function o(d){e.push(d)}function a(d){i.push(d)}function l(d){n.push(d)}function c(){t.setup(e)}function h(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function Yx(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new rd(s),t.set(n,[a])):r>=o.length?(a=new rd(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var $x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zx=`uniform sampler2D shadow_pass;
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
}`,Kx=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Jx=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],od=new ve,Fr=new I,Qc=new I;function jx(s,t,e){let i=new xr,n=new wt,r=new wt,o=new Me,a=new Yo,l=new $o,c={},h=e.maxTextureSize,u={[ln]:ii,[ii]:ln,[$i]:$i},d=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:$x,fragmentShader:Zx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ie;m.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Pe(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tr;let g=this.type;this.render=function(E,C,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===iu&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Tr);let w=s.getRenderTarget(),R=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Zi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let q=g!==this.type;q&&C.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(F=>F.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,F=E.length;W<F;W++){let X=E[W],z=X.shadow;if(z===void 0){Dt("WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;n.copy(z.mapSize);let K=z.getFrameExtents();n.multiply(K),r.copy(z.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/K.x),n.x=r.x*K.x,z.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/K.y),n.y=r.y*K.y,z.mapSize.y=r.y));let et=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=et,z.map===null||q===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Vs){if(X.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ei(n.x,n.y,{format:Fn,type:Ti,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),z.map.texture.name=X.name+".shadowMap",z.map.depthTexture=new cn(n.x,n.y,mi),z.map.depthTexture.name=X.name+".shadowMapDepth",z.map.depthTexture.format=Wi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Re,z.map.depthTexture.magFilter=Re}else X.isPointLight?(z.map=new ja(n.x),z.map.depthTexture=new Bo(n.x,Ui)):(z.map=new ei(n.x,n.y),z.map.depthTexture=new cn(n.x,n.y,Ui)),z.map.depthTexture.name=X.name+".shadowMap",z.map.depthTexture.format=Wi,this.type===Tr?(z.map.depthTexture.compareFunction=et?$a:Ya,z.map.depthTexture.minFilter=Ue,z.map.depthTexture.magFilter=Ue):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Re,z.map.depthTexture.magFilter=Re);z.camera.updateProjectionMatrix()}let nt=z.map.isWebGLCubeRenderTarget?6:1;for(let at=0;at<nt;at++){if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,at),s.clear();else{at===0&&(s.setRenderTarget(z.map),s.clear());let yt=z.getViewport(at);o.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),D.viewport(o)}if(X.isPointLight){let yt=z.camera,jt=z.matrix,$=X.distance||yt.far;$!==yt.far&&(yt.far=$,yt.updateProjectionMatrix()),Fr.setFromMatrixPosition(X.matrixWorld),yt.position.copy(Fr),Qc.copy(yt.position),Qc.add(Kx[at]),yt.up.copy(Jx[at]),yt.lookAt(Qc),yt.updateMatrixWorld(),jt.makeTranslation(-Fr.x,-Fr.y,-Fr.z),od.multiplyMatrices(yt.projectionMatrix,yt.matrixWorldInverse),z._frustum.setFromProjectionMatrix(od,yt.coordinateSystem,yt.reversedDepth)}else z.updateMatrices(X);i=z.getFrustum(),v(C,x,z.camera,X,this.type)}z.isPointLightShadow!==!0&&this.type===Vs&&S(z,x),z.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(w,R,P)};function S(E,C){let x=t.update(y);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ei(n.x,n.y,{format:Fn,type:Ti})),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(C,null,x,d,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(C,null,x,f,y,null)}function b(E,C,x,w){let R=null,P=x.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)R=P;else if(R=x.isPointLight===!0?l:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let D=R.uuid,q=C.uuid,W=c[D];W===void 0&&(W={},c[D]=W);let F=W[q];F===void 0&&(F=R.clone(),W[q]=F,C.addEventListener("dispose",T)),R=F}if(R.visible=C.visible,R.wireframe=C.wireframe,w===Vs?R.side=C.shadowSide!==null?C.shadowSide:C.side:R.side=C.shadowSide!==null?C.shadowSide:u[C.side],R.alphaMap=C.alphaMap,R.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,R.map=C.map,R.clipShadows=C.clipShadows,R.clippingPlanes=C.clippingPlanes,R.clipIntersection=C.clipIntersection,R.displacementMap=C.displacementMap,R.displacementScale=C.displacementScale,R.displacementBias=C.displacementBias,R.wireframeLinewidth=C.wireframeLinewidth,R.linewidth=C.linewidth,x.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=s.properties.get(R);D.light=x}return R}function v(E,C,x,w,R){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===Vs)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,E.matrixWorld);let q=t.update(E),W=E.material;if(Array.isArray(W)){let F=q.groups;for(let X=0,z=F.length;X<z;X++){let K=F[X],et=W[K.materialIndex];if(et&&et.visible){let nt=b(E,et,w,R);E.onBeforeShadow(s,E,C,x,q,nt,K),s.renderBufferDirect(x,null,q,nt,E,K),E.onAfterShadow(s,E,C,x,q,nt,K)}}}else if(W.visible){let F=b(E,W,w,R);E.onBeforeShadow(s,E,C,x,q,F,null),s.renderBufferDirect(x,null,q,F,E,null),E.onAfterShadow(s,E,C,x,q,F,null)}}let D=E.children;for(let q=0,W=D.length;q<W;q++)v(D[q],C,x,w,R)}function T(E){E.target.removeEventListener("dispose",T);for(let x in c){let w=c[x],R=E.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}function Qx(s,t){function e(){let L=!1,rt=new Me,J=null,ht=new Me(0,0,0,0);return{setMask:function(mt){J!==mt&&!L&&(s.colorMask(mt,mt,mt,mt),J=mt)},setLocked:function(mt){L=mt},setClear:function(mt,tt,Et,bt,be){be===!0&&(mt*=bt,tt*=bt,Et*=bt),rt.set(mt,tt,Et,bt),ht.equals(rt)===!1&&(s.clearColor(mt,tt,Et,bt),ht.copy(rt))},reset:function(){L=!1,J=null,ht.set(-1,0,0,0)}}}function i(){let L=!1,rt=!1,J=null,ht=null,mt=null;return{setReversed:function(tt){if(rt!==tt){let Et=t.get("EXT_clip_control");tt?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),rt=tt;let bt=mt;mt=null,this.setClear(bt)}},getReversed:function(){return rt},setTest:function(tt){tt?Q(s.DEPTH_TEST):Pt(s.DEPTH_TEST)},setMask:function(tt){J!==tt&&!L&&(s.depthMask(tt),J=tt)},setFunc:function(tt){if(rt&&(tt=Uu[tt]),ht!==tt){switch(tt){case Eo:s.depthFunc(s.NEVER);break;case To:s.depthFunc(s.ALWAYS);break;case Ao:s.depthFunc(s.LESS);break;case jn:s.depthFunc(s.LEQUAL);break;case Co:s.depthFunc(s.EQUAL);break;case Ro:s.depthFunc(s.GEQUAL);break;case Io:s.depthFunc(s.GREATER);break;case Po:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ht=tt}},setLocked:function(tt){L=tt},setClear:function(tt){mt!==tt&&(mt=tt,rt&&(tt=1-tt),s.clearDepth(tt))},reset:function(){L=!1,J=null,ht=null,mt=null,rt=!1}}}function n(){let L=!1,rt=null,J=null,ht=null,mt=null,tt=null,Et=null,bt=null,be=null;return{setTest:function(ue){L||(ue?Q(s.STENCIL_TEST):Pt(s.STENCIL_TEST))},setMask:function(ue){rt!==ue&&!L&&(s.stencilMask(ue),rt=ue)},setFunc:function(ue,Bi,ki){(J!==ue||ht!==Bi||mt!==ki)&&(s.stencilFunc(ue,Bi,ki),J=ue,ht=Bi,mt=ki)},setOp:function(ue,Bi,ki){(tt!==ue||Et!==Bi||bt!==ki)&&(s.stencilOp(ue,Bi,ki),tt=ue,Et=Bi,bt=ki)},setLocked:function(ue){L=ue},setClear:function(ue){be!==ue&&(s.clearStencil(ue),be=ue)},reset:function(){L=!1,rt=null,J=null,ht=null,mt=null,tt=null,Et=null,bt=null,be=null}}}let r=new e,o=new i,a=new n,l=new WeakMap,c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],y=null,p=!1,g=null,S=null,b=null,v=null,T=null,E=null,C=null,x=new Xt(0,0,0),w=0,R=!1,P=null,D=null,q=null,W=null,F=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,K=0,et=s.getParameter(s.VERSION);et.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(et)[1]),z=K>=1):et.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),z=K>=2);let nt=null,at={},yt=s.getParameter(s.SCISSOR_BOX),jt=s.getParameter(s.VIEWPORT),$=new Me().fromArray(yt),gt=new Me().fromArray(jt);function G(L,rt,J,ht){let mt=new Uint8Array(4),tt=s.createTexture();s.bindTexture(L,tt),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Et=0;Et<J;Et++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(rt,0,s.RGBA,1,1,ht,0,s.RGBA,s.UNSIGNED_BYTE,mt):s.texImage2D(rt+Et,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,mt);return tt}let it={};it[s.TEXTURE_2D]=G(s.TEXTURE_2D,s.TEXTURE_2D,1),it[s.TEXTURE_CUBE_MAP]=G(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[s.TEXTURE_2D_ARRAY]=G(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),it[s.TEXTURE_3D]=G(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(s.DEPTH_TEST),o.setFunc(jn),he(!1),Ee(fc),Q(s.CULL_FACE),Kt(Zi);function Q(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function Pt(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function Ot(L,rt){return d[L]!==rt?(s.bindFramebuffer(L,rt),d[L]=rt,L===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=rt),L===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=rt),!0):!1}function Lt(L,rt){let J=m,ht=!1;if(L){J=f.get(rt),J===void 0&&(J=[],f.set(rt,J));let mt=L.textures;if(J.length!==mt.length||J[0]!==s.COLOR_ATTACHMENT0){for(let tt=0,Et=mt.length;tt<Et;tt++)J[tt]=s.COLOR_ATTACHMENT0+tt;J.length=mt.length,ht=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,ht=!0);ht&&s.drawBuffers(J)}function me(L){return y!==L?(s.useProgram(L),y=L,!0):!1}let Bt={[Rn]:s.FUNC_ADD,[su]:s.FUNC_SUBTRACT,[ru]:s.FUNC_REVERSE_SUBTRACT};Bt[ou]=s.MIN,Bt[au]=s.MAX;let te={[lu]:s.ZERO,[cu]:s.ONE,[hu]:s.SRC_COLOR,[So]:s.SRC_ALPHA,[gu]:s.SRC_ALPHA_SATURATE,[pu]:s.DST_COLOR,[du]:s.DST_ALPHA,[uu]:s.ONE_MINUS_SRC_COLOR,[wo]:s.ONE_MINUS_SRC_ALPHA,[mu]:s.ONE_MINUS_DST_COLOR,[fu]:s.ONE_MINUS_DST_ALPHA,[xu]:s.CONSTANT_COLOR,[_u]:s.ONE_MINUS_CONSTANT_COLOR,[yu]:s.CONSTANT_ALPHA,[vu]:s.ONE_MINUS_CONSTANT_ALPHA};function Kt(L,rt,J,ht,mt,tt,Et,bt,be,ue){if(L===Zi){p===!0&&(Pt(s.BLEND),p=!1);return}if(p===!1&&(Q(s.BLEND),p=!0),L!==nu){if(L!==g||ue!==R){if((S!==Rn||T!==Rn)&&(s.blendEquation(s.FUNC_ADD),S=Rn,T=Rn),ue)switch(L){case Jn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pc:s.blendFunc(s.ONE,s.ONE);break;case mc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ut("WebGLState: Invalid blending: ",L);break}else switch(L){case Jn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case mc:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gc:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",L);break}b=null,v=null,E=null,C=null,x.set(0,0,0),w=0,g=L,R=ue}return}mt=mt||rt,tt=tt||J,Et=Et||ht,(rt!==S||mt!==T)&&(s.blendEquationSeparate(Bt[rt],Bt[mt]),S=rt,T=mt),(J!==b||ht!==v||tt!==E||Et!==C)&&(s.blendFuncSeparate(te[J],te[ht],te[tt],te[Et]),b=J,v=ht,E=tt,C=Et),(bt.equals(x)===!1||be!==w)&&(s.blendColor(bt.r,bt.g,bt.b,be),x.copy(bt),w=be),g=L,R=!1}function qt(L,rt){L.side===$i?Pt(s.CULL_FACE):Q(s.CULL_FACE);let J=L.side===ii;rt&&(J=!J),he(J),L.blending===Jn&&L.transparent===!1?Kt(Zi):Kt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ht=L.stencilWrite;a.setTest(ht),ht&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Te(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Q(s.SAMPLE_ALPHA_TO_COVERAGE):Pt(s.SAMPLE_ALPHA_TO_COVERAGE)}function he(L){P!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),P=L)}function Ee(L){L!==tu?(Q(s.CULL_FACE),L!==D&&(L===fc?s.cullFace(s.BACK):L===eu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Pt(s.CULL_FACE),D=L}function ge(L){L!==q&&(z&&s.lineWidth(L),q=L)}function Te(L,rt,J){L?(Q(s.POLYGON_OFFSET_FILL),(W!==rt||F!==J)&&(W=rt,F=J,o.getReversed()&&(rt=-rt),s.polygonOffset(rt,J))):Pt(s.POLYGON_OFFSET_FILL)}function oe(L){L?Q(s.SCISSOR_TEST):Pt(s.SCISSOR_TEST)}function ye(L){L===void 0&&(L=s.TEXTURE0+X-1),nt!==L&&(s.activeTexture(L),nt=L)}function N(L,rt,J){J===void 0&&(nt===null?J=s.TEXTURE0+X-1:J=nt);let ht=at[J];ht===void 0&&(ht={type:void 0,texture:void 0},at[J]=ht),(ht.type!==L||ht.texture!==rt)&&(nt!==J&&(s.activeTexture(J),nt=J),s.bindTexture(L,rt||it[L]),ht.type=L,ht.texture=rt)}function ai(){let L=at[nt];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ne(){try{s.compressedTexImage2D(...arguments)}catch(L){Ut("WebGLState:",L)}}function A(){try{s.compressedTexImage3D(...arguments)}catch(L){Ut("WebGLState:",L)}}function _(){try{s.texSubImage2D(...arguments)}catch(L){Ut("WebGLState:",L)}}function O(){try{s.texSubImage3D(...arguments)}catch(L){Ut("WebGLState:",L)}}function V(){try{s.compressedTexSubImage2D(...arguments)}catch(L){Ut("WebGLState:",L)}}function Y(){try{s.compressedTexSubImage3D(...arguments)}catch(L){Ut("WebGLState:",L)}}function st(){try{s.texStorage2D(...arguments)}catch(L){Ut("WebGLState:",L)}}function ot(){try{s.texStorage3D(...arguments)}catch(L){Ut("WebGLState:",L)}}function Z(){try{s.texImage2D(...arguments)}catch(L){Ut("WebGLState:",L)}}function j(){try{s.texImage3D(...arguments)}catch(L){Ut("WebGLState:",L)}}function lt(L){return u[L]!==void 0?u[L]:s.getParameter(L)}function Tt(L,rt){u[L]!==rt&&(s.pixelStorei(L,rt),u[L]=rt)}function ut(L){$.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),$.copy(L))}function ct(L){gt.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),gt.copy(L))}function It(L,rt){let J=c.get(rt);J===void 0&&(J=new WeakMap,c.set(rt,J));let ht=J.get(L);ht===void 0&&(ht=s.getUniformBlockIndex(rt,L.name),J.set(L,ht))}function Nt(L,rt){let ht=c.get(rt).get(L);l.get(rt)!==ht&&(s.uniformBlockBinding(rt,ht,L.__bindingPointIndex),l.set(rt,ht))}function kt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},nt=null,at={},d={},f=new WeakMap,m=[],y=null,p=!1,g=null,S=null,b=null,v=null,T=null,E=null,C=null,x=new Xt(0,0,0),w=0,R=!1,P=null,D=null,q=null,W=null,F=null,$.set(0,0,s.canvas.width,s.canvas.height),gt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:Pt,bindFramebuffer:Ot,drawBuffers:Lt,useProgram:me,setBlending:Kt,setMaterial:qt,setFlipSided:he,setCullFace:Ee,setLineWidth:ge,setPolygonOffset:Te,setScissorTest:oe,activeTexture:ye,bindTexture:N,unbindTexture:ai,compressedTexImage2D:ne,compressedTexImage3D:A,texImage2D:Z,texImage3D:j,pixelStorei:Tt,getParameter:lt,updateUBOMapping:It,uniformBlockBinding:Nt,texStorage2D:st,texStorage3D:ot,texSubImage2D:_,texSubImage3D:O,compressedTexSubImage2D:V,compressedTexSubImage3D:Y,scissor:ut,viewport:ct,reset:kt}}function t_(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,h=new WeakMap,u=new Set,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(A,_){return m?new OffscreenCanvas(A,_):ur("canvas")}function p(A,_,O){let V=1,Y=ne(A);if((Y.width>O||Y.height>O)&&(V=O/Math.max(Y.width,Y.height)),V<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let st=Math.floor(V*Y.width),ot=Math.floor(V*Y.height);d===void 0&&(d=y(st,ot));let Z=_?y(st,ot):d;return Z.width=st,Z.height=ot,Z.getContext("2d").drawImage(A,0,0,st,ot),Dt("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+st+"x"+ot+")."),Z}else return"data"in A&&Dt("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),A;return A}function g(A){return A.generateMipmaps}function S(A){s.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(A,_,O,V,Y,st=!1){if(A!==null){if(s[A]!==void 0)return s[A];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ot;V&&(ot=t.get("EXT_texture_norm16"),ot||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=_;if(_===s.RED&&(O===s.FLOAT&&(Z=s.R32F),O===s.HALF_FLOAT&&(Z=s.R16F),O===s.UNSIGNED_BYTE&&(Z=s.R8),O===s.UNSIGNED_SHORT&&ot&&(Z=ot.R16_EXT),O===s.SHORT&&ot&&(Z=ot.R16_SNORM_EXT)),_===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(Z=s.R8UI),O===s.UNSIGNED_SHORT&&(Z=s.R16UI),O===s.UNSIGNED_INT&&(Z=s.R32UI),O===s.BYTE&&(Z=s.R8I),O===s.SHORT&&(Z=s.R16I),O===s.INT&&(Z=s.R32I)),_===s.RG&&(O===s.FLOAT&&(Z=s.RG32F),O===s.HALF_FLOAT&&(Z=s.RG16F),O===s.UNSIGNED_BYTE&&(Z=s.RG8),O===s.UNSIGNED_SHORT&&ot&&(Z=ot.RG16_EXT),O===s.SHORT&&ot&&(Z=ot.RG16_SNORM_EXT)),_===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(Z=s.RG8UI),O===s.UNSIGNED_SHORT&&(Z=s.RG16UI),O===s.UNSIGNED_INT&&(Z=s.RG32UI),O===s.BYTE&&(Z=s.RG8I),O===s.SHORT&&(Z=s.RG16I),O===s.INT&&(Z=s.RG32I)),_===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),O===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),O===s.UNSIGNED_INT&&(Z=s.RGB32UI),O===s.BYTE&&(Z=s.RGB8I),O===s.SHORT&&(Z=s.RGB16I),O===s.INT&&(Z=s.RGB32I)),_===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),O===s.UNSIGNED_INT&&(Z=s.RGBA32UI),O===s.BYTE&&(Z=s.RGBA8I),O===s.SHORT&&(Z=s.RGBA16I),O===s.INT&&(Z=s.RGBA32I)),_===s.RGB&&(O===s.UNSIGNED_SHORT&&ot&&(Z=ot.RGB16_EXT),O===s.SHORT&&ot&&(Z=ot.RGB16_SNORM_EXT),O===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),O===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),_===s.RGBA){let j=st?cr:Yt.getTransfer(Y);O===s.FLOAT&&(Z=s.RGBA32F),O===s.HALF_FLOAT&&(Z=s.RGBA16F),O===s.UNSIGNED_BYTE&&(Z=j===ee?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT&&ot&&(Z=ot.RGBA16_EXT),O===s.SHORT&&ot&&(Z=ot.RGBA16_SNORM_EXT),O===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function T(A,_){let O;return A?_===null||_===Ui||_===Hs?O=s.DEPTH24_STENCIL8:_===mi?O=s.DEPTH32F_STENCIL8:_===Gs&&(O=s.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Ui||_===Hs?O=s.DEPTH_COMPONENT24:_===mi?O=s.DEPTH_COMPONENT32F:_===Gs&&(O=s.DEPTH_COMPONENT16),O}function E(A,_){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==Re&&A.minFilter!==Ue?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function C(A){let _=A.target;_.removeEventListener("dispose",C),w(_),_.isVideoTexture&&h.delete(_),_.isHTMLTexture&&u.delete(_)}function x(A){let _=A.target;_.removeEventListener("dispose",x),P(_)}function w(A){let _=i.get(A);if(_.__webglInit===void 0)return;let O=A.source,V=f.get(O);if(V){let Y=V[_.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&R(A),Object.keys(V).length===0&&f.delete(O)}i.remove(A)}function R(A){let _=i.get(A);s.deleteTexture(_.__webglTexture);let O=A.source,V=f.get(O);delete V[_.__cacheKey],o.memory.textures--}function P(A){let _=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(_.__webglFramebuffer[V]))for(let Y=0;Y<_.__webglFramebuffer[V].length;Y++)s.deleteFramebuffer(_.__webglFramebuffer[V][Y]);else s.deleteFramebuffer(_.__webglFramebuffer[V]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[V])}else{if(Array.isArray(_.__webglFramebuffer))for(let V=0;V<_.__webglFramebuffer.length;V++)s.deleteFramebuffer(_.__webglFramebuffer[V]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let V=0;V<_.__webglColorRenderbuffer.length;V++)_.__webglColorRenderbuffer[V]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[V]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let O=A.textures;for(let V=0,Y=O.length;V<Y;V++){let st=i.get(O[V]);st.__webglTexture&&(s.deleteTexture(st.__webglTexture),o.memory.textures--),i.remove(O[V])}i.remove(A)}let D=0;function q(){D=0}function W(){return D}function F(A){D=A}function X(){let A=D;return A>=n.maxTextures&&Dt("WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+n.maxTextures),D+=1,A}function z(A){let _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function K(A,_){let O=i.get(A);if(A.isVideoTexture&&N(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){let V=A.image;if(V===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(O,A,_);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+_)}function et(A,_){let O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){Pt(O,A,_);return}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+_)}function nt(A,_){let O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){Pt(O,A,_);return}e.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+_)}function at(A,_){let O=i.get(A);if(A.isCubeDepthTexture!==!0&&A.version>0&&O.__version!==A.version){Ot(O,A,_);return}e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+_)}let yt={[Ns]:s.REPEAT,[Hi]:s.CLAMP_TO_EDGE,[Lo]:s.MIRRORED_REPEAT},jt={[Re]:s.NEAREST,[Su]:s.NEAREST_MIPMAP_NEAREST,[Cr]:s.NEAREST_MIPMAP_LINEAR,[Ue]:s.LINEAR,[ha]:s.LINEAR_MIPMAP_NEAREST,[Ki]:s.LINEAR_MIPMAP_LINEAR},$={[Tu]:s.NEVER,[Pu]:s.ALWAYS,[Au]:s.LESS,[Ya]:s.LEQUAL,[Cu]:s.EQUAL,[$a]:s.GEQUAL,[Ru]:s.GREATER,[Iu]:s.NOTEQUAL};function gt(A,_){if(_.type===mi&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Ue||_.magFilter===ha||_.magFilter===Cr||_.magFilter===Ki||_.minFilter===Ue||_.minFilter===ha||_.minFilter===Cr||_.minFilter===Ki)&&Dt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,yt[_.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,yt[_.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,yt[_.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,jt[_.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,jt[_.minFilter]),_.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,$[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Re||_.minFilter!==Cr&&_.minFilter!==Ki||_.type===mi&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,n.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function G(A,_){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",C));let V=_.source,Y=f.get(V);Y===void 0&&(Y={},f.set(V,Y));let st=z(_);if(st!==A.__cacheKey){Y[st]===void 0&&(Y[st]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,O=!0),Y[st].usedTimes++;let ot=Y[A.__cacheKey];ot!==void 0&&(Y[A.__cacheKey].usedTimes--,ot.usedTimes===0&&R(_)),A.__cacheKey=st,A.__webglTexture=Y[st].texture}return O}function it(A,_,O){return Math.floor(Math.floor(A/O)/_)}function Q(A,_,O,V){let st=A.updateRanges;if(st.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,_.width,_.height,O,V,_.data);else{st.sort((Tt,ut)=>Tt.start-ut.start);let ot=0;for(let Tt=1;Tt<st.length;Tt++){let ut=st[ot],ct=st[Tt],It=ut.start+ut.count,Nt=it(ct.start,_.width,4),kt=it(ut.start,_.width,4);ct.start<=It+1&&Nt===kt&&it(ct.start+ct.count-1,_.width,4)===Nt?ut.count=Math.max(ut.count,ct.start+ct.count-ut.start):(++ot,st[ot]=ct)}st.length=ot+1;let Z=e.getParameter(s.UNPACK_ROW_LENGTH),j=e.getParameter(s.UNPACK_SKIP_PIXELS),lt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,_.width);for(let Tt=0,ut=st.length;Tt<ut;Tt++){let ct=st[Tt],It=Math.floor(ct.start/4),Nt=Math.ceil(ct.count/4),kt=It%_.width,L=Math.floor(It/_.width),rt=Nt,J=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,kt),e.pixelStorei(s.UNPACK_SKIP_ROWS,L),e.texSubImage2D(s.TEXTURE_2D,0,kt,L,rt,J,O,V,_.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Z),e.pixelStorei(s.UNPACK_SKIP_PIXELS,j),e.pixelStorei(s.UNPACK_SKIP_ROWS,lt)}}function Pt(A,_,O){let V=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(V=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&(V=s.TEXTURE_3D);let Y=G(A,_),st=_.source;e.bindTexture(V,A.__webglTexture,s.TEXTURE0+O);let ot=i.get(st);if(st.version!==ot.__version||Y===!0){if(e.activeTexture(s.TEXTURE0+O),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let J=Yt.getPrimaries(Yt.workingColorSpace),ht=_.colorSpace===un?null:Yt.getPrimaries(_.colorSpace),mt=_.colorSpace===un||J===ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt)}e.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment);let j=p(_.image,!1,n.maxTextureSize);j=ai(_,j);let lt=r.convert(_.format,_.colorSpace),Tt=r.convert(_.type),ut=v(_.internalFormat,lt,Tt,_.normalized,_.colorSpace,_.isVideoTexture);gt(V,_);let ct,It=_.mipmaps,Nt=_.isVideoTexture!==!0,kt=ot.__version===void 0||Y===!0,L=st.dataReady,rt=E(_,j);if(_.isDepthTexture)ut=T(_.format===Un,_.type),kt&&(Nt?e.texStorage2D(s.TEXTURE_2D,1,ut,j.width,j.height):e.texImage2D(s.TEXTURE_2D,0,ut,j.width,j.height,0,lt,Tt,null));else if(_.isDataTexture)if(It.length>0){Nt&&kt&&e.texStorage2D(s.TEXTURE_2D,rt,ut,It[0].width,It[0].height);for(let J=0,ht=It.length;J<ht;J++)ct=It[J],Nt?L&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,ct.width,ct.height,lt,Tt,ct.data):e.texImage2D(s.TEXTURE_2D,J,ut,ct.width,ct.height,0,lt,Tt,ct.data);_.generateMipmaps=!1}else Nt?(kt&&e.texStorage2D(s.TEXTURE_2D,rt,ut,j.width,j.height),L&&Q(_,j,lt,Tt)):e.texImage2D(s.TEXTURE_2D,0,ut,j.width,j.height,0,lt,Tt,j.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Nt&&kt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,rt,ut,It[0].width,It[0].height,j.depth);for(let J=0,ht=It.length;J<ht;J++)if(ct=It[J],_.format!==si)if(lt!==null)if(Nt){if(L)if(_.layerUpdates.size>0){let mt=Gc(ct.width,ct.height,_.format,_.type);for(let tt of _.layerUpdates){let Et=ct.data.subarray(tt*mt/ct.data.BYTES_PER_ELEMENT,(tt+1)*mt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,tt,ct.width,ct.height,1,lt,Et)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,ct.width,ct.height,j.depth,lt,ct.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,J,ut,ct.width,ct.height,j.depth,0,ct.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?L&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,ct.width,ct.height,j.depth,lt,Tt,ct.data):e.texImage3D(s.TEXTURE_2D_ARRAY,J,ut,ct.width,ct.height,j.depth,0,lt,Tt,ct.data)}else{Nt&&kt&&e.texStorage2D(s.TEXTURE_2D,rt,ut,It[0].width,It[0].height);for(let J=0,ht=It.length;J<ht;J++)ct=It[J],_.format!==si?lt!==null?Nt?L&&e.compressedTexSubImage2D(s.TEXTURE_2D,J,0,0,ct.width,ct.height,lt,ct.data):e.compressedTexImage2D(s.TEXTURE_2D,J,ut,ct.width,ct.height,0,ct.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?L&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,ct.width,ct.height,lt,Tt,ct.data):e.texImage2D(s.TEXTURE_2D,J,ut,ct.width,ct.height,0,lt,Tt,ct.data)}else if(_.isDataArrayTexture)if(Nt){if(kt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,rt,ut,j.width,j.height,j.depth),L)if(_.layerUpdates.size>0){let J=Gc(j.width,j.height,_.format,_.type);for(let ht of _.layerUpdates){let mt=j.data.subarray(ht*J/j.data.BYTES_PER_ELEMENT,(ht+1)*J/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ht,j.width,j.height,1,lt,Tt,mt)}_.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,lt,Tt,j.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ut,j.width,j.height,j.depth,0,lt,Tt,j.data);else if(_.isData3DTexture)Nt?(kt&&e.texStorage3D(s.TEXTURE_3D,rt,ut,j.width,j.height,j.depth),L&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,lt,Tt,j.data)):e.texImage3D(s.TEXTURE_3D,0,ut,j.width,j.height,j.depth,0,lt,Tt,j.data);else if(_.isFramebufferTexture){if(kt)if(Nt)e.texStorage2D(s.TEXTURE_2D,rt,ut,j.width,j.height);else{let J=j.width,ht=j.height;for(let mt=0;mt<rt;mt++)e.texImage2D(s.TEXTURE_2D,mt,ut,J,ht,0,lt,Tt,null),J>>=1,ht>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in s){let J=s.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),j.parentNode!==J){J.appendChild(j),u.add(_),J.onpaint=ht=>{let mt=ht.changedElements;for(let tt of u)mt.includes(tt.image)&&(tt.needsUpdate=!0)},J.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,j);else{let mt=s.RGBA,tt=s.RGBA,Et=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,mt,tt,Et,j)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(It.length>0){if(Nt&&kt){let J=ne(It[0]);e.texStorage2D(s.TEXTURE_2D,rt,ut,J.width,J.height)}for(let J=0,ht=It.length;J<ht;J++)ct=It[J],Nt?L&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,lt,Tt,ct):e.texImage2D(s.TEXTURE_2D,J,ut,lt,Tt,ct);_.generateMipmaps=!1}else if(Nt){if(kt){let J=ne(j);e.texStorage2D(s.TEXTURE_2D,rt,ut,J.width,J.height)}L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt,Tt,j)}else e.texImage2D(s.TEXTURE_2D,0,ut,lt,Tt,j);g(_)&&S(V),ot.__version=st.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function Ot(A,_,O){if(_.image.length!==6)return;let V=G(A,_),Y=_.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+O);let st=i.get(Y);if(Y.version!==st.__version||V===!0){e.activeTexture(s.TEXTURE0+O);let ot=Yt.getPrimaries(Yt.workingColorSpace),Z=_.colorSpace===un?null:Yt.getPrimaries(_.colorSpace),j=_.colorSpace===un||ot===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let lt=_.isCompressedTexture||_.image[0].isCompressedTexture,Tt=_.image[0]&&_.image[0].isDataTexture,ut=[];for(let tt=0;tt<6;tt++)!lt&&!Tt?ut[tt]=p(_.image[tt],!0,n.maxCubemapSize):ut[tt]=Tt?_.image[tt].image:_.image[tt],ut[tt]=ai(_,ut[tt]);let ct=ut[0],It=r.convert(_.format,_.colorSpace),Nt=r.convert(_.type),kt=v(_.internalFormat,It,Nt,_.normalized,_.colorSpace),L=_.isVideoTexture!==!0,rt=st.__version===void 0||V===!0,J=Y.dataReady,ht=E(_,ct);gt(s.TEXTURE_CUBE_MAP,_);let mt;if(lt){L&&rt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ht,kt,ct.width,ct.height);for(let tt=0;tt<6;tt++){mt=ut[tt].mipmaps;for(let Et=0;Et<mt.length;Et++){let bt=mt[Et];_.format!==si?It!==null?L?J&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et,0,0,bt.width,bt.height,It,bt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et,kt,bt.width,bt.height,0,bt.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?J&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et,0,0,bt.width,bt.height,It,Nt,bt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et,kt,bt.width,bt.height,0,It,Nt,bt.data)}}}else{if(mt=_.mipmaps,L&&rt){mt.length>0&&ht++;let tt=ne(ut[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ht,kt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(Tt){L?J&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,ut[tt].width,ut[tt].height,It,Nt,ut[tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,kt,ut[tt].width,ut[tt].height,0,It,Nt,ut[tt].data);for(let Et=0;Et<mt.length;Et++){let be=mt[Et].image[tt].image;L?J&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et+1,0,0,be.width,be.height,It,Nt,be.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et+1,kt,be.width,be.height,0,It,Nt,be.data)}}else{L?J&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,It,Nt,ut[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,kt,It,Nt,ut[tt]);for(let Et=0;Et<mt.length;Et++){let bt=mt[Et];L?J&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et+1,0,0,It,Nt,bt.image[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et+1,kt,It,Nt,bt.image[tt])}}}g(_)&&S(s.TEXTURE_CUBE_MAP),st.__version=Y.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function Lt(A,_,O,V,Y,st){let ot=r.convert(O.format,O.colorSpace),Z=r.convert(O.type),j=v(O.internalFormat,ot,Z,O.normalized,O.colorSpace),lt=i.get(_),Tt=i.get(O);if(Tt.__renderTarget=_,!lt.__hasExternalTextures){let ut=Math.max(1,_.width>>st),ct=Math.max(1,_.height>>st);Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?e.texImage3D(Y,st,j,ut,ct,_.depth,0,ot,Z,null):e.texImage2D(Y,st,j,ut,ct,0,ot,Z,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),ye(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,V,Y,Tt.__webglTexture,0,oe(_)):(Y===s.TEXTURE_2D||Y>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,V,Y,Tt.__webglTexture,st),e.bindFramebuffer(s.FRAMEBUFFER,null)}function me(A,_,O){if(s.bindRenderbuffer(s.RENDERBUFFER,A),_.depthBuffer){let V=_.depthTexture,Y=V&&V.isDepthTexture?V.type:null,st=T(_.stencilBuffer,Y),ot=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ye(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,oe(_),st,_.width,_.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,oe(_),st,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,st,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,A)}else{let V=_.textures;for(let Y=0;Y<V.length;Y++){let st=V[Y],ot=r.convert(st.format,st.colorSpace),Z=r.convert(st.type),j=v(st.internalFormat,ot,Z,st.normalized,st.colorSpace);ye(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,oe(_),j,_.width,_.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,oe(_),j,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,j,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Bt(A,_,O){let V=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=i.get(_.depthTexture);if(Y.__renderTarget=_,(!Y.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),V){if(Y.__webglInit===void 0&&(Y.__webglInit=!0,_.depthTexture.addEventListener("dispose",C)),Y.__webglTexture===void 0){Y.__webglTexture=s.createTexture(),e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),gt(s.TEXTURE_CUBE_MAP,_.depthTexture);let lt=r.convert(_.depthTexture.format),Tt=r.convert(_.depthTexture.type),ut;_.depthTexture.format===Wi?ut=s.DEPTH_COMPONENT24:_.depthTexture.format===Un&&(ut=s.DEPTH24_STENCIL8);for(let ct=0;ct<6;ct++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,ut,_.width,_.height,0,lt,Tt,null)}}else K(_.depthTexture,0);let st=Y.__webglTexture,ot=oe(_),Z=V?s.TEXTURE_CUBE_MAP_POSITIVE_X+O:s.TEXTURE_2D,j=_.depthTexture.format===Un?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(_.depthTexture.format===Wi)ye(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,Z,st,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,j,Z,st,0);else if(_.depthTexture.format===Un)ye(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,Z,st,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,j,Z,st,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(A){let _=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){let V=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),V){let Y=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,V.removeEventListener("dispose",Y)};V.addEventListener("dispose",Y),_.__depthDisposeCallback=Y}_.__boundDepthTexture=V}if(A.depthTexture&&!_.__autoAllocateDepthBuffer)if(O)for(let V=0;V<6;V++)Bt(_.__webglFramebuffer[V],A,V);else{let V=A.texture.mipmaps;V&&V.length>0?Bt(_.__webglFramebuffer[0],A,0):Bt(_.__webglFramebuffer,A,0)}else if(O){_.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[V]),_.__webglDepthbuffer[V]===void 0)_.__webglDepthbuffer[V]=s.createRenderbuffer(),me(_.__webglDepthbuffer[V],A,!1);else{let Y=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=_.__webglDepthbuffer[V];s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,st)}}else{let V=A.texture.mipmaps;if(V&&V.length>0?e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),me(_.__webglDepthbuffer,A,!1);else{let Y=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,st)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Kt(A,_,O){let V=i.get(A);_!==void 0&&Lt(V.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&te(A)}function qt(A){let _=A.texture,O=i.get(A),V=i.get(_);A.addEventListener("dispose",x);let Y=A.textures,st=A.isWebGLCubeRenderTarget===!0,ot=Y.length>1;if(ot||(V.__webglTexture===void 0&&(V.__webglTexture=s.createTexture()),V.__version=_.version,o.memory.textures++),st){O.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer[Z]=[];for(let j=0;j<_.mipmaps.length;j++)O.__webglFramebuffer[Z][j]=s.createFramebuffer()}else O.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer=[];for(let Z=0;Z<_.mipmaps.length;Z++)O.__webglFramebuffer[Z]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(ot)for(let Z=0,j=Y.length;Z<j;Z++){let lt=i.get(Y[Z]);lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&ye(A)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Z=0;Z<Y.length;Z++){let j=Y[Z];O.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[Z]);let lt=r.convert(j.format,j.colorSpace),Tt=r.convert(j.type),ut=v(j.internalFormat,lt,Tt,j.normalized,j.colorSpace,A.isXRRenderTarget===!0),ct=oe(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,ut,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,O.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),me(O.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(st){e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture),gt(s.TEXTURE_CUBE_MAP,_);for(let Z=0;Z<6;Z++)if(_.mipmaps&&_.mipmaps.length>0)for(let j=0;j<_.mipmaps.length;j++)Lt(O.__webglFramebuffer[Z][j],A,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j);else Lt(O.__webglFramebuffer[Z],A,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);g(_)&&S(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ot){for(let Z=0,j=Y.length;Z<j;Z++){let lt=Y[Z],Tt=i.get(lt),ut=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ut=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ut,Tt.__webglTexture),gt(ut,lt),Lt(O.__webglFramebuffer,A,lt,s.COLOR_ATTACHMENT0+Z,ut,0),g(lt)&&S(ut)}e.unbindTexture()}else{let Z=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,V.__webglTexture),gt(Z,_),_.mipmaps&&_.mipmaps.length>0)for(let j=0;j<_.mipmaps.length;j++)Lt(O.__webglFramebuffer[j],A,_,s.COLOR_ATTACHMENT0,Z,j);else Lt(O.__webglFramebuffer,A,_,s.COLOR_ATTACHMENT0,Z,0);g(_)&&S(Z),e.unbindTexture()}A.depthBuffer&&te(A)}function he(A){let _=A.textures;for(let O=0,V=_.length;O<V;O++){let Y=_[O];if(g(Y)){let st=b(A),ot=i.get(Y).__webglTexture;e.bindTexture(st,ot),S(st),e.unbindTexture()}}}let Ee=[],ge=[];function Te(A){if(A.samples>0){if(ye(A)===!1){let _=A.textures,O=A.width,V=A.height,Y=s.COLOR_BUFFER_BIT,st=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=i.get(A),Z=_.length>1;if(Z)for(let lt=0;lt<_.length;lt++)e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer);let j=A.texture.mipmaps;j&&j.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let lt=0;lt<_.length;lt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Y|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Y|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ot.__webglColorRenderbuffer[lt]);let Tt=i.get(_[lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Tt,0)}s.blitFramebuffer(0,0,O,V,0,0,O,V,Y,s.NEAREST),l===!0&&(Ee.length=0,ge.length=0,Ee.push(s.COLOR_ATTACHMENT0+lt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ee.push(st),ge.push(st),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ge)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ee))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let lt=0;lt<_.length;lt++){e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,ot.__webglColorRenderbuffer[lt]);let Tt=i.get(_[lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,Tt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let _=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function oe(A){return Math.min(n.maxSamples,A.samples)}function ye(A){let _=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function N(A){let _=o.render.frame;h.get(A)!==_&&(h.set(A,_),A.update())}function ai(A,_){let O=A.colorSpace,V=A.format,Y=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==lr&&O!==un&&(Yt.getTransfer(O)===ee?(V!==si||Y!==ni)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",O)),_}function ne(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=q,this.getTextureUnits=W,this.setTextureUnits=F,this.setTexture2D=K,this.setTexture2DArray=et,this.setTexture3D=nt,this.setTextureCube=at,this.rebindTextures=Kt,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=ye,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function e_(s,t){function e(i,n=un){let r,o=Yt.getTransfer(n);if(i===ni)return s.UNSIGNED_BYTE;if(i===da)return s.UNSIGNED_SHORT_4_4_4_4;if(i===fa)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Cc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Rc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tc)return s.BYTE;if(i===Ac)return s.SHORT;if(i===Gs)return s.UNSIGNED_SHORT;if(i===ua)return s.INT;if(i===Ui)return s.UNSIGNED_INT;if(i===mi)return s.FLOAT;if(i===Ti)return s.HALF_FLOAT;if(i===Ic)return s.ALPHA;if(i===Pc)return s.RGB;if(i===si)return s.RGBA;if(i===Wi)return s.DEPTH_COMPONENT;if(i===Un)return s.DEPTH_STENCIL;if(i===Lc)return s.RED;if(i===pa)return s.RED_INTEGER;if(i===Fn)return s.RG;if(i===ma)return s.RG_INTEGER;if(i===ga)return s.RGBA_INTEGER;if(i===Rr||i===Ir||i===Pr||i===Lr)if(o===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xa||i===_a||i===ya||i===va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ma||i===ba||i===Sa||i===wa||i===Ea||i===Dr||i===Ta)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ma||i===ba)return o===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sa)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===wa)return r.COMPRESSED_R11_EAC;if(i===Ea)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Dr)return r.COMPRESSED_RG11_EAC;if(i===Ta)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Aa||i===Ca||i===Ra||i===Ia||i===Pa||i===La||i===Da||i===Na||i===Ua||i===Fa||i===Oa||i===Ba||i===ka||i===za)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Aa)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ca)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ra)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ia)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pa)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===La)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Da)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Na)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ua)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fa)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oa)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ba)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ka)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===za)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Va||i===Ga||i===Ha)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Va)return o===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ha)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wa||i===Xa||i===Nr||i===qa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var i_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n_=`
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

}`,ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Le({vertexShader:i_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new hn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lh=class extends Xi{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,y=typeof XRWebGLBinding<"u",p=new ah,g={},S=e.getContextAttributes(),b=null,v=null,T=[],E=[],C=new wt,x=null,w=new Ze;w.viewport=new Me;let R=new Ze;R.viewport=new Me;let P=[w,R],D=new oa,q=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let it=T[G];return it===void 0&&(it=new Bs,T[G]=it),it.getTargetRaySpace()},this.getControllerGrip=function(G){let it=T[G];return it===void 0&&(it=new Bs,T[G]=it),it.getGripSpace()},this.getHand=function(G){let it=T[G];return it===void 0&&(it=new Bs,T[G]=it),it.getHandSpace()};function F(G){let it=E.indexOf(G.inputSource);if(it===-1)return;let Q=T[it];Q!==void 0&&(Q.update(G.inputSource,G.frame,c||o),Q.dispatchEvent({type:G.type,data:G.inputSource}))}function X(){n.removeEventListener("select",F),n.removeEventListener("selectstart",F),n.removeEventListener("selectend",F),n.removeEventListener("squeeze",F),n.removeEventListener("squeezestart",F),n.removeEventListener("squeezeend",F),n.removeEventListener("end",X),n.removeEventListener("inputsourceschange",z);for(let G=0;G<T.length;G++){let it=E[G];it!==null&&(E[G]=null,T[G].disconnect(it))}q=null,W=null,p.reset();for(let G in g)delete g[G];t.setRenderTarget(b),f=null,d=null,u=null,n=null,v=null,gt.stop(),i.isPresenting=!1,t.setPixelRatio(x),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,i.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(G){if(n=G,n!==null){if(b=t.getRenderTarget(),n.addEventListener("select",F),n.addEventListener("selectstart",F),n.addEventListener("selectend",F),n.addEventListener("squeeze",F),n.addEventListener("squeezestart",F),n.addEventListener("squeezeend",F),n.addEventListener("end",X),n.addEventListener("inputsourceschange",z),S.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(C),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,Pt=null,Ot=null;S.depth&&(Ot=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=S.stencil?Un:Wi,Pt=S.stencil?Hs:Ui);let Lt={colorFormat:e.RGBA8,depthFormat:Ot,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Lt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new ei(d.textureWidth,d.textureHeight,{format:si,type:ni,depthTexture:new cn(d.textureWidth,d.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Q={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,Q),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new ei(f.framebufferWidth,f.framebufferHeight,{format:si,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),gt.setContext(n),gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(G){for(let it=0;it<G.removed.length;it++){let Q=G.removed[it],Pt=E.indexOf(Q);Pt>=0&&(E[Pt]=null,T[Pt].disconnect(Q))}for(let it=0;it<G.added.length;it++){let Q=G.added[it],Pt=E.indexOf(Q);if(Pt===-1){for(let Lt=0;Lt<T.length;Lt++)if(Lt>=E.length){E.push(Q),Pt=Lt;break}else if(E[Lt]===null){E[Lt]=Q,Pt=Lt;break}if(Pt===-1)break}let Ot=T[Pt];Ot&&Ot.connect(Q)}}let K=new I,et=new I;function nt(G,it,Q){K.setFromMatrixPosition(it.matrixWorld),et.setFromMatrixPosition(Q.matrixWorld);let Pt=K.distanceTo(et),Ot=it.projectionMatrix.elements,Lt=Q.projectionMatrix.elements,me=Ot[14]/(Ot[10]-1),Bt=Ot[14]/(Ot[10]+1),te=(Ot[9]+1)/Ot[5],Kt=(Ot[9]-1)/Ot[5],qt=(Ot[8]-1)/Ot[0],he=(Lt[8]+1)/Lt[0],Ee=me*qt,ge=me*he,Te=Pt/(-qt+he),oe=Te*-qt;if(it.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(oe),G.translateZ(Te),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Ot[10]===-1)G.projectionMatrix.copy(it.projectionMatrix),G.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let ye=me+Te,N=Bt+Te,ai=Ee-oe,ne=ge+(Pt-oe),A=te*Bt/N*ye,_=Kt*Bt/N*ye;G.projectionMatrix.makePerspective(ai,ne,A,_,ye,N),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function at(G,it){it===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(it.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(n===null)return;let it=G.near,Q=G.far;p.texture!==null&&(p.depthNear>0&&(it=p.depthNear),p.depthFar>0&&(Q=p.depthFar)),D.near=R.near=w.near=it,D.far=R.far=w.far=Q,(q!==D.near||W!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),q=D.near,W=D.far),D.layers.mask=G.layers.mask|6,w.layers.mask=D.layers.mask&-5,R.layers.mask=D.layers.mask&-3;let Pt=G.parent,Ot=D.cameras;at(D,Pt);for(let Lt=0;Lt<Ot.length;Lt++)at(Ot[Lt],Pt);Ot.length===2?nt(D,w,R):D.projectionMatrix.copy(w.projectionMatrix),yt(G,D,Pt)};function yt(G,it,Q){Q===null?G.matrix.copy(it.matrixWorld):(G.matrix.copy(Q.matrixWorld),G.matrix.invert(),G.matrix.multiply(it.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(it.projectionMatrix),G.projectionMatrixInverse.copy(it.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Fs*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(G){return g[G]};let jt=null;function $(G,it){if(h=it.getViewerPose(c||o),m=it,h!==null){let Q=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Pt=!1;Q.length!==D.cameras.length&&(D.cameras.length=0,Pt=!0);for(let Bt=0;Bt<Q.length;Bt++){let te=Q[Bt],Kt=null;if(f!==null)Kt=f.getViewport(te);else{let he=u.getViewSubImage(d,te);Kt=he.viewport,Bt===0&&(t.setRenderTargetTextures(v,he.colorTexture,he.depthStencilTexture),t.setRenderTarget(v))}let qt=P[Bt];qt===void 0&&(qt=new Ze,qt.layers.enable(Bt),qt.viewport=new Me,P[Bt]=qt),qt.matrix.fromArray(te.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(te.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Bt===0&&(D.matrix.copy(qt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Pt===!0&&D.cameras.push(qt)}let Ot=n.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let Bt=u.getDepthInformation(Q[0]);Bt&&Bt.isValid&&Bt.texture&&p.init(Bt,n.renderState)}if(Ot&&Ot.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let Bt=0;Bt<Q.length;Bt++){let te=Q[Bt].camera;if(te){let Kt=g[te];Kt||(Kt=new yr,g[te]=Kt);let qt=u.getCameraImage(te);Kt.sourceTexture=qt}}}}for(let Q=0;Q<T.length;Q++){let Pt=E[Q],Ot=T[Q];Pt!==null&&Ot!==void 0&&Ot.update(Pt,it,c||o)}jt&&jt(G,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),m=null}let gt=new ad;gt.setAnimationLoop($),this.setAnimationLoop=function(G){jt=G},this.dispose=function(){}}},s_=new ve,fd=new Ft;fd.set(-1,0,0,0,1,0,0,0,1);function r_(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,kc(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,S,b,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,v)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),y(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,S,b):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===ii&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===ii&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let S=t.get(g),b=S.envMap,v=S.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(s_.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(fd),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,S,b){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*S,p.scale.value=b*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,S){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ii&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function y(p,g){let S=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function o_(s,t,e,i){let n={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,T){let E=T.program;i.uniformBlockBinding(v,E)}function c(v,T){let E=n[v.id];E===void 0&&(p(v),E=h(v),n[v.id]=E,v.addEventListener("dispose",S));let C=T.program;i.updateUBOMapping(v,C);let x=t.render.frame;r[v.id]!==x&&(d(v),r[v.id]=x)}function h(v){let T=u();v.__bindingPointIndex=T;let E=s.createBuffer(),C=v.__size,x=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,C,x),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,T,E),E}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return Ut("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let T=n[v.id],E=v.uniforms,C=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let x=0,w=E.length;x<w;x++){let R=E[x];if(Array.isArray(R))for(let P=0,D=R.length;P<D;P++)f(R[P],x,P,C);else f(R,x,0,C)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,T,E,C){if(y(v,T,E,C)===!0){let x=v.__offset,w=v.value;if(Array.isArray(w)){let R=0;for(let P=0;P<w.length;P++){let D=w[P],q=g(D);m(D,v.__data,R),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(R+=q.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(w,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,x,v.__data)}}function m(v,T,E){typeof v=="number"||typeof v=="boolean"?T[0]=v:v.isMatrix3?(T[0]=v.elements[0],T[1]=v.elements[1],T[2]=v.elements[2],T[3]=0,T[4]=v.elements[3],T[5]=v.elements[4],T[6]=v.elements[5],T[7]=0,T[8]=v.elements[6],T[9]=v.elements[7],T[10]=v.elements[8],T[11]=0):ArrayBuffer.isView(v)?T.set(new v.constructor(v.buffer,v.byteOffset,T.length)):v.toArray(T,E)}function y(v,T,E,C){let x=v.value,w=T+"_"+E;if(C[w]===void 0)return typeof x=="number"||typeof x=="boolean"?C[w]=x:ArrayBuffer.isView(x)?C[w]=x.slice():C[w]=x.clone(),!0;{let R=C[w];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return C[w]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function p(v){let T=v.uniforms,E=0,C=16;for(let w=0,R=T.length;w<R;w++){let P=Array.isArray(T[w])?T[w]:[T[w]];for(let D=0,q=P.length;D<q;D++){let W=P[D],F=Array.isArray(W.value)?W.value:[W.value];for(let X=0,z=F.length;X<z;X++){let K=F[X],et=g(K),nt=E%C,at=nt%et.boundary,yt=nt+at;E+=at,yt!==0&&C-yt<et.storage&&(E+=C-yt),W.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=E,E+=et.storage}}}let x=E%C;return x>0&&(E+=C-x),v.__size=E,v.__cache={},this}function g(v){let T={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(T.boundary=4,T.storage=4):v.isVector2?(T.boundary=8,T.storage=8):v.isVector3||v.isColor?(T.boundary=16,T.storage=12):v.isVector4?(T.boundary=16,T.storage=16):v.isMatrix3?(T.boundary=48,T.storage=48):v.isMatrix4?(T.boundary=64,T.storage=64):v.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(T.boundary=16,T.storage=v.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",v),T}function S(v){let T=v.target;T.removeEventListener("dispose",S);let E=o.indexOf(T.__bindingPointIndex);o.splice(E,1),s.deleteBuffer(n[T.id]),delete n[T.id],delete r[T.id]}function b(){for(let v in n)s.deleteBuffer(n[v]);o=[],n={},r={}}return{bind:l,update:c,dispose:b}}var a_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function l_(){return Ji===null&&(Ji=new es(a_,16,16,Fn,Ti),Ji.name="DFG_LUT",Ji.minFilter=Ue,Ji.magFilter=Ue,Ji.wrapS=Hi,Ji.wrapT=Hi,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var Qa=class{constructor(t={}){let{canvas:e=Lu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ni}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let y=f,p=new Set([ga,ma,pa]),g=new Set([ni,Ui,Gs,Hs,da,fa]),S=new Uint32Array(4),b=new Int32Array(4),v=new I,T=null,E=null,C=[],x=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,D=null,q=null,W=null,F=null;this._outputColorSpace=Ne;let X=0,z=0,K=null,et=-1,nt=null,at=new Me,yt=new Me,jt=null,$=new Xt(0),gt=0,G=e.width,it=e.height,Q=1,Pt=null,Ot=null,Lt=new Me(0,0,G,it),me=new Me(0,0,G,it),Bt=!1,te=new xr,Kt=!1,qt=!1,he=new ve,Ee=new I,ge=new Me,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function ye(){return K===null?Q:1}let N=i;function ai(M,U){return e.getContext(M,U)}try{let M={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"185"}`),e.addEventListener("webglcontextlost",be,!1),e.addEventListener("webglcontextrestored",ue,!1),e.addEventListener("webglcontextcreationerror",Bi,!1),N===null){let U="webgl2";if(N=ai(U,M),N===null)throw ai(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(M){throw Ut("WebGLRenderer: "+M.message),M}let ne,A,_,O,V,Y,st,ot,Z,j,lt,Tt,ut,ct,It,Nt,kt,L,rt,J,ht,mt,tt;function Et(){ne=new mg(N),ne.init(),ht=new e_(N,ne),A=new ag(N,ne,t,ht),_=new Qx(N,ne),A.reversedDepthBuffer&&d&&_.buffers.depth.setReversed(!0),q=N.createFramebuffer(),W=N.createFramebuffer(),F=N.createFramebuffer(),O=new _g(N),V=new kx,Y=new t_(N,ne,_,V,A,ht,O),st=new pg(R),ot=new bp(N),mt=new rg(N,ot),Z=new gg(N,ot,O,mt),j=new vg(N,Z,ot,mt,O),L=new yg(N,A,Y),It=new lg(V),lt=new Bx(R,st,ne,A,mt,It),Tt=new r_(R,V),ut=new Vx,ct=new Yx(ne),kt=new sg(R,st,_,j,m,l),Nt=new jx(R,j,A),tt=new o_(N,O,A,_),rt=new og(N,ne,O),J=new xg(N,ne,O),O.programs=lt.programs,R.capabilities=A,R.extensions=ne,R.properties=V,R.renderLists=ut,R.shadowMap=Nt,R.state=_,R.info=O}Et(),y!==ni&&(w=new bg(y,e.width,e.height,a,n,r));let bt=new lh(R,N);this.xr=bt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let M=ne.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ne.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(M){M!==void 0&&(Q=M,this.setSize(G,it,!1))},this.getSize=function(M){return M.set(G,it)},this.setSize=function(M,U,H=!0){if(bt.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}G=M,it=U,e.width=Math.floor(M*Q),e.height=Math.floor(U*Q),H===!0&&(e.style.width=M+"px",e.style.height=U+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(G*Q,it*Q).floor()},this.setDrawingBufferSize=function(M,U,H){G=M,it=U,Q=H,e.width=Math.floor(M*H),e.height=Math.floor(U*H),this.setViewport(0,0,M,U)},this.setEffects=function(M){if(y===ni){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let U=0;U<M.length;U++)if(M[U].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(at)},this.getViewport=function(M){return M.copy(Lt)},this.setViewport=function(M,U,H,B){M.isVector4?Lt.set(M.x,M.y,M.z,M.w):Lt.set(M,U,H,B),_.viewport(at.copy(Lt).multiplyScalar(Q).round())},this.getScissor=function(M){return M.copy(me)},this.setScissor=function(M,U,H,B){M.isVector4?me.set(M.x,M.y,M.z,M.w):me.set(M,U,H,B),_.scissor(yt.copy(me).multiplyScalar(Q).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(M){_.setScissorTest(Bt=M)},this.setOpaqueSort=function(M){Pt=M},this.setTransparentSort=function(M){Ot=M},this.getClearColor=function(M){return M.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,H=!0){let B=0;if(M){let k=!1;if(K!==null){let pt=K.texture.format;k=p.has(pt)}if(k){let pt=K.texture.type,vt=g.has(pt),ft=kt.getClearColor(),St=kt.getClearAlpha(),At=ft.r,zt=ft.g,Gt=ft.b;vt?(S[0]=At,S[1]=zt,S[2]=Gt,S[3]=St,N.clearBufferuiv(N.COLOR,0,S)):(b[0]=At,b[1]=zt,b[2]=Gt,b[3]=St,N.clearBufferiv(N.COLOR,0,b))}else B|=N.COLOR_BUFFER_BIT}U&&(B|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(B|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&N.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),D=M},this.dispose=function(){e.removeEventListener("webglcontextlost",be,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",Bi,!1),kt.dispose(),ut.dispose(),ct.dispose(),V.dispose(),st.dispose(),j.dispose(),mt.dispose(),tt.dispose(),lt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",wh),bt.removeEventListener("sessionend",Eh),Wn.stop()};function be(M){M.preventDefault(),Uc("WebGLRenderer: Context Lost."),P=!0}function ue(){Uc("WebGLRenderer: Context Restored."),P=!1;let M=O.autoReset,U=Nt.enabled,H=Nt.autoUpdate,B=Nt.needsUpdate,k=Nt.type;Et(),O.autoReset=M,Nt.enabled=U,Nt.autoUpdate=H,Nt.needsUpdate=B,Nt.type=k}function Bi(M){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ki(M){let U=M.target;U.removeEventListener("dispose",ki),of(U)}function of(M){af(M),V.remove(M)}function af(M){let U=V.get(M).programs;U!==void 0&&(U.forEach(function(H){lt.releaseProgram(H)}),M.isShaderMaterial&&lt.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,H,B,k,pt){U===null&&(U=Te);let vt=k.isMesh&&k.matrixWorld.determinantAffine()<0,ft=hf(M,U,H,B,k);_.setMaterial(B,vt);let St=H.index,At=1;if(B.wireframe===!0){if(St=Z.getWireframeAttribute(H),St===void 0)return;At=2}let zt=H.drawRange,Gt=H.attributes.position,Rt=zt.start*At,re=(zt.start+zt.count)*At;pt!==null&&(Rt=Math.max(Rt,pt.start*At),re=Math.min(re,(pt.start+pt.count)*At)),St!==null?(Rt=Math.max(Rt,0),re=Math.min(re,St.count)):Gt!=null&&(Rt=Math.max(Rt,0),re=Math.min(re,Gt.count));let Ae=re-Rt;if(Ae<0||Ae===1/0)return;mt.setup(k,B,ft,H,St);let Se,ae=rt;if(St!==null&&(Se=ot.get(St),ae=J,ae.setIndex(Se)),k.isMesh)B.wireframe===!0?(_.setLineWidth(B.wireframeLinewidth*ye()),ae.setMode(N.LINES)):ae.setMode(N.TRIANGLES);else if(k.isLine){let qe=B.linewidth;qe===void 0&&(qe=1),_.setLineWidth(qe*ye()),k.isLineSegments?ae.setMode(N.LINES):k.isLineLoop?ae.setMode(N.LINE_LOOP):ae.setMode(N.LINE_STRIP)}else k.isPoints?ae.setMode(N.POINTS):k.isSprite&&ae.setMode(N.TRIANGLES);if(k.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))ae.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let qe=k._multiDrawStarts,_t=k._multiDrawCounts,hi=k._multiDrawCount,Qt=St?ot.get(St).bytesPerElement:1,yi=V.get(B).currentProgram.getUniforms();for(let zi=0;zi<hi;zi++)yi.setValue(N,"_gl_DrawID",zi),ae.render(qe[zi]/Qt,_t[zi])}else if(k.isInstancedMesh)ae.renderInstances(Rt,Ae,k.count);else if(H.isInstancedBufferGeometry){let qe=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,_t=Math.min(H.instanceCount,qe);ae.renderInstances(Rt,Ae,_t)}else ae.render(Rt,Ae)};function Sh(M,U,H){M.transparent===!0&&M.side===$i&&M.forceSinglePass===!1?(M.side=ii,M.needsUpdate=!0,to(M,U,H),M.side=ln,M.needsUpdate=!0,to(M,U,H),M.side=$i):to(M,U,H)}this.compile=function(M,U,H=null){H===null&&(H=M),E=ct.get(H),E.init(U),x.push(E),H.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(E.pushLight(k),k.castShadow&&E.pushShadow(k))}),M!==H&&M.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(E.pushLight(k),k.castShadow&&E.pushShadow(k))}),E.setupLights();let B=new Set;return M.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let pt=k.material;if(pt)if(Array.isArray(pt))for(let vt=0;vt<pt.length;vt++){let ft=pt[vt];Sh(ft,H,k),B.add(ft)}else Sh(pt,H,k),B.add(pt)}),E=x.pop(),B},this.compileAsync=function(M,U,H=null){let B=this.compile(M,U,H);return new Promise(k=>{function pt(){if(B.forEach(function(vt){V.get(vt).currentProgram.isReady()&&B.delete(vt)}),B.size===0){k(M);return}setTimeout(pt,10)}ne.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Dl=null;function lf(M){Dl&&Dl(M)}function wh(){Wn.stop()}function Eh(){Wn.start()}let Wn=new ad;Wn.setAnimationLoop(lf),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(M){Dl=M,bt.setAnimationLoop(M),M===null?Wn.stop():Wn.start()},bt.addEventListener("sessionstart",wh),bt.addEventListener("sessionend",Eh),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(M,U);let H=bt.enabled===!0&&bt.isPresenting===!0,B=w!==null&&(K===null||H)&&w.begin(R,K);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(U),U=bt.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,U,K),E=ct.get(M,x.length),E.init(U),E.state.textureUnits=Y.getTextureUnits(),x.push(E),he.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),te.setFromProjectionMatrix(he,Di,U.reversedDepth),qt=this.localClippingEnabled,Kt=It.init(this.clippingPlanes,qt),T=ut.get(M,C.length),T.init(),C.push(T),bt.enabled===!0&&bt.isPresenting===!0){let vt=R.xr.getDepthSensingMesh();vt!==null&&Nl(vt,U,-1/0,R.sortObjects)}Nl(M,U,0,R.sortObjects),T.finish(),R.sortObjects===!0&&T.sort(Pt,Ot,U.reversedDepth),oe=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,oe&&kt.addToRenderList(T,M),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Kt===!0&&It.beginShadows();let k=E.state.shadowsArray;if(Nt.render(k,M,U),Kt===!0&&It.endShadows(),(B&&w.hasRenderPass())===!1){let vt=T.opaque,ft=T.transmissive;if(E.setupLights(),U.isArrayCamera){let St=U.cameras;if(ft.length>0)for(let At=0,zt=St.length;At<zt;At++){let Gt=St[At];Ah(vt,ft,M,Gt)}oe&&kt.render(M);for(let At=0,zt=St.length;At<zt;At++){let Gt=St[At];Th(T,M,Gt,Gt.viewport)}}else ft.length>0&&Ah(vt,ft,M,U),oe&&kt.render(M),Th(T,M,U)}K!==null&&z===0&&(Y.updateMultisampleRenderTarget(K),Y.updateRenderTargetMipmap(K)),B&&w.end(R),M.isScene===!0&&M.onAfterRender(R,M,U),mt.resetDefaultState(),et=-1,nt=null,x.pop(),x.length>0?(E=x[x.length-1],Y.setTextureUnits(E.state.textureUnits),Kt===!0&&It.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,C.pop(),C.length>0?T=C[C.length-1]:T=null,D!==null&&D.renderEnd()};function Nl(M,U,H,B){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)H=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLightProbeGrid)E.pushLightProbeGrid(M);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||te.intersectsSprite(M)){B&&ge.setFromMatrixPosition(M.matrixWorld).applyMatrix4(he);let vt=j.update(M),ft=M.material;ft.visible&&T.push(M,vt,ft,H,ge.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||te.intersectsObject(M))){let vt=j.update(M),ft=M.material;if(B&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ge.copy(M.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),ge.copy(vt.boundingSphere.center)),ge.applyMatrix4(M.matrixWorld).applyMatrix4(he)),Array.isArray(ft)){let St=vt.groups;for(let At=0,zt=St.length;At<zt;At++){let Gt=St[At],Rt=ft[Gt.materialIndex];Rt&&Rt.visible&&T.push(M,vt,Rt,H,ge.z,Gt)}}else ft.visible&&T.push(M,vt,ft,H,ge.z,null)}}let pt=M.children;for(let vt=0,ft=pt.length;vt<ft;vt++)Nl(pt[vt],U,H,B)}function Th(M,U,H,B){let{opaque:k,transmissive:pt,transparent:vt}=M;E.setupLightsView(H),Kt===!0&&It.setGlobalState(R.clippingPlanes,H),B&&_.viewport(at.copy(B)),k.length>0&&Qr(k,U,H),pt.length>0&&Qr(pt,U,H),vt.length>0&&Qr(vt,U,H),_.buffers.depth.setTest(!0),_.buffers.depth.setMask(!0),_.buffers.color.setMask(!0),_.setPolygonOffset(!1)}function Ah(M,U,H,B){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[B.id]===void 0){let Rt=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[B.id]=new ei(1,1,{generateMipmaps:!0,type:Rt?Ti:ni,minFilter:Ki,samples:Math.max(4,A.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}let pt=E.state.transmissionRenderTarget[B.id],vt=B.viewport||at;pt.setSize(vt.z*R.transmissionResolutionScale,vt.w*R.transmissionResolutionScale);let ft=R.getRenderTarget(),St=R.getActiveCubeFace(),At=R.getActiveMipmapLevel();R.setRenderTarget(pt),R.getClearColor($),gt=R.getClearAlpha(),gt<1&&R.setClearColor(16777215,.5),R.clear(),oe&&kt.render(H);let zt=R.toneMapping;R.toneMapping=Ni;let Gt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),E.setupLightsView(B),Kt===!0&&It.setGlobalState(R.clippingPlanes,B),Qr(M,H,B),Y.updateMultisampleRenderTarget(pt),Y.updateRenderTargetMipmap(pt),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let re=0,Ae=U.length;re<Ae;re++){let Se=U[re],{object:ae,geometry:qe,material:_t,group:hi}=Se;if(_t.side===$i&&ae.layers.test(B.layers)){let Qt=_t.side;_t.side=ii,_t.needsUpdate=!0,Ch(ae,H,B,qe,_t,hi),_t.side=Qt,_t.needsUpdate=!0,Rt=!0}}Rt===!0&&(Y.updateMultisampleRenderTarget(pt),Y.updateRenderTargetMipmap(pt))}R.setRenderTarget(ft,St,At),R.setClearColor($,gt),Gt!==void 0&&(B.viewport=Gt),R.toneMapping=zt}function Qr(M,U,H){let B=U.isScene===!0?U.overrideMaterial:null;for(let k=0,pt=M.length;k<pt;k++){let vt=M[k],{object:ft,geometry:St,group:At}=vt,zt=vt.material;zt.allowOverride===!0&&B!==null&&(zt=B),ft.layers.test(H.layers)&&Ch(ft,U,H,St,zt,At)}}function Ch(M,U,H,B,k,pt){M.onBeforeRender(R,U,H,B,k,pt),M.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),k.onBeforeRender(R,U,H,B,M,pt),k.transparent===!0&&k.side===$i&&k.forceSinglePass===!1?(k.side=ii,k.needsUpdate=!0,R.renderBufferDirect(H,U,B,k,M,pt),k.side=ln,k.needsUpdate=!0,R.renderBufferDirect(H,U,B,k,M,pt),k.side=$i):R.renderBufferDirect(H,U,B,k,M,pt),M.onAfterRender(R,U,H,B,k,pt)}function to(M,U,H){U.isScene!==!0&&(U=Te);let B=V.get(M),k=E.state.lights,pt=E.state.shadowsArray,vt=k.state.version,ft=lt.getParameters(M,k.state,pt,U,H,E.state.lightProbeGridArray),St=lt.getProgramCacheKey(ft),At=B.programs;B.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?U.environment:null,B.fog=U.fog;let zt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;B.envMap=st.get(M.envMap||B.environment,zt),B.envMapRotation=B.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,At===void 0&&(M.addEventListener("dispose",ki),At=new Map,B.programs=At);let Gt=At.get(St);if(Gt!==void 0){if(B.currentProgram===Gt&&B.lightsStateVersion===vt)return Ih(M,ft),Gt}else ft.uniforms=lt.getUniforms(M),D!==null&&M.isNodeMaterial&&D.build(M,H,ft),M.onBeforeCompile(ft,R),Gt=lt.acquireProgram(ft,St),At.set(St,Gt),B.uniforms=ft.uniforms;let Rt=B.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Rt.clippingPlanes=It.uniform),Ih(M,ft),B.needsLights=df(M),B.lightsStateVersion=vt,B.needsLights&&(Rt.ambientLightColor.value=k.state.ambient,Rt.lightProbe.value=k.state.probe,Rt.directionalLights.value=k.state.directional,Rt.directionalLightShadows.value=k.state.directionalShadow,Rt.spotLights.value=k.state.spot,Rt.spotLightShadows.value=k.state.spotShadow,Rt.rectAreaLights.value=k.state.rectArea,Rt.ltc_1.value=k.state.rectAreaLTC1,Rt.ltc_2.value=k.state.rectAreaLTC2,Rt.pointLights.value=k.state.point,Rt.pointLightShadows.value=k.state.pointShadow,Rt.hemisphereLights.value=k.state.hemi,Rt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Rt.spotLightMatrix.value=k.state.spotLightMatrix,Rt.spotLightMap.value=k.state.spotLightMap,Rt.pointShadowMatrix.value=k.state.pointShadowMatrix),B.lightProbeGrid=E.state.lightProbeGridArray.length>0,B.currentProgram=Gt,B.uniformsList=null,Gt}function Rh(M){if(M.uniformsList===null){let U=M.currentProgram.getUniforms();M.uniformsList=qs.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function Ih(M,U){let H=V.get(M);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function cf(M,U){if(M.length===0)return null;if(M.length===1)return M[0].texture!==null?M[0]:null;v.setFromMatrixPosition(U.matrixWorld);for(let H=0,B=M.length;H<B;H++){let k=M[H];if(k.texture!==null&&k.boundingBox.containsPoint(v))return k}return null}function hf(M,U,H,B,k){U.isScene!==!0&&(U=Te),Y.resetTextureUnits();let pt=U.fog,vt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?U.environment:null,ft=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Yt.workingColorSpace,St=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,At=st.get(B.envMap||vt,St),zt=B.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Gt=!!H.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Rt=!!H.morphAttributes.position,re=!!H.morphAttributes.normal,Ae=!!H.morphAttributes.color,Se=Ni;B.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Se=R.toneMapping);let ae=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,qe=ae!==void 0?ae.length:0,_t=V.get(B),hi=E.state.lights;if(Kt===!0&&(qt===!0||M!==nt)){let de=M===nt&&B.id===et;It.setState(B,M,de)}let Qt=!1;B.version===_t.__version?(_t.needsLights&&_t.lightsStateVersion!==hi.state.version||_t.outputColorSpace!==ft||k.isBatchedMesh&&_t.batching===!1||!k.isBatchedMesh&&_t.batching===!0||k.isBatchedMesh&&_t.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&_t.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&_t.instancing===!1||!k.isInstancedMesh&&_t.instancing===!0||k.isSkinnedMesh&&_t.skinning===!1||!k.isSkinnedMesh&&_t.skinning===!0||k.isInstancedMesh&&_t.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&_t.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&_t.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&_t.instancingMorph===!1&&k.morphTexture!==null||_t.envMap!==At||B.fog===!0&&_t.fog!==pt||_t.numClippingPlanes!==void 0&&(_t.numClippingPlanes!==It.numPlanes||_t.numIntersection!==It.numIntersection)||_t.vertexAlphas!==zt||_t.vertexTangents!==Gt||_t.morphTargets!==Rt||_t.morphNormals!==re||_t.morphColors!==Ae||_t.toneMapping!==Se||_t.morphTargetsCount!==qe||!!_t.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(Qt=!0):(Qt=!0,_t.__version=B.version);let yi=_t.currentProgram;Qt===!0&&(yi=to(B,U,k),D&&B.isNodeMaterial&&D.onUpdateProgram(B,yi,_t));let zi=!1,yn=!1,_s=!1,le=yi.getUniforms(),Ce=_t.uniforms;if(_.useProgram(yi.program)&&(zi=!0,yn=!0,_s=!0),B.id!==et&&(et=B.id,yn=!0),_t.needsLights){let de=cf(E.state.lightProbeGridArray,k);_t.lightProbeGrid!==de&&(_t.lightProbeGrid=de,yn=!0)}if(zi||nt!==M){_.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),le.setValue(N,"projectionMatrix",M.projectionMatrix),le.setValue(N,"viewMatrix",M.matrixWorldInverse);let Mn=le.map.cameraPosition;Mn!==void 0&&Mn.setValue(N,Ee.setFromMatrixPosition(M.matrixWorld)),A.logarithmicDepthBuffer&&le.setValue(N,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&le.setValue(N,"isOrthographic",M.isOrthographicCamera===!0),nt!==M&&(nt=M,yn=!0,_s=!0)}if(_t.needsLights&&(hi.state.directionalShadowMap.length>0&&le.setValue(N,"directionalShadowMap",hi.state.directionalShadowMap,Y),hi.state.spotShadowMap.length>0&&le.setValue(N,"spotShadowMap",hi.state.spotShadowMap,Y),hi.state.pointShadowMap.length>0&&le.setValue(N,"pointShadowMap",hi.state.pointShadowMap,Y)),k.isSkinnedMesh){le.setOptional(N,k,"bindMatrix"),le.setOptional(N,k,"bindMatrixInverse");let de=k.skeleton;de&&(de.boneTexture===null&&de.computeBoneTexture(),le.setValue(N,"boneTexture",de.boneTexture,Y))}k.isBatchedMesh&&(le.setOptional(N,k,"batchingTexture"),le.setValue(N,"batchingTexture",k._matricesTexture,Y),le.setOptional(N,k,"batchingIdTexture"),le.setValue(N,"batchingIdTexture",k._indirectTexture,Y),le.setOptional(N,k,"batchingColorTexture"),k._colorsTexture!==null&&le.setValue(N,"batchingColorTexture",k._colorsTexture,Y));let vn=H.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&L.update(k,H,yi),(yn||_t.receiveShadow!==k.receiveShadow)&&(_t.receiveShadow=k.receiveShadow,le.setValue(N,"receiveShadow",k.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&U.environment!==null&&(Ce.envMapIntensity.value=U.environmentIntensity),Ce.dfgLUT!==void 0&&(Ce.dfgLUT.value=l_()),yn){if(le.setValue(N,"toneMappingExposure",R.toneMappingExposure),_t.needsLights&&uf(Ce,_s),pt&&B.fog===!0&&Tt.refreshFogUniforms(Ce,pt),Tt.refreshMaterialUniforms(Ce,B,Q,it,E.state.transmissionRenderTarget[M.id]),_t.needsLights&&_t.lightProbeGrid){let de=_t.lightProbeGrid;Ce.probesSH.value=de.texture,Ce.probesMin.value.copy(de.boundingBox.min),Ce.probesMax.value.copy(de.boundingBox.max),Ce.probesResolution.value.copy(de.resolution)}qs.upload(N,Rh(_t),Ce,Y)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(qs.upload(N,Rh(_t),Ce,Y),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&le.setValue(N,"center",k.center),le.setValue(N,"modelViewMatrix",k.modelViewMatrix),le.setValue(N,"normalMatrix",k.normalMatrix),le.setValue(N,"modelMatrix",k.matrixWorld),B.uniformsGroups!==void 0){let de=B.uniformsGroups;for(let Mn=0,ys=de.length;Mn<ys;Mn++){let Ph=de[Mn];tt.update(Ph,yi),tt.bind(Ph,yi)}}return yi}function uf(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function df(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(M,U,H){let B=V.get(M);B.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),V.get(M.texture).__webglTexture=U,V.get(M.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:H,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){let H=V.get(M);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,H=0){K=M,X=U,z=H;let B=null,k=!1,pt=!1;if(M){let ft=V.get(M);if(ft.__useDefaultFramebuffer!==void 0){_.bindFramebuffer(N.FRAMEBUFFER,ft.__webglFramebuffer),at.copy(M.viewport),yt.copy(M.scissor),jt=M.scissorTest,_.viewport(at),_.scissor(yt),_.setScissorTest(jt),et=-1;return}else if(ft.__webglFramebuffer===void 0)Y.setupRenderTarget(M);else if(ft.__hasExternalTextures)Y.rebindTextures(M,V.get(M.texture).__webglTexture,V.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let zt=M.depthTexture;if(ft.__boundDepthTexture!==zt){if(zt!==null&&V.has(zt)&&(M.width!==zt.image.width||M.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(M)}}let St=M.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(pt=!0);let At=V.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(At[U])?B=At[U][H]:B=At[U],k=!0):M.samples>0&&Y.useMultisampledRTT(M)===!1?B=V.get(M).__webglMultisampledFramebuffer:Array.isArray(At)?B=At[H]:B=At,at.copy(M.viewport),yt.copy(M.scissor),jt=M.scissorTest}else at.copy(Lt).multiplyScalar(Q).floor(),yt.copy(me).multiplyScalar(Q).floor(),jt=Bt;if(H!==0&&(B=q),_.bindFramebuffer(N.FRAMEBUFFER,B)&&_.drawBuffers(M,B),_.viewport(at),_.scissor(yt),_.setScissorTest(jt),k){let ft=V.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,ft.__webglTexture,H)}else if(pt){let ft=U;for(let St=0;St<M.textures.length;St++){let At=V.get(M.textures[St]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+St,At.__webglTexture,H,ft)}}else if(M!==null&&H!==0){let ft=V.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ft.__webglTexture,H)}et=-1},this.readRenderTargetPixels=function(M,U,H,B,k,pt,vt,ft=0){if(!(M&&M.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=V.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&vt!==void 0&&(St=St[vt]),St){_.bindFramebuffer(N.FRAMEBUFFER,St);try{let At=M.textures[ft],zt=At.format,Gt=At.type;if(M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ft),!A.textureFormatReadable(zt)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!A.textureTypeReadable(Gt)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-B&&H>=0&&H<=M.height-k&&N.readPixels(U,H,B,k,ht.convert(zt),ht.convert(Gt),pt)}finally{let At=K!==null?V.get(K).__webglFramebuffer:null;_.bindFramebuffer(N.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(M,U,H,B,k,pt,vt,ft=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=V.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&vt!==void 0&&(St=St[vt]),St)if(U>=0&&U<=M.width-B&&H>=0&&H<=M.height-k){_.bindFramebuffer(N.FRAMEBUFFER,St);let At=M.textures[ft],zt=At.format,Gt=At.type;if(M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ft),!A.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!A.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Rt),N.bufferData(N.PIXEL_PACK_BUFFER,pt.byteLength,N.STREAM_READ),N.readPixels(U,H,B,k,ht.convert(zt),ht.convert(Gt),0);let re=K!==null?V.get(K).__webglFramebuffer:null;_.bindFramebuffer(N.FRAMEBUFFER,re);let Ae=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Nu(N,Ae,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Rt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,pt),N.deleteBuffer(Rt),N.deleteSync(Ae),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,H=0){let B=Math.pow(2,-H),k=Math.floor(M.image.width*B),pt=Math.floor(M.image.height*B),vt=U!==null?U.x:0,ft=U!==null?U.y:0;Y.setTexture2D(M,0),N.copyTexSubImage2D(N.TEXTURE_2D,H,0,0,vt,ft,k,pt),_.unbindTexture()},this.copyTextureToTexture=function(M,U,H=null,B=null,k=0,pt=0){let vt,ft,St,At,zt,Gt,Rt,re,Ae,Se=M.isCompressedTexture?M.mipmaps[pt]:M.image;if(H!==null)vt=H.max.x-H.min.x,ft=H.max.y-H.min.y,St=H.isBox3?H.max.z-H.min.z:1,At=H.min.x,zt=H.min.y,Gt=H.isBox3?H.min.z:0;else{let Ce=Math.pow(2,-k);vt=Math.floor(Se.width*Ce),ft=Math.floor(Se.height*Ce),M.isDataArrayTexture?St=Se.depth:M.isData3DTexture?St=Math.floor(Se.depth*Ce):St=1,At=0,zt=0,Gt=0}B!==null?(Rt=B.x,re=B.y,Ae=B.z):(Rt=0,re=0,Ae=0);let ae=ht.convert(U.format),qe=ht.convert(U.type),_t;U.isData3DTexture?(Y.setTexture3D(U,0),_t=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Y.setTexture2DArray(U,0),_t=N.TEXTURE_2D_ARRAY):(Y.setTexture2D(U,0),_t=N.TEXTURE_2D),_.activeTexture(N.TEXTURE0),_.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),_.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),_.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);let hi=_.getParameter(N.UNPACK_ROW_LENGTH),Qt=_.getParameter(N.UNPACK_IMAGE_HEIGHT),yi=_.getParameter(N.UNPACK_SKIP_PIXELS),zi=_.getParameter(N.UNPACK_SKIP_ROWS),yn=_.getParameter(N.UNPACK_SKIP_IMAGES);_.pixelStorei(N.UNPACK_ROW_LENGTH,Se.width),_.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Se.height),_.pixelStorei(N.UNPACK_SKIP_PIXELS,At),_.pixelStorei(N.UNPACK_SKIP_ROWS,zt),_.pixelStorei(N.UNPACK_SKIP_IMAGES,Gt);let _s=M.isDataArrayTexture||M.isData3DTexture,le=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){let Ce=V.get(M),vn=V.get(U),de=V.get(Ce.__renderTarget),Mn=V.get(vn.__renderTarget);_.bindFramebuffer(N.READ_FRAMEBUFFER,de.__webglFramebuffer),_.bindFramebuffer(N.DRAW_FRAMEBUFFER,Mn.__webglFramebuffer);for(let ys=0;ys<St;ys++)_s&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,V.get(M).__webglTexture,k,Gt+ys),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,V.get(U).__webglTexture,pt,Ae+ys)),N.blitFramebuffer(At,zt,vt,ft,Rt,re,vt,ft,N.DEPTH_BUFFER_BIT,N.NEAREST);_.bindFramebuffer(N.READ_FRAMEBUFFER,null),_.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(k!==0||M.isRenderTargetTexture||V.has(M)){let Ce=V.get(M),vn=V.get(U);_.bindFramebuffer(N.READ_FRAMEBUFFER,W),_.bindFramebuffer(N.DRAW_FRAMEBUFFER,F);for(let de=0;de<St;de++)_s?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ce.__webglTexture,k,Gt+de):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ce.__webglTexture,k),le?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,vn.__webglTexture,pt,Ae+de):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,vn.__webglTexture,pt),k!==0?N.blitFramebuffer(At,zt,vt,ft,Rt,re,vt,ft,N.COLOR_BUFFER_BIT,N.NEAREST):le?N.copyTexSubImage3D(_t,pt,Rt,re,Ae+de,At,zt,vt,ft):N.copyTexSubImage2D(_t,pt,Rt,re,At,zt,vt,ft);_.bindFramebuffer(N.READ_FRAMEBUFFER,null),_.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else le?M.isDataTexture||M.isData3DTexture?N.texSubImage3D(_t,pt,Rt,re,Ae,vt,ft,St,ae,qe,Se.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(_t,pt,Rt,re,Ae,vt,ft,St,ae,Se.data):N.texSubImage3D(_t,pt,Rt,re,Ae,vt,ft,St,ae,qe,Se):M.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,pt,Rt,re,vt,ft,ae,qe,Se.data):M.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,pt,Rt,re,Se.width,Se.height,ae,Se.data):N.texSubImage2D(N.TEXTURE_2D,pt,Rt,re,vt,ft,ae,qe,Se);_.pixelStorei(N.UNPACK_ROW_LENGTH,hi),_.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Qt),_.pixelStorei(N.UNPACK_SKIP_PIXELS,yi),_.pixelStorei(N.UNPACK_SKIP_ROWS,zi),_.pixelStorei(N.UNPACK_SKIP_IMAGES,yn),pt===0&&U.generateMipmaps&&N.generateMipmap(_t),_.unbindTexture()},this.initRenderTarget=function(M){V.get(M).__webglFramebuffer===void 0&&Y.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Y.setTextureCube(M,0):M.isData3DTexture?Y.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Y.setTexture2DArray(M,0):Y.setTexture2D(M,0),_.unbindTexture()},this.resetState=function(){X=0,z=0,K=null,_.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};var dn={radius:.3,eye:1.65,crouchEye:.95,walk:2.3,sprint:4.3,crouch:1.15},Ht={OPEN:0,WALL:1,DOOR:2},li=10,il=5,Br=["HEIGHT","REACH","STRIDE","BREATH","NAME"];function os(s,t=0,e=0,i=0){let n=2166136261;for(let r of[s,t,e,i])n=Math.imul(n^(r|0),16777619),n^=n>>>15,n=Math.imul(n,739982445),n^=n>>>12,n=Math.imul(n,695872825),n^=n>>>15;return n>>>0}var ce=(s,t,e,i)=>os(s,t,e,i)/4294967296;function xi(s){let t=s>>>0,e=()=>{t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return e.int=(i,n)=>i+Math.floor(e()*(n-i+1)),e.range=(i,n)=>i+e()*(n-i),e.pick=i=>i[Math.floor(e()*i.length)],e.chance=i=>e()<i,e}var pd=s=>s*s*(3-2*s);function ch(s,t,e){let i=Math.floor(s),n=Math.floor(t),r=pd(s-i),o=pd(t-n),a=ce(i,n,e),l=ce(i+1,n,e),c=ce(i,n+1,e),h=ce(i+1,n+1,e);return a+(l-a)*r+(c-a)*o+(a-l-c+h)*r*o}var kr={lobby:{name:"THE YELLOW ROOMS",wall:"wallpaper",floor:"carpet",ceil:"ceiling",light:[1,.9,.58],power:1,dead:.04,flicker:.07,fog:[.05,.043,.016],density:.038,step:"carpet",rooms:2,segments:13,border:.45,pillars:0,props:{chair:.018,box:.018,locker:.024,vending:.004,wetsign:.004,lonedoor:.0025,tv:.003}},pillars:{name:"THE COLONNADE",wall:"wallpaper",floor:"carpet",ceil:"ceiling",light:[1,.92,.66],power:.95,dead:.08,flicker:.06,fog:[.044,.038,.016],density:.034,step:"carpet",rooms:0,segments:4,border:.18,pillars:.8,props:{chairstack:.012,chair:.008,locker:.016,box:.012,phone:.003}},office:{name:"UNLEASED SUITES",wall:"drywall",floor:"carpetBlue",ceil:"ceiling",light:[.82,.9,1],power:.92,dead:.09,flicker:.1,fog:[.026,.03,.034],density:.044,step:"carpet",rooms:5,segments:6,border:.5,pillars:0,props:{desk:.1,cabinet:.05,locker:.03,vending:.006,plant:.014,phone:.006,chair:.012,tv:.005}},damp:{name:"THE DAMP",wall:"wallpaperStain",floor:"carpetWet",ceil:"ceilingStain",light:[.82,.86,.46],power:.78,dead:.2,flicker:.2,fog:[.018,.022,.007],density:.052,step:"wet",rooms:2,segments:15,border:.48,pillars:0,props:{bucket:.03,mattress:.012,box:.025,locker:.028,wetsign:.012,puddle:.08,chair:.008}},tiles:{name:"THE WASHROOMS",wall:"tile",floor:"tileFloor",ceil:"tileCeil",light:[.7,.97,.95],power:.9,dead:.07,flicker:.03,fog:[.02,.04,.042],density:.037,step:"water",rooms:3,segments:5,border:.36,pillars:.35,water:!0,props:{locker:.045,bucket:.008,chair:.006}},dark:{name:"NO CIRCUIT",wall:"wallpaperStain",floor:"carpet",ceil:"ceiling",light:[1,.82,.48],power:.85,dead:.82,flicker:.5,fog:[.005,.0045,.002],density:.056,step:"carpet",rooms:2,segments:13,border:.46,pillars:0,props:{locker:.042,chair:.016,box:.018,tv:.008,mattress:.006}},pipes:{name:"SERVICE LEVEL",wall:"concrete",floor:"concreteFloor",ceil:"concreteCeil",light:[1,.66,.34],power:.9,dead:.14,flicker:.14,fog:[.024,.014,.005],density:.048,step:"concrete",rooms:1,segments:19,border:.52,pillars:0,pipes:!0,props:{barrel:.032,locker:.036,bucket:.012,box:.016}},red:{name:"THE DRAFTING ROOMS",wall:"redpaper",floor:"carpetRed",ceil:"ceiling",light:[1,.28,.2],power:.9,dead:.16,flicker:.18,fog:[.028,.004,.003],density:.05,step:"carpet",rooms:3,segments:11,border:.45,pillars:0,props:{desk:.035,chair:.03,locker:.03,lonedoor:.008,phone:.005}}};var c_={chair:{w:.55,d:.55,h:.95,solid:!0},chairstack:{w:.6,d:.6,h:2,solid:!0},box:{w:.75,d:.65,h:.9,solid:!0},locker:{w:.9,d:.62,h:2.05,solid:!0,wall:!0},vending:{w:1,d:.75,h:1.95,solid:!0,wall:!0},cabinet:{w:.55,d:.65,h:1.35,solid:!0,wall:!0},desk:{w:1.5,d:.75,h:.76,solid:!0,wall:!0},wetsign:{w:.32,d:.4,h:.65,solid:!1},lonedoor:{w:1.15,d:.22,h:2.2,solid:!0},tv:{w:.75,d:.55,h:1.15,solid:!0},phone:{w:.6,d:.5,h:.8,solid:!0,wall:!0},plant:{w:.42,d:.42,h:1.3,solid:!0,wall:!0},bucket:{w:.38,d:.38,h:.34,solid:!1},mattress:{w:.95,d:1.9,h:.2,solid:!1},puddle:{w:1.6,d:1.4,h:.01,solid:!1},barrel:{w:.62,d:.62,h:.95,solid:!0}},as=s=>c_[s];var ie=(s,t)=>Math.floor(s/t),Fe=(s,t)=>(s%t+t)%t,fe=s=>Math.floor(s/3),We=s=>(s+.5)*3,_e=(s,t)=>`${s},${t}`,h_=["IT COUNTS YOUR STEPS","HOLD STILL","DO NOT ANSWER","WHICH HAND DO YOU WRITE WITH","14 INCHES","NOT THIS WAY","I WAS HERE BEFORE I WAS HERE","LIGHTS OFF","ELLERY","SAME ROOM","KEEP YOUR NAME","MEASURE TWICE","THE EAST WALL","ONLY AS GOOD AS THE NUMBERS"],nl=class{constructor(t){this.seed=t>>>0,this.cache=new Map,this.reserved=new Set,this.clearings=[]}zoneKey(t,e){let i=Math.hypot(t,e);if(i<1.5)return"lobby";let n=this.seed,r=ch(t*.38,e*.38,n+11),o=ch(t*.31+40,e*.31-17,n+29),a=ce(ie(t,2),ie(e,2),n,77);return i>4&&a<.045?"red":r<.3?o<.5?"office":"pipes":r>.72?o<.48?"damp":"tiles":o<.26?"pillars":o>.76&&i>2.2?"dark":"lobby"}zoneAtCell(t,e){return kr[this.chunk(ie(t,8),ie(e,8)).zone]}zoneAt(t,e){return this.zoneAtCell(fe(t),fe(e))}chunk(t,e){let i=_e(t,e),n=this.cache.get(i);return n||(n=this.generate(t,e),this.cache.set(i,n)),n}west(t,e){return this.chunk(ie(t,8),ie(e,8)).west[Fe(e,8)*8+Fe(t,8)]}north(t,e){return this.chunk(ie(t,8),ie(e,8)).north[Fe(e,8)*8+Fe(t,8)]}edgeBetween(t,e,i,n){return i===1?this.west(t+1,e):i===-1?this.west(t,e):n===1?this.north(t,e+1):this.north(t,e)}generate(t,e){let i=this.zoneKey(t,e),n=kr[i],r=xi(os(t,e,this.seed,1)),o=new Uint8Array(64),a=new Uint8Array(64),l=8,c=(d,f,m)=>{d>0&&d<l&&f>=0&&f<l&&(o[f*l+d]=m)},h=(d,f,m)=>{f>0&&f<l&&d>=0&&d<l&&(a[f*l+d]=m)};for(let d=0;d<n.segments;d++){let f=r.chance(.5),m=r.int(1,l-1),y=r.int(0,l-1),p=r.int(1,i==="pipes"?6:4);for(let g=0;g<p;g++){let S=r.chance(.09)?Ht.DOOR:Ht.WALL;f?c(m,y+g,S):h(y+g,m,S)}}for(let d=0;d<n.rooms;d++){let f=r.int(2,4),m=r.int(2,3),y=r.int(0,l-f),p=r.int(0,l-m);for(let v=p;v<p+m;v++)for(let T=y+1;T<y+f;T++)c(T,v,0);for(let v=p+1;v<p+m;v++)for(let T=y;T<y+f;T++)h(T,v,0);let g=[];for(let v=p;v<p+m;v++)g.push(["w",y,v],["w",y+f,v]);for(let v=y;v<y+f;v++)g.push(["n",v,p],["n",v,p+m]);let S=r.int(1,3),b=new Set;for(let v=0;v<S;v++)b.add(r.int(0,g.length-1));g.forEach(([v,T,E],C)=>{let x=b.has(C)?Ht.DOOR:Ht.WALL;v==="w"?c(T,E,x):h(T,E,x)})}for(let[d,f]of[[o,2],[a,3]]){let m=xi(os(t,e,this.seed,f)),y=m.int(0,3),p=m.int(4,7);for(let g=0;g<l;g++){let S=m.chance(n.border)?Ht.WALL:Ht.OPEN;S===Ht.WALL&&m.chance(.08)&&(S=Ht.DOOR),(g===y||g===p)&&(S=m.chance(.2)?Ht.DOOR:Ht.OPEN),f===2?d[g*l]=S:d[g]=S}}if(t===0&&e===0){for(let d=2;d<=4;d++)for(let f=3;f<=4;f++)c(f,d,0);for(let d=3;d<=4;d++)for(let f=2;f<=4;f++)h(f,d,0)}for(let d of this.clearings)for(let f=0;f<l;f++)for(let m=0;m<l;m++){let y=t*l+m,p=e*l+f;Math.abs(p-d.cz)<=d.r&&y>d.cx-d.r&&y<=d.cx+d.r&&(o[f*l+m]=0),Math.abs(y-d.cx)<=d.r&&p>d.cz-d.r&&p<=d.cz+d.r&&(a[f*l+m]=0)}this.connect(o,a,r);let u={chx:t,chz:e,zone:i,west:o,north:a,props:[],writings:[],items:[]};return this.populate(u,n),u}connect(t,e,i){let n=8,r=Array.from({length:n*n},(c,h)=>h),o=c=>{for(;r[c]!==c;)r[c]=r[r[c]],c=r[c];return c},a=(c,h)=>{r[o(c)]=o(h)},l=[];for(let c=0;c<n;c++)for(let h=0;h<n;h++){let u=c*n+h;h>0&&(t[u]===Ht.WALL?l.push([t,u,u-1]):a(u,u-1)),c>0&&(e[u]===Ht.WALL?l.push([e,u,u-n]):a(u,u-n))}for(let c=l.length-1;c>0;c--){let h=i.int(0,c);[l[c],l[h]]=[l[h],l[c]]}for(let[c,h,u]of l)o(h)!==o(u)&&(c[h]=i.chance(.35)?Ht.DOOR:Ht.OPEN,a(h,u))}populate(t,e){let{chx:i,chz:n,west:r,north:o}=t,a=8,l=xi(os(i,n,this.seed,4)),c=i===0&&n===0;for(let h=0;h<a;h++)for(let u=0;u<a;u++){let d=i*a+u,f=n*a+h;if(c&&u>=1&&u<=5&&h>=1&&h<=5)continue;let m=[];r[h*a+u]===Ht.WALL&&m.push(0),o[h*a+u]===Ht.WALL&&m.push(1),u<a-1&&r[h*a+u+1]===Ht.WALL&&m.push(2),h<a-1&&o[(h+1)*a+u]===Ht.WALL&&m.push(3);let y=!1;for(let[p,g]of Object.entries(e.props)){if(!l.chance(g))continue;let S=this.placeProp(p,d,f,m,l);if(S){t.props.push(S),y=!0;break}}if(m.length&&l.chance(.0045)&&t.writings.push({cx:d,cz:f,side:l.pick(m),text:l.pick(h_),tilt:l.range(-.06,.06),h:l.range(1.2,1.85)}),!y&&!c){let p=l();p<.0065?t.items.push({id:`b:${d},${f}`,type:"battery",x:We(d)+l.range(-.8,.8),z:We(f)+l.range(-.8,.8),rot:l()*6.28}):p<.0105&&t.items.push({id:`a:${d},${f}`,type:"water",x:We(d)+l.range(-.8,.8),z:We(f)+l.range(-.8,.8),rot:l()*6.28})}}}placeProp(t,e,i,n,r){let o=as(t),a=We(e),l=We(i);if(o.wall){if(!n.length)return null;let c=r.pick(n),h=3/2-.2/2-o.d/2-.02,u=r.range(-.5,.5);return c===0?{type:t,cx:e,cz:i,x:a-h,z:l+u,rot:1,seed:r.int(0,1e6)}:c===1?{type:t,cx:e,cz:i,x:a+u,z:l-h,rot:0,seed:r.int(0,1e6)}:c===2?{type:t,cx:e,cz:i,x:a+h,z:l+u,rot:3,seed:r.int(0,1e6)}:{type:t,cx:e,cz:i,x:a+u,z:l+h,rot:2,seed:r.int(0,1e6)}}return{type:t,cx:e,cz:i,x:a+r.range(-.35,.35),z:l+r.range(-.35,.35),rot:r.int(0,3),seed:r.int(0,1e6)}}invalidate(t,e){this.cache.delete(_e(t,e))}addClearing(t,e,i){this.clearings.push({cx:t,cz:e,r:i});for(let n=ie(e-i-1,8);n<=ie(e+i+1,8);n++)for(let r=ie(t-i-1,8);r<=ie(t+i+1,8);r++)this.invalidate(r,n)}hasPillar(t,e){let i=this.zoneAtCell(t,e);return!i.pillars||Fe(t,2)!==1||Fe(e,2)!==1||Fe(t,8)===0||Fe(e,8)===0?!1:ce(t,e,this.seed,9)<i.pillars}lightInfo(t,e){let i=t*2,n=e*2,r=this.zoneAtCell(i,n),o=ce(t,e,this.seed,5),a=ce(t,e,this.seed,6),l=t>=1&&t<=2&&e>=1&&e<=2,c="steady";return l||(o<r.dead?c="dead":o<r.dead+r.flicker*(1-r.dead)&&(c="flicker")),{x:t*6+3/2,z:e*6+3/2,color:r.light,power:r.power*(.86+a*.28),state:c,phase:a*1e3}}lineOfSight(t,e,i,n,r=1.6){let o=fe(t),a=fe(e),l=fe(i),c=fe(n),h=i-t,u=n-e,d=h>0?1:-1,f=u>0?1:-1,m=h===0?1/0:Math.abs(3/h),y=u===0?1/0:Math.abs(3/u),p=h===0?1/0:((o+(d>0?1:0))*3-t)/h,g=u===0?1/0:((a+(f>0?1:0))*3-e)/u;for(let S=0;S<80&&(o!==l||a!==c);S++){let b,v;if(p<g){if(p>1)break;b=this.west(d>0?o+1:o,a),v=(e+u*p)/3-a,o+=d,p+=m}else{if(g>1)break;b=this.north(o,f>0?a+1:a),v=(t+h*g)/3-o,a+=f,g+=y}if(b===Ht.WALL||b===Ht.DOOR&&(Math.abs(v-.5)*3>1.3/2||r>2.3))return!1}return!0}};var u_=512;function gd(s,t,e,i){let n=s*e,r=t*e,o=Math.floor(n),a=Math.floor(r),l=n-o,c=r-a,h=l*l*(3-2*l),u=c*c*(3-2*c),d=g=>(g%e+e)%e,f=ce(d(o),d(a),i),m=ce(d(o+1),d(a),i),y=ce(d(o),d(a+1),i),p=ce(d(o+1),d(a+1),i);return f+(m-f)*h+(y-f)*u+(f-m-y+p)*h*u}function Xe(s,t,e,i,n=4){let r=0,o=.5,a=0;for(let l=0;l<n;l++)r+=gd(s,t,e<<l,i+l*31)*o,a+=o,o*=.5;return r/a}function zr(s,{repeat:t=!0}={}){let e=new Yi(s);return e.colorSpace=Ne,t&&(e.wrapS=e.wrapT=Ns),e.anisotropy=8,e.generateMipmaps=!0,e.minFilter=Ki,e}function cs(s,t=u_){let e=document.createElement("canvas");e.width=e.height=t;let i=e.getContext("2d"),n=i.createImageData(t,t),r=[0,0,0];for(let o=0;o<t;o++)for(let a=0;a<t;a++){s(a/t,o/t,r,a,o);let l=(o*t+a)*4;n.data[l]=r[0],n.data[l+1]=r[1],n.data[l+2]=r[2],n.data[l+3]=255}return i.putImageData(n,0,0),zr(e)}var kn=(s,t,e)=>{s[0]=t[0]*e,s[1]=t[1]*e,s[2]=t[2]*e},Bn=s=>Math.min(1,Math.max(0,s));function hh(s,t,e,i){return cs((n,r,o,a,l)=>{let c=ce(a,l,i)-.5,h=Xe(n,r,24,i+1,3)-.5,u=n*12%1,d=0;(u<.07||u>.13&&u<.16)&&(d=1);let f=Math.abs(n*12%1-.58),m=(r*18+f*1.6)%1;f<.24&&m<.13&&(d=Math.max(d,.65));let y=1+h*.16+c*.07;o[0]=(s[0]+(t[0]-s[0])*d)*y,o[1]=(s[1]+(t[1]-s[1])*d)*y,o[2]=(s[2]+(t[2]-s[2])*d)*y;let p=Bn((Xe(n,r,4,i+7,5)-.56)*7)*e,g=Bn((Xe(n,r*0+Xe(n,r,3,i+9)*.2,32,i+8,2)-.6)*5)*Bn(Xe(n,r,5,i+10)*2-.8)*e,S=Bn(p*.55+g*.45);o[0]*=1-S*.38,o[1]*=1-S*.47,o[2]*=1-S*.6})}function sl(s,t,e){return cs((i,n,r,o,a)=>{let l=ce(o>>1,a>>1,e)-.5,c=ce(o,a,e+3),h=Xe(i,n,48,e+1,3)-.5,u=Xe(i,n,5,e+2,4)-.5,d=1+l*.34+h*.4+u*.22;if(c>.975&&(d*=1.3),c<.03&&(d*=.66),kn(r,s,d),t){let f=Bn((Xe(i,n,4,e+5,5)-.5)*8);r[0]*=1-f*.5,r[1]*=1-f*.46,r[2]*=1-f*.52}})}function md(s,t,e){return cs((i,n,r,o,a)=>{let l=i*2%1,c=n*2%1,h=Math.min(l,1-l,c,1-c),u=1+(Xe(i,n,64,e,2)-.5)*.18+(ce(o,a,e)-.5)*.07;ce(o>>1,a>>1,e+4)>.955&&(u*=.76),h<.012?u=.6:h<.022&&(u*=1.12),kn(r,s,u);let d=Bn((Xe(i,n,3,e+6,5)-.55)*7)*t;r[0]*=1-d*.3,r[1]*=1-d*.45,r[2]*=1-d*.62})}function uh(s,t,e,i){return cs((n,r,o,a,l)=>{let c=n*e,h=r*e,u=c%1,d=h%1,f=Math.min(u,1-u,d,1-d),m=1+(ce(Math.floor(c),Math.floor(h),i)-.5)*.12;f<.025?kn(o,t,1+(ce(a,l,i)-.5)*.15):kn(o,s,m*(1+(Xe(n,r,12,i+2)-.5)*.1)*(f<.06?.93:1));let y=Bn((Xe(n,r,5,i+8,4)-.6)*6);kn(o,o,1-y*.18)})}function dh(s,t,e){return cs((i,n,r,o,a)=>{let l=1+(Xe(i,n,8,t,5)-.5)*.5+(ce(o,a,t)-.5)*.12;if(ce(o>>1,a>>1,t+1)>.985&&(l*=.65),e){let h=Math.floor(n*6),u=n*6%1,d=(i*3+h%2*.5)%1;(u<.03||d<.015)&&(l*=.68)}kn(r,s,l);let c=Bn((Xe(i,n,3,t+9,4)-.57)*6);kn(r,r,1-c*.28)})}function d_(s){return cs((t,e,i,n,r)=>{let o=1+(Xe(t,e,96,s,2)-.5)*.11+(Xe(t,e,4,s+2,4)-.5)*.12+(ce(n,r,s)-.5)*.05;Math.abs(t-.5)<.002&&(o*=.88),kn(i,[172,170,156],o)})}function f_(s){return cs((t,e,i,n,r)=>{let o=gd(t,e*.1+t*.03,80,s+3),a=218*(1+(Xe(t,e,10,s,4)-.5)*.36+(ce(n,r,s)-.5)*.08+(o-.5)*.1);i[0]=i[1]=i[2]=a},256)}function xd(){return{wallpaper:hh([190,170,88],[148,125,52],.22,101),wallpaperStain:hh([158,142,76],[122,106,48],.9,202),redpaper:hh([124,44,36],[86,26,22],.4,303),carpet:sl([138,116,60],!1,11),carpetBlue:sl([66,76,92],!1,12),carpetWet:sl([106,94,44],!0,13),carpetRed:sl([88,30,26],!1,14),ceiling:md([188,178,142],.05,21),ceilingStain:md([156,146,112],.6,22),tile:uh([186,208,200],[100,116,110],8,31),tileFloor:uh([132,170,168],[70,92,92],6,32),tileCeil:uh([188,202,196],[128,140,136],4,33),concrete:dh([128,120,106],41,!0),concreteFloor:dh([88,82,72],42,!1),concreteCeil:dh([86,78,66],43,!1),drywall:d_(51),grime:f_(61)}}function rl(s,{color:t="#2b1d10",seed:e=1}={}){let i=document.createElement("canvas");i.width=1024,i.height=256;let n=i.getContext("2d"),r=xi(e),o=96,a=()=>`${o}px "Ink Free", "Segoe Print", "Comic Sans MS", cursive`;for(n.font=a();n.measureText(s).width>960&&o>30;)o-=4,n.font=a();n.textBaseline="middle";let l=(1024-n.measureText(s).width)/2;for(let c of s){n.save();let h=n.measureText(c).width;n.translate(l+h/2,128+r.range(-9,9)),n.rotate(r.range(-.09,.09)),n.fillStyle=t;for(let u=0;u<3;u++)n.globalAlpha=.45,n.fillText(c,-h/2+r.range(-2,2),r.range(-2,2));n.restore(),l+=h}return zr(i,{repeat:!1})}function ol(s){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),i=xi(s.length*77+5);e.strokeStyle="#f4f1e4",e.lineCap="round";let n=(r,o,a,l)=>{for(let c=0;c<7;c++)e.globalAlpha=.32,e.lineWidth=i.range(2,6),e.beginPath(),e.moveTo(r+i.range(-4,4),o+i.range(-4,4)),e.quadraticCurveTo((r+a)/2+i.range(-7,7),(o+l)/2+i.range(-7,7),a+i.range(-4,4),l+i.range(-4,4)),e.stroke()};if(s==="left"||s==="right"){let r=s==="left"?-1:1;n(128-80*r,128,128+80*r,128),n(128+80*r,128,128+34*r,86),n(128+80*r,128,128+34*r,170)}else if(s==="up")n(128,208,128,48),n(128,48,86,94),n(128,48,170,94);else if(s==="tally"){for(let r=0;r<4;r++)n(62+r*42,66,58+r*42,190);n(36,170,220,88)}else if(s==="measure"){n(48,40,48,220);for(let r=0;r<10;r++)n(48,40+r*20,r%3===0?108:82,40+r*20);e.globalAlpha=.8,e.fillStyle="#f4f1e4",e.font='38px "Ink Free", "Segoe Print", cursive',e.fillText("you?",122,52)}else n(62,62,194,194),n(194,62,62,194);return zr(t,{repeat:!1})}function pn(s,t,e,i=256,n=128,r="bold 72px Arial"){let o=document.createElement("canvas");o.width=i,o.height=n;let a=o.getContext("2d");a.fillStyle=t,a.fillRect(0,0,i,n),a.fillStyle=e,a.font=r,a.textAlign="center",a.textBaseline="middle";let l=s.split(`
`);return l.forEach((c,h)=>a.fillText(c,i/2,n/2+(h-(l.length-1)/2)*(n/(l.length+.6)))),zr(o,{repeat:!1})}function _d(s){let t=document.createElement("canvas");t.width=128,t.height=176;let e=t.getContext("2d"),i=xi(s);e.fillStyle="#e9e1c4",e.fillRect(0,0,128,176),e.strokeStyle="#3a3226",e.lineWidth=1.5;for(let n=22;n<160;n+=10){e.beginPath();let r=12;e.moveTo(r,n);let o=i.range(70,116);for(;r<o;)r+=i.range(2,5),e.lineTo(r,n+i.range(-2.5,2));e.stroke()}return zr(t,{repeat:!1})}var tn=[.2,.11,.045],yd=[.2,.22,.2],Vr=[.018,.018,.02],vd=[.48,.43,.3],p_=[.36,.23,.11],m_=new Ke(1,1,1,12),Md=new ve,bd=new Mi,g_=new qi;function pe(s,t,e,i,n,r,o,a,l=0,c=0){bd.setFromEuler(g_.set(l,0,c)),Md.compose(new I(e,i,n),bd,new I(r,o,r)),s.mesh(t,m_,Md,a)}function Sd(s,t=0,e=0,i=0){for(let n of[-.2,.2])for(let r of[-.2,.2])s.box("paint",e+n-.025,t,i+r-.025,e+n+.025,t+.45,i+r+.025,tn);s.box("paint",e-.25,t+.45,i-.25,e+.25,t+.5,i+.25,tn);for(let n of[-.2,.2])s.box("paint",e+n-.025,t+.5,i-.245,e+n+.025,t+.98,i-.195,tn);s.box("paint",e-.23,t+.78,i-.25,e+.23,t+.95,i-.19,tn)}var x_={chair:s=>Sd(s),chairstack:(s,t,e)=>{for(let i=0;i<4;i++)Sd(s,i*.33,e.range(-.05,.05),e.range(-.05,.05))},box:(s,t,e)=>{let i=n=>p_.map(r=>r*n);s.box("paint",-.36,0,-.3,.06,.45,.2,i(e.range(.8,1.1))),s.box("paint",.08,0,-.18,.37,.32,.3,i(e.range(.8,1.1))),e.chance(.7)&&s.box("paint",-.3,.45,-.24,0,.78,.12,i(e.range(.8,1.15))),s.box("paint",-.19,.451,-.301,-.11,.456,.201,[.5,.4,.22])},locker:s=>{let t=[.16,.2,.19];s.box("metal",-.45,0,-.31,.45,2.05,.29,t);for(let e of[-.225,.225]){s.box("metal",e-.205,.07,.29,e+.205,1.98,.31,[.2,.25,.23]);for(let i=0;i<6;i++)s.box("flat",e-.13,1.62+i*.045,.31,e+.13,1.638+i*.045,.312,Vr),i<3&&s.box("flat",e-.13,.28+i*.045,.31,e+.13,.298+i*.045,.312,Vr);s.box("metal",e+.1,1.02,.31,e+.14,1.18,.34,[.5,.5,.46])}},vending:(s,t)=>{t.glow("vending",()=>pn(`ALMOND
WATER`,"#bfe9e4","#123c44",256,384,"bold 54px Arial"),.75),s.box("metal",-.5,0,-.37,.5,1.95,.35,[.07,.11,.14]),s.quad("glow:vending",[[-.42,.72,.352],[.2,.72,.352],[.2,1.82,.352],[-.42,1.82,.352]],[0,0,1]),s.box("flat",-.38,.28,.35,.16,.5,.36,Vr),s.box("metal",.28,.9,.35,.42,1.4,.37,[.3,.3,.28]),s.box("flat",.32,1.28,.37,.38,1.3,.372,Vr)},cabinet:(s,t,e)=>{s.box("metal",-.27,0,-.32,.27,1.35,.3,[.24,.23,.18]);let i=e.chance(.25)?e.int(0,2):-1;for(let n=0;n<3;n++){let r=.05+n*.43,o=n===i?.52:.315;s.box("metal",-.25,r,.29,.25,r+.4,o,[.28,.27,.21]),s.box("metal",-.08,r+.27,o,.08,r+.31,o+.025,[.55,.55,.5]),s.box("paint",-.06,r+.14,o,.06,r+.2,o+.004,[.7,.68,.55])}},desk:(s,t,e)=>{s.box("paint",-.75,.72,-.37,.75,.77,.37,vd),s.box("paint",-.73,0,-.35,-.68,.72,.33,yd),s.box("paint",.28,0,-.35,.73,.72,.33,yd);for(let i=0;i<3;i++)s.box("metal",.43,.14+i*.22,.33,.58,.17+i*.22,.345,[.5,.5,.46]);e.chance(.65)&&(s.box("paint",-.45,.77,-.3,.03,1.19,-.02,vd),e.chance(.12)?s.quad("screen",[[-.41,.83,-.017],[-.01,.83,-.017],[-.01,1.14,-.017],[-.41,1.14,-.017]],[0,0,1]):s.box("metal",-.41,.83,-.02,-.01,1.14,-.015,[.012,.018,.016]),s.box("paint",-.43,.77,.06,.02,.795,.23,[.34,.31,.22]));for(let i=e.int(0,4);i>0;i--){let n=e.range(.05,.45),r=e.range(-.25,.05),o=.771+i*.001;s.box("flat",n,o,r,n+.21,o+.001,r+.28,[.7,.68,.56])}e.chance(.4)&&pe(s,"paint",e.range(.55,.65),.82,.15,.045,.1,[.3,.06,.04])},wetsign:(s,t)=>{t.glow("wet",()=>pn(`CAUTION
WET FLOOR`,"#d9b400","#17120a",256,400,"bold 40px Arial"),.16),s.quad("glow:wet",[[-.16,0,.19],[.16,0,.19],[.14,.65,.01],[-.14,.65,.01]],[0,.26,.96]),s.quad("glow:wet",[[.16,0,-.19],[-.16,0,-.19],[-.14,.65,-.01],[.14,.65,-.01]],[0,.26,-.96])},lonedoor:s=>{let t=[.34,.28,.16];s.box("paint",-.57,0,-.1,-.48,2.2,.1,t),s.box("paint",.48,0,-.1,.57,2.2,.1,t),s.box("paint",-.57,2.11,-.1,.57,2.2,.1,t),s.box("paint",-.48,.01,-.03,.48,2.11,.03,tn);for(let e of[.25,1.25])s.box("paint",-.34,e,-.038,.34,e+.7,.038,[.17,.09,.036]);pe(s,"metal",.36,1.05,.065,.035,.07,[.6,.45,.15],Math.PI/2)},tv:s=>{s.box("paint",-.36,0,-.25,.36,.55,.25,tn.map(t=>t*.7)),s.box("paint",-.33,.56,-.26,.33,1.13,.22,Vr.map(t=>t*3)),s.quad("screen",[[-.27,.63,.222],[.15,.63,.222],[.15,1.06,.222],[-.27,1.06,.222]],[0,0,1]);for(let t of[.72,.86])pe(s,"metal",.24,t,.23,.035,.03,[.5,.5,.48],Math.PI/2)},phone:s=>{s.box("paint",-.3,.68,-.25,.3,.72,.25,tn);for(let e of[-.26,.22])s.box("paint",e,0,-.21,e+.04,.68,-.17,tn);for(let e of[-.26,.22])s.box("paint",e,0,.17,e+.04,.68,.21,tn);let t=[.34,.022,.016];s.box("metal",-.14,.72,-.1,.14,.79,.12,t),pe(s,"metal",0,.8,.03,.065,.02,[.62,.6,.5]),s.box("metal",-.17,.83,-.085,.17,.865,-.035,t);for(let e of[-.15,.15])s.box("metal",e-.04,.79,-.1,e+.04,.84,-.02,t)},plant:(s,t,e)=>{pe(s,"paint",0,.19,0,.19,.38,[.28,.11,.05]);for(let i=0;i<9;i++){let n=e.range(-.4,.4),r=e.range(-.4,.4),o=e.range(.4,.95);pe(s,"paint",-Math.sin(r)*o*.4,.38+o/2,Math.sin(n)*o*.4,.008,o,[.09,.065,.025],n,r)}},bucket:(s,t,e)=>{pe(s,"paint",0,.16,0,.17,.32,[.55,.4,.04]),pe(s,"flat",0,.322,0,.155,.004,[.03,.025,.012]),e.chance(.5)&&pe(s,"paint",.14,.62,0,.017,1.25,tn,0,-.24)},mattress:s=>{s.box("paint",-.47,0,-.95,.47,.17,.95,[.42,.39,.3]);for(let t=-3;t<=3;t++)s.box("flat",t*.12-.012,.171,-.95,t*.12+.012,.173,.95,[.12,.14,.18]);s.box("paint",-.3,.17,-.86,.3,.27,-.5,[.5,.47,.35])},puddle:(s,t,e)=>{let i=e.int(0,2);t.decal(`puddle${i}`,()=>__(i),1.4),s.quad(`decal:puddle${i}`,[[-.8,.006,.7],[.8,.006,.7],[.8,.006,-.7],[-.8,.006,-.7]],[0,1,0])},barrel:(s,t,e)=>{let i=e.pick([[.04,.1,.16],[.2,.07,.02],[.1,.11,.08]]);pe(s,"metal",0,.47,0,.3,.94,i);for(let n of[.06,.32,.64,.9])pe(s,"metal",0,n,0,.312,.028,i.map(r=>r*1.5))}};function __(s){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),i=xi(s*999+3);for(let r=0;r<14;r++){let o=i.range(70,186),a=i.range(70,186),l=i.range(25,62),c=e.createRadialGradient(o,a,0,o,a,l);c.addColorStop(0,"rgba(24,20,6,0.62)"),c.addColorStop(.75,"rgba(24,20,6,0.45)"),c.addColorStop(1,"rgba(24,20,6,0)"),e.fillStyle=c,e.fillRect(o-l,a-l,l*2,l*2)}let n=new Yi(t);return n.colorSpace=Ne,n}function Gr(s,t,e,i){x_[e](s,t,xi(i))}var y_=[[1,0],[0,1],[-1,0],[0,-1]],ri=class{constructor(){this.buckets=new Map,this.ox=0,this.oy=0,this.oz=0,this.c=1,this.s=0}frame(t=0,e=0,i=0,n=0){return this.ox=t,this.oy=e,this.oz=i,[this.c,this.s]=y_[n&3],this}bucket(t){let e=this.buckets.get(t);return e||(e={pos:[],nor:[],col:[],uv:[],light:[],idx:[],n:0},this.buckets.set(t,e)),e}tp(t){return[this.ox+t[0]*this.c+t[2]*this.s,this.oy+t[1],this.oz-t[0]*this.s+t[2]*this.c]}tn(t){return[t[0]*this.c+t[2]*this.s,t[1],-t[0]*this.s+t[2]*this.c]}quad(t,e,i,n=[1,1,1],r=[[0,0],[1,0],[1,1],[0,1]],o=null){let a=this.bucket(t),l=this.tn(i);for(let h=0;h<4;h++)a.pos.push(...this.tp(e[h])),a.nor.push(...l),a.col.push(...n),a.uv.push(...r[h]),o&&a.light.push(...o);let c=a.n;a.idx.push(c,c+1,c+2,c,c+2,c+3),a.n+=4}box(t,e,i,n,r,o,a,l=[1,1,1],c="",h=null){let u=f=>h&&h[f]||t,d=f=>!c.includes(f);d("px")&&this.quad(u("px"),[[r,i,a],[r,i,n],[r,o,n],[r,o,a]],[1,0,0],l),d("nx")&&this.quad(u("nx"),[[e,i,n],[e,i,a],[e,o,a],[e,o,n]],[-1,0,0],l),d("pz")&&this.quad(u("pz"),[[e,i,a],[r,i,a],[r,o,a],[e,o,a]],[0,0,1],l),d("nz")&&this.quad(u("nz"),[[r,i,n],[e,i,n],[e,o,n],[r,o,n]],[0,0,-1],l),d("py")&&this.quad(u("py"),[[e,o,a],[r,o,a],[r,o,n],[e,o,n]],[0,1,0],l),d("ny")&&this.quad(u("ny"),[[e,i,n],[r,i,n],[r,i,a],[e,i,a]],[0,-1,0],l)}mesh(t,e,i,n=[1,1,1]){let r=e.clone().applyMatrix4(i),o=this.bucket(t),a=r.attributes.position,l=r.attributes.normal,c=r.attributes.uv;for(let h=0;h<a.count;h++)o.pos.push(...this.tp([a.getX(h),a.getY(h),a.getZ(h)])),o.nor.push(...this.tn([l.getX(h),l.getY(h),l.getZ(h)])),o.col.push(...n),o.uv.push(c?c.getX(h):0,c?c.getY(h):0);if(r.index)for(let h=0;h<r.index.count;h++)o.idx.push(o.n+r.index.getX(h));else for(let h=0;h<a.count;h++)o.idx.push(o.n+h);o.n+=a.count,r.dispose()}build(t){let e=new Qe;for(let[i,n]of this.buckets){if(!n.n)continue;let r=new Ie;r.setAttribute("position",new $t(n.pos,3)),r.setAttribute("normal",new $t(n.nor,3)),r.setAttribute("color",new $t(n.col,3)),r.setAttribute("uv",new $t(n.uv,2)),n.light.length&&r.setAttribute("aLight",new $t(n.light,2)),r.setIndex(n.idx),r.computeBoundingSphere();let o=new Pe(r,t.get(i));i==="water"&&(o.renderOrder=2),o.matrixAutoUpdate=!1,e.add(o)}return e}};function oi(s){s.traverse(t=>{t.geometry&&t.geometry.dispose()}),s.removeFromParent()}var al=.2/2,v_=[[1,0],[-1,0],[0,1],[0,-1]],$s=s=>({x:-Math.sin(s),z:-Math.cos(s)});function Hr(s,t,e){let i=(s+.5)*3,n=(t+.5)*3;return e===0?{x:s*3+al,z:n,nx:1,nz:0}:e===1?{x:i,z:t*3+al,nx:0,nz:1}:e===2?{x:(s+1)*3-al,z:n,nx:-1,nz:0}:{x:i,z:(t+1)*3-al,nx:0,nz:-1}}function Wr(s,t,e,i,n){let r=fe(t),o=fe(e),a=Math.ceil(n/3),l=[];for(let c=o-a;c<=o+a;c++)for(let h=r-a;h<=r+a;h++){let u=Math.hypot((h+.5)*3-t,(c+.5)*3-e);if(u<i||u>n)continue;[s.west(h,c),s.north(h,c),s.west(h+1,c),s.north(h,c+1)].forEach((f,m)=>{f===Ht.WALL&&l.push({cx:h,cz:c,side:m,...Hr(h,c,m),roll:ce(h,c,m)})})}return l}function M_(s,t,e){return s.reserved.has(_e(t,e))?!0:!s.chunk(ie(t,8),ie(e,8)).props.some(i=>i.cx===t&&i.cz===e&&as(i.type).solid)}function Zs(s,t,{min:e,max:i,visible:n=null,minAngle:r=0,maxAngle:o=Math.PI,tries:a=260,clear:l=!1}){let c=$s(t.yaw);for(let h=0;h<a;h++){let u=Math.random()*Math.PI*2,d=e+Math.random()*(i-e),f=fe(t.x+Math.cos(u)*d),m=fe(t.z+Math.sin(u)*d),y=We(f),p=We(m),g=y-t.x,S=p-t.z,b=Math.hypot(g,S);if(b<e*.85||b>i*1.15)continue;let v=Math.acos(Math.max(-1,Math.min(1,(g*c.x+S*c.z)/(b||1))));if(!(v<r||v>o)&&!(l&&!M_(s,f,m))&&!(n!==null&&s.lineOfSight(t.x,t.z,y,p,1.9)!==n))return{x:y,z:p,cx:f,cz:m}}return null}function ll(s,t,e,i){let n=e-t.x,r=i-t.z,o=Math.hypot(n,r)||1,a=$s(t.yaw);return(n*a.x+r*a.z)/o<.35?!1:s.lineOfSight(t.x,t.z,e,i)}function wd(s,t,e,i,n,r=900){let o=fe(t),a=fe(e),l=fe(i),c=fe(n),h=(p,g)=>Math.abs(p-l)+Math.abs(g-c),u={x:o,z:a,g:0,f:h(o,a),parent:null},d=[u],f=new Map([[_e(o,a),0]]),m=u;for(let p=0;p<r&&d.length;p++){let g=0;for(let b=1;b<d.length;b++)d[b].f<d[g].f&&(g=b);let S=d.splice(g,1)[0];if(h(S.x,S.z)<h(m.x,m.z)&&(m=S),S.x===l&&S.z===c){m=S;break}for(let[b,v]of v_){if(s.edgeBetween(S.x,S.z,b,v)===Ht.WALL)continue;let T=S.x+b,E=S.z+v,C=S.g+1,x=_e(T,E);f.has(x)&&f.get(x)<=C||(f.set(x,C),d.push({x:T,z:E,g:C,f:C+h(T,E),parent:S}))}}let y=[];for(let p=m;p&&p.parent;p=p.parent)y.push({x:We(p.x),z:We(p.z)});return y.reverse()}var Oe=.2/2;function b_(s){let t=as(s.type),e=(s.rot&1?t.d:t.w)/2,i=(s.rot&1?t.w:t.d)/2;return{minX:s.x-e,maxX:s.x+e,minZ:s.z-i,maxZ:s.z+i}}function fh(s,t,e,i=1){let n=fe(t),r=fe(e),o=[];for(let a=ie(r-i,8);a<=ie(r+i,8);a++)for(let l=ie(n-i,8);l<=ie(n+i,8);l++)for(let c of s.chunk(l,a).props)Math.abs(c.cx-n)<=i&&Math.abs(c.cz-r)<=i&&!s.reserved.has(_e(c.cx,c.cz))&&o.push(c);return o}function Ed(s,t,e,i=[]){let n=[],r=fe(t),o=fe(e),a=(c,h,u,d)=>n.push({minX:c,minZ:h,maxX:u,maxZ:d}),l=3/2;for(let c=o-1;c<=o+2;c++)for(let h=r-1;h<=r+2;h++){let u=h*3,d=c*3,f=s.west(h,c),m=s.north(h,c);f===Ht.WALL?a(u-Oe,d-Oe,u+Oe,d+3+Oe):f===Ht.DOOR&&(a(u-Oe,d-Oe,u+Oe,d+l-1.3/2),a(u-Oe,d+l+1.3/2,u+Oe,d+3+Oe)),m===Ht.WALL?a(u-Oe,d-Oe,u+3+Oe,d+Oe):m===Ht.DOOR&&(a(u-Oe,d-Oe,u+l-1.3/2,d+Oe),a(u+l+1.3/2,d-Oe,u+3+Oe,d+Oe)),s.hasPillar(h,c)&&a(u-.32,d-.32,u+.32,d+.32)}for(let c of fh(s,t,e,1))as(c.type).solid&&n.push(b_(c));return n.push(...i),n}var cl=(s,t,e,i)=>({minX:s-e,maxX:s+e,minZ:t-i,maxZ:t+i}),Td=({x:s,z:t})=>cl(s,t,.34,.28),Ad=({x:s,z:t})=>cl(s,t,.3,.25),Cd=({x:s,z:t},e)=>e&1?cl(s,t,.14,.68):cl(s,t,.68,.14);var Jt=.2/2,Ks=[1,1,1],hs={wallpaper:[.2,.15,.05],wallpaperStain:[.09,.07,.03],redpaper:[.04,.012,.008],drywall:[.05,.055,.06],tile:[.12,.2,.2],concrete:[.08,.07,.05]};function Js(s,t,e,i,n,r,o=0,a=.016,l=Ks){let c=e.nz,h=-e.nx,u=e.x+e.nx*a,d=e.z+e.nz*a,f=Math.cos(o),m=Math.sin(o),y=(p,g)=>{let S=p*f-g*m,b=p*m+g*f;return[u+c*S,i+b,d+h*S]};s.quad(t,[y(-n/2,-r/2),y(n/2,-r/2),y(n/2,r/2),y(-n/2,r/2)],[e.nx,0,e.nz],l)}var ul=class{constructor(t,e,i,n){this.scene=t,this.gen=e,this.materials=i,this.lightField=n,this.loaded=new Map,this.collected=new Set,this.extraColliders=[]}update(t,e,i=1){let n=Math.floor(t/24),r=Math.floor(e/24),o=3;if(this.lastCenter!==_e(n,r)){this.lastCenter=_e(n,r);for(let l=-o;l<=o;l++)for(let c=-o;c<=o;c++)this.lightField.writeChunk(this.gen.chunk(n+c,r+l));for(let[l,c]of this.loaded)Math.max(Math.abs(c.chx-n),Math.abs(c.chz-r))>2&&(oi(c.group),this.loaded.delete(l));if(this.gen.cache.size>600)for(let[l,c]of this.gen.cache)Math.max(Math.abs(c.chx-n),Math.abs(c.chz-r))>8&&this.gen.cache.delete(l)}let a=[];for(let l=-2;l<=2;l++)for(let c=-2;c<=2;c++)this.loaded.has(_e(n+c,r+l))||a.push([n+c,r+l,c*c+l*l]);a.sort((l,c)=>l[2]-c[2]);for(let l=0;l<Math.min(i,a.length);l++)this.load(a[l][0],a[l][1]);return a.length}load(t,e){let i=this.gen.chunk(t,e),n=this.buildMesh(i),r=new Map;for(let o of i.items){if(this.collected.has(o.id))continue;let a=this.buildItem(o);n.add(a),r.set(o.id,a)}this.scene.add(n),this.loaded.set(_e(t,e),{chx:t,chz:e,group:n,items:r})}rebuild(t,e){let i=_e(t,e),n=this.loaded.get(i);n&&(oi(n.group),this.loaded.delete(i),this.load(t,e))}reserve(t,e){let i=_e(t,e);this.gen.reserved.has(i)||(this.gen.reserved.add(i),this.rebuild(ie(t,8),ie(e,8)))}clearArea(t,e,i){this.gen.addClearing(t,e,i);for(let n=ie(e-i-1,8);n<=ie(e+i+1,8);n++)for(let r=ie(t-i-1,8);r<=ie(t+i+1,8);r++)this.lightField.writeChunk(this.gen.chunk(r,n)),this.rebuild(r,n)}buildItem(t){let e=new ri().frame(t.x,0,t.z,0);if(t.type==="battery")for(let[i,n]of[[-.045,0],[.05,.03]])pe(e,"metal",i,.04,n,.038,.17,[.55,.36,.03],Math.PI/2),pe(e,"metal",i,.04,n+.092,.02,.016,[.6,.6,.55],Math.PI/2);else pe(e,"metal",0,.12,0,.055,.24,[.55,.68,.68]),pe(e,"paint",0,.12,0,.0565,.09,[.75,.68,.42]),pe(e,"metal",0,.27,0,.024,.065,[.62,.74,.74]),pe(e,"paint",0,.31,0,.027,.025,[.06,.2,.34]);return e.build(this.materials)}buildMesh(t){let{gen:e,materials:i}=this,n=new ri,r=kr[t.zone],o=t.chx*8,a=t.chz*8,l=xi(os(t.chx,t.chz,e.seed,40));for(let c=0;c<8;c++)for(let h=0;h<8;h++){let u=o+h,d=a+c,f=u*3,m=d*3,y=f+3,p=m+3;n.frame(),n.quad(r.floor,[[f,0,p],[y,0,p],[y,0,m],[f,0,m]],[0,1,0]),n.quad(r.ceil,[[f,3,m],[y,3,m],[y,3,p],[f,3,p]],[0,-1,0]),r.water&&n.quad("water",[[f,.055,p],[y,.055,p],[y,.055,m],[f,.055,m]],[0,1,0]);let g=t.west[c*8+h],S=t.north[c*8+h];g!==Ht.OPEN&&this.wall(n,!0,u,d,g,e.zoneAtCell(u-1,d),r,l),S!==Ht.OPEN&&this.wall(n,!1,u,d,S,e.zoneAtCell(u,d-1),r,l),this.post(n,u,d),e.hasPillar(u,d)&&this.pillar(n,u,d,r),Fe(u,2)===0&&Fe(d,2)===0?this.panel(n,u,d):l.chance(.025)&&this.vent(n,u,d,l),r.pipes&&this.pipes(n,u,d),l.chance(.0035)&&this.exitSign(n,u,d,l)}for(let c of t.props)e.reserved.has(_e(c.cx,c.cz))||(n.frame(c.x,0,c.z,c.rot),Gr(n,i,c.type,c.seed));n.frame();for(let c of t.writings){let h=`w:${c.text}`;i.decal(h,()=>rl(c.text,{seed:c.text.length*13})),Js(n,`decal:${h}`,Hr(c.cx,c.cz,c.side),c.h,2.2,.55,c.tilt,.017)}return n.build(i)}wall(t,e,i,n,r,o,a,l){let c=(e?i:n)*3,h=(e?n:i)*3+Jt,u=h+3-.2,d=a.wall,f=o.wall,m=e?{px:d,nx:f}:{pz:d,nz:f},y=(b,v,T,E,C)=>{let x=`py${T>0?"":"ny"}${C}`;e?t.box(d,c-Jt,T,b,c+Jt,E,v,Ks,x,m):t.box(d,b,T,c-Jt,v,E,c+Jt,Ks,x,m)},p=(b,v)=>{for(let[T,E]of[[1,d],[-1,f]]){let C=c+T*Jt,x=c+T*(Jt+.014),w=Math.min(C,x),R=Math.max(C,x),P=hs[E];e?t.box("paint",w,0,b,R,.11,v,P,"ny"):t.box("paint",b,0,w,v,.11,R,P,"ny")}},g=e?"nz":"nx",S=e?"pz":"px";if(r===Ht.WALL)y(h,u,0,3,g+S),p(h,u),l.chance(.09)&&this.outlet(t,e,c,h+l.range(.5,2.3),l.chance(.5)?1:-1,l);else{let b=(h+u)/2,v=b-1.3/2,T=b+1.3/2;y(h,v,0,3,g),y(T,u,0,3,S),y(v,T,2.3,3,g+S),p(h,v-.07),p(T+.07,u);let E=hs[d].map(x=>x*1.5),C=(x,w,R,P)=>{e?t.box("paint",c-Jt-.02,R,x,c+Jt+.02,P,w,E):t.box("paint",x,R,c-Jt-.02,w,P,c+Jt+.02,E)};C(v-.07,v+.005,0,2.3),C(T-.005,T+.07,0,2.3),C(v-.07,T+.07,2.3-.005,2.3+.08)}}post(t,e,i){let{gen:n}=this,r=n.west(e,i-1)!==Ht.OPEN,o=n.west(e,i)!==Ht.OPEN,a=n.north(e-1,i)!==Ht.OPEN,l=n.north(e,i)!==Ht.OPEN;if(!(r||o||a||l))return;let c=e*3,h=i*3,u=`py ny ${l?"px":""} ${a?"nx":""} ${o?"pz":""} ${r?"nz":""}`,d={px:n.zoneAtCell(e,o&&!r?i-1:i).wall,nx:n.zoneAtCell(e-1,o&&!r?i-1:i).wall,pz:n.zoneAtCell(l&&!a?e-1:e,i).wall,nz:n.zoneAtCell(l&&!a?e-1:e,i-1).wall};t.box(d.px,c-Jt,0,h-Jt,c+Jt,3,h+Jt,Ks,u,d);let f=.014;u.includes("px")||t.box("paint",c+Jt,0,h-Jt,c+Jt+f,.11,h+Jt,hs[d.px],"ny nx"),u.includes("nx")||t.box("paint",c-Jt-f,0,h-Jt,c-Jt,.11,h+Jt,hs[d.nx],"ny px"),u.includes("pz")||t.box("paint",c-Jt,0,h+Jt,c+Jt,.11,h+Jt+f,hs[d.pz],"ny nz"),u.includes("nz")||t.box("paint",c-Jt,0,h-Jt-f,c+Jt,.11,h-Jt,hs[d.nz],"ny pz")}pillar(t,e,i,n){let r=e*3,o=i*3;t.box(n.wall,r-.32,0,o-.32,r+.32,3,o+.32,Ks,"py ny"),t.box("paint",r-.335,0,o-.335,r+.335,.11,o+.335,hs[n.wall],"ny")}panel(t,e,i){let n=(e+.5)*3,r=(i+.5)*3,o=3-.012,a=.6,l=.3,c=[e/2,i/2];t.quad("panel",[[n-a,o,r-l],[n+a,o,r-l],[n+a,o,r+l],[n-a,o,r+l]],[0,-1,0],Ks,[[0,0],[1,0],[1,1],[0,1]],c);let h=[.3,.29,.22],u=3-.03;t.box("paint",n-a-.04,u,r-l-.04,n+a+.04,3,r-l,h,"py"),t.box("paint",n-a-.04,u,r+l,n+a+.04,3,r+l+.04,h,"py"),t.box("paint",n-a-.04,u,r-l,n-a,3,r+l,h,"py"),t.box("paint",n+a,u,r-l,n+a+.04,3,r+l,h,"py")}vent(t,e,i,n){let r=(e+.5)*3+n.range(-.6,.6),o=(i+.5)*3+n.range(-.6,.6);t.box("metal",r-.28,3-.018,o-.28,r+.28,3,o+.28,[.3,.29,.24],"py");for(let a=-2;a<=2;a++)t.box("flat",r-.22,3-.021,o+a*.09-.022,r+.22,3-.018,o+a*.09+.022,[.01,.01,.008],"py")}outlet(t,e,i,n,r,o){let a=i+r*Jt,l=i+r*(Jt+.008),c=Math.min(a,l),h=Math.max(a,l),u=o.chance(.82)?.32:1.25,d=[.62,.57,.4];e?t.box("paint",c,u,n-.05,h,u+.13,n+.05,d):t.box("paint",n-.05,u,c,n+.05,u+.13,h,d);for(let f of[.03,.082]){let m=i+r*(Jt+.008),y=i+r*(Jt+.01);e?t.box("flat",Math.min(m,y),u+f,n-.02,Math.max(m,y),u+f+.022,n+.02,[.02,.018,.012]):t.box("flat",n-.02,u+f,Math.min(m,y),n+.02,u+f+.022,Math.max(m,y),[.02,.018,.012])}}pipes(t,e,i){let n=(e+.5)*3,r=(i+.5)*3;Fe(i,3)===1&&(pe(t,"metal",n,3-.2,r+.95,.085,3,[.12,.08,.05],0,Math.PI/2),pe(t,"metal",n,3-.13,r+1.18,.045,3,[.2,.05,.03],0,Math.PI/2),pe(t,"metal",n+.6,3-.2,r+.95,.1,.09,[.18,.15,.11],0,Math.PI/2)),Fe(e,4)===2&&pe(t,"metal",n-.9,3-.09,r,.05,3,[.1,.12,.1],Math.PI/2)}exitSign(t,e,i,n){let r=n.pick(["\u2190 EXIT","EXIT \u2192","EXIT","TIXE"]),o=`exit:${r}`;this.materials.glow(o,()=>pn(r,"#0b3a1a","#b8ffd0",256,112,"bold 60px Arial"),.9);let a=(e+.5)*3,l=(i+.5)*3+.7;t.box("metal",a-.31,2.43,l-.035,a+.31,2.71,l+.035,[.1,.1,.09]);for(let c of[-.22,.22])t.box("metal",a+c-.008,2.71,l-.008,a+c+.008,3,l+.008,[.2,.2,.18]);t.quad(`glow:${o}`,[[a-.29,2.45,l+.037],[a+.29,2.45,l+.037],[a+.29,2.69,l+.037],[a-.29,2.69,l+.037]],[0,0,1]),t.quad(`glow:${o}`,[[a+.29,2.45,l-.037],[a-.29,2.45,l-.037],[a-.29,2.69,l-.037],[a+.29,2.69,l-.037]],[0,0,-1])}propsNear(t,e,i=1){return fh(this.gen,t,e,i)}itemsNear(t,e){let i=[],n=Math.floor(t/24),r=Math.floor(e/24);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++)for(let l of this.gen.chunk(n+a,r+o).items)!this.collected.has(l.id)&&Math.hypot(l.x-t,l.z-e)<3&&i.push(l);return i}collect(t){this.collected.add(t.id);for(let e of this.loaded.values()){let i=e.items.get(t.id);i&&(oi(i),e.items.delete(t.id))}}colliders(t,e){return Ed(this.gen,t,e,this.extraColliders)}wallFacesNear(t,e,i,n){return Wr(this.gen,t,e,i,n)}disposeAll(){for(let t of this.loaded.values())oi(t.group);this.loaded.clear(),this.lastCenter=null}};var dl=class{constructor(t){this.gen=t,this.lightData=new Float32Array(4096*4),this.lightTex=new es(this.lightData,64,64,si,mi),this.lightTex.minFilter=this.lightTex.magFilter=Re,this.lightTex.needsUpdate=!0,this.wallData=new Uint8Array(16384*4),this.wallTex=new es(this.wallData,128,128,si,ni),this.wallTex.minFilter=this.wallTex.magFilter=Re,this.wallTex.needsUpdate=!0,this.infos=new Map,this.dimmers=[],this.master=1,this.reduceFlashing=!1,this.time=0}writeChunk(t){for(let e=0;e<8;e++)for(let i=0;i<8;i++){let n=t.chx*8+i,r=t.chz*8+e,o=(Fe(r,128)*128+Fe(n,128))*4;this.wallData[o]=t.west[e*8+i],this.wallData[o+1]=t.north[e*8+i]}this.wallTex.needsUpdate=!0}info(t,e){let i=`${t},${e}`,n=this.infos.get(i);return n||(n=this.gen.lightInfo(t,e),this.infos.set(i,n)),n}dim({x:t,z:e,radius:i,level:n=0,duration:r=4,ramp:o=.05,flicker:a=!1,delay:l=0,tint:c=null}){let h={x:t,z:e,radius:i,level:n,ramp:o,flicker:a,tint:c,start:this.time+l,end:this.time+l+r};return this.dimmers.push(h),h}clearDimmers(){this.dimmers.length=0}intensity(t,e){let i=1;if(t.state==="dead")i=0;else if(t.state==="flicker"){let n=Math.sin(e*.7+t.phase)+Math.sin(e*1.9+t.phase*3.1);this.reduceFlashing?i=.72+.12*n*.5:n>.9&&(i=Math.sin(e*43+t.phase)*Math.sin(e*27.3+t.phase*2)>0?1:.12)}return i}update(t,e,i){this.time=t,this.dimmers=this.dimmers.filter(l=>t<l.end);let n=72,r=Math.ceil(n/6),o=Math.floor(e/6),a=Math.floor(i/6);for(let l=a-r;l<=a+r;l++)for(let c=o-r;c<=o+r;c++){let h=this.info(c,l),u=this.intensity(h,t)*h.power*this.master,d=h.color[0],f=h.color[1],m=h.color[2];for(let p of this.dimmers){if(t<p.start||Math.hypot(h.x-p.x,h.z-p.z)>p.radius)continue;let S=Math.min(1,(t-p.start)/p.ramp),b=Math.min(1,(p.end-t)/.4),v=Math.min(S,b);p.flicker&&!this.reduceFlashing&&v>.05&&(v*=Math.sin(t*37+h.phase)*Math.sin(t*23+h.phase*5)>-.2?1:.2),p.tint?(d+=(p.tint[0]-d)*v,f+=(p.tint[1]-f)*v,m+=(p.tint[2]-m)*v):u*=1+(p.level-1)*v}let y=(Fe(l,64)*64+Fe(c,64))*4;this.lightData[y]=d*u,this.lightData[y+1]=f*u,this.lightData[y+2]=m*u,this.lightData[y+3]=u}this.lightTex.needsUpdate=!0,this.infos.size>6e3&&this.infos.clear()}brightness(t,e){return this.lightData[(Fe(e,64)*64+Fe(t,64))*4+3]}levelAt(t,e){let i=Math.round((t-3/2)/6),n=Math.round((e-3/2)/6),r=0;for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){let l=this.info(i+a,n+o),c=Math.hypot(l.x-t,l.z-e);if(c>8)continue;let h=this.brightness(i+a,n+o);h<=.01||this.gen.lineOfSight(t,e,l.x,l.z,2.6)&&(r+=h*(1-c/8)/(1+c*c*.06))}return Math.min(1,r*1.4)}dispose(){this.lightTex.dispose(),this.wallTex.dispose()}};var us=s=>s.toFixed(5),Xr=`
#define CELL ${us(3)}
#define ROOM_H ${us(3)}
#define HALF_T ${us(.2/2)}
#define DOOR_HALF ${us(1.3/2/3)}
#define DOOR_TOP ${us(2.3)}
#define SPACING ${us(6)}
#define L_RADIUS ${us(8.9)}
#define WALL_MASK ${127}
#define LIGHT_MASK ${63}
uniform highp sampler2D uLightTex;
uniform highp sampler2D uWallTex;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform float uTime;

vec3 applyFog(vec3 col, vec3 wp) {
  float d = length(wp - cameraPosition);
  float k = 1.0 - exp(-pow(d * uFogDensity, 1.7));
  return mix(col, uFogColor, k);
}
`,Rd=`
uniform vec3 uFlashPos;
uniform vec3 uFlashDir;
uniform float uFlashPower;
uniform int uShadows;
uniform vec3 uMatePos[3];
uniform vec3 uMateDir[3];
uniform float uMatePower[3];

int wallType(ivec2 c, bool vert) {
  vec2 t = texelFetch(uWallTex, c & WALL_MASK, 0).rg;
  return int((vert ? t.r : t.g) * 255.0 + 0.5);
}

// How much of the ray an edge blocks, with a soft rim near wall ends.
float edgeCover(ivec2 c, bool vert, float along, float soft, float rayY) {
  int ty = wallType(c, vert);
  float a = 0.0;
  if (ty == 1) a = 1.0;
  else if (ty == 2) a = rayY > DOOR_TOP ? 1.0 : smoothstep(DOOR_HALF - soft, DOOR_HALF + soft, abs(along - 0.5));
  float e = min(along, 1.0 - along);
  if (e < soft) {
    ivec2 axis = vert ? ivec2(0, 1) : ivec2(1, 0);
    ivec2 nc = along < 0.5 ? c - axis : c + axis;
    float b = wallType(nc, vert) == 0 ? 0.0 : 1.0;
    a = mix(b, a, 0.5 + 0.5 * e / soft);
  }
  return a;
}

float lightVisibility(vec3 p, vec3 l) {
  vec2 o = p.xz / CELL;
  vec2 d = l.xz / CELL - o;
  ivec2 cell = ivec2(floor(o));
  ivec2 stp = ivec2(d.x > 0.0 ? 1 : -1, d.y > 0.0 ? 1 : -1);
  vec2 inv = 1.0 / max(abs(d), vec2(1e-5));
  vec2 frac = o - floor(o);
  vec2 tMax = vec2(d.x > 0.0 ? 1.0 - frac.x : frac.x, d.y > 0.0 ? 1.0 - frac.y : frac.y) * inv;
  float vis = 1.0;
  for (int i = 0; i < 8; i++) {
    float s = min(tMax.x, tMax.y);
    if (s >= 1.0) break;
    float soft = 0.012 + 0.15 * s;
    float rayY = mix(p.y, l.y, s);
    if (tMax.x < tMax.y) {
      ivec2 ec = ivec2(stp.x > 0 ? cell.x + 1 : cell.x, cell.y);
      float along = clamp(o.y + d.y * s - float(cell.y), 0.0, 1.0);
      vis *= 1.0 - edgeCover(ec, true, along, soft, rayY);
      cell.x += stp.x;
      tMax.x += inv.x;
    } else {
      ivec2 ec = ivec2(cell.x, stp.y > 0 ? cell.y + 1 : cell.y);
      float along = clamp(o.x + d.x * s - float(cell.x), 0.0, 1.0);
      vis *= 1.0 - edgeCover(ec, false, along, soft, rayY);
      cell.y += stp.y;
      tMax.y += inv.y;
    }
    if (vis < 0.02) return 0.0;
  }
  return vis;
}

float aoEdge(int ty, float dist, float along) {
  if (ty == 0) return 1.0;
  if (ty == 2 && abs(along - 0.5) < DOOR_HALF) return 1.0;
  return mix(0.46, 1.0, smoothstep(0.0, 0.62, dist));
}

// Cheap ambient occlusion read straight from the wall grid.
float ambientOcclusion(vec3 p, vec3 n) {
  vec3 q = p + n * 0.05;
  ivec2 c = ivec2(floor(q.xz / CELL));
  vec2 fr = q.xz / CELL - floor(q.xz / CELL);
  float ao = 1.0;
  if (abs(n.y) > 0.6) {
    ao *= aoEdge(wallType(c, true), fr.x * CELL - HALF_T, fr.y);
    ao *= aoEdge(wallType(c + ivec2(1, 0), true), (1.0 - fr.x) * CELL - HALF_T, fr.y);
    ao *= aoEdge(wallType(c, false), fr.y * CELL - HALF_T, fr.x);
    ao *= aoEdge(wallType(c + ivec2(0, 1), false), (1.0 - fr.y) * CELL - HALF_T, fr.x);
  } else {
    ao *= mix(0.55, 1.0, smoothstep(0.0, 0.5, p.y));
    ao *= mix(0.68, 1.0, smoothstep(0.0, 0.4, ROOM_H - p.y));
    if (abs(n.x) > 0.6) {
      ao *= aoEdge(wallType(c, false), fr.y * CELL - HALF_T, 0.0);
      ao *= aoEdge(wallType(c + ivec2(0, 1), false), (1.0 - fr.y) * CELL - HALF_T, 0.0);
    } else {
      ao *= aoEdge(wallType(c, true), fr.x * CELL - HALF_T, 0.0);
      ao *= aoEdge(wallType(c + ivec2(1, 0), true), (1.0 - fr.x) * CELL - HALF_T, 0.0);
    }
  }
  return ao;
}

void shadeSurface(vec3 wp, vec3 n, float gloss, out vec3 diffuse, out vec3 specular) {
  vec3 p = wp + n * 0.035;
  p.y = clamp(p.y, 0.02, ROOM_H - 0.02);
  ivec2 base = ivec2(floor((p.xz - CELL * 0.5) / SPACING + 0.5));
  float wrap = n.y < -0.6 ? 0.9 : 0.3;
  vec3 direct = vec3(0.0);
  vec3 ambient = vec3(0.0);
  vec3 spec = vec3(0.0);
  vec3 view = normalize(cameraPosition - wp);
  vec3 refl = reflect(-view, n);
  for (int dz = -1; dz <= 1; dz++) {
    for (int dx = -1; dx <= 1; dx++) {
      ivec2 li = base + ivec2(dx, dz);
      vec3 lc = texelFetch(uLightTex, li & LIGHT_MASK, 0).rgb;
      if (lc.r + lc.g + lc.b < 0.01) continue;
      vec3 lp = vec3(float(li.x) * SPACING + CELL * 0.5, ROOM_H - 0.06, float(li.y) * SPACING + CELL * 0.5);
      vec3 L = lp - p;
      float d2 = dot(L, L);
      float dist = sqrt(d2);
      float h = clamp(1.0 - dot(L.xz, L.xz) / (L_RADIUS * L_RADIUS), 0.0, 1.0);
      ambient += lc * h * h;
      float win = clamp(1.0 - pow(dist / L_RADIUS, 4.0), 0.0, 1.0);
      if (win <= 0.0) continue;
      vec3 dir = L / dist;
      float ndl = clamp((dot(n, dir) + wrap) / (1.0 + wrap), 0.0, 1.0);
      float atten = win * win / (1.0 + 0.19 * d2);
      float e = atten * ndl;
      if (e < 0.0025) continue;
      float vis = uShadows == 1 ? lightVisibility(p, lp) : 1.0;
      direct += lc * e * vis;
      if (gloss > 0.0) spec += lc * pow(max(dot(refl, dir), 0.0), 60.0) * vis * win * gloss;
    }
  }
  float ao = ambientOcclusion(wp, n);
  diffuse = (direct * 1.72 + ambient * 0.07) * ao + vec3(0.0022, 0.002, 0.0016);
  specular = spec * 0.55;

  if (uFlashPower > 0.001) {
    vec3 L = uFlashPos - wp;
    float dist = length(L);
    vec3 dir = L / max(dist, 0.001);
    float ca = dot(-dir, uFlashDir);
    float cone = smoothstep(0.86, 0.95, ca) * 0.8 + smoothstep(0.72, 0.97, ca) * 0.2;
    cone *= 1.0 - 0.16 * smoothstep(0.975, 0.99, ca) * (1.0 - smoothstep(0.99, 0.998, ca));
    float atten = uFlashPower / (1.0 + 0.055 * dist * dist) * (1.0 - smoothstep(12.0, 24.0, dist));
    vec3 beam = vec3(1.0, 0.95, 0.84) * cone * atten;
    diffuse += beam * (max(dot(n, dir), 0.0) * 0.85 + 0.15) * 2.1;
    if (gloss > 0.0) specular += beam * pow(max(dot(refl, dir), 0.0), 50.0) * gloss;
  }

  // Other people's torches. Unlike yours, you can see their shadows.
  for (int i = 0; i < 3; i++) {
    if (uMatePower[i] <= 0.001) continue;
    vec3 L = uMatePos[i] - wp;
    float dist = length(L);
    if (dist > 14.0) continue;
    vec3 dir = L / max(dist, 0.001);
    float ca = dot(-dir, uMateDir[i]);
    float cone = smoothstep(0.84, 0.95, ca) * 0.85 + smoothstep(0.7, 0.97, ca) * 0.15;
    if (cone <= 0.001) continue;
    float atten = uMatePower[i] / (1.0 + 0.055 * dist * dist) * (1.0 - smoothstep(9.0, 14.0, dist));
    float vis = uShadows == 1 ? lightVisibility(p, uMatePos[i]) : 1.0;
    diffuse += vec3(1.0, 0.95, 0.84) * cone * atten * vis * (max(dot(n, dir), 0.0) * 0.85 + 0.15) * 2.1;
  }
}
`,fl=`
attribute vec3 color;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vColor;
varying vec2 vUv;
varying vec3 vLocal;
void main() {
  vLocal = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vNormal = mat3(modelMatrix) * normal;
  vColor = color;
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,w_=`
${Xr}
${Rd}
uniform sampler2D uMap;
uniform float uScale;
uniform float uGloss;
uniform float uBump;
// Switches for teammates. They are uniforms, not defines, because every extra
// variant of this shader froze the game for over a second while it compiled.
uniform float uActor;
uniform float uRetro;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vColor;
varying vec2 vUv;
varying vec3 vLocal;

float h21(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 fr = fract(p);
  fr = fr * fr * (3.0 - 2.0 * fr);
  return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), fr.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), fr.x), fr.y);
}

void main() {
  vec3 n = normalize(vNormal);
  if (!gl_FrontFacing) n = -n;
  #ifdef DECAL
    vec4 tex = texture2D(uMap, vUv);
    if (tex.a < 0.03) discard;
  #else
    vec2 uvw = abs(n.y) > 0.6 ? vWorld.xz : (abs(n.x) > abs(n.z) ? vWorld.zy : vWorld.xy);
    vec4 tex = texture2D(uMap, uvw / uScale);
  #endif
  vec3 albedo = tex.rgb * vColor;

  if (uActor > 0.5) {
    // People move, so their grain is pinned to the body instead of the world.
    #ifndef DECAL
      albedo = vColor * 0.9;
    #endif
    float nearby = 1.0 - smoothstep(2.0, 7.0, length(vWorld - cameraPosition));
    float weave = vnoise(vLocal.xy * 240.0 + vLocal.z * 170.0) - 0.5;
    float wear = vnoise(vLocal.xy * 17.0 + vLocal.z * 23.0) - 0.5;
    albedo *= 1.0 + weave * 0.16 * nearby + wear * 0.22;
  } else {
    // Large, never-repeating water damage so the tiling does not show.
    vec2 gp = abs(n.y) > 0.6 ? vWorld.xz : vec2(vWorld.x + vWorld.z, vWorld.y * 1.6);
    float blotch = vnoise(gp * 0.55) * 0.62 + vnoise(gp * 1.9 + 17.0) * 0.28 + vnoise(gp * 6.3) * 0.1;
    float damp = smoothstep(0.56, 0.78, blotch);
    albedo *= mix(vec3(1.0), vec3(0.72, 0.64, 0.5), damp * 0.7);
    albedo *= 0.93 + 0.14 * vnoise(gp * 0.17 + 5.0);
  }

  // Fake relief: treat the painted texture's brightness as height.
  if (uBump > 0.0) {
    float hgt = dot(tex.rgb, vec3(0.33));
    vec3 dpx = dFdx(vWorld);
    vec3 dpy = dFdy(vWorld);
    vec3 r1 = cross(dpy, n);
    vec3 r2 = cross(n, dpx);
    float det = dot(dpx, r1);
    vec3 grad = sign(det) * (dFdx(hgt) * r1 + dFdy(hgt) * r2);
    float fade = 1.0 - smoothstep(3.0, 9.0, length(vWorld - cameraPosition));
    n = normalize(abs(det) * n - grad * uBump * fade);
  }

  vec3 diffuse;
  vec3 specular;
  shadeSurface(vWorld, n, uGloss, diffuse, specular);
  float gl = uGloss > 0.3 ? 1.0 : 0.6;
  vec3 col = albedo * diffuse + specular * gl;
  // Reflective tape throws your own torch straight back at you.
  if (uRetro > 0.0 && uFlashPower > 0.001) {
    vec3 toTorch = uFlashPos - vWorld;
    float range = length(toTorch);
    float beam = smoothstep(0.8, 0.96, dot(-toTorch / max(range, 0.001), uFlashDir));
    col += vec3(0.8, 0.84, 0.78) * beam * uRetro * uFlashPower * (1.0 - smoothstep(14.0, 26.0, range));
  }
  col = applyFog(col, vWorld);
  #ifdef DECAL
    gl_FragColor = vec4(col, tex.a);
  #else
    gl_FragColor = vec4(col, 1.0);
  #endif
}
`,E_=`
attribute vec2 aLight;
varying vec3 vWorld;
varying vec2 vUv;
flat varying ivec2 vLight;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vUv = uv;
  vLight = ivec2(floor(aLight + 0.5));
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,T_=`
${Xr}
varying vec3 vWorld;
varying vec2 vUv;
flat varying ivec2 vLight;
void main() {
  vec3 lc = texelFetch(uLightTex, vLight & LIGHT_MASK, 0).rgb;
  vec2 g = fract(vUv * vec2(22.0, 11.0));
  float prism = 0.9 + 0.1 * smoothstep(0.0, 0.25, min(g.x, g.y));
  float tube = 0.82 + 0.3 * pow(abs(sin(vUv.y * 6.2831853)), 3.0);
  float rim = smoothstep(0.0, 0.03, min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y)) );
  vec3 col = lc * 3.1 * prism * tube * rim + vec3(0.012, 0.012, 0.01);
  float d = length(vWorld - cameraPosition);
  float k = 1.0 - exp(-pow(d * uFogDensity * 0.62, 1.7));
  gl_FragColor = vec4(mix(col, uFogColor, k), 1.0);
}
`,A_=`
${Xr}
uniform float uBright;
varying vec3 vWorld;
varying vec2 vUv;
float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec2 px = floor(vUv * vec2(90.0, 64.0));
  float nz = h(px + floor(uTime * 24.0) * 7.13);
  float roll = 0.75 + 0.25 * sin(vUv.y * 9.0 - uTime * 5.0);
  float scan = 0.8 + 0.2 * sin(vUv.y * 400.0);
  vec3 col = vec3(0.55, 0.62, 0.7) * nz * roll * scan * uBright;
  gl_FragColor = vec4(applyFog(col, vWorld), 1.0);
}
`,C_=`
${Xr}
uniform sampler2D uMap;
uniform float uBright;
varying vec3 vWorld;
varying vec3 vColor;
varying vec2 vUv;
void main() {
  vec4 tex = texture2D(uMap, vUv);
  gl_FragColor = vec4(applyFog(tex.rgb * vColor * uBright, vWorld), 1.0);
}
`,R_=`
${Xr}
${Rd}
varying vec3 vWorld;
vec2 rip(vec2 p, float t) {
  return vec2(
    sin(p.x * 3.1 + t * 1.1) + sin(p.x * 1.7 + p.y * 2.3 - t * 0.8) + 0.5 * sin(p.y * 6.1 + t * 1.7),
    sin(p.y * 2.7 - t * 0.9) + sin(p.x * 2.1 - p.y * 1.3 + t * 1.2) + 0.5 * sin(p.x * 5.3 - t * 1.5));
}
void main() {
  vec2 r = rip(vWorld.xz, uTime) * 0.012;
  vec3 n = normalize(vec3(r.x, 1.0, r.y));
  vec3 diffuse;
  vec3 specular;
  shadeSurface(vWorld, n, 1.6, diffuse, specular);
  vec3 view = normalize(cameraPosition - vWorld);
  float fres = pow(1.0 - max(dot(view, n), 0.0), 4.0);
  vec3 col = vec3(0.02, 0.09, 0.09) * diffuse + specular + vec3(0.06, 0.12, 0.12) * fres * diffuse;
  gl_FragColor = vec4(applyFog(col, vWorld), 0.34 + fres * 0.45);
}
`,pl=class{constructor(t,e){this.textures=t,this.shared={uLightTex:{value:e.lightTex},uWallTex:{value:e.wallTex},uFogColor:{value:new Xt(.05,.043,.016)},uFogDensity:{value:.04},uTime:{value:0},uFlashPos:{value:new I},uFlashDir:{value:new I(0,0,-1)},uFlashPower:{value:0},uShadows:{value:1},uMatePos:{value:[new I,new I,new I]},uMateDir:{value:[new I(0,0,-1),new I(0,0,-1),new I(0,0,-1)]},uMatePower:{value:[0,0,0]}};let i=t,n=(o,a,l=0,c=.02)=>this.surface(o,a,l,c);this.list={wallpaper:n(i.wallpaper,1.6,0,.012),wallpaperStain:n(i.wallpaperStain,1.6,.04,.014),redpaper:n(i.redpaper,1.6,0,.012),carpet:n(i.carpet,1.35,0,.03),carpetBlue:n(i.carpetBlue,1.35,0,.028),carpetWet:n(i.carpetWet,1.5,.35,.02),carpetRed:n(i.carpetRed,1.35,0,.03),ceiling:n(i.ceiling,1.2,0,.018),ceilingStain:n(i.ceilingStain,1.2,0,.018),tile:n(i.tile,1.5,.5,.01),tileFloor:n(i.tileFloor,1.5,.7,.01),tileCeil:n(i.tileCeil,1.5,.1,.01),concrete:n(i.concrete,2.4,0,.03),concreteFloor:n(i.concreteFloor,2.6,.14,.025),concreteCeil:n(i.concreteCeil,2.6,0,.025),drywall:n(i.drywall,2,0,.008),paint:n(i.grime,.9,.06,.006),metal:n(i.grime,1.1,.4,.004),flat:n(i.grime,40,0,0)};let r=(o,a=0)=>{let l=this.surface(i.grime,1,o,0);return l.uniforms.uActor.value=1,l.uniforms.uRetro.value=a,l};this.list.actor=r(0),this.list.actorGloss=r(.55),this.list.actorRetro=r(.25,1),this.list.panel=new Le({uniforms:{...this.shared},vertexShader:E_,fragmentShader:T_}),this.list.screen=new Le({uniforms:{...this.shared,uBright:{value:.8}},vertexShader:fl,fragmentShader:A_}),this.list.water=new Le({uniforms:{...this.shared},vertexShader:fl,fragmentShader:R_,transparent:!0,depthWrite:!1}),this.decals=new Map,this.glows=new Map}surface(t,e,i=0,n=0,r={}){return new Le({uniforms:{...this.shared,uMap:{value:t},uScale:{value:e},uGloss:{value:i},uBump:{value:n},uActor:{value:0},uRetro:{value:0}},vertexShader:fl,fragmentShader:w_,...r})}decal(t,e,i=0){let n=this.decals.get(t);return n||(n=this.surface(e(),1,i,0,{defines:{DECAL:1},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),this.decals.set(t,n)),this.list[`decal:${t}`]=n,n}actorDecal(t,e){let i=`patch:${t}`;return this.list[i]||(this.list[i]=this.surface(e(),1,0,0,{defines:{DECAL:1},transparent:!0}),this.list[i].uniforms.uActor.value=1),this.list[i]}glow(t,e,i=1){let n=this.glows.get(t);return n||(n=new Le({uniforms:{...this.shared,uMap:{value:e()},uBright:{value:i}},vertexShader:fl,fragmentShader:C_}),this.glows.set(t,n)),this.list[`glow:${t}`]=n,n}get(t){return this.list[t]}};var I_=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,P_=`
uniform sampler2D uTex;
uniform vec2 uStep;
varying vec2 vUv;
void main() {
  vec3 c = vec3(0.0);
  c += texture2D(uTex, vUv + uStep * vec2(-1.0, -1.0)).rgb;
  c += texture2D(uTex, vUv + uStep * vec2(1.0, -1.0)).rgb;
  c += texture2D(uTex, vUv + uStep * vec2(-1.0, 1.0)).rgb;
  c += texture2D(uTex, vUv + uStep * vec2(1.0, 1.0)).rgb;
  c *= 0.25;
  float l = max(c.r, max(c.g, c.b));
  gl_FragColor = vec4(c * smoothstep(0.65, 1.7, l), 1.0);
}
`,L_=`
uniform sampler2D uTex;
uniform vec2 uStep;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(uTex, vUv).rgb * 0.227;
  c += (texture2D(uTex, vUv + uStep * 1.385).rgb + texture2D(uTex, vUv - uStep * 1.385).rgb) * 0.316;
  c += (texture2D(uTex, vUv + uStep * 3.23).rgb + texture2D(uTex, vUv - uStep * 3.23).rgb) * 0.0705;
  gl_FragColor = vec4(c, 1.0);
}
`,D_=`
uniform sampler2D uTex;
uniform sampler2D uBloom;
uniform vec2 uRes;
uniform float uTime;
uniform float uVhs;
uniform float uFear;
uniform float uGlitch;
uniform float uFade;
uniform float uFlash;
uniform float uExposure;
uniform float uGamma;
uniform float uBlink;
varying vec2 vUv;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

vec3 aces(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

void main() {
  vec2 uv = vUv;
  vec2 cc = uv - 0.5;
  // Wide-angle camcorder lens.
  uv = 0.5 + cc * (1.0 + 0.045 * uVhs * dot(cc, cc)) * (1.0 - 0.012 * uVhs);

  // Slow breathing of the walls when composure slips.
  uv += vec2(sin(uv.y * 9.0 + uTime * 1.3), cos(uv.x * 7.0 + uTime * 1.1)) * 0.0028 * uFear * uFear;

  float line = floor(uv.y * 240.0);
  float jitter = (hash(vec2(line, floor(uTime * 30.0))) - 0.5);
  uv.x += jitter * 0.0006 * uVhs;
  float band = step(0.93, hash(vec2(floor(uv.y * 18.0), floor(uTime * 14.0))));
  uv.x += band * uGlitch * (hash(vec2(line, uTime)) - 0.5) * 0.11;
  // A tracking bar that drifts up the picture.
  float track = smoothstep(0.045, 0.0, abs(fract(uv.y - uTime * 0.055) - 0.5));
  uv.x += track * jitter * (0.0025 * uVhs + 0.03 * uGlitch);

  float spread = (0.0006 + 0.0011 * uVhs + 0.006 * uFear * uFear + 0.016 * uGlitch) * (0.35 + dot(cc, cc) * 2.4);
  vec3 col;
  col.r = texture2D(uTex, uv + vec2(spread, 0.0)).r;
  col.g = texture2D(uTex, uv).g;
  col.b = texture2D(uTex, uv - vec2(spread, 0.0)).b;

  // Horizontal chroma smear.
  vec3 smear = (texture2D(uTex, uv + vec2(2.5 / uRes.x, 0.0)).rgb + texture2D(uTex, uv - vec2(3.5 / uRes.x, 0.0)).rgb) * 0.5;
  col = mix(col, smear, 0.28 * uVhs);

  col += texture2D(uBloom, uv).rgb * 0.5;
  col *= uExposure;
  col = aces(col);

  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(col, vec3(lum), 0.08 * uVhs + 0.55 * uFear * uFear);
  // Lifted, slightly green blacks like worn tape.
  col = col * (1.0 - 0.014 * uVhs) + vec3(0.008, 0.011, 0.007) * uVhs;

  col = pow(col, vec3(1.0 / (2.2 * uGamma)));

  float vig = smoothstep(0.98, 0.25 - 0.13 * uFear, length(cc * vec2(1.0, 0.92)) * (1.0 + uFear * 0.18));
  col *= mix(1.0, vig, 0.8);

  vec2 gp = floor(vUv * uRes / 1.6);
  float grain = hash(gp + fract(uTime * 7.31) * 311.7) - 0.5;
  col += grain * (0.028 + 0.055 * uVhs * (1.0 - lum) + 0.1 * uGlitch + 0.05 * uFear);
  col *= 1.0 - 0.05 * uVhs * (0.5 + 0.5 * sin(vUv.y * uRes.y * 2.094));
  col += track * 0.022 * uVhs * hash(gp.yx + uTime);
  col += band * uGlitch * 0.12 * hash(gp + 3.0);

  col = mix(col, vec3(0.86, 0.82, 0.68), uFlash);
  // Eyelids for waking up.
  float lid = smoothstep(uBlink * 0.62, uBlink * 0.62 - 0.14, abs(cc.y) + cc.x * cc.x * 0.35);
  col *= uBlink >= 0.999 ? 1.0 : lid;
  col *= 1.0 - uFade;
  gl_FragColor = vec4(col, 1.0);
}
`,ml=class{constructor(t){this.renderer=t,this.camera=new is(-1,1,1,-1,0,1),this.scene=new Qn,this.quad=new Pe(new hn(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad);let e=(n=0,r=!1)=>new ei(4,4,{type:Ti,depthBuffer:r,samples:n,minFilter:Ue,magFilter:Ue});this.target=e(4,!0),this.bloomA=e(),this.bloomB=e();let i=(n,r)=>new Le({vertexShader:I_,fragmentShader:n,uniforms:r,depthTest:!1,depthWrite:!1});this.bright=i(P_,{uTex:{value:null},uStep:{value:new wt}}),this.blur=i(L_,{uTex:{value:null},uStep:{value:new wt}}),this.u={uTex:{value:this.target.texture},uBloom:{value:this.bloomA.texture},uRes:{value:new wt},uTime:{value:0},uVhs:{value:1},uFear:{value:0},uGlitch:{value:0},uFade:{value:0},uFlash:{value:0},uExposure:{value:1.12},uGamma:{value:1},uBlink:{value:1}},this.final=i(D_,this.u)}setSize(t,e,i){let n=Math.max(2,Math.floor(t*i)),r=Math.max(2,Math.floor(e*i));this.target.setSize(n,r),this.bloomA.setSize(n>>2||1,r>>2||1),this.bloomB.setSize(n>>2||1,r>>2||1),this.u.uRes.value.set(t,e)}pass(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.scene,this.camera)}render(t,e){let i=this.renderer;i.setRenderTarget(this.target),i.render(t,e);let n=this.bloomA.width,r=this.bloomA.height;this.bright.uniforms.uTex.value=this.target.texture,this.bright.uniforms.uStep.value.set(1/this.target.width,1/this.target.height),this.pass(this.bright,this.bloomA);for(let o of[1,2.2])this.blur.uniforms.uTex.value=this.bloomA.texture,this.blur.uniforms.uStep.value.set(o/n,0),this.pass(this.blur,this.bloomB),this.blur.uniforms.uTex.value=this.bloomB.texture,this.blur.uniforms.uStep.value.set(0,o/r),this.pass(this.blur,this.bloomA);this.pass(this.final,null)}};var gl=class{constructor(){this.ctx=null,this.volume=.8,this.ready=!1}init(){if(this.ready){this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext,e=new t;this.ctx=e,this.master=e.createGain(),this.master.gain.value=this.volume;let i=e.createDynamicsCompressor();i.threshold.value=-16,i.ratio.value=5,this.master.connect(i).connect(e.destination),this.reverb=e.createConvolver(),this.reverb.buffer=this.impulse(3.2,2.6),this.reverbSend=e.createGain(),this.reverbSend.gain.value=.55;let n=e.createBiquadFilter();n.type="lowpass",n.frequency.value=2400,this.reverbSend.connect(this.reverb).connect(n).connect(this.master),this.noiseBuffer=this.makeNoise(3,!1),this.brownBuffer=this.makeNoise(4,!0),this.buildHum(),this.buildDrone(),this.buildStatic(),this.ready=!0,e.resume()}setVolume(t){this.volume=t,this.master&&this.master.gain.setTargetAtTime(t,this.ctx.currentTime,.05)}suspend(){this.ctx?.suspend()}resume(){this.ctx?.resume()}impulse(t,e){let i=this.ctx.sampleRate,n=Math.floor(i*t),r=this.ctx.createBuffer(2,n,i);for(let o=0;o<2;o++){let a=r.getChannelData(o);for(let l=0;l<n;l++)a[l]=(Math.random()*2-1)*(1-l/n)**e*(l<i*.012?l/(i*.012):1)}return r}makeNoise(t,e){let i=this.ctx.sampleRate,n=this.ctx.createBuffer(1,i*t,i),r=n.getChannelData(0),o=0;for(let a=0;a<r.length;a++){let l=Math.random()*2-1;e?(o=(o+.02*l)/1.02,r[a]=o*3.2):r[a]=l}return n}loopNoise(t){let e=this.ctx.createBufferSource();return e.buffer=t,e.loop=!0,e.start(0,Math.random()*t.duration),e}gain(t,e){let i=this.ctx.createGain();return i.gain.value=t,e&&i.connect(e),i}filter(t,e,i,n){let r=this.ctx.createBiquadFilter();return r.type=t,r.frequency.value=e,r.Q.value=i,n&&r.connect(n),r}osc(t,e,i){let n=this.ctx.createOscillator();return n.type=t,n.frequency.value=e,n.connect(i),n.start(),n}buildHum(){this.humGain=this.gain(0,this.master);let t=this.gain(1,this.humGain);for(let[o,a,l]of[[60,.05,"sine"],[120,.06,"sine"],[180,.012,"triangle"],[240,.016,"sine"],[360.4,.007,"sine"]])this.osc(l,o,this.gain(a,t));this.buzzGain=this.gain(.012,this.humGain);let e=this.filter("bandpass",2900,1.2,this.buzzGain),i=this.gain(.6,e),n=this.gain(.6);n.connect(i.gain),this.osc("square",120,n);let r=this.gain(.16,e);this.osc("sawtooth",120,r),this.loopNoise(this.noiseBuffer).connect(i),this.airGain=this.gain(.1,this.master),this.loopNoise(this.brownBuffer).connect(this.filter("lowpass",340,.5,this.airGain))}buildDrone(){this.droneGain=this.gain(0,this.master);let t=this.filter("lowpass",420,2,this.droneGain);this.droneFilter=t,this.droneGain.connect(this.reverbSend);for(let[e,i]of[[41.2,.5],[43.65,.35],[61.7,.22],[87.9,.1],[92.5,.07]]){let n=this.gain(i,t);this.osc("sawtooth",e,n);let r=this.gain(i*.7);r.connect(n.gain),this.osc("sine",.03+Math.random()*.11,r)}}buildStatic(){this.staticGain=this.gain(0,this.master),this.loopNoise(this.noiseBuffer).connect(this.filter("bandpass",1800,.7,this.staticGain))}ambience({hum:t,tension:e,scanStatic:i=0},n=!1){if(!this.ready)return;let r=this.ctx.currentTime,o=n?.015:.25;this.humGain.gain.setTargetAtTime(t*.75,r,o),this.airGain.gain.setTargetAtTime(.025+t*.075,r,o),this.droneGain.gain.setTargetAtTime(e*e*.2,r,1.8),this.droneFilter.frequency.setTargetAtTime(180+e*620,r,2),this.staticGain.gain.setTargetAtTime(i*.035,r,.05)}listener(t,e){if(!this.ready)return;let i=this.ctx.listener;if(i.positionX){let n=this.ctx.currentTime;i.positionX.setTargetAtTime(t.x,n,.02),i.positionY.setTargetAtTime(t.y,n,.02),i.positionZ.setTargetAtTime(t.z,n,.02),i.forwardX.setTargetAtTime(e.x,n,.02),i.forwardY.setTargetAtTime(e.y,n,.02),i.forwardZ.setTargetAtTime(e.z,n,.02),i.upY.value=1}else i.setPosition(t.x,t.y,t.z),i.setOrientation(e.x,e.y,e.z,0,1,0)}output(t,{wet:e=.35,gain:i=1}={}){let n=this.gain(i);if(t){let r=this.ctx.createPanner();r.panningModel="HRTF",r.distanceModel="inverse",r.refDistance=2.2,r.rolloffFactor=1.1,r.positionX.value=t.x,r.positionY.value=t.y??1.4,r.positionZ.value=t.z,n.connect(r),r.connect(this.master),r.connect(this.gain(e,this.reverbSend)),n.panner=r}else n.connect(this.master),n.connect(this.gain(e,this.reverbSend));return n}burst(t,{t:e=0,dur:i=.1,type:n="lowpass",freq:r=800,q:o=.7,amp:a=.5,attack:l=.004,sweep:c=0,brown:h=!1}){let u=this.ctx.currentTime+e,d=this.ctx.createBufferSource();d.buffer=h?this.brownBuffer:this.noiseBuffer;let f=this.filter(n,r,o);c&&f.frequency.exponentialRampToValueAtTime(Math.max(40,c),u+i);let m=this.gain(0,t);m.gain.setValueAtTime(0,u),m.gain.linearRampToValueAtTime(a,u+l),m.gain.exponentialRampToValueAtTime(8e-4,u+i),d.connect(f).connect(m),d.start(u,Math.random()*(d.buffer.duration-i-.1)),d.stop(u+i+.05)}tone(t,{t:e=0,dur:i=.3,freq:n=440,to:r=0,type:o="sine",amp:a=.3,attack:l=.005}){let c=this.ctx.currentTime+e,h=this.ctx.createOscillator();h.type=o,h.frequency.setValueAtTime(n,c),r&&h.frequency.exponentialRampToValueAtTime(r,c+i);let u=this.gain(0,t);u.gain.setValueAtTime(0,c),u.gain.linearRampToValueAtTime(a,c+l),u.gain.exponentialRampToValueAtTime(8e-4,c+i),h.connect(u),h.start(c),h.stop(c+i+.05)}footstep(t,e=1,i=null){if(!this.ready)return;let n=this.output(i,{wet:i?.6:.14,gain:e}),r=.85+Math.random()*.3;t==="carpet"?(this.burst(n,{dur:.13,freq:520*r,amp:.3,attack:.012}),this.burst(n,{t:.015,dur:.08,type:"bandpass",freq:1700*r,amp:.045})):t==="wet"?(this.burst(n,{dur:.12,freq:600*r,amp:.25,attack:.01}),this.burst(n,{t:.03,dur:.17,type:"bandpass",freq:2300*r,q:2,amp:.14,sweep:900})):t==="water"?(this.burst(n,{dur:.36,type:"bandpass",freq:1100*r,q:.8,amp:.3,attack:.03,sweep:420}),this.burst(n,{t:.08,dur:.25,type:"highpass",freq:2600*r,amp:.07})):(this.burst(n,{dur:.07,freq:1400*r,amp:.34}),this.tone(n,{dur:.07,freq:130*r,to:60,amp:.14}))}thud(t,e=1){if(!this.ready)return;let i=this.output(t,{wet:.9,gain:e});this.tone(i,{dur:.7,freq:82,to:31,amp:.8}),this.burst(i,{dur:.45,freq:240,amp:.8,brown:!0})}knock(t,e=3){if(!this.ready)return;let i=this.output(t,{wet:.4,gain:1.3});for(let n=0;n<e;n++){let r=n*.36+Math.random()*.04;this.tone(i,{t:r,dur:.14,freq:190,to:95,amp:.55}),this.burst(i,{t:r,dur:.05,type:"bandpass",freq:750,q:3,amp:.5})}}clank(t){if(!this.ready)return;let e=this.output(t,{wet:1});for(let i of[311,467,713,1093])this.tone(e,{dur:1.1+Math.random(),freq:i*(.97+Math.random()*.06),amp:.09});this.burst(e,{dur:.1,type:"highpass",freq:1500,amp:.2})}creak(t){if(!this.ready)return;let e=this.output(t,{wet:.7});this.tone(e,{dur:1.4,freq:148,to:96,type:"sawtooth",amp:.04,attack:.3}),this.burst(e,{dur:1.3,type:"bandpass",freq:520,q:14,amp:.5,attack:.35,sweep:270})}scrape(t){if(!this.ready)return;let e=this.output(t,{wet:.8,gain:1.2});this.burst(e,{dur:1.1,type:"bandpass",freq:340,q:5,amp:.6,attack:.12,sweep:610}),this.burst(e,{dur:.9,type:"bandpass",freq:1450,q:9,amp:.16,attack:.2,sweep:1100})}tapeOut(t,e=1.2){if(!this.ready)return;let i=this.output(t,{wet:.5,gain:1.4}),n=0,r=.1;for(;n<e;)this.burst(i,{t:n,dur:.022,type:"bandpass",freq:3400+Math.random()*500,q:6,amp:.55,attack:.001}),n+=r,r=Math.max(.024,r*.93);this.burst(i,{dur:e,type:"bandpass",freq:1900,q:3,amp:.09,attack:e*.6,sweep:3200})}tapeSnap(t){if(!this.ready)return;let e=this.output(t,{wet:.6,gain:1.5});this.burst(e,{dur:.42,type:"bandpass",freq:900,q:1.5,amp:.35,attack:.34,sweep:5200}),this.burst(e,{t:.42,dur:.09,type:"highpass",freq:1800,amp:.8,attack:.001});for(let i of[2093,3322,4850])this.tone(e,{t:.42,dur:.5,freq:i,amp:.07})}whisper(t,e=7){if(!this.ready)return;let i=this.output(t,{wet:.3,gain:1.1}),n=0;for(let r=0;r<e;r++){let o=.09+Math.random()*.18,a=600+Math.random()*900;this.burst(i,{t:n,dur:o,type:"bandpass",freq:a,q:7,amp:.38,attack:o*.35}),this.burst(i,{t:n,dur:o*.8,type:"bandpass",freq:a*2.6,q:9,amp:.22,attack:o*.4}),Math.random()<.4&&this.burst(i,{t:n+o*.8,dur:.07,type:"highpass",freq:5200,amp:.09}),n+=o*.95+(Math.random()<.18?.25:0)}}breath(t,e=1,i=!1){if(!this.ready)return;let n=this.output(t,{wet:.1,gain:e});this.burst(n,{dur:i?.9:.65,type:"bandpass",freq:i?520:940,q:1.4,amp:.2,attack:i?.2:.35})}heartbeat(t){if(!this.ready)return;let e=this.output(null,{wet:0,gain:t});this.tone(e,{dur:.16,freq:62,to:36,amp:.65}),this.tone(e,{t:.21,dur:.14,freq:52,to:32,amp:.45})}ring(t){if(!this.ready)return;let e=this.output(t,{wet:.7,gain:1.7});for(let i=0;i<1.6;i+=.048)i>.7&&i<.9||(this.tone(e,{t:i,dur:.12,freq:1319,amp:.1,attack:.002}),this.tone(e,{t:i+.012,dur:.1,freq:1661,amp:.07,attack:.002}))}click(t=2200,e=.25,i=null){this.ready&&this.burst(this.output(i,{wet:.05}),{dur:.025,type:"bandpass",freq:t,q:4,amp:e,attack:.001})}beep(t,e=.05,i=.05){this.ready&&this.tone(this.output(null,{wet:.05}),{dur:i,freq:t,amp:e,type:"square"})}paper(){if(!this.ready)return;let t=this.output(null,{wet:.1});for(let e=0;e<4;e++)this.burst(t,{t:e*.06,dur:.12,type:"highpass",freq:2800+Math.random()*2e3,amp:.09,attack:.02})}tapeHiss(t){if(!this.ready)return()=>{};let e=this.gain(0,this.master);e.gain.setTargetAtTime(.02,this.ctx.currentTime,.05);let i=this.loopNoise(this.noiseBuffer);i.connect(this.filter("highpass",3200,.5,e));let n=!1,r=()=>{n||(n=!0,e.gain.setTargetAtTime(0,this.ctx.currentTime,.05),i.stop(this.ctx.currentTime+.4),this.click(900,.5))};return this.click(1100,.5),t&&setTimeout(r,t*1e3),r}locker(t){if(!this.ready)return;let e=this.output(null,{wet:.4});this.burst(e,{dur:.22,type:"bandpass",freq:t?520:380,q:3,amp:.7});for(let i of[187,421,689])this.tone(e,{t:.02,dur:.35,freq:i,amp:.08})}drink(){if(!this.ready)return;let t=this.output(null,{wet:.05});for(let e=0;e<4;e++)this.tone(t,{t:e*.28,dur:.14,freq:210,to:420,amp:.16,attack:.04})}chalk(){if(!this.ready)return;let t=this.output(null,{wet:.2});for(let e=0;e<2;e++)this.burst(t,{t:e*.17,dur:.15,type:"bandpass",freq:3600+e*500,q:2.5,amp:.2,attack:.03})}stinger(t=1){if(!this.ready)return;let e=this.output(null,{wet:.8,gain:t});for(let i of[233,247,349,370,494])this.tone(e,{dur:2.2,freq:i,to:i*.94,type:"sawtooth",amp:.045,attack:.04});this.thud(null,t*.7)}swell(){if(!this.ready)return;let t=this.output(null,{wet:.9,gain:.8});for(let e of[110,116.5,164.8,220.7])this.tone(t,{dur:5.5,freq:e,to:e*1.015,type:"triangle",amp:.07,attack:3.4})}};var xl=class{constructor(t){this.settings=t,this.queue=null}get active(){return!!this.queue}pickVoice(){let e=(window.speechSynthesis?.getVoices()??[]).filter(i=>i.lang.startsWith("en")&&i.localService);return e.find(i=>/david|mark|zira|george|hazel/i.test(i.name))??e[0]??null}play(t,{onLine:e,onDone:i,rate:n=.86,pitch:r=.82}={}){this.stop(),this.queue={lines:t,i:-1,wait:.9,limit:0,speaking:!1,onLine:e,onDone:i,rate:n,pitch:r}}next(){let t=this.queue;if(t.i++,t.i>=t.lines.length){this.queue=null,t.onDone?.();return}let e=t.lines[t.i];t.onLine?.(e,t.i);let i=1.5+e.length*.062,n=this.settings.voices&&this.settings.volume>0?this.pickVoice():null;if(n&&!/^\W+$/.test(e)){let r=new SpeechSynthesisUtterance(e);r.voice=n,r.rate=t.rate,r.pitch=t.pitch,r.volume=Math.min(1,this.settings.volume*.85),t.speaking=!0,t.limit=i*2.4,t.utterance=r,r.onend=r.onerror=()=>{this.queue===t&&t.utterance===r&&(t.speaking=!1,t.wait=.75)},speechSynthesis.speak(r)}else t.speaking=!1,t.wait=i}update(t){let e=this.queue;if(e){if(e.speaking){e.limit-=t,e.limit<=0&&(speechSynthesis.cancel(),e.speaking=!1,e.wait=.3);return}e.wait-=t,e.wait<=0&&this.next()}}pause(){window.speechSynthesis?.pause()}resume(){window.speechSynthesis?.resume()}stop(){this.queue=null,window.speechSynthesis?.cancel(),window.speechSynthesis?.resume()}};var _l=class{constructor(t){this.keys=new Set,this.pressed=new Set,this.mouseX=0,this.mouseY=0,addEventListener("keydown",e=>{e.target instanceof HTMLInputElement&&e.target.type==="text"||(["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&t.isCapturing()&&e.preventDefault(),e.repeat||this.pressed.add(e.code),this.keys.add(e.code))}),addEventListener("keyup",e=>this.keys.delete(e.code)),addEventListener("blur",()=>this.keys.clear()),addEventListener("mousemove",e=>{document.pointerLockElement&&(Math.abs(e.movementX)>400||Math.abs(e.movementY)>400||(this.mouseX+=e.movementX,this.mouseY+=e.movementY))}),addEventListener("mousedown",e=>{document.pointerLockElement&&this.pressed.add(`Mouse${e.button}`)}),addEventListener("contextmenu",e=>e.preventDefault())}down(...t){return t.some(e=>this.keys.has(e))}hit(...t){return t.some(e=>this.pressed.has(e))}endFrame(){this.pressed.clear(),this.mouseX=0,this.mouseY=0}},yl=class{constructor(t){this.camera=t,this.pos=new I(10.5,0,10.5),this.vel=new wt,this.yaw=-Math.PI/2,this.pitch=0,this.eye=dn.eye,this.bob=0,this.bobAmount=0,this.strideLeft=.5,this.stamina=1,this.exhausted=!1,this.battery=1,this.flashOn=!1,this.crouching=!1,this.sprinting=!1,this.speed=0,this.hidden=null,this.shake=0,this.lag=new wt,this.forward=new I(0,0,-1),this.onStep=null}teleport(t,e,i=this.yaw){this.pos.set(t,0,e),this.vel.set(0,0),this.yaw=i,this.pitch=0,this.hidden=null}look(t,e,i){let n=.0022*e;if(this.yaw-=t.mouseX*n,this.pitch-=t.mouseY*n*(i?-1:1),this.pitch=Math.max(-1.45,Math.min(1.45,this.pitch)),this.hidden){let r=Math.atan2(Math.sin(this.yaw-this.hidden.yaw),Math.cos(this.yaw-this.hidden.yaw));r=Math.max(-.7,Math.min(.7,r)),this.yaw=this.hidden.yaw+r,this.pitch=Math.max(-.45,Math.min(.35,this.pitch))}}hide(t){let e=[[0,1],[1,0],[0,-1],[-1,0]][t.rot&3],i=Math.atan2(-e[0],-e[1]);this.hidden={yaw:i,x:t.x+e[0]*.12,z:t.z+e[1]*.12,exitX:t.x+e[0]*.68,exitZ:t.z+e[1]*.68,prop:t},this.yaw=i,this.pitch=0,this.vel.set(0,0),this.speed=0}unhide(){this.hidden&&(this.pos.set(this.hidden.exitX,0,this.hidden.exitZ),this.hidden=null)}update(t,e,i,n){let r=0,o=0;e&&!this.hidden&&(e.down("KeyW","ArrowUp")&&(o+=1),e.down("KeyS","ArrowDown")&&(o-=1),e.down("KeyA","ArrowLeft")&&(r-=1),e.down("KeyD","ArrowRight")&&(r+=1));let a=r!==0||o!==0;this.crouching=!!e&&!this.hidden&&e.down("KeyC"),this.sprinting=a&&!!e&&e.down("ShiftLeft","ShiftRight")&&o>0&&!this.crouching&&!this.exhausted,this.sprinting?(this.stamina=Math.max(0,this.stamina-t/7.5),this.stamina===0&&(this.exhausted=!0)):(this.stamina=Math.min(1,this.stamina+t/(a?15:8)),this.exhausted&&this.stamina>.4&&(this.exhausted=!1));let l=this.crouching?dn.crouch:this.sprinting?dn.sprint:dn.walk;n==="water"&&(l*=.85);let c=Math.hypot(r,o)||1,h=Math.sin(this.yaw),u=Math.cos(this.yaw),d=(r*u-o*h)/c*l,f=(-r*h-o*u)/c*l,m=1-Math.exp(-t*9);this.vel.x+=((a?d:0)-this.vel.x)*m,this.vel.y+=((a?f:0)-this.vel.y)*m;let y={x:this.pos.x,z:this.pos.z};if(!this.hidden){let S=this.vel.length()*t,b=Math.max(1,Math.ceil(S/.12));for(let v=0;v<b;v++)this.pos.x+=this.vel.x*t/b,this.pos.z+=this.vel.y*t/b,this.resolve(i)}let p=Math.hypot(this.pos.x-y.x,this.pos.z-y.z);if(this.speed=p/Math.max(t,1e-4),this.speed>.35){let S=this.crouching?.62:this.sprinting?1.05:.78;this.strideLeft-=p/S,this.bob+=p/S*Math.PI,this.strideLeft<=0&&(this.strideLeft+=1,this.onStep?.(n,this.crouching?.4:this.sprinting?1.35:.85))}else this.strideLeft=.45;this.bobAmount+=(Math.min(1,this.speed/dn.walk)-this.bobAmount)*(1-Math.exp(-t*6));let g=this.hidden?1.55:this.crouching?dn.crouchEye:dn.eye;this.eye+=(g-this.eye)*(1-Math.exp(-t*10))}resolve(t){let e=dn.radius;for(let i=0;i<2;i++)for(let n of t){let r=Math.max(n.minX,Math.min(this.pos.x,n.maxX)),o=Math.max(n.minZ,Math.min(this.pos.z,n.maxZ)),a=this.pos.x-r,l=this.pos.z-o,c=a*a+l*l;if(!(c>=e*e))if(c>1e-8){let h=Math.sqrt(c);this.pos.x=r+a/h*e,this.pos.z=o+l/h*e}else{let h=[[this.pos.x-n.minX,n.minX-e,null],[n.maxX-this.pos.x,n.maxX+e,null],[this.pos.z-n.minZ,null,n.minZ-e],[n.maxZ-this.pos.z,null,n.maxZ+e]].sort((u,d)=>u[0]-d[0])[0];h[1]!==null?this.pos.x=h[1]:this.pos.z=h[2]}}}applyCamera(t,e,{headBob:i,fear:n,roll:r=0,eyeOverride:o=null}){this.shake=Math.max(0,this.shake-t*1.4);let a=i?this.bobAmount*(this.sprinting?1.5:1):0,l=Math.abs(Math.sin(this.bob))*.05*a,c=Math.sin(this.bob)*.028*a,h=Math.sin(e*(1.5+n*2.2+(1-this.stamina)*3))*(.006+(1-this.stamina)*.014),u=this.hidden?this.hidden.x:this.pos.x,d=this.hidden?this.hidden.z:this.pos.z,f=o??this.eye;this.camera.position.set(u+Math.cos(this.yaw)*c,f+l+h,d-Math.sin(this.yaw)*c);let m=.0025+n*.006+this.shake*.02;this.camera.rotation.set(this.pitch+Math.sin(e*.83)*m+(Math.random()-.5)*this.shake*.03,this.yaw+Math.sin(e*.61)*m+(Math.random()-.5)*this.shake*.03,r+Math.sin(this.bob)*.004*a+Math.sin(e*.37)*m*.5,"YXZ"),this.camera.updateMatrixWorld(),this.camera.getWorldDirection(this.forward)}heading(){return{x:-Math.sin(this.yaw),z:-Math.cos(this.yaw)}}updateTorch(t,e,i){this.flashOn&&(this.battery=Math.max(0,this.battery-t/420),this.battery===0&&(this.flashOn=!1));let n=this.flashOn?1.05:0;if(this.flashOn&&this.battery<.18){let a=Math.sin(e*31)*Math.sin(e*7.7)>.55?.15:1;n*=(.4+this.battery*3.2)*a}i.uFlashPower.value=n;let r=1-Math.exp(-t*14);i.uFlashDir.value.lerp(this.forward,r).normalize();let o=new I().setFromMatrixColumn(this.camera.matrixWorld,0);i.uFlashPos.value.copy(this.camera.position).addScaledVector(o,.16),i.uFlashPos.value.y-=.2}};function N_(s,t){let e=s.attributes.position.count,i=new Float32Array(e*3);for(let n=0;n<e;n++)i.set(t,n*3);return s.setAttribute("color",new Be(i,3)),s}var Id=[.028,.022,.016],Pd=[.085,.07,.05];function Ld(s){let t=s.get("flat"),e=new Qe,i=(C,x,w,R)=>{let P=new Qe;return P.position.set(x,w,R),C.add(P),P},n=(C,x,w=Id,R=t)=>{let P=new Pe(N_(x,w),R);return C.add(P),P},r=(C,x,w,R,P=Id)=>{let D=new Ke(w,R,x,7);D.translate(0,-x/2,0),n(C,D,P),n(C,new Ei(w*1.15,8,6),P)},o=i(e,0,1.38,0);n(o,new Ei(.12,10,8).scale(1.1,.8,.75));let a=i(o,0,0,0),l=new Ke(.075,.1,.42,8).translate(0,.21,0);n(a,l);let c=i(a,0,.42,0);n(c,new Ke(.19,.08,.44,9).translate(0,.2,0).scale(1.1,1,.62));for(let C=0;C<4;C++)n(c,new fi(.095+C*.022,.009,5,18).rotateX(Math.PI/2).scale(1.14,1,.68).translate(0,.07+C*.085,0),Pd);let h=i(c,0,.42,0);n(h,new Ke(.038,.05,.22,7).translate(0,.1,0));let u=i(h,0,.2,0);n(u,new Ei(.125,18,14).scale(.88,1.32,.95).translate(0,.11,0),Pd);for(let C of[-.042,.042])n(u,new Ei(.026,8,6).scale(1,1.5,.5).translate(C,.13,.11),[.001,.001,.001]);let d=[],f=[];for(let C of[-1,1]){let x=i(c,C*.22,.36,0);r(x,.68,.045,.03);let w=i(x,0,-.68,0);r(w,.72,.032,.019);let R=i(w,0,-.72,0);n(R,new Ei(.036,8,6).scale(1,1.3,.6));for(let W=0;W<4;W++){let F=i(R,(W-1.5)*.019,-.03,0);F.rotation.z=(W-1.5)*.12,F.rotation.x=-.12,r(F,.2+(W===1||W===2?.07:0),.008,.002)}d.push({side:C,shoulder:x,elbow:w,hand:R});let P=i(o,C*.1,0,0);r(P,.68,.058,.038);let D=i(P,0,-.68,0);r(D,.68,.04,.022);let q=i(D,0,-.68,0);n(q,new Si(.09,.04,.26).translate(0,0,.08)),f.push({side:C,hip:P,knee:D})}let m=n(d[1].hand,new Si(.1,.1,.05).translate(0,-.06,.035),[.45,.28,.02]);m.name="case";let y=new Si(.028,1,.003).translate(0,-.5,0),p=n(e,y,[.75,.55,.06]),g=new I,S=new I,b=new I,v=new I(0,-1,0),T=-1,E=(C,{mode:x="stand",phase:w=0,lookPitch:R=0}={})=>{let P=Math.floor(C*12);if(P===T)return;T=P;let D=P/12,q=Math.sin(P*12.9898)>.965?1:0,W=x==="walk"||x==="run",F=x==="run"?.75:.42;o.position.y=1.38+(W?Math.abs(Math.cos(w))*.05-.04:Math.sin(D*.9)*.006),a.rotation.x=x==="run"?.42:W?.14:.06,c.rotation.x=.1,c.rotation.y=W?Math.sin(w)*.1:0,h.rotation.x=-.08-R*.4+(x==="run"?-.35:0),u.rotation.x=-R*.5,u.rotation.z=(x==="measure"?-.34:Math.sin(D*.31)*.28)+q*.5,u.rotation.y=q*-.4;for(let z of f){let K=Math.sin(w+(z.side>0?Math.PI:0));z.hip.rotation.x=W?-K*F:0,z.hip.rotation.z=z.side*.02,z.knee.rotation.x=W?Math.max(0,Math.cos(w+(z.side>0?Math.PI:0)))*F*1.5:.02}for(let z of d){let K=Math.sin(w+(z.side>0?0:Math.PI)),et=W?-K*F*.5:Math.sin(D*.7+z.side)*.03,nt=z.side*.09,at=-.12;x==="measure"?(et=z.side>0?-1.15:-1.45,nt=z.side*-.06,at=z.side>0?-.5:-.25):x==="run"&&z.side<0&&(et=-1.25+K*.2,at=-.3),z.shoulder.rotation.set(et,0,nt),z.elbow.rotation.x=at+(q&&z.side<0?-.6:0)}e.updateMatrixWorld(!0),d[1].hand.getWorldPosition(g),e.worldToLocal(g),x==="measure"?(d[0].hand.getWorldPosition(S),e.worldToLocal(S)):S.set(g.x+.03,.01,g.z+.06),b.subVectors(S,g);let X=b.length();p.position.copy(g),p.scale.y=X,p.quaternion.setFromUnitVectors(v,b.divideScalar(X||1))};return E(0),e.visible=!1,{root:e,pose:E,head:u}}var gn=(s,t)=>Math.hypot(s.x-t.x,s.z-t.z),vl=class{constructor(t){this.gen=t,this.state="hidden",this.mode="stand",this.pos={x:0,z:0},this.heading=0,this.phase=0,this.time=0,this.path=[],this.pathTimer=0,this.observed=!1,this.observedFor=0,this.distance=99,this.events={}}get active(){return this.state!=="hidden"}appear(t,e,i={}){this.pos.x=t.x,this.pos.z=t.z,this.state=e,this.mode=i.mode??"stand",this.opts=i,this.age=0,this.observedFor=0,this.unseenFor=0,this.path=[],this.pathTimer=0,this.lastSeen=null,this.sawAt=-99,this.sawId=null,this.knows=null,this.search=0,this.soundTimer=2,this.stepAcc=0}startHunt(t,e){this.appear(t,"hunt",{speed:e}),this.sawAt=this.time}vanish(t="quiet"){if(this.state==="hidden")return;let e=this.state;this.state="hidden",this.events.vanish?.(e,t,this.pos)}hide(){this.state="hidden"}isSeenBy(t){let e=this.pos.x-t.x,i=1.7-t.eye,n=this.pos.z-t.z,r=Math.hypot(e,n)||1,o=Math.hypot(r,i);if(o>34)return!1;let a=Math.cos(t.pitch),l=(e*-Math.sin(t.yaw)*a+i*Math.sin(t.pitch)+n*-Math.cos(t.yaw)*a)/o,c=Math.atan(Math.tan(t.fov*Math.PI/360)*Math.max(1,t.aspect));if(Math.acos(Math.max(-1,Math.min(1,l)))>c*.92)return!1;let h=-(this.pos.z-t.z)/r,u=(this.pos.x-t.x)/r;return[0,.28,-.28].some(d=>this.gen.lineOfSight(t.x,t.z,this.pos.x+h*d,this.pos.z+u*d,1.7))}canSense(t){if(t.hidden)return!1;let e=gn(t,this.pos),i=15;return t.flashOn&&(i+=9),t.crouching&&(i*=.6),t.light<.12&&!t.flashOn&&(i*=.55),t.sprinting&&e<20?!0:e<i&&this.gen.lineOfSight(this.pos.x,this.pos.z,t.x,t.z,t.crouching?1:1.6)}nearest(t){let e=null;for(let i of t)(!e||gn(i,this.pos)<gn(e,this.pos))&&(e=i);return e}walkToward(t,e,i,n){this.pathTimer-=n;let r=Math.hypot(t-this.pos.x,e-this.pos.z),o=!1;if(r<11){let f=-(e-this.pos.z)/(r||1)*.25,m=(t-this.pos.x)/(r||1)*.25;o=this.gen.lineOfSight(this.pos.x+f,this.pos.z+m,t+f,e+m,1.8)&&this.gen.lineOfSight(this.pos.x-f,this.pos.z-m,t-f,e-m,1.8)}let a=t,l=e;if(!o){if(this.pathTimer<=0||!this.path.length){this.path=wd(this.gen,this.pos.x,this.pos.z,t,e),this.pathTimer=.7;let f=We(fe(this.pos.x)),m=We(fe(this.pos.z));if(Math.hypot(f-this.pos.x,m-this.pos.z)>.5&&this.path.length){let y=this.path[0];Math.min(Math.abs(y.x-this.pos.x),Math.abs(y.z-this.pos.z))>.45&&this.path.unshift({x:f,z:m})}}for(;this.path.length&&Math.hypot(this.path[0].x-this.pos.x,this.path[0].z-this.pos.z)<.25;)this.path.shift();this.path.length&&({x:a,z:l}=this.path[0])}let c=a-this.pos.x,h=l-this.pos.z,u=Math.hypot(c,h);if(u<.05)return;let d=Math.min(u,i*n);this.pos.x+=c/u*d,this.pos.z+=h/u*d,this.heading=Math.atan2(c,h),this.phase+=d*2.6,this.stepAcc+=d,this.stepAcc>1.15&&(this.stepAcc=0,this.events.sound?.("step",{x:this.pos.x,y:.1,z:this.pos.z},this.state==="hunt"?1.1:.55))}catches(t){return!t.hidden&&this.gen.lineOfSight(this.pos.x,this.pos.z,t.x,t.z)}update(t,e){if(!this.active)return;this.time+=t,this.age+=t;let i=e.filter(c=>!c.away&&(this.state==="hunt"||!c.busy));if(!i.length){this.vanish("quiet");return}let n=this.nearest(i),r=gn(n,this.pos);this.observed=e.some(c=>!c.away&&this.isSeenBy(c)),this.observedFor=this.observed?this.observedFor+t:Math.max(0,this.observedFor-t*.4),this.unseenFor=this.observed?0:this.unseenFor+t,this.heading=Math.atan2(n.x-this.pos.x,n.z-this.pos.z),this.distance=r,this.target=n.id;let o={x:this.pos.x,y:2.2,z:this.pos.z},a=(c,h)=>this.events.sound?.(c,o,h),l=!1;if(this.state==="glimpse"){if(this.observedFor>(this.opts.hold??1.1))return this.vanish("seen");if(i.some(c=>!c.hidden&&gn(c,this.pos)<(this.opts.near??9)))return this.vanish("approached");if(this.age>(this.opts.life??30)&&!this.observed)return this.vanish("quiet")}else if(this.state==="stalk"){if(this.soundTimer-=t,this.soundTimer<=0&&(this.soundTimer=7+Math.random()*8,Math.random()<.6?a("tapeOut",.8+Math.random()):a("tapeSnap")),!this.observed&&!(n.hidden&&r<3)&&(this.walkToward(n.x,n.z,r>16?2.4:1.35,t),l=!0),this.mode=this.observed&&r<8?"measure":"stand",this.observedFor>3.6&&r<18)return this.vanish("stared");let c=i.find(h=>gn(h,this.pos)<1.5&&this.catches(h));if(c)return this.events.measure?.(c.id);if(this.age>75&&!this.observed||r>55)return this.vanish("left")}else if(this.state==="hunt"){let c=this.nearest(i.filter(d=>this.canSense(d)));c&&(this.lastSeen={x:c.x,z:c.z},this.sawAt=this.time,this.sawId=c.id,this.search=0);for(let d of i){if(!d.hidden)continue;let f=gn(d,this.pos);(d.flashOn&&f<7||d.id===this.sawId&&this.sawAt>this.time-.35&&f<9)&&(this.knows=d.id)}let h=this.knows!==null?i.find(d=>d.id===this.knows):null,u=this.age<2.4;if(u)this.mode="measure";else if(h?.hidden&&!c){if(this.walkToward(h.hidden.exitX,h.hidden.exitZ,2.5,t),l=!0,this.mode="walk",this.target=h.id,Math.hypot(h.hidden.exitX-this.pos.x,h.hidden.exitZ-this.pos.z)<.6)return this.events.measure?.(h.id)}else{let d=c??this.lastSeen??n;if(c&&(this.target=c.id),gn(d,this.pos)>(!c&&n.hidden?1.7:.7))this.walkToward(d.x,d.z,c?this.opts.speed??2.75:2,t),l=!0,this.mode=c?"run":"walk";else if(!c&&(this.search+=t,this.mode="measure",this.soundTimer-=t,this.soundTimer<=0&&(this.soundTimer=2.4,a("tapeOut",1),a("breath")),this.search>6.5))return this.vanish("lost")}if(!u){let d=i.find(f=>gn(f,this.pos)<1.25&&this.catches(f));if(d)return this.events.measure?.(d.id)}if(this.age>80||r>48||this.time-this.sawAt>22)return this.vanish("lost")}else this.state==="finale"&&(r>4.2?(this.walkToward(n.x,n.z,r>20?3:1.05,t),l=!0,this.mode="walk"):this.mode="measure");this.moving=l}get animation(){return this.moving&&this.mode==="stand"?"walk":this.mode}};var Ml=class{constructor(t,e,i,n){let r=Ld(e);this.model=r,this.root=r.root,this.gen=i,this.audio=n,t.add(this.root),this.brain=new vl(i),this.remote=null,this.events={},this.time=0,this.seenLocally=!1,this.localDistance=99,this.brain.events={measure:()=>this.events.onMeasure?.(),vanish:(o,a,l)=>{this.root.visible=!1,this.events.onVanish?.(o,a,l)},sound:(o,a,l)=>this.sound(o,a,l)}}get state(){return this.brain.state}get pos(){return this.brain.pos}get active(){return this.brain.active}get observed(){return this.seenLocally}get distance(){return this.localDistance}sound(t,e,i){t==="step"?this.audio.footstep("concrete",i,e):t==="tapeOut"?this.audio.tapeOut(e,i):t==="tapeSnap"?this.audio.tapeSnap(e):t==="breath"&&this.audio.breath(e,1.4,!0)}findSpot(t,e){return Zs(this.gen,{x:t.pos.x,z:t.pos.z,yaw:t.yaw},e)}appear(t,e,i){this.brain.appear(t,e,i),this.root.visible=!0}vanish(t){this.brain.vanish(t),this.root.visible=!1}clear(){this.brain.hide(),this.remote=null,this.root.visible=!1,this.seenLocally=!1,this.localDistance=99}perceive(t){this.seenLocally=this.active&&this.brain.isSeenBy(t),this.localDistance=this.active?Math.hypot(t.x-this.pos.x,t.z-this.pos.z):99}draw(t,e,i,n){this.root.visible=!0,this.root.position.set(this.pos.x,0,this.pos.z),this.root.rotation.y=t;let r=Math.hypot(n.position.x-this.pos.x,n.position.z-this.pos.z);this.model.pose(this.time,{mode:e,phase:i,lookPitch:Math.atan2(n.position.y-2.45,Math.max(1,r))})}update(t,{view:e,camera:i}){if(!this.active){this.perceive(e);return}this.time+=t,this.brain.update(t,[e]),this.perceive(e),this.active&&this.draw(this.brain.heading,this.brain.animation,this.brain.phase,i)}setRemote(t){let e=this.brain.state==="hidden";if(this.remote=t,!t){this.brain.state="hidden",this.root.visible=!1;return}this.brain.state=t.s,e&&(this.brain.pos.x=t.x,this.brain.pos.z=t.z,this.heading=t.h,this.phase=t.p)}follow(t,{view:e,camera:i}){let n=this.remote;if(!n||!this.active){this.root.visible=!1,this.perceive(e);return}this.time+=t;let r=1-Math.exp(-t*12);this.brain.pos.x+=(n.x-this.brain.pos.x)*r,this.brain.pos.z+=(n.z-this.brain.pos.z)*r,this.heading+=Math.atan2(Math.sin(n.h-this.heading),Math.cos(n.h-this.heading))*r,this.phase+=(n.p-this.phase)*r,this.perceive(e),this.draw(this.heading,n.m,this.phase,i)}};var bl=["NOVEMBER 14, 1996",`Calder & Voss Surveying. A night job.
1140 Orrin Street, sixth floor.`,`The tenant says the floor plan is wrong.
Inside, the east wall is fourteen inches longer
than the building that holds it.`,"You measured it three times.",`The fourth time, you leaned on the wall
to steady the tape.`,"The wall did not hold you."],qr=[{kind:"note",title:"FIELD LOG \u2014 M. ELLERY, p.1",text:`Calder & Voss, job #0614. Day one, I think.

If you're reading this, you leaned on it too.

Don't panic. Panic walks you in circles and the rooms don't mind. I've logged 4,000 feet of continuous corridor. No exterior wall. No windows. The lights run on no circuit I can trace.

Carry chalk. Mark your turns.

I'm leaving pages where the signal is strong. Your survey recorder will find them. Raise it and listen. It clicks faster when you're facing the right way.

\u2014 M.E.`,hint:"Hold Q to raise the recorder. Press R to chalk a wall."},{kind:"tape",title:'CASSETTE \u2014 "DAY 3"',lines:["Testing. Testing. Day three.","The hum is sixty hertz. That is correct. That is just mains power.","Except sometimes it stops.","When it stops, I stop too. I did not decide to. Something old in me says it.","So that is the rule. When the hum stops... hold still.","Do not take one step until it comes back."],hint:"When the hum stops, hold still."},{kind:"note",title:"FIELD LOG, p.4",text:`Day six.

The rooms repeat, but not exactly.

There's a room with one chair. I've passed it eleven times by my chalk. Each time the chair is turned a few degrees further. It is turning to face the way I come in.

On the twelfth pass I carried the chair out with me and threw it down a hall.

On the thirteenth pass there was a chair.`},{kind:"note",title:"FIELD LOG, p.7",text:`Found a tape measure on the carpet. Twenty-five foot, Calder & Voss stencil on the case.

Same dent as mine, same corner.

Mine is in my pocket.

Later I heard it, a long way off. That ratchet. A tape being drawn out, slow and careful, the way you do it when you want the number to be right.

Then the snap.

Someone in here is taking measurements.`},{kind:"tape",title:'CASSETTE \u2014 "IT IS TALL"',lines:["I have seen it now. It is tall.","I only ever see it after it has already stopped moving.","It does not hurry. It holds the tape up and squints, the way... the way I do.","It is checking my height.","If it comes close, get inside something. The lockers work. Turn your light off.","It cannot measure what it cannot see.","I keep my carbon copies in the lockers. If you find them, keep them."],hint:"Lockers are hiding places [E]. Some hold carbon copies."},{kind:"note",title:"CALDER & VOSS \u2014 INTERNAL MEMO",typed:!0,text:`DATE: 11/09/96
RE: 1140 Orrin St.

Surveyor M. Ellery reported back to the office this morning in good health and submitted a completed floor plan. Notes that the east wall measures correctly. No discrepancy.

Staff remark that M. now writes with the left hand.

No further action.`,scrawl:"THAT IS NOT ME."},{kind:"note",title:"FIELD LOG, p.12",text:`I understand it now. It isn't hunting. It's surveying.

Five boxes on the form. Height. Reach. Stride. Breath. Name.

When it has all five it has a complete drawing, and a complete drawing can be built. What gets built walks out through the door. The building keeps its books balanced: one goes in, one comes out.

The original is surplus.`},{kind:"tape",title:"CASSETTE \u2014 (UNLABELLED)",lines:["...","I have been hearing my own voice on the telephones.","It only knows what has already been measured.","It said my sister's name wrong. Close. But wrong.","Do you understand? The copy is only as good as the numbers.","Only as good as the numbers."]},{kind:"note",title:"FIELD LOG \u2014 LAST PAGE",text:`My chalk is gone. My hand doesn't want to hold the pencil the old way.

There is a door. It appears once you've gathered enough of my pages. I think that's because by then you have walked far enough for it to have drawn most of you.

I am not going through. I no longer trust what the door counts as me.

You'll have to choose.

I'm sorry about your wall.`},{kind:"note",title:"SURVEY FILE #0615",typed:!0,text:`SUBJECT: THE SURVEYOR WHO IS READING THIS
DATE FILED: 11/21/1996

HEIGHT ........ on file
REACH ......... on file
STRIDE ........ on file
BREATH ........ pending
NAME .......... pending

SURVEYOR'S SIGNATURE: required at exit.`,scrawl:'The 21st is a week from now. This margin is in your handwriting: "You have filled this in before. Find the carbons."'}],Dd=[{title:"CARBON COPY 1 of 3",text:`The form has five boxes. At the door it asks the surveyor to confirm them.

It trusts the surveyor. That's the flaw. Everything it knows it learned by watching surveyors, and a surveyor's number is taken as true.`},{title:"CARBON COPY 2 of 3",text:`I tried it small. I told it one chair was fourteen inches shorter on one leg.

The next chair it made fell over. It stood there looking at it for an hour. It could not understand what was wrong with its own work.`},{title:"CARBON COPY 3 of 3",text:`So don't confirm anything.

At the door, write down measurements no body could have. Be fourteen inches off.

What it builds from that cannot stand up. With nothing to send out, it has nothing to trade you for.`}],ph=[["Hello?","...Hello?","Oh. You picked up. Good. Say your name for me."],["Hey. It's me.","I made it out. The wall is fine now.","You can stop walking."],["How tall did you say you were?"],["I'm at home. I'm in your kitchen.","Which drawer is the... which drawer..."],["Don't hang up. I almost have your breathing."]],Sl=["Carpet. Damp. The smell of it.","That hum.","Your survey recorder is picking something up. Hold Q."],Nd={signed:{title:"ENDING: ONE IN, ONE OUT",lines:["You sign. The door opens onto the sixth floor of 1140 Orrin Street.","Morning. Traffic. A radio somewhere. You have never loved anything as much as that noise.","You walk home. Your key fits. Your bed is made.","At the office you submit the floor plan. The east wall measures correctly.","Someone mentions, kindly, that you never used to be left-handed.","Very far behind a wall, somebody who is exactly your height is still looking for the exit."]},stayed:{title:"ENDING: THE NEXT SURVEYOR",lines:["You close the door without going through.","The tall thing waits, tape in hand. It is patient. So are you, now.","You find a dry patch of carpet. You sharpen your pencil with your thumbnail.",'You write: "Calder & Voss, job #0615. Day one, I think."',`"If you're reading this, you leaned on it too."`,"Your handwriting looks very familiar."]},falsified:{title:"ENDING: FOURTEEN INCHES OFF",lines:["HEIGHT: 14 inches. REACH: 31 feet. STRIDE: none. BREATH: inward only. NAME: left blank.","You sign underneath, with your own hand, the way you always have.","Behind you, something tries to stand up.","It tries for a very long time.","You step through. 1140 Orrin Street. 4:12 a.m. Rain on the windows.","You measure the east wall. It is correct to a sixteenth of an inch.","You measure it once. You do not lean on it."]},measured:{title:"ENDING: COMPLETE DRAWING",lines:["Height. Reach. Stride. Breath.","It leans down very close and asks, in your voice, for the last one.","You didn't mean to say it. It was just habit.","A snap, as the tape goes home.","Somewhere above you, a door closes, and footsteps you recognise walk away down Orrin Street."]}};var He=(s,t)=>s+Math.random()*(t-s),js=s=>s[Math.floor(Math.random()*s.length)],U_=[[32,55],[28,48],[22,40],[19,34],[16,30],[20,32]],F_={flicker:[0,3,40],distant:[0,2.4,45],creak:[0,1.4,60],knock:[1,1.8,90],footsteps:[1,2,110],silence:[1,1.5,140],march:[2,1.4,150],chalk:[2,1.5,90],chair:[2,1.4,130],phone:[2,1.1,220],whisper:[2,1.6,70],tape:[2,2,75],glimpse:[2,2.6,70],scrawl:[3,1.2,150],blackout:[3,1,200],redshift:[3,.7,240],stalk:[3,2.4,100],hunt:[4,2.2,150]};var O_={1:[55,"distant"],2:[38,"silence"],3:[24,"chair"],4:[26,"tape"],5:[28,"glimpse"],6:[32,"phone"],7:[40,"stalk"],8:[22,"phone"],9:[45,"hunt"]},El=s=>s>=li?5:[0,0,1,1,2,2,3,3,4,4][s],Ud=[17,30,36,40,42,46,46,48,50,44],Fd=38,Od=s=>s>=li?18:22+s*3;function mh(s,t,e){let i=Zs(s,t,{min:e*.9,max:e*1.1,visible:!1,maxAngle:1.9,tries:400})??Zs(s,t,{min:e*.7,max:e*1.3,tries:400});if(i)return i;let n=$s(t.yaw),r=Math.floor((t.x+n.x*e)/3),o=Math.floor((t.z+n.z*e)/3);return{cx:r,cz:o,x:(r+.5)*3,z:(o+.5)*3}}function gh(s,t){let e=t.x-s.x,i=t.z-s.z;return Math.abs(e)>Math.abs(i)?e>0?1:3:i>0?0:2}var wl=class{constructor(){this.reset()}reset(t=48,e=20){this.timer=t,this.grace=e,this.clock=0,this.last={},this.queue=[],this.entityRest=0}onPage(t){this.grace=Math.max(this.grace,14),this.timer=Math.max(this.timer,18);let e=O_[t];e&&this.queue.push({at:this.clock+e[0],name:e[1]})}calm(t){this.grace=t,this.entityRest=t+30,this.timer=Math.max(this.timer,t*.6)}soon(t,e){this.queue.push({at:this.clock+e,name:t})}tick(t,e){this.clock+=t,this.grace=Math.max(0,this.grace-t),e||(this.entityRest=Math.max(0,this.entityRest-t))}schedule(t,{stage:e,entityActive:i,silent:n,busy:r,pace:o=1,run:a}){if(n||this.grace>0||e>=li)return;for(let d=0;d<this.queue.length;d++){let f=this.queue[d];if(!(this.clock<f.at)){a(f.name)?(this.last[f.name]=this.clock,this.queue.splice(d,1),this.timer=Math.max(this.timer,20)):f.at=this.clock+4;break}}if(this.timer-=t,this.timer>0||r)return;let l=El(e),c=Object.entries(F_).filter(([d,[f,,m]])=>l<f||d==="silence"&&e<2||i&&["glimpse","stalk","hunt","silence","phone","march"].includes(d)?!1:this.clock-(this.last[d]??-999)>m),h=Math.random()*c.reduce((d,[,f])=>d+f[1],0),u=null;for(let[d,f]of c)if(h-=f[1],h<=0){u=d;break}if(u&&a(u)){this.last[u]=this.clock;let[d,f]=U_[l];this.timer=He(d,f)*o}else this.timer=5}};function Yr(s,t,e,i=!1){let n=$s(s.yaw),o=Math.atan2(n.z,n.x)+(i?Math.PI:0)+He(-1,1)*(i?.8:Math.PI),a=He(t,e);return{x:s.x+Math.cos(o)*a,y:1.3,z:s.z+Math.sin(o)*a}}function Bd(s,t){let{gen:e,focus:i,players:n,stage:r}=t,o=!t.entityActive&&t.entityRest<=0&&!i.hidden,a=$s(i.yaw),l=u=>Zs(e,i,u),c=(u,d)=>{let f=Wr(e,i.x,i.z,u,d).filter(m=>!n.some(y=>ll(e,y,m.x,m.z)));return f.length?js(f):null},h=u=>({x:u.x,z:u.z,nx:u.nx,nz:u.nz});switch(s){case"flicker":{let u=i.x+a.x*He(4,12),d=i.z+a.z*He(4,12);return{name:s,x:u,z:d,radius:He(4,8),duration:He(1.2,3.4)}}case"distant":return{name:s,at:Yr(i,18,34),sound:Math.random()<.5?"thud":"clank"};case"creak":return{name:s,at:Yr(i,7,18,!0)};case"knock":{let u=Wr(e,i.x,i.z,2,7);if(!u.length)return null;let d=js(u);return{name:s,at:{x:d.x,y:1.4,z:d.z},count:js([2,3,3,5])}}case"footsteps":return{name:s,duration:He(18,34)};case"silence":return t.entityActive||i.hidden?null:{name:s,duration:He(5.5,8.5)};case"march":{let u=l({min:18,max:28,visible:!0,maxAngle:.7});if(!u)return null;let d=i.x-u.x,f=i.z-u.z,m=Math.hypot(d,f),y=[];for(let p=0;p<=Math.floor((m-6)/4);p++)y.push({x:u.x+d/m*p*4,z:u.z+f/m*p*4});return{name:s,steps:y}}case"chalk":{let u=c(4,13);if(!u)return null;let d=js(r>=6?["measure","tally","left","right","measure"]:["left","right","tally","up"]);return{name:s,face:h(u),kind:d,y:He(1.2,1.6),tilt:He(-.12,.12)}}case"scrawl":{let u=c(3,11);if(!u)return null;let d=js(["HOW TALL ARE YOU","TURN AROUND","ALMOST DONE","STAND UP STRAIGHT","SAY YOUR NAME","THANK YOU FOR YOUR STRIDE"]);return{name:s,face:h(u),text:d,tilt:He(-.05,.05),at:Yr(i,4,9,!0)}}case"chair":{let u=l({min:3.5,max:8,visible:!0,minAngle:2.1});return u?{name:s,x:u.x,z:u.z,rot:gh(u,i)}:null}case"phone":{let u=l({min:12,max:22,visible:!1,clear:!0});return u?{name:s,x:u.x,z:u.z,cx:u.cx,cz:u.cz}:null}case"whisper":{let u=Math.random()<.5?1:-1;return{name:s,at:{x:i.x-a.x*.5-a.z*u*.6,y:1.65,z:i.z-a.z*.5+a.x*u*.6},syllables:5+Math.floor(Math.random()*7)}}case"tape":return{name:s,at:Yr(i,9,20),duration:He(1,2.2),snap:He(3,4.5)};case"glimpse":{if(!o)return null;let u=Math.random()<.5,d=l({min:13,max:27,visible:!0,minAngle:u?.55:0,maxAngle:u?1.15:.5});return d?{name:s,spot:d,mode:js(["stand","stand","measure"]),hold:He(.8,1.7)}:null}case"blackout":return{name:s,x:i.x,z:i.z,duration:He(6,10),breathAt:Yr(i,2,4,!0),breathDelay:He(2,4)};case"redshift":return{name:s,x:i.x,z:i.z,duration:He(9,16)};case"stalk":{if(!o)return null;let u=l({min:14,max:24,visible:!1,minAngle:1.7});return u?{name:s,spot:u}:null}case"hunt":{if(!o)return null;let u=l({min:17,max:27,visible:!1});return u?{name:s,spot:u,x:i.x,z:i.z,speed:r>=9?2.9:2.7}:null}default:return null}}function kd(s,t){t.name==="glimpse"?s.appear(t.spot,"glimpse",{mode:t.mode,hold:t.hold,life:28}):t.name==="stalk"?s.appear(t.spot,"stalk"):t.name==="hunt"&&s.startHunt(t.spot,t.speed)}var xh=(s,t)=>s+Math.random()*(t-s),Tl=class{constructor(t){this.game=t,this.sched=new wl,this.remote=!1,this.reset()}reset(){this.dispose(),this.sched.reset(),this.clock=0,this.tasks=[],this.silence=null,this.follower=null,this.phone=null,this.chair=null,this.marks=[],this.tension=0,this.spike=0,this.glitch=0}get grace(){return this.sched.grace}set grace(t){this.sched.grace=t}get timer(){return this.sched.timer}set timer(t){this.sched.timer=t}get entityRest(){return this.sched.entityRest}set entityRest(t){this.sched.entityRest=t}dispose(){this.removePhone(),this.removeChair();for(let t of this.marks??[])oi(t);this.marks=[]}later(t,e){this.tasks.push({at:this.clock+t,fn:e})}onPage(t){this.sched.onPage(t)}calm(t){this.sched.calm(t),this.follower=null,this.endSilence()}footstep(t,e){this.follower&&this.follower.pending.push({at:this.clock+xh(.34,.42),surface:t,loudness:e})}around(t,e,i=!1){let{player:n}=this.game,r=n.heading(),a=Math.atan2(r.z,r.x)+(i?Math.PI:0)+xh(-1,1)*(i?.8:Math.PI),l=xh(t,e);return{x:n.pos.x+Math.cos(a)*l,y:1.3,z:n.pos.z+Math.sin(a)*l}}run(t){let e=this.game;if(t==="chair"&&this.chair||t==="phone"&&this.phone)return!1;let i=e.localView(),n=Bd(t,{gen:e.gen,focus:i,players:[i],stage:e.state.stage,entityActive:e.entity.active,entityRest:this.sched.entityRest});return n?(kd(e.entity.brain,n),n.name==="blackout"&&e.state.stage>=6&&this.sched.soon("glimpse",n.duration-.6),this.perform(n),!0):!1}perform(t){let e=this.game,{player:i,audio:n,lights:r,ui:o}=e;switch(t.name){case"flicker":r.dim({x:t.x,z:t.z,radius:t.radius,level:.08,duration:t.duration,flicker:!0}),n.click(1500,.18,{x:t.x,y:2.9,z:t.z});break;case"distant":t.sound==="thud"?n.thud(t.at,1.5):n.clank(t.at);break;case"creak":n.creak(t.at);break;case"knock":n.knock(t.at,t.count);break;case"footsteps":this.follower={until:this.clock+t.duration,pending:[],still:0,extra:2};break;case"silence":this.silence={t:0,duration:t.duration,moved:0,last:i.pos.clone(),broken:!1},this.silence.dim=r.dim({x:i.pos.x,z:i.pos.z,radius:60,level:.42,duration:t.duration,ramp:.12}),n.click(700,.4),e.state.ruleKnown&&!e.state.silenceTaught&&o.subtitle("The hum has stopped.",3);break;case"march":t.steps.forEach((a,l)=>{r.dim({x:a.x,z:a.z,radius:3.6,level:0,duration:9-l*.55,delay:l*.62}),this.later(l*.62,()=>n.thud({x:a.x,y:2.8,z:a.z},.55))});break;case"chalk":this.addMark(t.face,t.kind,t.y,t.tilt);break;case"scrawl":{let a=`scrawl:${t.text}`;e.materials.decal(a,()=>rl(t.text,{color:"#33060a",seed:t.text.length}));let l=new ri;Js(l,`decal:${a}`,t.face,1.65,2.3,.575,t.tilt,.019),this.keepMark(l.build(e.materials)),n.scrape(t.at);break}case"chair":{if(this.chair)break;let a=new ri().frame(t.x,0,t.z,t.rot);Gr(a,e.materials,"chair",1);let l=a.build(e.materials);e.scene.add(l),this.chair={group:l,x:t.x,z:t.z,seen:0,age:0},this.later(.25,()=>n.scrape({x:t.x,y:.2,z:t.z}));break}case"phone":this.placePhone(t);break;case"whisper":n.whisper(t.at,t.syllables);break;case"tape":n.tapeOut(t.at,t.duration),this.later(t.snap,()=>n.tapeSnap(t.at));break;case"glimpse":r.dim({x:t.spot.x,z:t.spot.z,radius:4.5,level:.3,duration:8,flicker:!0});break;case"blackout":r.dim({x:t.x,z:t.z,radius:42,level:0,duration:t.duration,ramp:.08}),n.thud(null,.9),e.state.torchHinted||(e.state.torchHinted=!0,o.toast("[F] Flashlight")),this.later(t.breathDelay,()=>n.breath(t.breathAt,1.6,!0));break;case"redshift":r.dim({x:t.x,z:t.z,radius:34,duration:t.duration,ramp:4,tint:[.85,.07,.04]}),n.swell();break;case"hunt":{let a={x:t.spot.x,y:2,z:t.spot.z};n.tapeOut(a,1.8),this.later(2,()=>{n.tapeSnap(a),n.stinger(.5)}),r.dim({x:t.x,z:t.z,radius:30,level:.45,duration:5,flicker:!0}),e.state.hunted||(e.state.hunted=!0,this.later(2.5,()=>o.toast("It has started measuring. Break line of sight. Hide. Lights off.",6)));break}default:break}}inView(t,e){return ll(this.game.gen,this.game.localView(),t,e)}addMark(t,e,i,n){let{materials:r}=this.game,o=`chalk:${e}`;r.decal(o,()=>ol(e));let a=new ri;Js(a,`decal:${o}`,t,i,.6,.6,n,.018),this.keepMark(a.build(r))}keepMark(t){this.game.scene.add(t),this.marks.push(t),this.marks.length>30&&oi(this.marks.shift())}placePhone(t){let e=this.game;this.removePhone(),e.world.reserve(t.cx,t.cz);let i=new ri().frame(t.x,0,t.z,0);Gr(i,e.materials,"phone",3);let n=i.build(e.materials);e.scene.add(n);let r=Ad(t);e.world.extraColliders.push(r),this.phone={x:t.x,z:t.z,cx:t.cx,cz:t.cz,group:n,collider:r,ring:.5,age:0,answered:!!t.answered}}removePhone(){if(!this.phone)return;let{world:t,gen:e}=this.game;oi(this.phone.group);let i=t.extraColliders.indexOf(this.phone.collider);i>=0&&t.extraColliders.splice(i,1),e.reserved.delete(_e(this.phone.cx,this.phone.cz)),this.phone=null}removeChair(){this.chair&&(oi(this.chair.group),this.chair=null)}answerPhone(){let t=this.game,e=this.phone;if(!(e&&!e.answered&&Math.hypot(t.player.pos.x-e.x,t.player.pos.z-e.z)<3)){t.audio.click(300,.4),t.ui.subtitle("Dead line. No dial tone. Just the hum, coming through the earpiece.",3.5);return}this.remote?t.mp.send({t:"answerPhone"}):this.takeCall(t.state.phonesAnswered++)}takeCall(t){let e=this.game;this.phone&&(this.phone.answered=!0,this.phone.age=0);let i=ph[Math.min(ph.length-1,t)];e.audio.click(700,.6),e.voice.play(i,{onLine:n=>e.ui.subtitle(`PHONE: \u201C${n}\u201D`,9),pitch:.75,rate:.82,onDone:()=>{e.ui.subtitle("The line clicks dead.",2.5),e.audio.click(400,.6),e.state.composure=Math.max(0,e.state.composure-.12),!this.remote&&e.state.stage>=6&&this.sched.soon("glimpse",12)}})}endSilence(){if(!this.silence)return;let{lights:t}=this.game;t.dimmers=t.dimmers.filter(e=>e!==this.silence.dim),this.silence=null}silenceBroken(t,e=""){let i=this.game;this.silence&&(this.silence.broken=!0),i.audio.stinger(t?.8:.55),this.spike=1,this.glitch=1,i.state.composure=Math.max(0,i.state.composure-(t?.2:.08)),t||i.ui.toast(`${e} moved.`,3.5)}update(t){let e=this.game,{audio:i,state:n,entity:r}=e;this.clock+=t;for(let a=this.tasks.length-1;a>=0;a--)this.clock>=this.tasks[a].at&&this.tasks.splice(a,1)[0].fn();if(this.remote||(this.sched.tick(t,r.active),this.sched.schedule(t,{stage:n.stage,entityActive:r.active,silent:!!this.silence,busy:e.voice.active,pace:1-(1-n.composure)*.25,run:a=>this.run(a)})),this.updateSilence(t),this.updateFollower(t),this.updateChair(t),this.updatePhone(t),n.composure<.35&&Math.random()<t*.045*(1-n.composure))if(Math.random()<.5)i.whisper(this.around(1,3,!0),3+Math.floor(Math.random()*4));else for(let a=0;a<3;a++)this.later(a*.45,()=>i.footstep(e.surface,.7,this.around(2,4,!0)));let o=[.04,.12,.25,.38,.48,.62][El(n.stage)];r.state==="glimpse"&&r.distance<35&&(o+=.15),r.state==="stalk"&&(o+=r.distance<14?.4:r.distance<35?.22:0),r.state==="hunt"&&r.distance<40&&(o=1),this.tension+=(Math.min(1,o)-this.tension)*(1-Math.exp(-t*.8)),this.spike=Math.max(0,this.spike-t*.9),this.glitch=Math.max(0,this.glitch-t*1.8)}updateSilence(t){let e=this.silence;if(!e)return;let i=this.game;e.t+=t,e.t>1.1&&(e.moved+=Math.hypot(i.player.pos.x-e.last.x,i.player.pos.z-e.last.z)),e.last.copy(i.player.pos),!e.broken&&!e.reported&&e.moved>.55&&i.state.ruleKnown&&i.mode!=="spectate"&&(e.reported=!0,this.remote?i.mp.send({t:"brokeSilence"}):(this.silenceBroken(!0),this.sched.entityRest=0,this.sched.soon(El(i.state.stage)>=3?"stalk":"glimpse",e.duration-e.t+1.5))),!e.passed&&e.t>e.duration*.55&&(e.passed=!0,i.audio.breath(this.around(1.2,2.2,!0),1.8,!0)),e.t>=e.duration&&(i.state.ruleKnown&&!e.broken&&!e.reported&&(i.state.composure=Math.min(1,i.state.composure+.07),i.state.silenceTaught=!0),this.silence=null,i.audio.click(900,.35))}updateFollower(t){let e=this.follower;if(!e)return;let i=this.game;e.still=i.player.speed<.3?e.still+t:0;for(let n=e.pending.length-1;n>=0;n--){if(this.clock<e.pending[n].at)continue;let r=e.pending.splice(n,1)[0];i.audio.footstep(r.surface,r.loudness*.75,this.around(5,6.5,!0))}if(e.still>.55&&e.extra>0&&e.walked){e.walked=!1;let n=i.surface;for(let r=0;r<e.extra;r++)this.later(r*.62,()=>i.audio.footstep(n,.85,this.around(4,5,!0)));e.extra=Math.max(0,e.extra-(Math.random()<.4?1:0))}i.player.speed>1&&(e.walked=!0),this.clock>e.until&&(this.follower=null)}updateChair(t){let e=this.chair;if(!e)return;let{player:i}=this.game;e.age+=t;let n=Math.hypot(i.pos.x-e.x,i.pos.z-e.z),r=this.inView(e.x,e.z);r&&(e.seen+=t),(e.seen>.6&&!r||n>30||e.age>90&&!r)&&this.removeChair()}updatePhone(t){let e=this.phone;if(!e)return;let i=this.game;e.age+=t;let n=Math.hypot(i.player.pos.x-e.x,i.player.pos.z-e.z);e.answered?!this.remote&&e.age>15&&(n>14||e.age>60)&&!this.inView(e.x,e.z)&&this.removePhone():(e.ring-=t,e.ring<=0&&(e.ring=4.2,n<55&&i.audio.ring({x:e.x,y:.9,z:e.z})),!this.remote&&(e.age>70||n>50)&&this.removePhone())}};function zd(s,t,e,i=2.6){let n=t.position,r=new I;for(let o=.05;o<i;o+=.05){r.copy(n).addScaledVector(e,o);let a=fe(r.x),l=fe(r.z),c=[[s.west(a,l),r.x-a*3,0],[s.north(a,l),r.z-l*3,1],[s.west(a+1,l),(a+1)*3-r.x,2],[s.north(a,l+1),(l+1)*3-r.z,3]];for(let[h,u,d]of c){if(h!==Ht.WALL||u>.12)continue;let f=Hr(a,l,d);if(e.x*f.nx+e.z*f.nz>=0)continue;let m=d%2===0?r.z:r.x,y=d%2===0?We(l):We(a),p=Math.max(y-1.05,Math.min(y+1.05,m));return d%2===0?f.z=p:f.x=p,{face:f,y:Math.max(.45,Math.min(2.5,r.y)),t:o}}}return null}var Al=class{constructor(t){this.game=t,this.target=null,this.delay=0,this.beepTimer=0,this.signal=0}reset(t=3){this.removeTarget(),this.delay=t,this.signal=0}removeTarget(){let t=this.target;if(!t)return;let{world:e,gen:i}=this.game;oi(t.group);let n=e.extraColliders.indexOf(t.collider);n>=0&&e.extraColliders.splice(n,1),i.reserved.delete(_e(t.cx,t.cz)),this.target=null}lightUp(t,e){let i=Math.round((t-3/2)/6),n=Math.round((e-3/2)/6);this.game.lights.info(i,n).state="steady"}spawnPage(){let t=this.game,e=t.state.stage;this.placePage(e,mh(t.gen,t.localView(),Ud[e]))}placePage(t,e){let i=this.game;this.removeTarget(),i.world.reserve(e.cx,e.cz);let n=qr[t],{x:r,z:o}=e,a=new ri().frame(r,0,o,0),l=[.16,.085,.034];a.box("paint",-.34,.66,-.28,.34,.71,.28,l);for(let u of[-.29,.25])for(let d of[-.23,.19])a.box("paint",u,0,d,u+.04,.66,d+.04,l);if(n.kind==="tape"){a.box("metal",-.2,.71,-.13,.2,.8,.13,[.09,.09,.1]),a.box("paint",-.13,.801,-.07,.13,.806,.05,[.55,.5,.34]);for(let u of[-.065,.065])pe(a,"flat",u,.808,-.005,.03,.006,[.01,.01,.01]);i.materials.glow("led",()=>pn("","#ff2a14","#ff2a14",8,8),2.6),a.box("glow:led",.13,.801,.08,.16,.815,.105,[1,1,1])}else{let u=`page${t%3}`;i.materials.decal(u,()=>_d(t%3)),a.quad(`decal:${u}`,[[-.15,.716,.19],[.13,.716,.2],[.14,.716,-.17],[-.14,.716,-.18]],[0,1,0]),pe(a,"paint",.24,.72,.02,.008,.2,[.7,.45,.03],Math.PI/2)}let c=a.build(i.materials);i.scene.add(c);let h=Td(e);i.world.extraColliders.push(h),this.lightUp(r,o),this.target={type:"page",x:r,z:o,cx:e.cx,cz:e.cz,group:c,collider:h}}spawnExit(){let t=this.game,e=t.localView(),i=mh(t.gen,e,Fd);this.placeExit(i,gh(i,e)),t.entity.vanish("quiet")}placeExit(t,e){let i=this.game;this.removeTarget(),i.world.clearArea(t.cx,t.cz,1);for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++)i.gen.reserved.add(_e(t.cx+u,t.cz+h));for(let h=-1;h<=1;h+=2)for(let u=-1;u<=1;u+=2)i.world.rebuild(ie(t.cx+u,8),ie(t.cz+h,8));let{x:n,z:r}=t,o=new ri().frame(n,0,r,e),a=[.5,.47,.36];o.box("paint",-.68,0,-.13,-.54,2.46,.13,a),o.box("paint",.54,0,-.13,.68,2.46,.13,a),o.box("paint",-.68,2.34,-.13,.68,2.46,.13,a),o.box("paint",-.54,.02,-.04,.54,2.34,.04,[.09,.14,.12]),pe(o,"metal",.4,1.08,.085,.045,.08,[.75,.62,.25],Math.PI/2),i.materials.glow("seam",()=>pn("","#fff6dc","#fff6dc",8,8),3.4);for(let[h,u,d,f]of[[-.545,.02,-.525,2.34],[.525,.02,.545,2.34],[-.545,2.315,.545,2.34],[-.545,.005,.545,.03]])o.box("glow:seam",h,u,.041,d,f,.047,[1,1,1],"nz");i.materials.glow("plate",()=>pn("SUITE 6B","#c9b78a","#1d150a",256,72,"bold 42px Georgia"),.5),o.quad("glow:plate",[[-.24,1.66,.05],[.24,1.66,.05],[.24,1.8,.05],[-.24,1.8,.05]],[0,0,1]);let l=o.build(i.materials);i.scene.add(l);let c=Cd(t,e);i.world.extraColliders.push(c),this.lightUp(n,r),this.target={type:"exit",x:n,z:r,cx:t.cx,cz:t.cz,group:l,collider:c,followTimer:6,darkTimer:8},i.audio.swell(),i.audio.creak({x:n,y:1.5,z:r})}completePage(){let t=this.game;this.removeTarget(),t.state.stage++,t.state.stage>=2&&(t.state.ruleKnown=!0),this.delay=Od(t.state.stage),t.director.onPage(t.state.stage),t.save()}strength(){let t=this.target;if(!t)return 0;let{player:e}=this.game,i=t.x-e.pos.x,n=t.z-e.pos.z,r=Math.hypot(i,n)||1,o=e.heading(),a=((i*o.x+n*o.z)/r+1)/2,l=Math.max(0,1-r/65);return r<4?.85+a*.15:Math.min(1,.04+a**3*.64+l*.32)}update(t,e){let i=this.game;if(i.mp)this.target&&this.lightUp(this.target.x,this.target.z);else if(!this.target)this.delay-=t,this.delay<=0&&!i.entity.active&&(i.state.stage>=li?this.spawnExit():this.spawnPage(),i.state.stage>0&&i.ui.toast(this.target.type==="exit"?"The recorder is screaming.":"The recorder is picking something up.",4));else{let n=this.target,r=Math.hypot(n.x-i.player.pos.x,n.z-i.player.pos.z);n.type==="page"&&r>95?(this.removeTarget(),this.delay=2):n.type==="exit"&&this.updateFinale(t,n,r)}this.signal+=(this.strength()-this.signal)*(1-Math.exp(-t*7)),e?(this.beepTimer-=t,this.beepTimer<=0&&(this.target?(this.beepTimer=1.05-this.signal*.96,i.audio.beep(520+this.signal*900,.028,.035)):this.beepTimer=9)):this.beepTimer=0}updateFinale(t,e,i){let n=this.game,{player:r,entity:o,lights:a,audio:l}=n;if(e.darkTimer-=t,e.darkTimer<=0&&i<34){e.darkTimer=2.6;let c=(r.pos.x-e.x)/(i||1),h=(r.pos.z-e.z)/(i||1),u=9+Math.random()*4,d=r.pos.x+c*u,f=r.pos.z+h*u;a.dim({x:d,z:f,radius:8,level:.03,duration:40}),l.thud({x:d,y:2.8,z:f},.7)}if(e.followTimer-=t,e.followTimer<=0&&!o.active){let c=o.findSpot(r,{min:12,max:20,minAngle:1.9});c&&o.appear(c,"finale",{mode:"walk"}),e.followTimer=5}this.lightUp(e.x,e.z)}interactPoint(){let t=this.target;return t?new I(t.x,t.type==="exit"?Math.min(1.4,3):.76,t.z):null}};var Ci=[{name:"orange",css:"#ff9a3d",vest:[.85,.24,.015],chalk:[1,1,1]},{name:"blue",css:"#58b7ff",vest:[.03,.27,.75],chalk:[.35,.7,1]},{name:"green",css:"#7be05a",vest:[.08,.55,.04],chalk:[.45,1,.4]},{name:"pink",css:"#ff79c6",vest:[.75,.05,.33],chalk:[1,.45,.75]},{name:"violet",css:"#b894ff",vest:[.27,.1,.72],chalk:[.7,.5,1]},{name:"red",css:"#ff6257",vest:[.65,.025,.015],chalk:[1,.35,.3]}];var Cl={signed:"sign and walk through",stayed:"stay",falsified:"falsify"};function Vd(s){let t=/^(https|wss):/i.test(s.trim()),e=s.trim().replace(/^[a-z]+:\/\//i,"").replace(/[/?#].*$/,"");return e||(e="localhost"),!/:\d+$/.test(e)&&!t&&(e+=":7777"),`${t?"wss":"ws"}://${e}/ws`}var Mt=s=>document.getElementById(s),k_=["loading","title","mp","lobby","help","settings","pause","reader","journal","choice","cards","ending"],Rl=class{constructor(){this.toastTimer=0,this.subTimer=0;let t=document.querySelector("#signal .bars");this.bars=Array.from({length:14},(e,i)=>{let n=document.createElement("span");return n.style.height=`${22+i/13*78}%`,t.appendChild(n),n}),this.lastPrompt="";for(let e of document.querySelectorAll("[data-open]"))e.addEventListener("click",()=>Mt(e.dataset.open).classList.remove("hidden"));for(let e of document.querySelectorAll("[data-close]"))e.addEventListener("click",()=>e.closest(".screen").classList.add("hidden"))}show(...t){for(let e of k_)Mt(e).classList.toggle("hidden",!t.includes(e))}hud(t){Mt("hud").classList.toggle("hidden",!t)}locker(t){Mt("locker").classList.toggle("hidden",!t)}on(t,e){Mt(t).addEventListener("click",e)}bindSettings(t,e){for(let i of document.querySelectorAll("[data-setting]")){let n=i.dataset.setting;i.type==="checkbox"?i.checked=t[n]:i.value=t[n],i.addEventListener("input",()=>{t[n]=i.type==="checkbox"?i.checked:i.type==="range"?Number(i.value):i.value,e(n)})}}syncSetting(t,e){let i=document.querySelector(`[data-setting="${t}"]`);i&&(i.value=e)}toast(t,e=4){let i=Mt("toast");i.textContent=t,i.classList.add("show"),this.toastTimer=e}subtitle(t,e=4){let i=Mt("subtitle");i.textContent=t,i.classList.add("show"),this.subTimer=e}clearText(){this.toastTimer=this.subTimer=0,Mt("toast").classList.remove("show"),Mt("subtitle").classList.remove("show")}update(t){this.toastTimer>0&&(this.toastTimer-=t)<=0&&Mt("toast").classList.remove("show"),this.subTimer>0&&(this.subTimer-=t)<=0&&Mt("subtitle").classList.remove("show")}prompt(t){t!==this.lastPrompt&&(this.lastPrompt=t,Mt("prompt").textContent=t,Mt("reticle").classList.toggle("active",!!t))}meters(t,e,i){let n=(r,o,a,l)=>{let c=Mt(r);c.classList.toggle("show",a),c.classList.toggle("low",l),c.querySelector("b").style.width=`${Math.round(o*100)}%`};n("m-battery",t,e||t<.2,t<.2),n("m-stamina",i,i<.98,i<.3)}signal(t,e,i){if(Mt("signal").classList.toggle("hidden",!t),!t)return;let n=i?e+(Math.random()-.5)*.07:Math.random()*.12,r=Math.round(n*this.bars.length);this.bars.forEach((o,a)=>o.classList.toggle("on",a<r)),Mt("signal-label").textContent=i?"SIGNAL":"NO SIGNAL \u2014 KEEP WALKING"}rec(t,e,i){let n=l=>String(Math.floor(l)).padStart(2,"0");Mt("rec-tape").textContent=`SP ${Math.floor(t/3600)}:${n(t/60%60)}:${n(t%60)}`;let r=1432+t/60,o=e>=6&&(i||Math.sin(t*.21)>.985);o&&(r=252);let a=Math.floor(r/60)%24;Mt("rec-time").textContent=`${a%12||12}:${n(r%60)} ${a<12?"AM":"PM"}`,Mt("rec-date").textContent=o?"NOV. 21 1996":r>=1440?"NOV. 15 1996":"NOV. 14 1996"}reader({title:t,text:e="",scrawl:i="",style:n=""}){Mt("sheet").className=n,Mt("reader-title").textContent=t,Mt("reader-body").textContent=e,Mt("reader-scrawl").textContent=i,Mt("sheet").scrollTop=0}readerLine(t){let e=document.createElement("p");e.textContent=t,Mt("reader-body").appendChild(e),Mt("sheet").scrollTop=Mt("sheet").scrollHeight}journal({objective:t,entries:e,measurements:i,carbons:n,onOpen:r}){Mt("journal-objective").textContent=t;let o=(c,h)=>{Mt(c).replaceChildren(...h)},a=(c,h="")=>{let u=document.createElement("li");return u.textContent=c,u.className=h,u},l=(c,h)=>{let u=document.createElement("li"),d=document.createElement("button");return d.textContent=c,d.addEventListener("click",()=>r(h)),u.appendChild(d),u};o("journal-pages",e.length?e.map(c=>l(c.title,c)):[a("Nothing yet.")]),o("journal-file",Br.map((c,h)=>a(`${c.padEnd(8,".")} ${h<i?"ON FILE":"\u2014"}`,h<i?"taken":""))),o("journal-carbons",n.length?n.map(c=>l(c.title,c)):[a("None found.")])}choice(t,e=!1){Mt("choice-vote").classList.toggle("hidden",!e);let i=Mt("btn-falsify");i.disabled=t<3,i.textContent=t<3?`?????????  (carbon copies: ${t}/3)`:"Falsify the measurements. Fourteen inches off."}card(t,e){let i=Mt("card-text");t!==null&&(i.textContent=t),i.style.opacity=e?1:0}cardSkip(t){Mt("card-skip").style.visibility=t?"visible":"hidden"}endingStart(){Mt("ending-lines").replaceChildren(),Mt("ending-footer").classList.add("hidden")}endingLine(t){let e=document.createElement("p");e.textContent=t,Mt("ending-lines").appendChild(e),Mt("ending-lines").scrollTop=Mt("ending-lines").scrollHeight}endingFooter(t,e){Mt("ending-title").textContent=t,Mt("ending-stats").textContent=e,Mt("ending-footer").classList.remove("hidden")}bindMultiplayer(t,e){for(let n of["mp-name","mp-address"])Mt(n).addEventListener("keydown",r=>{r.key==="Enter"&&t()});let i=Mt("chat-input");i.addEventListener("keydown",n=>{if(n.stopPropagation(),n.key==="Enter"){let r=i.value.trim();r&&e(r),this.closeChat()}else n.key==="Escape"&&this.closeChat()})}multiplayerForm(t,e){Mt("mp-name").value=t,Mt("mp-address").value=e,this.multiplayerStatus(""),Mt("mp").classList.remove("hidden")}multiplayerValues(){return{name:Mt("mp-name").value.trim().slice(0,16),address:Mt("mp-address").value.trim()}}multiplayerStatus(t,e=!1){Mt("mp-status").textContent=t,Mt("mp-status").classList.toggle("error",e)}lobby(t,e,i){Mt("lobby-players").replaceChildren(...t.map(o=>{let a=document.createElement("li");return a.textContent=`${o.name}${o.id===e?" (you)":""}${o.leader?" \u2014 lead surveyor":""}`,a.style.color=Ci[o.color]?.css??"",a}));let n=t.find(o=>o.leader),r=n?.id===e;Mt("lobby-start").classList.toggle("hidden",!r||i!=="lobby"),Mt("lobby-note").textContent=i!=="lobby"?"A survey is in progress. You will drop in shortly.":r?`Start when everyone is in. Up to ${6} players. Friends can also join later.`:`Waiting for ${n?.name??"the lead surveyor"} to start.`}get chatOpen(){return!Mt("chat-input").classList.contains("hidden")}openChat(){let t=Mt("chat-input");t.classList.remove("hidden"),Mt("chat").classList.add("open"),t.value="",setTimeout(()=>t.focus(),0)}closeChat(){let t=Mt("chat-input");t.classList.add("hidden"),Mt("chat").classList.remove("open"),t.blur()}chatLine(t,e,i){let n=document.createElement("div"),r=document.createElement("b");r.textContent=`${t}: `,r.style.color=e??"",n.append(r,document.createTextNode(i));let o=Mt("chat-log");for(o.appendChild(n);o.children.length>8;)o.firstChild.remove();setTimeout(()=>n.classList.add("old"),12e3)}clearChat(){Mt("chat-log").replaceChildren()}team(t){let e=Mt("team");if(!t){e.replaceChildren();return}e.replaceChildren(...t.map(i=>{let n=document.createElement("div");return n.textContent=`${i.name}  ${i.out?"on file":`${Math.round(i.distance)} m`}`,n.style.color=i.color,n}))}spectate(t){Mt("spectate").textContent=t??""}pauseNote(t){Mt("pause-note").textContent=t?"The shared world keeps going. While this menu is open, the Surveyor leaves you alone.":"Progress is saved after every page.",Mt("btn-quit").textContent=t?"Leave the server":"Quit to title"}endingButton(t){Mt("btn-ending").textContent=t}canContinue(t){Mt("btn-continue").classList.toggle("hidden",!t)}};var $r=new I;function Ri(s,t,e,i,n,r){let o=2*Math.PI*n/4,a=Math.max(r-2*n,0),l=Math.PI/4;$r.copy(t),$r[i]=0,$r.normalize();let c=.5*o/(o+a),h=1-$r.angleTo(s)/l;return Math.sign($r[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Il=class s extends Si{constructor(t=1,e=1,i=1,n=2,r=.1){let o=n*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:n,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new I,c=new I,h=new I(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,y=new I,p=.5/o;for(let g=0,S=0;g<u.length;g+=3,S+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/m)){case 0:y.set(1,0,0),f[S+0]=Ri(y,c,"z","y",r,i),f[S+1]=1-Ri(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),f[S+0]=1-Ri(y,c,"z","y",r,i),f[S+1]=1-Ri(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),f[S+0]=1-Ri(y,c,"x","z",r,t),f[S+1]=Ri(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),f[S+0]=1-Ri(y,c,"x","z",r,t),f[S+1]=1-Ri(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),f[S+0]=1-Ri(y,c,"x","y",r,t),f[S+1]=1-Ri(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),f[S+0]=Ri(y,c,"x","y",r,t),f[S+1]=1-Ri(y,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};function Hd(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Ie,c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Gd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<o[h].length;++y)f.push(o[h][y][d]);let m=Gd(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Gd(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Be(o,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){let y=h.getComponent(d,m);a.setComponent(d+u,m,y)}}else o.set(h.array,l);l+=h.count*e}return n!==void 0&&(a.gpuType=n),a}var ds=[.042,.062,.095],fs=[.024,.035,.056],Zr=[.06,.03,.012],ps=[.17,.085,.026],_h=[.05,.027,.012],we=[.012,.012,.013],xn=[.32,.31,.28],Wd=[.09,.085,.035],ms=[.05,.047,.02],yh=[.62,.56,.4],z_=[.72,.43,.015],V_=[.78,.8,.72],G_=[{skin:[.4,.21,.125],hair:[.045,.022,.01],style:"short",stubble:!0},{skin:[.56,.34,.235],hair:[.012,.01,.01],style:"short",glasses:!0},{skin:[.13,.06,.032],hair:[.01,.007,.006],style:"short",beard:!0},{skin:[.5,.28,.175],hair:[.16,.05,.012],style:"ponytail"},{skin:[.23,.11,.055],hair:[.014,.009,.008],style:"bun",glasses:!0},{skin:[.58,.36,.26],hair:[.25,.23,.2],style:"short",mustache:!0}],gs=(s,t,e)=>s.map((i,n)=>i+(t[n]-i)*e),_n=(s,t)=>s.map(e=>e*t);function H_(s,t){let e=1;for(;e<s.length-1&&s[e][0]<t;)e++;let i=s[e-1],n=s[e],r=Oc.clamp((t-i[0])/(n[0]-i[0]||1),0,1);return[t,i[1]+(n[1]-i[1])*r,i[2]+(n[2]-i[2])*r,(i[3]??0)+((n[3]??0)-(i[3]??0))*r]}function vh(s,t,e,i){let n=r=>Math.sign(r)*Math.abs(r)**i;return[n(Math.sin(t))*(s[1]+e),s[0],(s[3]??0)+n(Math.cos(t))*(s[2]+e)]}function Qd(s,t){let e=new Ie;return e.setAttribute("position",new $t(s,3)),e.setIndex(t),e.computeVertexNormals(),e}function ci(s,{square:t=1,segments:e=18}={}){let i=[],n=[];for(let r of s)for(let o=0;o<e;o++)i.push(...vh(r,o/e*Math.PI*2,0,t));for(let r=0;r<s.length-1;r++)for(let o=0;o<e;o++){let a=r*e+o,l=r*e+(o+1)%e;n.push(a,l,a+e,l,l+e,a+e)}for(let r of[!1,!0]){let o=s[r?s.length-1:0],a=i.length/3;i.push(0,o[0],o[3]??0);for(let l=0;l<e;l++)i.push(...vh(o,l/e*Math.PI*2,0,t));for(let l=0;l<e;l++){let c=a+1+l,h=a+1+(l+1)%e;r?n.push(a,c,h):n.push(a,h,c)}}return Qd(i,n)}function Vn(s,{y0:t,y1:e,from:i,to:n,inflate:r,square:o=1,across:a=24,up:l=10}){let c=[],h=[];for(let d=0;d<=l;d++){let f=t+(e-t)*d/l,m=H_(s,f),y=typeof i=="function"?i(f):i,p=typeof n=="function"?n(f):n;for(let g=0;g<=a;g++)c.push(...vh(m,y+(p-y)*g/a,r,o))}let u=a+1;for(let d=0;d<l;d++)for(let f=0;f<a;f++){let m=d*u+f;h.push(m,m+1,m+u,m+1,m+u+1,m+u)}return Qd(c,h)}var Ve=(s,t,e,i=0,n=0,r=0)=>{let o=Math.max(s,t,e)<.025?9:14;return new Ei(1,o,Math.round(o*.7)).scale(s,t,e).translate(i,n,r)},Zt=(s,t,e,i,n,r,o=.012)=>new Il(s,t,e,Math.max(s,t,e)>.1?2:1,Math.min(o,Math.min(s,t,e)*.49)).translate(i,n,r),xs=(s,t,e,i,n,r,o=10)=>new Ke(s,t,e,o).translate(i,n,r),Oi=(s,t,e,i,n,r,o=Math.PI*2)=>new fi(1,e/s,5,20,o).rotateX(Math.PI/2).scale(s,s,t).translate(i,n,r),Gn=(s,t,e=24)=>new Sr(new zs(s.map(i=>new I(...i))),e,t,5,!1);function Xd(s,t,e=!1){let i=s.index?s.toNonIndexed():s;i!==s&&s.dispose(),e||i.deleteAttribute("uv");let n=i.attributes.position,r=new Float32Array(n.count*3);for(let o=0;o<n.count;o++)r.set(typeof t=="function"?t(n.getX(o),n.getY(o),n.getZ(o)):t,o*3);return i.setAttribute("color",new Be(r,3)),i}function W_(s){let t=document.createElement("canvas");t.width=t.height=4;let e=t.getContext("2d");e.fillStyle=s,e.fillRect(0,0,4,4);let i=new Yi(t);return i.colorSpace=Ne,i}function X_(s){let t=document.createElement("canvas");t.width=256,t.height=128;let e=t.getContext("2d");e.fillStyle="#d8cfae",e.fillRect(4,4,248,120),e.strokeStyle="#2a2418",e.lineWidth=5,e.strokeRect(12,12,232,104),e.fillStyle="#2a2418",e.textAlign="center",e.font='bold 27px "Courier New", monospace',e.fillText("CALDER & VOSS",128,46),e.font='17px "Courier New", monospace',e.fillText("SURVEYING",128,66),e.font='bold 40px "Courier New", monospace',e.fillText(`CREW 0${s}`,128,106);let i=new Yi(t);return i.colorSpace=Ne,i.anisotropy=4,i}var qd=[[-.1,.12,.085],[-.05,.158,.103],[.03,.163,.108],[.1,.153,.1]],Kr=[[0,.158,.102],[.11,.152,.099],[.24,.172,.114],[.37,.2,.122],[.46,.213,.11],[.52,.192,.09],[.555,.12,.07],[.575,.06,.055]],q_=[[-.455,.058,.062],[-.4,.062,.067],[-.25,.075,.081],[-.08,.087,.094],[.01,.078,.086],[.05,.04,.045]],Yd=[[-.345,.052,.057],[-.3,.057,.063],[-.2,.056,.064,-.006],[-.09,.064,.072,-.008],[0,.063,.068],[.04,.04,.045]],Y_=[[-.33,.044,.047],[-.18,.052,.055],[-.06,.063,.065],[.01,.066,.066],[.045,.048,.05],[.062,.018,.02]],$d=[[-.255,.034,.037],[-.22,.037,.04],[-.11,.05,.052],[-.02,.047,.049],[.035,.032,.034]],$_=[[.066,.026,.028,.048],[.078,.05,.056,.033],[.096,.07,.078,.018],[.122,.081,.092,.008],[.158,.088,.101,.001],[.192,.091,.103,-.003],[.228,.087,.101,-.007],[.258,.067,.081,-.009],[.276,.03,.038,-.009]],Zd=[[.222,.108,.125,-.004],[.252,.106,.121,-.006],[.285,.092,.105,-.008],[.312,.064,.075,-.008],[.328,.022,.026,-.008]],Z_=[[.215,.128,.152,.006],[.222,.126,.149,.006],[.232,.109,.127,-.002]],Kd=.43,Jd=.38,jd=.03,K_=.067;function tf(s,t){let e=Ci[t]?t:0,{vest:i,chalk:n}=Ci[e],r=G_[e],{skin:o,hair:a}=r,l=new Qe,c=new Map,h=($,gt,G,it)=>{let Q=new Qe;return Q.position.set(gt,G,it),$.add(Q),Q},u=($,gt,G,it="actor")=>{let Q=c.get($);Q||c.set($,Q=new Map),Q.has(it)||Q.set(it,[]),Q.get(it).push(Xd(gt,G))},d=($,gt,G)=>u($,gt,G,"actorGloss"),f=($,gt,G=V_)=>u($,gt,G,"actorRetro"),m=($,gt,G,it,Q=!1)=>{let Pt=new Pe(Xd(gt,G,Q),typeof it=="string"?s.get(it):it);return $.add(Pt),Pt},y=($,gt,G)=>s.glow($,()=>W_(gt),G),p=h(l,0,.9,0);u(p,ci(qd,{square:.78}),ds);let g={square:.78,from:0,to:Math.PI*2,across:40,up:2};u(p,Vn(qd,{...g,y0:.045,y1:.088,inflate:.009}),Zr),d(p,Zt(.06,.042,.016,0,.066,.118),xn),d(p,Zt(.03,.02,.018,0,.066,.119),we),u(p,Zt(.075,.095,.05,-.115,.012,.123,.02),gs(Wd,n,.4)),u(p,Zt(.082,.03,.056,-.115,.052,.123),ms);for(let[$,gt]of[[-.128,0],[-.103,.012]])u(p,xs(.008,.008,.05,$,.083+gt,.123,8),gs(n,[.9,.9,.85],.35));d(p,new Ke(.048,.048,.034,18).rotateZ(Math.PI/2).translate(.183,.02,.02),z_),d(p,new Ke(.016,.016,.044,10).rotateZ(Math.PI/2).translate(.183,.02,.02),we),u(p,Zt(.07,.1,.055,.1,.01,-.12),Zr),u(p,Zt(.07,.1,.055,-.07,.01,-.12),ms);let S=[-1,1].map($=>{let gt=h(p,$*.092,-jd,0);u(gt,ci(q_,{square:.9}),ds),u(gt,Zt(.036,.13,.105,$*.07,-.24,.004,.014),ds),u(gt,Zt(.042,.035,.112,$*.072,-.18,.004),fs),d(gt,Ve(.007,.007,.007,$*.094,-.19,.004),xn);let G=h(gt,0,-Kd,0);u(G,ci(Yd,{square:.9}),ds),d(G,Ve(.056,.072,.034,0,-.025,.056),we),u(G,Oi(.065,.072,.007,0,.008,-.002),we),u(G,Oi(.062,.069,.007,0,-.062,-.004),we),f(G,Vn(Yd,{y0:-.275,y1:-.238,from:0,to:Math.PI*2,inflate:.004,square:.9,up:2})),u(G,Oi(.054,.06,.012,0,-.335,0),fs);let it=h(G,0,-Jd,0);u(it,ci([[-.025,.053,.064,.004],[.03,.05,.058],[.075,.054,.061]],{square:.85}),_h),u(it,Oi(.054,.061,.009,0,.074,0),Zr),u(it,Zt(.112,.064,.2,0,-.021,.041,.03),_h),u(it,Ve(.056,.034,.056,0,-.028,.113),_n(_h,.7)),d(it,Zt(.123,.026,.232,0,-.054,.047,.012),we);for(let Q=0;Q<3;Q++)u(it,Zt(.062,.007,.01,0,.016-Q*.003,.062+Q*.023,.003),yh);return{side:$,hip:gt,knee:G,ankle:it}}),b=h(p,0,.07,0);u(b,ci(Kr,{square:.76,segments:28}),ds),u(b,Vn(Kr,{...{square:.76,inflate:.004},y0:.01,y1:.55,from:-.05,to:.05,across:2,up:18}),fs),d(b,Zt(.012,.03,.008,0,.5,.103,.003),xn),u(b,Oi(.064,.062,.017,0,.568,.002),fs);for(let $ of[-1,1])u(b,Zt(.052,.022,.02,$*.04,.55,.064,.008),fs);let T=$=>.1+Math.max(0,$-.33)*3.4,E={from:T,to:$=>Math.PI*2-T($)};u(b,Vn(Kr,{square:.76,y0:.085,y1:.54,inflate:.012,across:36,up:18,...E}),i);for(let $ of[.15,.235])f(b,Vn(Kr,{square:.76,y0:$,y1:$+.038,inflate:.0155,across:36,up:2,...E}));for(let $ of[.66,Math.PI-.52,Math.PI+.52,Math.PI*2-.66])f(b,Vn(Kr,{square:.76,y0:.273,y1:.538,from:$-.09,to:$+.09,inflate:.0155,across:4,up:14}));for(let $ of[-1,1])u(b,Zt(.088,.07,.018,$*.094,.104,.115),_n(i,.62)),u(b,Zt(.094,.018,.023,$*.094,.14,.115,.006),_n(i,.45));u(b,Zt(.052,.066,.008,-.09,.325,.136,.004),[.7,.68,.6]),u(b,Zt(.022,.026,.01,-.1,.336,.137,.003),_n(o,.8));for(let $ of[.31,.302])u(b,Zt(.034,.004,.01,-.09,$,.137,.001),we);d(b,Zt(.068,.104,.038,.092,.33,.152,.012),we);for(let $=0;$<4;$++)d(b,Zt(.046,.005,.006,.092,.292+$*.012,.172,.002),xn);d(b,Zt(.044,.026,.006,.092,.358,.172,.002),[.05,.14,.06]),d(b,xs(.006,.008,.07,.112,.415,.15,8),we),d(b,Gn([[.07,.375,.16],[.04,.35,.168],[.055,.26,.152],[.12,.2,.13],[.17,.14,.075]],.005),we);let C=m(b,Ve(.006,.006,.004,.073,.375,.173),[1,1,1],y("recorder-led","#5dff74",2.2));u(b,Zt(.29,.34,.125,0,.29,-.19,.045),Wd),u(b,Zt(.3,.115,.142,0,.43,-.19,.045),ms),u(b,Zt(.25,.085,.06,0,.17,-.236,.028),ms);for(let $ of[-1,1])u(b,Zt(.06,.15,.095,$*.157,.225,-.186,.026),ms),u(b,Zt(.022,.13,.012,$*.082,.4,-.264,.004),Zr),d(b,Zt(.032,.024,.014,$*.082,.358,-.267,.004),xn),u(b,Gn([[$*.1,.47,-.17],[$*.116,.567,-.07],[$*.122,.574,.01],[$*.126,.5,.102],[$*.132,.39,.132],[$*.145,.25,.127],[$*.175,.16,.06],[$*.15,.16,-.12]],.016,40),ms);u(b,Oi(.15,.121,.008,0,.395,.004,Math.PI),ms),d(b,Zt(.036,.026,.018,0,.395,.136,.005),we),u(b,new Ke(.042,.042,.34,18).rotateZ(Math.PI/2).translate(0,.525,-.19),yh);for(let $ of[-1,1])u(b,new fi(.044,.007,6,20).rotateY(Math.PI/2).translate($*.09,.525,-.19),Zr),u(b,new fi(.022,.004,5,16).rotateY(Math.PI/2).translate($*.171,.525,-.19),_n(yh,.5));d(b,xs(.032,.032,.15,.2,.255,-.186),xn),d(b,xs(.016,.018,.03,.2,.345,-.186),we),m(b,new hn(.2,.1).rotateY(Math.PI).translate(0,.284,-.2545),[1,1,1],s.actorDecal(`crew${e}`,()=>X_(e+1)),!0),d(b,Gn([[-.12,.46,-.23],[-.145,.62,-.245],[-.155,.8,-.25]],.004,12),we);let x=m(b,Ve(.013,.013,.013,-.155,.81,-.25),[1,1,1],y(`beacon${e}`,Ci[e].css,2.4)),w=h(b,0,.55,0);u(w,ci([[-.01,.054,.056],[.06,.047,.05,.004],[.12,.05,.052,.006]]),o);let R=h(w,0,.012,0),P=gs(o,a,.34);u(R,ci($_,{square:.92,segments:30}),r.stubble||r.beard?($,gt,G)=>gt<.135&&G>.02?P:o:o);let D=[];for(let $ of[-1,1])u(R,Ve(.0175,.0092,.008,$*.033,.176,.0955),[.68,.65,.58]),d(R,Ve(.0066,.0068,.004,$*.032,.1755,.102),r.skin[0]>.3?[.045,.03,.015]:[.016,.008,.003]),d(R,Ve(.0031,.0033,.003,$*.032,.1755,.105),we),u(R,Ve(.0192,.0036,.008,$*.033,.1868,.0975),_n(o,.82)),u(R,Zt(.04,.0075,.012,$*.034,.199,.099,.0035),a),D.push(m(R,Ve(.0188,.0105,.0095,$*.033,.1765,.098),_n(o,.88),"actor")),u(R,Ve(.012,.028,.019,$*.091,.158,-.008),o),u(R,Ve(.005,.016,.01,$*.1,.158,-.006),_n(o,.62));u(R,ci([[.132,.012,.007,.103],[.14,.019,.017,.102],[.155,.012,.015,.1],[.19,.0075,.006,.097]],{segments:12}),gs(o,[.35,.08,.05],.12)),u(R,Ve(.023,.0042,.006,0,.1135,.0975),gs(o,[.2,.025,.02],.55)),u(R,Ve(.019,.0048,.006,0,.1055,.095),gs(o,[.3,.05,.035],.4)),u(R,new Ei(1,28,16,0,Math.PI*2,0,Math.PI*.5).scale(.097,.1,.113).rotateX(-.62).translate(0,.18,-.01),a);for(let $ of[-1,1])u(R,Zt(.012,.062,.022,$*.087,.176,.03,.005),a);if(r.style==="ponytail"&&(u(R,Ve(.034,.034,.03,0,.17,-.12),a),u(R,new fi(.024,.008,6,16).translate(0,.17,-.133),i),u(R,ci([[-.02,.006,.006,-.17],[.04,.03,.024,-.17],[.11,.034,.028,-.16],[.168,.02,.018,-.14]],{segments:12}),a)),r.style==="bun"&&u(R,Ve(.055,.052,.048,0,.15,-.118),a),r.beard){u(R,ci([[.052,.022,.022,.058],[.07,.056,.05,.046],[.092,.071,.06,.037],[.106,.067,.05,.034]],{segments:18}),a);for(let $ of[-1,1])u(R,Zt(.014,.075,.034,$*.079,.128,.026,.006),a)}if(r.beard||r.mustache)for(let $ of[-1,1])u(R,Ve(.021,.0075,.01,$*.017,.1225,.101),a);if(r.glasses){for(let $ of[-1,1])d(R,new fi(1,.11,6,22).scale(.025,.02,.025).translate($*.034,.175,.113),we),d(R,Gn([[$*.059,.179,.112],[$*.092,.18,.07],[$*.101,.178,-.002],[$*.096,.158,-.026]],.0028,16),we);d(R,Zt(.022,.0045,.005,0,.18,.113,.002),we)}let q=gs(i,[.9,.9,.82],.08);d(R,ci(Z_,{segments:32}),_n(q,.85)),d(R,ci(Zd,{segments:32}),q),d(R,new fi(1,.1,8,24,Math.PI).rotateY(Math.PI/2).scale(.11,.108,.122).translate(0,.228,-.006),q),f(R,Vn(Zd,{y0:.234,y1:.248,from:Math.PI*.35,to:Math.PI*1.65,inflate:.003,up:2,across:32})),d(R,Zt(.052,.034,.024,0,.253,.119,.008),we),d(R,Ve(.015,.012,.007,0,.253,.132),[.55,.56,.5]),u(R,Gn([[-.096,.222,.012],[-.09,.14,.03],[-.058,.082,.062],[0,.058,.074],[.058,.082,.062],[.09,.14,.03],[.096,.222,.012]],.0036,24),we);let W=[-1,1].map($=>{let gt=h(b,$*.248,.47,0);u(gt,ci(Y_),ds),u(gt,Zt(.016,.07,.062,$*.058,-.1,0,.007),i);let G=h(gt,0,-.31,0);return u(G,Ve(.047,.047,.049),fs),u(G,ci($d),ds),f(G,Vn($d,{y0:-.2,y1:-.166,from:0,to:Math.PI*2,inflate:.004,up:2})),u(G,Oi(.037,.04,.009,0,-.25,0),fs),u(G,Oi(.033,.036,.011,0,-.268,0),ps),{side:$,shoulder:gt,elbow:G}}),[F,X]=W;u(X.elbow,Zt(.042,.082,.07,0,-.305,.002,.018),ps);for(let $=0;$<4;$++){let gt=-.025+$*.018;u(X.elbow,Gn([[0,-.335,gt],[-.003,-.372,gt+.002],[-.018,-.396+Math.abs($-1.5)*.007,gt+.003]],.0092,8),ps)}u(X.elbow,Gn([[-.008,-.292,.032],[-.018,-.322,.052],[-.025,-.352,.05]],.0115,8),ps),d(X.elbow,Oi(.039,.042,.006,0,-.232,0),we),d(X.elbow,new Ke(.021,.021,.012,16).rotateZ(Math.PI/2).translate(.042,-.232,0),xn),u(F.elbow,Zt(.036,.095,.066,-.032,-.322,0,.016),ps);for(let $=0;$<4;$++)u(F.elbow,new fi(.0295,.0098,6,18,Math.PI*1.35).rotateX(Math.PI/2).rotateY(Math.PI*.85).translate(0,-.292-$*.021,0),ps);u(F.elbow,Gn([[-.025,-.29,.034],[-.002,-.318,.042],[.015,-.345,.031]],.0115,8),ps),d(F.elbow,xs(.022,.022,.17,0,-.345,0,16),we);for(let $=0;$<5;$++)d(F.elbow,Oi(.023,.023,.0028,0,-.388-$*.008,0),[.05,.05,.055]);d(F.elbow,xs(.024,.038,.052,0,-.452,0,18),we),d(F.elbow,Oi(.037,.037,.005,0,-.478,0),xn),d(F.elbow,xs(.019,.016,.022,0,-.256,0,12),xn);let z=m(F.elbow,new vr(.033,20).rotateX(Math.PI/2).translate(0,-.4795,0),[1,1,1],y("lens","#fff4d6",3.2),!0);for(let[$,gt]of c)for(let[G,it]of gt){$.add(new Pe(Hd(it),s.get(G)));for(let Q of it)Q.dispose()}let K=0,et=0,nt=0,at=3.4+e*.37,yt=({phase:$=0,moving:gt=!1,running:G=!1,crouch:it=!1,pitch:Q=0,torch:Pt=!1,time:Ot=0,dt:Lt=1})=>{let me=1-Math.exp(-Lt*11);K+=((it?1:0)-K)*me,et+=((gt?1:0)-et)*me,nt+=((gt&&G?1:0)-nt)*me;let Bt=Ot+e*1.9,te=Math.sin(Bt*1.65),Kt=(.5+nt*.32)*et*(1-K*.35),qt=0;for(let ge of S){let Te=$+(ge.side>0?Math.PI:0),oe=-Math.sin(Te)*Kt-K*1.32-nt*.08,ye=Math.max(0,Math.cos(Te))*Kt*(1.5+nt*.5)+K*2.25+.025;ge.hip.rotation.x=oe,ge.knee.rotation.x=ye,ge.ankle.rotation.x=-(oe+ye)+Math.max(0,Math.cos(Te))*Kt*.45,qt=Math.max(qt,Kd*Math.cos(oe)+Jd*Math.cos(oe+ye))}p.position.y=K_+jd+qt,p.rotation.y=Math.sin($)*.07*et,b.rotation.x=K*.58+nt*.2+et*.04,b.rotation.y=-Math.sin($)*.11*et,b.position.y=.07+te*.0035,w.rotation.x=-Q*.5-K*.3-nt*.12,w.rotation.z=Math.sin(Bt*.43)*.025*(1-et),R.rotation.x=-Q*.25-K*.1;let he=Math.sin($)*(.42+nt*.45)*et;X.shoulder.rotation.set(he-K*.55,0,.075+te*.008),X.elbow.rotation.x=-.16-nt*1-K*.5-Math.max(0,-he)*.4,Pt?(F.shoulder.rotation.set(-.36-Q*.7-b.rotation.x*.8+he*.08,0,-.07),F.elbow.rotation.x=-1.2-Q*.3):(F.shoulder.rotation.set(-he-K*.55,0,-.075-te*.008),F.elbow.rotation.x=-.16-nt*1-K*.5-Math.max(0,he)*.4),z.visible=Pt;let Ee=Bt%at<.13;for(let ge of D)ge.visible=Ee;x.visible=Bt%1.6<1.15,C.visible=Bt%.9<.45},jt=()=>{l.traverse($=>$.geometry?.dispose()),l.removeFromParent()};return yt({}),{root:l,pose:yt,dispose:jt}}var ef="longhum.token",Q_=(s,t,e)=>s+Math.atan2(Math.sin(t-s),Math.cos(t-s))*e;function ty(){try{let s=localStorage.getItem(ef);return s||(s=`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,12)}`,localStorage.setItem(ef,s)),s}catch{return`${Math.random().toString(36).slice(2,14)}`}}var Pl=class{constructor(t){this.game=t,this.ws=null,this.id=null,this.roster=[],this.mates=new Map,this.sendTimer=0,this.out=!1,this.watching=null,this.tags=document.getElementById("nametags"),this.closedOnPurpose=!1}connect(t,e){return new Promise((i,n)=>{let r;try{r=Vd(t),this.ws=new WebSocket(r)}catch{n(new Error("That server address does not look right."));return}let o=!1,a=null,l=setTimeout(()=>this.ws.close(),8e3);this.ws.onopen=()=>this.send({t:"hello",v:1,name:e,token:ty()}),this.ws.onmessage=c=>{let h=JSON.parse(c.data);if(h.t==="refused"&&(a=h.reason),h.t==="welcome"){o=!0,clearTimeout(l),this.id=h.id,this.roster=h.roster,this.phase=h.phase,i();return}try{this.receive(h)}catch(u){console.error("multiplayer message failed",h.t,u)}},this.ws.onclose=()=>{clearTimeout(l),o?this.closedOnPurpose||this.game.leaveMultiplayer("Lost the connection to the server."):n(new Error(a??`Could not reach a server at ${r.replace(/^wss?:\/\//,"").replace(/\/ws$/,"")}. Is it running, and is Tailscale connected on both computers?`))}})}send(t){this.ws?.readyState===WebSocket.OPEN&&this.ws.send(JSON.stringify(t))}close(){this.closedOnPurpose=!0,this.ws?.close(),this.clearMates(),this.game.materials.shared.uMatePower.value.fill(0)}clearMates(){for(let t of this.mates.values())t.avatar.dispose(),t.tag.remove();this.mates.clear()}info(t){return this.roster.find(e=>e.id===t)}mate(t){let e=this.mates.get(t);if(!e){let i=this.info(t);if(!i)return null;let n=tf(this.game.materials,i.color);this.game.scene.add(n.root);let r=document.createElement("div");r.className="nametag",r.textContent=i.name,r.style.color=Ci[i.color].css,this.tags.appendChild(r),e={id:t,info:i,avatar:n,tag:r,pos:null,yaw:0,pitch:0,eye:1.65,phase:0,stride:0,net:null},this.mates.set(t,e)}return e}removeMate(t){let e=this.mates.get(t);e&&(e.avatar.dispose(),e.tag.remove(),this.mates.delete(t))}livingMates(){return[...this.mates.values()].filter(t=>t.pos&&!t.net.out)}lockerTaken(t){return this.livingMates().some(e=>e.net.locker===t)}hasCompany(t=7){let e=this.game.player.pos;return this.livingMates().some(i=>Math.hypot(i.pos.x-e.x,i.pos.z-e.z)<t)}teamList(){let t=this.game.player.pos;return[...this.mates.values()].filter(e=>e.pos).map(e=>({name:e.info.name,color:Ci[e.info.color].css,out:e.net.out,distance:Math.hypot(e.pos.x-t.x,e.pos.z-t.z)}))}cycleWatch(t=1){let e=this.livingMates();if(!e.length)return this.watching=null,null;let i=e.findIndex(r=>r.id===this.watching),n=e[(Math.max(0,i)+(i<0?0:t)+e.length)%e.length];return this.watching=n.id,n}receive(t){let e=this.game,i=e.inWorld(),n=i&&e.mode!=="cards";switch(t.t){case"roster":this.roster=t.roster,this.phase=t.phase;for(let r of[...this.mates.keys()])this.info(r)||this.removeMate(r);e.mode==="lobby"&&e.ui.lobby(this.roster,this.id,this.phase);break;case"joined":e.ui.toast(`${t.name} joined the survey.`,3);break;case"left":this.removeMate(t.id),e.ui.toast(`${t.name} is gone.`,3);break;case"chat":e.ui.chatLine(t.from,Ci[t.color]?.css,t.text);break;case"begin":e.beginMultiplayer(t);break;case"tick":{if(!i)break;e.state.playtime=t.time;for(let r of t.players){if(r.id===this.id)continue;let o=this.mate(r.id);o&&(o.net=r)}e.mode!=="measured"&&e.entity.setRemote(t.entity);break}case"event":(n||i&&t.plan.name==="phone")&&e.director.perform(t.plan);break;case"target":if(!i)break;e.applyTarget(t.target),n&&e.state.stage>0&&e.ui.toast(t.target.type==="exit"?"The recorder is screaming.":"The recorder is picking something up.",4);break;case"targetGone":i&&e.story.removeTarget();break;case"pageTaken":i&&e.onPageTaken(t);break;case"taken":i&&e.onItemTaken(t);break;case"chalk":i&&e.addChalk(t.mark);break;case"phoneAnswered":if(!i)break;t.by===this.id?e.director.takeCall(t.index):(e.director.phone&&(e.director.phone.answered=!0),e.ui.toast(`${t.name} picked up the phone.`,3));break;case"phoneGone":i&&e.director.removePhone();break;case"carbon":i&&e.onCarbon(t);break;case"silenceBroken":n&&e.director.silenceBroken(t.by===this.id,t.name);break;case"sfx":n&&e.entity.sound(t.kind,t.at,t.arg);break;case"vanish":n&&(e.entity.setRemote(null),e.entityGone(t.was,t.reason,{x:t.x,z:t.z}));break;case"measured":i&&e.takeMeasurement(t);break;case"mateMeasured":n&&(e.audio.tapeSnap({x:t.x,y:2,z:t.z}),e.ui.toast(t.out?`${t.name}'s drawing is complete.`:`A tape snaps shut. ${t.name} has been measured.`,5));break;case"dark":n&&(e.lights.dim({x:t.x,z:t.z,radius:8,level:.03,duration:40}),e.audio.thud({x:t.x,y:2.8,z:t.z},.7));break;case"votes":t.by!==this.id&&e.ui.toast(`${t.name} votes to ${Cl[t.choice]}. (${t.cast}/${t.needed}) Meet at the door.`,7);break;case"ending":e.serverEnding(t.key);break;default:break}}sendState(){let t=this.game,e=t.localView(),i=t.mode==="cards"?"wake":t.mode;document.hidden&&(i="paused"),this.send({t:"state",status:i,x:e.x,z:e.z,yaw:e.yaw,pitch:e.pitch,eye:e.eye,fov:e.fov,aspect:e.aspect,hidden:e.hidden,flashOn:e.flashOn,crouching:e.crouching,sprinting:e.sprinting,light:e.light,speed:t.mode==="play"?t.player.speed:0,locker:t.player.hidden?`${t.player.hidden.prop.cx},${t.player.hidden.prop.cz}`:null})}update(t){let e=this.game;this.sendTimer-=t,this.sendTimer<=0&&(this.sendTimer=1/15,e.inWorld()&&this.sendState());let i=1-Math.exp(-t*12),n=e.camera.position,r=[],o=new I;for(let l of this.mates.values()){let c=l.net;if(!c)continue;(!l.pos||Math.hypot(c.x-l.pos.x,c.z-l.pos.z)>6)&&(l.pos=new I(c.x,0,c.z),l.yaw=c.yaw);let h=l.pos.x,u=l.pos.z;l.pos.x+=(c.x-l.pos.x)*i,l.pos.z+=(c.z-l.pos.z)*i,l.yaw=Q_(l.yaw,c.yaw,i),l.pitch+=(c.pitch-l.pitch)*i,l.eye+=(c.eye-l.eye)*i;let d=Math.hypot(l.pos.x-h,l.pos.z-u),f=c.speed>.35,m=Math.hypot(l.pos.x-n.x,l.pos.z-n.z);f&&(l.phase+=d*3.9,l.stride+=d,l.stride>.85&&(l.stride=0,m<28&&e.audio.footstep(e.gen.zoneAt(l.pos.x,l.pos.z).step,c.crouch?.3:c.speed>3?1.25:.75,{x:l.pos.x,y:.1,z:l.pos.z})));let y=e.mode==="spectate"&&this.watching===l.id,p=!c.hidden&&!c.out&&!y;l.avatar.root.visible=p&&m<60,l.avatar.root.position.set(l.pos.x,0,l.pos.z),l.avatar.root.rotation.y=l.yaw+Math.PI,l.avatar.root.visible&&l.avatar.pose({phase:l.phase,moving:f,running:c.speed>3,crouch:c.crouch,pitch:l.pitch,torch:c.torch,time:e.time,dt:t}),c.torch&&!c.hidden&&!c.out&&!y&&m<34&&r.push({m:l,dist:m}),o.set(l.pos.x,l.eye+.45,l.pos.z).project(e.camera);let g=p&&m<16&&o.z<1&&Math.abs(o.x)<1&&Math.abs(o.y)<1&&e.mode!=="cards"&&e.gen.lineOfSight(n.x,n.z,l.pos.x,l.pos.z);l.tag.style.display=g?"block":"none",g&&(l.tag.style.left=`${(o.x*.5+.5)*innerWidth}px`,l.tag.style.top=`${(-o.y*.5+.5)*innerHeight}px`,l.tag.style.opacity=String(Math.min(1,(16-m)/6)))}r.sort((l,c)=>l.dist-c.dist);let a=e.materials.shared;for(let l=0;l<3;l++){let c=r[l];if(a.uMatePower.value[l]=c?1:0,!c)continue;let{m:h}=c,u=Math.cos(h.pitch),d=a.uMateDir.value[l].set(-Math.sin(h.yaw)*u,Math.sin(h.pitch),-Math.cos(h.yaw)*u);a.uMatePos.value[l].set(h.pos.x+d.x*.18+Math.cos(h.yaw)*.1,Math.max(.5,h.eye-.4),h.pos.z+d.z*.18-Math.sin(h.yaw)*.1)}}hideTags(){for(let t of this.mates.values())t.tag.style.display="none"}};var nf="longhum.mp.v1",ey=new Set(["cards","wake","play","reading","journal","paused","choice","measured","spectate"]),sf={inWorld(){return!!this.mp&&this.mpWorld&&ey.has(this.mode)},openMultiplayerMenu(){let s={};try{s=JSON.parse(localStorage.getItem(nf))??{}}catch{}let t=location.protocol.startsWith("http")?location.host:"";this.ui.multiplayerForm(s.name??"",t||s.address||"localhost:7777")},async connectMultiplayer(){if(this.connecting)return;let{name:s,address:t}=this.ui.multiplayerValues();if(!s){this.ui.multiplayerStatus("Type a name first.",!0);return}try{localStorage.setItem(nf,JSON.stringify({name:s,address:t}))}catch{}this.audio.init(),this.connecting=!0,this.ui.multiplayerStatus("Connecting\u2026");let e=new Pl(this);this.mp=e,this.mpWorld=!1;try{if(await e.connect(t,s),this.mp!==e){e.close();return}this.ui.multiplayerStatus(""),e.phase==="lobby"&&this.showLobby()}catch(i){this.mp===e&&(this.mp=null),this.ui.multiplayerStatus(i.message,!0)}finally{this.connecting=!1}},showLobby(){this.ui.closeChat(),this.mpWorld=!1,this.mp.clearMates(),this.mode="lobby",document.exitPointerLock?.(),this.resetWorld(this.state.seed),this.player.teleport(10.5,10.5,-Math.PI/2),this.loadAround(),this.audio.resume(),this.audio.ambience({hum:.4,tension:.1}),this.ui.hud(!1),this.ui.show("lobby"),this.ui.lobby(this.mp.roster,this.mp.id,this.mp.phase)},leaveMultiplayer(s){this.toTitle(),this.openMultiplayerMenu(),this.ui.multiplayerStatus(s,!0)},beginMultiplayer({snapshot:s,spawn:t,intro:e,you:i}){let n=this.mp;this.ui.closeChat(),n.clearMates(),n.out=i.out,n.watching=null,this.state={...this.freshState(s.seed),stage:s.stage,carbons:s.carbons,playtime:s.playtime,ruleKnown:s.stage>=2,measurements:i.measurements},this.resetWorld(s.seed),this.director.remote=!0,this.mpWorld=!0;for(let r of s.collected)this.world.collected.add(r);this.player.teleport(t.x,t.z,-Math.PI/2),this.loadAround();for(let r of s.chalk)this.addChalk(r);this.mode="wake",s.target&&this.applyTarget(s.target),s.phone&&this.director.placePhone(s.phone),this.audio.resume(),i.out?this.startSpectate():e?this.startCards():this.startWake()},applyTarget(s){s.type==="page"?this.story.placePage(s.index,s):this.story.placeExit(s,s.rot)},onPageTaken({stage:s,by:t,name:e}){let i=this.pageEntry(s-1);this.story.removeTarget(),this.state.stage=s,s>=2&&(this.state.ruleKnown=!0),this.takeSentAt=0;let n=()=>{i.hint&&this.ui.toast(i.hint,7)};if(t===this.mp.id&&this.mode==="play"){this.openReader(i,{onClose:n});return}this.ui.toast(`${t===this.mp.id?"You":e} found \u201C${i.title}\u201D. [J] to read it.  ${s}/${li}`,7),i.hint&&this.director.later(7.5,n)},onItemTaken({id:s,kind:t,by:e}){this.world.collect({id:s}),e===this.mp.id&&this.applyItem(t)},onCarbon({index:s,by:t,name:e}){this.state.carbons=Math.max(this.state.carbons,s+1);let i=`Carbon copy ${s+1}/3`;if(t!==this.mp.id){this.ui.toast(`${e} found ${i.toLowerCase()}. [J] to read it.`,5);return}this.director.later(.8,()=>{this.mode==="play"?this.openReader(this.carbonEntry(s),{onClose:()=>this.ui.toast(i,3)}):this.ui.toast(`${i} is in your journal.`,4)})},serverEnding(s){this.inWorld()&&(this.mode==="measured"?this.pendingEnding=s:this.startEnding(s))},startSpectate(){this.ui.closeChat(),this.leaveLockerSilently(),this.sequence=null,this.fade=0,this.blink=1,this.player.flashOn=!1,this.entity.setRemote(null),this.mode="spectate",this.ui.show(),this.ui.hud(!0),this.ui.prompt(""),this.ui.signal(!1),this.ui.toast("Your drawing is complete. You can only watch now.  [E] switch teammate",8)},updateSpectate(){let{input:s,player:t,mp:e}=this;if(!this.ui.chatOpen){if(s.hit("Escape","KeyP")){document.exitPointerLock?.(),this.pause();return}s.hit("KeyT","Enter")?this.openChat():s.hit("KeyE","Mouse0","Space")&&e.cycleWatch(1)}let i=e.mates.get(e.watching);(!i?.pos||i.net.out)&&(i=e.cycleWatch(0)),i&&(t.pos.set(i.pos.x,0,i.pos.z),t.yaw=i.yaw,t.pitch=i.pitch,t.eye=i.eye),this.ui.spectate(i?`WATCHING ${i.info.name.toUpperCase()}`:"WAITING FOR THE OTHERS"),this.ui.rec(this.state.playtime,this.state.stage,!1)},updateShared(s){this.mode!=="cards"&&(this.story.update(s,!1),this.director.update(s)),this.mode!=="measured"&&this.entity.follow(s,{view:this.localView(),camera:this.camera}),["reading","journal","paused","choice"].includes(this.mode)&&!this.mp.out&&this.player.update(s,null,this.world.colliders(this.player.pos.x,this.player.pos.z),this.surface)},openChat(){this.input.keys.clear(),this.ui.openChat()},sendChat(s){this.mp?.send({t:"chat",text:s})},chalkColor(s){return Ci[s.color]?.chalk??[1,1,1]}};window.__longHumBooted=!0;var Jr="longhum.save.v1",Mh="longhum.settings.v1",iy={quality:"medium",gamma:1,fov:74,vhs:.75,volume:.8,sensitivity:1,voices:!0,headBob:!0,invertY:!1,reduceFlashing:!1},rf={low:{scale:.62,shadows:0},medium:{scale:.85,shadows:1},high:{scale:1.25,shadows:1}},Hn={get(s){try{return JSON.parse(localStorage.getItem(s))}catch{return null}},set(s,t){try{localStorage.setItem(s,JSON.stringify(t))}catch{}},remove(s){try{localStorage.removeItem(s)}catch{}}},jr=s=>({seed:s,stage:0,measurements:0,carbons:0,lockers:[],composure:.85,playtime:0,ruleKnown:!1,silenceTaught:!1,torchHinted:!1,hunted:!1,phonesAnswered:0,chalk:[]}),bh=()=>Math.random()*4294967295>>>0,Ll=class{constructor(){this.debug=location.hash.includes("debug"),this.settings={...iy,...Hn.get(Mh)??{}};let t=document.getElementById("game");this.canvas=t,this.renderer=new Qa({canvas:t,antialias:!1,powerPreference:"high-performance"}),this.scene=new Qn,this.scene.background=new Xt(0),this.camera=new Ze(this.settings.fov,1,.05,90),this.state=jr(bh()),this.gen=new nl(this.state.seed),this.lights=new dl(this.gen),this.materials=new pl(xd(),this.lights),this.world=new ul(this.scene,this.gen,this.materials,this.lights),this.post=new ml(this.renderer),this.audio=new gl,this.audio.volume=this.settings.volume,this.voice=new xl(this.settings),this.ui=new Rl,this.player=new yl(this.camera),this.input=new _l(this),this.entity=new Ml(this.scene,this.materials,this.gen,this.audio),this.director=new Tl(this),this.story=new Al(this),this.chalkMeshes=[],this.mp=null,this.mpWorld=!1,this.mode="title",this.time=0,this.surface="carpet",this.lightLevel=1,this.lightTimer=0,this.interaction=null,this.sequence=null,this.fade=0,this.blink=1,this.fear=0,this.heartTimer=0,this.breathTimer=0,this.slow=0,this.saveTimer=0,this.player.onStep=(e,i)=>{this.audio.footstep(e,i),this.director.footstep(e,i)},this.entity.events.onMeasure=()=>this.takeMeasurement(),this.entity.events.onVanish=(e,i,n)=>this.entityGone(e,i,n),this.bind(),this.applySettings(),addEventListener("resize",()=>this.resize()),this.toTitle(),this.clock=performance.now(),requestAnimationFrame(e=>this.frame(e))}isCapturing(){return["play","wake","reading","journal","cards","spectate"].includes(this.mode)}freshState(t){return jr(t)}localView(){let t=this.player,e=t.hidden;return{id:this.mp?.id??"me",x:e?e.x:t.pos.x,z:e?e.z:t.pos.z,yaw:t.yaw,pitch:t.pitch,eye:t.eye,fov:this.camera.fov,aspect:this.camera.aspect,hidden:e?{exitX:e.exitX,exitZ:e.exitZ}:null,flashOn:t.flashOn,crouching:t.crouching,sprinting:t.sprinting,light:this.lightLevel,busy:!1,away:!1}}bind(){let{ui:t}=this;t.bindSettings(this.settings,()=>{this.applySettings(),Hn.set(Mh,this.settings)}),t.on("btn-new",()=>this.newGame()),t.on("btn-continue",()=>this.continueGame()),t.on("btn-resume",()=>this.resume()),t.on("btn-quit",()=>this.toTitle()),t.on("btn-ending",()=>this.mp?this.showLobby():this.toTitle()),t.on("btn-mp",()=>this.openMultiplayerMenu()),t.on("mp-connect",()=>this.connectMultiplayer()),t.on("lobby-start",()=>this.mp?.send({t:"start"})),t.on("lobby-leave",()=>this.toTitle()),t.bindMultiplayer(()=>this.connectMultiplayer(),e=>this.sendChat(e)),t.on("reader-close",()=>this.closeReader()),t.on("journal-close",()=>this.closeJournal()),t.on("cards",()=>this.advanceCard());for(let e of document.querySelectorAll("[data-choice]"))e.addEventListener("click",()=>this.choose(e.dataset.choice));this.canvas.addEventListener("click",()=>{["play","wake","spectate"].includes(this.mode)&&!document.pointerLockElement&&this.lock()}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&["play","wake","spectate"].includes(this.mode)&&!this.debug&&this.pause()}),document.addEventListener("visibilitychange",()=>{document.hidden&&["play","wake","spectate"].includes(this.mode)&&this.pause(),this.inWorld()&&this.mp.sendState()})}applySettings(){let t=this.settings;this.camera.fov=t.fov,this.camera.updateProjectionMatrix(),this.audio.setVolume(t.volume),this.lights.reduceFlashing=t.reduceFlashing,this.resize()}resize(){let t=rf[this.settings.quality]??rf.medium,e=innerWidth,i=innerHeight;this.renderer.setPixelRatio(1),this.renderer.setSize(e,i,!1),this.camera.aspect=e/i,this.camera.updateProjectionMatrix();let n=Math.min(devicePixelRatio||1,1.5);this.post.setSize(e,i,t.scale*(this.settings.quality==="high"?n:1)),this.materials.shared.uShadows.value=t.shadows}lock(){if(!this.debug){try{this.canvas.requestPointerLock()?.catch?.(()=>{})}catch{}clearTimeout(this.lockCheck),this.lockCheck=setTimeout(()=>{document.pointerLockElement||!["play","wake","spectate"].includes(this.mode)||(this.mp?this.ui.toast("Click to capture the mouse.",5):this.pause())},600)}}resetWorld(t){this.voice.stop(),this.director.reset(),this.story.reset(),this.entity.clear(),this.reading=null,this.pendingEnding=null,this.pendingMeasure=null,this.takeSentAt=0;for(let e of this.chalkMeshes)oi(e);this.chalkMeshes=[],this.world.disposeAll(),this.world.collected.clear(),this.world.extraColliders.length=0,this.gen.seed=t,this.gen.cache.clear(),this.gen.reserved.clear(),this.gen.clearings.length=0,this.lights.infos.clear(),this.lights.clearDimmers(),this.sequence=null,this.interaction=null,this.fade=0,this.blink=1,this.fear=0,this.player.hidden=null,this.player.flashOn=!1,this.player.battery=1,this.player.stamina=1,this.ui.clearText(),this.ui.locker(!1)}loadAround(){this.world.update(this.player.pos.x,this.player.pos.z,99),this.lights.update(this.time,this.player.pos.x,this.player.pos.z),this.snapAtmosphere()}toTitle(){this.mp?.close(),this.mp=null,this.mpWorld=!1,this.director.remote=!1,this.ui.closeChat(),this.ui.clearChat(),this.ui.spectate(null),this.mode="title",document.exitPointerLock?.(),this.audio.resume(),this.state=jr(bh()),this.resetWorld(this.state.seed),this.player.teleport(10.5,10.5,-Math.PI/2),this.loadAround(),this.audio.ambience({hum:.4,tension:.1}),this.ui.canContinue(!!Hn.get(Jr)),this.ui.hud(!1),this.ui.show("title")}newGame(){this.audio.init(),Hn.remove(Jr),this.state=jr(bh()),this.resetWorld(this.state.seed),this.player.teleport(10.5,10.5,-Math.PI/2),this.loadAround(),this.lock(),this.startCards()}startCards(){this.mode="cards",this.ui.hud(!1),this.ui.show("cards"),this.ui.cardSkip(!0),this.sequence={type:"cards",i:-1,t:0},this.audio.ambience({hum:0,tension:0},!0),this.advanceCard()}advanceCard(){let t=this.sequence;if(!(this.mode!=="cards"||!t)){if(this.mp&&!document.pointerLockElement&&this.lock(),t.i++,t.t=0,t.i>=bl.length){this.startWake();return}this.ui.card(bl[t.i],!0),this.audio.click(500+t.i*40,.15),t.i===bl.length-1&&(this.audio.thud(null,1),this.audio.tapeSnap(null))}}startWake(){this.mode="wake",this.sequence={type:"wake",t:0,said:0},this.blink=0,this.ui.show(),this.ui.hud(!1),document.pointerLockElement||this.lock()}continueGame(){let t=Hn.get(Jr);if(t){this.audio.init(),this.state={...jr(t.state.seed),...t.state},this.resetWorld(this.state.seed);for(let e of t.collected??[])this.world.collected.add(e);this.player.teleport(t.x,t.z,t.yaw),this.player.battery=t.battery,this.loadAround();for(let e of this.state.chalk)this.drawChalk(e);this.story.delay=this.state.stage>=li?10:5,this.director.grace=30,this.enterPlay(),this.ui.toast("Survey resumed.",3),this.lock()}}save(){if(this.mp)return;let t=this.player.hidden?{x:this.player.hidden.exitX,z:this.player.hidden.exitZ}:this.player.pos;Hn.set(Jr,{state:this.state,x:t.x,z:t.z,yaw:this.player.yaw,battery:this.player.battery,collected:[...this.world.collected].slice(-600)})}enterPlay(){this.mode="play",this.ui.show(),this.ui.hud(!0),this.audio.resume(),this.voice.resume()}pause(){["play","wake","spectate"].includes(this.mode)&&(this.pausedFrom=this.mode,this.mode="paused",this.ui.closeChat(),this.ui.pauseNote(!!this.mp),this.mp?this.mp.sendState():(this.voice.pause(),this.audio.suspend()),this.ui.show("pause"))}resume(){this.mode==="paused"&&(this.mode=this.mp?.out?"spectate":this.pausedFrom??"play",this.mode==="wake"&&!this.sequence&&(this.mode="play"),this.ui.show(),this.ui.hud(this.mode!=="wake"),this.audio.resume(),this.voice.resume(),this.lock())}openReader(t,{onClose:e=null,back:i="play"}={}){this.mode="reading",this.reading={onClose:e,back:i,stopHiss:null},this.ui.clearText(),this.ui.prompt(""),this.ui.show("reader"),t.lines?(this.ui.reader({title:t.title,style:"tape"}),this.reading.stopHiss=this.audio.tapeHiss(),this.voice.play(t.lines,{onLine:n=>this.ui.readerLine(n),onDone:()=>{this.reading?.stopHiss?.()}})):(this.audio.paper(),this.ui.reader({title:t.title,text:t.text,scrawl:t.scrawl??"",style:t.style??(t.typed?"typed":"")}))}closeReader(){if(this.mode!=="reading")return;let t=this.reading;if(this.reading=null,this.voice.stop(),t.stopHiss?.(),this.audio.paper(),t.back==="journal"){this.openJournal();return}this.enterPlay(),t.onClose?.(),document.pointerLockElement||this.lock()}pageEntry(t){let e=qr[t];if(t!==li-1)return e;let i=Br.map((n,r)=>`${`${n} `.padEnd(15,".")} ${r<this.state.measurements?"on file (taken)":r<3?"on file (estimated)":"pending"}`);return{...e,text:`SUBJECT: THE SURVEYOR WHO IS READING THIS
DATE FILED: 11/21/1996

${i.join(`
`)}

SURVEYOR'S SIGNATURE: required at exit.`}}carbonEntry(t){return{...Dd[t],style:"carbon typed"}}openJournal(){this.mode="journal",this.ui.show("journal");let t=this.state.stage,e=t===0?"Find a way out. The recorder is picking something up: hold Q.":t>=li?"Find the door. Follow the signal.":`Follow the signal to Ellery's next page. (${t}/${li})${this.state.ruleKnown?`
Rule: when the hum stops, hold still.`:""}${t>=5?`
Rule: hide in lockers. Lights off.`:""}`;this.mp&&(e+=`
Pages and carbon copies are shared by the whole team.`),this.ui.journal({objective:e,entries:Array.from({length:t},(i,n)=>this.pageEntry(n)),carbons:Array.from({length:this.state.carbons},(i,n)=>this.carbonEntry(n)),measurements:this.state.measurements,onOpen:i=>this.openReader(i,{back:"journal"})})}closeJournal(){this.mode==="journal"&&(this.enterPlay(),document.pointerLockElement||this.lock())}findInteraction(){let{player:t,world:e,camera:i}=this;if(t.hidden)return{label:"[E] Climb out",run:()=>this.leaveLocker()};let n=null,r=t.heading(),o=(c,h,u,d,f,m,y)=>{let p=c-i.position.x,g=u-i.position.z,S=Math.hypot(p,g);if(S>d)return;let b=S<.35?1:(p*r.x+g*r.z)/S;if(b<f)return;let v=Math.atan2(h-i.position.y,Math.max(.5,S));if(Math.abs(v-t.pitch)>.95||!this.gen.lineOfSight(i.position.x,i.position.z,c,u,1.2))return;let T=b-S*.12;(!n||T>n.score)&&(n={score:T,label:m,run:y})},a=this.story.target;if(a?.type==="page"){let c=qr[this.state.stage].kind==="tape";o(a.x,.75,a.z,2.1,.75,c?"[E] Play the cassette":"[E] Read the page",()=>this.takePage())}else a?.type==="exit"&&o(a.x,1.2,a.z,2.2,.7,"[E] Open the door",()=>this.openExit());for(let c of e.itemsNear(t.pos.x,t.pos.z))c.type==="battery"?o(c.x,.5,c.z,1.8,.75,"[E] Take batteries",()=>this.takeItem(c)):o(c.x,.5,c.z,1.8,.75,"[E] Drink almond water",()=>this.takeItem(c));for(let c of e.propsNear(t.pos.x,t.pos.z,1))if(c.type==="locker")this.mp?.lockerTaken(_e(c.cx,c.cz))?o(c.x,1.35,c.z,1.6,.72,"Someone is already inside",()=>this.audio.knock({x:c.x,y:1.4,z:c.z},2)):o(c.x,1.35,c.z,1.6,.72,"[E] Hide inside",()=>this.enterLocker(c));else if(c.type==="vending"){let h=`v:${_e(c.cx,c.cz)}`;e.collected.has(h)||o(c.x,1.2,c.z,1.7,.72,"[E] Take almond water",()=>{if(this.mp){this.mp.send({t:"take",id:h});return}e.collected.add(h),this.applyItem("vending")})}else c.type==="phone"&&o(c.x,.85,c.z,1.7,.75,"[E] Pick up the receiver",()=>this.director.answerPhone());let l=this.director.phone;return l&&o(l.x,.85,l.z,1.7,.75,"[E] Pick up the receiver",()=>this.director.answerPhone()),n}takePage(){let t=this.state.stage;if(this.mp){if(this.time-this.takeSentAt<1.5&&this.takeSentAt)return;this.takeSentAt=this.time,this.mp.send({t:"takePage",index:t});return}let e=this.pageEntry(t);this.story.removeTarget(),this.story.delay=999,this.openReader(e,{onClose:()=>{this.story.completePage(),e.hint&&this.ui.toast(e.hint,7)}})}takeItem(t){if(this.mp){this.mp.send({t:"take",id:t.id});return}this.world.collect(t),this.applyItem(t.type)}applyItem(t){t==="battery"?(this.player.battery=Math.min(1,this.player.battery+.45),this.audio.click(1300,.5),this.ui.toast("Batteries. Calder & Voss stencil.",2.5)):this.drink(t==="vending"?"The machine drops one bottle. It was already paid for.":"Almond water. Your hands steady.")}drink(t){this.state.composure=Math.min(1,this.state.composure+.45),this.audio.drink(),this.ui.toast(t,3)}enterLocker(t){this.player.hide(t),this.ui.locker(!0),this.audio.locker(!1);let e=_e(t.cx,t.cz),i=this.state;if(this.mp){i.stage>=5&&i.carbons<3&&this.mp.send({t:"searched",key:e});return}if(i.stage>=5&&i.carbons<3&&this.entity.state!=="hunt"&&!i.lockers.includes(e)&&(i.lockers.push(e),[1,2,4].includes(i.lockers.length))){let n=i.carbons;this.director.later(1,()=>{if(!this.player.hidden||this.mode!=="play"){i.lockers.pop();return}i.carbons=n+1,this.save(),this.openReader(this.carbonEntry(n),{onClose:()=>this.ui.toast(`Carbon copy ${i.carbons}/3`,3)})})}}leaveLocker(){this.player.unhide(),this.ui.locker(!1),this.audio.locker(!0)}chalk(){if(this.player.hidden)return;let t=zd(this.gen,this.camera,this.player.forward);if(!t){this.ui.toast("Face a wall to chalk it.",1.5);return}let e=this.input.down("KeyA")?"left":this.input.down("KeyD")?"right":this.input.down("KeyW")?"up":"cross",i={x:t.face.x,z:t.face.z,nx:t.face.nx,nz:t.face.nz,y:t.y,kind:e};this.mp?this.mp.send({t:"chalk",mark:i}):this.addChalk(i),this.audio.chalk()}addChalk(t){this.state.chalk.push(t),this.state.chalk.length>140&&(this.state.chalk.shift(),oi(this.chalkMeshes.shift())),this.drawChalk(t)}drawChalk(t){let e=`chalk:${t.kind}`;this.materials.decal(e,()=>ol(t.kind));let i=new ri;Js(i,`decal:${e}`,t,t.y,.46,.46,0,.02,this.chalkColor(t));let n=i.build(this.materials);this.scene.add(n),this.chalkMeshes.push(n)}entityGone(t,e,i){if(this.mp||(this.director.entityRest=t==="hunt"?80:t==="stalk"?60:30),this.mp?!this.inWorld():this.mode!=="play")return;let n={x:i.x,y:2,z:i.z},r=Math.hypot(i.x-this.player.pos.x,i.z-this.player.pos.z)<30;if(e==="seen"||e==="approached"||e==="stared"){if(this.lights.dim({x:i.x,z:i.z,radius:6.5,level:0,duration:1.6,ramp:.04,flicker:!0}),this.audio.tapeSnap(n),!r)return;this.director.glitch=.7,this.state.composure=Math.max(0,this.state.composure-.07),t==="stalk"&&this.audio.stinger(.45)}else e==="lost"&&(this.audio.tapeSnap(n),this.director.later(3,()=>this.audio.swell()))}takeMeasurement(t=null){if(!(t?!this.inWorld():this.mode!=="play")){if(this.reading?.stopHiss?.(),this.reading=null,this.ui.closeChat(),this.state.measurements=t?t.count:this.state.measurements+1,this.pendingMeasure=t,t){let{x:e,z:i}=t.entity,n=Math.atan2(this.player.pos.x-e,this.player.pos.z-i);this.entity.setRemote({s:"stalk",x:e,z:i,h:n,p:0,m:"measure"}),this.entity.pos.x=e,this.entity.pos.z=i,this.entity.draw(n,"measure",0,this.camera),this.ui.show()}this.mode="measured",this.sequence={type:"measured",t:0,step:0},this.voice.stop(),this.audio.ambience({hum:.1,tension:.7}),this.ui.clearText(),this.ui.prompt(""),this.ui.signal(!1),this.audio.stinger(1),this.audio.tapeOut(null,1.4),this.player.shake=1,this.director.glitch=1}}relocate(){let t=this.pendingMeasure;if(this.entity.clear(),this.leaveLockerSilently(),this.director.removeChair(),this.lights.clearDimmers(),t)this.player.teleport(t.spot.x,t.spot.z,t.yaw);else{this.director.removePhone();let e=this.entity.findSpot(this.player,{min:22,max:40,visible:!1});e&&(this.world.reserve(e.cx,e.cz),this.player.teleport(e.x,e.z,Math.random()*Math.PI*2))}this.loadAround()}leaveLockerSilently(){this.player.hidden&&(this.player.unhide(),this.ui.locker(!1))}openExit(){this.mode="choice",this.audio.creak(null),this.audio.swell(),document.exitPointerLock?.(),this.ui.prompt(""),this.ui.choice(this.state.carbons,!!this.mp),this.ui.show("choice")}choose(t){if(this.mode==="choice"){if(t==="back"){this.enterPlay(),this.lock();return}if(!(t==="falsified"&&this.state.carbons<3)){if(this.mp){this.mp.send({t:"vote",choice:t}),this.enterPlay(),this.ui.toast(`You vote to ${Cl[t]}. Every surveyor must vote at the door.`,7),this.lock();return}this.startEnding(t)}}}startEnding(t){this.mode="ending",this.mp||Hn.remove(Jr),document.exitPointerLock?.(),this.audio.resume(),this.voice.stop(),this.reading?.stopHiss?.(),this.reading=null,this.entity.clear(),this.mp?.hideTags(),this.ui.closeChat(),this.ui.spectate(null),this.ui.endingButton(this.mp?"Back to the lobby":"Return to title"),this.fade=0,this.ui.clearText(),this.ui.locker(!1),this.ui.hud(!1),this.ui.endingStart(),this.ui.show("ending"),this.sequence={type:"ending",key:t,t:0,i:0},this.audio.ambience({hum:t==="falsified"?0:.18,tension:t==="measured"?.6:.2}),t==="measured"?this.audio.tapeSnap(null):this.audio.creak(null)}updateSequence(t){let e=this.sequence;if(!(!e||e.type==="wake"&&this.mode==="paused")){if(e.t+=t,e.type==="cards")this.ui.card(null,e.t<4.6),e.t>5.5&&this.advanceCard();else if(e.type==="wake"){let i=e.t,n=Math.min(1,Math.max(0,(i-1)/4)),r=Math.exp(-(((i-2.6)/.22)**2))+Math.exp(-(((i-3.9)/.18)**2));this.blink=Math.max(0,Math.min(1,n*1.1-r*.8)),i>1.6&&e.said===0&&(this.ui.subtitle(Sl[0],2.8),e.said=1),i>5&&e.said===1&&(this.ui.subtitle(Sl[1],2.4),e.said=2),i>9.4&&(this.sequence=null,this.blink=1,this.player.pitch=0,this.enterPlay(),this.ui.subtitle(Sl[2],5),this.director.later(9,()=>this.ui.toast(this.mp?"[WASD] walk \xB7 [Q] recorder + team \xB7 [T] chat \xB7 [J] journal":"[WASD] walk \xB7 [Q] recorder \xB7 [J] journal",6)),this.mp&&!document.pointerLockElement&&!this.debug&&this.ui.toast("Click to capture the mouse.",5),this.save())}else if(e.type==="measured"){if(this.fade=Math.min(1,Math.max(0,(e.t-.9)/.7)),e.step===0&&e.t>1.9){e.step=1,this.audio.tapeSnap(null);let i=this.state.measurements;this.ui.show("cards"),this.ui.cardSkip(!1),this.ui.card(`MEASUREMENT TAKEN

${Br[i-1]}

${i} of ${il} on file`,!0)}if(e.t>6.2&&e.step===1){if(e.step=2,this.state.measurements>=il){this.fade=1,this.mp?this.pendingEnding?this.startEnding(this.pendingEnding):(this.mp.out=!0,this.startSpectate()):this.startEnding("measured");return}this.relocate(),this.ui.show(),this.state.composure=Math.max(.25,this.state.composure-.25),this.director.calm(70),this.audio.breath(null,2)}e.step===2&&(this.fade=Math.max(0,1-(e.t-6.2)/2.5),e.t>8.7&&(this.sequence=null,this.fade=0,this.enterPlay(),this.ui.subtitle("You are somewhere else. Something of yours is not.",4.5),this.save(),this.pendingEnding?this.startEnding(this.pendingEnding):document.pointerLockElement||this.lock()))}else if(e.type==="ending"){let i=Nd[e.key];if(e.i<i.lines.length&&e.t>2+e.i*3.8&&(this.ui.endingLine(i.lines[e.i]),this.audio.click(420,.12),e.i++),e.i>=i.lines.length&&!e.done&&e.t>2+e.i*3.8){e.done=!0;let n=Math.floor(this.state.playtime/60);this.ui.endingFooter(i.title,`Time surveyed: ${n} min \xB7 Pages: ${this.state.stage}/${li} \xB7 Carbons: ${this.state.carbons}/3 \xB7 Measurements taken: ${this.state.measurements}/${il}`)}}}}snapAtmosphere(){let t=this.gen.zoneAt(this.player.pos.x,this.player.pos.z);this.materials.shared.uFogColor.value.setRGB(...t.fog),this.materials.shared.uFogDensity.value=t.density,this.zoneName=t.name}updateAtmosphere(t){let e=this.gen.zoneAt(this.player.pos.x,this.player.pos.z),i=1-Math.exp(-t*.9),n=this.materials.shared,r=Math.min(1,.12+this.lightLevel*1.5),o=new Xt(e.fog[0]*r,e.fog[1]*r,e.fog[2]*r);n.uFogColor.value.lerp(o,1-Math.exp(-t*2.5)),n.uFogDensity.value+=(e.density-n.uFogDensity.value)*i,this.surface=e.step,e.name!==this.zoneName&&(this.zoneName=e.name,this.mode==="play"&&this.entity.state!=="hunt"&&this.ui.toast(`\u2014 ${e.name} \u2014`,3.2))}updatePlay(t){let{player:e,input:i,state:n}=this;if(this.mp||(n.playtime+=t),!this.ui.chatOpen){if(i.hit("Escape","KeyP")){document.exitPointerLock?.(),this.pause();return}if(i.hit("KeyJ","Tab")){this.openJournal();return}this.mp&&i.hit("KeyT","Enter")&&this.openChat()}let o=this.ui.chatOpen?null:i;e.look(i,this.settings.sensitivity,this.settings.invertY),e.update(t,o,this.world.colliders(e.pos.x,e.pos.z),this.surface),o?.hit("KeyF")&&(e.battery>0?(e.flashOn=!e.flashOn,this.audio.click(1900,.45)):this.ui.toast("The batteries are dead.",2)),o?.hit("KeyR","Mouse2")&&this.chalk();let a=!!o?.down("KeyQ")&&!e.hidden;if(this.story.update(t,a),this.director.update(t),this.mode!=="play")return;let l={view:this.localView(),camera:this.camera};if(this.mp?this.entity.follow(t,l):this.entity.update(t,l),this.mode!=="play"||(this.interaction=this.findInteraction(),this.ui.prompt(this.interaction?.label??""),o?.hit("KeyE")&&this.interaction?.run(),this.mode!=="play"))return;let c=this.entity.active&&this.entity.observed,h=!!this.mp?.hasCompany();c?n.composure-=t*.045:this.lightLevel<.13&&!e.flashOn&&!e.hidden?n.composure-=t*(h?.002:.006):this.lightLevel>.3&&n.composure<.8&&(n.composure+=t*.004),h&&!c&&n.composure<.85&&(n.composure+=t*.003),n.composure=Math.max(0,Math.min(1,n.composure));let u=Math.max((.45-n.composure)*2.2,this.director.tension>.65?this.director.tension:0,e.stamina<.3?.55:0);this.heartTimer-=t,u>.15&&this.heartTimer<=0&&(this.heartTimer=1.15-Math.min(1,u)*.55,this.audio.heartbeat(Math.min(1,u)*.75)),this.breathTimer-=t,this.breathTimer<=0&&(e.stamina<.55||e.hidden&&this.entity.active)&&(this.breathTimer=e.exhausted?.85:1.8,this.breathOut=!this.breathOut,this.audio.breath(null,e.hidden?.45:1.1-e.stamina,this.breathOut)),this.ui.meters(e.battery,e.flashOn,e.stamina),this.ui.signal(a,this.story.signal,!!this.story.target),this.ui.team(a&&this.mp?this.mp.teamList():null),this.ui.rec(n.playtime,n.stage,this.director.glitch>.2),this.scanStatic=a?1-this.story.signal*.8:0,this.saveTimer+=t,this.saveTimer>20&&!this.entity.active&&(this.saveTimer=0,this.save())}watchPerformance(t){this.mode!=="play"||document.hidden||this.debug||(this.slow=t>1/27?this.slow+t:Math.max(0,this.slow-t*2),this.slow>6&&this.settings.quality!=="low"&&(this.slow=0,this.settings.quality=this.settings.quality==="high"?"medium":"low",this.ui.syncSetting("quality",this.settings.quality),Hn.set(Mh,this.settings),this.resize(),this.ui.toast(`Graphics lowered to ${this.settings.quality} to keep things smooth.`,4)))}frame(t){requestAnimationFrame(i=>this.frame(i));let e=Math.max(0,(t-this.clock)/1e3);this.clock=t,this.step(Math.min(.05,e)),this.watchPerformance(Math.min(.25,e))}step(t){let{player:e,input:i,camera:n}=this,r=this.mode==="paused"&&!this.mp,o=this.inWorld()||["play","wake","measured","title","lobby","cards"].includes(this.mode);if(r||(this.time+=t),this.scanStatic=0,this.mode==="play"?this.updatePlay(t):this.mode==="reading"?i.hit("KeyE","Space","Escape")&&this.closeReader():this.mode==="journal"?i.hit("KeyJ","Tab","Escape","KeyE")&&this.closeJournal():this.mode==="cards"?i.hit("Space","Enter","Mouse0")&&this.advanceCard():this.mode==="spectate"&&this.updateSpectate(),this.inWorld()&&this.mode!=="play"&&this.updateShared(t),r||(this.updateSequence(t),this.voice.update(t),this.ui.update(t)),this.mode==="title"||this.mode==="lobby")e.yaw=-Math.PI/2+Math.sin(this.time*.07)*1.15,e.pitch=Math.sin(this.time*.11)*.05,e.applyCamera(t,this.time,{headBob:!1,fear:0});else if(this.mode==="cards")e.applyCamera(t,this.time,{headBob:!1,fear:0});else if(this.mode==="wake"){let h=this.sequence?.t??10,u=Math.min(1,Math.max(0,(h-4.6)/4.4)),d=u*u*(3-2*u);e.pitch=.5*(1-d)+Math.sin(u*Math.PI)*-.3,e.applyCamera(t,this.time,{headBob:!1,fear:.5*(1-d),roll:1.25*(1-d),eyeOverride:.22+(1.65-.22)*d})}else this.mode==="spectate"?e.applyCamera(t,this.time,{headBob:!1,fear:0,eyeOverride:e.eye}):(this.mode==="play"||this.mode==="measured")&&(e.applyCamera(t,this.time,{headBob:this.settings.headBob,fear:this.fear}),this.mode==="measured"&&this.entity.root.visible&&n.lookAt(this.entity.pos.x,2.2,this.entity.pos.z));n.updateMatrixWorld(),n.getWorldDirection(e.forward),this.inWorld()?this.mp.update(t):this.mp?.hideTags(),o&&(this.world.update(e.pos.x,e.pos.z,1),this.lights.update(this.time,e.pos.x,e.pos.z),this.lightTimer-=t,this.lightTimer<=0&&(this.lightTimer=.2,this.lightLevel=this.lights.levelAt(e.pos.x,e.pos.z)),this.updateAtmosphere(t)),r||e.updateTorch(this.mode==="play"?t:0,this.time,this.materials.shared),this.materials.shared.uTime.value=this.time;let a=this.mode==="play"?Math.min(1,Math.max(0,(.6-this.state.composure)/.6)*.85+this.director.spike*.5+(this.entity.state==="hunt"?.22:0)):0;if(this.fear+=(a-this.fear)*(1-Math.exp(-t*1.6)),this.audio.ready&&(this.audio.listener(n.position,e.forward),["play","wake","reading","journal"].includes(this.mode)||this.inWorld()&&["paused","choice","spectate"].includes(this.mode))){let h=!!this.director.silence,u=this.mode!=="play",d=h?0:(.22+this.lightLevel*.78)*(u?.5:1);this.audio.ambience({hum:d,tension:h?0:this.mode==="play"?this.director.tension:.1,scanStatic:this.scanStatic},h),h&&this.audio.airGain.gain.setTargetAtTime(0,this.audio.ctx.currentTime,.02)}let l=this.post.u,c=this.settings;l.uTime.value=this.time%1e3,l.uVhs.value=c.vhs,l.uGamma.value=c.gamma,l.uFear.value=this.fear,l.uGlitch.value=this.director.glitch*(c.reduceFlashing?.3:1),l.uFade.value=this.fade,l.uBlink.value=this.blink,l.uFlash.value=0,this.post.render(this.scene,n),i.endFrame()}};Object.assign(Ll.prototype,sf);function ny(){try{let s=new Ll;s.debug&&(window.__game=s)}catch(s){console.error(s),document.getElementById("loading").classList.remove("hidden"),document.getElementById("loading").innerHTML=`<div class="sub">The game could not start.<br>It needs a browser with WebGL 2 (Chrome, Edge or Firefox).<br><br>${String(s.message??s).replace(/</g,"&lt;")}</div>`}}requestAnimationFrame(()=>setTimeout(ny,30));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
