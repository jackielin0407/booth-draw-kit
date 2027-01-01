(()=>{var Uu=0,yc=1,Fu=2;var $i=1,Ou=2,Rs=3,_i=0,Fe=1,dn=2,Xi=0,Ps=1,vc=2,Ec=3,Fr=4,Bu=5;var qi=100,zu=101,ku=102,Gu=103,Vu=104,Hu=200,Wu=201,$u=202,Xu=203,bc=204,Ac=205,qu=206,Yu=207,Ju=208,Zu=209,Ku=210,ju=211,Qu=212,th=213,eh=214,Ba=0,za=1,ka=2,gs=3,Ga=4,Va=5,Ha=6,Wa=7,Mo=0,nh=1,ih=2,zn=0,wc=1,Tc=2,Cc=3,Or=4,Rc=5,Pc=6,Ic=7;var Lc=300,Qn=301,xi=302,Br=303,zr=304,_s=1e3,In=1001,$a=1002,Ee=1003,yo=1004;var Dc=1005;var Ze=1006,sh=1007;var Yi=1008;var je=1009,Nc=1010,Uc=1011,Is=1012,vo=1013,An=1014,on=1015,wn=1016,Eo=1017,bo=1018,Ji=1020,Fc=35902,Oc=35899,Bc=1021,zc=1022,Tn=1023,Ln=1026,kn=1027,Ao=1028,wo=1029,Si=1030,To=1031;var Co=1033,kr=33776,Gr=33777,Vr=33778,Hr=33779,Ro=35840,Po=35841,Io=35842,Lo=35843,Do=36196,No=37492,Uo=37496,Fo=37488,Oo=37489,Wr=37490,Bo=37491,zo=37808,ko=37809,Go=37810,Vo=37811,Ho=37812,Wo=37813,$o=37814,Xo=37815,qo=37816,Yo=37817,Jo=37818,Zo=37819,Ko=37820,jo=37821,Qo=36492,tl=36494,el=36495,nl=36283,il=36284,$r=36285,sl=36286;var ar=2300,Xa=2301,Fa=2302,cc=2303,uc=2400,hc=2401,dc=2402;var rh=3200;var Xr=0,ah=1,ti="",Ve="srgb",or="srgb-linear",lr="linear",fe="srgb";var Oa=7680;var oh=519,lh=512,ch=513,uh=514,kc=515,hh=516,dh=517,Gc=518,Vc=519,fh=35044;var Hc="300 es",un=2e3,xs=2001;function sf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var rf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(rf.Float16Array=Float16Array);function af(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function cr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ph(){let n=cr("canvas");return n.style.display="block",n}var eu={},Ss=null;function Wc(...n){let t="THREE."+n.shift();Ss?Ss("log",t,...n):console.log(t,...n)}function mh(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $t(...n){n=mh(n);let t="THREE."+n.shift();if(Ss)Ss("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ht(...n){n=mh(n);let t="THREE."+n.shift();if(Ss)Ss("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function hn(...n){let t=n.join(" ");t in eu||(eu[t]=!0,$t(...n))}function gh(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var _h={[Ba]:Ba,[ka]:Ha,[Ga]:Ga,[gs]:Va,[za]:za,[Ha]:ka,[Wa]:Wa,[Va]:gs},Dn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fl=Math.PI/180,qa=180/Math.PI;function Ls(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]).toLowerCase()}function ie(n,t,e){return Math.max(t,Math.min(e,n))}function of(n,t){return(n%t+t)%t}function Ol(n,t,e){return(1-e)*n+e*t}function rl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function $c(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=$c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function cf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=$c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var xt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],p=r[a+1],m=r[a+2],M=r[a+3];if(d!==M||l!==h||c!==p||u!==m){let g=l*h+c*p+u*m+d*M;g<0&&(h=-h,p=-p,m=-m,M=-M,g=-g);let _=1-o;if(g<.9995){let w=Math.acos(g),P=Math.sin(w);_=Math.sin(_*w)/P,o=Math.sin(o*w)/P,l=l*_+h*o,c=c*_+p*o,u=u*_+m*o,d=d*_+M*o}else{l=l*_+h*o,c=c*_+p*o,u=u*_+m*o,d=d*_+M*o;let w=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=w,c*=w,u*=w,d*=w}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+u*d+l*p-c*h,t[e+1]=l*m+u*h+c*d-o*p,t[e+2]=c*m+u*p+o*h-l*d,t[e+3]=u*m-o*d-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*p*m,this._y=c*p*d-h*u*m,this._z=c*u*m+h*p*d,this._w=c*u*d-h*p*m;break;case"YXZ":this._x=h*u*d+c*p*m,this._y=c*p*d-h*u*m,this._z=c*u*m-h*p*d,this._w=c*u*d+h*p*m;break;case"ZXY":this._x=h*u*d-c*p*m,this._y=c*p*d+h*u*m,this._z=c*u*m+h*p*d,this._w=c*u*d-h*p*m;break;case"ZYX":this._x=h*u*d-c*p*m,this._y=c*p*d+h*u*m,this._z=c*u*m-h*p*d,this._w=c*u*d+h*p*m;break;case"YZX":this._x=h*u*d+c*p*m,this._y=c*p*d+h*u*m,this._z=c*u*m-h*p*d,this._w=c*u*d-h*p*m;break;case"XZY":this._x=h*u*d-c*p*m,this._y=c*p*d-h*u*m,this._z=c*u*m+h*p*d,this._w=c*u*d+h*p*m;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=i+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Bl.copy(this).projectOnVector(t),this.sub(Bl)}reflect(t){return this.sub(Bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bl=new k,nu=new Nn,Yt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],p=i[5],m=i[8],M=s[0],g=s[3],_=s[6],w=s[1],P=s[4],A=s[7],R=s[2],b=s[5],f=s[8];return r[0]=a*M+o*w+l*R,r[3]=a*g+o*P+l*b,r[6]=a*_+o*A+l*f,r[1]=c*M+u*w+d*R,r[4]=c*g+u*P+d*b,r[7]=c*_+u*A+d*f,r[2]=h*M+p*w+m*R,r[5]=h*g+p*P+m*b,r[8]=h*_+p*A+m*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,p=c*r-a*l,m=e*d+i*h+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return t[0]=d*M,t[1]=(s*c-u*i)*M,t[2]=(o*i-s*a)*M,t[3]=h*M,t[4]=(u*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=p*M,t[7]=(i*l-c*e)*M,t[8]=(a*e-i*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return hn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zl.makeScale(t,e)),this}rotate(t){return hn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zl.makeRotation(-t)),this}translate(t,e){return hn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zl=new Yt,iu=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),su=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uf(){let n={enabled:!0,workingColorSpace:or,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===fe&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fe&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ti?lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[or]:{primaries:t,whitePoint:i,transfer:lr,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:i,transfer:fe,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),n}var ce=uf();function Zn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ms(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var es,Ya=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{es===void 0&&(es=cr("canvas")),es.width=t.width,es.height=t.height;let s=es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=es}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=cr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Zn(e[i]/255)*255):e[i]=Zn(e[i]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hf=0,Ms=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(kl(s[a].image)):r.push(kl(s[a]))}else r=kl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function kl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ya.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var df=0,Gl=new k,Ke=class n extends Dn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=In,s=In,r=Ze,a=Yi,o=Tn,l=je,c=n.DEFAULT_ANISOTROPY,u=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Ls(),this.name="",this.source=new Ms(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gl).x}get height(){return this.source.getSize(Gl).y}get depth(){return this.source.getSize(Gl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _s:t.x=t.x-Math.floor(t.x);break;case In:t.x=t.x<0?0:1;break;case $a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _s:t.y=t.y-Math.floor(t.y);break;case In:t.y=t.y<0?0:1;break;case $a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Lc;Ke.DEFAULT_ANISOTROPY=1;var Se=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],m=l[9],M=l[2],g=l[6],_=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-M)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+M)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(c+1)/2,A=(p+1)/2,R=(_+1)/2,b=(u+h)/4,f=(d+M)/4,x=(m+g)/4;return P>A&&P>R?P<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(P),s=b/i,r=f/i):A>R?A<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),i=b/s,r=x/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=f/r,s=x/r),this.set(i,s,r,e),this}let w=Math.sqrt((g-m)*(g-m)+(d-M)*(d-M)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(d-M)/w,this.z=(h-u)/w,this.w=Math.acos((c+p+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends Dn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ke({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ms(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends Ja{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ur=class extends Ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Za=class extends Ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var pe=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,u,d,h,p,m,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,d,h,p,m,M,g)}set(t,e,i,s,r,a,o,l,c,u,d,h,p,m,M,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=i,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=u,_[10]=d,_[14]=h,_[3]=p,_[7]=m,_[11]=M,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),a=1/ns.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,p=a*d,m=o*u,M=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=p+m*c,e[5]=h-M*c,e[9]=-o*l,e[2]=M-h*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,p=l*d,m=c*u,M=c*d;e[0]=h+M*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=p*o-m,e[6]=M+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,p=l*d,m=c*u,M=c*d;e[0]=h-M*o,e[4]=-a*d,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*u,e[9]=M-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,p=a*d,m=o*u,M=o*d;e[0]=l*u,e[4]=m*c-p,e[8]=h*c+M,e[1]=l*d,e[5]=M*c+h,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,p=a*c,m=o*l,M=o*c;e[0]=l*u,e[4]=M-h*d,e[8]=m*d+p,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*d+m,e[10]=h-M*d}else if(t.order==="XZY"){let h=a*l,p=a*c,m=o*l,M=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+M,e[5]=a*u,e[9]=p*d-m,e[2]=m*d-p,e[6]=o*u,e[10]=M*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ff,t,pf)}lookAt(t,e,i){let s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),oi.crossVectors(i,tn),oi.lengthSq()===0&&(Math.abs(i.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),oi.crossVectors(i,tn)),oi.normalize(),la.crossVectors(tn,oi),s[0]=oi.x,s[4]=la.x,s[8]=tn.x,s[1]=oi.y,s[5]=la.y,s[9]=tn.y,s[2]=oi.z,s[6]=la.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],p=i[13],m=i[2],M=i[6],g=i[10],_=i[14],w=i[3],P=i[7],A=i[11],R=i[15],b=s[0],f=s[4],x=s[8],E=s[12],v=s[1],T=s[5],D=s[9],I=s[13],F=s[2],B=s[6],z=s[10],L=s[14],Y=s[3],$=s[7],q=s[11],ct=s[15];return r[0]=a*b+o*v+l*F+c*Y,r[4]=a*f+o*T+l*B+c*$,r[8]=a*x+o*D+l*z+c*q,r[12]=a*E+o*I+l*L+c*ct,r[1]=u*b+d*v+h*F+p*Y,r[5]=u*f+d*T+h*B+p*$,r[9]=u*x+d*D+h*z+p*q,r[13]=u*E+d*I+h*L+p*ct,r[2]=m*b+M*v+g*F+_*Y,r[6]=m*f+M*T+g*B+_*$,r[10]=m*x+M*D+g*z+_*q,r[14]=m*E+M*I+g*L+_*ct,r[3]=w*b+P*v+A*F+R*Y,r[7]=w*f+P*T+A*B+R*$,r[11]=w*x+P*D+A*z+R*q,r[15]=w*E+P*I+A*L+R*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],p=t[14],m=t[3],M=t[7],g=t[11],_=t[15],w=l*p-c*h,P=o*p-c*d,A=o*h-l*d,R=a*p-c*u,b=a*h-l*u,f=a*d-o*u;return e*(M*w-g*P+_*A)-i*(m*w-g*R+_*b)+s*(m*P-M*R+_*f)-r*(m*A-M*b+g*f)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],p=t[11],m=t[12],M=t[13],g=t[14],_=t[15],w=e*o-i*a,P=e*l-s*a,A=e*c-r*a,R=i*l-s*o,b=i*c-r*o,f=s*c-r*l,x=u*M-d*m,E=u*g-h*m,v=u*_-p*m,T=d*g-h*M,D=d*_-p*M,I=h*_-p*g,F=w*I-P*D+A*T+R*v-b*E+f*x;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/F;return t[0]=(o*I-l*D+c*T)*B,t[1]=(s*D-i*I-r*T)*B,t[2]=(M*f-g*b+_*R)*B,t[3]=(h*b-d*f-p*R)*B,t[4]=(l*v-a*I-c*E)*B,t[5]=(e*I-s*v+r*E)*B,t[6]=(g*A-m*f-_*P)*B,t[7]=(u*f-h*A+p*P)*B,t[8]=(a*D-o*v+c*x)*B,t[9]=(i*v-e*D-r*x)*B,t[10]=(m*b-M*A+_*w)*B,t[11]=(d*A-u*b-p*w)*B,t[12]=(o*E-a*T-l*x)*B,t[13]=(e*T-i*E+s*x)*B,t[14]=(M*P-m*R-g*w)*B,t[15]=(u*R-d*P+h*w)*B,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,p=r*u,m=r*d,M=a*u,g=a*d,_=o*d,w=l*c,P=l*u,A=l*d,R=i.x,b=i.y,f=i.z;return s[0]=(1-(M+_))*R,s[1]=(p+A)*R,s[2]=(m-P)*R,s[3]=0,s[4]=(p-A)*b,s[5]=(1-(h+_))*b,s[6]=(g+w)*b,s[7]=0,s[8]=(m+P)*f,s[9]=(g-w)*f,s[10]=(1-(h+M))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ns.set(s[0],s[1],s[2]).length(),o=ns.set(s[4],s[5],s[6]).length(),l=ns.set(s[8],s[9],s[10]).length();r<0&&(a=-a),_n.copy(this);let c=1/a,u=1/o,d=1/l;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=u,_n.elements[5]*=u,_n.elements[6]*=u,_n.elements[8]*=d,_n.elements[9]*=d,_n.elements[10]*=d,e.setFromRotationMatrix(_n),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=un,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(i-s),h=(e+t)/(e-t),p=(i+s)/(i-s),m,M;if(l)m=r/(a-r),M=a*r/(a-r);else if(o===un)m=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===xs)m=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=un,l=!1){let c=this.elements,u=2/(e-t),d=2/(i-s),h=-(e+t)/(e-t),p=-(i+s)/(i-s),m,M;if(l)m=1/(a-r),M=a/(a-r);else if(o===un)m=-2/(a-r),M=-(a+r)/(a-r);else if(o===xs)m=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ns=new k,_n=new pe,ff=new k(0,0,0),pf=new k(1,1,1),oi=new k,la=new k,tn=new k,ru=new pe,au=new Nn,Un=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ru.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ru,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return au.setFromEuler(this),this.setFromQuaternion(au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},mf=0,ou=new k,is=new Nn,$n=new pe,ca=new k,Ks=new k,gf=new k,_f=new Nn,lu=new k(1,0,0),cu=new k(0,1,0),uu=new k(0,0,1),hu={type:"added"},xf={type:"removed"},ss={type:"childadded",child:null},Vl={type:"childremoved",child:null},Hl=!0,Wl=!0,We=class n extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=Ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new Un,i=new Nn,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Yt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Hl,this.matrixWorldAutoUpdate=Wl,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(lu,t)}rotateY(t){return this.rotateOnAxis(cu,t)}rotateZ(t){return this.rotateOnAxis(uu,t)}translateOnAxis(t,e){return ou.copy(t).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lu,t)}translateY(t){return this.translateOnAxis(cu,t)}translateZ(t){return this.translateOnAxis(uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ca.copy(t):ca.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Ks,ca,this.up):$n.lookAt(ca,Ks,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),is.setFromRotationMatrix($n),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hu),ss.child=t,this.dispatchEvent(ss),ss.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xf),Vl.child=t,this.dispatchEvent(Vl),Vl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hu),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,t,gf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,_f,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){hn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){hn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wl=t}};We.DEFAULT_UP=new k(0,1,0);var vn=class extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sf={type:"move"},ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,i),_=this._getHandJoint(c,M);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,m=.005;c.inputState.pinching&&h>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new vn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xn={h:0,s:0,l:0},Di={h:0,s:0,l:0};function $l(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ce.workingColorSpace){if(t=of(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=$l(a,r,t+1/3),this.g=$l(a,r,t),this.b=$l(a,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function i(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let i=xh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return ce.workingToColorSpace(Ge.copy(this),t),Math.round(ie(Ge.r*255,0,255))*65536+Math.round(ie(Ge.g*255,0,255))*256+Math.round(ie(Ge.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(Ge.copy(this),e);let i=Ge.r,s=Ge.g,r=Ge.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=Ve){ce.workingToColorSpace(Ge.copy(this),t);let e=Ge.r,i=Ge.g,s=Ge.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(xn),this.setHSL(xn.h+t,xn.s+e,xn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(xn),t.getHSL(Di),xn.s===0&&(xn.h=Di.h),Di.s===0&&(Di.h=xn.h);let i=Ol(xn.h,Di.h,e),s=Ol(xn.s,Di.s,e),r=Ol(xn.l,Di.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new Zt;Zt.NAMES=xh;var zi=class extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Sn=new k,Xn=new k,Xl=new k,qn=new k,rs=new k,as=new k,du=new k,ql=new k,Yl=new k,Jl=new k,Zl=new Se,Kl=new Se,jl=new Se,dr=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Sn.subVectors(t,e),s.cross(Sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Sn.subVectors(s,e),Xn.subVectors(i,e),Xl.subVectors(t,e);let a=Sn.dot(Sn),o=Sn.dot(Xn),l=Sn.dot(Xl),c=Xn.dot(Xn),u=Xn.dot(Xl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-p-m,m,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(a,qn.y),l.addScaledVector(o,qn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Zl.setScalar(0),Kl.setScalar(0),jl.setScalar(0),Zl.fromBufferAttribute(t,e),Kl.fromBufferAttribute(t,i),jl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Zl,r.x),a.addScaledVector(Kl,r.y),a.addScaledVector(jl,r.z),a}static isFrontFacing(t,e,i,s){return Sn.subVectors(i,e),Xn.subVectors(t,e),Sn.cross(Xn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),Sn.cross(Xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;rs.subVectors(s,i),as.subVectors(r,i),ql.subVectors(t,i);let l=rs.dot(ql),c=as.dot(ql);if(l<=0&&c<=0)return e.copy(i);Yl.subVectors(t,s);let u=rs.dot(Yl),d=as.dot(Yl);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(rs,a);Jl.subVectors(t,r);let p=rs.dot(Jl),m=as.dot(Jl);if(m>=0&&p<=m)return e.copy(r);let M=p*c-l*m;if(M<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(as,o);let g=u*m-p*d;if(g<=0&&d-u>=0&&p-m>=0)return du.subVectors(r,s),o=(d-u)/(d-u+(p-m)),e.copy(s).addScaledVector(du,o);let _=1/(g+M+h);return a=M*_,o=h*_,e.copy(i).addScaledVector(rs,a).addScaledVector(as,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ua.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ua.copy(i.boundingBox)),ua.applyMatrix4(t.matrixWorld),this.union(ua)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(js),ha.subVectors(this.max,js),os.subVectors(t.a,js),ls.subVectors(t.b,js),cs.subVectors(t.c,js),!Ql(Mf,os,ls,cs,ha)))return!1;li.subVectors(ls,os),ci.subVectors(cs,ls),Ni.subVectors(os,cs);let e=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Ni.z,Ni.y,li.z,0,-li.x,ci.z,0,-ci.x,Ni.z,0,-Ni.x,-li.y,li.x,0,-ci.y,ci.x,0,-Ni.y,Ni.x,0];return Ql(e,os,ls,cs,ha)?(da.crossVectors(li,ci),e=[da.x,da.y,da.z],Ql(e,os,ls,cs,ha)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yn=[new k,new k,new k,new k,new k,new k,new k,new k],Mn=new k,ua=new Fn,os=new k,ls=new k,cs=new k,li=new k,ci=new k,Ni=new k,js=new k,ha=new k,da=new k,Ui=new k,Mf=[1,0,0,0,1,0,0,0,1];function Ql(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ui.fromArray(n,r);let o=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),l=t.dot(Ui),c=e.dot(Ui),u=i.dot(Ui);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Re=new k,fa=new xt,yf=0,En=class extends Dn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=fh,this.updateRanges=[],this.gpuType=on,this.version=0,this._normalizationScale=t!==void 0?$c(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fa.fromBufferAttribute(this,e),fa.applyMatrix3(t),this.setXY(e,fa.x,fa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):lf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cf(t,this.array)}};var fr=class extends En{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var pr=class extends En{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ue=class extends En{constructor(t,e,i){super(new Float32Array(t),e,i)}},vf=new Fn,Qs=new k,tc=new k,hi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):vf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qs.subVectors(t,this.center);let e=Qs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Qs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qs.copy(t.center).add(tc)),this.expandByPoint(Qs.copy(t.center).sub(tc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ef=0,cn=new pe,ec=new We,us=new k,en=new Fn,tr=new Fn,Rn=new k,pa=new k,ma=new k,On=class n extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sf(t)?pr:fr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,i){return cn.makeTranslation(t,e,i),this.applyMatrix4(cn),this}scale(t,e,i){return cn.makeScale(t,e,i),this.applyMatrix4(cn),this}lookAt(t){return ec.lookAt(t),ec.updateMatrix(),this.applyMatrix4(ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ue(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];en.setFromBufferAttribute(r),this.morphTargetsRelative?(pa.addVectors(this.boundingBox.min,en.min),ma.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(pa),this.boundingBox.expandByPoint(ma)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];tr.setFromBufferAttribute(o),this.morphTargetsRelative?(pa.addVectors(en.min,tr.min),ma.addVectors(en.max,tr.max),en.expandByPoint(pa),en.expandByPoint(ma)):(en.expandByPoint(tr.min),en.expandByPoint(tr.max))}en.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Rn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Rn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Rn.fromBufferAttribute(o,c),l&&(us.fromBufferAttribute(t,c),Rn.add(us)),s=Math.max(s,i.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new En(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let E=0;E<i.count;E++)o[E]=new k,l[E]=new k;let u=new k,d=new k,h=new k,p=new xt,m=new xt,M=new xt,g=new k,_=new k;function w(E,v,T){c[E]=c[v]=c[T]=1,u.fromBufferAttribute(i,E),d.fromBufferAttribute(i,v),h.fromBufferAttribute(i,T),p.fromBufferAttribute(r,E),m.fromBufferAttribute(r,v),M.fromBufferAttribute(r,T),d.sub(u),h.sub(u),m.sub(p),M.sub(p);let D=1/(m.x*M.y-M.x*m.y);isFinite(D)&&(g.copy(d).multiplyScalar(M.y).addScaledVector(h,-m.y).multiplyScalar(D),_.copy(h).multiplyScalar(m.x).addScaledVector(d,-M.x).multiplyScalar(D),o[E].add(g),o[v].add(g),o[T].add(g),l[E].add(_),l[v].add(_),l[T].add(_))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let E=0,v=P.length;E<v;++E){let T=P[E],D=T.start,I=T.count;for(let F=D,B=Math.min(t.count,D+I);F<B;F+=3)w(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let A=new k,R=new k,b=new k,f=new k;function x(E){b.fromBufferAttribute(s,E),f.copy(b);let v=o[E];A.copy(v),A.sub(b.multiplyScalar(b.dot(v))).normalize(),A.lengthSq()===0&&(Math.abs(f.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(f,A).normalize()),R.crossVectors(f,v);let D=R.dot(l[E])<0?-1:1;a.setXYZW(E,A.x,A.y,A.z,D)}for(let E=0,v=i.count;E<v;++E)c[E]&&x(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new En(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,u=new k,d=new k;if(t)for(let h=0,p=t.count;h<p;h+=3){let m=t.getX(h+0),M=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Rn.fromBufferAttribute(t,e),Rn.normalize(),t.setXYZ(e,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),p=0,m=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*u;for(let _=0;_<u;_++)h[m++]=c[p++]}return new En(h,u,d)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],p=t(h,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nc=new k,bf=new k,Af=new Yt,yn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=nc.subVectors(i,e).cross(bf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(nc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Af.getNormalMatrix(t),s=this.coplanarPoint(nc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wf=0,Kn=class extends Dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Ls(),this.name="",this.type="Material",this.blending=Ps,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=Ac,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oa,this.stencilZFail=Oa,this.stencilZPass=Oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new yn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new xt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Jn=new k,ic=new k,ga=new k,_a=new k,Ka=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ic.copy(t).add(e).multiplyScalar(.5),ga.copy(e).sub(t).normalize(),_a.copy(this.origin).sub(ic);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ga),o=_a.dot(this.direction),l=-_a.dot(ga),c=_a.lengthSq(),u=Math.abs(1-a*a),d,h,p,m;if(u>0)if(d=a*l-o,h=a*o-l,m=r*u,d>=0)if(h>=-m)if(h<=m){let M=1/u;d*=M,h*=M,p=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ic).addScaledVector(ga,h),p}intersectSphere(t,e){if(t.radius<0)return null;Jn.subVectors(t.center,this.origin);let i=Jn.dot(this.direction),s=Jn.dot(Jn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,p=t.z-a.z,m=e.x-a.x,M=e.y-a.y,g=e.z-a.z,_=i.x-a.x,w=i.y-a.y,P=i.z-a.z,A=Math.abs(l),R=Math.abs(c),b=Math.abs(u),f,x,E,v,T,D,I,F,B,z,L,Y;if(A>=R&&A>=b?(E=l,D=d,B=m,Y=_,l>=0?(f=c,x=u,v=h,T=p,I=M,F=g,z=w,L=P):(f=u,x=c,v=p,T=h,I=g,F=M,z=P,L=w)):R>=b?(E=c,D=h,B=M,Y=w,c>=0?(f=u,x=l,v=p,T=d,I=g,F=m,z=P,L=_):(f=l,x=u,v=d,T=p,I=m,F=g,z=_,L=P)):(E=u,D=p,B=g,Y=P,u>=0?(f=l,x=c,v=d,T=h,I=m,F=M,z=_,L=w):(f=c,x=l,v=h,T=d,I=M,F=m,z=w,L=_)),E===0)return null;let $=f/E,q=x/E,ct=1/E,gt=v-$*D,Rt=T-q*D,J=I-$*B,dt=F-q*B,St=z-$*Y,Ut=L-q*Y,ft=St*dt-Ut*J,G=gt*Ut-Rt*St,Jt=J*Rt-dt*gt;if(s){if(ft<0||G<0||Jt<0)return null}else if((ft<0||G<0||Jt<0)&&(ft>0||G>0||Jt>0))return null;let Bt=ft+G+Jt;if(Bt===0)return null;let tt=ct*(ft*D+G*B+Jt*Y);return(Bt>0?tt<0:tt>0)?null:this.at(tt/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vs=class extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Mo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fu=new pe,Fi=new Ka,xa=new hi,pu=new k,Sa=new k,Ma=new k,ya=new k,mu=new k,gu=new k,_u=new k,va=new xt,Ea=new xt,ba=new xt,sc=new Se,Aa=new Se,xu=new k,wa=new k,me=class extends We{constructor(t=new On,e=new vs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Aa.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(sc.fromBufferAttribute(a[c],e),o?Aa.addScaledVector(sc,d):Aa.addScaledVector(sc.sub(i),d))}i.add(Aa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(r),Fi.copy(t.ray).recast(t.near),!(xa.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(xa,pu)===null||Fi.origin.distanceToSquared(pu)>(t.far-t.near)**2))&&(fu.copy(r).invert(),Fi.copy(t.ray).applyMatrix4(fu),!(i.boundingBox!==null&&Fi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,M=h.length;m<M;m++){let g=h[m],_=a[g.materialIndex],w=Math.max(g.start,p.start),P=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let A=w,R=P;A<R;A+=3){let b=o.getX(A),f=o.getX(A+1),x=o.getX(A+2);s=Ta(this,_,t,i,c,u,d,b,f,x),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let g=m,_=M;g<_;g+=3){let w=o.getX(g),P=o.getX(g+1),A=o.getX(g+2);s=Ta(this,a,t,i,c,u,d,w,P,A),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,M=h.length;m<M;m++){let g=h[m],_=a[g.materialIndex],w=Math.max(g.start,p.start),P=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let A=w,R=P;A<R;A+=3){let b=A,f=A+1,x=A+2;s=Ta(this,_,t,i,c,u,d,b,f,x),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let g=m,_=M;g<_;g+=3){let w=g,P=g+1,A=g+2;s=Ta(this,a,t,i,c,u,d,w,P,A),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Tf(n,t,e,i,s,r,a,o){let l;if(t.side===Fe?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===_i,o),l===null)return null;wa.copy(o),wa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(wa);return c<e.near||c>e.far?null:{distance:c,point:wa.clone(),object:n}}function Ta(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Sa),n.getVertexAttribute("position",l,Ma),n.getVertexAttribute("position",c,ya);let u=Tf(n,t,e,i,Sa,Ma,ya,xu);if(u){let d=new k;dr.getBarycoord(xu,Sa,Ma,ya,d),s&&(n.getVertexAttribute("uv",o,va),n.getVertexAttribute("uv",l,Ea),n.getVertexAttribute("uv",c,ba),u.uv=new xt().addScaledVector(va,d.x).addScaledVector(Ea,d.y).addScaledVector(ba,d.z)),r&&(n.getVertexAttribute("uv1",o,va),n.getVertexAttribute("uv1",l,Ea),n.getVertexAttribute("uv1",c,ba),u.uv1=new xt().addScaledVector(va,d.x).addScaledVector(Ea,d.y).addScaledVector(ba,d.z)),a&&(n.getVertexAttribute("normal",o,mu),n.getVertexAttribute("normal",l,gu),n.getVertexAttribute("normal",c,_u),u.normal=new k().addScaledVector(mu,d.x).addScaledVector(gu,d.y).addScaledVector(_u,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new k,materialIndex:0};dr.getNormal(Sa,Ma,ya,h.normal),u.face=h,u.barycoord=d}return u}var mr=class extends Ke{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Ee,u=Ee,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class extends En{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},hs=new pe,Su=new pe,Ca=[],Mu=new Fn,Cf=new pe,er=new me,nr=new hi,ki=class extends me{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Cf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,hs),Mu.copy(t.boundingBox).applyMatrix4(hs),this.boundingBox.union(Mu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,hs),nr.copy(t.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(er.geometry=this.geometry,er.material=this.material,er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(i),t.ray.intersectsSphere(nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hs),Su.multiplyMatrices(i,hs),er.matrixWorld=Su,er.raycast(t,Ca);for(let a=0,o=Ca.length;a<o;a++){let l=Ca[a];l.instanceId=r,l.object=this,e.push(l)}Ca.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new mr(new Float32Array(s*this.count),s,this.count,Ao,on));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Oi=new hi,Rf=new xt(.5,.5),Ra=new k,di=class{constructor(t=new yn,e=new yn,i=new yn,s=new yn,r=new yn,a=new yn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=un,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],p=r[7],m=r[8],M=r[9],g=r[10],_=r[11],w=r[12],P=r[13],A=r[14],R=r[15];if(s[0].setComponents(c-a,p-u,_-m,R-w).normalize(),s[1].setComponents(c+a,p+u,_+m,R+w).normalize(),s[2].setComponents(c+o,p+d,_+M,R+P).normalize(),s[3].setComponents(c-o,p-d,_-M,R-P).normalize(),i)s[4].setComponents(l,h,g,A).normalize(),s[5].setComponents(c-l,p-h,_-g,R-A).normalize();else if(s[4].setComponents(c-l,p-h,_-g,R-A).normalize(),e===un)s[5].setComponents(c+l,p+h,_+g,R+A).normalize();else if(e===xs)s[5].setComponents(l,h,g,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(t){Oi.center.set(0,0,0);let e=Rf.distanceTo(t.center);return Oi.radius=.7071067811865476+e,Oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ra.x=s.normal.x>0?t.max.x:t.min.x,Ra.y=s.normal.y>0?t.max.y:t.min.y,Ra.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yu=new pe,ja=class n{constructor(){this.coordinateSystem=un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];yu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new di),i[s].setFromProjectionMatrix(yu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new di),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var _r=class extends Ke{constructor(t=[],e=Qn,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Gi=class extends Ke{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var jn=class extends Ke{constructor(t,e,i=An,s,r,a,o=Ee,l=Ee,c,u=Ln,d=1){if(u!==Ln&&u!==kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ms(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},xr=class extends jn{constructor(t,e=An,i=Qn,s,r,a=Ee,o=Ee,l,c=Ln){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Sr=class extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},sn=class n extends On{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,p=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(u,3)),this.setAttribute("uv",new Ue(d,2));function m(M,g,_,w,P,A,R,b,f,x,E){let v=A/f,T=R/x,D=A/2,I=R/2,F=b/2,B=f+1,z=x+1,L=0,Y=0,$=new k;for(let q=0;q<z;q++){let ct=q*T-I;for(let gt=0;gt<B;gt++){let Rt=gt*v-D;$[M]=Rt*w,$[g]=ct*P,$[_]=F,c.push($.x,$.y,$.z),$[M]=0,$[g]=0,$[_]=b>0?1:-1,u.push($.x,$.y,$.z),d.push(gt/f),d.push(1-q/x),L+=1}}for(let q=0;q<x;q++)for(let ct=0;ct<f;ct++){let gt=h+ct+B*q,Rt=h+ct+B*(q+1),J=h+(ct+1)+B*(q+1),dt=h+(ct+1)+B*q;l.push(gt,Rt,dt),l.push(Rt,J,dt),Y+=6}o.addGroup(p,Y,E),p+=Y,h+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var bn=class n extends On{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],p=[],m=0,M=[],g=i/2,_=0;w(),a===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(u),this.setAttribute("position",new Ue(d,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(p,2));function w(){let A=new k,R=new k,b=0,f=(e-t)/i;for(let x=0;x<=r;x++){let E=[],v=x/r,T=v*(e-t)+t;for(let D=0;D<=s;D++){let I=D/s,F=I*l+o,B=Math.sin(F),z=Math.cos(F);R.x=T*B,R.y=-v*i+g,R.z=T*z,d.push(R.x,R.y,R.z),A.set(B,f,z).normalize(),h.push(A.x,A.y,A.z),p.push(I,1-v),E.push(m++)}M.push(E)}for(let x=0;x<s;x++)for(let E=0;E<r;E++){let v=M[E][x],T=M[E+1][x],D=M[E+1][x+1],I=M[E][x+1];(t>0||E!==0)&&(u.push(v,T,I),b+=3),(e>0||E!==r-1)&&(u.push(T,D,I),b+=3)}c.addGroup(_,b,0),_+=b}function P(A){let R=m,b=new xt,f=new k,x=0,E=A===!0?t:e,v=A===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,g*v,0),h.push(0,v,0),p.push(.5,.5),m++;let T=m;for(let D=0;D<=s;D++){let F=D/s*l+o,B=Math.cos(F),z=Math.sin(F);f.x=E*z,f.y=g*v,f.z=E*B,d.push(f.x,f.y,f.z),h.push(0,v,0),b.x=B*.5+.5,b.y=z*.5*v+.5,p.push(b.x,b.y),m++}for(let D=0;D<s;D++){let I=R+D,F=T+D;A===!0?u.push(F,F+1,I):u.push(F+1,F,I),x+=3}c.addGroup(_,x,A===!0?1:2),_+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Mr=class n extends bn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],h=i[s+1]-u,p=(a-u)/h;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new xt:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new k,s=[],r=[],a=[],o=new k,l=new pe;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ie(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ie(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Es=class extends rn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new xt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*d+this.aX,c=h*d+p*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qa=class extends Es{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Xc(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,p*=u,s(a,o,h,p)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var vu=new k,Eu=new k,rc=new Xc,ac=new Xc,oc=new Xc,to=class extends rn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new k){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Eu.subVectors(s[0],s[1]).add(s[0]),c=Eu);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(vu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=vu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),p),M=Math.pow(d.distanceToSquared(h),p),g=Math.pow(h.distanceToSquared(u),p);M<1e-4&&(M=1),m<1e-4&&(m=M),g<1e-4&&(g=M),rc.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,m,M,g),ac.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,m,M,g),oc.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,m,M,g)}else this.curveType==="catmullrom"&&(rc.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),ac.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),oc.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return i.set(rc.calc(l),ac.calc(l),oc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bu(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Pf(n,t){let e=1-n;return e*e*t}function If(n,t){return 2*(1-n)*n*t}function Lf(n,t){return n*n*t}function sr(n,t,e,i){return Pf(n,t)+If(n,e)+Lf(n,i)}function Df(n,t){let e=1-n;return e*e*e*t}function Nf(n,t){let e=1-n;return 3*e*e*n*t}function Uf(n,t){return 3*(1-n)*n*n*t}function Ff(n,t){return n*n*n*t}function rr(n,t,e,i,s){return Df(n,t)+Nf(n,e)+Uf(n,i)+Ff(n,s)}var yr=class extends rn{constructor(t=new xt,e=new xt,i=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(rr(t,s.x,r.x,a.x,o.x),rr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eo=class extends rn{constructor(t=new k,e=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(rr(t,s.x,r.x,a.x,o.x),rr(t,s.y,r.y,a.y,o.y),rr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vr=class extends rn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends rn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Er=class extends rn{constructor(t=new xt,e=new xt,i=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(sr(t,s.x,r.x,a.x),sr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends rn{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(sr(t,s.x,r.x,a.x),sr(t,s.y,r.y,a.y),sr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},br=class extends rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(bu(o,l.x,c.x,u.x,d.x),bu(o,l.y,c.y,u.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},fc=Object.freeze({__proto__:null,ArcCurve:Qa,CatmullRomCurve3:to,CubicBezierCurve:yr,CubicBezierCurve3:eo,EllipseCurve:Es,LineCurve:vr,LineCurve3:no,QuadraticBezierCurve:Er,QuadraticBezierCurve3:io,SplineCurve:br}),so=class extends rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new fc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Vi=class extends so{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new vr(this.currentPoint.clone(),new xt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Er(this.currentPoint.clone(),new xt(t,e),new xt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new yr(this.currentPoint.clone(),new xt(t,e),new xt(i,s),new xt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new br(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Es(t,e,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},bs=class extends Vi{constructor(t){super(t),this.uuid=Ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Vi().fromJSON(s))}return this}};function Of(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Sh(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Vf(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let u=o,d=l;for(let h=e;h<s;h+=e){let p=n[h],m=n[h+1];p<o&&(o=p),m<l&&(l=m),p>u&&(u=p),m>d&&(d=m)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return Ar(r,a,e,o,l,c,0),a}function Sh(n,t,e,i,s){let r;if(s===Qf(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Au(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Au(a/i|0,n[a],n[a+1],r);return r&&As(r,r.next)&&(Tr(r),r=r.next),r}function Hi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(As(e,e.next)||ve(e.prev,e,e.next)===0)){if(Tr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ar(n,t,e,i,s,r,a){if(!n)return;!a&&r&&qf(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?zf(n,i,s,r):Bf(n)){t.push(l.i,n.i,c.i),Tr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=kf(Hi(n),t),Ar(n,t,e,i,s,r,2)):a===2&&Gf(n,t,e,i,s,r):Ar(Hi(n),t,e,i,s,r,1);break}}}function Bf(n){let t=n.prev,e=n,i=n.next;if(ve(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),p=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=u&&m.x<=h&&m.y>=d&&m.y<=p&&ir(s,o,r,l,a,c,m.x,m.y)&&ve(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function zf(n,t,e,i){let s=n.prev,r=n,a=n.next;if(ve(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,p=Math.min(o,l,c),m=Math.min(u,d,h),M=Math.max(o,l,c),g=Math.max(u,d,h),_=pc(p,m,t,e,i),w=pc(M,g,t,e,i),P=n.prevZ,A=n.nextZ;for(;P&&P.z>=_&&A&&A.z<=w;){if(P.x>=p&&P.x<=M&&P.y>=m&&P.y<=g&&P!==s&&P!==a&&ir(o,u,l,d,c,h,P.x,P.y)&&ve(P.prev,P,P.next)>=0||(P=P.prevZ,A.x>=p&&A.x<=M&&A.y>=m&&A.y<=g&&A!==s&&A!==a&&ir(o,u,l,d,c,h,A.x,A.y)&&ve(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;P&&P.z>=_;){if(P.x>=p&&P.x<=M&&P.y>=m&&P.y<=g&&P!==s&&P!==a&&ir(o,u,l,d,c,h,P.x,P.y)&&ve(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;A&&A.z<=w;){if(A.x>=p&&A.x<=M&&A.y>=m&&A.y<=g&&A!==s&&A!==a&&ir(o,u,l,d,c,h,A.x,A.y)&&ve(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function kf(n,t){let e=n;do{let i=e.prev,s=e.next.next;!As(i,s)&&yh(i,e,e.next,s)&&wr(i,s)&&wr(s,i)&&(t.push(i.i,e.i,s.i),Tr(e),Tr(e.next),e=n=s),e=e.next}while(e!==n);return Hi(e)}function Gf(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zf(a,o)){let l=vh(a,o);a=Hi(a,a.next),l=Hi(l,l.next),Ar(a,t,e,i,s,r,0),Ar(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Vf(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Sh(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Jf(c))}s.sort(Hf);for(let r=0;r<s.length;r++)e=Wf(s[r],e);return e}function Hf(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Wf(n,t){let e=$f(n,t);if(!e)return t;let i=vh(e,n);return Hi(i,i.next),Hi(e,e.next)}function $f(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(As(n,e))return e;do{if(As(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Mh(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);wr(e,n)&&(d<u||d===u&&(e.x>a.x||e.x===a.x&&Xf(a,e)))&&(a=e,u=d)}e=e.next}while(e!==o);return a}function Xf(n,t){return ve(n.prev,n,t.prev)<0&&ve(t.next,n,n.next)<0}function qf(n,t,e,i){let s=n;do s.z===0&&(s.z=pc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Yf(s)}function Yf(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function pc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Jf(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Mh(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function ir(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Mh(n,t,e,i,s,r,a,o)}function Zf(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Kf(n,t)&&(wr(n,t)&&wr(t,n)&&jf(n,t)&&(ve(n.prev,n,t.prev)||ve(n,t.prev,t))||As(n,t)&&ve(n.prev,n,n.next)>0&&ve(t.prev,t,t.next)>0)}function ve(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function As(n,t){return n.x===t.x&&n.y===t.y}function yh(n,t,e,i){let s=Ia(ve(n,t,e)),r=Ia(ve(n,t,i)),a=Ia(ve(e,i,n)),o=Ia(ve(e,i,t));return!!(s!==r&&a!==o||s===0&&Pa(n,e,t)||r===0&&Pa(n,i,t)||a===0&&Pa(e,n,i)||o===0&&Pa(e,t,i))}function Pa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ia(n){return n>0?1:n<0?-1:0}function Kf(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&yh(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function wr(n,t){return ve(n.prev,n,n.next)<0?ve(n,t,n.next)>=0&&ve(n,n.prev,t)>=0:ve(n,t,n.prev)<0||ve(n,n.next,t)<0}function jf(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function vh(n,t){let e=mc(n.i,n.x,n.y),i=mc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Au(n,t,e,i){let s=mc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Tr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function mc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qf(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var gc=class{static triangulate(t,e,i=2){return Of(t,e,i)}},Bi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];wu(t),Tu(i,t);let a=t.length;e.forEach(wu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Tu(i,e[l]);let o=gc.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function wu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Tu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Cr=class n extends On{constructor(t=new bs([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ue(s,3)),this.setAttribute("uv",new Ue(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:tp,P,A=!1,R,b,f,x;if(_){P=_.getSpacedPoints(u),A=!0,h=!1;let V=_.isCatmullRomCurve3?_.closed:!1;R=_.computeFrenetFrames(u,V),b=new k,f=new k,x=new k}h||(g=0,p=0,m=0,M=0);let E=o.extractPoints(c),v=E.shape,T=E.holes;!Bi.isClockWise(v)&&(v=v.reverse());for(let V=0,K=T.length;V<K;V++){let Q=T[V];Bi.isClockWise(Q)&&(T[V]=Q.reverse())}function I(V){let Q=10000000000000001e-36,ut=V[0];for(let it=1;it<=V.length;it++){let zt=it%V.length,Tt=V[zt],se=Tt.x-ut.x,oe=Tt.y-ut.y,he=se*se+oe*oe,O=Math.max(Math.abs(Tt.x),Math.abs(Tt.y),Math.abs(ut.x),Math.abs(ut.y)),Te=Q*O*O;if(he<=Te){V.splice(zt,1),it--;continue}ut=Tt}}I(v),T.forEach(I);let F=T.length,B=v;for(let V=0;V<F;V++){let K=T[V];v=v.concat(K)}function z(V,K,Q){return K||Ht("ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(K,Q)}let L=v.length;function Y(V,K,Q){let ut,it,zt,Tt=V.x-K.x,se=V.y-K.y,oe=Q.x-V.x,he=Q.y-V.y,O=Tt*Tt+se*se,Te=Tt*he-se*oe;if(Math.abs(Te)>Number.EPSILON){let re=Math.sqrt(O),ge=Math.sqrt(oe*oe+he*he),pt=K.x-se/re,be=K.y+Tt/re,Vt=Q.x-he/ge,qt=Q.y+oe/ge,C=((Vt-pt)*he-(qt-be)*oe)/(Tt*he-se*oe);ut=pt+Tt*C-V.x,it=be+se*C-V.y;let S=ut*ut+it*it;if(S<=2)return new xt(ut,it);zt=Math.sqrt(S/2)}else{let re=!1;Tt>Number.EPSILON?oe>Number.EPSILON&&(re=!0):Tt<-Number.EPSILON?oe<-Number.EPSILON&&(re=!0):Math.sign(se)===Math.sign(he)&&(re=!0),re?(ut=-se,it=Tt,zt=Math.sqrt(O)):(ut=Tt,it=se,zt=Math.sqrt(O/2))}return new xt(ut/zt,it/zt)}let $=[];for(let V=0,K=B.length,Q=K-1,ut=V+1;V<K;V++,Q++,ut++)Q===K&&(Q=0),ut===K&&(ut=0),$[V]=Y(B[V],B[Q],B[ut]);let q=[],ct,gt=$.concat();for(let V=0,K=F;V<K;V++){let Q=T[V];ct=[];for(let ut=0,it=Q.length,zt=it-1,Tt=ut+1;ut<it;ut++,zt++,Tt++)zt===it&&(zt=0),Tt===it&&(Tt=0),ct[ut]=Y(Q[ut],Q[zt],Q[Tt]);q.push(ct),gt=gt.concat(ct)}let Rt;if(g===0)Rt=Bi.triangulateShape(B,T);else{let V=[],K=[];for(let Q=0;Q<g;Q++){let ut=Q/g,it=p*Math.cos(ut*Math.PI/2),zt=m*Math.sin(ut*Math.PI/2)+M;for(let Tt=0,se=B.length;Tt<se;Tt++){let oe=z(B[Tt],$[Tt],zt);G(oe.x,oe.y,-it),ut===0&&V.push(oe)}for(let Tt=0,se=F;Tt<se;Tt++){let oe=T[Tt];ct=q[Tt];let he=[];for(let O=0,Te=oe.length;O<Te;O++){let re=z(oe[O],ct[O],zt);G(re.x,re.y,-it),ut===0&&he.push(re)}ut===0&&K.push(he)}}Rt=Bi.triangulateShape(V,K)}let J=Rt.length,dt=m+M;for(let V=0;V<L;V++){let K=h?z(v[V],gt[V],dt):v[V];A?(f.copy(R.normals[0]).multiplyScalar(K.x),b.copy(R.binormals[0]).multiplyScalar(K.y),x.copy(P[0]).add(f).add(b),G(x.x,x.y,x.z)):G(K.x,K.y,0)}for(let V=1;V<=u;V++)for(let K=0;K<L;K++){let Q=h?z(v[K],gt[K],dt):v[K];A?(f.copy(R.normals[V]).multiplyScalar(Q.x),b.copy(R.binormals[V]).multiplyScalar(Q.y),x.copy(P[V]).add(f).add(b),G(x.x,x.y,x.z)):G(Q.x,Q.y,d/u*V)}for(let V=g-1;V>=0;V--){let K=V/g,Q=p*Math.cos(K*Math.PI/2),ut=m*Math.sin(K*Math.PI/2)+M;for(let it=0,zt=B.length;it<zt;it++){let Tt=z(B[it],$[it],ut);G(Tt.x,Tt.y,d+Q)}for(let it=0,zt=T.length;it<zt;it++){let Tt=T[it];ct=q[it];for(let se=0,oe=Tt.length;se<oe;se++){let he=z(Tt[se],ct[se],ut);A?G(he.x,he.y+P[u-1].y,P[u-1].x+Q):G(he.x,he.y,d+Q)}}}St(),Ut();function St(){let V=s.length/3;if(h){let K=0,Q=L*K;for(let ut=0;ut<J;ut++){let it=Rt[ut];Jt(it[2]+Q,it[1]+Q,it[0]+Q)}K=u+g*2,Q=L*K;for(let ut=0;ut<J;ut++){let it=Rt[ut];Jt(it[0]+Q,it[1]+Q,it[2]+Q)}}else{for(let K=0;K<J;K++){let Q=Rt[K];Jt(Q[2],Q[1],Q[0])}for(let K=0;K<J;K++){let Q=Rt[K];Jt(Q[0]+L*u,Q[1]+L*u,Q[2]+L*u)}}i.addGroup(V,s.length/3-V,0)}function Ut(){let V=s.length/3,K=0;ft(B,K),K+=B.length;for(let Q=0,ut=T.length;Q<ut;Q++){let it=T[Q];ft(it,K),K+=it.length}i.addGroup(V,s.length/3-V,1)}function ft(V,K){let Q=V.length;for(;--Q>=0;){let ut=Q,it=Q-1;it<0&&(it=V.length-1);for(let zt=0,Tt=u+g*2;zt<Tt;zt++){let se=L*zt,oe=L*(zt+1),he=K+ut+se,O=K+it+se,Te=K+it+oe,re=K+ut+oe;Bt(he,O,Te,re)}}}function G(V,K,Q){l.push(V),l.push(K),l.push(Q)}function Jt(V,K,Q){tt(V),tt(K),tt(Q);let ut=s.length/3,it=w.generateTopUV(i,s,ut-3,ut-2,ut-1);rt(it[0]),rt(it[1]),rt(it[2])}function Bt(V,K,Q,ut){tt(V),tt(K),tt(ut),tt(K),tt(Q),tt(ut);let it=s.length/3,zt=w.generateSideWallUV(i,s,it-6,it-3,it-2,it-1);rt(zt[0]),rt(zt[1]),rt(zt[3]),rt(zt[1]),rt(zt[2]),rt(zt[3])}function tt(V){s.push(l[V*3+0]),s.push(l[V*3+1]),s.push(l[V*3+2])}function rt(V){r.push(V.x),r.push(V.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return ep(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new fc[s.type]().fromJSON(s)),new n(i,t.options)}},tp={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new xt(r,a),new xt(o,l),new xt(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],d=t[i*3+2],h=t[s*3],p=t[s*3+1],m=t[s*3+2],M=t[r*3],g=t[r*3+1],_=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new xt(a,1-l),new xt(c,1-d),new xt(h,1-m),new xt(M,1-_)]:[new xt(o,1-l),new xt(u,1-d),new xt(p,1-m),new xt(g,1-_)]}};function ep(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fi=class n extends On{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=t/o,h=e/l,p=[],m=[],M=[],g=[];for(let _=0;_<u;_++){let w=_*h-a;for(let P=0;P<c;P++){let A=P*d-r;m.push(A,-w,0),M.push(0,0,1),g.push(P/o),g.push(1-_/l)}}for(let _=0;_<l;_++)for(let w=0;w<o;w++){let P=w+c*_,A=w+c*(_+1),R=w+1+c*(_+1),b=w+1+c*_;p.push(P,A,b),p.push(A,R,b)}this.setIndex(p),this.setAttribute("position",new Ue(m,3)),this.setAttribute("normal",new Ue(M,3)),this.setAttribute("uv",new Ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function Zi(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Cu(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Cu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Xe(n){let t={};for(let e=0;e<n.length;e++){let i=Zi(n[e]);for(let s in i)t[s]=i[s]}return t}function Cu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function np(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function qc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var Eh={clone:Zi,merge:Xe},ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ip,this.fragmentShader=sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zi(t.uniforms),this.uniformsGroups=np(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[i].value=new xt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Se().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new pe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ro=class extends Bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$e=class extends Kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xr,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ws=class extends $e{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ie(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return hn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){hn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Rr=class extends Kn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xr,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Mo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ao=class extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oo=class extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ds(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function La(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var pi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},lo=class extends pi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uc,endingEnd:uc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case hc:r=t,o=2*e-i;break;case dc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case hc:a=t,l=2*i-e;break;case dc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,m=(i-e)/(s-e),M=m*m,g=M*m,_=-h*g+2*h*M-h*m,w=(1+h)*g+(-1.5-2*h)*M+(-.5+h)*m+1,P=(-1-p)*g+(1.5+p)*M+.5*m,A=p*g-p*M;for(let R=0;R!==o;++R)r[R]=_*a[u+R]+w*a[c+R]+P*a[l+R]+A*a[d+R];return r}},co=class extends pi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},uo=class extends pi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ho=class extends pi{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(i-e)/(s-e),M=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*M+a[l+g]*m;return r}let h=o*2,p=t-1;for(let m=0;m!==o;++m){let M=a[c+m],g=a[l+m],_=p*h+m*2,w=d[_],P=d[_+1],A=t*h+m*2,R=u[A],b=u[A+1],f=ap(i,e,w,R,s);r[m]=bh(f,M,P,b,g)}return r}};function bh(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function rp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function ap(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=bh(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=rp(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var an=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ds(e,this.TimeBufferType),this.values=ds(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ds(t.times,Array),values:ds(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),La(t.settings)&&(i.settings={inTangents:ds(t.settings.inTangents,Array),outTangents:ds(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ho(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ar:e=this.InterpolantFactoryMethodDiscrete;break;case Xa:e=this.InterpolantFactoryMethodLinear;break;case Fa:e=this.InterpolantFactoryMethodSmooth;break;case cc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $t("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return Fa;case this.InterpolantFactoryMethodBezier:return cc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;La(this.settings)&&(Ru(this.settings.inTangents,t),Ru(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;La(this.settings)&&(Pu(this.settings.inTangents,t),Pu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ht("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&af(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Fa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,h=d-i,p=d+i;for(let m=0;m!==i;++m){let M=e[d+m];if(M!==e[h+m]||M!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,h=a*i;for(let p=0;p!==i;++p)e[h+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,La(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ru(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Pu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=Xa;var mi=class extends an{constructor(t,e,i){super(t,e,i)}};mi.prototype.ValueTypeName="bool";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=ar;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends an{constructor(t,e,i,s){super(t,e,i,s)}};fo.prototype.ValueTypeName="color";var po=class extends an{constructor(t,e,i,s){super(t,e,i,s)}};po.prototype.ValueTypeName="number";var mo=class extends pi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Nn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Pr=class extends an{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new mo(this.times,this.values,this.getValueSize(),t)}};Pr.prototype.ValueTypeName="quaternion";Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends an{constructor(t,e,i){super(t,e,i)}};gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=ar;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends an{constructor(t,e,i,s){super(t,e,i,s)}};go.prototype.ValueTypeName="vector";var _o=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],m=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ah=new _o,xo=class{constructor(t){this.manager=t!==void 0?t:Ah,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ts=class extends We{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ir=class extends Ts{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},lc=new pe,Iu=new k,Lu=new k,Lr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=je,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new di,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Iu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Iu),Lu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){lc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(lc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===xs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(lc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Da=new k,Na=new Nn,Pn=new k,Dr=class extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Da,Na,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,Pn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Da,Na,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,Pn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ui=new k,Du=new xt,Nu=new xt,He=class extends Dr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qa*2*Math.atan(Math.tan(Fl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,Du,Nu),e.subVectors(Nu,Du)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var _c=class extends Lr{constructor(){super(new He(90,1,.5,500)),this.isPointLightShadow=!0}},Wi=class extends Ts{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new _c}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Nr=class extends Dr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xc=class extends Lr{constructor(){super(new Nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ur=class extends Ts{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new xc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var fs=-90,ps=1,Cs=class extends We{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new He(fs,ps,t,e);s.layers=this.layers,this.add(s);let r=new He(fs,ps,t,e);r.layers=this.layers,this.add(r);let a=new He(fs,ps,t,e);a.layers=this.layers,this.add(a);let o=new He(fs,ps,t,e);o.layers=this.layers,this.add(o);let l=new He(fs,ps,t,e);l.layers=this.layers,this.add(l);let c=new He(fs,ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===un)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=M,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},So=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Yc="\\[\\]\\.:\\/",op=new RegExp("["+Yc+"]","g"),Jc="[^"+Yc+"]",lp="[^"+Yc.replace("\\.","")+"]",cp=/((?:WC+[\/:])*)/.source.replace("WC",Jc),up=/(WCOD+)?/.source.replace("WCOD",lp),hp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),dp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),fp=new RegExp("^"+cp+up+hp+dp+"$"),pp=["material","materials","bones","map"],Ua=["__proto__","constructor","prototype"],Sc=class{constructor(t,e,i){let s=i||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ye=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(op,"")}static parseTrackName(t){let e=fp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);pp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ua.includes(i)||Ua.includes(e.objectIndex)||Ua.includes(s)||Ua.includes(r)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Sc;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var __=new Float32Array(1);var Mc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Zc(n,t,e,i){let s=mp(i);switch(e){case Bc:return n*t;case Ao:return n*t/s.components*s.byteLength;case wo:return n*t/s.components*s.byteLength;case Si:return n*t*2/s.components*s.byteLength;case To:return n*t*2/s.components*s.byteLength;case zc:return n*t*3/s.components*s.byteLength;case Tn:return n*t*4/s.components*s.byteLength;case Co:return n*t*4/s.components*s.byteLength;case kr:case Gr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vr:case Hr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Po:case Lo:return Math.max(n,16)*Math.max(t,8)/4;case Ro:case Io:return Math.max(n,8)*Math.max(t,8)/2;case Do:case No:case Fo:case Oo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Uo:case Wr:case Bo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ko:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Go:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case $o:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case qo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Jo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Zo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ko:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case jo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Qo:case tl:case el:return Math.ceil(n/4)*Math.ceil(t/4)*16;case nl:case il:return Math.ceil(n/4)*Math.ceil(t/4)*8;case $r:case sl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mp(n){switch(n){case je:case Nc:return{byteLength:1,components:1};case Is:case Uc:case wn:return{byteLength:2,components:1};case Eo:case bo:return{byteLength:2,components:4};case An:case vo:case on:return{byteLength:4,components:1};case Fc:case Oc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function qh(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function _p(n){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,u,d),l.onUploadCallback();let m;if(u instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=n.HALF_FLOAT;else if(u instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=n.SHORT;else if(u instanceof Uint32Array)m=n.UNSIGNED_INT;else if(u instanceof Int32Array)m=n.INT;else if(u instanceof Int8Array)m=n.BYTE;else if(u instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let d=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let p=0;for(let m=1;m<h.length;m++){let M=h[p],g=h[m];g.start<=M.start+M.count+1?M.count=Math.max(M.count,g.start+g.count-M.start):(++p,h[p]=g)}h.length=p+1;for(let m=0,M=h.length;m<M;m++){let g=h[m];n.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sp=`#ifdef USE_ALPHAHASH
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
#endif`,Mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wp=`#ifdef USE_BATCHING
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
#endif`,Tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ip=`#ifdef USE_IRIDESCENCE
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
#endif`,Lp=`#ifdef USE_BUMPMAP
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gp=`#define PI 3.141592653589793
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
} // validated`,Vp=`vec3 transformedNormal = objectNormal;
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
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,cm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pm=`PhysicalMaterial material;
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
#endif`,mm=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,gm=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_m=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tm=`#if defined( USE_POINTS_UV )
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
#endif`,Cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Im=`#if defined( USE_MORPHCOLORS )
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
#endif`,Lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`#ifdef USE_MORPHTARGETS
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
#endif`,Nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,km=`#ifdef USE_NORMALMAP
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
#endif`,Gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,t1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,n1=`float getShadowMask() {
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
}`,i1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s1=`#ifdef USE_SKINNING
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
#endif`,r1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a1=`#ifdef USE_SKINNING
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
#endif`,o1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h1=`#ifdef USE_TRANSMISSION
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
#endif`,d1=`#ifdef USE_TRANSMISSION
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
#endif`,f1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x1=`uniform sampler2D t2D;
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
}`,S1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E1=`#include <common>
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
}`,b1=`#if DEPTH_PACKING == 3200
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
}`,A1=`#define DISTANCE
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
}`,w1=`#define DISTANCE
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
}`,T1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R1=`uniform float scale;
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
}`,P1=`uniform vec3 diffuse;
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
}`,I1=`#include <common>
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
}`,L1=`uniform vec3 diffuse;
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
}`,D1=`#define LAMBERT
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
}`,N1=`#define LAMBERT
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
}`,U1=`#define MATCAP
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
}`,F1=`#define MATCAP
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
}`,O1=`#define NORMAL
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
}`,B1=`#define NORMAL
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
}`,z1=`#define PHONG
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
}`,k1=`#define PHONG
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
}`,G1=`#define STANDARD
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
}`,V1=`#define STANDARD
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
}`,H1=`#define TOON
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
}`,W1=`#define TOON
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
}`,$1=`uniform float size;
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
}`,X1=`uniform vec3 diffuse;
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
}`,q1=`#include <common>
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
}`,Y1=`uniform vec3 color;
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
}`,J1=`uniform float rotation;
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
}`,Z1=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:xp,alphahash_pars_fragment:Sp,alphamap_fragment:Mp,alphamap_pars_fragment:yp,alphatest_fragment:vp,alphatest_pars_fragment:Ep,aomap_fragment:bp,aomap_pars_fragment:Ap,batching_pars_vertex:wp,batching_vertex:Tp,begin_vertex:Cp,beginnormal_vertex:Rp,bsdfs:Pp,iridescence_fragment:Ip,bumpmap_pars_fragment:Lp,clipping_planes_fragment:Dp,clipping_planes_pars_fragment:Np,clipping_planes_pars_vertex:Up,clipping_planes_vertex:Fp,color_fragment:Op,color_pars_fragment:Bp,color_pars_vertex:zp,color_vertex:kp,common:Gp,defaultnormal_vertex:Vp,displacementmap_pars_vertex:Hp,displacementmap_vertex:Wp,emissivemap_fragment:$p,emissivemap_pars_fragment:Xp,colorspace_fragment:qp,colorspace_pars_fragment:Yp,envmap_fragment:Jp,envmap_common_pars_fragment:Zp,envmap_pars_fragment:Kp,envmap_pars_vertex:jp,envmap_physical_pars_fragment:cm,envmap_vertex:Qp,fog_vertex:tm,fog_pars_vertex:em,fog_fragment:nm,fog_pars_fragment:im,gradientmap_pars_fragment:sm,lightmap_pars_fragment:rm,lights_lambert_fragment:am,lights_lambert_pars_fragment:om,lights_pars_begin:lm,lights_toon_fragment:um,lights_toon_pars_fragment:hm,lights_phong_fragment:dm,lights_phong_pars_fragment:fm,lights_physical_fragment:pm,lights_physical_pars_fragment:mm,lights_fragment_begin:gm,lights_fragment_maps:_m,lights_fragment_end:xm,lightprobes_pars_fragment:Sm,logdepthbuf_fragment:Mm,logdepthbuf_pars_fragment:ym,logdepthbuf_pars_vertex:vm,logdepthbuf_vertex:Em,map_fragment:bm,map_pars_fragment:Am,map_particle_fragment:wm,map_particle_pars_fragment:Tm,metalnessmap_fragment:Cm,metalnessmap_pars_fragment:Rm,morphinstance_vertex:Pm,morphcolor_vertex:Im,morphnormal_vertex:Lm,morphtarget_pars_vertex:Dm,morphtarget_vertex:Nm,normal_fragment_begin:Um,normal_fragment_maps:Fm,normal_pars_fragment:Om,normal_pars_vertex:Bm,normal_vertex:zm,normalmap_pars_fragment:km,clearcoat_normal_fragment_begin:Gm,clearcoat_normal_fragment_maps:Vm,clearcoat_pars_fragment:Hm,iridescence_pars_fragment:Wm,opaque_fragment:$m,packing:Xm,premultiplied_alpha_fragment:qm,project_vertex:Ym,dithering_fragment:Jm,dithering_pars_fragment:Zm,roughnessmap_fragment:Km,roughnessmap_pars_fragment:jm,shadowmap_pars_fragment:Qm,shadowmap_pars_vertex:t1,shadowmap_vertex:e1,shadowmask_pars_fragment:n1,skinbase_vertex:i1,skinning_pars_vertex:s1,skinning_vertex:r1,skinnormal_vertex:a1,specularmap_fragment:o1,specularmap_pars_fragment:l1,tonemapping_fragment:c1,tonemapping_pars_fragment:u1,transmission_fragment:h1,transmission_pars_fragment:d1,uv_pars_fragment:f1,uv_pars_vertex:p1,uv_vertex:m1,worldpos_vertex:g1,background_vert:_1,background_frag:x1,backgroundCube_vert:S1,backgroundCube_frag:M1,cube_vert:y1,cube_frag:v1,depth_vert:E1,depth_frag:b1,distance_vert:A1,distance_frag:w1,equirect_vert:T1,equirect_frag:C1,linedashed_vert:R1,linedashed_frag:P1,meshbasic_vert:I1,meshbasic_frag:L1,meshlambert_vert:D1,meshlambert_frag:N1,meshmatcap_vert:U1,meshmatcap_frag:F1,meshnormal_vert:O1,meshnormal_frag:B1,meshphong_vert:z1,meshphong_frag:k1,meshphysical_vert:G1,meshphysical_frag:V1,meshtoon_vert:H1,meshtoon_frag:W1,points_vert:$1,points_frag:X1,shadow_vert:q1,shadow_frag:Y1,sprite_vert:J1,sprite_frag:Z1},Jr=class extends nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new _r(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sn(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:Zi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fe,blending:Xi});r.uniforms.tEquirect.value=e;let a=new me(s,r),o=e.minFilter;return e.minFilter===Yi&&(e.minFilter=Ze),new Cs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},ll=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Cs(1,10,null),this._boxMesh=new me(new sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Qn||t.mapping===xi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Th(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wh(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Th(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function cl(n,t,e){return new Jr(n,{minFilter:Yi,generateMipmaps:t,type:wn,colorSpace:or,depthBuffer:e})}function Us(n,t,e){return new Bn({name:n,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:Fe,blending:Xi,depthTest:!1,depthWrite:!1})}function wh(n){return Us(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Th(n){return Us(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var K1=256,Ch=256,j1=512,Qc=class{constructor(t){this._cubeMapGenerator=new ll(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(rl(6/r),16),K1),o=Math.min(2*a,Ch),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=cl(a,!1,!1),i.texture.minFilter=Ze);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Q1());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Qn||t.mapping===xi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(rl(s),Ch),j1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=cl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Q1(){return Us("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var wt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Vn={basic:{uniforms:Xe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Xe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Xe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Xe([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Xe([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Xe([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Xe([wt.points,wt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Xe([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Xe([wt.common,wt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Xe([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Xe([wt.sprite,wt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:Xe([wt.common,wt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:Xe([wt.lights,wt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Vn.physical={uniforms:Xe([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var al={r:0,b:0,g:0},tg=new pe,Yh=new Yt;Yh.set(-1,0,0,0,1,0,0,0,1);function eg(n,t,e,i,s,r){let a=new Zt(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,p=new WeakMap,m=null;function M(R){let b=R.isScene===!0?R.background:null;if(b&&b.isTexture){let f=b.mapping;(f===Qn||f===xi||f===Br||f===zr)&&R.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(R):b=t.get(b)}return b}function g(R){let b=R.background,f=p.get(R);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(R,f));let x=R.backgroundBlurriness;if(f.texture!==b||f.version!==b.pmremVersion||f.blurriness!==x){let E=b.image;if(!(E&&(b.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;m===null&&(m=new Qc(n)),f.renderTarget=m.fromTexture(b,x,f.renderTarget),f.texture!==b&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),b.addEventListener("dispose",f.onTextureDispose),f.texture=b),f.version=b.pmremVersion,f.blurriness=x}return f.renderTarget.texture}function _(R){let b=!1,f=M(R);f===null?P(a,o):f&&f.isColor&&(P(f,1),b=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?e.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function w(R,b){let f=M(b);f&&f.isCubeTexture?(c===void 0&&(c=new me(new sn(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:Zi(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tg.makeRotationFromEuler(b.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yh),c.material.toneMapped=ce.getTransfer(f.colorSpace)!==fe,(u!==f||d!==f.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=f,d=f.version,h=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new me(new fi(2,2),new Bn({name:"BackgroundMaterial",uniforms:Zi(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ce.getTransfer(f.colorSpace)!==fe,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(u!==f||d!==f.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=f,d=f.version,h=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function P(R,b){R.getRGB(al,qc(n)),e.buffers.color.setClear(al.r,al.g,al.b,b,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(R,b=1){a.set(R),o=b,P(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,P(a,o)},render:_,addToRenderList:w,dispose:A}}function ng(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(T,D,I,F,B){let z=!1,L=d(T,F,I,D);r!==L&&(r=L,c(r.object)),z=p(T,F,I,B),z&&m(T,F,I,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,A(T,D,I,F),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return n.createVertexArray()}function c(T){return n.bindVertexArray(T)}function u(T){return n.deleteVertexArray(T)}function d(T,D,I,F){let B=F.wireframe===!0,z=i[D.id];z===void 0&&(z={},i[D.id]=z);let L=T.isInstancedMesh===!0?T.id:0,Y=z[L];Y===void 0&&(Y={},z[L]=Y);let $=Y[I.id];$===void 0&&($={},Y[I.id]=$);let q=$[B];return q===void 0&&(q=h(l()),$[B]=q),q}function h(T){let D=[],I=[],F=[];for(let B=0;B<e;B++)D[B]=0,I[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:F,object:T,attributes:{},index:null}}function p(T,D,I,F){let B=r.attributes,z=D.attributes,L=0,Y=I.getAttributes();for(let $ in Y)if(Y[$].location>=0){let ct=B[$],gt=z[$];if(gt===void 0&&($==="instanceMatrix"&&T.instanceMatrix&&(gt=T.instanceMatrix),$==="instanceColor"&&T.instanceColor&&(gt=T.instanceColor)),ct===void 0||ct.attribute!==gt||gt&&ct.data!==gt.data)return!0;L++}return r.attributesNum!==L||r.index!==F}function m(T,D,I,F){let B={},z=D.attributes,L=0,Y=I.getAttributes();for(let $ in Y)if(Y[$].location>=0){let ct=z[$];ct===void 0&&($==="instanceMatrix"&&T.instanceMatrix&&(ct=T.instanceMatrix),$==="instanceColor"&&T.instanceColor&&(ct=T.instanceColor));let gt={};gt.attribute=ct,ct&&ct.data&&(gt.data=ct.data),B[$]=gt,L++}r.attributes=B,r.attributesNum=L,r.index=F}function M(){let T=r.newAttributes;for(let D=0,I=T.length;D<I;D++)T[D]=0}function g(T){_(T,0)}function _(T,D){let I=r.newAttributes,F=r.enabledAttributes,B=r.attributeDivisors;I[T]=1,F[T]===0&&(n.enableVertexAttribArray(T),F[T]=1),B[T]!==D&&(n.vertexAttribDivisor(T,D),B[T]=D)}function w(){let T=r.newAttributes,D=r.enabledAttributes;for(let I=0,F=D.length;I<F;I++)D[I]!==T[I]&&(n.disableVertexAttribArray(I),D[I]=0)}function P(T,D,I,F,B,z,L){L===!0?n.vertexAttribIPointer(T,D,I,B,z):n.vertexAttribPointer(T,D,I,F,B,z)}function A(T,D,I,F){M();let B=F.attributes,z=I.getAttributes(),L=D.defaultAttributeValues;for(let Y in z){let $=z[Y];if($.location>=0){let q=B[Y];if(q===void 0&&(Y==="instanceMatrix"&&T.instanceMatrix&&(q=T.instanceMatrix),Y==="instanceColor"&&T.instanceColor&&(q=T.instanceColor)),q!==void 0){let ct=q.normalized,gt=q.itemSize,Rt=t.get(q);if(Rt===void 0)continue;let J=Rt.buffer,dt=Rt.type,St=Rt.bytesPerElement,Ut=dt===n.INT||dt===n.UNSIGNED_INT||q.gpuType===vo;if(q.isInterleavedBufferAttribute){let ft=q.data,G=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,Jt=q.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let Bt=0;Bt<$.locationSize;Bt++)_($.location+Bt,ft.meshPerAttribute);T.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Bt=0;Bt<$.locationSize;Bt++)g($.location+Bt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Bt=0;Bt<$.locationSize;Bt++)P($.location+Bt,gt/$.locationSize,dt,ct,G*St,(Jt+gt/$.locationSize*Bt)*St,Ut)}else{if(q.isInstancedBufferAttribute){for(let ft=0;ft<$.locationSize;ft++)_($.location+ft,q.meshPerAttribute);T.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ft=0;ft<$.locationSize;ft++)g($.location+ft);n.bindBuffer(n.ARRAY_BUFFER,J);for(let ft=0;ft<$.locationSize;ft++)P($.location+ft,gt/$.locationSize,dt,ct,gt*St,gt/$.locationSize*ft*St,Ut)}}else if(L!==void 0){let ct=L[Y];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv($.location,ct);break;case 3:n.vertexAttrib3fv($.location,ct);break;case 4:n.vertexAttrib4fv($.location,ct);break;default:n.vertexAttrib1fv($.location,ct)}}}}w()}function R(){E();for(let T in i){let D=i[T];for(let I in D){let F=D[I];for(let B in F){let z=F[B];for(let L in z)u(z[L].object),delete z[L];delete F[B]}}delete i[T]}}function b(T){if(i[T.id]===void 0)return;let D=i[T.id];for(let I in D){let F=D[I];for(let B in F){let z=F[B];for(let L in z)u(z[L].object),delete z[L];delete F[B]}}delete i[T.id]}function f(T){for(let D in i){let I=i[D];for(let F in I){let B=I[F];if(B[T.id]===void 0)continue;let z=B[T.id];for(let L in z)u(z[L].object),delete z[L];delete B[T.id]}}}function x(T){for(let D in i){let I=i[D],F=T.isInstancedMesh===!0?T.id:0,B=I[F];if(B!==void 0){for(let z in B){let L=B[z];for(let Y in L)u(L[Y].object),delete L[Y];delete B[z]}delete I[F],Object.keys(I).length===0&&delete i[D]}}}function E(){v(),a=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:v,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:x,releaseStatesOfProgram:f,initAttributes:M,enableAttribute:g,disableUnusedAttributes:w}}function ig(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function sg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Tn&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let x=f===wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==je&&f!==on&&!x&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&($t("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:w,maxVaryings:P,maxFragmentUniforms:A,maxSamples:R,samples:b}}function rg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new yn,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||i!==0||s;return s=h,i=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,p){let m=d.clippingPlanes,M=d.clipIntersection,g=d.clipShadows,_=n.get(d);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let w=r?0:i,P=w*4,A=_.clippingState||null;l.value=A,A=u(m,h,P,p);for(let R=0;R!==P;++R)A[R]=e[R];_.clippingState=A,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,h,p,m){let M=d!==null?d.length:0,g=null;if(M!==0){if(g=l.value,m!==!0||g===null){let _=p+M*4,w=h.matrixWorldInverse;o.getNormalMatrix(w),(g===null||g.length<_)&&(g=new Float32Array(_));for(let P=0,A=p;P!==M;++P,A+=4)a.copy(d[P]).applyMatrix4(w,o),a.normal.toArray(g,A),g[A+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var Rh=256,ag=3,og=20,Jh=256,Zh=16,lg=3,cg=new k,ug=new Zt,Ns=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ll(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=cg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(ug));let g=new Cs(i,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=m,t.background=M,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rh,rl(t))}_fromTexture(t,e){t.mapping===Qn||t.mapping===xi?this._setSize(t.image.length===0?Rh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=cl(t,!1,!1),i=Math.log2(t)-ag;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=cl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hg(),this._integrationMaterial=dg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Zh);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-lg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Jh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=fg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function hg(){return Us("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jh}u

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
	`)}function dg(){return Us("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zh}},`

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
	`)}function fg(){return Us("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${og}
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
	`)}function pg(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===Br||p===zr)if(t.has(h)){let m=t.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let M=new Jr(m.height);return M.fromEquirectangularTexture(n,h),t.set(h,M),h.addEventListener("dispose",c),o(M.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,m=p===Br||p===zr,M=p===Qn||p===xi;if(m||M){let g=e.get(h),_=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return i===null&&(i=new Ns(n)),g=m?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let w=h.image;return m&&w&&w.height>0||M&&w&&l(w)?(i===null&&(i=new Ns(n)),g=m?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,p){return p===Br?h.mapping=Qn:p===zr&&(h.mapping=xi),h}function l(h){let p=0,m=6;for(let M=0;M<m;M++)h[M]!==void 0&&p++;return p===m}function c(h){let p=h.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function mg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&hn("WebGLRenderer: "+i+" extension not supported."),s}}}function gg(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let M=r.get(m);M&&(t.remove(M),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function u(m){let M=m.attributes;for(let g in M)t.update(M[g],n.ARRAY_BUFFER)}function d(m){let M=m.index,g=m.attributes.position,_=0;if(g===void 0)return;let w=M!==null?M.count:g.count-1,P=g.count>=65535?pr:fr,A=new P(Math.ceil(w/3)*6,1),R=A.array;if(M!==null){let f=M.array;_=M.version;for(let x=0,E=0;x<w;x+=3){let v=f[x+0],T=f[x+1],D=f[x+2];R[E++]=v,R[E++]=T,R[E++]=T,R[E++]=D,R[E++]=D,R[E++]=v}}else{_=g.version;for(let f=0,x=0;f<w;f+=3){let E=f+0,v=f+1,T=f+2;R[x++]=E,R[x++]=v,R[x++]=v,R[x++]=T,R[x++]=T,R[x++]=E}}A.version=_;let b=r.get(m);b&&t.remove(b),r.set(m,A)}function h(m){let M=r.get(m);if(M){let g=m.index;g!==null&&M.version<g.version&&d(m)}else d(m);return r.get(m)}function p(){for(let m in s){let M=s[m].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function _g(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),e.update(h,i,1)}function c(d,h,p){p!==0&&(n.drawElementsInstanced(i,h,r,d*a,p),e.update(h,i,p))}function u(d,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,p);let M=0;for(let g=0;g<p;g++)M+=h[g];e.update(M,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function xg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Ht("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Sg(n,t,e){let i=new WeakMap,s=new Se;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let E=function(){f.dispose(),i.delete(o),o.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],P=0;p===!0&&(P=1),m===!0&&(P=2),M===!0&&(P=3);let A=o.attributes.position.count*P,R=1;A>t.maxTextureSize&&(R=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let b=new Float32Array(A*R*4*d),f=new ur(b,A,R,d);f.type=on,f.needsUpdate=!0;let x=P*4;for(let v=0;v<d;v++){let T=g[v],D=_[v],I=w[v],F=A*R*4*v;for(let B=0;B<T.count;B++){let z=B*x;p===!0&&(s.fromBufferAttribute(T,B),b[F+z+0]=s.x,b[F+z+1]=s.y,b[F+z+2]=s.z,b[F+z+3]=0),m===!0&&(s.fromBufferAttribute(D,B),b[F+z+4]=s.x,b[F+z+5]=s.y,b[F+z+6]=s.z,b[F+z+7]=0),M===!0&&(s.fromBufferAttribute(I,B),b[F+z+8]=s.x,b[F+z+9]=s.y,b[F+z+10]=s.z,b[F+z+11]=I.itemSize===4?s.w:1)}}h={count:d,texture:f,size:new xt(A,R)},i.set(o,h),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Mg(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var yg={[wc]:"LINEAR_TONE_MAPPING",[Tc]:"REINHARD_TONE_MAPPING",[Cc]:"CINEON_TONE_MAPPING",[Or]:"ACES_FILMIC_TONE_MAPPING",[Pc]:"AGX_TONE_MAPPING",[Ic]:"NEUTRAL_TONE_MAPPING",[Rc]:"CUSTOM_TONE_MAPPING"};function vg(n,t,e,i,s,r){let a=new nn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new On;u.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ue([0,2,0,0,2,0],2));let d=new ro({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new me(u,d),p=new Nr(-1,1,1,-1,0,1),m=null,M=null,g=!1,_,w=null,P=[],A=!1,R=performance.now();this.setSize=function(b,f){a.setSize(b,f),o!==null&&o.setSize(b,f),l!==null&&l.setSize(b,f);for(let x=0;x<P.length;x++){let E=P[x];E.setSize&&E.setSize(b,f)}},this.setEffects=function(b){P=b,A=P.length>0&&P[0].isRenderPass===!0;let f=a.width,x=a.height;P.length>0&&o===null&&(o=new nn(f,x,{type:wn,depthBuffer:!1,stencilBuffer:!1}),l=new nn(f,x,{type:wn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&P.some(v=>v.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new jn(f,x),r===!0&&(c.format=kn,c.type=Ji)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let v=0;v<P.length;v++){let T=P[v];T.setSize&&T.setSize(f,x),E&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(b,f){if(g||b.toneMapping===zn&&P.length===0)return!1;if(w=f,f!==null){let x=f.width,E=f.height;(a.width!==x||a.height!==E)&&this.setSize(x,E)}return A===!1&&b.setRenderTarget(a),_=b.toneMapping,b.toneMapping=zn,!0},this.hasRenderPass=function(){return A},this.end=function(b){b.toneMapping=_,g=!0;let f=performance.now(),x=(f-R)/1e3;R=f;let E=a,v=o;for(let T=0;T<P.length;T++){let D=P[T];D.enabled!==!1&&(D.render(b,v,E,x),D.needsSwap!==!1&&(E=v,v=v===o?l:o))}if(m!==b.outputColorSpace||M!==b.toneMapping){m=b.outputColorSpace,M=b.toneMapping,d.defines={},ce.getTransfer(m)===fe&&(d.defines.SRGB_TRANSFER="");let T=yg[M];T&&(d.defines[T]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=E.texture,b.setRenderTarget(w),b.render(h,p),w=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Kh=new Ke,jh=new jn(1,1),Qh=new xr(1),td=new ur,ed=new Za,nd=new _r,Ph=[],Ih=[],Lh=new Float32Array(16),Dh=new Float32Array(9),Nh=new Float32Array(4);function Fs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ph[s];if(r===void 0&&(r=new Float32Array(s),Ph[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Le(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function De(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function hl(n,t){let e=Ih[t];e===void 0&&(e=new Int32Array(t),Ih[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Eg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function bg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2fv(this.addr,t),De(e,t)}}function Ag(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;n.uniform3fv(this.addr,t),De(e,t)}}function wg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4fv(this.addr,t),De(e,t)}}function Tg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Nh.set(i),n.uniformMatrix2fv(this.addr,!1,Nh),De(e,i)}}function Cg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Dh.set(i),n.uniformMatrix3fv(this.addr,!1,Dh),De(e,i)}}function Rg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Lh.set(i),n.uniformMatrix4fv(this.addr,!1,Lh),De(e,i)}}function Pg(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ig(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2iv(this.addr,t),De(e,t)}}function Lg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3iv(this.addr,t),De(e,t)}}function Dg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4iv(this.addr,t),De(e,t)}}function Ng(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2uiv(this.addr,t),De(e,t)}}function Fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3uiv(this.addr,t),De(e,t)}}function Og(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4uiv(this.addr,t),De(e,t)}}function dl(n){return n.version===0&&(n.compareFunction=Vc,n.needsUpdate=!0),n}function Bg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=dl(jh):r=Kh,e.setTexture2D(t||r,s)}function zg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ed,s)}function kg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=dl(Qh):r=nd,e.setTextureCube(t||r,s)}function Gg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||td,s)}function Vg(n){switch(n){case 5126:return Eg;case 35664:return bg;case 35665:return Ag;case 35666:return wg;case 35674:return Tg;case 35675:return Cg;case 35676:return Rg;case 5124:case 35670:return Pg;case 35667:case 35671:return Ig;case 35668:case 35672:return Lg;case 35669:case 35673:return Dg;case 5125:return Ng;case 36294:return Ug;case 36295:return Fg;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return Gg}}function Hg(n,t){n.uniform1fv(this.addr,t)}function Wg(n,t){let e=Fs(t,this.size,2);n.uniform2fv(this.addr,e)}function $g(n,t){let e=Fs(t,this.size,3);n.uniform3fv(this.addr,e)}function Xg(n,t){let e=Fs(t,this.size,4);n.uniform4fv(this.addr,e)}function qg(n,t){let e=Fs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Yg(n,t){let e=Fs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Jg(n,t){let e=Fs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Zg(n,t){n.uniform1iv(this.addr,t)}function Kg(n,t){n.uniform2iv(this.addr,t)}function jg(n,t){n.uniform3iv(this.addr,t)}function Qg(n,t){n.uniform4iv(this.addr,t)}function t3(n,t){n.uniform1uiv(this.addr,t)}function e3(n,t){n.uniform2uiv(this.addr,t)}function n3(n,t){n.uniform3uiv(this.addr,t)}function i3(n,t){n.uniform4uiv(this.addr,t)}function s3(n,t,e){let i=this.cache,s=t.length,r=hl(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),De(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=dl(jh):a=Kh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function r3(n,t,e){let i=this.cache,s=t.length,r=hl(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ed,r[a])}function a3(n,t,e){let i=this.cache,s=t.length,r=hl(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),De(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=dl(Qh):a=nd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function o3(n,t,e){let i=this.cache,s=t.length,r=hl(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||td,r[a])}function l3(n){switch(n){case 5126:return Hg;case 35664:return Wg;case 35665:return $g;case 35666:return Xg;case 35674:return qg;case 35675:return Yg;case 35676:return Jg;case 5124:case 35670:return Zg;case 35667:case 35671:return Kg;case 35668:case 35672:return jg;case 35669:case 35673:return Qg;case 5125:return t3;case 36294:return e3;case 36295:return n3;case 36296:return i3;case 35678:case 36198:case 36298:case 36306:case 35682:return s3;case 35679:case 36299:case 36307:return r3;case 35680:case 36300:case 36308:case 36293:return a3;case 36289:case 36303:case 36311:case 36292:return o3}}var t0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Vg(e.type)}},e0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=l3(e.type)}},n0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Kc=/(\w+)(\])?(\[|\.)?/g;function Uh(n,t){n.seq.push(t),n.map[t.id]=t}function c3(n,t,e){let i=n.name,s=i.length;for(Kc.lastIndex=0;;){let r=Kc.exec(i),a=Kc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Uh(e,c===void 0?new t0(o,n,t):new e0(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new n0(o),Uh(e,d)),e=d}}}var Ds=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);c3(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Fh(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var u3=37297,h3=0;function d3(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Oh=new Yt;function f3(n){ce._getMatrix(Oh,ce.workingColorSpace,n);let t=`mat3( ${Oh.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(n)){case lr:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Bh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+d3(n.getShaderSource(t),o)}else return r}function p3(n,t){let e=f3(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var m3={[wc]:"Linear",[Tc]:"Reinhard",[Cc]:"Cineon",[Or]:"ACESFilmic",[Pc]:"AgX",[Ic]:"Neutral",[Rc]:"Custom"};function g3(n,t){let e=m3[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ol=new k;function _3(){ce.getLuminanceCoefficients(ol);let n=ol.x.toFixed(4),t=ol.y.toFixed(4),e=ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function S3(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function M3(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Yr(n){return n!==""}function zh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function kh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var y3=/^[ \t]*#include +<([\w\d./]+)>/gm;function i0(n){return n.replace(y3,v3)}function v3(n,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return i0(e)}var E3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gh(n){return n.replace(E3,b3)}function b3(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vh(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var A3={[$i]:"SHADOWMAP_TYPE_PCF",[Rs]:"SHADOWMAP_TYPE_VSM"};function w3(n){return A3[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var T3={[xi]:"ENVMAP_MODE_REFRACTION"};function C3(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":T3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var R3={[Mo]:"ENVMAP_BLENDING_MULTIPLY",[nh]:"ENVMAP_BLENDING_MIX",[ih]:"ENVMAP_BLENDING_ADD"};function P3(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":R3[n.combine]||"ENVMAP_BLENDING_NONE"}function I3(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=w3(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=C3(e),d=P3(e),h=x3(e),p=S3(r),m=s.createProgram(),M,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Yr).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Yr).join(`
`),g.length>0&&(g+=`
`)):(M=[Vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),g=[Vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zn?"#define TONE_MAPPING":"",e.toneMapping!==zn?ne.tonemapping_pars_fragment:"",e.toneMapping!==zn?g3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,p3("linearToOutputTexel",e.outputColorSpace),_3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yr).join(`
`)),a=i0(a),a=zh(a,e),a=kh(a,e),o=i0(o),o=zh(o,e),o=kh(o,e),a=Gh(a),o=Gh(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",e.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let w=_+M+a,P=_+g+o,A=Fh(s,s.VERTEX_SHADER,w),R=Fh(s,s.FRAGMENT_SHADER,P);s.attachShader(m,A),s.attachShader(m,R),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(v){if(n.debug.checkShaderErrors){let T=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(A)||"",I=s.getShaderInfoLog(R)||"",F=T.trim(),B=D.trim(),z=I.trim(),L=!0,Y=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,A,R);else{let $=Bh(s,A,"vertex"),q=Bh(s,R,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+F+`
`+$+`
`+q)}else F!==""?$t("WebGLProgram: Program Info Log:",F):(B===""||z==="")&&(Y=!1);Y&&(v.diagnostics={runnable:L,programLog:F,vertexShader:{log:B,prefix:M},fragmentShader:{log:z,prefix:g}})}s.deleteShader(A),s.deleteShader(R),f=new Ds(s,m),x=M3(s,m)}let f;this.getUniforms=function(){return f===void 0&&b(this),f};let x;this.getAttributes=function(){return x===void 0&&b(this),x};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(m,u3)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=h3++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=R,this}var L3=0,s0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new r0(t),e.set(t,i)),i}},r0=class{constructor(t){this.id=L3++,this.code=t,this.usedTimes=0}};function D3(n){return n===Si||n===Wr||n===$r}function N3(n,t,e,i,s,r){let a=new hr,o=new s0,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return l.add(f),f===0?"uv":`uv${f}`}function m(f,x,E,v,T,D){let I=v.fog,F=T.geometry,B=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?v.environment:null,z=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,L=t.get(f.envMap||B,z),Y=h[f.type],$=i.precision;f.precision!==null&&($=i.getMaxPrecision(f.precision),$!==f.precision&&$t("WebGLProgram.getParameters:",f.precision,"not supported, using",$,"instead."));let q=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ct=q!==void 0?q.length:0,gt=0;F.morphAttributes.position!==void 0&&(gt=1),F.morphAttributes.normal!==void 0&&(gt=2),F.morphAttributes.color!==void 0&&(gt=3);let Rt,J,dt,St;if(Y){let At=Vn[Y];Rt=At.vertexShader,J=At.fragmentShader}else{Rt=f.vertexShader,J=f.fragmentShader;let At=o.getVertexShaderStage(f),ee=o.getFragmentShaderStage(f);o.update(f,At,ee),dt=At.id,St=ee.id}let Ut=n.getRenderTarget(),ft=n.state.buffers.depth.getReversed(),G=T.isInstancedMesh===!0,Jt=T.isBatchedMesh===!0,Bt=!!f.map,tt=!!f.matcap,rt=!!L,V=rt&&L.isPMREMTexture===!0,K=!!f.aoMap,Q=!!f.lightMap,ut=!!f.bumpMap&&f.wireframe===!1,it=!!f.normalMap,zt=!!f.displacementMap,Tt=!!f.emissiveMap,se=!!f.metalnessMap,oe=!!f.roughnessMap,he=f.anisotropy>0,O=f.clearcoat>0,Te=f.diffuseRoughness>0,re=f.dispersion>0,ge=f.retroreflectivity>0,pt=f.iridescence>0,be=f.sheen>0,Vt=f.transmission>0,qt=he&&!!f.anisotropyMap,C=O&&!!f.clearcoatMap,S=O&&!!f.clearcoatNormalMap,H=O&&!!f.clearcoatRoughnessMap,at=Te&&!!f.diffuseRoughnessMap,st=pt&&!!f.iridescenceMap,mt=pt&&!!f.iridescenceThicknessMap,Mt=be&&!!f.sheenColorMap,et=be&&!!f.sheenRoughnessMap,nt=!!f.specularMap,_t=!!f.specularColorMap,Pt=!!f.specularIntensityMap,N=Vt&&!!f.transmissionMap,j=Vt&&!!f.thicknessMap,ot=!!f.gradientMap,ht=!!f.alphaMap,Et=f.alphaTest>0,bt=!!f.alphaHash,Wt=!!f.extensions,lt=zn;f.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(lt=n.toneMapping);let te=V?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,kt={shaderID:Y,shaderType:f.type,shaderName:f.name,vertexShader:Rt,fragmentShader:J,defines:f.defines,customVertexShaderID:dt,customFragmentShaderID:St,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:$,batching:Jt,batchingColor:Jt&&T._colorsTexture!==null,instancing:G,instancingColor:G&&T.instanceColor!==null,instancingMorph:G&&T.morphTexture!==null,outputColorSpace:Ut===null?n.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Bt,matcap:tt,envMap:rt,envMapMode:rt&&L.mapping,envMapPMREM:V,envMapMaxLod:V?te.length-1:null,envMapSize:V?te[0].width:null,aoMap:K,lightMap:Q,bumpMap:ut,normalMap:it,displacementMap:zt,emissiveMap:Tt,normalMapObjectSpace:it&&f.normalMapType===ah,normalMapTangentSpace:it&&f.normalMapType===Xr,packedNormalMap:it&&f.normalMapType===Xr&&D3(f.normalMap.format),metalnessMap:se,roughnessMap:oe,anisotropy:he,anisotropyMap:qt,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:H,diffuseRoughness:Te,diffuseRoughnessMap:at,dispersion:re,retroreflection:ge,iridescence:pt,iridescenceMap:st,iridescenceThicknessMap:mt,sheen:be,sheenColorMap:Mt,sheenRoughnessMap:et,specularMap:nt,specularColorMap:_t,specularIntensityMap:Pt,transmission:Vt,transmissionMap:N,thicknessMap:j,gradientMap:ot,opaque:f.transparent===!1&&f.blending===Ps&&f.alphaToCoverage===!1,alphaMap:ht,alphaTest:Et,alphaHash:bt,combine:f.combine,mapUv:Bt&&p(f.map.channel),aoMapUv:K&&p(f.aoMap.channel),lightMapUv:Q&&p(f.lightMap.channel),bumpMapUv:ut&&p(f.bumpMap.channel),normalMapUv:it&&p(f.normalMap.channel),displacementMapUv:zt&&p(f.displacementMap.channel),emissiveMapUv:Tt&&p(f.emissiveMap.channel),metalnessMapUv:se&&p(f.metalnessMap.channel),roughnessMapUv:oe&&p(f.roughnessMap.channel),anisotropyMapUv:qt&&p(f.anisotropyMap.channel),clearcoatMapUv:C&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:st&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(f.sheenRoughnessMap.channel),specularMapUv:nt&&p(f.specularMap.channel),specularColorMapUv:_t&&p(f.specularColorMap.channel),specularIntensityMapUv:Pt&&p(f.specularIntensityMap.channel),transmissionMapUv:N&&p(f.transmissionMap.channel),thicknessMapUv:j&&p(f.thicknessMap.channel),alphaMapUv:ht&&p(f.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(it||he),vertexNormals:!!F.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!F.attributes.uv&&(Bt||ht),fog:!!I,useFog:f.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||F.attributes.normal===void 0&&it===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ft,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:gt,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:lt,decodeVideoTexture:Bt&&f.map.isVideoTexture===!0&&ce.getTransfer(f.map.colorSpace)===fe,decodeVideoTextureEmissive:Tt&&f.emissiveMap.isVideoTexture===!0&&ce.getTransfer(f.emissiveMap.colorSpace)===fe,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===dn,flipSided:f.side===Fe,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Wt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&f.extensions.multiDraw===!0||Jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function M(f){let x=[];if(f.shaderID?x.push(f.shaderID):(x.push(f.customVertexShaderID),x.push(f.customFragmentShaderID)),f.defines!==void 0)for(let E in f.defines)x.push(E),x.push(f.defines[E]);return f.isRawShaderMaterial===!1&&(g(x,f),_(x,f)),x.push(f.customProgramCacheKey),x.join()}function g(f,x){f.push(x.precision),f.push(x.outputColorSpace),f.push(x.envMapMode),f.push(x.envMapPMREM),f.push(x.envMapMaxLod),f.push(x.envMapSize),f.push(x.mapUv),f.push(x.alphaMapUv),f.push(x.lightMapUv),f.push(x.aoMapUv),f.push(x.bumpMapUv),f.push(x.normalMapUv),f.push(x.displacementMapUv),f.push(x.emissiveMapUv),f.push(x.metalnessMapUv),f.push(x.roughnessMapUv),f.push(x.anisotropyMapUv),f.push(x.clearcoatMapUv),f.push(x.clearcoatNormalMapUv),f.push(x.clearcoatRoughnessMapUv),f.push(x.diffuseRoughnessMapUv),f.push(x.iridescenceMapUv),f.push(x.iridescenceThicknessMapUv),f.push(x.sheenColorMapUv),f.push(x.sheenRoughnessMapUv),f.push(x.specularMapUv),f.push(x.specularColorMapUv),f.push(x.specularIntensityMapUv),f.push(x.transmissionMapUv),f.push(x.thicknessMapUv),f.push(x.combine),f.push(x.fogExp2),f.push(x.sizeAttenuation),f.push(x.morphTargetsCount),f.push(x.numSunLights),f.push(x.numDirLights),f.push(x.numPointLights),f.push(x.numSpotLights),f.push(x.numSpotLightMaps),f.push(x.numHemiLights),f.push(x.numRectAreaLights),f.push(x.numSunLightShadows),f.push(x.numDirLightShadows),f.push(x.numPointLightShadows),f.push(x.numSpotLightShadows),f.push(x.numSpotLightShadowsWithMaps),f.push(x.numLightProbeGrids),f.push(x.shadowMapType),f.push(x.toneMapping),f.push(x.numClippingPlanes),f.push(x.numClipIntersection),f.push(x.depthPacking)}function _(f,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function w(f){let x=h[f.type],E;if(x){let v=Vn[x];E=Eh.clone(v.uniforms)}else E=f.uniforms;return E}function P(f,x){let E=u.get(x);return E!==void 0?++E.usedTimes:(E=new I3(n,x,f,s),c.push(E),u.set(x,E)),E}function A(f){if(--f.usedTimes===0){let x=c.indexOf(f);c[x]=c[c.length-1],c.pop(),u.delete(f.cacheKey),f.destroy()}}function R(f){o.remove(f)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:w,acquireProgram:P,releaseProgram:A,releaseShaderCache:R,programs:c,dispose:b}}function U3(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function F3(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Hh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Wh(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,m,M,g,_){let w=n[t];return w===void 0?(w={id:h.id,object:h,geometry:p,material:m,materialVariant:a(h),groupOrder:M,renderOrder:h.renderOrder,z:g,group:_},n[t]=w):(w.id=h.id,w.object=h,w.geometry=p,w.material=m,w.materialVariant=a(h),w.groupOrder=M,w.renderOrder=h.renderOrder,w.z=g,w.group=_),t++,w}function l(h,p,m,M,g,_,w){w.reversedDepth===!0&&(g=-g);let P=o(h,p,m,M,g,_);m.transmission>0?i.push(P):m.transparent===!0?s.push(P):e.push(P)}function c(h,p,m,M,g,_){let w=o(h,p,m,M,g,_);m.transmission>0?i.unshift(w):m.transparent===!0?s.unshift(w):e.unshift(w)}function u(h,p){e.length>1&&e.sort(h||F3),i.length>1&&i.sort(p||Hh),s.length>1&&s.sort(p||Hh)}function d(){for(let h=t,p=n.length;h<p;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function O3(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Wh,n.set(i,[a])):s>=r.length?(a=new Wh,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function B3(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Zt};break;case"SpotLight":e={position:new k,direction:new k,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function z3(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var k3=0;function G3(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function V3(n){let t=new B3,e=z3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new pe,a=new pe;function o(c){let u=0,d=0,h=0,p=0,m=0,M=0,g=0,_=0,w=0,P=0,A=0,R=0,b=0,f=0,x=0,E=0;c.sort(G3);for(let T=0,D=c.length;T<D;T++){let I=c[T],F=I.color,B=I.intensity,z=I.distance,L=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Si?L=I.shadow.map.texture:L=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=F.r*B,d+=F.g*B,h+=F.b*B;else if(I.isSunLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,q=e.get(I);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[m]=q,i.sunShadowMap[m]=L;let ct=$.getViewportCount();for(let gt=0;gt<ct;gt++)i.sunShadowMatrix[M+gt]=$.getMatrix(gt),i.sunShadowCascade[M+gt]=$._cascadeData[gt];M+=ct,m++}i.sun[p]=Y,p++}else if(I.isDirectionalLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,q=e.get(I);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,i.directionalShadow[g]=q,i.directionalShadowMap[g]=L,i.directionalShadowMatrix[g]=I.shadow.matrix,R++}i.directional[g]=Y,g++}else if(I.isSpotLight){let Y=t.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(F).multiplyScalar(B),Y.distance=z,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,i.spot[w]=Y;let $=I.shadow;if(I.map&&(i.spotLightMap[x]=I.map,x++,$.updateMatrices(I),I.castShadow&&E++),i.spotLightMatrix[w]=$.matrix,I.castShadow){let q=e.get(I);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,i.spotShadow[w]=q,i.spotShadowMap[w]=L,f++}w++}else if(I.isRectAreaLight){let Y=t.get(I);Y.color.copy(F).multiplyScalar(B),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),i.rectArea[P]=Y,P++}else if(I.isPointLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let $=I.shadow,q=e.get(I);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,q.shadowCameraNear=$.camera.near,q.shadowCameraFar=$.camera.far,i.pointShadow[_]=q,i.pointShadowMap[_]=L,i.pointShadowMatrix[_]=I.shadow.matrix,b++}i.point[_]=Y,_++}else if(I.isHemisphereLight){let Y=t.get(I);Y.skyColor.copy(I.color).multiplyScalar(B),Y.groundColor.copy(I.groundColor).multiplyScalar(B),i.hemi[A]=Y,A++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let v=i.hash;(v.sunLength!==p||v.directionalLength!==g||v.pointLength!==_||v.spotLength!==w||v.rectAreaLength!==P||v.hemiLength!==A||v.numSunShadows!==m||v.numDirectionalShadows!==R||v.numPointShadows!==b||v.numSpotShadows!==f||v.numSpotMaps!==x)&&(i.sun.length=p,i.directional.length=g,i.spot.length=w,i.rectArea.length=P,i.point.length=_,i.hemi.length=A,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+x-E,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=E,v.sunLength=p,v.directionalLength=g,v.pointLength=_,v.spotLength=w,v.rectAreaLength=P,v.hemiLength=A,v.numSunShadows=m,v.numDirectionalShadows=R,v.numPointShadows=b,v.numSpotShadows=f,v.numSpotMaps=x,i.version=k3++)}function l(c,u){let d=0,h=0,p=0,m=0,M=0,g=0,_=u.matrixWorldInverse;for(let w=0,P=c.length;w<P;w++){let A=c[w];if(A.isSunLight){let R=i.sun[d];R.direction.setFromMatrixPosition(A.matrixWorld),R.direction.transformDirection(_),d++}else if(A.isDirectionalLight){let R=i.directional[h];R.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(_),h++}else if(A.isSpotLight){let R=i.spot[m];R.position.setFromMatrixPosition(A.matrixWorld),R.position.applyMatrix4(_),R.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(_),m++}else if(A.isRectAreaLight){let R=i.rectArea[M];R.position.setFromMatrixPosition(A.matrixWorld),R.position.applyMatrix4(_),a.identity(),r.copy(A.matrixWorld),r.premultiply(_),a.extractRotation(r),R.halfWidth.set(A.width*.5,0,0),R.halfHeight.set(0,A.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),M++}else if(A.isPointLight){let R=i.point[p];R.position.setFromMatrixPosition(A.matrixWorld),R.position.applyMatrix4(_),p++}else if(A.isHemisphereLight){let R=i.hemi[g];R.direction.setFromMatrixPosition(A.matrixWorld),R.direction.transformDirection(_),g++}}}return{setup:o,setupView:l,state:i}}function $h(n){let t=new V3(n),e=[],i=[],s=[];function r(d){u.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function H3(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new $h(n),t.set(s,[o])):r>=a.length?(o=new $h(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var W3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$3=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,X3=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],q3=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Xh=new pe,qr=new k,jc=new k;function Y3(n,t,e){let i=new di,s=new xt,r=new xt,a=new Se,o=new ao,l=new oo,c={},u=e.maxTextureSize,d={[_i]:Fe,[Fe]:_i,[dn]:dn},h=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:W3,fragmentShader:$3}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let m=new On;m.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new me(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$i;let _=this.type;this.render=function(b,f,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===Ou&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$i);let E=n.getRenderTarget(),v=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Xi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=_!==this.type;I&&f.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(B=>B.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,B=b.length;F<B;F++){let z=b[F],L=z.shadow;if(L===void 0){$t("WebGLShadowMap:",z,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let Y=L.getFrameExtents();s.multiply(Y),r.copy(L.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,L.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,L.mapSize.y=r.y));let $=n.state.buffers.depth.getReversed();if(L.camera._reversedDepth=$,L.map===null||I===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Rs){if(z.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new nn(s.x,s.y,{format:Si,type:wn,minFilter:Ze,magFilter:Ze,generateMipmaps:!1}),L.map.texture.name=z.name+".shadowMap",L.map.depthTexture=new jn(s.x,s.y,on),L.map.depthTexture.name=z.name+".shadowMapDepth",L.map.depthTexture.format=Ln,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Ee,L.map.depthTexture.magFilter=Ee}else z.isPointLight?(L.map=new Jr(s.x),L.map.depthTexture=new xr(s.x,An)):(L.map=new nn(s.x,s.y),L.map.depthTexture=new jn(s.x,s.y,An)),L.map.depthTexture.name=z.name+".shadowMap",L.map.depthTexture.format=Ln,this.type===$i?(L.map.depthTexture.compareFunction=$?Gc:kc,L.map.depthTexture.minFilter=Ze,L.map.depthTexture.magFilter=Ze):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Ee,L.map.depthTexture.magFilter=Ee);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let q=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();z.isPointLight!==!0&&L.updateMatrices(z,x);let ct=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:x.layers;for(let gt=0;gt<q;gt++){let Rt=L.getCamera(gt);if(z.isPointLight){let J=L.camera,dt=L.matrix,St=z.distance||J.far;St!==J.far&&(J.far=St,J.updateProjectionMatrix()),qr.setFromMatrixPosition(z.matrixWorld),J.position.copy(qr),jc.copy(J.position),jc.add(X3[gt]),J.up.copy(q3[gt]),J.lookAt(jc),J.updateMatrixWorld(),dt.makeTranslation(-qr.x,-qr.y,-qr.z),Xh.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Xh,J.coordinateSystem,J.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)n.setRenderTarget(L.map,gt),n.clear();else{gt===0&&(n.setRenderTarget(L.map),n.clear());let J=L.getViewport(gt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),D.viewport(a)}i=L.getFrustum(gt),A(f,x,Rt,z,ct,this.type)}L.isPointLightShadow!==!0&&this.type===Rs&&w(L,x),L.needsUpdate=!1}_=this.type,g.needsUpdate=!1,n.setRenderTarget(E,v,T)};function w(b,f){let x=t.update(M);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new nn(s.x,s.y,{format:Si,type:wn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(f,null,x,h,M,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(f,null,x,p,M,null)}function P(b,f,x,E){let v=null,T=x.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(T!==void 0)v=T;else if(v=x.isPointLight===!0?l:o,n.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let D=v.uuid,I=f.uuid,F=c[D];F===void 0&&(F={},c[D]=F);let B=F[I];B===void 0&&(B=v.clone(),F[I]=B,f.addEventListener("dispose",R)),v=B}if(v.visible=f.visible,v.wireframe=f.wireframe,E===Rs?v.side=f.shadowSide!==null?f.shadowSide:f.side:v.side=f.shadowSide!==null?f.shadowSide:d[f.side],v.alphaMap=f.alphaMap,v.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,v.map=f.map,v.clipShadows=f.clipShadows,v.clippingPlanes=f.clippingPlanes,v.clipIntersection=f.clipIntersection,v.displacementMap=f.displacementMap,v.displacementScale=f.displacementScale,v.displacementBias=f.displacementBias,v.wireframeLinewidth=f.wireframeLinewidth,v.linewidth=f.linewidth,x.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let D=n.properties.get(v);D.light=x}return v}function A(b,f,x,E,v,T){if(b.visible===!1)return;if(b.layers.test(v)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&T===Rs)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,b.matrixWorld);let F=t.update(b),B=b.material;if(Array.isArray(B)){let z=F.groups;for(let L=0,Y=z.length;L<Y;L++){let $=z[L],q=B[$.materialIndex];if(q&&q.visible){let ct=P(b,q,E,T);b.onBeforeShadow(n,b,f,x,F,ct,$),n.renderBufferDirect(x,null,F,ct,b,$),b.onAfterShadow(n,b,f,x,F,ct,$)}}}else if(B.visible){let z=P(b,B,E,T);b.onBeforeShadow(n,b,f,x,F,z,null),n.renderBufferDirect(x,null,F,z,b,null),b.onAfterShadow(n,b,f,x,F,z,null)}}let I=b.children;for(let F=0,B=I.length;F<B;F++)A(I[F],f,x,E,v,T)}function R(b){b.target.removeEventListener("dispose",R);for(let x in c){let E=c[x],v=b.target.uuid;v in E&&(E[v].dispose(),delete E[v])}}}function J3(n,t){function e(){let N=!1,j=new Se,ot=null,ht=new Se(0,0,0,0);return{setMask:function(Et){ot!==Et&&!N&&(n.colorMask(Et,Et,Et,Et),ot=Et)},setLocked:function(Et){N=Et},setClear:function(Et,bt,Wt,lt,te){te===!0&&(Et*=lt,bt*=lt,Wt*=lt),j.set(Et,bt,Wt,lt),ht.equals(j)===!1&&(n.clearColor(Et,bt,Wt,lt),ht.copy(j))},reset:function(){N=!1,ot=null,ht.set(-1,0,0,0)}}}function i(){let N=!1,j=!1,ot=null,ht=null,Et=null;return{setReversed:function(bt){if(j!==bt){let Wt=t.get("EXT_clip_control");bt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),j=bt;let lt=Et;Et=null,this.setClear(lt)}},getReversed:function(){return j},setTest:function(bt){bt?ft(n.DEPTH_TEST):G(n.DEPTH_TEST)},setMask:function(bt){ot!==bt&&!N&&(n.depthMask(bt),ot=bt)},setFunc:function(bt){if(j&&(bt=_h[bt]),ht!==bt){switch(bt){case Ba:n.depthFunc(n.NEVER);break;case za:n.depthFunc(n.ALWAYS);break;case ka:n.depthFunc(n.LESS);break;case gs:n.depthFunc(n.LEQUAL);break;case Ga:n.depthFunc(n.EQUAL);break;case Va:n.depthFunc(n.GEQUAL);break;case Ha:n.depthFunc(n.GREATER);break;case Wa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=bt}},setLocked:function(bt){N=bt},setClear:function(bt){Et!==bt&&(Et=bt,j&&(bt=1-bt),n.clearDepth(bt))},reset:function(){N=!1,ot=null,ht=null,Et=null,j=!1}}}function s(){let N=!1,j=null,ot=null,ht=null,Et=null,bt=null,Wt=null,lt=null,te=null;return{setTest:function(kt){N||(kt?ft(n.STENCIL_TEST):G(n.STENCIL_TEST))},setMask:function(kt){j!==kt&&!N&&(n.stencilMask(kt),j=kt)},setFunc:function(kt,At,ee){(ot!==kt||ht!==At||Et!==ee)&&(n.stencilFunc(kt,At,ee),ot=kt,ht=At,Et=ee)},setOp:function(kt,At,ee){(bt!==kt||Wt!==At||lt!==ee)&&(n.stencilOp(kt,At,ee),bt=kt,Wt=At,lt=ee)},setLocked:function(kt){N=kt},setClear:function(kt){te!==kt&&(n.clearStencil(kt),te=kt)},reset:function(){N=!1,j=null,ot=null,ht=null,Et=null,bt=null,Wt=null,lt=null,te=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},d={},h={},p=new WeakMap,m=[],M=null,g=!1,_=null,w=null,P=null,A=null,R=null,b=null,f=null,x=new Zt(0,0,0),E=0,v=!1,T=null,D=null,I=null,F=null,B=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,Y=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec($)[1]),L=Y>=1):$.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),L=Y>=2);let q=null,ct={},gt=n.getParameter(n.SCISSOR_BOX),Rt=n.getParameter(n.VIEWPORT),J=new Se().fromArray(gt),dt=new Se().fromArray(Rt);function St(N,j,ot,ht){let Et=new Uint8Array(4),bt=n.createTexture();n.bindTexture(N,bt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Wt=0;Wt<ot;Wt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,Et):n.texImage2D(j+Wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Et);return bt}let Ut={};Ut[n.TEXTURE_2D]=St(n.TEXTURE_2D,n.TEXTURE_2D,1),Ut[n.TEXTURE_CUBE_MAP]=St(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[n.TEXTURE_2D_ARRAY]=St(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ut[n.TEXTURE_3D]=St(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(n.DEPTH_TEST),a.setFunc(gs),it(!1),zt(yc),ft(n.CULL_FACE),Q(Xi);function ft(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function G(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function Jt(N,j){return N===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===j&&h[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),h[n.DRAW_FRAMEBUFFER]=j,h[n.READ_FRAMEBUFFER]=j,!0):h[N]===j?!1:(n.bindFramebuffer(N,j),h[N]=j,!0)}function Bt(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),h[N]||null}function tt(N,j){let ot=m,ht=!1;if(N){ot=p.get(j),ot===void 0&&(ot=[],p.set(j,ot));let Et=N.textures;if(ot.length!==Et.length||ot[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,Wt=Et.length;bt<Wt;bt++)ot[bt]=n.COLOR_ATTACHMENT0+bt;ot.length=Et.length,ht=!0}}else ot[0]!==n.BACK&&(ot[0]=n.BACK,ht=!0);ht&&n.drawBuffers(ot)}function rt(N){return M!==N?(n.useProgram(N),M=N,!0):!1}let V={[qi]:n.FUNC_ADD,[zu]:n.FUNC_SUBTRACT,[ku]:n.FUNC_REVERSE_SUBTRACT};V[Gu]=n.MIN,V[Vu]=n.MAX;let K={[Hu]:n.ZERO,[Wu]:n.ONE,[$u]:n.SRC_COLOR,[bc]:n.SRC_ALPHA,[Ku]:n.SRC_ALPHA_SATURATE,[Ju]:n.DST_COLOR,[qu]:n.DST_ALPHA,[Xu]:n.ONE_MINUS_SRC_COLOR,[Ac]:n.ONE_MINUS_SRC_ALPHA,[Zu]:n.ONE_MINUS_DST_COLOR,[Yu]:n.ONE_MINUS_DST_ALPHA,[ju]:n.CONSTANT_COLOR,[Qu]:n.ONE_MINUS_CONSTANT_COLOR,[th]:n.CONSTANT_ALPHA,[eh]:n.ONE_MINUS_CONSTANT_ALPHA};function Q(N,j,ot,ht,Et,bt,Wt,lt,te,kt){if(N===Xi){g===!0&&(G(n.BLEND),g=!1);return}if(g===!1&&(ft(n.BLEND),g=!0),N!==Bu){if(N!==_||kt!==v){if((w!==qi||R!==qi)&&(n.blendEquation(n.FUNC_ADD),w=qi,R=qi),kt)switch(N){case Ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vc:n.blendFunc(n.ONE,n.ONE);break;case Ec:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fr:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ht("WebGLState: Invalid blending: ",N);break}else switch(N){case Ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ec:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fr:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",N);break}P=null,A=null,b=null,f=null,x.set(0,0,0),E=0,_=N,v=kt}return}Et=Et||j,bt=bt||ot,Wt=Wt||ht,(j!==w||Et!==R)&&(n.blendEquationSeparate(V[j],V[Et]),w=j,R=Et),(ot!==P||ht!==A||bt!==b||Wt!==f)&&(n.blendFuncSeparate(K[ot],K[ht],K[bt],K[Wt]),P=ot,A=ht,b=bt,f=Wt),(lt.equals(x)===!1||te!==E)&&(n.blendColor(lt.r,lt.g,lt.b,te),x.copy(lt),E=te),_=N,v=!1}function ut(N,j){N.side===dn?G(n.CULL_FACE):ft(n.CULL_FACE);let ot=N.side===Fe;j&&(ot=!ot),it(ot),N.blending===Ps&&N.transparent===!1?Q(Xi):Q(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ht=N.stencilWrite;o.setTest(ht),ht&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),se(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ft(n.SAMPLE_ALPHA_TO_COVERAGE):G(n.SAMPLE_ALPHA_TO_COVERAGE)}function it(N){T!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),T=N)}function zt(N){N!==Uu?(ft(n.CULL_FACE),N!==D&&(N===yc?n.cullFace(n.BACK):N===Fu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):G(n.CULL_FACE),D=N}function Tt(N){N!==I&&(L&&n.lineWidth(N),I=N)}function se(N,j,ot){N?(ft(n.POLYGON_OFFSET_FILL),(F!==j||B!==ot)&&(F=j,B=ot,a.getReversed()&&(j=-j,ot=-ot),n.polygonOffset(j,ot))):G(n.POLYGON_OFFSET_FILL)}function oe(N){N?ft(n.SCISSOR_TEST):G(n.SCISSOR_TEST)}function he(N){N===void 0&&(N=n.TEXTURE0+z-1),q!==N&&(n.activeTexture(N),q=N)}function O(N,j,ot){ot===void 0&&(q===null?ot=n.TEXTURE0+z-1:ot=q);let ht=ct[ot];ht===void 0&&(ht={type:void 0,texture:void 0},ct[ot]=ht),(ht.type!==N||ht.texture!==j)&&(q!==ot&&(n.activeTexture(ot),q=ot),n.bindTexture(N,j||Ut[N]),ht.type=N,ht.texture=j)}function Te(){let N=ct[q];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function re(){try{n.compressedTexImage2D(...arguments)}catch(N){Ht("WebGLState:",N)}}function ge(){try{n.compressedTexImage3D(...arguments)}catch(N){Ht("WebGLState:",N)}}function pt(){try{n.texSubImage2D(...arguments)}catch(N){Ht("WebGLState:",N)}}function be(){try{n.texSubImage3D(...arguments)}catch(N){Ht("WebGLState:",N)}}function Vt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Ht("WebGLState:",N)}}function qt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Ht("WebGLState:",N)}}function C(){try{n.texStorage2D(...arguments)}catch(N){Ht("WebGLState:",N)}}function S(){try{n.texStorage3D(...arguments)}catch(N){Ht("WebGLState:",N)}}function H(){try{n.texImage2D(...arguments)}catch(N){Ht("WebGLState:",N)}}function at(){try{n.texImage3D(...arguments)}catch(N){Ht("WebGLState:",N)}}function st(N){return d[N]!==void 0?d[N]:n.getParameter(N)}function mt(N,j){d[N]!==j&&(n.pixelStorei(N,j),d[N]=j)}function Mt(N){J.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),J.copy(N))}function et(N){dt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),dt.copy(N))}function nt(N,j){let ot=c.get(j);ot===void 0&&(ot=new WeakMap,c.set(j,ot));let ht=ot.get(N);ht===void 0&&(ht=n.getUniformBlockIndex(j,N.name),n.uniformBlockBinding(j,ht,ht),ot.set(N,ht))}function _t(N,j,ot){let Et=c.get(j).get(N);l[Et]!==ot&&(n.bindBufferBase(n.UNIFORM_BUFFER,Et,ot),l[Et]=ot)}function Pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},q=null,ct={},h={},l={},p=new WeakMap,m=[],M=null,g=!1,_=null,w=null,P=null,A=null,R=null,b=null,f=null,x=new Zt(0,0,0),E=0,v=!1,T=null,D=null,I=null,F=null,B=null,J.set(0,0,n.canvas.width,n.canvas.height),dt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:G,bindFramebuffer:Jt,getBoundFramebuffer:Bt,drawBuffers:tt,useProgram:rt,setBlending:Q,setMaterial:ut,setFlipSided:it,setCullFace:zt,setLineWidth:Tt,setPolygonOffset:se,setScissorTest:oe,activeTexture:he,bindTexture:O,unbindTexture:Te,compressedTexImage2D:re,compressedTexImage3D:ge,texImage2D:H,texImage3D:at,pixelStorei:mt,getParameter:st,updateUBOMapping:nt,uniformBlockBinding:_t,texStorage2D:C,texStorage3D:S,texSubImage2D:pt,texSubImage3D:be,compressedTexSubImage2D:Vt,compressedTexSubImage3D:qt,scissor:Mt,viewport:et,reset:Pt}}function Z3(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,u=new WeakMap,d=new Set,h,p=new WeakMap,m=new Set,M=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,S){return g?new OffscreenCanvas(C,S):cr("canvas")}function w(C,S,H){let at=1,st=qt(C);if((st.width>H||st.height>H)&&(at=H/Math.max(st.width,st.height)),at<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let mt=Math.floor(at*st.width),Mt=Math.floor(at*st.height);h===void 0&&(h=_(mt,Mt));let et=S?_(mt,Mt):h;return et.width=mt,et.height=Mt,et.getContext("2d").drawImage(C,0,0,mt,Mt),$t("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+mt+"x"+Mt+")."),et}else return"data"in C&&$t("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),C;return C}function P(C){return C.type===on&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function A(C){n.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(C,S,H,at,st,mt=!1){if(C!==null){if(n[C]!==void 0)return n[C];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Mt;at&&(Mt=t.get("EXT_texture_norm16"),Mt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=S;if(S===n.RED&&(H===n.FLOAT&&(et=n.R32F),H===n.HALF_FLOAT&&(et=n.R16F),H===n.UNSIGNED_BYTE&&(et=n.R8),H===n.UNSIGNED_SHORT&&Mt&&(et=Mt.R16_EXT),H===n.SHORT&&Mt&&(et=Mt.R16_SNORM_EXT)),S===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(et=n.R8UI),H===n.UNSIGNED_SHORT&&(et=n.R16UI),H===n.UNSIGNED_INT&&(et=n.R32UI),H===n.BYTE&&(et=n.R8I),H===n.SHORT&&(et=n.R16I),H===n.INT&&(et=n.R32I)),S===n.RG&&(H===n.FLOAT&&(et=n.RG32F),H===n.HALF_FLOAT&&(et=n.RG16F),H===n.UNSIGNED_BYTE&&(et=n.RG8),H===n.UNSIGNED_SHORT&&Mt&&(et=Mt.RG16_EXT),H===n.SHORT&&Mt&&(et=Mt.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(et=n.RG8UI),H===n.UNSIGNED_SHORT&&(et=n.RG16UI),H===n.UNSIGNED_INT&&(et=n.RG32UI),H===n.BYTE&&(et=n.RG8I),H===n.SHORT&&(et=n.RG16I),H===n.INT&&(et=n.RG32I)),S===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(et=n.RGB8UI),H===n.UNSIGNED_SHORT&&(et=n.RGB16UI),H===n.UNSIGNED_INT&&(et=n.RGB32UI),H===n.BYTE&&(et=n.RGB8I),H===n.SHORT&&(et=n.RGB16I),H===n.INT&&(et=n.RGB32I)),S===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),H===n.UNSIGNED_INT&&(et=n.RGBA32UI),H===n.BYTE&&(et=n.RGBA8I),H===n.SHORT&&(et=n.RGBA16I),H===n.INT&&(et=n.RGBA32I)),S===n.RGB&&(H===n.UNSIGNED_SHORT&&Mt&&(et=Mt.RGB16_EXT),H===n.SHORT&&Mt&&(et=Mt.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(et=n.R11F_G11F_B10F)),S===n.RGBA){let nt=mt?lr:ce.getTransfer(st);H===n.FLOAT&&(et=n.RGBA32F),H===n.HALF_FLOAT&&(et=n.RGBA16F),H===n.UNSIGNED_BYTE&&(et=nt===fe?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&Mt&&(et=Mt.RGBA16_EXT),H===n.SHORT&&Mt&&(et=Mt.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function f(C,S){let H;return C?S===null||S===An||S===Ji?H=n.DEPTH24_STENCIL8:S===on?H=n.DEPTH32F_STENCIL8:S===Is&&(H=n.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===An||S===Ji?H=n.DEPTH_COMPONENT24:S===on?H=n.DEPTH_COMPONENT32F:S===Is&&(H=n.DEPTH_COMPONENT16),H}function x(C,S){return P(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ee&&C.minFilter!==Ze?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function E(C){let S=new WeakRef(C);i.get(C).__ref=S,m.add(S),M.register(C,S,S)}function v(C){let S=i.get(C).__ref;S!==void 0&&(m.delete(S),M.unregister(S))}function T(C){I(C.target)}function D(C){F(C.target)}function I(C){C.removeEventListener("dispose",T),v(C),z(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&d.delete(C)}function F(C){C.removeEventListener("dispose",D),v(C),Y(C)}function B(){for(let C of m){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?F(S):I(S))}m.clear(),d.clear()}function z(C){let S=i.get(C);if(S.__webglInit===void 0)return;let H=C.source,at=p.get(H);if(at){let st=at[S.__cacheKey];st.usedTimes--,st.usedTimes===0&&L(C),Object.keys(at).length===0&&p.delete(H)}i.remove(C)}function L(C){let S=i.get(C);n.deleteTexture(S.__webglTexture);let H=C.source,at=p.get(H);delete at[S.__cacheKey],a.memory.textures--}function Y(C){let S=i.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&I(H),C.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(S.__webglFramebuffer[st]))for(let mt=0;mt<S.__webglFramebuffer[st].length;mt++)n.deleteFramebuffer(S.__webglFramebuffer[st][mt]);else n.deleteFramebuffer(S.__webglFramebuffer[st]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[st])}else{if(Array.isArray(S.__webglFramebuffer))for(let st=0;st<S.__webglFramebuffer.length;st++)n.deleteFramebuffer(S.__webglFramebuffer[st]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let st=0;st<S.__webglColorRenderbuffer.length;st++)S.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[st]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let at=C.textures;for(let st=0,mt=at.length;st<mt;st++){let Mt=i.get(at[st]);Mt.__webglTexture&&(n.deleteTexture(Mt.__webglTexture),a.memory.textures--),i.remove(at[st])}i.remove(C)}let $=0;function q(){$=0}function ct(){return $}function gt(C){$=C}function Rt(){let C=$;return C>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,C}function J(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function dt(C,S){let H=i.get(C);if(C.isVideoTexture&&be(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let at=C.image;if(at===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{Q(H,C,S);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+S)}function St(C,S){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Q(H,C,S);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+S)}function Ut(C,S){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Q(H,C,S);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+S)}function ft(C,S){let H=i.get(C);if(C.version>0&&H.__version!==C.version){ut(H,C,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+S)}let G={[_s]:n.REPEAT,[In]:n.CLAMP_TO_EDGE,[$a]:n.MIRRORED_REPEAT},Jt={[Ee]:n.NEAREST,[yo]:n.NEAREST_MIPMAP_NEAREST,[Dc]:n.NEAREST_MIPMAP_LINEAR,[Ze]:n.LINEAR,[sh]:n.LINEAR_MIPMAP_NEAREST,[Yi]:n.LINEAR_MIPMAP_LINEAR},Bt={[lh]:n.NEVER,[Vc]:n.ALWAYS,[ch]:n.LESS,[kc]:n.LEQUAL,[uh]:n.EQUAL,[Gc]:n.GEQUAL,[hh]:n.GREATER,[dh]:n.NOTEQUAL};function tt(C,S){let H=S.magFilter,at=S.minFilter;if(S.type===on&&S.format!==Ln&&S.format!==kn&&t.has("OES_texture_float_linear")===!1&&((H!==Ee||at!==Ee&&at!==yo)&&hn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Ee,at=at!==Ee&&at!==Ze&&S.mipmaps.length>0?yo:Ee),n.texParameteri(C,n.TEXTURE_WRAP_S,G[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,G[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,G[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Jt[H]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Jt[at]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Bt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ee||S.minFilter!==Dc&&S.minFilter!==Yi||S.type===on&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function rt(C,S){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",T),E(S));let at=S.source,st=p.get(at);st===void 0&&(st={},p.set(at,st));let mt=J(S);if(mt!==C.__cacheKey){st[mt]===void 0&&(st[mt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),st[mt].usedTimes++;let Mt=st[C.__cacheKey];Mt!==void 0&&(st[C.__cacheKey].usedTimes--,Mt.usedTimes===0&&L(S)),C.__cacheKey=mt,C.__webglTexture=st[mt].texture}return H}function V(C,S,H){return Math.floor(Math.floor(C/H)/S)}function K(C,S,H,at){let mt=C.updateRanges;if(mt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,H,at,S.data);else{mt.sort((Pt,N)=>Pt.start-N.start);let Mt=0;for(let Pt=1;Pt<mt.length;Pt++){let N=mt[Mt],j=mt[Pt],ot=N.start+N.count,ht=V(j.start,S.width,4),Et=V(N.start,S.width,4);j.start<=ot+1&&ht===Et&&V(j.start+j.count-1,S.width,4)===ht?N.count=Math.max(N.count,j.start+j.count-N.start):(++Mt,mt[Mt]=j)}mt.length=Mt+1;let et=e.getParameter(n.UNPACK_ROW_LENGTH),nt=e.getParameter(n.UNPACK_SKIP_PIXELS),_t=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Pt=0,N=mt.length;Pt<N;Pt++){let j=mt[Pt],ot=Math.floor(j.start/4),ht=Math.ceil(j.count/4),Et=ot%S.width,bt=Math.floor(ot/S.width),Wt=ht,lt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(n.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(n.TEXTURE_2D,0,Et,bt,Wt,lt,H,at,S.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,et),e.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t)}}function Q(C,S,H){let at=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(at=n.TEXTURE_3D);let st=rt(C,S),mt=S.source;e.bindTexture(at,C.__webglTexture,n.TEXTURE0+H);let Mt=i.get(mt);if(mt.version!==Mt.__version||st===!0){if(e.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let lt=ce.getPrimaries(ce.workingColorSpace),te=S.colorSpace===ti?null:ce.getPrimaries(S.colorSpace),kt=S.colorSpace===ti||lt===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let nt=w(S.image,!1,s.maxTextureSize);nt=Vt(S,nt);let _t=r.convert(S.format,S.colorSpace),Pt=r.convert(S.type),N=b(S.internalFormat,_t,Pt,S.normalized,S.colorSpace,S.isVideoTexture);tt(at,S);let j,ot=S.mipmaps,ht=S.isVideoTexture!==!0,Et=Mt.__version===void 0||st===!0,bt=mt.dataReady,Wt=x(S,nt);if(S.isDepthTexture)N=f(S.format===kn,S.type),Et&&(ht?e.texStorage2D(n.TEXTURE_2D,1,N,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,N,nt.width,nt.height,0,_t,Pt,null));else if(S.isDataTexture)if(ot.length>0){ht&&Et&&e.texStorage2D(n.TEXTURE_2D,Wt,N,ot[0].width,ot[0].height);for(let lt=0,te=ot.length;lt<te;lt++)j=ot[lt],ht?bt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,j.width,j.height,_t,Pt,j.data):e.texImage2D(n.TEXTURE_2D,lt,N,j.width,j.height,0,_t,Pt,j.data);S.generateMipmaps=!1}else ht?(Et&&e.texStorage2D(n.TEXTURE_2D,Wt,N,nt.width,nt.height),bt&&K(S,nt,_t,Pt)):e.texImage2D(n.TEXTURE_2D,0,N,nt.width,nt.height,0,_t,Pt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ht&&Et&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,N,ot[0].width,ot[0].height,nt.depth);for(let lt=0,te=ot.length;lt<te;lt++)if(j=ot[lt],S.format!==Tn)if(_t!==null)if(ht){if(bt)if(S.layerUpdates.size>0){let kt=Zc(j.width,j.height,S.format,S.type);for(let At of S.layerUpdates){let ee=j.data.subarray(At*kt/j.data.BYTES_PER_ELEMENT,(At+1)*kt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,At,j.width,j.height,1,_t,ee)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,nt.depth,_t,j.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,lt,N,j.width,j.height,nt.depth,0,j.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?bt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,nt.depth,_t,Pt,j.data):e.texImage3D(n.TEXTURE_2D_ARRAY,lt,N,j.width,j.height,nt.depth,0,_t,Pt,j.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ht&&Et&&e.texStorage2D(n.TEXTURE_2D,Wt,N,ot[0].width,ot[0].height);for(let lt=0,te=ot.length;lt<te;lt++)j=ot[lt],S.format!==Tn?_t!==null?ht?bt&&e.compressedTexSubImage2D(n.TEXTURE_2D,lt,0,0,j.width,j.height,_t,j.data):e.compressedTexImage2D(n.TEXTURE_2D,lt,N,j.width,j.height,0,j.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?bt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,j.width,j.height,_t,Pt,j.data):e.texImage2D(n.TEXTURE_2D,lt,N,j.width,j.height,0,_t,Pt,j.data)}else if(S.isDataArrayTexture)if(ht){if(Et&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,N,nt.width,nt.height,nt.depth),bt)if(S.layerUpdates.size>0){let lt=Zc(nt.width,nt.height,S.format,S.type);for(let te of S.layerUpdates){let kt=nt.data.subarray(te*lt/nt.data.BYTES_PER_ELEMENT,(te+1)*lt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,nt.width,nt.height,1,_t,Pt,kt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,_t,Pt,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,N,nt.width,nt.height,nt.depth,0,_t,Pt,nt.data);else if(S.isData3DTexture)ht?(Et&&e.texStorage3D(n.TEXTURE_3D,Wt,N,nt.width,nt.height,nt.depth),bt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,_t,Pt,nt.data)):e.texImage3D(n.TEXTURE_3D,0,N,nt.width,nt.height,nt.depth,0,_t,Pt,nt.data);else if(S.isFramebufferTexture){if(Et)if(ht)e.texStorage2D(n.TEXTURE_2D,Wt,N,nt.width,nt.height);else{let lt=nt.width,te=nt.height;for(let kt=0;kt<Wt;kt++)e.texImage2D(n.TEXTURE_2D,kt,N,lt,te,0,_t,Pt,null),lt>>=1,te>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let lt=n.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==lt){lt.appendChild(nt),d.add(S),lt.onpaint=ee=>{let Ce=ee.changedElements;for(let mn of d)Ce.includes(mn.image)&&(mn.needsUpdate=!0)},lt.requestPaint();return}let te;try{te=lt.getElementImageDefaultSize(nt)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;lt.requestPaint();return}let kt=Math.ceil(te.width),At=Math.ceil(te.height);if(kt===0||At===0)return;(Et||C.__width!==kt||C.__height!==At)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,kt,At,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=kt,C.__height=At),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,nt,{width:kt,height:At}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ot.length>0){if(ht&&Et){let lt=qt(ot[0]);e.texStorage2D(n.TEXTURE_2D,Wt,N,lt.width,lt.height)}for(let lt=0,te=ot.length;lt<te;lt++)j=ot[lt],ht?bt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,_t,Pt,j):e.texImage2D(n.TEXTURE_2D,lt,N,_t,Pt,j);S.generateMipmaps=!1}else if(ht){if(Et){let lt=qt(nt);e.texStorage2D(n.TEXTURE_2D,Wt,N,lt.width,lt.height)}bt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,Pt,nt)}else e.texImage2D(n.TEXTURE_2D,0,N,_t,Pt,nt);P(S)&&S.mipmapsAutoUpdate===!0&&A(at),Mt.__version=mt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ut(C,S,H){if(S.image.length!==6)return;let at=rt(C,S),st=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+H);let mt=i.get(st);if(st.version!==mt.__version||at===!0){e.activeTexture(n.TEXTURE0+H);let Mt=ce.getPrimaries(ce.workingColorSpace),et=S.colorSpace===ti?null:ce.getPrimaries(S.colorSpace),nt=S.colorSpace===ti||Mt===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let _t=S.isCompressedTexture||S.image[0].isCompressedTexture,Pt=S.image[0]&&S.image[0].isDataTexture,N=[];for(let At=0;At<6;At++)!_t&&!Pt?N[At]=w(S.image[At],!0,s.maxCubemapSize):N[At]=Pt?S.image[At].image:S.image[At],N[At]=Vt(S,N[At]);let j=N[0],ot=r.convert(S.format,S.colorSpace),ht=r.convert(S.type),Et=b(S.internalFormat,ot,ht,S.normalized,S.colorSpace),bt=S.isVideoTexture!==!0,Wt=mt.__version===void 0||at===!0,lt=st.dataReady,te=x(S,j);tt(n.TEXTURE_CUBE_MAP,S);let kt;if(S.isDepthTexture){if(Et=f(S.format===kn,S.type),Wt)if(bt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Et,j.width,j.height);else for(let At=0;At<6;At++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Et,j.width,j.height,0,ot,ht,null)}else if(_t){bt&&Wt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,te,Et,j.width,j.height);for(let At=0;At<6;At++){kt=N[At].mipmaps;for(let ee=0;ee<kt.length;ee++){let Ce=kt[ee];S.format!==Tn?ot!==null?bt?lt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ee,0,0,Ce.width,Ce.height,ot,Ce.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ee,Et,Ce.width,Ce.height,0,Ce.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ee,0,0,Ce.width,Ce.height,ot,ht,Ce.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ee,Et,Ce.width,Ce.height,0,ot,ht,Ce.data)}}}else{if(kt=S.mipmaps,bt&&Wt){kt.length>0&&te++;let At=qt(N[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,te,Et,At.width,At.height)}for(let At=0;At<6;At++)if(Pt){bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,N[At].width,N[At].height,ot,ht,N[At].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Et,N[At].width,N[At].height,0,ot,ht,N[At].data);for(let ee=0;ee<kt.length;ee++){let mn=kt[ee].image[At].image;bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ee+1,0,0,mn.width,mn.height,ot,ht,mn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ee+1,Et,mn.width,mn.height,0,ot,ht,mn.data)}}else{bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,ot,ht,N[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Et,ot,ht,N[At]);for(let ee=0;ee<kt.length;ee++){let Ce=kt[ee];bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ee+1,0,0,ot,ht,Ce.image[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ee+1,Et,ot,ht,Ce.image[At])}}}P(S)&&S.mipmapsAutoUpdate===!0&&A(n.TEXTURE_CUBE_MAP),mt.__version=st.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function it(C,S,H,at,st,mt){let Mt=r.convert(H.format,H.colorSpace),et=r.convert(H.type),nt=b(H.internalFormat,Mt,et,H.normalized,H.colorSpace),_t=i.get(S),Pt=i.get(H);if(Pt.__renderTarget=S,!_t.__hasExternalTextures){let N=Math.max(1,S.width>>mt),j=Math.max(1,S.height>>mt);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,mt,nt,N,j,S.depth,0,Mt,et,null):e.texImage2D(st,mt,nt,N,j,0,Mt,et,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),pt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,st,Pt.__webglTexture,0,ge(S)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,st,Pt.__webglTexture,mt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(C,S,H){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){let at=S.depthTexture,st=at&&at.isDepthTexture?at.type:null,mt=f(S.stencilBuffer,st),Mt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge(S),mt,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge(S),mt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,mt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,C)}else{let at=S.textures;for(let st=0;st<at.length;st++){let mt=at[st],Mt=r.convert(mt.format,mt.colorSpace),et=r.convert(mt.type),nt=b(mt.internalFormat,Mt,et,mt.normalized,mt.colorSpace);pt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge(S),nt,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge(S),nt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,nt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Tt(C,S,H){let at=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=i.get(S.depthTexture);st.__renderTarget=S;let mt=at?S.depthTexture.image[0]:S.depthTexture.image;(!st.__webglTexture||mt.width!==S.width||mt.height!==S.height)&&(mt.width=S.width,mt.height=S.height,S.depthTexture.needsUpdate=!0),at?ft(S.depthTexture,0):dt(S.depthTexture,0);let Mt=st.__webglTexture,et=ge(S),nt=at?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,_t=S.depthTexture.format===kn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ln)pt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,nt,Mt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,_t,nt,Mt,0);else if(S.depthTexture.format===kn)pt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,nt,Mt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,_t,nt,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(C){let S=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let at=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),at){let st=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,at.removeEventListener("dispose",st)};at.addEventListener("dispose",st),S.__depthDisposeCallback=st}S.__boundDepthTexture=at}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(H)for(let at=0;at<6;at++)Tt(S.__webglFramebuffer[at],C,at);else C.texture.mipmaps.length>0?Tt(S.__webglFramebuffer[0],C,0):Tt(S.__webglFramebuffer,C,0);else if(H){S.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[at]),S.__webglDepthbuffer[at]===void 0)S.__webglDepthbuffer[at]=n.createRenderbuffer(),zt(S.__webglDepthbuffer[at],C,!1);else{let st=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=S.__webglDepthbuffer[at];n.bindRenderbuffer(n.RENDERBUFFER,mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,mt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),zt(S.__webglDepthbuffer,C,!1);else{let st=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,mt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(C,S,H){let at=i.get(C);S!==void 0&&it(at.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&se(C)}function he(C){let S=C.texture,H=i.get(C),at=i.get(S);C.addEventListener("dispose",D),E(C);let st=C.textures,mt=C.isWebGLCubeRenderTarget===!0,Mt=st.length>1;if(Mt||(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=S.version,a.memory.textures++),mt){H.__webglFramebuffer=[];for(let et=0;et<6;et++)if(S.mipmaps.length>0){H.__webglFramebuffer[et]=[];for(let nt=0;nt<S.mipmaps.length;nt++)H.__webglFramebuffer[et][nt]=n.createFramebuffer()}else H.__webglFramebuffer[et]=n.createFramebuffer()}else{if(S.mipmaps.length>0){H.__webglFramebuffer=[];for(let et=0;et<S.mipmaps.length;et++)H.__webglFramebuffer[et]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Mt)for(let et=0,nt=st.length;et<nt;et++){let _t=i.get(st[et]);_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&pt(C)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let et=0;et<st.length;et++){let nt=st[et];H.__webglColorRenderbuffer[et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[et]);let _t=r.convert(nt.format,nt.colorSpace),Pt=r.convert(nt.type),N=b(nt.internalFormat,_t,Pt,nt.normalized,nt.colorSpace,C.isXRRenderTarget===!0),j=ge(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,N,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,H.__webglColorRenderbuffer[et])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),zt(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(mt){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),tt(n.TEXTURE_CUBE_MAP,S);for(let et=0;et<6;et++)if(S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)it(H.__webglFramebuffer[et][nt],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else it(H.__webglFramebuffer[et],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);P(S)?A(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let et=0,nt=st.length;et<nt;et++){let _t=st[et],Pt=i.get(_t),N=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(N,Pt.__webglTexture),tt(N,_t),it(H.__webglFramebuffer,C,_t,n.COLOR_ATTACHMENT0+et,N,0),P(_t)&&A(N)}e.unbindTexture()}else{let et=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(et=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,at.__webglTexture),tt(et,S),S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)it(H.__webglFramebuffer[nt],C,S,n.COLOR_ATTACHMENT0,et,nt);else it(H.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,et,0);P(S)?A(et):S.mipmaps.length>0&&n.texParameteri(et,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&se(C)}function O(C){let S=C.textures;for(let H=0,at=S.length;H<at;H++){let st=S[H];if(P(st)&&st.mipmapsAutoUpdate===!0){let mt=R(C),Mt=i.get(st).__webglTexture;e.bindTexture(mt,Mt),A(mt),e.unbindTexture()}}}let Te=[];function re(C){if(C.samples>0){if(pt(C)===!1){let S=C.textures,H=C.width,at=C.height,st=n.COLOR_BUFFER_BIT,mt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=i.get(C),et=S.length>1;if(et)for(let _t=0;_t<S.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let _t=0;_t<S.length;_t++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[_t]);let Pt=i.get(S[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Pt,0)}n.blitFramebuffer(0,0,H,at,0,0,H,at,st,n.NEAREST),l===!0&&(Te.length=0,Te.push(n.COLOR_ATTACHMENT0+_t),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Te.push(mt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Te))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),et)for(let _t=0;_t<S.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[_t]);let Pt=i.get(S[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,Pt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function ge(C){return Math.min(s.maxSamples,C.samples)}function pt(C){let S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function be(C){let S=a.render.frame;u.get(C)!==S&&(u.set(C,S),C.update())}function Vt(C,S){let H=C.colorSpace,at=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==or&&H!==ti&&(ce.getTransfer(H)===fe?(at!==Tn||st!==je)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",H)),S}function qt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Rt,this.resetTextureUnits=q,this.getTextureUnits=ct,this.setTextureUnits=gt,this.setTexture2D=dt,this.setTexture2DArray=St,this.setTexture3D=Ut,this.setTextureCube=ft,this.rebindTextures=oe,this.setupRenderTarget=he,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=it,this.useMultisampledRTT=pt,this.dispose=B}function K3(n,t){function e(i,s=ti){let r,a=ce.getTransfer(s);if(i===je)return n.UNSIGNED_BYTE;if(i===Eo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===bo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Oc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nc)return n.BYTE;if(i===Uc)return n.SHORT;if(i===Is)return n.UNSIGNED_SHORT;if(i===vo)return n.INT;if(i===An)return n.UNSIGNED_INT;if(i===on)return n.FLOAT;if(i===wn)return n.HALF_FLOAT;if(i===Bc)return n.ALPHA;if(i===zc)return n.RGB;if(i===Tn)return n.RGBA;if(i===Ln)return n.DEPTH_COMPONENT;if(i===kn)return n.DEPTH_STENCIL;if(i===Ao)return n.RED;if(i===wo)return n.RED_INTEGER;if(i===Si)return n.RG;if(i===To)return n.RG_INTEGER;if(i===Co)return n.RGBA_INTEGER;if(i===kr||i===Gr||i===Vr||i===Hr)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ro||i===Po||i===Io||i===Lo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Do||i===No||i===Uo||i===Fo||i===Oo||i===Wr||i===Bo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Do||i===No)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Uo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fo)return r.COMPRESSED_R11_EAC;if(i===Oo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Wr)return r.COMPRESSED_RG11_EAC;if(i===Bo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zo||i===ko||i===Go||i===Vo||i===Ho||i===Wo||i===$o||i===Xo||i===qo||i===Yo||i===Jo||i===Zo||i===Ko||i===jo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===zo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ko)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Go)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ho)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$o)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ko)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qo||i===tl||i===el)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Qo)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===el)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nl||i===il||i===$r||i===sl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===nl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$r)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ji?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var j3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q3=`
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

}`,a0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Sr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Bn({vertexShader:j3,fragmentShader:Q3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new fi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},o0=class extends Dn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,m=null,M=typeof XRWebGLBinding<"u",g=new a0,_={},w=e.getContextAttributes(),P=null,A=null,R=[],b=[],f=new xt,x=null,E=null,v=new He;v.viewport=new Se;let T=new He;T.viewport=new Se;let D=[v,T],I=new So,F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let dt=R[J];return dt===void 0&&(dt=new ys,R[J]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(J){let dt=R[J];return dt===void 0&&(dt=new ys,R[J]=dt),dt.getGripSpace()},this.getHand=function(J){let dt=R[J];return dt===void 0&&(dt=new ys,R[J]=dt),dt.getHandSpace()};function z(J){let dt=b.indexOf(J.inputSource);if(dt===-1)return;let St=R[dt];St!==void 0&&(St.update(J.inputSource,J.frame,c||a),St.dispatchEvent({type:J.type,data:J.inputSource}))}function L(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",Y);for(let J=0;J<R.length;J++){let dt=b[J];dt!==null&&(b[J]=null,R[J].disconnect(dt))}F=null,B=null,g.reset();for(let J in _)delete _[J];if(t.setRenderTarget(P),p=null,h=null,d=null,s=null,A=null,Rt.stop(),i.isPresenting=!1,t.setPixelRatio(x),t.setSize(f.width,f.height,!1),E!==null){let J=E.camera;J.fov=E.fov,J.zoom=E.zoom,J.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",L),s.addEventListener("inputsourceschange",Y),w.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(f),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Ut=null,ft=null;w.depth&&(ft=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=w.stencil?kn:Ln,Ut=w.stencil?Ji:An);let G={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(G),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),A=new nn(h.textureWidth,h.textureHeight,{format:Tn,type:je,depthTexture:new jn(h.textureWidth,h.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let St={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new nn(p.framebufferWidth,p.framebufferHeight,{format:Tn,type:je,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Rt.setContext(s),Rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(J){for(let dt=0;dt<J.removed.length;dt++){let St=J.removed[dt],Ut=b.indexOf(St);Ut>=0&&(b[Ut]=null,R[Ut].disconnect(St))}for(let dt=0;dt<J.added.length;dt++){let St=J.added[dt],Ut=b.indexOf(St);if(Ut===-1){for(let G=0;G<R.length;G++)if(G>=b.length){b.push(St),Ut=G;break}else if(b[G]===null){b[G]=St,Ut=G;break}if(Ut===-1)break}let ft=R[Ut];ft&&ft.connect(St)}}function $(J,dt){dt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(dt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let dt=J.near,St=J.far;g.texture!==null&&(g.depthNear>0&&(dt=g.depthNear),g.depthFar>0&&(St=g.depthFar)),I.near=T.near=v.near=dt,I.far=T.far=v.far=St,(F!==I.near||B!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,B=I.far),I.layers.mask=J.layers.mask|6,v.layers.mask=I.layers.mask&-5,T.layers.mask=I.layers.mask&-3;let Ut=J.parent,ft=I.cameras;$(I,Ut);for(let G=0;G<ft.length;G++)$(ft[G],Ut);I.projectionMatrix.copy(v.projectionMatrix),I.projectionMatrixInverse.copy(v.projectionMatrixInverse),E===null&&J.isPerspectiveCamera&&(E={camera:J,fov:J.fov,zoom:J.zoom}),q(J,I,Ut)};function q(J,dt,St){St===null?J.matrix.copy(dt.matrixWorld):(J.matrix.copy(St.matrixWorld),J.matrix.invert(),J.matrix.multiply(dt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(dt.projectionMatrix),J.projectionMatrixInverse.copy(dt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=qa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(J){return _[J]};let ct=null;function gt(J,dt){if(u=dt.getViewerPose(c||a),m=dt,u!==null){let St=u.views;p!==null&&(t.setRenderTargetFramebuffer(A,p.framebuffer),t.setRenderTarget(A));let Ut=!1;St.length!==I.cameras.length&&(I.cameras.length=0,Ut=!0);for(let Bt=0;Bt<St.length;Bt++){let tt=St[Bt],rt=null;if(p!==null)rt=p.getViewport(tt);else{let K=d.getViewSubImage(h,tt);rt=K.viewport,Bt===0&&(t.setRenderTargetTextures(A,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(A))}let V=D[Bt];V===void 0&&(V=new He,V.layers.enable(Bt),V.viewport=new Se,D[Bt]=V),V.matrix.fromArray(tt.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(tt.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(rt.x,rt.y,rt.width,rt.height),Bt===0&&(I.matrix.copy(V.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ut===!0&&I.cameras.push(V)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=i.getBinding();let Bt=d.getDepthInformation(St[0]);Bt&&Bt.isValid&&Bt.texture&&g.init(Bt,s.renderState)}if(ft&&ft.includes("camera-access")&&M){t.state.unbindTexture(),d=i.getBinding();for(let Bt=0;Bt<St.length;Bt++){let tt=St[Bt].camera;if(tt){let rt=_[tt];rt||(rt=new Sr,_[tt]=rt);let V=d.getCameraImage(tt);rt.sourceTexture=V}}}}for(let St=0;St<R.length;St++){let Ut=b[St],ft=R[St];Ut!==null&&ft!==void 0&&ft.update(Ut,dt,c||a)}ct&&ct(J,dt),dt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:dt}),m=null}let Rt=new qh;Rt.setAnimationLoop(gt),this.setAnimationLoop=function(J){ct=J},this.dispose=function(){}}},t2=new pe,id=new Yt;id.set(-1,0,0,0,1,0,0,0,1);function e2(n,t){function e(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function i(g,_){_.color.getRGB(g.fogColor.value,qc(n)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,w,P,A){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),d(g,_)):_.isMeshPhongMaterial?(r(g,_),u(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),h(g,_),_.isMeshPhysicalMaterial&&p(g,_,A)):_.isMeshMatcapMaterial?(r(g,_),m(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),M(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&o(g,_)):_.isPointsMaterial?l(g,_,w,P):_.isSpriteMaterial?c(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,e(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===Fe&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,e(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===Fe&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,e(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,e(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let w=t.get(_),P=w.envMap,A=w.envMapRotation;P&&(g.envMap.value=P,g.envMapRotation.value.setFromMatrix4(t2.makeRotationFromEuler(A)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(id),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform))}function o(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function l(g,_,w,P){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*w,g.scale.value=P*.5,_.map&&(g.map.value=_.map,e(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function u(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function d(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function h(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function p(g,_,w){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Fe&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,_){_.matcap&&(g.matcap.value=_.matcap)}function M(g,_){let w=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function n2(n,t,e,i){let s={},r={};function a(w,P){let A=P.program;i.uniformBlockBinding(w,A,s[w.id])}function o(w,P){let A=s[w.id];A===void 0&&(m(w),A=l(w),s[w.id]=A,w.addEventListener("dispose",g));let R=P.program;i.updateUBOMapping(w,R);let b=t.render.frame;r[w.id]!==b&&(c(w),r[w.id]=b)}function l(w){let P=n.createBuffer(),A=w.__size,R=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,A,R),n.bindBuffer(n.UNIFORM_BUFFER,null),P}function c(w){let P=s[w.id],A=w.uniforms,R=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let b=0,f=A.length;b<f;b++){let x=A[b];if(Array.isArray(x))for(let E=0,v=x.length;E<v;E++)u(x[E],b,E,R);else u(x,b,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(w,P,A,R){if(h(w,P,A,R)===!0){let b=w.__offset,f=w.value;if(Array.isArray(f)){let x=0;for(let E=0;E<f.length;E++){let v=f[E],T=M(v,!0);d(v,w.__data,x),x+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,w.__data)}}function d(w,P,A){typeof w=="number"||typeof w=="boolean"?P[A]=w:w.isMatrix3?(P[A]=w.elements[0],P[A+1]=w.elements[1],P[A+2]=w.elements[2],P[A+3]=0,P[A+4]=w.elements[3],P[A+5]=w.elements[4],P[A+6]=w.elements[5],P[A+7]=0,P[A+8]=w.elements[6],P[A+9]=w.elements[7],P[A+10]=w.elements[8],P[A+11]=0):ArrayBuffer.isView(w)?P.set(w.subarray(0,P.length-A),A):w.toArray(P,A)}function h(w,P,A,R){let b=w.value,f=P+"_"+A;if(Array.isArray(b)){R[f]===void 0&&(R[f]=[]);let x=R[f],E=!1;for(let v=0;v<b.length;v++)p(b[v],x,v)===!0&&(E=!0);return E}return p(b,R,f)}function p(w,P,A){if(P[A]===void 0)return typeof w=="number"||typeof w=="boolean"?P[A]=w:ArrayBuffer.isView(w)?P[A]=w.slice():P[A]=w.clone(),!0;{let R=P[A];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return P[A]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(R.equals(w)===!1)return R.copy(w),!0}}return!1}function m(w){let P=w.uniforms,A=0,R=16;for(let f=0,x=P.length;f<x;f++){let E=Array.isArray(P[f])?P[f]:[P[f]];for(let v=0,T=E.length;v<T;v++){let D=E[v],I=Array.isArray(D.value)?D.value:[D.value],F=Array.isArray(P[f])||Array.isArray(D.value),B=A;for(let L=0,Y=I.length;L<Y;L++){let $=I[L],q=M($,F),ct=A%R,gt=ct%q.boundary,Rt=ct+gt;A+=gt,Rt!==0&&R-Rt<q.storage&&(A+=R-Rt),L===0&&(B=A),A+=q.storage}let z=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new z((A-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}let b=A%R;return b>0&&(A+=R-b),w.__size=A,w.__cache={},this}function M(w,P){let A={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(A.boundary=4,A.storage=4):w.isVector2?(A.boundary=8,A.storage=8):w.isVector3||w.isColor?(A.boundary=16,A.storage=12):w.isVector4?(A.boundary=16,A.storage=16):w.isMatrix3?(A.boundary=16,A.storage=48):w.isMatrix4?(A.boundary=16,A.storage=64):w.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(A.boundary=16,A.storage=w.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",w),P===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function g(w){let P=w.target;P.removeEventListener("dispose",g),n.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function _(){for(let w in s)n.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:_}}var i2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gn=null;function s2(){return Gn===null&&(Gn=new mr(i2,16,16,Si,wn),Gn.name="DFG_LUT",Gn.minFilter=Ze,Gn.magFilter=Ze,Gn.wrapS=In,Gn.wrapT=In,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}var ul=class{constructor(t={}){let{canvas:e=ph(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=je}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let M=p,g=new Set([Co,To,wo]),_=new Set([je,An,Is,Ji,Eo,bo]),w=new Uint32Array(4),P=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,b=null,f=[],x=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,T=!1,D=null,I=null,F=null,B=null;this._outputColorSpace=Ve;let z=0,L=0,Y=null,$=-1,q=null,ct=new Se,gt=new Se,Rt=null,J=new Zt(0),dt=0,St=e.width,Ut=e.height,ft=1,G=null,Jt=null,Bt=new Se(0,0,St,Ut),tt=new Se(0,0,St,Ut),rt=!1,V=new di,K=new ja,Q=!1,ut=!1,it=new pe,zt=new k,Tt=new Se,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function he(){return Y===null?ft:1}let O=i;function Te(y,U){return e.getContext(y,U)}let re,ge,pt,be,Vt,qt,C,S,H,at,st,mt,Mt,et,nt,_t,Pt,N,j,ot,ht,Et,bt;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",At,!1),O===null){let U="webgl2";if(O=Te(U,y),O===null)throw Te(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(y){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Ht("WebGLRenderer: "+y.message),y}function Wt(){re=new mg(O),re.init(),ht=new K3(O,re),ge=new sg(O,re,t,ht),pt=new J3(O,re),ge.reversedDepthBuffer&&h&&pt.buffers.depth.setReversed(!0),I=O.createFramebuffer(),F=O.createFramebuffer(),B=O.createFramebuffer(),be=new xg(O),Vt=new U3,qt=new Z3(O,re,pt,Vt,ge,ht,be),C=new pg(v),S=new _p(O),Et=new ng(O,S),H=new gg(O,S,be,Et),at=new Mg(O,H,S,Et,be),N=new Sg(O,ge,qt),nt=new rg(Vt),st=new N3(v,C,re,ge,Et,nt),mt=new e2(v,Vt),Mt=new O3,et=new H3(re),Pt=new eg(v,C,pt,at,m,l),_t=new Y3(v,at,ge),bt=new n2(O,be,ge,pt),j=new ig(O,re,be),ot=new _g(O,re,be),be.programs=st.programs,v.capabilities=ge,v.extensions=re,v.properties=Vt,v.renderLists=Mt,v.shadowMap=_t,v.state=pt,v.info=be}M!==je&&(E=new vg(M,e.width,e.height,o,s,r));let lt=new o0(v,O);this.xr=lt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let y=re.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=re.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(y){y===void 0||y===ft||(ft=y,this.setSize(St,Ut,!1))},this.getSize=function(y){return y.set(St,Ut)},this.setSize=function(y,U,Z=!0){if(lt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}St=y,Ut=U,e.width=Math.floor(y*ft),e.height=Math.floor(U*ft),Z===!0&&(e.style.width=y+"px",e.style.height=U+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(St*ft,Ut*ft).floor()},this.setDrawingBufferSize=function(y,U,Z){St=y,Ut=U,ft=Z,e.width=Math.floor(y*Z),e.height=Math.floor(U*Z),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,y,U)},this.setEffects=function(y){if(M===je){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let U=0;U<y.length;U++)if(y[U].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ct)},this.getViewport=function(y){return y.copy(Bt)},this.setViewport=function(y,U,Z,W){y.isVector4?Bt.set(y.x,y.y,y.z,y.w):Bt.set(y,U,Z,W),pt.viewport(ct.copy(Bt).multiplyScalar(he()).round())},this.getScissor=function(y){return y.copy(tt)},this.setScissor=function(y,U,Z,W){y.isVector4?tt.set(y.x,y.y,y.z,y.w):tt.set(y,U,Z,W),pt.scissor(gt.copy(tt).multiplyScalar(he()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(y){pt.setScissorTest(rt=y)},this.setOpaqueSort=function(y){G=y},this.setTransparentSort=function(y){Jt=y},this.getClearColor=function(y){return y.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(y=!0,U=!0,Z=!0){let W=0;if(y){let X=!1;if(Y!==null){let yt=Y.texture.format;X=g.has(yt)}if(X){let yt=Y.texture.type,Dt=_.has(yt),vt=Pt.getClearColor(),Ct=Pt.getClearAlpha(),Gt=vt.r,Xt=vt.g,le=vt.b;Dt?(w[0]=Gt,w[1]=Xt,w[2]=le,w[3]=Ct,O.clearBufferuiv(O.COLOR,0,w)):(P[0]=Gt,P[1]=Xt,P[2]=le,P[3]=Ct,O.clearBufferiv(O.COLOR,0,P))}else W|=O.COLOR_BUFFER_BIT}U&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),D=y},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),E!==null&&E.dispose(),Pt.dispose(),Mt.dispose(),et.dispose(),qt.dispose(),Vt.dispose(),C.dispose(),at.dispose(),H.dispose(),Et.dispose(),bt.dispose(),st.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",$0),lt.removeEventListener("sessionend",X0),Pi.stop()};function te(y){y.preventDefault(),Wc("WebGLRenderer: Context Lost."),T=!0}function kt(){Wc("WebGLRenderer: Context Restored."),T=!1;let y=be.autoReset,U=_t.enabled,Z=_t.autoUpdate,W=_t.needsUpdate,X=_t.type;Wt(),be.autoReset=y,_t.enabled=U,_t.autoUpdate=Z,_t.needsUpdate=W,_t.type=X}function At(y){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ee(y){let U=y.target;U.removeEventListener("dispose",ee),Ce(U)}function Ce(y){mn(y),Vt.remove(y)}function mn(y){let U=Vt.get(y).programs;U!==void 0&&(U.forEach(function(Z){st.releaseProgram(Z)}),(y.isShaderMaterial||y.isNodeMaterial)&&st.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,Z,W,X,yt){U===null&&(U=se);let Dt=X.isMesh&&X.matrixWorld.determinantAffine()<0,vt=tf(y,U,Z,W,X);pt.setMaterial(W,Dt);let Ct=Z.index,Gt=1;if(W.wireframe===!0){if(Ct=H.getWireframeAttribute(Z),Ct===void 0)return;Gt=2}let Xt=Z.drawRange,le=Z.attributes.position,Ot=Xt.start*Gt,ae=(Xt.start+Xt.count)*Gt;yt!==null&&(Ot=Math.max(Ot,yt.start*Gt),ae=Math.min(ae,(yt.start+yt.count)*Gt)),Ct!==null?(Ot=Math.max(Ot,0),ae=Math.min(ae,Ct.count)):le!=null&&(Ot=Math.max(Ot,0),ae=Math.min(ae,le.count));let Ae=ae-Ot;if(Ae<0||Ae===1/0)return;Et.setup(X,W,vt,Z,Ct);let xe,_e=j;if(Ct!==null&&(xe=S.get(Ct),_e=ot,_e.setIndex(xe)),X.isMesh)W.wireframe===!0?(pt.setLineWidth(W.wireframeLinewidth*he()),_e.setMode(O.LINES)):_e.setMode(O.TRIANGLES);else if(X.isLine){let Be=W.linewidth;Be===void 0&&(Be=1),pt.setLineWidth(Be*he()),X.isLineSegments?_e.setMode(O.LINES):X.isLineLoop?_e.setMode(O.LINE_LOOP):_e.setMode(O.LINE_STRIP)}else X.isPoints?_e.setMode(O.POINTS):X.isSprite&&_e.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(re.get("WEBGL_multi_draw"))_e.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Be=X._multiDrawStarts,Nt=X._multiDrawCounts,Je=X._multiDrawCount,de=Ct?S.get(Ct).bytesPerElement:1,Ii=Vt.get(W).currentProgram.getUniforms();for(let ze=0;ze<Je;ze++)Ii.setValue(O,"_gl_DrawID",ze),_e.render(Be[ze]/de,Nt[ze])}else if(X.isInstancedMesh)_e.renderInstances(Ot,Ae,X.count);else if(Z.isInstancedBufferGeometry){let Be=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Nt=Math.min(Z.instanceCount,Be);_e.renderInstances(Ot,Ae,Nt)}else _e.render(Ot,Ae)};function W0(y,U,Z,W){D!==null&&y.isNodeMaterial&&D.setObject(W,y),Q===!0&&nt.setState(y,Z,!1),y.transparent===!0&&y.side===dn&&y.forceSinglePass===!1?(y.side=Fe,y.needsUpdate=!0,Zs(y,U,W),y.side=_i,y.needsUpdate=!0,Zs(y,U,W),y.side=dn):Zs(y,U,W)}this.compile=function(y,U,Z=null){Z===null&&(Z=y),D!==null&&D.renderStart(y,U,Z),b=et.get(Z),b.init(U),x.push(b),Z.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),y!==Z&&y.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),ut=this.localClippingEnabled,Q=nt.init(this.clippingPlanes,ut),Q===!0&&nt.setGlobalState(this.clippingPlanes,U),D!==null&&_t.render(b.state.shadowsArray,Z,U);let W=new Set;return y.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let yt=X.material;if(yt)if(Array.isArray(yt))for(let Dt=0;Dt<yt.length;Dt++){let vt=yt[Dt];W0(vt,Z,U,X),W.add(vt)}else W0(yt,Z,U,X),W.add(yt)}),b=x.pop(),D!==null&&D.renderEnd(),W},this.compileAsync=function(y,U,Z=null){let W=this.compile(y,U,Z);return new Promise(X=>{function yt(){if(W.forEach(function(Dt){let Ct=Vt.get(Dt).currentProgram;(Ct===void 0||Ct.isReady())&&W.delete(Dt)}),W.size===0){X(y);return}setTimeout(yt,10)}re.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Nl=null;function jd(y){Nl&&Nl(y)}function $0(){Pi.stop()}function X0(){Pi.start()}let Pi=new qh;Pi.setAnimationLoop(jd),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(y){Nl=y,lt.setAnimationLoop(y),y===null?Pi.stop():Pi.start()},lt.addEventListener("sessionstart",$0),lt.addEventListener("sessionend",X0),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;D!==null&&D.renderStart(y,U);let Z=lt.enabled===!0&&lt.isPresenting===!0,W=E!==null&&(Y===null||Z)&&E.begin(v,Y);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(U),U=lt.getCamera()),y.isScene===!0&&y.onBeforeRender(v,y,U,Y),b=et.get(y,x.length),b.init(U),b.state.textureUnits=qt.getTextureUnits(),x.push(b),it.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?K.setFromArrayCamera(U):V.setFromProjectionMatrix(it,un,U.reversedDepth),ut=this.localClippingEnabled,Q=nt.init(this.clippingPlanes,ut),R=Mt.get(y,f.length),R.init(),f.push(R),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Dt=v.xr.getDepthSensingMesh();Dt!==null&&Ul(Dt,U,-1/0,v.sortObjects)}Ul(y,U,0,v.sortObjects),R.finish(),D!==null&&D.updateLights(b.state.lightsArray),v.sortObjects===!0&&R.sort(G,Jt),oe=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,oe&&Pt.addToRenderList(R,y),this.info.autoReset===!0&&this.info.reset(),Q===!0&&nt.beginShadows();let X=b.state.shadowsArray;if(_t.render(X,y,U),Q===!0&&nt.endShadows(),(W&&E.hasRenderPass())===!1){let Dt=R.opaque,vt=R.transmissive;if(b.setupLights(),U.isArrayCamera){let Ct=U.cameras;if(vt.length>0)for(let Gt=0,Xt=Ct.length;Gt<Xt;Gt++){let le=Ct[Gt];Y0(Dt,vt,y,le)}oe&&Pt.render(y);for(let Gt=0,Xt=Ct.length;Gt<Xt;Gt++){let le=Ct[Gt];q0(R,y,le,le.viewport)}}else vt.length>0&&Y0(Dt,vt,y,U),oe&&Pt.render(y),q0(R,y,U)}Y!==null&&L===0&&(qt.updateMultisampleRenderTarget(Y),qt.updateRenderTargetMipmap(Y)),W&&E.end(v),y.isScene===!0&&y.onAfterRender(v,y,U),Et.resetDefaultState(),$=-1,q=null,x.pop(),x.length>0?(b=x[x.length-1],qt.setTextureUnits(b.state.textureUnits),Q===!0&&nt.setGlobalState(v.clippingPlanes,b.state.camera)):b=null,f.pop(),f.length>0?R=f[f.length-1]:R=null,D!==null&&D.renderEnd()};function Ul(y,U,Z,W){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)Z=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){let Dt=U.isArrayCamera?K:V;if(!y.frustumCulled||y.intersectsFrustum(Dt)){W&&Tt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(it);let vt=at.update(y),Ct=y.material;Ct.visible&&R.push(y,vt,Ct,Z,Tt.z,null,U)}}else if(y.isMesh||y.isLine||y.isPoints){let Dt=U.isArrayCamera?K:V;if(!y.frustumCulled||y.intersectsFrustum(Dt)){let vt=at.update(y),Ct=y.material;if(W&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Tt.copy(y.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Tt.copy(vt.boundingSphere.center)),Tt.applyMatrix4(y.matrixWorld).applyMatrix4(it)),Array.isArray(Ct)){let Gt=vt.groups;for(let Xt=0,le=Gt.length;Xt<le;Xt++){let Ot=Gt[Xt],ae=Ct[Ot.materialIndex];ae&&ae.visible&&R.push(y,vt,ae,Z,Tt.z,Ot,U)}}else Ct.visible&&R.push(y,vt,Ct,Z,Tt.z,null,U)}}}let yt=y.children;for(let Dt=0,vt=yt.length;Dt<vt;Dt++)Ul(yt[Dt],U,Z,W)}function q0(y,U,Z,W){let{opaque:X,transmissive:yt,transparent:Dt}=y;b.setupLightsView(Z),Q===!0&&nt.setGlobalState(v.clippingPlanes,Z),W&&pt.viewport(ct.copy(W)),X.length>0&&aa(X,U,Z),yt.length>0&&aa(yt,U,Z),Dt.length>0&&aa(Dt,U,Z),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Y0(y,U,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[W.id]===void 0){let Ot=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[W.id]=new nn(1,1,{generateMipmaps:!0,type:Ot?wn:je,minFilter:Yi,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let yt=b.state.transmissionRenderTarget[W.id],Dt=W.viewport||ct;yt.setSize(Dt.z*v.transmissionResolutionScale,Dt.w*v.transmissionResolutionScale);let vt=v.getRenderTarget(),Ct=v.getActiveCubeFace(),Gt=v.getActiveMipmapLevel();v.setRenderTarget(yt),v.getClearColor(J),dt=v.getClearAlpha(),dt<1&&v.setClearColor(16777215,.5),v.clear(),oe&&Pt.render(Z);let Xt=v.toneMapping;v.toneMapping=zn;let le=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),b.setupLightsView(W),Q===!0&&nt.setGlobalState(v.clippingPlanes,W),aa(y,Z,W),qt.updateMultisampleRenderTarget(yt),qt.updateRenderTargetMipmap(yt),re.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let ae=0,Ae=U.length;ae<Ae;ae++){let xe=U[ae],{object:_e,geometry:Be,material:Nt,group:Je}=xe;if(Nt.side===dn&&_e.layers.test(W.layers)){let de=Nt.side;Nt.side=Fe,Nt.needsUpdate=!0,J0(_e,Z,W,Be,Nt,Je),Nt.side=de,Nt.needsUpdate=!0,Ot=!0}}Ot===!0&&(qt.updateMultisampleRenderTarget(yt),qt.updateRenderTargetMipmap(yt))}v.setRenderTarget(vt,Ct,Gt),v.setClearColor(J,dt),le!==void 0&&(W.viewport=le),v.toneMapping=Xt}function aa(y,U,Z){let W=U.isScene===!0?U.overrideMaterial:null;for(let X=0,yt=y.length;X<yt;X++){let Dt=y[X],{object:vt,geometry:Ct,group:Gt}=Dt,Xt=Dt.material;Xt.allowOverride===!0&&W!==null&&(Xt=W),vt.layers.test(Z.layers)&&J0(vt,U,Z,Ct,Xt,Gt)}}function J0(y,U,Z,W,X,yt){D!==null&&X.isNodeMaterial&&D.setObject(y,X),y.onBeforeRender(v,U,Z,W,X,yt),y.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),X.onBeforeRender(v,U,Z,W,y,yt),X.transparent===!0&&X.side===dn&&X.forceSinglePass===!1?(X.side=Fe,X.needsUpdate=!0,v.renderBufferDirect(Z,U,W,X,y,yt),X.side=_i,X.needsUpdate=!0,v.renderBufferDirect(Z,U,W,X,y,yt),X.side=dn):v.renderBufferDirect(Z,U,W,X,y,yt),y.onAfterRender(v,U,Z,W,X,yt)}function Z0(y){let U=0;for(let Z of y)Z.texture!==null&&U++;return U}function Zs(y,U,Z){U.isScene!==!0&&(U=se);let W=Vt.get(y),X=b.state.lights,yt=b.state.shadowsArray,Dt=X.state.version,vt=st.getParameters(y,X.state,yt,U,Z,b.state.lightProbeGridArray),Ct=st.getProgramCacheKey(vt),Gt=W.programs;W.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?U.environment:null,W.fog=U.fog;let Xt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;W.envMap=C.get(y.envMap||W.environment,Xt),W.envMapRotation=W.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,Gt===void 0&&(y.addEventListener("dispose",ee),Gt=new Map,W.programs=Gt,W.programVariants=new Map);let le=Gt.get(Ct);if(le!==void 0){if(W.currentProgram===le&&W.lightsStateVersion===Dt)return j0(y,vt),le}else vt.uniforms=st.getUniforms(y),D!==null&&y.isNodeMaterial&&D.build(y,Z,vt),y.onBeforeCompile(vt,v),le=st.acquireProgram(vt,Ct),Gt.set(Ct,le),W.uniforms=vt.uniforms;let Ot=W.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ot.clippingPlanes=nt.uniform),j0(y,vt),W.needsLights=nf(y),W.lightsStateVersion=Dt,W.needsLights&&(Ot.ambientLightColor.value=X.state.ambient,Ot.sunLights.value=X.state.sun,Ot.sunLightShadows.value=X.state.sunShadow,Ot.directionalLights.value=X.state.directional,Ot.directionalLightShadows.value=X.state.directionalShadow,Ot.spotLights.value=X.state.spot,Ot.spotLightShadows.value=X.state.spotShadow,Ot.rectAreaLights.value=X.state.rectArea,Ot.ltc_1.value=X.state.rectAreaLTC1,Ot.ltc_2.value=X.state.rectAreaLTC2,Ot.pointLights.value=X.state.point,Ot.pointLightShadows.value=X.state.pointShadow,Ot.hemisphereLights.value=X.state.hemi,Ot.sunShadowMatrix.value=X.state.sunShadowMatrix,Ot.sunShadowCascade.value=X.state.sunShadowCascade,Ot.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ot.spotLightMatrix.value=X.state.spotLightMatrix,Ot.spotLightMap.value=X.state.spotLightMap,Ot.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Z0(b.state.lightProbeGridArray),W.currentProgram=le,W.uniformsList=null,le}function Qd(y,U,Z,W,X){let yt=Vt.get(y),Dt=yt.currentProgram.id+","+W+","+X,vt=yt.programVariants.get(Dt);return vt===void 0?(vt=Zs(y,U,Z),yt.programVariants.set(Dt,vt)):(yt.currentProgram=vt,yt.uniformsList=null,yt.outputColorSpace=W,yt.toneMapping=X),vt}function K0(y){if(y.uniformsList===null){let U=y.currentProgram.getUniforms();y.uniformsList=Ds.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function j0(y,U){let Z=Vt.get(y);Z.outputColorSpace=U.outputColorSpace,Z.batching=U.batching,Z.batchingColor=U.batchingColor,Z.instancing=U.instancing,Z.instancingColor=U.instancingColor,Z.instancingMorph=U.instancingMorph,Z.skinning=U.skinning,Z.morphTargets=U.morphTargets,Z.morphNormals=U.morphNormals,Z.morphColors=U.morphColors,Z.morphTargetsCount=U.morphTargetsCount,Z.numClippingPlanes=U.numClippingPlanes,Z.numIntersection=U.numClipIntersection,Z.vertexAlphas=U.vertexAlphas,Z.vertexTangents=U.vertexTangents,Z.toneMapping=U.toneMapping}function tf(y,U,Z,W,X){U.isScene!==!0&&(U=se),qt.resetTextureUnits();let yt=U.fog,Dt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?U.environment:null,vt=Y===null?v.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ce.workingColorSpace,Ct=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Gt=C.get(W.envMap||Dt,Ct),Xt=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,le=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ot=!!Z.morphAttributes.position,ae=!!Z.morphAttributes.normal,Ae=!!Z.morphAttributes.color,xe=zn;W.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(xe=v.toneMapping);let _e=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Be=_e!==void 0?_e.length:0,Nt=Vt.get(W),Je=b.state.lights;if(Q===!0&&(ut===!0||y!==q)){let Me=y===q&&W.id===$;nt.setState(W,y,Me)}let de=!1,Ii=!1;W.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Je.state.version||X.isBatchedMesh&&Nt.batching===!1||!X.isBatchedMesh&&Nt.batching===!0||X.isBatchedMesh&&Nt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Nt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Nt.instancing===!1||!X.isInstancedMesh&&Nt.instancing===!0||X.isSkinnedMesh&&Nt.skinning===!1||!X.isSkinnedMesh&&Nt.skinning===!0||X.isInstancedMesh&&Nt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Nt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Nt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Nt.instancingMorph===!1&&X.morphTexture!==null||Nt.envMap!==Gt||W.fog===!0&&Nt.fog!==yt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==nt.numPlanes||Nt.numIntersection!==nt.numIntersection)||Nt.vertexAlphas!==Xt||Nt.vertexTangents!==le||Nt.morphTargets!==Ot||Nt.morphNormals!==ae||Nt.morphColors!==Ae||Nt.morphTargetsCount!==Be||Nt.numLightProbeGrids!==Z0(b.state.lightProbeGridArray)?de=!0:(Nt.outputColorSpace!==vt||Nt.toneMapping!==xe)&&(Ii=!0):(de=!0,Nt.__version=W.version);let ze=Nt.currentProgram;(de===!0||Ii===!0)&&(ze=Ii===!0?Qd(W,U,X,vt,xe):Zs(W,U,X),D&&W.isNodeMaterial&&D.onUpdateProgram(W,ze,Nt));let oa=!1,ai=!1,Li=!1,ue=ze.getUniforms(),Ne=Nt.uniforms;if(pt.useProgram(ze.program)&&(oa=!0,ai=!0,Li=!0),W.id!==$&&($=W.id,ai=!0),oa||q!==y){pt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ue.setValue(O,"projectionMatrix",y.projectionMatrix),ue.setValue(O,"viewMatrix",y.matrixWorldInverse);let Ie=ue.map.cameraPosition;Ie!==void 0&&Ie.setValue(O,zt.setFromMatrixPosition(y.matrixWorld)),ge.logarithmicDepthBuffer&&ue.setValue(O,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ue.setValue(O,"isOrthographic",y.isOrthographicCamera===!0),q!==y&&(q=y,ai=!0,Li=!0)}if(Nt.needsLights&&(Je.state.sunShadowMap.length>0&&ue.setValue(O,"sunShadowMap",Je.state.sunShadowMap,qt),Je.state.directionalShadowMap.length>0&&ue.setValue(O,"directionalShadowMap",Je.state.directionalShadowMap,qt),Je.state.spotShadowMap.length>0&&ue.setValue(O,"spotShadowMap",Je.state.spotShadowMap,qt),Je.state.pointShadowMap.length>0&&ue.setValue(O,"pointShadowMap",Je.state.pointShadowMap,qt)),X.isSkinnedMesh){ue.setOptional(O,X,"bindMatrix"),ue.setOptional(O,X,"bindMatrixInverse");let Me=X.skeleton;Me&&(Me.boneTexture===null&&Me.computeBoneTexture(),ue.setValue(O,"boneTexture",Me.boneTexture,qt))}X.isBatchedMesh&&(ue.setOptional(O,X,"batchingTexture"),ue.setValue(O,"batchingTexture",X._matricesTexture,qt),ue.setOptional(O,X,"batchingIdTexture"),ue.setValue(O,"batchingIdTexture",X._indirectTexture,qt),ue.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&ue.setValue(O,"batchingColorTexture",X._colorsTexture,qt));let gn=Z.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&N.update(X,Z,ze),(ai||Nt.receiveShadow!==X.receiveShadow)&&(Nt.receiveShadow=X.receiveShadow,ue.setValue(O,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&U.environment!==null&&(Ne.envMapIntensity.value=U.environmentIntensity),Ne.dfgLUT!==void 0&&(Ne.dfgLUT.value=s2()),ai){if(ue.setValue(O,"toneMappingExposure",v.toneMappingExposure),Nt.needsLights&&ef(Ne,Li),yt&&W.fog===!0&&mt.refreshFogUniforms(Ne,yt),mt.refreshMaterialUniforms(Ne,W,ft,Ut,b.state.transmissionRenderTarget[y.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Me=A,Ie=0;for(let Cn of b.state.lightProbeGridArray)Cn.texture!==null&&(Me.textures[Ie]=Cn.texture,Me.min[Ie]=Cn.boundingBox.min,Me.max[Ie]=Cn.boundingBox.max,Me.resolution[Ie]=Cn.resolution,Me.intensity[Ie]=Cn.intensity,Ie++);for(let Cn in Me)Me[Cn].length=Ie;Ne.probesSH.value=Me.textures,Ne.probesMin.value=Me.min,Ne.probesMax.value=Me.max,Ne.probesResolution.value=Me.resolution,Ne.probesIntensity.value=Me.intensity}Ds.upload(O,K0(Nt),Ne,qt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ds.upload(O,K0(Nt),Ne,qt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ue.setValue(O,"center",X.center),ue.setValue(O,"modelViewMatrix",X.modelViewMatrix),ue.setValue(O,"normalMatrix",X.normalMatrix),ue.setValue(O,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Me=W.uniformsGroups;for(let Ie=0,Cn=Me.length;Ie<Cn;Ie++){let tu=Me[Ie];bt.update(tu,ze),bt.bind(tu,ze)}}return ze}function ef(y,U){y.ambientLightColor.needsUpdate=U,y.sunLights.needsUpdate=U,y.sunLightShadows.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function nf(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(y,U,Z){let W=Vt.get(y);W.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Vt.get(y.texture).__webglTexture=U,Vt.get(y.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,U){let Z=Vt.get(y);Z.__webglFramebuffer=U,Z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(y,U=0,Z=0){Y=y,z=U,L=Z;let W=null,X=!1,yt=!1;if(y){let vt=Vt.get(y);if(vt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(O.FRAMEBUFFER,vt.__webglFramebuffer),ct.copy(y.viewport),gt.copy(y.scissor),Rt=y.scissorTest,pt.viewport(ct),pt.scissor(gt),pt.setScissorTest(Rt),$=-1;return}else if(vt.__webglFramebuffer===void 0)qt.setupRenderTarget(y);else if(vt.__hasExternalTextures)qt.rebindTextures(y,Vt.get(y.texture).__webglTexture,Vt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Xt=y.depthTexture;if(vt.__boundDepthTexture!==Xt){if(Xt!==null&&Vt.has(Xt)&&(y.width!==Xt.image.width||y.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(y)}}let Ct=y.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(yt=!0);let Gt=Vt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Gt[U])?W=Gt[U][Z]:W=Gt[U],X=!0):y.samples>0&&qt.useMultisampledRTT(y)===!1?W=Vt.get(y).__webglMultisampledFramebuffer:Array.isArray(Gt)?W=Gt[Z]:W=Gt,ct.copy(y.viewport),gt.copy(y.scissor),Rt=y.scissorTest}else ct.copy(Bt).multiplyScalar(ft).round(),gt.copy(tt).multiplyScalar(ft).round(),Rt=rt;if(Z!==0&&(W=I),pt.bindFramebuffer(O.FRAMEBUFFER,W)&&pt.drawBuffers(y,W),pt.viewport(ct),pt.scissor(gt),pt.setScissorTest(Rt),X){let vt=Vt.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,vt.__webglTexture,Z)}else if(yt){let vt=U;for(let Ct=0;Ct<y.textures.length;Ct++){let Gt=Vt.get(y.textures[Ct]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ct,Gt.__webglTexture,Z,vt)}}else if(y!==null&&Z!==0){let vt=Vt.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,vt.__webglTexture,Z)}$=-1};function Q0(y){let U=Vt.get(y);return(U.__readFormat!==y.format||U.__readType!==y.type)&&(U.__readFormat=y.format,U.__readType=y.type,U.__formatReadable=ge.textureFormatReadable(y.format),U.__typeReadable=ge.textureTypeReadable(y.type)),U}this.readRenderTargetPixels=function(y,U,Z,W,X,yt,Dt,vt=0){if(!(y&&y.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Vt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let Gt=pt.getBoundFramebuffer(O.READ_FRAMEBUFFER);pt.bindFramebuffer(O.READ_FRAMEBUFFER,Ct);try{let Xt=y.textures[vt],le=Xt.format,Ot=Xt.type;y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+vt);let ae=Q0(Xt);if(ae.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-W&&Z>=0&&Z<=y.height-X&&O.readPixels(U,Z,W,X,ht.convert(le),ht.convert(Ot),yt)}finally{pt.bindFramebuffer(O.READ_FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(y,U,Z,W,X,yt,Dt,vt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Vt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(U>=0&&U<=y.width-W&&Z>=0&&Z<=y.height-X){let Gt=pt.getBoundFramebuffer(O.READ_FRAMEBUFFER);pt.bindFramebuffer(O.READ_FRAMEBUFFER,Ct);let Xt=y.textures[vt],le=Xt.format,Ot=Xt.type;y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+vt);let ae=Q0(Xt);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ae),O.bufferData(O.PIXEL_PACK_BUFFER,yt.byteLength,O.STREAM_READ),O.readPixels(U,Z,W,X,ht.convert(le),ht.convert(Ot),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(O.READ_FRAMEBUFFER,Gt);let xe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await gh(O,xe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ae),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,yt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ae),O.deleteSync(xe),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,U=null,Z=0){let W=Math.pow(2,-Z),X=Math.floor(y.image.width*W),yt=Math.floor(y.image.height*W),Dt=U!==null?U.x:0,vt=U!==null?U.y:0;qt.setTexture2D(y,0),pt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,Dt,vt,X,yt),pt.unbindTexture()},this.copyTextureToTexture=function(y,U,Z=null,W=null,X=0,yt=0){let Dt,vt,Ct,Gt,Xt,le,Ot,ae,Ae,xe=y.isCompressedTexture?y.mipmaps[yt]:y.image;if(Z!==null)Dt=Z.max.x-Z.min.x,vt=Z.max.y-Z.min.y,Ct=Z.isBox3?Z.max.z-Z.min.z:1,Gt=Z.min.x,Xt=Z.min.y,le=Z.isBox3?Z.min.z:0;else{let ue=Math.pow(2,-X);Dt=Math.floor(y.width*ue),vt=Math.floor(y.height*ue),y.isDataArrayTexture?Ct=xe.depth:y.isData3DTexture?Ct=Math.floor(xe.depth*ue):Ct=1,Gt=0,Xt=0,le=0}W!==null?(Ot=W.x,ae=W.y,Ae=W.z):(Ot=0,ae=0,Ae=0);let _e=ht.convert(U.format),Be=ht.convert(U.type),Nt;U.isData3DTexture?(qt.setTexture3D(U,0),Nt=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(qt.setTexture2DArray(U,0),Nt=O.TEXTURE_2D_ARRAY):(qt.setTexture2D(U,0),Nt=O.TEXTURE_2D),pt.activeTexture(O.TEXTURE0),pt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),pt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),pt.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let Je=pt.getParameter(O.UNPACK_ROW_LENGTH),de=pt.getParameter(O.UNPACK_IMAGE_HEIGHT),Ii=pt.getParameter(O.UNPACK_SKIP_PIXELS),ze=pt.getParameter(O.UNPACK_SKIP_ROWS),oa=pt.getParameter(O.UNPACK_SKIP_IMAGES);pt.pixelStorei(O.UNPACK_ROW_LENGTH,xe.width),pt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,xe.height),pt.pixelStorei(O.UNPACK_SKIP_PIXELS,Gt),pt.pixelStorei(O.UNPACK_SKIP_ROWS,Xt),pt.pixelStorei(O.UNPACK_SKIP_IMAGES,le);let ai=y.isDataArrayTexture||y.isData3DTexture,Li=U.isDataArrayTexture||U.isData3DTexture;if(y.isDepthTexture){let ue=Vt.get(y),Ne=Vt.get(U),gn=Vt.get(ue.__renderTarget),Me=Vt.get(Ne.__renderTarget);pt.bindFramebuffer(O.READ_FRAMEBUFFER,gn.__webglFramebuffer),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Ie=0;Ie<Ct;Ie++)ai&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Vt.get(y).__webglTexture,X,le+Ie),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Vt.get(U).__webglTexture,yt,Ae+Ie)),O.blitFramebuffer(Gt,Xt,Gt+Dt,Xt+vt,Ot,ae,Ot+Dt,ae+vt,O.DEPTH_BUFFER_BIT,O.NEAREST);pt.bindFramebuffer(O.READ_FRAMEBUFFER,null),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||y.isRenderTargetTexture||Vt.has(y)){let ue=Vt.get(y),Ne=Vt.get(U);pt.bindFramebuffer(O.READ_FRAMEBUFFER,F),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let gn=0;gn<Ct;gn++)ai?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ue.__webglTexture,X,le+gn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ue.__webglTexture,X),Li?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.__webglTexture,yt,Ae+gn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ne.__webglTexture,yt),X!==0?O.blitFramebuffer(Gt,Xt,Gt+Dt,Xt+vt,Ot,ae,Ot+Dt,ae+vt,O.COLOR_BUFFER_BIT,O.NEAREST):Li?O.copyTexSubImage3D(Nt,yt,Ot,ae,Ae+gn,Gt,Xt,Dt,vt):O.copyTexSubImage2D(Nt,yt,Ot,ae,Gt,Xt,Dt,vt);pt.bindFramebuffer(O.READ_FRAMEBUFFER,null),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Li?y.isDataTexture||y.isData3DTexture?O.texSubImage3D(Nt,yt,Ot,ae,Ae,Dt,vt,Ct,_e,Be,xe.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Nt,yt,Ot,ae,Ae,xe.width,xe.height,Ct,_e,xe.data):O.texSubImage3D(Nt,yt,Ot,ae,Ae,Dt,vt,Ct,_e,Be,xe):y.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,yt,Ot,ae,Dt,vt,_e,Be,xe.data):y.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,yt,Ot,ae,xe.width,xe.height,_e,xe.data):O.texSubImage2D(O.TEXTURE_2D,yt,Ot,ae,Dt,vt,_e,Be,xe);pt.pixelStorei(O.UNPACK_ROW_LENGTH,Je),pt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,de),pt.pixelStorei(O.UNPACK_SKIP_PIXELS,Ii),pt.pixelStorei(O.UNPACK_SKIP_ROWS,ze),pt.pixelStorei(O.UNPACK_SKIP_IMAGES,oa),yt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Nt),pt.unbindTexture()},this.initRenderTarget=function(y){Vt.get(y).__webglFramebuffer===void 0&&qt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?qt.setTextureCube(y,0):y.isData3DTexture?qt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?qt.setTexture2DArray(y,0):qt.setTexture2D(y,0),pt.unbindTexture()},this.resetState=function(){z=0,L=0,Y=null,pt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var fl=class extends zi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new sn;t.deleteAttribute("uv");let e=new $e({side:Fe}),i=new $e,s=new Wi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new me(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ki(t,i,6),o=new We;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new me(t,Os(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new me(t,Os(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new me(t,Os(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new me(t,Os(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let h=new me(t,Os(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let p=new me(t,Os(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Os(n){return new Rr({color:0,emissive:16777215,emissiveIntensity:n})}var Qt=(n=>()=>(n=Math.imul(n^n>>>15,2246822519)+1013904223|0,(n>>>0)/4294967296))(7);function sd(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t;let s=i.getContext("2d");e(s,n,t);let r=new Gi(i);return r.wrapS=r.wrapT=_s,r.anisotropy=8,r}var a2=()=>sd(1024,1024,(n,t,e)=>{n.fillStyle="#808080",n.fillRect(0,0,t,e);for(let i=0;i<2600;i++){let s=6+Qt()*70,r=Qt()*t,a=Qt()*e,o=Qt()>.5?255:0,l=n.createRadialGradient(r,a,0,r,a,s);l.addColorStop(0,`rgba(${o},${o},${o},${.03+Qt()*.06})`),l.addColorStop(1,`rgba(${o},${o},${o},0)`),n.fillStyle=l,n.save(),n.translate(r,a),n.rotate(0),n.scale(1,.35),n.translate(-r,-a),n.fillRect(r-s,a-s,2*s,2*s),n.restore();for(let[c,u]of[[t,0],[-t,0],[0,e],[0,-e]])r+c<-80||r+c>t+80||a+u<-80||a+u>e+80||(n.save(),n.translate(c,u),n.fillStyle=l,n.translate(r,a),n.rotate(0),n.scale(1,.35),n.translate(-r,-a),n.fillRect(r-s,a-s,2*s,2*s),n.restore())}for(let i=0;i<9e3;i++)n.fillStyle=`rgba(${Qt()>.5?255:0},0,0,${Qt()*.05})`,n.fillRect(Qt()*t,Qt()*e,1+Qt()*2,1)});function o2(n,t={}){let i=document.createElement("canvas");i.width=i.height=512;let s=i.getContext("2d"),r="#0d3590";s.fillStyle="#f2f5f4",s.fillRect(0,0,512,512);for(let l=0;l<60;l++)s.fillStyle=`rgba(120,150,170,${Qt()*.05})`,s.beginPath(),s.arc(Qt()*512,Qt()*512,Qt()*60,0,7),s.fill();let a=(l,c,u,d,h)=>{s.strokeStyle=r,s.lineWidth=h,s.globalAlpha=.92,s.beginPath(),s.moveTo(l,c);let p=10;for(let m=1;m<=p;m++)s.lineTo(l+(u-l)*m/p+(c!=d?(Qt()-.5)*2.4:0),c+(d-c)*m/p+(c==d?(Qt()-.5)*2.4:0));s.stroke(),s.globalAlpha=1};if(a(t.l?34:0,40,t.r?478:512,40,20),a(t.l?62:0,68,t.r?450:512,68,5),a(t.l?34:0,472,t.r?478:512,472,20),a(t.l?62:0,444,t.r?450:512,444,5),t.l&&(a(42,32,42,480,20),a(70,66,70,446,5)),t.r&&(a(470,32,470,480,20),a(442,66,442,446,5)),s.fillStyle=r,s.font='800 350px "Bodoni Moda Variable"',s.textAlign="center",n===":")for(let l of[205,325])s.beginPath(),s.arc(512/2,l,31,0,7),s.fill();else{let l=s.measureText(n);s.fillText(n,512/2,512/2+(l.actualBoundingBoxAscent-l.actualBoundingBoxDescent)/2)}s.globalCompositeOperation="source-atop";for(let l=0;l<40;l++)s.fillStyle=`rgba(255,255,255,${Qt()*.1})`,s.beginPath(),s.ellipse(Qt()*512,Qt()*512,Qt()*50,Qt()*12,Qt()*3,0,7),s.fill();let o=new Gi(i);return o.colorSpace=Ve,o.anisotropy=8,o}function rd(n,t){let e=new ul({canvas:n,antialias:!0,preserveDrawingBuffer:!0});e.shadowMap.enabled=!0,e.shadowMap.type=$i,e.toneMapping=Or;let i=new zi,s=new He(24,1,.1,100),r=new Ns(e);i.environment=r.fromScene(new fl,.04).texture;let a=a2();a.repeat.set(3.2,2.2);let o=new $e({color:"#eef0ee",roughness:.96,bumpMap:a,bumpScale:5}),l={x:2.15,y:.1,w:2.3,h:3.5},c,u=new vn,d=new vn,h=new vn;i.add(u,d,h);{let tt=new bs;tt.moveTo(-36,-36),tt.lineTo(36,-36),tt.lineTo(36,24),tt.lineTo(-36,24),tt.closePath();let rt=new Vi,V=l.w/2,K=l.h/2;rt.moveTo(-V,-K),rt.lineTo(-V,K),rt.lineTo(V,K),rt.lineTo(V,-K),rt.closePath(),tt.holes.push(rt);let Q=new Cr(tt,{depth:.5,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:4});Q.translate(0,0,-.5);let ut=Q.attributes.uv;for(let it=0;it<ut.count;it++)ut.setXY(it,ut.getX(it)/9,ut.getY(it)/9);c=new me(Q,o),c.receiveShadow=c.castShadow=!0,u.add(c)}let p=new $e({color:"#f4f4f0",roughness:.6}),m=new me(new fi(l.w,l.h),new ws({color:"#1a2428",roughness:.12,metalness:.1,envMapIntensity:.6}));m.position.z=-.44,m.receiveShadow=!0,u.add(m);for(let[tt,rt,V,K]of[[0,0,.08,l.h],[-l.w/2+.05,0,.1,l.h],[l.w/2-.05,0,.1,l.h],[0,.5,l.w,.07],[0,l.h/2-.05,l.w,.1],[0,-l.h/2+.05,l.w,.1]]){let Q=new me(new sn(V,K,.07),p);Q.position.set(tt,rt,-.4),Q.castShadow=Q.receiveShadow=!0,u.add(Q)}let M=new me(new sn(l.w+.34,.1,.42),new $e({color:"#dfe3e1",roughness:.7}));M.position.set(0,-l.h/2-.05,-.02),M.castShadow=M.receiveShadow=!0,u.add(M);let g=58,_=l.h/g*1.02,w=sd(512,64,(tt,rt,V)=>{tt.fillStyle="#fff",tt.fillRect(0,0,rt,V);for(let K=0;K<240;K++)tt.fillStyle=`rgba(20,50,35,${Qt()*.14})`,tt.fillRect(Qt()*rt,Qt()*V,40+Qt()*300,1);for(let K=0;K<16;K++)tt.fillStyle=`rgba(235,240,225,${Qt()*.25})`,tt.fillRect(Qt()*rt,Qt()*V,4+Qt()*26,1.5)});w.colorSpace=Ve;let P=new bn(_*.5,_*.5,l.w-.1,10,1,!1,-Math.PI/2,Math.PI);P.rotateZ(Math.PI/2),P.scale(1,1,.62);let A=new $e({color:"#2c7a55",roughness:.5,map:w,side:dn}),R=new ki(P,A,g);R.castShadow=R.receiveShadow=!0,u.add(R);for(let tt=0;tt<g;tt++){let rt=.86+Qt()*.26;R.setColorAt(tt,new Zt(rt,rt,rt))}let b=new me(new bn(1,1,l.w-.1,40,1),A);b.rotation.z=Math.PI/2,b.castShadow=b.receiveShadow=!0,u.add(b);let f=new $e({color:"#e9e6da",roughness:1}),x=[-.62,.62].map(tt=>{let rt=new me(new bn(.013,.013,1,8),f);return rt.position.x=tt,rt.castShadow=!0,u.add(rt),rt});u.position.set(l.x,l.y,0);let E=new $e({color:"#20262a",roughness:.55,metalness:.5}),v=new $e({color:"#f6f2dc",roughness:.35,transparent:!0,opacity:.75,emissive:"#ffd98a",emissiveIntensity:0});{let tt=(rt,V,K,Q,ut)=>{let it=new me(rt,V);return it.position.set(K,Q,ut),it.castShadow=V!==v,h.add(it),it};tt(new sn(.09,.3,.03),E,0,.1,.02),tt(new bn(.012,.012,.26,8),E,0,.16,.14).rotation.x=Math.PI/2,tt(new bn(.1,.07,.24,4),v,0,-.03,.27).rotation.y=Math.PI/4,tt(new Mr(.15,.11,4),E,0,.145,.27).rotation.y=Math.PI/4,tt(new bn(.075,.055,.03,4),E,0,-.16,.27).rotation.y=Math.PI/4}let T=new Wi("#ffc873",0,4.5,1.8);T.position.set(0,0,.34),h.add(T);let D=new Ur("#fff6e4",4);D.castShadow=!0,D.shadow.mapSize.set(2048,2048),Object.assign(D.shadow.camera,{left:-7,right:7,top:6,bottom:-6,near:1,far:30}),D.shadow.bias=-4e-4,D.shadow.normalBias=.02,i.add(D,D.target);let I=new Ir("#bcd6ea","#cfc9bb",.6);i.add(I);let F=document.createElement("canvas");F.width=F.height=1024;let B=F.getContext("2d"),z=new Gi(F),L=new me(new fi(1,1),new vs({map:z,transparent:!0,depthWrite:!1,toneMapped:!1,blending:Fr,premultipliedAlpha:!0}));L.position.z=.036,L.renderOrder=2,i.add(L);let Y=Array.from({length:330},()=>{let tt=Qt()*6.28,rt=Math.pow(Qt(),.7);return[.5+Math.cos(tt)*rt*.43,.5+Math.sin(tt)*rt*.4,.02+Qt()*.05,Qt()*3.14]}),$=Array.from({length:150},()=>{let tt=Qt()*6.28,rt=Math.pow(Qt(),.6);return[.5+Math.cos(tt)*rt*.4,.5+Math.sin(tt)*rt*.37,10+Qt()*15,.45+Qt()*.5]}),q={dx:3,dy:0,k:1.05},ct="";function gt(){let tt=q.dx.toFixed(2)+q.dy.toFixed(2)+J;if(tt===ct)return;ct=tt;let rt=1024;if(B.globalCompositeOperation="source-over",B.fillStyle="#fff",B.fillRect(0,0,rt,rt),J){z.needsUpdate=!0;return}B.filter="blur(7px)",B.fillStyle="rgba(78,98,128,.34)";for(let[Q,ut,it,zt]of Y)B.beginPath(),B.ellipse(Q*rt,ut*rt,it*rt,it*rt*.42,zt,0,7),B.fill();B.filter="blur(1.6px)";let V=gt.c||(gt.c=document.createElement("canvas"));V.width=V.height=64;let K=V.getContext("2d");K.clearRect(0,0,64,64),K.fillStyle="#fff",K.beginPath(),K.arc(32,32,24,0,7),K.fill(),K.globalCompositeOperation="destination-out",K.beginPath(),K.arc(32-q.dx*24,32+q.dy*24*1,q.k*24,0,7),K.fill();for(let[Q,ut,it,zt]of $)B.globalAlpha=zt,B.drawImage(V,Q*rt-it*1.33,ut*rt-it*1.33,it*2.66,it*2.66);B.globalAlpha=1,B.globalCompositeOperation="source-over",B.filter="none",z.needsUpdate=!0}let Rt=0,J=!1,dt=!0,St=!1,Ut=0,ft=new pe;function G(tt){d.clear();let rt=tt.length;[...tt].forEach((V,K)=>{let Q=o2(V,{l:K==0,r:K==rt-1}),ut=new sn(.78,.78,.05),it=new $e({color:"#d9d3c6",roughness:.9}),zt=new ws({map:Q,roughness:.5,clearcoat:.35,clearcoatRoughness:.25,envMapIntensity:.18}),Tt=new me(ut,[it,it,it,it,zt,it]);Tt.position.set((K-(rt-1)/2)*.797,(Qt()-.5)*.008,.03),Tt.rotation.z=(Qt()-.5)*.008,Tt.rotation.y=(Qt()-.5)*.012,Tt.castShadow=Tt.receiveShadow=!0,d.add(Tt)})}function Jt(){let tt=J?1:Math.pow(Rt,1.15)*.97,rt=Math.max(2,Math.round(tt*g));for(let it=0;it<g;it++){let zt=l.h/2-.03-(it+.5)*(l.h-.02)/g;ft.makeTranslation(0,it<rt?zt:99,-.2),R.setMatrixAt(it,ft)}R.instanceMatrix.needsUpdate=!0;let V=1-rt/g,K=.035+.15*Math.sqrt(V);b.scale.set(K,1,K),b.position.set(0,l.h/2-rt*(l.h-.02)/g-(rt<g?K*.4:0),-.18+K*.3),b.visible=rt<g,x.forEach(it=>{let zt=l.h/2,Tt=rt<g?b.position.y-K:-l.h/2;it.scale.y=zt-Tt,it.position.y=(zt+Tt)/2,it.position.z=-.2+.056+0});let Q=J?0:Math.pow(1-Rt,.62);D.intensity=3.5*Q,D.color.set("#fff6e4").lerp(new Zt("#b9cbe6"),Math.pow(Rt,5)*.8),e.toneMappingExposure=1+.2*Q,I.intensity=.06+.8*Math.pow(Q,.8)+(J?.62:0),I.color.set(J?"#2346a8":"#bcd6ea"),I.groundColor.set(J?"#141d3c":"#cfc9bb"),i.environmentIntensity=J?.05:.05+.2*Q;let ut=dt&&(J||Rt>.985);T.intensity=ut?3.2:0,v.emissiveIntensity=ut?2.6:0,D.position.set(-7.2,6.6,4.6),gt(),e.render(i,s)}function Bt(tt,rt,V){if(e.setPixelRatio(V),e.setSize(tt,rt,!1),s.aspect=tt/rt,St=tt/rt<.85,St){L.scale.set(3.4,2.6,1),L.position.set(-.9,-.2,.036),d.position.set(0,2.45,0),d.scale.setScalar(.78),u.scale.setScalar(.72),u.position.set(.35,.25,0),h.position.set(-1.05,1.35,0),h.scale.setScalar(1),s.position.set(0,-.35,0);let Q=1.78/s.aspect;t&&(u.scale.setScalar(.43),u.position.set(.5,1.1,0),h.position.set(-.8,1.45,0),L.scale.set(2.1,1.5,1),L.position.set(-.85,.55,.036)),s.position.y=3.5-Q,s.position.z=Q/Math.tan(12*Math.PI/180)}else{d.position.set(-1.62,1.05,0),d.scale.setScalar(1),L.scale.set(4.6,3.4,1),L.position.set(.95,-1.35,.036),u.scale.setScalar(1),u.position.set(2.3,.05,0),h.position.set(.76,1.05,0),h.scale.setScalar(1.15);let K=Math.max(2.28,4.05/s.aspect);s.position.set(0,0,K/Math.tan(12*Math.PI/180))}s.updateProjectionMatrix(),Jt()}return{size:Bt,draw:Jt,setDigits:G,set(tt,rt,V){Rt=tt,J=rt,V&&(q=V),Jt()},lamp(tt){dt=tt,Jt()},get lampOn(){return dt},lampAt(){let tt=new k;return h.getWorldPosition(tt),tt.project(s),[(tt.x+1)/2,(1-tt.y)/2]}}}var _d=173.1446326846693,fn=14959787069098932e-8;var Pe=.017453292519943295,ad=.26179938779914946,xl=57.29577951308232,xd=3.819718634205488;var l2=365.24217,od=new Date("2000-01-01T12:00:00Z"),ei=2*Math.PI,Mi=3600*(180/Math.PI),zs=484813681109536e-20,Sd=10800*60,c2=2*Sd,ld=7292115e-11,u2=Sd/Math.PI,F4=-.17-5*Math.log10(u2);var h2=24*3600,O4=h2*1e3;var d2=695700,B4=d2/fn,Ml=.996647180302104,f2=Ml*Ml,yl=6378.1366,p2=yl/fn,z4=yl*Ml,m2=6371,g2=88,k4=m2+g2,_2=1738.1,G4=_2/fn;var x2=1736,V4=x2/fn,H4=34/60,w0=81.30056,T0=.0002959122082855911;var S2=8887692390113509e-25;var u0=2825345909524226e-22,h0=8459715185680659e-23,d0=1292024916781969e-23,f0=1524358900784276e-23;var W4=S2/w0;function vl(n){if(n!==!0&&n!==!1)throw console.trace(),`Value is not boolean: ${n}`;return n}function qe(n){if(!Number.isFinite(n))throw console.trace(),`Value is not a finite number: ${n}`;return n}function Bs(n){return n-Math.floor(n)}var Kt;(function(n){n.Sun="Sun",n.Moon="Moon",n.Mercury="Mercury",n.Venus="Venus",n.Earth="Earth",n.Mars="Mars",n.Jupiter="Jupiter",n.Saturn="Saturn",n.Uranus="Uranus",n.Neptune="Neptune",n.Pluto="Pluto",n.SSB="SSB",n.EMB="EMB",n.Star1="Star1",n.Star2="Star2",n.Star3="Star3",n.Star4="Star4",n.Star5="Star5",n.Star6="Star6",n.Star7="Star7",n.Star8="Star8"})(Kt||(Kt={}));var M2=[Kt.Star1,Kt.Star2,Kt.Star3,Kt.Star4,Kt.Star5,Kt.Star6,Kt.Star7,Kt.Star8],y2=[{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0}];function v2(n){let t=M2.indexOf(n);return t>=0?y2[t]:null}function C0(n){let t=v2(n);return t&&t.dist>0?t:null}var Wn;(function(n){n[n.From2000=0]="From2000",n[n.Into2000=1]="Into2000"})(Wn||(Wn={}));var yi={Mercury:[[[[4.40250710144,0,0],[.40989414977,1.48302034195,26087.9031415742],[.050462942,4.47785489551,52175.8062831484],[.00855346844,1.16520322459,78263.70942472259],[.00165590362,4.11969163423,104351.61256629678],[.00034561897,.77930768443,130439.51570787099],[7583476e-11,3.71348404924,156527.41884944518]],[[26087.90313685529,0,0],[.01131199811,6.21874197797,26087.9031415742],[.00292242298,3.04449355541,52175.8062831484],[.00075775081,6.08568821653,78263.70942472259],[.00019676525,2.80965111777,104351.61256629678]]],[[[.11737528961,1.98357498767,26087.9031415742],[.02388076996,5.03738959686,52175.8062831484],[.01222839532,3.14159265359,0],[.0054325181,1.79644363964,78263.70942472259],[.0012977877,4.83232503958,104351.61256629678],[.00031866927,1.58088495658,130439.51570787099],[7963301e-11,4.60972126127,156527.41884944518]],[[.00274646065,3.95008450011,26087.9031415742],[.00099737713,3.14159265359,0]]],[[[.39528271651,0,0],[.07834131818,6.19233722598,26087.9031415742],[.00795525558,2.95989690104,52175.8062831484],[.00121281764,6.01064153797,78263.70942472259],[.00021921969,2.77820093972,104351.61256629678],[4354065e-11,5.82894543774,130439.51570787099]],[[.0021734774,4.65617158665,26087.9031415742],[.00044141826,1.42385544001,52175.8062831484]]]],Venus:[[[[3.17614666774,0,0],[.01353968419,5.59313319619,10213.285546211],[.00089891645,5.30650047764,20426.571092422],[5477194e-11,4.41630661466,7860.4193924392],[3455741e-11,2.6996444782,11790.6290886588],[2372061e-11,2.99377542079,3930.2096962196],[1317168e-11,5.18668228402,26.2983197998],[1664146e-11,4.25018630147,1577.3435424478],[1438387e-11,4.15745084182,9683.5945811164],[1200521e-11,6.15357116043,30639.856638633]],[[10213.28554621638,0,0],[.00095617813,2.4640651111,10213.285546211],[7787201e-11,.6247848222,20426.571092422]]],[[[.05923638472,.26702775812,10213.285546211],[.00040107978,1.14737178112,20426.571092422],[.00032814918,3.14159265359,0]],[[.00287821243,1.88964962838,10213.285546211]]],[[[.72334820891,0,0],[.00489824182,4.02151831717,10213.285546211],[1658058e-11,4.90206728031,20426.571092422],[1378043e-11,1.12846591367,11790.6290886588],[1632096e-11,2.84548795207,7860.4193924392],[498395e-11,2.58682193892,9683.5945811164],[221985e-11,2.01346696541,19367.1891622328],[237454e-11,2.55136053886,15720.8387848784]],[[.00034551041,.89198706276,10213.285546211]]]],Earth:[[[[1.75347045673,0,0],[.03341656453,4.66925680415,6283.0758499914],[.00034894275,4.62610242189,12566.1516999828],[3417572e-11,2.82886579754,3.523118349],[3497056e-11,2.74411783405,5753.3848848968],[3135899e-11,3.62767041756,77713.7714681205],[2676218e-11,4.41808345438,7860.4193924392],[2342691e-11,6.13516214446,3930.2096962196],[1273165e-11,2.03709657878,529.6909650946],[1324294e-11,.74246341673,11506.7697697936],[901854e-11,2.04505446477,26.2983197998],[1199167e-11,1.10962946234,1577.3435424478],[857223e-11,3.50849152283,398.1490034082],[779786e-11,1.17882681962,5223.6939198022],[99025e-10,5.23268072088,5884.9268465832],[753141e-11,2.53339052847,5507.5532386674],[505267e-11,4.58292599973,18849.2275499742],[492392e-11,4.20505711826,775.522611324],[356672e-11,2.91954114478,.0673103028],[284125e-11,1.89869240932,796.2980068164],[242879e-11,.34481445893,5486.777843175],[317087e-11,5.84901948512,11790.6290886588],[271112e-11,.31486255375,10977.078804699],[206217e-11,4.80646631478,2544.3144198834],[205478e-11,1.86953770281,5573.1428014331],[202318e-11,2.45767790232,6069.7767545534],[126225e-11,1.08295459501,20.7753954924],[155516e-11,.83306084617,213.299095438]],[[6283.0758499914,0,0],[.00206058863,2.67823455808,6283.0758499914],[4303419e-11,2.63512233481,12566.1516999828]],[[8721859e-11,1.07253635559,6283.0758499914]]],[[],[[.00227777722,3.4137662053,6283.0758499914],[3805678e-11,3.37063423795,12566.1516999828]]],[[[1.00013988784,0,0],[.01670699632,3.09846350258,6283.0758499914],[.00013956024,3.05524609456,12566.1516999828],[308372e-10,5.19846674381,77713.7714681205],[1628463e-11,1.17387558054,5753.3848848968],[1575572e-11,2.84685214877,7860.4193924392],[924799e-11,5.45292236722,11506.7697697936],[542439e-11,4.56409151453,3930.2096962196],[47211e-10,3.66100022149,5884.9268465832],[85831e-11,1.27079125277,161000.6857376741],[57056e-11,2.01374292245,83996.84731811189],[55736e-11,5.2415979917,71430.69561812909],[174844e-11,3.01193636733,18849.2275499742],[243181e-11,4.2734953079,11790.6290886588]],[[.00103018607,1.10748968172,6283.0758499914],[1721238e-11,1.06442300386,12566.1516999828]],[[4359385e-11,5.78455133808,6283.0758499914]]]],Mars:[[[[6.20347711581,0,0],[.18656368093,5.0503710027,3340.6124266998],[.01108216816,5.40099836344,6681.2248533996],[.00091798406,5.75478744667,10021.8372800994],[.00027744987,5.97049513147,3.523118349],[.00010610235,2.93958560338,2281.2304965106],[.00012315897,.84956094002,2810.9214616052],[8926784e-11,4.15697846427,.0172536522],[8715691e-11,6.11005153139,13362.4497067992],[6797556e-11,.36462229657,398.1490034082],[7774872e-11,3.33968761376,5621.8429232104],[3575078e-11,1.6618650571,2544.3144198834],[4161108e-11,.22814971327,2942.4634232916],[3075252e-11,.85696614132,191.4482661116],[2628117e-11,.64806124465,3337.0893083508],[2937546e-11,6.07893711402,.0673103028],[2389414e-11,5.03896442664,796.2980068164],[2579844e-11,.02996736156,3344.1355450488],[1528141e-11,1.14979301996,6151.533888305],[1798806e-11,.65634057445,529.6909650946],[1264357e-11,3.62275122593,5092.1519581158],[1286228e-11,3.06796065034,2146.1654164752],[1546404e-11,2.91579701718,1751.539531416],[1024902e-11,3.69334099279,8962.4553499102],[891566e-11,.18293837498,16703.062133499],[858759e-11,2.4009381194,2914.0142358238],[832715e-11,2.46418619474,3340.5951730476],[83272e-10,4.49495782139,3340.629680352],[712902e-11,3.66335473479,1059.3819301892],[748723e-11,3.82248614017,155.4203994342],[723861e-11,.67497311481,3738.761430108],[635548e-11,2.92182225127,8432.7643848156],[655162e-11,.48864064125,3127.3133312618],[550474e-11,3.81001042328,.9803210682],[55275e-10,4.47479317037,1748.016413067],[425966e-11,.55364317304,6283.0758499914],[415131e-11,.49662285038,213.299095438],[472167e-11,3.62547124025,1194.4470102246],[306551e-11,.38052848348,6684.7479717486],[312141e-11,.99853944405,6677.7017350506],[293198e-11,4.22131299634,20.7753954924],[302375e-11,4.48618007156,3532.0606928114],[274027e-11,.54222167059,3340.545116397],[281079e-11,5.88163521788,1349.8674096588],[231183e-11,1.28242156993,3870.3033917944],[283602e-11,5.7688543494,3149.1641605882],[236117e-11,5.75503217933,3333.498879699],[274033e-11,.13372524985,3340.6797370026],[299395e-11,2.78323740866,6254.6266625236]],[[3340.61242700512,0,0],[.01457554523,3.60433733236,3340.6124266998],[.00168414711,3.92318567804,6681.2248533996],[.00020622975,4.26108844583,10021.8372800994],[3452392e-11,4.7321039319,3.523118349],[2586332e-11,4.60670058555,13362.4497067992],[841535e-11,4.45864030426,2281.2304965106]],[[.00058152577,2.04961712429,3340.6124266998],[.00013459579,2.45738706163,6681.2248533996]]],[[[.03197134986,3.76832042431,3340.6124266998],[.00298033234,4.10616996305,6681.2248533996],[.00289104742,0,0],[.00031365539,4.4465105309,10021.8372800994],[34841e-9,4.7881254926,13362.4497067992]],[[.00217310991,6.04472194776,3340.6124266998],[.00020976948,3.14159265359,0],[.00012834709,1.60810667915,6681.2248533996]]],[[[1.53033488271,0,0],[.1418495316,3.47971283528,3340.6124266998],[.00660776362,3.81783443019,6681.2248533996],[.00046179117,4.15595316782,10021.8372800994],[8109733e-11,5.55958416318,2810.9214616052],[7485318e-11,1.77239078402,5621.8429232104],[5523191e-11,1.3643630377,2281.2304965106],[382516e-10,4.49407183687,13362.4497067992],[2306537e-11,.09081579001,2544.3144198834],[1999396e-11,5.36059617709,3337.0893083508],[2484394e-11,4.9254563992,2942.4634232916],[1960195e-11,4.74249437639,3344.1355450488],[1167119e-11,2.11260868341,5092.1519581158],[1102816e-11,5.00908403998,398.1490034082],[899066e-11,4.40791133207,529.6909650946],[992252e-11,5.83861961952,6151.533888305],[807354e-11,2.10217065501,1059.3819301892],[797915e-11,3.44839203899,796.2980068164],[740975e-11,1.49906336885,2146.1654164752]],[[.01107433345,2.03250524857,3340.6124266998],[.00103175887,2.37071847807,6681.2248533996],[128772e-9,0,0],[.0001081588,2.70888095665,10021.8372800994]],[[.00044242249,.47930604954,3340.6124266998],[8138042e-11,.86998389204,6681.2248533996]]]],Jupiter:[[[[.59954691494,0,0],[.09695898719,5.06191793158,529.6909650946],[.00573610142,1.44406205629,7.1135470008],[.00306389205,5.41734730184,1059.3819301892],[.00097178296,4.14264726552,632.7837393132],[.00072903078,3.64042916389,522.5774180938],[.00064263975,3.41145165351,103.0927742186],[.00039806064,2.29376740788,419.4846438752],[.00038857767,1.27231755835,316.3918696566],[.00027964629,1.7845459182,536.8045120954],[.0001358973,5.7748104079,1589.0728952838],[8246349e-11,3.5822792584,206.1855484372],[8768704e-11,3.63000308199,949.1756089698],[7368042e-11,5.0810119427,735.8765135318],[626315e-10,.02497628807,213.299095438],[6114062e-11,4.51319998626,1162.4747044078],[4905396e-11,1.32084470588,110.2063212194],[5305285e-11,1.30671216791,14.2270940016],[5305441e-11,4.18625634012,1052.2683831884],[4647248e-11,4.69958103684,3.9321532631],[3045023e-11,4.31676431084,426.598190876],[2609999e-11,1.56667394063,846.0828347512],[2028191e-11,1.06376530715,3.1813937377],[1764763e-11,2.14148655117,1066.49547719],[1722972e-11,3.88036268267,1265.5674786264],[1920945e-11,.97168196472,639.897286314],[1633223e-11,3.58201833555,515.463871093],[1431999e-11,4.29685556046,625.6701923124],[973272e-11,4.09764549134,95.9792272178]],[[529.69096508814,0,0],[.00489503243,4.2208293947,529.6909650946],[.00228917222,6.02646855621,7.1135470008],[.00030099479,4.54540782858,1059.3819301892],[.0002072092,5.45943156902,522.5774180938],[.00012103653,.16994816098,536.8045120954],[6067987e-11,4.42422292017,103.0927742186],[5433968e-11,3.98480737746,419.4846438752],[4237744e-11,5.89008707199,14.2270940016]],[[.00047233601,4.32148536482,7.1135470008],[.00030649436,2.929777887,529.6909650946],[.00014837605,3.14159265359,0]]],[[[.02268615702,3.55852606721,529.6909650946],[.00109971634,3.90809347197,1059.3819301892],[.00110090358,0,0],[8101428e-11,3.60509572885,522.5774180938],[6043996e-11,4.25883108339,1589.0728952838],[6437782e-11,.30627119215,536.8045120954]],[[.00078203446,1.52377859742,529.6909650946]]],[[[5.20887429326,0,0],[.25209327119,3.49108639871,529.6909650946],[.00610599976,3.84115365948,1059.3819301892],[.00282029458,2.57419881293,632.7837393132],[.00187647346,2.07590383214,522.5774180938],[.00086792905,.71001145545,419.4846438752],[.00072062974,.21465724607,536.8045120954],[.00065517248,5.9799588479,316.3918696566],[.00029134542,1.67759379655,103.0927742186],[.00030135335,2.16132003734,949.1756089698],[.00023453271,3.54023522184,735.8765135318],[.00022283743,4.19362594399,1589.0728952838],[.00023947298,.2745803748,7.1135470008],[.00013032614,2.96042965363,1162.4747044078],[970336e-10,1.90669633585,206.1855484372],[.00012749023,2.71550286592,1052.2683831884],[7057931e-11,2.18184839926,1265.5674786264],[6137703e-11,6.26418240033,846.0828347512],[2616976e-11,2.00994012876,1581.959348283]],[[.0127180152,2.64937512894,529.6909650946],[.00061661816,3.00076460387,1059.3819301892],[.00053443713,3.89717383175,522.5774180938],[.00031185171,4.88276958012,536.8045120954],[.00041390269,0,0]]]],Saturn:[[[[.87401354025,0,0],[.11107659762,3.96205090159,213.299095438],[.01414150957,4.58581516874,7.1135470008],[.00398379389,.52112032699,206.1855484372],[.00350769243,3.30329907896,426.598190876],[.00206816305,.24658372002,103.0927742186],[792713e-9,3.84007056878,220.4126424388],[.00023990355,4.66976924553,110.2063212194],[.00016573588,.43719228296,419.4846438752],[.00014906995,5.76903183869,316.3918696566],[.0001582029,.93809155235,632.7837393132],[.00014609559,1.56518472,3.9321532631],[.00013160301,4.44891291899,14.2270940016],[.00015053543,2.71669915667,639.897286314],[.00013005299,5.98119023644,11.0457002639],[.00010725067,3.12939523827,202.2533951741],[5863206e-11,.23656938524,529.6909650946],[5227757e-11,4.20783365759,3.1813937377],[6126317e-11,1.76328667907,277.0349937414],[5019687e-11,3.17787728405,433.7117378768],[459255e-10,.61977744975,199.0720014364],[4005867e-11,2.24479718502,63.7358983034],[2953796e-11,.98280366998,95.9792272178],[387367e-10,3.22283226966,138.5174968707],[2461186e-11,2.03163875071,735.8765135318],[3269484e-11,.77492638211,949.1756089698],[1758145e-11,3.2658010994,522.5774180938],[1640172e-11,5.5050445305,846.0828347512],[1391327e-11,4.02333150505,323.5054166574],[1580648e-11,4.37265307169,309.2783226558],[1123498e-11,2.83726798446,415.5524906121],[1017275e-11,3.71700135395,227.5261894396],[848642e-11,3.1915017083,209.3669421749]],[[213.2990952169,0,0],[.01297370862,1.82834923978,213.299095438],[.00564345393,2.88499717272,7.1135470008],[.00093734369,1.06311793502,426.598190876],[.00107674962,2.27769131009,206.1855484372],[.00040244455,2.04108104671,220.4126424388],[.00019941774,1.2795439047,103.0927742186],[.00010511678,2.7488034213,14.2270940016],[6416106e-11,.38238295041,639.897286314],[4848994e-11,2.43037610229,419.4846438752],[4056892e-11,2.92133209468,110.2063212194],[3768635e-11,3.6496533078,3.9321532631]],[[.0011644133,1.17988132879,7.1135470008],[.00091841837,.0732519584,213.299095438],[.00036661728,0,0],[.00015274496,4.06493179167,206.1855484372]]],[[[.04330678039,3.60284428399,213.299095438],[.00240348302,2.85238489373,426.598190876],[.00084745939,0,0],[.00030863357,3.48441504555,220.4126424388],[.00034116062,.57297307557,206.1855484372],[.0001473407,2.11846596715,639.897286314],[9916667e-11,5.79003188904,419.4846438752],[6993564e-11,4.7360468972,7.1135470008],[4807588e-11,5.43305312061,316.3918696566]],[[.00198927992,4.93901017903,213.299095438],[.00036947916,3.14159265359,0],[.00017966989,.5197943111,426.598190876]]],[[[9.55758135486,0,0],[.52921382865,2.39226219573,213.299095438],[.01873679867,5.2354960466,206.1855484372],[.01464663929,1.64763042902,426.598190876],[.00821891141,5.93520042303,316.3918696566],[.00547506923,5.0153261898,103.0927742186],[.0037168465,2.27114821115,220.4126424388],[.00361778765,3.13904301847,7.1135470008],[.00140617506,5.70406606781,632.7837393132],[.00108974848,3.29313390175,110.2063212194],[.00069006962,5.94099540992,419.4846438752],[.00061053367,.94037691801,639.897286314],[.00048913294,1.55733638681,202.2533951741],[.00034143772,.19519102597,277.0349937414],[.00032401773,5.47084567016,949.1756089698],[.00020936596,.46349251129,735.8765135318],[9796004e-11,5.20477537945,1265.5674786264],[.00011993338,5.98050967385,846.0828347512],[208393e-9,1.52102476129,433.7117378768],[.00015298404,3.0594381494,529.6909650946],[6465823e-11,.17732249942,1052.2683831884],[.00011380257,1.7310542704,522.5774180938],[3419618e-11,4.94550542171,1581.959348283]],[[.0618298134,.2584351148,213.299095438],[.00506577242,.71114625261,206.1855484372],[.00341394029,5.79635741658,426.598190876],[.00188491195,.47215589652,220.4126424388],[.00186261486,3.14159265359,0],[.00143891146,1.40744822888,7.1135470008]],[[.00436902572,4.78671677509,213.299095438]]]],Uranus:[[[[5.48129294297,0,0],[.09260408234,.89106421507,74.7815985673],[.01504247898,3.6271926092,1.4844727083],[.00365981674,1.89962179044,73.297125859],[.00272328168,3.35823706307,149.5631971346],[.00070328461,5.39254450063,63.7358983034],[.00068892678,6.09292483287,76.2660712756],[.00061998615,2.26952066061,2.9689454166],[.00061950719,2.85098872691,11.0457002639],[.0002646877,3.14152083966,71.8126531507],[.00025710476,6.11379840493,454.9093665273],[.0002107885,4.36059339067,148.0787244263],[.00017818647,1.74436930289,36.6485629295],[.00014613507,4.73732166022,3.9321532631],[.00011162509,5.8268179635,224.3447957019],[.0001099791,.48865004018,138.5174968707],[9527478e-11,2.95516862826,35.1640902212],[7545601e-11,5.236265824,109.9456887885],[4220241e-11,3.23328220918,70.8494453042],[40519e-9,2.277550173,151.0476698429],[3354596e-11,1.0654900738,4.4534181249],[2926718e-11,4.62903718891,9.5612275556],[349034e-10,5.48306144511,146.594251718],[3144069e-11,4.75199570434,77.7505439839],[2922333e-11,5.35235361027,85.8272988312],[2272788e-11,4.36600400036,70.3281804424],[2051219e-11,1.51773566586,.1118745846],[2148602e-11,.60745949945,38.1330356378],[1991643e-11,4.92437588682,277.0349937414],[1376226e-11,2.04283539351,65.2203710117],[1666902e-11,3.62744066769,380.12776796],[1284107e-11,3.11347961505,202.2533951741],[1150429e-11,.93343589092,3.1813937377],[1533221e-11,2.58594681212,52.6901980395],[1281604e-11,.54271272721,222.8603229936],[1372139e-11,4.19641530878,111.4301614968],[1221029e-11,.1990065003,108.4612160802],[946181e-11,1.19253165736,127.4717966068],[1150989e-11,4.17898916639,33.6796175129]],[[74.7815986091,0,0],[.00154332863,5.24158770553,74.7815985673],[.00024456474,1.71260334156,1.4844727083],[9258442e-11,.4282973235,11.0457002639],[8265977e-11,1.50218091379,63.7358983034],[915016e-10,1.41213765216,149.5631971346]]],[[[.01346277648,2.61877810547,74.7815985673],[623414e-9,5.08111189648,149.5631971346],[.00061601196,3.14159265359,0],[9963722e-11,1.61603805646,76.2660712756],[992616e-10,.57630380333,73.297125859]],[[.00034101978,.01321929936,74.7815985673]]],[[[19.21264847206,0,0],[.88784984413,5.60377527014,74.7815985673],[.03440836062,.32836099706,73.297125859],[.0205565386,1.7829515933,149.5631971346],[.0064932241,4.52247285911,76.2660712756],[.00602247865,3.86003823674,63.7358983034],[.00496404167,1.40139935333,454.9093665273],[.00338525369,1.58002770318,138.5174968707],[.00243509114,1.57086606044,71.8126531507],[.00190522303,1.99809394714,1.4844727083],[.00161858838,2.79137786799,148.0787244263],[.00143706183,1.38368544947,11.0457002639],[.00093192405,.17437220467,36.6485629295],[.00071424548,4.24509236074,224.3447957019],[.00089806014,3.66105364565,109.9456887885],[.00039009723,1.66971401684,70.8494453042],[.00046677296,1.39976401694,35.1640902212],[.00039025624,3.36234773834,277.0349937414],[.00036755274,3.88649278513,146.594251718],[.00030348723,.70100838798,151.0476698429],[.00029156413,3.180563367,77.7505439839],[.00022637073,.72518687029,529.6909650946],[.00011959076,1.7504339214,984.6003316219],[.00025620756,5.25656086672,380.12776796]],[[.01479896629,3.67205697578,74.7815985673]]]],Neptune:[[[[5.31188633046,0,0],[.0179847553,2.9010127389,38.1330356378],[.01019727652,.48580922867,1.4844727083],[.00124531845,4.83008090676,36.6485629295],[.00042064466,5.41054993053,2.9689454166],[.00037714584,6.09221808686,35.1640902212],[.00033784738,1.24488874087,76.2660712756],[.00016482741,7727998e-11,491.5579294568],[9198584e-11,4.93747051954,39.6175083461],[899425e-10,.27462171806,175.1660598002]],[[38.13303563957,0,0],[.00016604172,4.86323329249,1.4844727083],[.00015744045,2.27887427527,38.1330356378]]],[[[.03088622933,1.44104372644,38.1330356378],[.00027780087,5.91271884599,76.2660712756],[.00027623609,0,0],[.00015355489,2.52123799551,36.6485629295],[.00015448133,3.50877079215,39.6175083461]]],[[[30.07013205828,0,0],[.27062259632,1.32999459377,38.1330356378],[.01691764014,3.25186135653,36.6485629295],[.00807830553,5.18592878704,1.4844727083],[.0053776051,4.52113935896,35.1640902212],[.00495725141,1.5710564165,491.5579294568],[.00274571975,1.84552258866,175.1660598002],[.0001201232,1.92059384991,1021.2488945514],[.00121801746,5.79754470298,76.2660712756],[.00100896068,.3770272493,73.297125859],[.00135134092,3.37220609835,39.6175083461],[7571796e-11,1.07149207335,388.4651552382]]]]};function E2(n){var t,e,i,s,r,a,o;let l=2e3+(n-14)/l2;return l<-500?(t=(l-1820)/100,-20+32*t*t):l<500?(t=l/100,e=t*t,i=t*e,s=e*e,r=e*i,a=i*i,10583.6-1014.41*t+33.78311*e-5.952053*i-.1798452*s+.022174192*r+.0090316521*a):l<1600?(t=(l-1e3)/100,e=t*t,i=t*e,s=e*e,r=e*i,a=i*i,1574.2-556.01*t+71.23472*e+.319781*i-.8503463*s-.005050998*r+.0083572073*a):l<1700?(t=l-1600,e=t*t,i=t*e,120-.9808*t-.01532*e+i/7129):l<1800?(t=l-1700,e=t*t,i=t*e,s=e*e,8.83+.1603*t-.0059285*e+13336e-8*i-s/1174e3):l<1860?(t=l-1800,e=t*t,i=t*e,s=e*e,r=e*i,a=i*i,o=i*s,13.72-.332447*t+.0068612*e+.0041116*i-37436e-8*s+121272e-10*r-1699e-10*a+875e-12*o):l<1900?(t=l-1860,e=t*t,i=t*e,s=e*e,r=e*i,7.62+.5737*t-.251754*e+.01680668*i-.0004473624*s+r/233174):l<1920?(t=l-1900,e=t*t,i=t*e,s=e*e,-2.79+1.494119*t-.0598939*e+.0061966*i-197e-6*s):l<1941?(t=l-1920,e=t*t,i=t*e,21.2+.84493*t-.0761*e+.0020936*i):l<1961?(t=l-1950,e=t*t,i=t*e,29.07+.407*t-e/233+i/2547):l<1986?(t=l-1975,e=t*t,i=t*e,45.45+1.067*t-e/260-i/718):l<2005?(t=l-2e3,e=t*t,i=t*e,s=e*e,r=e*i,63.86+.3345*t-.060374*e+.0017275*i+651814e-9*s+2373599e-11*r):l<2050?(t=l-2e3,62.92+.32217*t+.005589*t*t):l<2150?(t=(l-1820)/100,-20+32*t*t-.5628*(2150-l)):(t=(l-1820)/100,-20+32*t*t)}var Md=E2;function yd(n){Md=n}function cd(n){return n+Md(n)/86400}var El=class n{constructor(t){if(t instanceof n){this.date=t.date,this.ut=t.ut,this.tt=t.tt;return}let e=1e3*3600*24;if(t instanceof Date&&Number.isFinite(t.getTime())){this.date=t,this.ut=(t.getTime()-od.getTime())/e,this.tt=cd(this.ut);return}if(Number.isFinite(t)){this.date=new Date(od.getTime()+t*e),this.ut=t,this.tt=cd(this.ut);return}throw"Argument must be a Date object, an AstroTime object, or a numeric UTC Julian date."}static FromTerrestrialTime(t){let e=new n(t);for(;;){let i=t-e.tt;if(Math.abs(i)<1e-12)return e;e=e.AddDays(i)}}toString(){return this.date.toISOString()}AddDays(t){return new n(this.ut+t)}};function Qe(n){return n instanceof El?n:new El(n)}function b2(n){function t(h){return h%c2*zs}let e=n.tt/36525,i=t(128710479305e-5+e*1295965810481e-4),s=t(335779.526232+e*17395272628478e-4),r=t(107226070369e-5+e*1602961601209e-3),a=t(450160.398036-e*69628905431e-4),o=Math.sin(a),l=Math.cos(a),c=(-172064161-174666*e)*o+33386*l,u=(92052331+9086*e)*l+15377*o,d=2*(s-r+a);return o=Math.sin(d),l=Math.cos(d),c+=(-13170906-1675*e)*o-13696*l,u+=(5730336-3015*e)*l-4587*o,d=2*(s+a),o=Math.sin(d),l=Math.cos(d),c+=(-2276413-234*e)*o+2796*l,u+=(978459-485*e)*l+1374*o,d=2*a,o=Math.sin(d),l=Math.cos(d),c+=(2074554+207*e)*o-698*l,u+=(-897492+470*e)*l-291*o,o=Math.sin(i),l=Math.cos(i),c+=(1475877-3633*e)*o+11817*l,u+=(73871-184*e)*l-1924*o,{dpsi:-135e-6+c*1e-7,deps:388e-6+u*1e-7}}function vd(n){var t=n.tt/36525,e=((((-434e-10*t-576e-9)*t+.0020034)*t-1831e-7)*t-46.836769)*t+84381.406;return e/3600}var pl;function Ed(n){if(!pl||Math.abs(pl.tt-n.tt)>1e-6){let t=b2(n),e=vd(n),i=e+t.deps/3600;pl={tt:n.tt,dpsi:t.dpsi,deps:t.deps,ee:t.dpsi*Math.cos(e*Pe)/15,mobl:e,tobl:i}}return pl}function A2(n,t){let e=n*Pe,i=Math.cos(e),s=Math.sin(e);return[t[0],t[1]*i-t[2]*s,t[1]*s+t[2]*i]}function w2(n,t){return A2(vd(n),t)}var T2=0;function C2(n){++T2;let t=n.tt/36525;function e(tt,rt){let V=[],K;for(K=0;K<=rt-tt;++K)V.push(0);return{min:tt,array:V}}function i(tt,rt,V,K){let Q=[];for(let ut=0;ut<=rt-tt;++ut)Q.push(e(V,K));return{min:tt,array:Q}}function s(tt,rt,V){let K=tt.array[rt-tt.min];return K.array[V-K.min]}function r(tt,rt,V,K){let Q=tt.array[rt-tt.min];Q.array[V-Q.min]=K}let a,o,l,c,u,d,h,p,m,M,g,_,w,P,A,R,b,f,x,E,v,T,D,I=i(-6,6,1,4),F=i(-6,6,1,4);function B(tt,rt){return s(I,tt,rt)}function z(tt,rt){return s(F,tt,rt)}function L(tt,rt,V){return r(I,tt,rt,V)}function Y(tt,rt,V){return r(F,tt,rt,V)}function $(tt,rt,V,K,Q){Q(tt*V-rt*K,rt*V+tt*K)}function q(tt){return Math.sin(ei*tt)}h=t*t,m=0,D=0,g=0,_=3422.7;var ct=q(.19833+.05611*t),gt=q(.27869+.04508*t),Rt=q(.16827-.36903*t),J=q(.34734-5.37261*t),dt=q(.10498-5.37899*t),St=q(.42681-.41855*t),Ut=q(.14943-5.37511*t);for(f=.84*ct+.31*gt+14.27*Rt+7.26*J+.28*dt+.24*St,x=2.94*ct+.31*gt+14.27*Rt+9.34*J+1.12*dt+.83*St,E=-6.4*ct-1.89*St,v=.21*ct+.31*gt+14.27*Rt-88.7*J-15.3*dt+.24*St-1.86*Ut,T=f-E,p=-3332e-9*q(.59734-5.37261*t)-539e-9*q(.35498-5.37899*t)-64e-9*q(.39943-5.37511*t),w=ei*Bs(.60643382+1336.85522467*t-313e-8*h)+f/Mi,P=ei*Bs(.37489701+1325.55240982*t+2565e-8*h)+x/Mi,A=ei*Bs(.99312619+99.99735956*t-44e-8*h)+E/Mi,R=ei*Bs(.25909118+1342.2278298*t-892e-8*h)+v/Mi,b=ei*Bs(.82736186+1236.85308708*t-397e-8*h)+T/Mi,u=1;u<=4;++u){switch(u){case 1:l=P,o=4,c=1.000002208;break;case 2:l=A,o=3,c=.997504612-.002495388*t;break;case 3:l=R,o=4,c=1.000002708+139.978*p;break;case 4:l=b,o=6,c=1;break;default:throw`Internal error: I = ${u}`}for(L(0,u,1),L(1,u,Math.cos(l)*c),Y(0,u,0),Y(1,u,Math.sin(l)*c),d=2;d<=o;++d)$(B(d-1,u),z(d-1,u),B(1,u),z(1,u),(tt,rt)=>(L(d,u,tt),Y(d,u,rt)));for(d=1;d<=o;++d)L(-d,u,B(d,u)),Y(-d,u,-z(d,u))}function ft(tt,rt,V,K){for(var Q={x:1,y:0},ut=[0,tt,rt,V,K],it=1;it<=4;++it)ut[it]!==0&&$(Q.x,Q.y,B(ut[it],it),z(ut[it],it),(zt,Tt)=>(Q.x=zt,Q.y=Tt));return Q}function G(tt,rt,V,K,Q,ut,it,zt){var Tt=ft(Q,ut,it,zt);m+=tt*Tt.y,D+=rt*Tt.y,g+=V*Tt.x,_+=K*Tt.x}G(13.902,14.06,-.001,.2607,0,0,0,4),G(.403,-4.01,.394,.0023,0,0,0,3),G(2369.912,2373.36,.601,28.2333,0,0,0,2),G(-125.154,-112.79,-.725,-.9781,0,0,0,1),G(1.979,6.98,-.445,.0433,1,0,0,4),G(191.953,192.72,.029,3.0861,1,0,0,2),G(-8.466,-13.51,.455,-.1093,1,0,0,1),G(22639.5,22609.07,.079,186.5398,1,0,0,0),G(18.609,3.59,-.094,.0118,1,0,0,-1),G(-4586.465,-4578.13,-.077,34.3117,1,0,0,-2),G(3.215,5.44,.192,-.0386,1,0,0,-3),G(-38.428,-38.64,.001,.6008,1,0,0,-4),G(-.393,-1.43,-.092,.0086,1,0,0,-6),G(-.289,-1.59,.123,-.0053,0,1,0,4),G(-24.42,-25.1,.04,-.3,0,1,0,2),G(18.023,17.93,.007,.1494,0,1,0,1),G(-668.146,-126.98,-1.302,-.3997,0,1,0,0),G(.56,.32,-.001,-.0037,0,1,0,-1),G(-165.145,-165.06,.054,1.9178,0,1,0,-2),G(-1.877,-6.46,-.416,.0339,0,1,0,-4),G(.213,1.02,-.074,.0054,2,0,0,4),G(14.387,14.78,-.017,.2833,2,0,0,2),G(-.586,-1.2,.054,-.01,2,0,0,1),G(769.016,767.96,.107,10.1657,2,0,0,0),G(1.75,2.01,-.018,.0155,2,0,0,-1),G(-211.656,-152.53,5.679,-.3039,2,0,0,-2),G(1.225,.91,-.03,-.0088,2,0,0,-3),G(-30.773,-34.07,-.308,.3722,2,0,0,-4),G(-.57,-1.4,-.074,.0109,2,0,0,-6),G(-2.921,-11.75,.787,-.0484,1,1,0,2),G(1.267,1.52,-.022,.0164,1,1,0,1),G(-109.673,-115.18,.461,-.949,1,1,0,0),G(-205.962,-182.36,2.056,1.4437,1,1,0,-2),G(.233,.36,.012,-.0025,1,1,0,-3),G(-4.391,-9.66,-.471,.0673,1,1,0,-4),G(.283,1.53,-.111,.006,1,-1,0,4),G(14.577,31.7,-1.54,.2302,1,-1,0,2),G(147.687,138.76,.679,1.1528,1,-1,0,0),G(-1.089,.55,.021,0,1,-1,0,-1),G(28.475,23.59,-.443,-.2257,1,-1,0,-2),G(-.276,-.38,-.006,-.0036,1,-1,0,-3),G(.636,2.27,.146,-.0102,1,-1,0,-4),G(-.189,-1.68,.131,-.0028,0,2,0,2),G(-7.486,-.66,-.037,-.0086,0,2,0,0),G(-8.096,-16.35,-.74,.0918,0,2,0,-2),G(-5.741,-.04,0,-9e-4,0,0,2,2),G(.255,0,0,0,0,0,2,1),G(-411.608,-.2,0,-.0124,0,0,2,0),G(.584,.84,0,.0071,0,0,2,-1),G(-55.173,-52.14,0,-.1052,0,0,2,-2),G(.254,.25,0,-.0017,0,0,2,-3),G(.025,-1.67,0,.0031,0,0,2,-4),G(1.06,2.96,-.166,.0243,3,0,0,2),G(36.124,50.64,-1.3,.6215,3,0,0,0),G(-13.193,-16.4,.258,-.1187,3,0,0,-2),G(-1.187,-.74,.042,.0074,3,0,0,-4),G(-.293,-.31,-.002,.0046,3,0,0,-6),G(-.29,-1.45,.116,-.0051,2,1,0,2),G(-7.649,-10.56,.259,-.1038,2,1,0,0),G(-8.627,-7.59,.078,-.0192,2,1,0,-2),G(-2.74,-2.54,.022,.0324,2,1,0,-4),G(1.181,3.32,-.212,.0213,2,-1,0,2),G(9.703,11.67,-.151,.1268,2,-1,0,0),G(-.352,-.37,.001,-.0028,2,-1,0,-1),G(-2.494,-1.17,-.003,-.0017,2,-1,0,-2),G(.36,.2,-.012,-.0043,2,-1,0,-4),G(-1.167,-1.25,.008,-.0106,1,2,0,0),G(-7.412,-6.12,.117,.0484,1,2,0,-2),G(-.311,-.65,-.032,.0044,1,2,0,-4),G(.757,1.82,-.105,.0112,1,-2,0,2),G(2.58,2.32,.027,.0196,1,-2,0,0),G(2.533,2.4,-.014,-.0212,1,-2,0,-2),G(-.344,-.57,-.025,.0036,0,3,0,-2),G(-.992,-.02,0,0,1,0,2,2),G(-45.099,-.02,0,-.001,1,0,2,0),G(-.179,-9.52,0,-.0833,1,0,2,-2),G(-.301,-.33,0,.0014,1,0,2,-4),G(-6.382,-3.37,0,-.0481,1,0,-2,2),G(39.528,85.13,0,-.7136,1,0,-2,0),G(9.366,.71,0,-.0112,1,0,-2,-2),G(.202,.02,0,0,1,0,-2,-4),G(.415,.1,0,.0013,0,1,2,0),G(-2.152,-2.26,0,-.0066,0,1,2,-2),G(-1.44,-1.3,0,.0014,0,1,-2,2),G(.384,-.04,0,0,0,1,-2,-2),G(1.938,3.6,-.145,.0401,4,0,0,0),G(-.952,-1.58,.052,-.013,4,0,0,-2),G(-.551,-.94,.032,-.0097,3,1,0,0),G(-.482,-.57,.005,-.0045,3,1,0,-2),G(.681,.96,-.026,.0115,3,-1,0,0),G(-.297,-.27,.002,-9e-4,2,2,0,-2),G(.254,.21,-.003,0,2,-2,0,-2),G(-.25,-.22,.004,.0014,1,3,0,-2),G(-3.996,0,0,4e-4,2,0,2,0),G(.557,-.75,0,-.009,2,0,2,-2),G(-.459,-.38,0,-.0053,2,0,-2,2),G(-1.298,.74,0,4e-4,2,0,-2,0),G(.538,1.14,0,-.0141,2,0,-2,-2),G(.263,.02,0,0,1,1,2,0),G(.426,.07,0,-6e-4,1,1,-2,-2),G(-.304,.03,0,3e-4,1,-1,2,0),G(-.372,-.19,0,-.0027,1,-1,-2,2),G(.418,0,0,0,0,0,4,0),G(-.33,-.04,0,0,3,0,2,0);function Jt(tt,rt,V,K,Q){return tt*ft(rt,V,K,Q).y}M=0,M+=Jt(-526.069,0,0,1,-2),M+=Jt(-3.352,0,0,1,-4),M+=Jt(44.297,1,0,1,-2),M+=Jt(-6,1,0,1,-4),M+=Jt(20.599,-1,0,1,0),M+=Jt(-30.598,-1,0,1,-2),M+=Jt(-24.649,-2,0,1,0),M+=Jt(-2,-2,0,1,-2),M+=Jt(-22.571,0,1,1,-2),M+=Jt(10.985,0,-1,1,-2),m+=.82*q(.7736-62.5512*t)+.31*q(.0466-125.1025*t)+.35*q(.5785-25.1042*t)+.66*q(.4591+1335.8075*t)+.64*q(.313-91.568*t)+1.14*q(.148+1331.2898*t)+.21*q(.5918+1056.5859*t)+.44*q(.5784+1322.8595*t)+.24*q(.2275-5.7374*t)+.28*q(.2965+2.6929*t)+.33*q(.3132+6.3368*t),a=R+D/Mi;let Bt=(1.000002708+139.978*p)*(18518.511+1.189+g)*Math.sin(a)-6.24*Math.sin(3*a)+M;return{geo_eclip_lon:ei*Bs((w+m/Mi)/ei),geo_eclip_lat:Math.PI/(180*3600)*Bt,distance_au:Mi*p2/(.999953253*_)}}function bd(n,t){return[n.rot[0][0]*t[0]+n.rot[1][0]*t[1]+n.rot[2][0]*t[2],n.rot[0][1]*t[0]+n.rot[1][1]*t[1]+n.rot[2][1]*t[2],n.rot[0][2]*t[0]+n.rot[1][2]*t[1]+n.rot[2][2]*t[2]]}function p0(n,t,e){let i=R2(t,e);return bd(i,n)}function R2(n,t){let e=n.tt/36525,i=84381.406,s=((((-951e-10*e+132851e-9)*e-.00114045)*e-1.0790069)*e+5038.481507)*e,r=((((3337e-10*e-467e-9)*e-.00772503)*e+.0512623)*e-.025754)*e+i,a=((((-56e-9*e+170663e-9)*e-.00121197)*e-2.3814292)*e+10.556403)*e;i*=zs,s*=zs,r*=zs,a*=zs;let o=Math.sin(i),l=Math.cos(i),c=Math.sin(-s),u=Math.cos(-s),d=Math.sin(-r),h=Math.cos(-r),p=Math.sin(a),m=Math.cos(a),M=m*u-c*p*h,g=m*c*l+p*h*u*l-o*p*d,_=m*c*o+p*h*u*o+l*p*d,w=-p*u-c*m*h,P=-p*c*l+m*h*u*l-o*m*d,A=-p*c*o+m*h*u*o+l*m*d,R=c*d,b=-d*u*l-o*h,f=-d*u*o+h*l;if(t===Wn.Into2000)return new ji([[M,g,_],[w,P,A],[R,b,f]]);if(t===Wn.From2000)return new ji([[M,w,R],[g,P,b],[_,A,f]]);throw"Invalid precess direction"}function P2(n){let t=.779057273264+.00273781191135448*n.ut,e=n.ut%1,i=360*((t+e)%1);return i<0&&(i+=360),i}var ml;function Ad(n){if(!ml||ml.tt!==n.tt){let t=n.tt/36525,e=15*Ed(n).ee,i=P2(n),r=((e+.014506+((((-368e-10*t-29956e-9)*t-44e-8)*t+1.3915817)*t+4612.156534)*t)/3600+i)%360/15;r<0&&(r+=24),ml={tt:n.tt,st:r}}return ml.st}function I2(n,t){let e=n.latitude*Pe,i=Math.sin(e),s=Math.cos(e),r=1/Math.hypot(s,Ml*i),a=f2*r,o=n.height/1e3,l=yl*r+o,c=yl*a+o,u=(15*t+n.longitude)*Pe,d=Math.sin(u),h=Math.cos(u);return{pos:[l*s*h/fn,l*s*d/fn,c*i/fn],vel:[-ld*l*s*d*86400/fn,ld*l*s*h*86400/fn,0]}}function ud(n,t,e){let i=L2(t,e);return bd(i,n)}function L2(n,t){let e=Ed(n),i=e.mobl*Pe,s=e.tobl*Pe,r=e.dpsi*zs,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r),h=u,p=-d*a,m=-d*o,M=d*l,g=u*a*l+o*c,_=u*o*l-a*c,w=d*c,P=u*a*c-o*l,A=u*o*c+a*l;if(t===Wn.From2000)return new ji([[h,M,w],[p,g,P],[m,_,A]]);if(t===Wn.Into2000)return new ji([[h,p,m],[M,g,_],[w,P,A]]);throw"Invalid precess direction"}function wd(n,t,e){return e===Wn.Into2000?p0(ud(n,t,e),t,e):ud(p0(n,t,e),t,e)}function D2(n,t){let e=Ad(n),i=I2(t,e).pos;return wd(i,n,Wn.Into2000)}var Oe=class{constructor(t,e,i,s){this.x=t,this.y=e,this.z=i,this.t=s}Length(){return Math.hypot(this.x,this.y,this.z)}},Hn=class{constructor(t,e,i,s,r,a,o){this.x=t,this.y=e,this.z=i,this.vx=s,this.vy=r,this.vz=a,this.t=o}},m0=class{constructor(t,e,i){this.lat=qe(t),this.lon=qe(e),this.dist=qe(i)}},bl=class{constructor(t,e,i,s){this.ra=qe(t),this.dec=qe(e),this.dist=qe(i),this.vec=s}};var ji=class{constructor(t){this.rot=t}};var g0=class{constructor(t,e,i,s){this.azimuth=qe(t),this.altitude=qe(e),this.ra=qe(i),this.dec=qe(s)}};function N2(n,t){return new Oe(n[0],n[1],n[2],t)}function hd(n,t){let e=N2(n,t),i=e.x*e.x+e.y*e.y,s=Math.sqrt(i+e.z*e.z);if(i===0){if(e.z===0)throw"Indeterminate sky coordinates";return new bl(0,e.z<0?-90:90,s,e)}let r=xd*Math.atan2(e.y,e.x);r<0&&(r+=24);let a=xl*Math.atan2(n[2],Math.sqrt(i));return new bl(r,a,s,e)}function l0(n,t){let e=n*Pe,i=Math.cos(e),s=Math.sin(e);return[i*t[0]+s*t[1],i*t[1]-s*t[0],t[2]]}function R0(n,t,e,i,s){let r=Qe(n);P0(t),qe(e),qe(i);let a=Math.sin(t.latitude*Pe),o=Math.cos(t.latitude*Pe),l=Math.sin(t.longitude*Pe),c=Math.cos(t.longitude*Pe),u=Math.sin(i*Pe),d=Math.cos(i*Pe),h=Math.sin(e*ad),p=Math.cos(e*ad),m=[o*c,o*l,a],M=[-a*c,-a*l,o],g=[l,-c,0],_=-15*Ad(r),w=l0(_,m),P=l0(_,M),A=l0(_,g),R=[d*p,d*h,u],b=R[0]*w[0]+R[1]*w[1]+R[2]*w[2],f=R[0]*P[0]+R[1]*P[1]+R[2]*P[2],x=R[0]*A[0]+R[1]*A[1]+R[2]*A[2],E=Math.hypot(f,x),v;E>0?(v=-xl*Math.atan2(x,f),v<0&&(v+=360)):v=0;let T=xl*Math.atan2(E,b),D=e,I=i;if(s){let F=T,B=q2(s,90-T);if(T-=B,B>0&&T>3e-4){let z=Math.sin(T*Pe),L=Math.cos(T*Pe),Y=Math.sin(F*Pe),$=Math.cos(F*Pe),q=[];for(let ct=0;ct<3;++ct)q.push((R[ct]-$*w[ct])/Y*z+w[ct]*L);E=Math.hypot(q[0],q[1]),E>0?(D=xd*Math.atan2(q[1],q[0]),D<0&&(D+=24)):D=0,I=xl*Math.atan2(q[2],E)}}return new g0(v,90-T,D,I)}function P0(n){if(!(n instanceof jr))throw`Not an instance of the Observer class: ${n}`;if(qe(n.latitude),qe(n.longitude),qe(n.height),n.latitude<-90||n.latitude>90)throw`Latitude ${n.latitude} is out of range. Must be -90..+90.`;return n}var jr=class{constructor(t,e,i){this.latitude=t,this.longitude=e,this.height=i,P0(this)}};function ta(n,t,e,i,s){P0(e),vl(i),vl(s);let r=Qe(t),a=D2(r,e),o=H2(n,r,s),l=[o.x-a[0],o.y-a[1],o.z-a[2]];if(!i)return hd(l,r);let c=wd(l,r,Wn.From2000);return hd(c,r)}function Qr(n){let t=Qe(n),e=C2(t),i=e.distance_au*Math.cos(e.geo_eclip_lat),s=[i*Math.cos(e.geo_eclip_lon),i*Math.sin(e.geo_eclip_lon),e.distance_au*Math.sin(e.geo_eclip_lat)],r=w2(t,s),a=p0(r,t,Wn.Into2000);return new Oe(a[0],a[1],a[2],t)}function Td(n){let t=Qe(n),e=1e-5,i=t.AddDays(-e),s=t.AddDays(+e),r=Qr(i),a=Qr(s);return new Hn((r.x+a.x)/2,(r.y+a.y)/2,(r.z+a.z)/2,(a.x-r.x)/(2*e),(a.y-r.y)/(2*e),(a.z-r.z)/(2*e),t)}function U2(n){let t=Qe(n),e=Td(t),i=1+w0;return new Hn(e.x/i,e.y/i,e.z/i,e.vx/i,e.vy/i,e.vz/i,t)}function Gs(n,t,e){let i=1,s=0;for(let r of n){let a=0;for(let[l,c,u]of r)a+=l*Math.cos(c+t*u);let o=i*a;e&&(o%=ei),s+=o,i*=t}return s}function c0(n,t){let e=1,i=0,s=0,r=0;for(let a of n){let o=0,l=0;for(let[c,u,d]of a){let h=u+t*d;o+=c*d*Math.sin(h),r>0&&(l+=c*Math.cos(h))}s+=r*i*l-e*o,i=e,e*=t,++r}return s}var Kr=365250,_0=0,x0=1,S0=2;function M0(n){return new ii(n[0]+44036e-11*n[1]-190919e-12*n[2],-479966e-12*n[0]+.917482137087*n[1]-.397776982902*n[2],.397776982902*n[1]+.917482137087*n[2])}function Cd(n,t,e){let i=e*Math.cos(t),s=Math.cos(n),r=Math.sin(n);return[i*s,i*r,e*Math.sin(t)]}function Sl(n,t){let e=t.tt/Kr,i=Gs(n[_0],e,!0),s=Gs(n[x0],e,!1),r=Gs(n[S0],e,!1),a=Cd(i,s,r);return M0(a).ToAstroVector(t)}function y0(n,t){let e=t/Kr,i=Gs(n[_0],e,!0),s=Gs(n[x0],e,!1),r=Gs(n[S0],e,!1),a=c0(n[_0],e),o=c0(n[x0],e),l=c0(n[S0],e),c=Math.cos(i),u=Math.sin(i),d=Math.cos(s),h=Math.sin(s),p=+(l*d*c)-r*h*c*o-r*d*u*a,m=+(l*d*u)-r*h*u*o+r*d*c*a,M=+(l*h)+r*d*o,g=Cd(i,s,r),_=[p/Kr,m/Kr,M/Kr],w=M0(g),P=M0(_);return new Hs(t,w,P)}function gl(n,t,e,i){let s=i/(i+T0),r=Sl(yi[e],t);n.x+=s*r.x,n.y+=s*r.y,n.z+=s*r.z}function F2(n){let t=new Oe(0,0,0,n);return gl(t,n,Kt.Jupiter,u0),gl(t,n,Kt.Saturn,h0),gl(t,n,Kt.Uranus,d0),gl(t,n,Kt.Neptune,f0),t}var v0=51,O2=29200,ks=146,ni=201,Ki=[[-73e4,[-26.118207232108,-14.376168177825,3.384402515299],[.0016339372163656,-.0027861699588508,-.0013585880229445]],[-700800,[41.974905202127,-.448502952929,-12.770351505989],[.00073458569351457,.0022785014891658,.00048619778602049]],[-671600,[14.706930780744,44.269110540027,9.353698474772],[-.00210001479998,.00022295915939915,.00070143443551414]],[-642400,[-29.441003929957,-6.43016153057,6.858481011305],[.00084495803960544,-.0030783914758711,-.0012106305981192]],[-613200,[39.444396946234,-6.557989760571,-13.913760296463],[.0011480029005873,.0022400006880665,.00035168075922288]],[-584e3,[20.2303809507,43.266966657189,7.382966091923],[-.0019754081700585,.00053457141292226,.00075929169129793]],[-554800,[-30.65832536462,2.093818874552,9.880531138071],[61010603013347e-18,-.0031326500935382,-.00099346125151067]],[-525600,[35.737703251673,-12.587706024764,-14.677847247563],[.0015802939375649,.0021347678412429,.00019074436384343]],[-496400,[25.466295188546,41.367478338417,5.216476873382],[-.0018054401046468,.0008328308359951,.00080260156912107]],[-467200,[-29.847174904071,10.636426313081,12.297904180106],[-.00063257063052907,-.0029969577578221,-.00074476074151596]],[-438e3,[30.774692107687,-18.236637015304,-14.945535879896],[.0020113162005465,.0019353827024189,-20937793168297e-19]],[-408800,[30.243153324028,38.656267888503,2.938501750218],[-.0016052508674468,.0011183495337525,.00083333973416824]],[-379600,[-27.288984772533,18.643162147874,14.023633623329],[-.0011856388898191,-.0027170609282181,-.00049015526126399]],[-350400,[24.519605196774,-23.245756064727,-14.626862367368],[.0024322321483154,.0016062008146048,-.00023369181613312]],[-321200,[34.505274805875,35.125338586954,.557361475637],[-.0013824391637782,.0013833397561817,.00084823598806262]],[-292e3,[-23.275363915119,25.818514298769,15.055381588598],[-.0016062295460975,-.0023395961498533,-.00024377362639479]],[-262800,[17.050384798092,-27.180376290126,-13.608963321694],[.0028175521080578,.0011358749093955,-.00049548725258825]],[-233600,[38.093671910285,30.880588383337,-1.843688067413],[-.0011317697153459,.0016128814698472,.00084177586176055]],[-204400,[-18.197852930878,31.932869934309,15.438294826279],[-.0019117272501813,-.0019146495909842,-19657304369835e-18]],[-175200,[8.528924039997,-29.618422200048,-11.805400994258],[.0031034370787005,.0005139363329243,-.00077293066202546]],[-146e3,[40.94685725864,25.904973592021,-4.256336240499],[-.00083652705194051,.0018129497136404,.0008156422827306]],[-116800,[-12.326958895325,36.881883446292,15.217158258711],[-.0021166103705038,-.001481442003599,.00017401209844705]],[-87600,[-.633258375909,-30.018759794709,-9.17193287495],[.0032016994581737,-.00025279858672148,-.0010411088271861]],[-58400,[42.936048423883,20.344685584452,-6.588027007912],[-.00050525450073192,.0019910074335507,.00077440196540269]],[-29200,[-5.975910552974,40.61180995846,14.470131723673],[-.0022184202156107,-.0010562361130164,.00033652250216211]],[0,[-9.875369580774,-27.978926224737,-5.753711824704],[.0030287533248818,-.0011276087003636,-.0012651326732361]],[29200,[43.958831986165,14.214147973292,-8.808306227163],[-.00014717608981871,.0021404187242141,.00071486567806614]],[58400,[.67813676352,43.094461639362,13.243238780721],[-.0022358226110718,-.00063233636090933,.00047664798895648]],[87600,[-18.282602096834,-23.30503958666,-1.766620508028],[.0025567245263557,-.0019902940754171,-.0013943491701082]],[116800,[43.873338744526,7.700705617215,-10.814273666425],[.00023174803055677,.0022402163127924,.00062988756452032]],[146e3,[7.392949027906,44.382678951534,11.629500214854],[-.002193281545383,-.00021751799585364,.00059556516201114]],[175200,[-24.981690229261,-16.204012851426,2.466457544298],[.001819398914958,-.0026765419531201,-.0013848283502247]],[204400,[42.530187039511,.845935508021,-12.554907527683],[.00065059779150669,.0022725657282262,.00051133743202822]],[233600,[13.999526486822,44.462363044894,9.669418486465],[-.0021079296569252,.00017533423831993,.00069128485798076]],[262800,[-29.184024803031,-7.371243995762,6.493275957928],[.00093581363109681,-.0030610357109184,-.0012364201089345]],[292e3,[39.831980671753,-6.078405766765,-13.909815358656],[.0011117769689167,.0022362097830152,.00036230548231153]],[321200,[20.294955108476,43.417190420251,7.450091985932],[-.0019742157451535,.00053102050468554,.00075938408813008]],[350400,[-30.66999230216,2.318743558955,9.973480913858],[45605107450676e-18,-.0031308219926928,-.00099066533301924]],[379600,[35.626122155983,-12.897647509224,-14.777586508444],[.0016015684949743,.0021171931182284,.00018002516202204]],[408800,[26.133186148561,41.232139187599,5.00640132622],[-.0017857704419579,.00086046232702817,.00080614690298954]],[438e3,[-29.57674022923,11.863535943587,12.631323039872],[-.00072292830060955,-.0029587820140709,-.000708242964503]],[467200,[29.910805787391,-19.159019294,-15.013363865194],[.0020871080437997,.0018848372554514,-38528655083926e-18]],[496400,[31.375957451819,38.050372720763,2.433138343754],[-.0015546055556611,.0011699815465629,.00083565439266001]],[525600,[-26.360071336928,20.662505904952,14.414696258958],[-.0013142373118349,-.0026236647854842,-.00042542017598193]],[554800,[22.599441488648,-24.508879898306,-14.484045731468],[.0025454108304806,.0014917058755191,-.00030243665086079]],[584e3,[35.877864013014,33.894226366071,-.224524636277],[-.0012941245730845,.0014560427668319,.00084762160640137]],[613200,[-21.538149762417,28.204068269761,15.321973799534],[-.001731211740901,-.0021939631314577,-.0001631691327518]],[642400,[13.971521374415,-28.339941764789,-13.083792871886],[.0029334630526035,.00091860931752944,-.00059939422488627]],[671600,[39.526942044143,28.93989736011,-2.872799527539],[-.0010068481658095,.001702113288809,.00083578230511981]],[700800,[-15.576200701394,34.399412961275,15.466033737854],[-.0020098814612884,-.0017191109825989,70414782780416e-18]],[73e4,[4.24325283709,-30.118201690825,-10.707441231349],[.0031725847067411,.0001609846120227,-.00090672150593868]]],ii=class n{constructor(t,e,i){this.x=t,this.y=e,this.z=i}clone(){return new n(this.x,this.y,this.z)}ToAstroVector(t){return new Oe(this.x,this.y,this.z,t)}static zero(){return new n(0,0,0)}quadrature(){return this.x*this.x+this.y*this.y+this.z*this.z}add(t){return new n(this.x+t.x,this.y+t.y,this.z+t.z)}sub(t){return new n(this.x-t.x,this.y-t.y,this.z-t.z)}incr(t){this.x+=t.x,this.y+=t.y,this.z+=t.z}decr(t){this.x-=t.x,this.y-=t.y,this.z-=t.z}mul(t){return new n(t*this.x,t*this.y,t*this.z)}div(t){return new n(this.x/t,this.y/t,this.z/t)}mean(t){return new n((this.x+t.x)/2,(this.y+t.y)/2,(this.z+t.z)/2)}neg(){return new n(-this.x,-this.y,-this.z)}},Hs=class n{constructor(t,e,i){this.tt=t,this.r=e,this.v=i}clone(){return new n(this.tt,this.r,this.v)}sub(t){return new n(this.tt,this.r.sub(t.r),this.v.sub(t.v))}};function B2(n){let[t,[e,i,s],[r,a,o]]=n;return new Hs(t,new ii(e,i,s),new ii(r,a,o))}function _l(n,t,e,i){let s=i/(i+T0),r=y0(yi[e],t);return n.r.incr(r.r.mul(s)),n.v.incr(r.v.mul(s)),r}function Zr(n,t,e){let i=e.sub(n),s=i.quadrature();return i.mul(t/(s*Math.sqrt(s)))}var Ws=class{constructor(t){let e=new Hs(t,new ii(0,0,0),new ii(0,0,0));this.Jupiter=_l(e,t,Kt.Jupiter,u0),this.Saturn=_l(e,t,Kt.Saturn,h0),this.Uranus=_l(e,t,Kt.Uranus,d0),this.Neptune=_l(e,t,Kt.Neptune,f0),this.Jupiter.r.decr(e.r),this.Jupiter.v.decr(e.v),this.Saturn.r.decr(e.r),this.Saturn.v.decr(e.v),this.Uranus.r.decr(e.r),this.Uranus.v.decr(e.v),this.Neptune.r.decr(e.r),this.Neptune.v.decr(e.v),this.Sun=new Hs(t,e.r.mul(-1),e.v.mul(-1))}Acceleration(t){let e=Zr(t,T0,this.Sun.r);return e.incr(Zr(t,u0,this.Jupiter.r)),e.incr(Zr(t,h0,this.Saturn.r)),e.incr(Zr(t,d0,this.Uranus.r)),e.incr(Zr(t,f0,this.Neptune.r)),e}},Al=class n{constructor(t,e,i,s){this.tt=t,this.r=e,this.v=i,this.a=s}clone(){return new n(this.tt,this.r.clone(),this.v.clone(),this.a.clone())}},wl=class{constructor(t,e){this.bary=t,this.grav=e}};function Tl(n,t,e,i){return new ii(t.x+n*(e.x+n*i.x/2),t.y+n*(e.y+n*i.y/2),t.z+n*(e.z+n*i.z/2))}function dd(n,t,e){return new ii(t.x+n*e.x,t.y+n*e.y,t.z+n*e.z)}function E0(n,t){let e=n-t.tt,i=new Ws(n),s=Tl(e,t.r,t.v,t.a),r=i.Acceleration(s).mean(t.a),a=Tl(e,t.r,t.v,r),o=t.v.add(r.mul(e)),l=i.Acceleration(a),c=new Al(n,a,o,l);return new wl(i,c)}var z2=[];function Rd(n,t){let e=Math.floor(n);return e<0?0:e>=t?t-1:e}function b0(n){let t=B2(n),e=new Ws(t.tt),i=t.r.add(e.Sun.r),s=t.v.add(e.Sun.v),r=e.Acceleration(i),a=new Al(t.tt,i,s,r);return new wl(e,a)}function k2(n,t){let e=Ki[0][0];if(t<e||t>Ki[v0-1][0])return null;let i=Rd((t-e)/O2,v0-1);if(!n[i]){let r=n[i]=[];r[0]=b0(Ki[i]).grav,r[ni-1]=b0(Ki[i+1]).grav;let a,o=r[0].tt;for(a=1;a<ni-1;++a)r[a]=E0(o+=ks,r[a-1]).grav;o=r[ni-1].tt;var s=[];for(s[ni-1]=r[ni-1],a=ni-2;a>0;--a)s[a]=E0(o-=ks,s[a+1]).grav;for(a=ni-2;a>0;--a){let l=a/(ni-1);r[a].r=r[a].r.mul(1-l).add(s[a].r.mul(l)),r[a].v=r[a].v.mul(1-l).add(s[a].v.mul(l)),r[a].a=r[a].a.mul(1-l).add(s[a].a.mul(l))}}return n[i]}function fd(n,t,e){let i=b0(n),s=Math.ceil((t-i.grav.tt)/e);for(let r=0;r<s;++r)i=E0(r+1===s?t:i.grav.tt+e,i.grav);return i}function Pd(n,t){let e,i,s,r=k2(z2,n.tt);if(r){let a=Rd((n.tt-r[0].tt)/ks,ni-1),o=r[a],l=r[a+1],c=o.a.mean(l.a),u=Tl(n.tt-o.tt,o.r,o.v,c),d=dd(n.tt-o.tt,o.v,c),h=Tl(n.tt-l.tt,l.r,l.v,c),p=dd(n.tt-l.tt,l.v,c),m=(n.tt-o.tt)/ks;e=u.mul(1-m).add(h.mul(m)),i=d.mul(1-m).add(p.mul(m))}else{let a;n.tt<Ki[0][0]?a=fd(Ki[0],n.tt,-ks):a=fd(Ki[v0-1],n.tt,+ks),e=a.grav.r,i=a.grav.v,s=a.bary}return t&&(s||(s=new Ws(n.tt)),e=e.sub(s.Sun.r),i=i.sub(s.Sun.v)),new Hn(e.x,e.y,e.z,i.x,i.y,i.z,n)}var $4=new ji([[.999432765338654,-.0336771074697641,0],[.0303959428906285,.902057912352809,.430543388542295],[-.0144994559663353,-.430299169409101,.902569881273754]]);function Vs(n,t){var e=Qe(t);if(n in yi)return Sl(yi[n],e);if(n===Kt.Pluto){let a=Pd(e,!0);return new Oe(a.x,a.y,a.z,e)}if(n===Kt.Sun)return new Oe(0,0,0,e);if(n===Kt.Moon){var i=Sl(yi.Earth,e),s=Qr(e);return new Oe(i.x+s.x,i.y+s.y,i.z+s.z,e)}if(n===Kt.EMB){let a=Sl(yi.Earth,e),o=Qr(e),l=1+w0;return new Oe(a.x+o.x/l,a.y+o.y/l,a.z+o.z/l,e)}if(n===Kt.SSB)return F2(e);let r=C0(n);if(r){let a=new m0(r.dec,15*r.ra,r.dist);return X2(a,e)}throw`HelioVector: Unknown body "${n}"`}function G2(n,t){let e=t,i=0;for(let s=0;s<10;++s){let r=n(e),a=r.Length()/_d;if(a>1)throw"Object is too distant for light-travel solver.";let o=t.AddDays(-a);if(i=Math.abs(o.tt-e.tt),i<1e-9)return r;e=o}throw`Light-travel time solver did not converge: dt = ${i}`}var A0=class{constructor(t,e,i,s){this.observerBody=t,this.targetBody=e,this.aberration=i,this.observerPos=s}Position(t){this.aberration&&(this.observerPos=Vs(this.observerBody,t));let e=Vs(this.targetBody,t);return new Oe(e.x-this.observerPos.x,e.y-this.observerPos.y,e.z-this.observerPos.z,t)}};function V2(n,t,e,i){vl(i);let s=Qe(n);if(C0(e)){let o=Vs(e,s);if(i){let c=$2(t,s),u=new Oe(o.x-c.x,o.y-c.y,o.z-c.z,s),d=_d/u.Length();return new Oe(u.x+c.vx/d,u.y+c.vy/d,u.z+c.vz/d,s)}let l=Vs(t,s);return new Oe(o.x-l.x,o.y-l.y,o.z-l.z,s)}let r;i?r=new Oe(0,0,0,s):r=Vs(t,s);let a=new A0(t,e,i,r);return G2(o=>a.Position(o),s)}function H2(n,t,e){vl(e);let i=Qe(t);switch(n){case Kt.Earth:return new Oe(0,0,0,i);case Kt.Moon:return Qr(i);default:let s=V2(i,Kt.Earth,n,e);return s.t=i,s}}function W2(n,t){return new Hn(n.r.x,n.r.y,n.r.z,n.v.x,n.v.y,n.v.z,t)}function $2(n,t){let e=Qe(t);switch(n){case Kt.Sun:return new Hn(0,0,0,0,0,0,e);case Kt.SSB:let i=new Ws(e.tt);return new Hn(-i.Sun.r.x,-i.Sun.r.y,-i.Sun.r.z,-i.Sun.v.x,-i.Sun.v.y,-i.Sun.v.z,e);case Kt.Mercury:case Kt.Venus:case Kt.Earth:case Kt.Mars:case Kt.Jupiter:case Kt.Saturn:case Kt.Uranus:case Kt.Neptune:let s=y0(yi[n],e.tt);return W2(s,e);case Kt.Pluto:return Pd(e,!0);case Kt.Moon:case Kt.EMB:let r=y0(yi.Earth,e.tt),a=n==Kt.Moon?Td(e):U2(e);return new Hn(a.x+r.r.x,a.y+r.r.y,a.z+r.r.z,a.vx+r.v.x,a.vy+r.v.y,a.vz+r.v.z,e);default:if(C0(n)){let o=Vs(n,e);return new Hn(o.x,o.y,o.z,0,0,0,e)}throw`HelioState: Unsupported body "${n}"`}}var pd;(function(n){n[n.Pericenter=0]="Pericenter",n[n.Apocenter=1]="Apocenter"})(pd||(pd={}));function X2(n,t){t=Qe(t);let e=n.lat*Pe,i=n.lon*Pe,s=n.dist*Math.cos(e);return new Oe(s*Math.cos(i),s*Math.sin(i),n.dist*Math.sin(e),t)}function q2(n,t){let e;if(qe(t),t<-90||t>90)return 0;if(n==="normal"||n==="jplhor"){let i=t;i<-1&&(i=-1),e=1.02/Math.tan((i+10.3/(i+5.11))*Pe)/60,n==="normal"&&t<-1&&(e*=(t+90)/89)}else if(!n)e=0;else throw`Invalid refraction option: ${n}`;return e}var md;(function(n){n.Penumbral="penumbral",n.Partial="partial",n.Annular="annular",n.Total="total"})(md||(md={}));var gd;(function(n){n[n.Invalid=0]="Invalid",n[n.Ascending=1]="Ascending",n[n.Descending=-1]="Descending"})(gd||(gd={}));yd(()=>69.2/1);var Cl=Math.PI/180,J2=695700,Z2=.272281*6378.137,I0=Date.UTC(2027,7,2);function vi(n,t){let e=Qe(new Date(t)),i=ta(Kt.Sun,e,n,!0,!0),s=ta(Kt.Moon,e,n,!0,!0),r=Math.asin(J2/(i.dist*fn))/Cl,a=Math.asin(Z2/(s.dist*fn))/Cl,o=R0(e,n,i.ra,i.dec,null),l=R0(e,n,s.ra,s.dec,null),c=Math.acos(Math.min(1,i.vec.x*s.vec.x/i.dist/s.dist+i.vec.y*s.vec.y/i.dist/s.dist+i.vec.z*s.vec.z/i.dist/s.dist))/Cl,u=l.azimuth-o.azimuth;return u>180&&(u-=360),u<-180&&(u+=360),{sep:c,rs:r,rm:a,k:a/r,dx:u*Math.cos(o.altitude*Cl)/r,dy:(l.altitude-o.altitude)/r,alt:o.altitude,az:o.azimuth}}function L0({sep:n,rs:t,k:e}){let i=n/t;if(i>=1+e)return 0;if(i<=Math.abs(e-1))return e>=1?1:e*e;let s=Math.acos((i*i+1-e*e)/(2*i)),r=Math.acos((i*i+e*e-1)/(2*i*e));return(s+e*e*r-.5*Math.sqrt(Math.max(0,(-i+1+e)*(i+1-e)*(i-1+e)*(i+1+e))))/Math.PI}var ea=(n,t,e)=>{let i=n(t);if(i*n(e)>0)return null;for(let s=0;s<40&&e-t>20;s++){let r=(t+e)/2,a=n(r);i*a<=0?e=r:(t=r,i=a)}return(t+e)/2};function D0(n,t,e=20){let i=new jr(n,t,e),s=m=>vi(i,m).sep,r=0,a=9;for(let m=420;m<=780;m+=4){let M=s(I0+m*6e4);M<a&&(a=M,r=I0+m*6e4)}let o=r-3e5,l=r+3e5;for(let m=0;m<50;m++){let M=o+(l-o)/3,g=l-(l-o)/3;s(M)<s(g)?l=g:o=M}let c=(o+l)/2,u=vi(i,c),d=m=>{let M=vi(i,m);return M.sep-M.rs-M.rm},h=m=>{let M=vi(i,m);return M.sep-(M.rm-M.rs)},p={lat:n,lon:t,ob:i,mid:c,alt:u.alt,az:u.az,cover:L0(u),kind:"none"};return d(c)>=0||u.alt<0||(p.c1=ea(d,c-2*36e5,c),p.c4=ea(d,c,c+2*36e5),p.kind="partial",h(c)<0&&(p.c2=ea(h,c-6e5,c),p.c3=ea(h,c,c+6e5),p.dark=(p.c3-p.c2)/1e3,p.kind=p.dark<30?"edge":"total")),p}function Id(n,t){let e=r=>{let a=D0(r,t);return a.kind==="total"||a.kind==="edge"},i=e(n),s=null;for(let r of[1,-1]){let a=0,o=null;for(let l=.05;l<=3;l+=l<.5?.05:.25){if(e(n+r*l)!==i){o=l;break}a=l}if(o){for(let c=0;c<9;c++){let u=(a+o)/2;e(n+r*u)!==i?o=u:a=u}let l=o*111.2;(!s||l<s.km)&&(s={km:l,dir:r>0?"N":"S",inside:i})}}return s}function Ld(n){let t=Qe(new Date(n.mid)),e=ta(Kt.Sun,t,n.ob,!0,!0).dec,i=null;for(let c=0;c<60;c++){let u=Date.UTC(2027,3,20)+c*864e5+(n.mid-I0),d=Math.abs(ta(Kt.Sun,Qe(new Date(u)),n.ob,!0,!0).dec-e);(!i||d<i.d)&&(i={d,ms:u})}let s=i.ms-18e5,r=i.ms+18e5,o=ea(c=>vi(n.ob,c).az-n.az,s,r),l=vi(n.ob,o);return{ms:o,dAlt:l.alt-n.alt,dAz:l.az-n.az}}var Rl={zh:{title:"\u4F60\u7684\u623F\u5B50\u5E7E\u9EDE\u5929\u9ED1\uFF1F\u65E5\u5168\u98DF\u623F\u5BA2\u5361",h:"\u4F60\u7684\u623F\u5B50\uFF0C\u9019\u6642\u5019\u5929\u9ED1\u3002",hp:"\u4F60\u7684\u623F\u5B50\uFF0C\u9019\u6642\u5019\u53EA\u5269\u4E00\u7DDA\u5149\u3002",sub:"2027 \u5E74 8 \u6708 2 \u65E5\u6709\u65E5\u5168\u98DF\u3002\u540C\u4E00\u5EA7\u57CE\u5E02\u88E1\uFF0C\u6BCF\u9593\u623F\u5B50\u5929\u9ED1\u7684\u6642\u9593\u548C\u9577\u5EA6\u90FD\u4E0D\u4E00\u6A23\u3002",ph:"\u8F38\u5165\u5730\u5740\u3001\u57CE\u5E02\uFF0C\u6216\u8CBC\u4E0A\u5EA7\u6A19",go:"\u770B\u6211\u7684\u623F\u5B50",pin:"\u5927\u982D\u91DD\u6709\u843D\u5728\u4F60\u7684\u623F\u5B50\u4E0A\u55CE\uFF1F",pinp:"\u6642\u9593\u662F\u7528\u9019\u4E00\u9EDE\u7B97\u7684\u3002\u6C92\u843D\u5C0D\uFF0C\u5C31\u5728\u4E0A\u9762\u8CBC\u5EA7\u6A19\u3002",cta2:"\u505A\u9580\u5361\uFF0C\u20AC19",free:"\u67E5\u6642\u9593\u548C\u9810\u89BD\u514D\u8CBB\u3002",loc:"\u6B63\u5728\u627E\u9019\u500B\u5730\u5740\u2026",which:"\u662F\u54EA\u4E00\u500B\uFF1F",nf:"\u627E\u4E0D\u5230\u9019\u500B\u5730\u5740\u3002\u6539\u8F38\u5165\u57CE\u5E02\uFF0C\u6216\u8CBC\u4E0A\u5EA7\u6A19\uFF0C\u4F8B\u5982 36.7213, -4.4214\u3002",total:(n,t)=>`<b>${n}</b> \u5168\u9ED1 <b>${t}</b>\u3002`,edgeIn:(n,t)=>`\u5F80${t}\u8D70 ${n} \u516C\u91CC\uFF0C\u5C31\u4E0D\u6703\u5168\u9ED1\u4E86\u3002`,edge:n=>`<b>${n}</b>\u5C31\u5728\u5168\u9ED1\u7684\u908A\u754C\u4E0A\u3002\u5404\u5BB6\u7B97\u6CD5\u5728\u9019\u88E1\u5DEE\u5341\u5E7E\u79D2\uFF0C\u53EF\u80FD\u5168\u9ED1\u4E00\u4E0B\uFF0C\u4E5F\u53EF\u80FD\u4E0D\u6703\u3002\u5361\u7247\u4E0D\u6703\u8ACB\u5BA2\u4EBA\u6458\u4E0B\u773C\u93E1\u3002`,part:(n,t,e,i)=>`<b>${n}</b>\u4E0D\u6703\u5168\u9ED1\uFF0C\u592A\u967D\u6700\u591A\u88AB\u906E\u4F4F <b>${t}%</b>\u3002\u5F80${i}\u8D70 ${e} \u516C\u91CC\u624D\u6703\u3002`,none:n=>`${n}\u90A3\u5929\u770B\u4E0D\u5230\u65E5\u98DF\u3002`,dirs:{N:"\u5317",S:"\u5357"},dur:(n,t)=>`${n?n+" \u5206 ":""}${t} \u79D2`,play:"\u628A\u90A3\u5929\u65E9\u4E0A\u8DD1\u4E00\u904D",stop:"\u505C",lamp:"\u95DC\u6389\u9732\u53F0\u71C8",lampn:"\u9732\u53F0\u71C8\u6703\u81EA\u5DF1\u4EAE\uFF0C\u9EDE\u5B83\u95DC\u6389",cta:"\u505A\u9019\u9593\u623F\u5B50\u7684\u623F\u5BA2\u5361",rh:n=>`${n.date} ${n.time}\uFF0C\u5148\u5F69\u6392\u4E00\u6B21`,rp:"\u9019\u4E00\u523B\uFF0C\u592A\u967D\u6703\u8D70\u5230 8 \u6708 2 \u65E5\u5929\u9ED1\u6642\u7684\u540C\u4E00\u500B\u4F4D\u7F6E\u3002\u7AD9\u5230\u4F60\u60F3\u8B93\u5BA2\u4EBA\u770B\u7684\u5730\u65B9\uFF0C\u4E0D\u7528\u770B\u592A\u967D\uFF0C\u770B\u5F71\u5B50\u5C31\u597D\uFF1A\u967D\u5149\u7167\u5F97\u5230\u4F60\u7684\u81C9\uFF0C\u90A3\u5929\u5C31\u770B\u5F97\u5230\u3002",rc:(n,t)=>`\u9762\u5411${n}\uFF0C\u624B\u81C2\u4F38\u76F4\uFF0C\u5F9E\u5730\u5E73\u7DDA\u5F80\u4E0A\u758A ${t} \u500B\u62F3\u982D\u3002`,ical:"\u52A0\u9032\u884C\u4E8B\u66C6",comp:["\u5317","\u6771\u5317","\u6771","\u6771\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"],bh:"\u4F60\u9078\uFF0C\u5BA2\u4EBA\u770B\u5230\u7684\u662F\u4ED6\u7684\u8A9E\u8A00",bp:"\u4E0D\u7528\u81EA\u5DF1\u7FFB\u8B6F\u3002\u6BCF\u500B\u9078\u9805\u90FD\u6709\u4E03\u7A2E\u8A9E\u8A00\u7684\u5BEB\u6CD5\u3002",f:{n:"\u623F\u5B50\u7684\u540D\u5B57",g:"\u773C\u93E1\u653E\u5728\u54EA\u88E1",w:"\u53BB\u54EA\u88E1\u770B",l:"\u5929\u4E00\u9ED1\u6703\u81EA\u5DF1\u4EAE\u7684\u71C8",a:"\u770B\u5B8C\u4E4B\u5F8C",s:"\u4F60\u7684\u7F72\u540D",c:"\u5BA2\u4EBA\u7684\u8A9E\u8A00"},g:["\u9580\u908A\u7684\u7897\u88E1","\u9910\u684C\u4E0A","\u6AC3\u53F0","\u8ACB\u5BA2\u4EBA\u81EA\u5DF1\u5E36"],w:["\u5C4B\u9802\u9732\u53F0","\u967D\u53F0","\u9662\u5B50","\u9580\u53E3\u7684\u8857\u4E0A"],l:["\u9732\u53F0\u71C8","\u8D70\u5ECA\u71C8","\u6CF3\u6C60\u71C8","\u6C92\u6709"],a:["\u65E9\u9910\u9084\u5728","\u5EDA\u623F\u6709\u5496\u5561","\u53EF\u4EE5\u665A\u9EDE\u9000\u623F","\u4E0D\u5BEB"],t:["\u9580\u4E0A\u7684\u5361","\u5BA2\u4EBA\u7684\u624B\u6A5F","\u56DE\u8986\u5BA2\u4EBA"],co:"\u9000\u623F\u6642\u9593",print:"\u5370\u9019\u500B\u8A9E\u8A00\uFF08\u4E00\u9801\u4E09\u5F35\uFF09",printa:"\u4E03\u7A2E\u8A9E\u8A00\u90FD\u5370",open:"\u6253\u958B\u5BA2\u4EBA\u7684\u624B\u6A5F\u9801",copy:"\u8907\u88FD\u9019\u6BB5",copied:"\u5DF2\u8907\u88FD",prev:"\u9810\u89BD",nm:"Casa Jazm\xEDn",sg:"Carmen",oh:"\u4E00\u9593\u623F\u5B50\uFF0C\u4E00\u6B21\u8CB7\u65B7 \u20AC19",op:"\u67E5\u6642\u9593\u3001\u5F69\u6392\u65E5\u548C\u9810\u89BD\u90FD\u514D\u8CBB\u3002\u8CB7\u4E86\u4E4B\u5F8C\uFF0C\u4E03\u7A2E\u8A9E\u8A00\u7684\u9580\u5361\u3001\u5BA2\u4EBA\u7684\u624B\u6A5F\u9801\u548C\u56DE\u8986\u8A0A\u606F\u90FD\u6C92\u6709\u6D6E\u6C34\u5370\uFF0C\u5730\u5740\u53EF\u4EE5\u6539\u5230\u65E5\u98DF\u7576\u5929\u3002",ob:"\u9084\u6C92\u958B\u8CE3",src:"\u6642\u9593\u4F9D\u592A\u967D\u8207\u6708\u4EAE\u7684\u4F4D\u7F6E\u8A08\u7B97\uFF0C\u5168\u9ED1\u9577\u5EA6\u8DDF\u897F\u73ED\u7259\u570B\u5BB6\u5730\u7406\u9662\u516C\u5E03\u7684\u56DB\u500B\u57CE\u5E02\u76F8\u5DEE 0 \u5230 4 \u79D2\u3002\u5929\u6C23\u4E0D\u5728\u8A08\u7B97\u5167\u3002\u5730\u540D\uFF1AGeoNames\u3002",safe:"\u53EA\u6709\u5B8C\u5168\u5929\u9ED1\u6642\u624D\u80FD\u4E0D\u6234\u65E5\u98DF\u773C\u93E1\u3002\u5176\u4ED6\u6642\u9593\u90FD\u8981\u6234\u3002"},en:{title:"What time does your house go dark? Eclipse cards for hosts",h:"This is when your house goes dark.",hp:"This is as dark as your house gets.",sub:"A total solar eclipse crosses southern Spain on 2 August 2027. Within one city, every house goes dark at its own time, for its own length.",ph:"Address, town or coordinates",go:"Check my house",pin:"Is the pin on your house?",pinp:"This is the spot your times are worked out for. If it\u2019s off, paste your coordinates at the top.",cta2:"Make the door card, \u20AC19",free:"Checking and previews are free.",loc:"Looking for that address\u2026",which:"Which one is it?",nf:"We couldn\u2019t find that address. Try the town, or paste coordinates such as 36.7213, -4.4214.",total:(n,t)=>`<b>${n}</b> is dark for <b>${t}</b>.`,edgeIn:(n,t)=>`Go ${n} km ${t} and it never gets fully dark.`,edge:n=>`<b>${n}</b> sits right on the edge. Calculations differ by ten seconds or more here, so it may go fully dark for a moment or not at all. Your cards won\u2019t tell guests to take their glasses off.`,part:(n,t,e,i)=>`<b>${n}</b> won\u2019t go fully dark. At most <b>${t}%</b> of the sun is covered. Go ${e} km ${i} for the real thing.`,none:n=>`The eclipse can\u2019t be seen from ${n}.`,dirs:{N:"north",S:"south"},dur:(n,t)=>`${n?n+" min ":""}${t} s`,play:"Play the morning",stop:"Stop",lamp:"Turn off the terrace light",lampn:"The terrace light comes on by itself. Tap it off.",cta:"Make the cards for this house",rh:n=>`Rehearse on ${n.date} at ${n.time}`,rp:"At that moment the sun stands exactly where it will be when your house goes dark on 2 August. Stand in the spot you have in mind for your guests. Don\u2019t look at the sun, just check the light: if it reaches your face, they\u2019ll see the eclipse from there.",rc:(n,t)=>`Face ${n}. With your arm out straight, count ${t} fists up from the horizon.`,ical:"Add to calendar",comp:["north","north-east","east","south-east","south","south-west","west","north-west"],bh:"You choose. Guests read it in their language.",bp:"Nothing to translate. Every option is already written in seven languages.",f:{n:"Name of the house",g:"Where the glasses are",w:"Where to watch",l:"Light that comes on by itself",a:"Afterwards",s:"Signed by",c:"Your guests read"},g:["In the bowl by the door","On the dining table","At reception","Guests bring their own"],w:["The roof terrace","The balcony","The garden","The street outside"],l:["Terrace light","Hall light","Pool light","None"],a:["Breakfast is still on","Coffee in the kitchen","Late check-out","Leave it out"],t:["Door card","Guest\u2019s phone","Reply to a guest"],co:"Check-out time",print:"Print this language (three per A4)",printa:"Print all seven",open:"Open the guest\u2019s page",copy:"Copy this",copied:"Copied",prev:"PREVIEW",nm:"Casa Jazm\xEDn",sg:"Carmen",oh:"\u20AC19 for one house, paid once",op:"Checking your time, the rehearsal and the previews are free. Paying removes the preview mark from the door cards, guest page and replies in all seven languages. You can correct the address up to the day itself.",ob:"Not on sale yet",src:"Times are computed from the positions of the sun and moon. Darkness lengths are within 4 seconds of those published by Spain\u2019s National Geographic Institute for four cities. Weather is not included. Place names: GeoNames.",safe:"Only during complete darkness is it safe to look without eclipse glasses. Keep them on at every other moment."},es:{title:"\xBFA qu\xE9 hora se hace de noche en tu casa? Tarjetas del eclipse para anfitriones",h:"A esta hora se hace de noche en tu casa.",hp:"A esta hora tu casa llega a su m\xEDnimo de luz.",sub:"El 2 de agosto de 2027 hay eclipse total de sol. Dentro de una misma ciudad, cada casa se queda a oscuras a su hora y durante su propio tiempo.",ph:"Direcci\xF3n, pueblo o coordenadas",go:"Ver mi casa",pin:"\xBFEst\xE1 el pin en tu casa?",pinp:"Las horas se calculan para este punto. Si no es tu casa, pega las coordenadas arriba.",cta2:"Hacer la tarjeta, 19 \u20AC",free:"Consultar y ver muestras es gratis.",loc:"Buscando la direcci\xF3n\u2026",which:"\xBFCu\xE1l es?",nf:"No encontramos esa direcci\xF3n. Prueba con el pueblo o pega las coordenadas, por ejemplo 36.7213, -4.4214.",total:(n,t)=>`<b>${n}</b> se queda a oscuras <b>${t}</b>.`,edgeIn:(n,t)=>`A ${n} km hacia el ${t} ya no se hace de noche del todo.`,edge:n=>`<b>${n}</b> est\xE1 justo en el borde. Aqu\xED los c\xE1lculos difieren m\xE1s de diez segundos: puede quedarse a oscuras un instante o no llegar. Tus tarjetas no dir\xE1n que se quiten las gafas.`,part:(n,t,e,i)=>`<b>${n}</b> no se queda a oscuras del todo. El sol se cubre como mucho un <b>${t} %</b>. Hay que ir ${e} km hacia el ${i}.`,none:n=>`El eclipse no se ve desde ${n}.`,dirs:{N:"norte",S:"sur"},dur:(n,t)=>`${n?n+" min ":""}${t} s`,play:"Ver pasar la ma\xF1ana",stop:"Parar",lamp:"Apagar la luz de la terraza",lampn:"La luz de la terraza se enciende sola. T\xF3cala para apagarla.",cta:"Hacer las tarjetas de esta casa",rh:n=>`Ens\xE1yalo el ${n.date} a las ${n.time}`,rp:"En ese momento el sol est\xE1 justo donde estar\xE1 cuando tu casa se quede a oscuras el 2 de agosto. Ponte en el sitio que has pensado para tus hu\xE9spedes. No mires al sol, f\xEDjate en la luz: si te da en la cara, desde ah\xED ver\xE1n el eclipse.",rc:(n,t)=>`Mira hacia el ${n}. Con el brazo estirado, cuenta ${t} pu\xF1os desde el horizonte.`,ical:"A\xF1adir al calendario",comp:["norte","noreste","este","sureste","sur","suroeste","oeste","noroeste"],bh:"T\xFA eliges. Cada hu\xE9sped lo lee en su idioma.",bp:"No tienes que traducir nada. Cada opci\xF3n ya est\xE1 escrita en siete idiomas.",f:{n:"Nombre de la casa",g:"D\xF3nde est\xE1n las gafas",w:"D\xF3nde verlo",l:"Luz que se enciende sola",a:"Despu\xE9s",s:"Firma",c:"Tus hu\xE9spedes leen"},g:["En el cuenco de la entrada","En la mesa del comedor","En recepci\xF3n","Que traigan las suyas"],w:["La azotea","El balc\xF3n","El jard\xEDn","La calle, en la puerta"],l:["Luz de la terraza","Luz del pasillo","Luz de la piscina","Ninguna"],a:["El desayuno sigue puesto","Hay caf\xE9 en la cocina","Salida m\xE1s tarde","No poner nada"],t:["Tarjeta de puerta","M\xF3vil del hu\xE9sped","Respuesta"],co:"Hora de salida",print:"Imprimir este idioma (tres por A4)",printa:"Imprimir los siete",open:"Abrir la p\xE1gina del hu\xE9sped",copy:"Copiar",copied:"Copiado",prev:"MUESTRA",nm:"Casa Jazm\xEDn",sg:"Carmen",oh:"19 \u20AC por casa, un solo pago",op:"Consultar la hora, el ensayo y las muestras es gratis. Al pagar desaparece la marca de muestra de las tarjetas, la p\xE1gina del hu\xE9sped y las respuestas en los siete idiomas. Puedes corregir la direcci\xF3n hasta el mismo d\xEDa.",ob:"Todav\xEDa no est\xE1 a la venta",src:"Las horas se calculan con las posiciones del sol y la luna. La duraci\xF3n difiere en 4 segundos como m\xE1ximo de la publicada por el Instituto Geogr\xE1fico Nacional para cuatro ciudades. No incluye el tiempo. Top\xF3nimos: GeoNames.",safe:"Solo con oscuridad total se puede mirar sin gafas de eclipse. El resto del tiempo, siempre puestas."}};var na={en:{name:"English",h:n=>`This house goes dark at ${n}`,hp:n=>`The sun is most covered at ${n}`,d:(n,t)=>`Dark for ${n?n+" min ":""}${t} s`,c1:"It begins",g:["Glasses on. They are in the bowl by the door.","Glasses on. They are on the dining table.","Glasses on. Ask for them at reception.","Put your eclipse glasses on."],w:["Go up to the roof terrace","Go out on the balcony","Go out to the garden","Go down to the street"],wp:(n,t)=>`Face ${n}, ${t} fists above the horizon.`,l:["Turn off the terrace light","Turn off the hall light","Turn off the pool light"],lp:"It comes on by itself in the dark.",c2:"When the last bead of sun is gone, glasses off. Look for the white ring around the moon.",c3:"Glasses back on",c3p:"Ten seconds early, before the light returns.",pk:"Darkest moment",pp:"It doesn\u2019t go fully dark here. Keep your glasses on the whole time.",a:["Breakfast is still on","There is coffee in the kitchen",n=>`Check-out at ${n} today`],c4:"It\u2019s over",comp:["north","north-east","east","south-east","south","south-west","west","north-west"],date:"Monday 2 August 2027",r:n=>`Hello! Yes, you can see the eclipse from ${n.n}. On Monday 2 August 2027 it goes completely dark here at ${n.t}, for ${n.d}. ${n.w}

The whole eclipse runs from ${n.c1} to ${n.c4}. All times are local and worked out for this house, not just the town. Clouds are the one thing we can\u2019t promise.

${n.s}`,rp:n=>`Hello! From ${n.n} you\u2019ll see a deep partial eclipse on Monday 2 August 2027. At ${n.t}, ${n.p}% of the sun is covered. It doesn\u2019t go fully dark at this address, so please keep eclipse glasses on throughout.

${n.s}`,rw:["The best spot is our roof terrace.","The best spot is the balcony.","The best spot is the garden.","The best spot is the street right outside."],u:{wait:"until it goes dark",on:"Glasses on",off:"All dark? Glasses off, look up.",back:"Glasses back on",done:"It\u2019s over. The moon has moved on.",snd:"Sound on",sndn:"Sound off",pv:"Preview",sim:"Play the morning",live:"Back to now",days:"days"}},de:{name:"Deutsch",h:n=>`Um ${n} wird es in diesem Haus dunkel`,hp:n=>`Um ${n} ist die Sonne am st\xE4rksten bedeckt`,d:(n,t)=>`${n?n+" min ":""}${t} s dunkel`,c1:"Es beginnt",g:["Brille auf. Sie liegt in der Schale an der T\xFCr.","Brille auf. Sie liegt auf dem Esstisch.","Brille auf. Es gibt sie an der Rezeption.","Setzen Sie Ihre Sonnenfinsternisbrille auf."],w:["Gehen Sie auf die Dachterrasse","Gehen Sie auf den Balkon","Gehen Sie in den Garten","Gehen Sie vor die Haust\xFCr"],wp:(n,t)=>`Blick nach ${n}, ${t} F\xE4uste \xFCber dem Horizont.`,l:["Terrassenlicht ausschalten","Flurlicht ausschalten","Poollicht ausschalten"],lp:"Es geht im Dunkeln von selbst an.",c2:"Wenn der letzte Lichtpunkt weg ist: Brille ab. Achten Sie auf den wei\xDFen Ring um den Mond.",c3:"Brille wieder auf",c3p:"Zehn Sekunden fr\xFCher, bevor das Licht kommt.",pk:"Der dunkelste Moment",pp:"Hier wird es nicht ganz dunkel. Lassen Sie die Brille die ganze Zeit auf.",a:["Es gibt noch Fr\xFChst\xFCck","In der K\xFCche gibt es Kaffee",n=>`Check-out heute um ${n}`],c4:"Es ist vorbei",comp:["Norden","Nordosten","Osten","S\xFCdosten","S\xFCden","S\xFCdwesten","Westen","Nordwesten"],date:"Montag, 2. August 2027",r:n=>`Hallo! Ja, von ${n.n} aus sehen Sie die Sonnenfinsternis. Am Montag, dem 2. August 2027, wird es hier um ${n.t} vollst\xE4ndig dunkel, f\xFCr ${n.d}. ${n.w}

Die gesamte Finsternis dauert von ${n.c1} bis ${n.c4}. Alle Zeiten sind Ortszeit und gelten f\xFCr dieses Haus, nicht nur f\xFCr den Ort. Nur wolkenfreien Himmel k\xF6nnen wir nicht versprechen.

${n.s}`,rp:n=>`Hallo! Von ${n.n} aus sehen Sie am Montag, dem 2. August 2027, eine starke partielle Sonnenfinsternis. Um ${n.t} sind ${n.p} % der Sonne bedeckt. Ganz dunkel wird es an dieser Adresse nicht. Bitte tragen Sie durchgehend eine Sonnenfinsternisbrille.

${n.s}`,rw:["Am besten sieht man sie von unserer Dachterrasse.","Am besten sieht man sie vom Balkon.","Am besten sieht man sie im Garten.","Am besten sieht man sie direkt vor der Haust\xFCr."],u:{wait:"bis es dunkel wird",on:"Brille auf",off:"Ganz dunkel? Brille ab, hochschauen.",back:"Brille wieder auf",done:"Es ist vorbei. Der Mond ist weitergezogen.",snd:"Ton an",sndn:"Ton aus",pv:"Vorschau",sim:"Den Morgen abspielen",live:"Zur\xFCck zu jetzt",days:"Tage"}},fr:{name:"Fran\xE7ais",h:n=>`Cette maison plonge dans le noir \xE0 ${n}`,hp:n=>`Le soleil est le plus cach\xE9 \xE0 ${n}`,d:(n,t)=>`Noir : ${n?n+" min ":""}${t} s`,c1:"\xC7a commence",g:["Mettez vos lunettes. Elles sont dans le bol pr\xE8s de la porte.","Mettez vos lunettes. Elles sont sur la table \xE0 manger.","Mettez vos lunettes. Demandez-les \xE0 la r\xE9ception.","Mettez vos lunettes d\u2019\xE9clipse."],w:["Montez sur le toit-terrasse","Allez sur le balcon","Allez dans le jardin","Descendez dans la rue"],wp:(n,t)=>`Regardez vers ${n}, \xE0 ${t} poings au-dessus de l\u2019horizon.`,l:["\xC9teignez la lumi\xE8re de la terrasse","\xC9teignez la lumi\xE8re du couloir","\xC9teignez la lumi\xE8re de la piscine"],lp:"Elle s\u2019allume toute seule dans le noir.",c2:"Quand le dernier point de lumi\xE8re a disparu, retirez les lunettes. Cherchez l\u2019anneau blanc autour de la lune.",c3:"Remettez vos lunettes",c3p:"Dix secondes avant le retour de la lumi\xE8re.",pk:"Le moment le plus sombre",pp:"Il ne fait pas compl\xE8tement noir ici. Gardez vos lunettes tout le temps.",a:["Petit-d\xE9jeuner servi","Il y a du caf\xE9 dans la cuisine",n=>`D\xE9part \xE0 ${n} aujourd\u2019hui`],c4:"C\u2019est fini",comp:["le nord","le nord-est","l\u2019est","le sud-est","le sud","le sud-ouest","l\u2019ouest","le nord-ouest"],date:"lundi 2 ao\xFBt 2027",r:n=>`Bonjour ! Oui, on voit l\u2019\xE9clipse depuis ${n.n}. Le lundi 2 ao\xFBt 2027, il fait compl\xE8tement noir ici \xE0 ${n.t}, pendant ${n.d}. ${n.w}

L\u2019\xE9clipse dure en tout de ${n.c1} \xE0 ${n.c4}. Ce sont des heures locales, calcul\xE9es pour cette maison, pas seulement pour la ville. Seule l\u2019absence de nuages n\u2019est pas garantie.

${n.s}`,rp:n=>`Bonjour ! Depuis ${n.n}, vous verrez une forte \xE9clipse partielle le lundi 2 ao\xFBt 2027. \xC0 ${n.t}, ${n.p} % du soleil est cach\xE9. Il ne fait pas compl\xE8tement noir \xE0 cette adresse : gardez vos lunettes d\u2019\xE9clipse tout le temps.

${n.s}`,rw:["Le meilleur endroit est notre toit-terrasse.","Le meilleur endroit est le balcon.","Le meilleur endroit est le jardin.","Le meilleur endroit est la rue, juste devant."],u:{wait:"avant le noir",on:"Lunettes sur le nez",off:"Tout est noir ? Retirez les lunettes.",back:"Remettez les lunettes",done:"C\u2019est fini. La lune est pass\xE9e.",snd:"Activer le son",sndn:"Couper le son",pv:"Aper\xE7u",sim:"Revoir la matin\xE9e",live:"Revenir \xE0 maintenant",days:"jours"}},nl:{name:"Nederlands",h:n=>`Dit huis wordt donker om ${n}`,hp:n=>`De zon is het meest bedekt om ${n}`,d:(n,t)=>`${n?n+" min ":""}${t} s donker`,c1:"Het begint",g:["Bril op. Ze liggen in de schaal bij de deur.","Bril op. Ze liggen op de eettafel.","Bril op. Vraag ernaar bij de receptie.","Zet je eclipsbril op."],w:["Ga naar het dakterras","Ga naar het balkon","Ga naar de tuin","Ga de straat op"],wp:(n,t)=>`Kijk naar het ${n}, ${t} vuisten boven de horizon.`,l:["Doe het terraslicht uit","Doe het ganglicht uit","Doe het zwembadlicht uit"],lp:"Het gaat in het donker vanzelf aan.",c2:"Is het laatste lichtpuntje weg, dan mag de bril af. Zoek de witte ring om de maan.",c3:"Bril weer op",c3p:"Tien seconden eerder dan het licht.",pk:"Het donkerste moment",pp:"Het wordt hier niet helemaal donker. Houd je bril de hele tijd op.",a:["Het ontbijt staat nog klaar","Er is koffie in de keuken",n=>`Uitchecken vandaag om ${n}`],c4:"Het is voorbij",comp:["noorden","noordoosten","oosten","zuidoosten","zuiden","zuidwesten","westen","noordwesten"],date:"maandag 2 augustus 2027",r:n=>`Hallo! Ja, vanaf ${n.n} kun je de eclips zien. Op maandag 2 augustus 2027 wordt het hier om ${n.t} helemaal donker, ${n.d} lang. ${n.w}

De hele eclips duurt van ${n.c1} tot ${n.c4}. Alle tijden zijn lokale tijd en gelden voor dit huis, niet alleen voor de plaats. Alleen een wolkenloze lucht kunnen we niet beloven.

${n.s}`,rp:n=>`Hallo! Vanaf ${n.n} zie je op maandag 2 augustus 2027 een diepe gedeeltelijke eclips. Om ${n.t} is ${n.p}% van de zon bedekt. Op dit adres wordt het niet helemaal donker, dus houd de eclipsbril steeds op.

${n.s}`,rw:["De beste plek is ons dakterras.","De beste plek is het balkon.","De beste plek is de tuin.","De beste plek is de straat voor de deur."],u:{wait:"tot het donker wordt",on:"Bril op",off:"Helemaal donker? Bril af.",back:"Bril weer op",done:"Het is voorbij. De maan is verder getrokken.",snd:"Geluid aan",sndn:"Geluid uit",pv:"Voorbeeld",sim:"Speel de ochtend af",live:"Terug naar nu",days:"dagen"}},es:{name:"Espa\xF1ol",h:n=>`Esta casa se queda a oscuras a las ${n}`,hp:n=>`El sol est\xE1 m\xE1s cubierto a las ${n}`,d:(n,t)=>`${n?n+" min ":""}${t} s a oscuras`,c1:"Empieza",g:["Poneos las gafas. Est\xE1n en el cuenco de la entrada.","Poneos las gafas. Est\xE1n en la mesa del comedor.","Poneos las gafas. Pedidlas en recepci\xF3n.","Poneos las gafas de eclipse."],w:["Subid a la azotea","Salid al balc\xF3n","Salid al jard\xEDn","Bajad a la calle"],wp:(n,t)=>`Mirad al ${n}, a ${t} pu\xF1os sobre el horizonte.`,l:["Apagad la luz de la terraza","Apagad la luz del pasillo","Apagad la luz de la piscina"],lp:"Se enciende sola cuando oscurece.",c2:"Cuando desaparezca el \xFAltimo punto de sol, quitaos las gafas. Buscad el anillo blanco alrededor de la luna.",c3:"Gafas puestas otra vez",c3p:"Diez segundos antes de que vuelva la luz.",pk:"El momento m\xE1s oscuro",pp:"Aqu\xED no se hace de noche del todo. No os quit\xE9is las gafas en ning\xFAn momento.",a:["El desayuno sigue puesto","Hay caf\xE9 en la cocina",n=>`Hoy, salida a las ${n}`],c4:"Se acab\xF3",comp:["norte","noreste","este","sureste","sur","suroeste","oeste","noroeste"],date:"lunes, 2 de agosto de 2027",r:n=>`\xA1Hola! S\xED, el eclipse se ve desde ${n.n}. El lunes 2 de agosto de 2027 se hace completamente de noche aqu\xED a las ${n.t}, durante ${n.d}. ${n.w}

El eclipse entero va de las ${n.c1} a las ${n.c4}. Es hora local y calculada para esta casa, no solo para el pueblo. Lo \xFAnico que no podemos prometer es que no haya nubes.

${n.s}`,rp:n=>`\xA1Hola! Desde ${n.n} se ve un eclipse parcial muy profundo el lunes 2 de agosto de 2027. A las ${n.t} se cubre el ${n.p} % del sol. En esta direcci\xF3n no se hace de noche del todo, as\xED que hay que llevar las gafas de eclipse en todo momento.

${n.s}`,rw:["El mejor sitio es nuestra azotea.","El mejor sitio es el balc\xF3n.","El mejor sitio es el jard\xEDn.","El mejor sitio es la calle, en la misma puerta."],u:{wait:"para que se haga de noche",on:"Gafas puestas",off:"\xBFTodo oscuro? Fuera gafas.",back:"Gafas puestas otra vez",done:"Se acab\xF3. La luna ha pasado.",snd:"Activar sonido",sndn:"Quitar sonido",pv:"Muestra",sim:"Ver pasar la ma\xF1ana",live:"Volver a ahora",days:"d\xEDas"}},ja:{name:"\u65E5\u672C\u8A9E",h:n=>`\u3053\u306E\u5BB6\u306F ${n} \u306B\u6697\u304F\u306A\u308A\u307E\u3059`,hp:n=>`\u592A\u967D\u304C\u3044\u3061\u3070\u3093\u6B20\u3051\u308B\u306E\u306F ${n}`,d:(n,t)=>`${n?n+"\u5206":""}${t}\u79D2\u9593\u3001\u771F\u3063\u6697\u306B`,c1:"\u6B20\u3051\u306F\u3058\u3081",g:["\u3081\u304C\u306D\u3092\u304B\u3051\u3066\u304F\u3060\u3055\u3044\u3002\u7384\u95A2\u306E\u5668\u306B\u3042\u308A\u307E\u3059\u3002","\u3081\u304C\u306D\u3092\u304B\u3051\u3066\u304F\u3060\u3055\u3044\u3002\u98DF\u5353\u306E\u4E0A\u306B\u3042\u308A\u307E\u3059\u3002","\u3081\u304C\u306D\u3092\u304B\u3051\u3066\u304F\u3060\u3055\u3044\u3002\u30D5\u30ED\u30F3\u30C8\u306B\u3042\u308A\u307E\u3059\u3002","\u65E5\u98DF\u3081\u304C\u306D\u3092\u304B\u3051\u3066\u304F\u3060\u3055\u3044\u3002"],w:["\u5C4B\u4E0A\u30C6\u30E9\u30B9\u3078","\u30D0\u30EB\u30B3\u30CB\u30FC\u3078","\u5EAD\u3078","\u5BB6\u306E\u524D\u306E\u901A\u308A\u3078"],wp:(n,t)=>`${n}\u306E\u7A7A\u3001\u5730\u5E73\u7DDA\u304B\u3089\u3053\u3076\u3057${t}\u3064\u5206\u306E\u9AD8\u3055\u3002`,l:["\u30C6\u30E9\u30B9\u306E\u660E\u304B\u308A\u3092\u6D88\u3059","\u5ECA\u4E0B\u306E\u660E\u304B\u308A\u3092\u6D88\u3059","\u30D7\u30FC\u30EB\u306E\u660E\u304B\u308A\u3092\u6D88\u3059"],lp:"\u6697\u304F\u306A\u308B\u3068\u81EA\u52D5\u3067\u3064\u304D\u307E\u3059\u3002",c2:"\u6700\u5F8C\u306E\u5149\u306E\u7C92\u304C\u6D88\u3048\u305F\u3089\u3001\u3081\u304C\u306D\u3092\u5916\u3057\u307E\u3059\u3002\u6708\u306E\u307E\u308F\u308A\u306E\u767D\u3044\u8F2A\u3092\u898B\u3066\u304F\u3060\u3055\u3044\u3002",c3:"\u3081\u304C\u306D\u3092\u304B\u3051\u76F4\u3059",c3p:"\u5149\u304C\u623B\u308B10\u79D2\u524D\u3067\u3059\u3002",pk:"\u3044\u3061\u3070\u3093\u6697\u3044\u77AC\u9593",pp:"\u3053\u3053\u3067\u306F\u771F\u3063\u6697\u306B\u306F\u306A\u308A\u307E\u305B\u3093\u3002\u3081\u304C\u306D\u306F\u305A\u3063\u3068\u304B\u3051\u305F\u307E\u307E\u3067\u3002",a:["\u671D\u98DF\u306F\u307E\u3060\u3042\u308A\u307E\u3059","\u30AD\u30C3\u30C1\u30F3\u306B\u30B3\u30FC\u30D2\u30FC\u304C\u3042\u308A\u307E\u3059",n=>`\u4ECA\u65E5\u306E\u30C1\u30A7\u30C3\u30AF\u30A2\u30A6\u30C8\u306F ${n}`],c4:"\u304A\u3057\u307E\u3044",comp:["\u5317","\u5317\u6771","\u6771","\u5357\u6771","\u5357","\u5357\u897F","\u897F","\u5317\u897F"],date:"2027\u5E748\u67082\u65E5\uFF08\u6708\uFF09",r:n=>`\u3053\u3093\u306B\u3061\u306F\u3002\u306F\u3044\u3001${n.n}\u304B\u3089\u65E5\u98DF\u3092\u3054\u89A7\u3044\u305F\u3060\u3051\u307E\u3059\u30022027\u5E748\u67082\u65E5\uFF08\u6708\uFF09\u3001\u3053\u3053\u306F ${n.t} \u306B\u771F\u3063\u6697\u306B\u306A\u308A\u3001${n.d}\u7D9A\u304D\u307E\u3059\u3002${n.w}

\u6B20\u3051\u306F\u3058\u3081\u306F ${n.c1}\u3001\u7D42\u308F\u308A\u306F ${n.c4} \u3067\u3059\u3002\u6642\u523B\u306F\u3059\u3079\u3066\u73FE\u5730\u6642\u9593\u3067\u3001\u753A\u5168\u4F53\u3067\u306F\u306A\u304F\u3053\u306E\u5BB6\u306E\u3082\u306E\u3067\u3059\u3002\u96F2\u3060\u3051\u306F\u304A\u7D04\u675F\u3067\u304D\u307E\u305B\u3093\u3002

${n.s}`,rp:n=>`\u3053\u3093\u306B\u3061\u306F\u3002${n.n}\u304B\u3089\u306F\u30012027\u5E748\u67082\u65E5\uFF08\u6708\uFF09\u306B\u5927\u304D\u304F\u6B20\u3051\u305F\u90E8\u5206\u65E5\u98DF\u304C\u898B\u3048\u307E\u3059\u3002${n.t} \u306B\u592A\u967D\u306E${n.p}%\u304C\u96A0\u308C\u307E\u3059\u3002\u3053\u306E\u4F4F\u6240\u3067\u306F\u771F\u3063\u6697\u306B\u306F\u306A\u308A\u307E\u305B\u3093\u306E\u3067\u3001\u65E5\u98DF\u3081\u304C\u306D\u306F\u305A\u3063\u3068\u304B\u3051\u305F\u307E\u307E\u3054\u89A7\u304F\u3060\u3055\u3044\u3002

${n.s}`,rw:["\u3044\u3061\u3070\u3093\u3088\u304F\u898B\u3048\u308B\u306E\u306F\u5C4B\u4E0A\u30C6\u30E9\u30B9\u3067\u3059\u3002","\u3044\u3061\u3070\u3093\u3088\u304F\u898B\u3048\u308B\u306E\u306F\u30D0\u30EB\u30B3\u30CB\u30FC\u3067\u3059\u3002","\u3044\u3061\u3070\u3093\u3088\u304F\u898B\u3048\u308B\u306E\u306F\u5EAD\u3067\u3059\u3002","\u3044\u3061\u3070\u3093\u3088\u304F\u898B\u3048\u308B\u306E\u306F\u5BB6\u306E\u524D\u306E\u901A\u308A\u3067\u3059\u3002"],u:{wait:"\u3067\u6697\u304F\u306A\u308A\u307E\u3059",on:"\u3081\u304C\u306D\u3092\u304B\u3051\u3066",off:"\u771F\u3063\u6697\u306A\u3089\u3001\u3081\u304C\u306D\u3092\u5916\u3057\u3066",back:"\u3081\u304C\u306D\u3092\u304B\u3051\u76F4\u3057\u3066",done:"\u304A\u3057\u307E\u3044\u3002\u6708\u306F\u901A\u308A\u3059\u304E\u307E\u3057\u305F\u3002",snd:"\u97F3\u3092\u51FA\u3059",sndn:"\u97F3\u3092\u6D88\u3059",pv:"\u898B\u672C",sim:"\u305D\u306E\u671D\u3092\u518D\u751F",live:"\u4ECA\u306B\u623B\u308B",days:"\u65E5"}},zh:{name:"\u4E2D\u6587",h:n=>`\u9019\u9593\u623F\u5B50 ${n} \u5929\u9ED1`,hp:n=>`${n}\uFF0C\u592A\u967D\u88AB\u906E\u5F97\u6700\u591A`,d:(n,t)=>`\u5168\u9ED1 ${n?n+" \u5206 ":""}${t} \u79D2`,c1:"\u958B\u59CB\u4E86",g:["\u6234\u4E0A\u773C\u93E1\uFF0C\u5C31\u5728\u9580\u908A\u7684\u7897\u88E1\u3002","\u6234\u4E0A\u773C\u93E1\uFF0C\u5C31\u5728\u9910\u684C\u4E0A\u3002","\u6234\u4E0A\u773C\u93E1\uFF0C\u8ACB\u5230\u6AC3\u53F0\u62FF\u3002","\u8ACB\u6234\u4E0A\u4F60\u7684\u65E5\u98DF\u773C\u93E1\u3002"],w:["\u4E0A\u5C4B\u9802\u9732\u53F0","\u5230\u967D\u53F0\u4E0A","\u5230\u9662\u5B50\u88E1","\u5230\u9580\u53E3\u7684\u8857\u4E0A"],wp:(n,t)=>`\u9762\u5411${n}\uFF0C\u5730\u5E73\u7DDA\u5F80\u4E0A ${t} \u500B\u62F3\u982D\u3002`,l:["\u95DC\u6389\u9732\u53F0\u71C8","\u95DC\u6389\u8D70\u5ECA\u71C8","\u95DC\u6389\u6CF3\u6C60\u71C8"],lp:"\u5929\u4E00\u9ED1\u5B83\u6703\u81EA\u5DF1\u4EAE\u3002",c2:"\u6700\u5F8C\u4E00\u9EDE\u967D\u5149\u6D88\u5931\u5F8C\uFF0C\u624D\u6458\u4E0B\u773C\u93E1\u3002\u627E\u6708\u4EAE\u5916\u9762\u90A3\u5708\u767D\u5149\u3002",c3:"\u6234\u56DE\u773C\u93E1",c3p:"\u6BD4\u967D\u5149\u56DE\u4F86\u65E9 10 \u79D2\u3002",pk:"\u6700\u6697\u7684\u4E00\u523B",pp:"\u9019\u88E1\u4E0D\u6703\u5168\u9ED1\uFF0C\u773C\u93E1\u8ACB\u5F9E\u982D\u6234\u5230\u5C3E\u3002",a:["\u65E9\u9910\u9084\u5728","\u5EDA\u623F\u6709\u5496\u5561",n=>`\u4ECA\u5929 ${n} \u9000\u623F`],c4:"\u7D50\u675F\u4E86",comp:["\u5317","\u6771\u5317","\u6771","\u6771\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"],date:"2027 \u5E74 8 \u6708 2 \u65E5\uFF08\u4E00\uFF09",r:n=>`\u4F60\u597D\uFF01\u53EF\u4EE5\uFF0C\u5F9E${n.n}\u770B\u5F97\u5230\u65E5\u98DF\u30022027 \u5E74 8 \u6708 2 \u65E5\uFF08\u4E00\uFF09\uFF0C\u9019\u88E1 ${n.t} \u6703\u5B8C\u5168\u5929\u9ED1\uFF0C\u9577\u9054 ${n.d}\u3002${n.w}

\u6574\u5834\u65E5\u98DF\u5F9E ${n.c1} \u5230 ${n.c4}\u3002\u90FD\u662F\u7576\u5730\u6642\u9593\uFF0C\u800C\u4E14\u662F\u9019\u9593\u623F\u5B50\u7684\u6642\u9593\uFF0C\u4E0D\u53EA\u662F\u9019\u5EA7\u57CE\u5E02\u7684\u3002\u53EA\u6709\u96F2\uFF0C\u6211\u5011\u6C92\u8FA6\u6CD5\u4FDD\u8B49\u3002

${n.s}`,rp:n=>`\u4F60\u597D\uFF012027 \u5E74 8 \u6708 2 \u65E5\uFF08\u4E00\uFF09\uFF0C\u5F9E${n.n}\u770B\u5F97\u5230\u906E\u5F97\u5F88\u6DF1\u7684\u65E5\u504F\u98DF\uFF0C${n.t} \u592A\u967D\u6703\u88AB\u906E\u4F4F ${n.p}%\u3002\u9019\u500B\u5730\u5740\u4E0D\u6703\u5168\u9ED1\uFF0C\u8ACB\u5168\u7A0B\u6234\u8457\u65E5\u98DF\u773C\u93E1\u3002

${n.s}`,rw:["\u6700\u597D\u7684\u4F4D\u7F6E\u662F\u6211\u5011\u7684\u5C4B\u9802\u9732\u53F0\u3002","\u6700\u597D\u7684\u4F4D\u7F6E\u662F\u967D\u53F0\u3002","\u6700\u597D\u7684\u4F4D\u7F6E\u662F\u9662\u5B50\u3002","\u6700\u597D\u7684\u4F4D\u7F6E\u5C31\u5728\u9580\u53E3\u7684\u8857\u4E0A\u3002"],u:{wait:"\u5F8C\u5929\u9ED1",on:"\u6234\u4E0A\u773C\u93E1",off:"\u5168\u6697\u4E86\u55CE\uFF1F\u6458\u4E0B\u773C\u93E1",back:"\u6234\u56DE\u773C\u93E1",done:"\u7D50\u675F\u4E86\uFF0C\u6708\u4EAE\u8D70\u904E\u53BB\u4E86\u3002",snd:"\u958B\u8072\u97F3",sndn:"\u95DC\u8072\u97F3",pv:"\u9810\u89BD",sim:"\u628A\u90A3\u5929\u65E9\u4E0A\u8DD1\u4E00\u904D",live:"\u56DE\u5230\u73FE\u5728",days:"\u5929"}}};var si=(n,t,e)=>new Intl.DateTimeFormat("en-GB",{timeZone:t,hour:"2-digit",minute:"2-digit",...e?{second:"2-digit"}:{},hourCycle:"h23"}).format(n),Pl=n=>Math.max(1,Math.round(n/10)),N0=n=>Math.round(n/45)%8,Nd={en:(n,t)=>`${n?n+" min ":""}${t} s`,de:(n,t)=>`${n?n+" Min. ":""}${t} Sek.`,fr:(n,t)=>`${n?n+" min ":""}${t} s`,nl:(n,t)=>`${n?n+" min ":""}${t} s`,es:(n,t)=>`${n?n+" min ":""}${t} s`,ja:(n,t)=>`${n?n+"\u5206":""}${t}\u79D2\u9593`,zh:(n,t)=>`${n?n+" \u5206 ":""}${t} \u79D2`},Il=n=>{let t=Math.floor(n);return[Math.floor(t/60),t%60]},U0=(n,t)=>{let e=vi(n.ob,t),i=n.kind==="total"&&t>n.c2&&t<n.c3,s=L0(e);return{c:n.kind==="total"?s:Math.min(s,.999),dark:i,p:e}},Dd=["Europe/Madrid","Europe/Gibraltar","Africa/Casablanca","Africa/Cairo"],K2=["total","edge","partial"],j2=["en","de","fr","nl","es","ja","zh"],Ud=n=>[n.la.toFixed(4),n.lo.toFixed(4),[Dd.indexOf(n.z)<0?n.z.replace("/","."):Dd.indexOf(n.z),K2.indexOf(n.k),n.g,n.w,n.l,n.a,j2.indexOf(n.L),(n.co||"13:00").replace(":","")].join("-"),encodeURIComponent(n.n),encodeURIComponent(n.s)].join("~");var Fd=n=>n.replace(/[&<>]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[t]).replace(/:/g,"<i>:</i>");var Od={ES:"Europe/Madrid",GI:"Europe/Gibraltar",MA:"Africa/Casablanca",EG:"Africa/Cairo",DZ:"Africa/Algiers",TN:"Africa/Tunis",LY:"Africa/Tripoli",SA:"Asia/Riyadh",YE:"Asia/Aden",PT:"Europe/Lisbon",FR:"Europe/Paris",IT:"Europe/Rome",GB:"Europe/London"},Bd=()=>document.fonts.load('800 40px "Bodoni Moda Variable"',"0123456789:"),F0=(n,t)=>{let e=n.a[t.a];return typeof e=="function"?e(t.co||"13:00"):e},zd={en:"Local time. Eclipse glasses: ISO 12312-2.",de:"Ortszeit. Brillen: ISO 12312-2.",fr:"Heure locale. Lunettes : ISO 12312-2.",nl:"Lokale tijd. Brillen: ISO 12312-2.",es:"Hora local. Gafas: ISO 12312-2.",ja:"\u73FE\u5730\u6642\u9593\u3002\u3081\u304C\u306D\u306F ISO 12312-2\u3002",zh:"\u7576\u5730\u6642\u9593\u3002\u773C\u93E1\u9808\u7B26\u5408 ISO 12312-2\u3002"},kd={en:["We have eclipse glasses for you.","Please bring eclipse glasses (ISO 12312-2)."],de:["Sonnenfinsternisbrillen liegen f\xFCr Sie bereit.","Bitte bringen Sie Sonnenfinsternisbrillen mit (ISO 12312-2)."],fr:["Nous avons des lunettes d\u2019\xE9clipse pour vous.","Apportez des lunettes d\u2019\xE9clipse (ISO 12312-2)."],nl:["We hebben eclipsbrillen voor je klaarliggen.","Neem zelf een eclipsbril mee (ISO 12312-2)."],es:["Tenemos gafas de eclipse para vosotros.","Traed gafas de eclipse (ISO 12312-2)."],ja:["\u65E5\u98DF\u3081\u304C\u306D\u306F\u3054\u7528\u610F\u3057\u3066\u3044\u307E\u3059\u3002","\u65E5\u98DF\u3081\u304C\u306D\uFF08ISO 12312-2\uFF09\u3092\u304A\u6301\u3061\u304F\u3060\u3055\u3044\u3002"],zh:["\u65E5\u98DF\u773C\u93E1\u6211\u5011\u6E96\u5099\u597D\u4E86\u3002","\u8ACB\u81EA\u5099\u65E5\u98DF\u773C\u93E1\uFF08ISO 12312-2\uFF09\u3002"]};var Ll=[["Z\u0101wyat Umm ar Rakham","EG",31.396,27.0453],["T\u016Bnis","EG",26.6124,31.6875],["\u0162im\u0101","EG",26.9084,31.4347],["\u0162\u016Bd","EG",25.5828,32.5329],["\u0162\u0101miyah","EG",29.4764,30.9612],["\u0162ah\u0163\u0101","EG",26.7687,31.502],["Sumus\u0163\u0101 as Sul\u0163\u0101n\u012B","EG",28.9167,30.85],["Sumus\u0163\u0101 al Waqf","EG",28.921,30.8537],["Sohag","EG",26.557,31.6948],["S\u012Bwah","EG",29.2032,25.5196],["Sinn\u016Bris","EG",29.4135,30.8658],["S\u012Bd\u012B Bar\u0101n\u012B","EG",31.6117,25.9254],["\u015Eidf\u0101","EG",26.9664,31.3795],["S\u0101qultah","EG",26.6582,31.6714],["Sam\u0101l\u016B\u0163","EG",28.3121,30.7101],["Q\u016B\u015F","EG",25.9154,32.7629],["Qina","EG",26.1642,32.7267],["Qif\u0163","EG",25.9984,32.8181],["Qa\u015Fr al Far\u0101firah","EG",27.0568,27.9698],["Naq\u0101dah","EG",25.9011,32.7239],["Nag Hamm\xE2di","EG",26.0495,32.2414],["M\u016B\u0163","EG",25.4874,28.9792],["Ma\u0163\u0101y","EG",28.4187,30.7786],["Mars\xE1 Ma\u0163r\u016B\u1E29","EG",31.3529,27.2372],["Marsa Alam","EG",25.0631,34.8901],["Manfal\u016B\u0163","EG",27.3126,30.9699],["Mallaw\u012B","EG",27.7326,30.8413],["Magh\u0101ghah","EG",28.6478,30.841],["Kom Ombo","EG",24.4767,32.9463],["Juhaynah","EG",26.6742,31.4969],["Girga","EG",26.3372,31.8929],["Jar\u0101j\u016Bs","EG",25.872,32.7559],["I\u0163s\u0101","EG",29.2376,30.7894],["Esna","EG",25.2934,32.554],["Ihn\u0101sy\u0101 al Mad\u012Bnah","EG",29.0895,30.9432],["Ihn\u0101s\u012Byah","EG",29.0928,31.0204],["Edfu","EG",24.9792,32.8772],["Ibshaw\u0101y","EG",29.359,30.6806],["Farsh\u016B\u0163","EG",26.055,32.1627],["Dishn\u0101","EG",26.1224,32.4675],["Dayr\u016B\u0163","EG",27.5564,30.8106],["Dayr Maw\u0101s","EG",27.6415,30.8501],["Dar\u0101w","EG",24.408,32.9232],["B\u016Bsh","EG",29.1482,31.1273],["Safaga","EG",26.7491,33.9389],["Bib\u0101","EG",28.9241,30.9854],["Ban\u012B \u2018Ubayd","EG",27.9524,30.7808],["Ban\u012B Suwayf","EG",29.0744,31.0979],["Ban\u012B Maz\u0101r","EG",28.4946,30.8053],["Az Zayn\u012Byah Qibl\u012B","EG",25.7509,32.6776],["Assiut","EG",27.181,31.1837],["Asw\u0101n","EG",24.0908,32.8994],["As Sib\u0101\u2018\u012Byah","EG",25.1941,32.6771],["As Sall\u016Bm","EG",31.5537,25.1579],["As S\u0101\u1E29il","EG",27.0631,31.3442],["Ar Rad\u012Bs\u012Byah Qibl\u012B","EG",24.9065,32.8856],["Armant","EG",25.6199,32.5431],["Al W\u0101si\u0163ah","EG",29.3378,31.2056],["Al Waqf","EG",26.0866,32.4226],["Luxor","EG",25.6989,32.6421],["Al Q\u016B\u015F\u012Byah","EG",27.4402,30.8171],["Al Qu\u015Fayr","EG",26.1061,34.2772],["Minya","EG",28.0919,30.7581],["Al Mar\u0101ghah","EG",26.6998,31.6046],["Al Minsh\u0101h","EG",26.4775,31.8039],["Al Kh\u0101rjah","EG",25.451,30.5465],["Al \u2018Idwah","EG",28.6992,30.7673],["Hurghada","EG",27.2574,33.8129],["Al Ghan\u0101yim","EG",26.8752,31.3296],["Al Fayyum","EG",29.31,30.8418],["Al Fashn","EG",28.8231,30.899],["Al Bay\u0101\u1E11\u012Byah","EG",25.6648,32.6354],["Al Baw\u012B\u0163\u012B","EG",28.3483,28.8694],["Al Ba\u015Fal\u012Byah Ba\u1E29r\u012B","EG",25.15,32.7167],["Al Balyan\u0101","EG",26.2365,32.0039],["Al Bad\u0101r\u012B","EG",26.9931,31.416],["Akhm\u012Bm","EG",26.5622,31.7457],["Ab\u016B \u0162isht","EG",26.1204,32.0954],["Ab\u016B T\u012Bj","EG",27.0451,31.3184],["Ab\u016B Qurq\u0101\u015F","EG",27.9304,30.8383],["Abn\u016Bb","EG",27.2688,31.1523],["Hala'ib","EG",22.2227,36.6468],["Ban\u012B Suwayf al Jad\u012Bdah","EG",29.033,31.1141],["An N\u0101\u015Fir\u012Byah","EG",27.2058,31.1964],["D\u0101r as Sal\u0101m","EG",26.2784,32.0561],["El Gouna","EG",27.3942,33.6782],["Makadi Bay","EG",26.9912,33.8995],["Shalateen","EG",23.1323,35.5909],["A\u0163 \u0162\u0101rif","EG",25.7383,32.6368],["Shal\u0101t\u012Bn","EG",23.1391,35.5982],["Al-Kh\u0101rijah","EG",25.25,30.55],["Al-Miny\u0101 al-Jad\u012Bdah","EG",28.0864,30.8146],["An-Najaylah","EG",31.4071,26.5832],["Y\u016Bsuf a\u1E63-\u1E62idd\u012Bq","EG",29.385,30.557],["New Bani Sewif City","EG",29.0356,31.1179],["Zurgena","ES",37.3422,-2.0398],["Z\xFAjar","ES",37.5429,-2.842],["Zuheros","ES",37.5433,-4.3153],["Zufre","ES",37.8333,-6.3333],["Zubia","ES",37.1191,-3.584],["Zarandona","ES",38.0097,-1.1111],["Zalamea la Real","ES",37.6801,-6.6598],["Zahara de los Atunes","ES",36.1369,-5.8459],["Zahara","ES",36.8406,-5.3913],["Zagra","ES",37.2556,-4.1691],["Zafarraya","ES",36.9755,-4.1444],["Yunquera","ES",36.7325,-4.9212],["V\xEDznar","ES",37.2315,-3.5538],["Vi\xF1uela","ES",36.8631,-4.1412],["Villaviciosa de C\xF3rdoba","ES",38.0833,-5.0167],["Villaverde del R\xEDo","ES",37.5892,-5.8744],["Villarrubia","ES",37.85,-4.9],["Villarrasa","ES",37.3885,-6.6064],["Villardompardo","ES",37.8374,-4.0005],["Villanueva de Tapia","ES",37.1828,-4.3338],["Villanueva de San Juan","ES",37.0496,-5.1754],["Villanueva de Mes\xEDa","ES",37.2145,-4.014],["Villanueva del Trabuco","ES",37.0283,-4.3389],["Villanueva del Rosario","ES",36.9968,-4.3654],["Villanueva del R\xEDo y Minas","ES",37.655,-5.7137],["Villanueva de los Castillejos","ES",37.4994,-7.2912],["Villanueva de las Torres","ES",37.5572,-3.0887],["Villanueva de las Cruces","ES",37.6278,-7.0236],["Villanueva del Arzobispo","ES",38.1684,-3.0074],["Villanueva del Ariscal","ES",37.3962,-6.1408],["Villanueva de la Reina","ES",38.0043,-3.916],["Villanueva de la Concepci\xF3n","ES",36.9303,-4.5304],["Villanueva de Algaidas","ES",37.1835,-4.4503],["Villamart\xEDn","ES",36.8598,-5.6448],["Villamanrique de la Condesa","ES",37.2448,-6.3067],["Villaluenga del Rosario","ES",36.6964,-5.386],["Villalba del Alcor","ES",37.3973,-6.4746],["Villaharta","ES",38.1333,-4.9],["Villafranca de C\xF3rdoba","ES",37.9626,-4.5455],["Villa del R\xEDo","ES",37.9811,-4.29],["Villacarrillo","ES",38.1156,-3.0848],["Villablanca","ES",37.3024,-7.3441],["V\xEDcar","ES",36.8316,-2.6427],["Viator","ES",36.8901,-2.427],["Vera","ES",37.2435,-1.8591],["Ventas de Huelma","ES",37.0684,-3.8198],["Velez Rubio","ES",37.6484,-2.0769],["V\xE9lez-M\xE1laga","ES",36.7811,-4.1027],["V\xE9lez de Benaudalla","ES",36.8324,-3.5154],["V\xE9lez-Blanco","ES",37.6918,-2.0959],["Velefique","ES",37.1941,-2.4015],["Vejer de la Frontera","ES",36.2521,-5.9672],["Valverde del Camino","ES",37.5751,-6.7543],["V\xE1lor","ES",36.9962,-3.0829],["Valle de Abdalag\xEDs","ES",36.9321,-4.6826],["Valenzuela","ES",37.7756,-4.2204],["Valencina de la Concepci\xF3n","ES",37.4162,-6.0742],["Vald\xE9s","ES",36.7584,-4.2424],["Valderrubio","ES",37.2338,-3.8201],["Valdepe\xF1as de Ja\xE9n","ES",37.589,-3.8145],["Valdelarco","ES",37.9488,-6.682],["Utrera","ES",37.1852,-5.7809],["Urr\xE1cal","ES",37.3974,-2.3649],["Umbrete","ES",37.3688,-6.1585],["Uleila del Campo","ES",37.1846,-2.2049],["Ulea","ES",38.1405,-1.3301],["Ug\xEDjar","ES",36.9609,-3.0552],["Ubrique","ES",36.6778,-5.446],["\xDAbeda","ES",38.0133,-3.3705],["Turrillas","ES",37.0295,-2.2661],["Turre","ES",37.1522,-1.895],["Trigueros","ES",37.3861,-6.8268],["Trev\xE9lez","ES",37.0004,-3.2654],["Trebujena","ES",36.8708,-6.1759],["Trasierra","ES",38.1833,-6],["Totana","ES",37.7688,-1.5023],["Torrox","ES",36.7579,-3.9523],["Torrevieja","ES",37.9787,-.6822],["Torres","ES",37.7854,-3.509],["Torreperogil","ES",38.0354,-3.29],["Torre-Pacheco","ES",37.7429,-.954],["Torrenueva","ES",36.704,-3.4897],["Torremolinos","ES",36.6204,-4.4998],["Torredonjimeno","ES",37.7675,-3.9578],["Torre del Mar","ES",36.742,-4.0929],["Torre del Campo","ES",37.7705,-3.8973],["Torre de la Horadada","ES",37.8697,-.7584],["Torre-Cardela","ES",37.5046,-3.3561],["Torreblascopedro","ES",37.9975,-3.6378],["Torre Alh\xE1quime","ES",36.9159,-5.2338],["Tomares","ES",37.3728,-6.0459],["Tolox","ES",36.6872,-4.9051],["Tocina","ES",37.609,-5.734],["T\xEDjola","ES",37.3461,-2.4333],["Terque","ES",36.9839,-2.5968],["Teba","ES",36.9836,-4.9191],["Tarifa","ES",36.0139,-5.607],["Tahal","ES",37.228,-2.2847],["Tabernas","ES",37.0499,-2.3908],["Sufl\xED","ES",37.3387,-2.3882],["Sorvil\xE1n","ES",36.7951,-3.2677],["Sorbas","ES",37.0976,-2.1235],["Soport\xFAjar","ES",36.9286,-3.4054],["Somont\xEDn","ES",37.3918,-2.3883],["Sierro","ES",37.3224,-2.3984],["Sierra de Yeguas","ES",37.1242,-4.8677],["Sevilla","ES",37.3828,-5.9732],["Setenil de las Bodegas","ES",36.864,-5.1818],["Serrato","ES",36.8854,-4.9815],["Ser\xF3n","ES",37.3449,-2.5091],["Segura de Le\xF3n","ES",38.1167,-6.5167],["Sayalonga","ES",36.7982,-4.0133],["Santo Tom\xE9","ES",38.0286,-3.1009],["Santomera","ES",38.0615,-1.0488],["Santiponce","ES",37.4355,-6.0411],["Santiago de la Ribera","ES",37.7968,-.8054],["Santiago de Calatrava","ES",37.7538,-4.1709],["Santa Pola","ES",38.1917,-.5658],["Santa Olalla del Cala","ES",37.9,-6.2167],["Santa Fe de Mond\xFAjar","ES",36.9748,-2.5313],["Santaf\xE9","ES",37.1886,-3.7189],["Santaella","ES",37.5629,-4.8436],["Santa B\xE1rbara de Casa","ES",37.7966,-7.1874],["Santa Ana la Real","ES",37.8625,-6.7238],["San Silvestre de Guzm\xE1n","ES",37.3877,-7.3491],["San Sebasti\xE1n de los Ballesteros","ES",37.6538,-4.8241],["San Roque","ES",36.2098,-5.3845],["San Pedro del Pinatar","ES",37.8357,-.791],["San Pedro Alc\xE1ntara","ES",36.4884,-4.9912],["San Nicol\xE1s del Puerto","ES",38,-5.65],["San Miguel de Salinas","ES",37.9797,-.789],["Sanl\xFAcar la Mayor","ES",37.3876,-6.2035],["Sanl\xFAcar de Guadiana","ES",37.4727,-7.4655],["Sanl\xFAcar de Barrameda","ES",36.7781,-6.3515],["San Juan del Puerto","ES",37.3167,-6.8414],["San Juan de Aznalfarache","ES",37.3581,-6.0373],["San Jos\xE9","ES",36.7605,-2.1091],["San Javier","ES",37.8063,-.8374],["Sangonera la Verde","ES",37.9286,-1.2079],["San Gin\xE9s de la Jara","ES",37.6411,-.8228],["San Fernando","ES",36.4759,-6.1982],["San Bartolom\xE9 de la Torre","ES",37.4451,-7.106],["San Antonio Abad","ES",37.6177,-.9967],["Salteras","ES",37.4206,-6.1105],["Salobre\xF1a","ES",36.7428,-3.5872],["Salares","ES",36.8546,-4.0243],["Santa Cruz","ES",38.0218,-1.0575],["Salar","ES",37.1504,-4.0658],["Sabiote","ES",38.0692,-3.3145],["Rute","ES",37.3269,-4.3683],["Rus","ES",38.0476,-3.4625],["Rubite","ES",36.8095,-3.3482],["Rota","ES",36.6236,-6.36],["Rosal de la Frontera","ES",37.9675,-7.2189],["Roquetas de Mar","ES",36.7642,-2.6147],["Ronda","ES",36.7423,-5.1671],["Rojales","ES",38.088,-.7254],["Rioja","ES",36.9451,-2.463],["R\xEDogordo","ES",36.9173,-4.2932],["Rinc\xF3n de la Victoria","ES",36.7171,-4.2758],["Ricote","ES",38.1534,-1.3656],["Reina","ES",38.1833,-5.95],["Redov\xE1n","ES",38.1162,-.9098],["R\xE1gol","ES",36.9952,-2.6818],["Rafal","ES",38.1046,-.849],["Quesada","ES",37.8434,-3.0656],["Qu\xE9ntar","ES",37.1925,-3.4665],["Purullena","ES",37.3176,-3.1906],["Purchena","ES",37.3474,-2.3608],["Pulp\xED","ES",37.4115,-1.745],["Pulianas","ES",37.223,-3.6083],["Pujerra","ES",36.6127,-5.1498],["Puerto Serrano","ES",36.9221,-5.543],["Puerto Real","ES",36.5282,-6.1901],["Puente-Genil","ES",37.3894,-4.7669],["Puebla del Maestre","ES",38.0833,-6.0833],["Puebla de Guzm\xE1n","ES",37.6143,-7.2488],["Puebla de Don Fadrique","ES",37.9616,-2.4396],["Pruna","ES",36.9723,-5.2223],["Priego de C\xF3rdoba","ES",37.4381,-4.1952],["Prado del Rey","ES",36.7876,-5.5559],["Pozo Alc\xF3n","ES",37.7026,-2.9337],["Posadas","ES",37.8021,-5.1073],["P\xF3rtugos","ES",36.9419,-3.3107],["Porcuna","ES",37.871,-4.185],["Polopos","ES",36.7947,-3.2982],["Pol\xEDcar","ES",37.2576,-3.2338],["Pliego","ES",37.9895,-1.5044],["Pizarra","ES",36.7654,-4.7083],["Pinos Puente","ES",37.2511,-3.7497],["Pinos Genil","ES",37.1635,-3.5021],["Pi\xF1ar","ES",37.4446,-3.4386],["Pilas","ES",37.3034,-6.301],["Pilar de la Horadada","ES",37.8659,-.7926],["Periana","ES",36.9293,-4.1916],["Pe\xF1aflor","ES",37.7089,-5.345],["Peligros","ES",37.2323,-3.629],["Pegalajar","ES",37.7401,-3.6495],["Pedro Mart\xEDnez","ES",37.5029,-3.2313],["Pedro Abad","ES",37.9669,-4.4556],["Pedrera","ES",37.226,-4.8942],["Pechina","ES",36.9162,-2.4369],["Peal de Becerro","ES",37.9134,-3.1215],["Paymogo","ES",37.74,-7.345],["Paterna de Rivera","ES",36.5225,-5.8658],["Paterna del R\xEDo","ES",37.0222,-2.9534],["Paterna del Campo","ES",37.4195,-6.4025],["Partaloa","ES",37.4076,-2.2253],["Parauta","ES",36.6563,-5.1292],["Paradas","ES",37.2905,-5.497],["Pampaneira","ES",36.9402,-3.361],["Palos de la Frontera","ES",37.2346,-6.8947],["Palomares del R\xEDo","ES",37.3222,-6.0586],["Palma del R\xEDo","ES",37.7002,-5.2812],["Palenciana","ES",37.2485,-4.5826],["Padules","ES",36.9981,-2.7737],["Padul","ES",37.0246,-3.6268],["Otura","ES",37.0885,-3.6332],["Ot\xEDvar","ES",36.8158,-3.6798],["Osuna","ES",37.2376,-5.1031],["\xD3rgiva","ES",36.9026,-3.4238],["Orihuela","ES",38.0848,-.944],["Oria","ES",37.4853,-2.2929],["Orce","ES",37.7212,-2.4775],["Olvera","ES",36.9342,-5.2668],["Olula del R\xEDo","ES",37.3544,-2.2975],["Olula de Castro","ES",37.1748,-2.4743],["Olivares","ES",37.418,-6.156],["Oj\xF3s","ES",38.147,-1.3426],["Oj\xE9n","ES",36.5649,-4.8556],["Ohanes","ES",37.0386,-2.7452],["Og\xEDjares","ES",37.1191,-3.6077],["Obejo","ES",38.1326,-4.8002],["Nueva-Carteya","ES",37.5863,-4.4676],["Noalejo","ES",37.5302,-3.6561],["N\xEDvar","ES",37.2591,-3.5777],["N\xEDjar","ES",36.9665,-2.206],["Nig\xFCelas","ES",36.9776,-3.5395],["Niebla","ES",37.3621,-6.6789],["Nerva","ES",37.6963,-6.5497],["Nerpio","ES",38.1475,-2.302],["Nerja","ES",36.7528,-3.8744],["Murtas","ES",36.885,-3.1094],["Murcia","ES",37.987,-1.13],["Mula","ES",38.041,-1.4901],["Motril","ES",36.7507,-3.5179],["Mor\xF3n de la Frontera","ES",37.1208,-5.454],["Moratalla","ES",38.1893,-1.8918],["Moraleda de Zafayona","ES",37.1672,-3.9651],["Monturque","ES",37.4719,-4.5816],["Montoro","ES",38.0241,-4.3834],["Montillana","ES",37.5017,-3.6737],["Montilla","ES",37.5863,-4.638],["Montemol\xEDn","ES",38.15,-6.2],["Montemayor","ES",37.6479,-4.6978],["Montellano","ES",36.9953,-5.5714],["Montejicar","ES",37.5722,-3.5053],["Montejaque","ES",36.7368,-5.2499],["Montefr\xEDo","ES",37.3231,-4.009],["Montecorto","ES",36.8158,-5.298],["Montalb\xE1n de C\xF3rdoba","ES",37.58,-4.7493],["Monesterio","ES",38.0833,-6.2667],["Monda","ES",36.6303,-4.8319],["Monachil","ES",37.1332,-3.5372],["Molv\xEDzar","ES",36.7859,-3.6078],["Mollina","ES",37.1253,-4.6569],["Molina de Segura","ES",38.0546,-1.2076],["Mojacar","ES",37.1402,-1.851],["Moguer","ES",37.2756,-6.8385],["Moclinejo","ES",36.7713,-4.2551],["Mocl\xEDn","ES",37.3396,-3.7865],["Mijas","ES",36.5958,-4.6373],["Meng\xEDbar","ES",37.9698,-3.8088],["Melilla","ES",35.2937,-2.9383],["Medina Sidonia","ES",36.4569,-5.9272],["Mazarr\xF3n","ES",37.5992,-1.3149],["Mazag\xF3n","ES",37.1375,-6.827],["Martos","ES",37.7211,-3.9726],["Mart\xEDn de la Jara","ES",37.1087,-4.9635],["Marmolejo","ES",38.0455,-4.1703],["Marinaleda","ES",37.3712,-4.9595],["Mar\xEDa","ES",37.7102,-2.1645],["Marchena","ES",37.329,-5.4168],["Marchal","ES",37.2964,-3.2035],["Marbella","ES",36.5154,-4.8858],["Maracena","ES",37.2076,-3.6349],["Manzanilla","ES",37.3899,-6.4329],["Manilva","ES",36.3764,-5.2503],["Mancha Real","ES",37.7863,-3.6123],["Malcocinado","ES",38.1167,-5.6833],["M\xE1laga","ES",36.7202,-4.4203],["Mairena del Aljarafe","ES",37.3446,-6.0639],["Mairena del Alcor","ES",37.373,-5.7495],["Macharavialla","ES",36.7624,-4.2139],["Macael","ES",37.3332,-2.3009],["Luque","ES",37.558,-4.2797],["Lupi\xF3n","ES",37.9965,-3.547],["Puerto Lumbreras","ES",37.5633,-1.8097],["L\xFAjar","ES",36.7883,-3.404],["Lugros","ES",37.2294,-3.2415],["Lucena del Puerto","ES",37.304,-6.7293],["Lucena","ES",37.4088,-4.4852],["L\xFAcar","ES",37.4004,-2.425],["Lucainena de las Torres","ES",37.0404,-2.201],["Lubr\xEDn","ES",37.2154,-2.0668],["Los Villares","ES",37.6915,-3.8187],["Los Palacios y Villafranca","ES",37.1618,-5.9243],["Los Nietos","ES",37.6488,-.7848],["Los Montesinos","ES",38.0282,-.745],["Los Molares","ES",37.157,-5.718],["Los Mart\xEDnez","ES",37.8184,-1.0788],["Los Gabatos","ES",37.6333,-1],["Los Dolores","ES",37.6398,-1.0046],["Los Corrales","ES",37.0992,-4.9843],["Los Belones","ES",37.6216,-.7787],["Los Barrios","ES",36.1848,-5.4921],["Los Barreros","ES",37.6283,-.9977],["Los Alc\xE1zares","ES",37.7443,-.8504],["Lorqu\xED","ES",38.0826,-1.251],["Lorca","ES",37.6712,-1.7017],["Lora del R\xEDo","ES",37.659,-5.5275],["Lora de Estepa","ES",37.2693,-4.8276],["Lopera","ES",37.9454,-4.2146],["Lo Pag\xE1n","ES",37.8176,-.7883],["Loja","ES",37.1689,-4.1513],["Lobras","ES",36.9285,-3.2123],["Llano del Beal","ES",37.6239,-.8361],["Linares de la Sierra","ES",37.8796,-6.6232],["Linares","ES",38.0952,-3.636],["Librilla","ES",37.8864,-1.3556],["Lepe","ES",37.2548,-7.2043],["Lenteg\xED","ES",36.8361,-3.6743],["Lebrija","ES",36.9208,-6.0753],["La Victoria","ES",37.6813,-4.852],["La Uni\xF3n","ES",37.6191,-.878],["Laujar de Andarax","ES",36.9952,-2.8903],["Las Torres de Cotillas","ES",38.0282,-1.2419],["Las Palas","ES",37.6631,-1.1903],["Las Cabezas de San Juan","ES",36.9838,-5.9393],["Larva","ES",37.7607,-3.2027],["Laroya","ES",37.2977,-2.3342],["La Roda de Andaluc\xEDa","ES",37.2038,-4.778],["La Rinconada","ES",37.4861,-5.9809],["La Rambla","ES",37.6076,-4.7396],["La Puebla del R\xEDo","ES",37.2679,-6.0626],["La Puebla de los Infantes","ES",37.7809,-5.3884],["La Puebla de Cazalla","ES",37.2216,-5.3115],["La Palma del Condado","ES",37.386,-6.5523],["Lanteira","ES",37.1687,-3.1382],["La \xD1ora","ES",37.9903,-1.1974],["Lanjar\xF3n","ES",36.9185,-3.4818],["La Mojonera","ES",37.2923,-2.4373],["La Luisiana","ES",37.526,-5.2488],["La L\xEDnea de la Concepci\xF3n","ES",36.1681,-5.3478],["La Lantejuela","ES",37.3535,-5.2248],["La Iruela","ES",37.9199,-2.9966],["La Herradura","ES",36.7349,-3.7376],["La Guardia de Ja\xE9n","ES",37.743,-3.6931],["L\xE1char","ES",37.1952,-3.8328],["La Carlota","ES",37.6736,-4.9312],["La Campana","ES",37.5689,-5.4267],["La Antilla","ES",37.2071,-7.2091],["La Aljorra","ES",37.6907,-1.0687],["La Algaba","ES",37.4633,-6.0111],["J\xFAzcar","ES",36.6244,-5.1697],["Juviles","ES",36.9488,-3.2259],["Jun","ES",37.2208,-3.5941],["Jubrique","ES",36.5647,-5.2156],["J\xF3dar","ES",37.8406,-3.3526],["Jimera de L\xEDbar","ES",36.6512,-5.2741],["Jimena de la Frontera","ES",36.4352,-5.4539],["Jimena","ES",37.8416,-3.4771],["Jerez de la Frontera","ES",36.6865,-6.1361],["J\xE9rez del Marquesado","ES",37.1838,-3.1596],["Jayena","ES",36.9492,-3.8231],["Javal\xED Viejo","ES",37.9885,-1.2041],["Jamilena","ES",37.7472,-3.9143],["Ja\xE9n","ES",37.7692,-3.7903],["Jacarilla","ES",38.0625,-.8682],["Jabugo","ES",37.9162,-6.7297],["Jabalquinto","ES",38.0194,-3.7251],["Javal\xED Nuevo","ES",37.986,-1.217],["Iznatoraf","ES",38.1571,-3.0324],["Iznate","ES",36.7833,-4.1833],["Iznalloz","ES",37.3926,-3.5276],["Izn\xE1jar","ES",37.2577,-4.3084],["\xCDtrabo","ES",36.8,-3.639],["Ist\xE1n","ES",36.5827,-4.9496],["Isla Cristina","ES",37.2,-7.3167],["Instinci\xF3n","ES",36.9934,-2.6605],["Illora","ES",37.2877,-3.8811],["Illar","ES",36.9856,-2.6387],["Igualeja","ES",36.6321,-5.1219],["Ibros","ES",38.0211,-3.5031],["Humilladero","ES",37.1139,-4.703],["Hu\xE9var del Aljarafe","ES",37.3552,-6.2774],["Hu\xE9tor Vega","ES",37.1453,-3.5696],["Hu\xE9tor-T\xE1jar","ES",37.1983,-4.0469],["Hu\xE9tor Santill\xE1n","ES",37.2209,-3.5163],["Hu\xE9scar","ES",37.811,-2.5412],["Huesa","ES",37.7643,-3.0764],["Huercal-Overa","ES",37.3892,-1.943],["Hu\xE9rcal de Almer\xEDa","ES",36.8851,-2.4376],["Hu\xE9neja","ES",37.1766,-2.9502],["Huelva","ES",37.2664,-6.94],["Huelma","ES",37.6478,-3.4598],["Hu\xE9lago","ES",37.4197,-3.2623],["Hu\xE9cija","ES",36.968,-2.6094],["Hornachuelos","ES",37.8333,-5.2333],["Hinojos","ES",37.2917,-6.3787],["Hinojares","ES",37.7159,-2.9977],["Hinojales","ES",38,-6.5833],["Higuera la Real","ES",38.1409,-6.6892],["Higuera de la Sierra","ES",37.8333,-6.45],["Higuera de Calatrava","ES",37.7985,-4.1574],["Higuera de Arjona","ES",37.9706,-3.9906],["Herrera","ES",37.364,-4.8498],["Guillena","ES",37.5426,-6.0563],["G\xFCev\xE9jar","ES",37.2576,-3.5969],["G\xFC\xE9jar-Sierra","ES",37.1599,-3.4386],["Guarrom\xE1n","ES",38.1828,-3.687],["Guaro","ES",36.6563,-4.8343],["Guardamar del Segura","ES",38.0903,-.6556],["Gualchos","ES",36.7447,-3.3908],["Guadix","ES",37.2993,-3.1392],["Guadalc\xE1zar","ES",37.7574,-4.9439],["Guadalcanal","ES",38.1,-5.8167],["Guadahortuna","ES",37.5571,-3.3986],["Grazalema","ES",36.7602,-5.3684],["Granja de Rocamora","ES",38.1516,-.8917],["Granada","ES",37.1882,-3.6067],["Gor","ES",37.3694,-2.9702],["G\xF3jar","ES",37.1046,-3.6056],["Gobernador","ES",37.4785,-3.3212],["Gines","ES",37.3865,-6.0773],["Gilena","ES",37.2515,-4.9144],["Gibrale\xF3n","ES",37.3763,-6.969],["G\xE9rgal","ES",37.1189,-2.5401],["Gerena","ES",37.5296,-6.1548],["Genalguacil","ES",36.5455,-5.2357],["Gelves","ES",37.3348,-6.026],["Gauc\xEDn","ES",36.5178,-5.3158],["Garrucha","ES",37.1814,-1.8225],["Galera","ES",37.7426,-2.5518],["Galaroza","ES",37.9286,-6.7073],["G\xE1dor","ES",36.9532,-2.4925],["Fuerte del Rey","ES",37.8749,-3.8839],["Fuente Vaqueros","ES",37.2202,-3.7829],["Fuente-T\xF3jar","ES",37.511,-4.1463],["Fuentes de Le\xF3n","ES",38.0687,-6.5388],["Fuentes de Andaluc\xEDa","ES",37.4641,-5.3461],["Fuente Palmera","ES",37.7049,-5.0996],["Fuenteheridos","ES",37.9055,-6.6611],["Fuente de Piedra","ES",37.1353,-4.73],["Fuente-\xC1lamo de Murcia","ES",37.7239,-1.1697],["Fuensanta de Martos","ES",37.6476,-3.9085],["Fuengirola","ES",36.54,-4.6247],["Frigiliana","ES",36.7875,-3.8944],["Freila","ES",37.5299,-2.9083],["Fregenal de la Sierra","ES",38.1692,-6.6537],["Frailes","ES",37.4862,-3.8374],["Fortuna","ES",38.1814,-1.1259],["Formentera de Segura","ES",38.0851,-.746],["Fonelas","ES",37.4104,-3.1716],["Fond\xF3n","ES",36.9802,-2.8596],["Fines","ES",37.3607,-2.2581],["Fi\xF1ana","ES",37.1715,-2.8401],["Ferreira","ES",37.1725,-3.0354],["Fern\xE1n-N\xFA\xF1ez","ES",37.6704,-4.7264],["Faraj\xE1n","ES",36.617,-5.1884],["Estepona","ES",36.4276,-5.1459],["Estepa","ES",37.2926,-4.879],["Espiel","ES",38.2,-5.0167],["Espera","ES",36.8745,-5.806],["Espel\xFAy","ES",38.0318,-3.8631],["Espejo","ES",37.6798,-4.5536],["Espartinas","ES",37.3815,-6.1258],["Esparragal","ES",38.0333,-1.0833],["Esc\xFAzar","ES",37.0622,-3.7613],["Esca\xF1uela","ES",37.8788,-4.0338],["Escacena del Campo","ES",37.4084,-6.3887],["Enix","ES",36.8773,-2.6018],["Encinas Reales","ES",37.2742,-4.4883],["Encinasola","ES",38.1341,-6.8667],["El Viso del Alcor","ES",37.3911,-5.7199],["El Varadero","ES",36.7252,-3.5218],["El Saucejo","ES",37.0724,-5.0982],["El Rubio","ES",37.3562,-4.989],["El Ronquillo","ES",37.7263,-6.1762],["El Rompido","ES",37.2177,-7.1221],["El Puerto de Santa Mar\xEDa","ES",36.5939,-6.233],["El Plan","ES",37.65,-1.0167],["El Palmar","ES",37.9394,-1.1609],["El Gastor","ES",36.8548,-5.3233],["El Ejido","ES",36.7763,-2.8146],["El Cuervo","ES",36.853,-6.0378],["El Coronil","ES",37.0795,-5.6341],["El Cerro de And\xE9valo","ES",37.7354,-6.9369],["El Castillo de las Guardas","ES",37.6931,-6.315],["El Carpio","ES",37.9408,-4.497],["El Bosque","ES",36.7583,-5.5053],["El Arahal","ES",37.2627,-5.5453],["\xC9cija","ES",37.5422,-5.0826],["D\xFArcal","ES",36.9879,-3.566],["D\xFAdar","ES",37.1858,-3.4835],["Dos Hermanas","ES",37.2829,-5.9209],["Do\xF1a Menc\xEDa","ES",37.5535,-4.356],["Domingo P\xE9rez","ES",37.4959,-3.5093],["Dolores","ES",38.14,-.7709],["D\xEDlar","ES",37.0728,-3.6013],["Diezma","ES",37.3198,-3.3326],["Deifontes","ES",37.3262,-3.5957],["Dehesas Viejas","ES",37.4741,-3.5522],["Dehesas de Guadix","ES",37.5888,-3.1032],["Daya Vieja","ES",38.1048,-.738],["Daya Nueva","ES",38.1131,-.7603],["Darro","ES",37.3499,-3.2946],["Dal\xEDas","ES",36.8218,-2.8714],["C\xFAtar","ES",36.8313,-4.2274],["Cumbres Mayores","ES",38.0619,-6.6456],["C\xFAllar-Vega","ES",37.1536,-3.6707],["Cuevas de San Marcos","ES",37.2667,-4.4143],["Cuevas del Campo","ES",37.6076,-2.9294],["Cuevas del Becerro","ES",36.8754,-5.0449],["Cuevas del Almanzora","ES",37.2968,-1.8822],["Cuevas Bajas","ES",37.2353,-4.4871],["Cox","ES",38.1416,-.8874],["Corvera","ES",37.831,-1.1573],["Cortes de la Frontera","ES",36.6171,-5.3427],["Cortes de Baza","ES",37.6551,-2.7717],["Cortelazor","ES",37.9364,-6.6246],["Cortegana","ES",37.9112,-6.8205],["Corteconcepci\xF3n","ES",37.9,-6.5],["Coripe","ES",36.9734,-5.4402],["Coria del R\xEDo","ES",37.2877,-6.0541],["C\xF3rdoba","ES",37.8916,-4.7728],["Constantina","ES",37.8667,-5.6167],["Conil de la Frontera","ES",36.2772,-6.0885],["C\xF3mpeta","ES",36.8335,-3.9743],["Comares","ES",36.8493,-4.2466],["Colomera","ES",37.3716,-3.7139],["Colmenar","ES",36.9052,-4.3356],["Co\xEDn","ES",36.6595,-4.7564],["Cogollos de Guadix","ES",37.2252,-3.1609],["C\xF3bdar","ES",37.2617,-2.211],["Cobatillas","ES",38.0555,-1.0768],["Cijuela","ES",37.198,-3.8117],["Churriana de la Vega","ES",37.145,-3.6462],["Churra","ES",38.0234,-1.1329],["Chucena","ES",37.3631,-6.393],["Chirivel","ES",37.5953,-2.2684],["Chipiona","ES",36.7366,-6.437],["Chimeneas","ES",37.1313,-3.8213],["Chillu\xE9var","ES",38.0009,-3.0324],["Chiclana de la Frontera","ES",36.4198,-6.1437],["Chercos","ES",37.2545,-2.2666],["Chauchina","ES",37.1998,-3.7716],["Ceuti","ES",38.0786,-1.2747],["Cenes de la Vega","ES",37.1601,-3.5355],["Ceheg\xEDn","ES",38.0924,-1.7985],["Cazorla","ES",37.9149,-3.0034],["Cazalla de la Sierra","ES",37.9333,-5.75],["Cazalilla","ES",37.9839,-3.883],["Catral","ES",38.1606,-.8021],["Castro del R\xEDo","ES",37.6912,-4.4806],["Castro de Filabres","ES",37.1848,-2.4402],["Castril","ES",37.7958,-2.78],["Castillo de Locub\xEDn","ES",37.5286,-3.9422],["Castill\xE9jar","ES",37.717,-2.6406],["Castilleja del Campo","ES",37.3863,-6.3344],["Castilleja de la Cuesta","ES",37.3859,-6.0526],["Castilleja de Guzm\xE1n","ES",37.4096,-6.0552],["Castilblanco de los Arroyos","ES",37.6758,-5.9889],["Castell de Ferro","ES",36.7257,-3.355],["Castellar de la Frontera","ES",36.3174,-5.4541],["C\xE1staras","ES",36.9316,-3.2541],["Casas de Reina","ES",38.2,-5.9667],["Casariche","ES",37.2939,-4.7597],["Casares","ES",36.4469,-5.2858],["Casarabonela","ES",36.7862,-4.8428],["Casabermeja","ES",36.8926,-4.4294],["Cartaya","ES",37.2811,-7.1507],["Estaci\xF3n de C\xE1rtama","ES",36.7333,-4.6167],["C\xE1rtama","ES",36.7107,-4.633],["Cartajima","ES",36.6455,-5.1541],["Cartagena","ES",37.602,-.984],["Carri\xF3n de los C\xE9spedes","ES",37.3701,-6.3292],["Carratraca","ES",36.8529,-4.82],["Carmona","ES",37.4712,-5.6461],["Carcabuey","ES",37.4442,-4.2747],["Carboneras","ES",36.9967,-1.8965],["Caravaca","ES",38.1056,-1.8634],["Carataunas","ES",36.922,-3.4083],["Capileira","ES",36.9615,-3.3586],["Cantoria","ES",37.3515,-2.1921],["Cantillana","ES",37.6103,-5.8247],["Canj\xE1yar","ES",37.0096,-2.7394],["Canillas de Albaida","ES",36.8466,-3.9868],["Canillas de Aceituno","ES",36.873,-4.0825],["Caniles","ES",37.4367,-2.7248],["Ca\xF1ete la Real","ES",36.9515,-5.0244],["Ca\xF1ete de las Torres","ES",37.8672,-4.3183],["Canena","ES",38.0493,-3.4831],["Ca\xF1averal de Le\xF3n","ES",38.0167,-6.5167],["C\xE1\xF1ar","ES",36.9268,-3.4281],["Ca\xF1ada Rosal","ES",37.5992,-5.2102],["Campot\xE9jar","ES",37.4823,-3.6177],["Campos del R\xEDo","ES",38.0397,-1.3531],["Campofr\xEDo","ES",37.7665,-6.5736],["Campillos","ES",37.0483,-4.8631],["Campillo de Arenas","ES",37.5553,-3.6355],["Cambil","ES",37.6793,-3.5654],["Camas","ES",37.402,-6.0331],["Callosa de Segura","ES",38.125,-.8782],["Calicasas","ES",37.2713,-3.6134],["Calera de Le\xF3n","ES",38.1,-6.3333],["Cala\xF1as","ES",37.6557,-6.8805],["Cala","ES",37.9667,-6.3167],["C\xE1jar","ES",37.1338,-3.5727],["Cadiz","ES",36.5267,-6.2891],["C\xE1diar","ES",36.9459,-3.1802],["Cabra del Santo Cristo","ES",37.7038,-3.2877],["Cabra","ES",37.4725,-4.4421],["Cabo de Palos","ES",37.633,-.6924],["Cabezas Rubias","ES",37.7266,-7.0874],["Cabeza la Vaca","ES",38.0833,-6.4167],["Busqu\xEDstar","ES",36.938,-3.2944],["Burguillos","ES",37.5844,-5.9665],["Bullas","ES",38.0467,-1.6723],["Bujalance","ES",37.8956,-4.3807],["Bubi\xF3n","ES",36.949,-3.3561],["Brenes","ES",37.5494,-5.8714],["Bornos","ES",36.8168,-5.7445],["Bormujos","ES",37.3736,-6.0723],["Bonares","ES",37.3242,-6.6807],["Bollullos par del Condado","ES",37.3413,-6.5397],["Bollullos de la Mitaci\xF3n","ES",37.3401,-6.1372],["Bodonal de la Sierra","ES",38.1475,-6.5595],["Blanca","ES",38.1791,-1.3747],["Bigastro","ES",38.0624,-.8984],["Berrocal","ES",37.6086,-6.5415],["Berja","ES",36.8469,-2.9497],["B\xE9rchules","ES",36.9768,-3.1907],["Benz\xFA","ES",35.9165,-5.3729],["Bentarique","ES",36.9882,-2.6199],["Benizal\xF3n","ES",37.2121,-2.2418],["Benitagla","ES",37.2314,-2.2393],["Benijofar","ES",38.0778,-.7368],["Beniel","ES",38.0464,-1.0023],["Beniaj\xE1n","ES",37.9739,-1.0706],["Benferri","ES",38.1413,-.9621],["Benej\xFAzar","ES",38.0773,-.8394],["Benarrab\xE1","ES",36.5512,-5.2761],["Benaoj\xE1n","ES",36.7193,-5.2522],["Benaocaz","ES",36.7007,-5.4222],["Benamocarra","ES",36.7908,-4.1615],["Benamej\xED","ES",37.2683,-4.5412],["Benamaurel","ES",37.6083,-2.7025],["Benamargosa","ES",36.835,-4.1936],["Benal\xFAa de las Villas","ES",37.4274,-3.6835],["Benal\xFAa de Guadix","ES",37.3519,-3.164],["Benalm\xE1dena","ES",36.5961,-4.5727],["Benalaur\xEDa","ES",36.5945,-5.261],["Benahav\xEDs","ES",36.5236,-5.0463],["Benahadux","ES",36.9249,-2.4594],["Benacaz\xF3n","ES",37.3529,-6.1966],["B\xE9lmez de la Moraleda","ES",37.7238,-3.3821],["Beires","ES",37.0124,-2.7913],["Beg\xEDjar","ES",37.9849,-3.5309],["B\xE9dar","ES",37.1939,-1.9817],["Beas de Guadix","ES",37.2786,-3.2058],["Beas de Granada","ES",37.218,-3.4809],["Beas","ES",37.4257,-6.7932],["Baza","ES",37.4907,-2.7726],["Bayarque","ES",37.3306,-2.4361],["Bay\xE1rcal","ES",37.0307,-2.9961],["Barrio de Peral","ES",37.6251,-.9879],["Barrio de la Concepci\xF3n","ES",37.6,-1],["Barbate","ES",36.1924,-5.9219],["Ba\xF1os de la Encina","ES",38.1738,-3.7748],["Bail\xE9n","ES",38.0964,-3.7779],["Baeza","ES",37.9938,-3.471],["Baena","ES",37.6167,-4.3224],["Badolatosa","ES",37.3079,-4.673],["Aznalc\xF3llar","ES",37.5191,-6.2699],["Aznalc\xE1zar","ES",37.3042,-6.2496],["Ayamonte","ES",37.2133,-7.4081],["Atarfe","ES",37.2248,-3.6869],["Atamar\xEDa","ES",37.5999,-.8068],["Atajate","ES",36.6402,-5.2461],["Arroyomolinos de Le\xF3n","ES",38.0167,-6.4167],["Arroyo de la Miel","ES",36.5992,-4.5351],["Arriate","ES",36.8,-5.1408],["Arquillos","ES",38.1815,-3.4283],["Aroche","ES",37.9421,-6.9576],["Armu\xF1a de Almanzora","ES",37.3503,-2.4115],["Armilla","ES",37.1439,-3.6253],["Arjonilla","ES",37.9742,-4.1068],["Arjona","ES",37.9349,-4.0548],["Arenas del Rey","ES",36.958,-3.8936],["Arenas","ES",36.8162,-4.0441],["Ardales","ES",36.878,-4.8469],["Arcos de la Frontera","ES",36.7507,-5.8106],["Archidona","ES",37.0965,-4.3887],["\xC1rchez","ES",36.8399,-3.9921],["Archena","ES",38.1163,-1.3004],["Arboleas","ES",37.3502,-2.0738],["Aracena","ES",37.894,-6.5612],["Antequera","ES",37.0194,-4.5612],["Antas","ES",37.2454,-1.9176],["And\xFAjar","ES",38.0392,-4.0508],["Alsodux","ES",37.0025,-2.5948],["Alquife","ES",37.1802,-3.1155],["Alquer\xEDas","ES",38.012,-1.0313],["Alpandeire","ES",36.634,-5.2022],["Alozaina","ES",36.7274,-4.8576],["Alosno","ES",37.5486,-7.1147],["Alora","ES",36.8236,-4.7058],["Almu\xF1\xE9car","ES",36.7325,-3.6917],["Almorad\xED","ES",38.1088,-.792],["Almonte","ES",37.2647,-6.5167],["Almog\xEDa","ES",36.8255,-4.5407],["Almod\xF3var del R\xEDo","ES",37.8107,-5.0204],["Alm\xF3cita","ES",37.0026,-2.7905],["Almer\xEDa","ES",36.8381,-2.4597],["Almensilla","ES",37.311,-6.11],["Almendricos","ES",37.4726,-1.7747],["Almeg\xEDjar","ES",36.9026,-3.3012],["Almedinilla","ES",37.439,-4.0905],["Almargen","ES",37.0021,-5.0218],["Almad\xE9n de la Plata","ES",37.8722,-6.0808],["Alm\xE1char","ES",36.8089,-4.2161],["Aljaraque","ES",37.2699,-7.0231],["Alic\xFAn de Ortega","ES",37.609,-3.1365],["Alic\xFAn","ES",36.9658,-2.6021],["Alhend\xEDn","ES",37.1088,-3.6456],["Alhaur\xEDn el Grande","ES",36.643,-4.6873],["Alhaur\xEDn de la Torre","ES",36.664,-4.5614],["Alhama de Murcia","ES",37.851,-1.4251],["Alhama de Granada","ES",37.0069,-3.9896],["Alhama de Almer\xEDa","ES",36.9569,-2.5686],["Alhabia","ES",36.99,-2.5865],["Alguazas","ES",38.0536,-1.2505],["Algorfa","ES",38.0864,-.7965],["Algodonales","ES",36.8804,-5.4054],["Algeciras","ES",36.1333,-5.4505],["Algatoc\xEDn","ES",36.5736,-5.2755],["Algarrobo","ES",36.7739,-4.0395],["Algarinejo","ES",37.3253,-4.1585],["Algar","ES",37.6474,-.867],["Alg\xE1mitas","ES",37.0152,-5.1495],["Alfarnatejo","ES",36.9957,-4.2606],["Alfarnate","ES",36.9943,-4.2593],["Alfacar","ES",37.2374,-3.5681],["Aledo","ES",37.7934,-1.5736],["Aldeire","ES",37.1601,-3.072],["Alcudia de Monteagud","ES",37.2353,-2.2665],["Alc\xF3ntar","ES",37.3365,-2.5972],["Alcolea del R\xEDo","ES",37.6151,-5.6669],["Alcolea","ES",36.9746,-2.9615],["Alcaudete","ES",37.5909,-4.0824],["Alcauc\xEDn","ES",36.903,-4.1141],["Alcantarilla","ES",37.9694,-1.2171],["Alcal\xE1 la Real","ES",37.4614,-3.923],["Alcal\xE1 del Valle","ES",36.9045,-5.1724],["Alcal\xE1 de los Gazules","ES",36.4621,-5.7238],["Alcal\xE1 de Guadaira","ES",37.3379,-5.8395],["Albu\xF1uelas","ES",36.9283,-3.6318],["Albu\xF1ol","ES",36.792,-3.205],["Albu\xF1\xE1n","ES",37.2271,-3.1332],["Albudeite","ES",38.029,-1.3866],["Albox","ES",37.3886,-2.1495],["Albond\xF3n","ES",36.8277,-3.2114],["Albolote","ES",37.2309,-3.6551],["Albatera","ES",38.179,-.8706],["Albanchez","ES",37.2836,-2.1823],["Albaida del Aljarafe","ES",37.4235,-6.1668],["Alan\xEDs","ES",38.0333,-5.7167],["Alamedilla","ES",37.5823,-3.2424],["Alameda","ES",37.2087,-4.6586],["Al\xE1jar","ES",37.8741,-6.6654],["\xC1guilas","ES",37.4063,-1.5829],["Aguilar","ES",37.5148,-4.6572],["Aguadulce","ES",37.2527,-4.9927],["Agr\xF3n","ES",37.0302,-3.8287],["Adra","ES",36.7483,-3.0208],["Adamuz","ES",38.0267,-4.5223],["Alcal\xE1 del R\xEDo","ES",37.5178,-5.9818],["Abrucena","ES",37.1323,-2.7971],["Abla","ES",37.1424,-2.7781],["Punta Umbr\xEDa","ES",37.1821,-6.9661],["La Manga del Mar Menor","ES",37.6413,-.7165],["Ceuta","ES",35.8892,-5.3204],["Islantilla","ES",37.2057,-7.2374],["Retamar","ES",36.8332,-2.316],["Benalup-Casas Viejas","ES",36.3438,-5.8128],["Guadacorte","ES",36.1928,-5.4307],["Sedella","ES",36.8623,-4.0331],["Las Gabias","ES",37.1355,-3.6703],["San Jos\xE9 del Valle","ES",36.6055,-5.7989],["Navas de San Juan","ES",38.1838,-3.316],["Taberno","ES",37.4688,-2.0774],["Ciudad Quesada","ES",38.065,-.7167],["San Isidro","ES",38.1725,-.8387],["Total\xE1n","ES",36.7653,-4.2971],["Playa Honda","ES",37.628,-.7297],["Jete","ES",36.7969,-3.6672],["Principe","ES",35.8792,-5.3469],["Moriles","ES",37.4367,-4.6076],["Puente Tocinos","ES",37.9934,-1.1025],["Costacabana","ES",36.8381,-2.3811],["Valdezorras","ES",37.4294,-5.9263],["La Gangosa Vistasol","ES",36.8058,-2.6217],["Balanegra","ES",36.7489,-2.9097],["Cabecicos","ES",38.0139,-1.0811],["San Enrique de Guadiaro","ES",36.3047,-5.2909],["La Torrecilla","ES",37.6236,-1.7279],["Cazalla","ES",37.649,-1.6685],["Los Morillas","ES",37.2919,-2.1292],["Nueva Jarilla","ES",36.7582,-6.0315],["Huerta Nueva","ES",36.753,-4.4185],["Urbanizaci\xF3n Todosol","ES",37.4275,-1.5367],["Gibraltar","GI",36.1447,-5.3526],["Reclamation Areas","GI",36.144,-5.3569],["Town Area","GI",36.1219,-5.3489],["Upper Town","GI",36.1356,-5.3515],["Sandpits","GI",36.1397,-5.3562],["South District","GI",36.114,-5.3466],["Zoumi","MA",34.8032,-5.3446],["Zinat","MA",35.43,-5.4],["Boubker","MA",34.4737,-1.7295],["Saddina","MA",35.6141,-5.4519],["Za Bougrine","MA",33.8552,-4.4881],["Za\xEFo","MA",34.9428,-2.7329],["Touissite","MA",34.4786,-1.7685],["Tnine Sidi Lyamani","MA",35.3693,-5.9724],["Tmourghout","MA",33.9065,-4.027],["Tiztoutine","MA",34.9716,-3.1527],["Tizi Ouzli","MA",34.7621,-3.7958],["Tit Mellil","MA",33.5581,-7.4865],["Tissa","MA",34.2879,-4.6637],["Tirhanim\xEEne","MA",35.2362,-3.9545],["Tiouli","MA",34.3668,-1.8371],["Timezgana","MA",34.58,-4.73],["Tiflet","MA",33.8947,-6.3065],["T\xE9touan","MA",35.5784,-5.3684],["Temara","MA",33.9287,-6.9066],["Tazouta","MA",33.6699,-4.6339],["Tazarine","MA",33.8831,-4.1862],["Taza","MA",34.21,-4.01],["Teroual","MA",34.6745,-5.2733],["Targuist","MA",34.9377,-4.3186],["Taourirt","MA",34.4073,-2.8973],["Taounate","MA",34.5366,-4.6401],["Taouima","MA",35.1299,-2.9279],["Tangier","MA",35.7673,-5.7998],["Tamorot","MA",34.9363,-4.7794],["Tamassint","MA",35.072,-3.9612],["Ta\xEFneste","MA",34.5541,-4.1358],["Dhar Souk","MA",34.652,-4.2792],["Tahla","MA",34.0496,-4.4216],["Tafersit","MA",35.0086,-3.5409],["Tabouda","MA",34.7192,-5.1403],["Souq Larb\u2019a al Gharb","MA",34.6866,-6.0027],["Souk et Tnine Jorf el Mellah","MA",34.4916,-5.5085],["Senada","MA",35.0745,-4.2158],["Sidi Yahya Zaer","MA",33.8298,-6.9126],["Sidi Yahia El Gharb","MA",34.3049,-6.304],["Sidi Slimane","MA",34.2648,-5.926],["Sidi Redouane","MA",34.6869,-5.4454],["Sidi Kacem","MA",34.2215,-5.7077],["Sidi Harazem","MA",34.0273,-4.8834],["Sidi Bousber","MA",34.5628,-5.3621],["Bouknadel","MA",34.1185,-6.7389],["Sidi Allal Tazi","MA",34.5226,-6.322],["Sidi Allal El Bahraoui","MA",34.0077,-6.5308],["Gueznaia","MA",35.7021,-5.8904],["Selouane","MA",35.0731,-2.9423],["Zeghanghane","MA",35.1556,-3.0024],["Sefrou","MA",33.8319,-4.828],["Sebt Bni Garfett","MA",35.258,-5.8333],["Sal\xE9","MA",34.0531,-6.7985],["Saidia","MA",35.0819,-2.229],["Rouadi","MA",35.1412,-4.1363],["Rislane","MA",34.7699,-2.4603],["Ghouazi","MA",34.4774,-5.3023],["Ratba","MA",34.7777,-4.9399],["Ras Kebdana","MA",35.1407,-2.4245],["Ras el Ma","MA",33.974,-5.0961],["Rabat","MA",34.0132,-6.8326],["Ourtzagh","MA",34.5348,-4.9688],["Oulad Tayeb","MA",33.9463,-4.9951],["Oulad Daoud","MA",34.4044,-4.6934],["Oujda","MA",34.6814,-1.9086],["Oued Laou","MA",35.4484,-5.0963],["Oued el Himer","MA",34.449,-1.9006],["Oued Amlil","MA",34.2,-4.28],["Ouezzane","MA",34.7958,-5.5785],["Naima","MA",34.6028,-2.2176],["Nador","MA",35.1681,-2.9335],["Moulay Yacoub","MA",34.0879,-5.1817],["Moulay Driss Zerhoun","MA",34.0555,-5.5213],["Moulay Bousselham","MA",34.8816,-6.2946],["Moulay Bouchta","MA",34.4892,-5.1302],["Al Aaroui","MA",35.0109,-3.0094],["Mokrisset","MA",34.93,-5.3529],["Mohammedia","MA",33.6861,-7.383],["Midar","MA",34.9402,-3.5331],["Melqa el Ouidane","MA",34.5596,-3.0232],["Meknes","MA",33.8935,-5.5473],["Mehdya","MA",34.256,-6.6734],["Mechraa Bel Ksiri","MA",34.5737,-5.9558],["Mdiq","MA",35.6831,-5.3287],["Matmata","MA",34.0991,-4.5522],["Martil","MA",35.6166,-5.2752],["Madagh","MA",35.0103,-2.337],["Larache","MA",35.1932,-6.1557],["Lalla Mimouna","MA",34.8461,-6.0664],["Ksar El Kebir","MA",35.0004,-5.9038],["Khenichet-sur Ouerrha","MA",34.4404,-5.6788],["Khemis Sahel","MA",35.2534,-6.0796],["Kenitra","MA",34.261,-6.5802],["Dar Kebdani","MA",35.1224,-3.3315],["Kariat Arkmane","MA",35.1071,-2.7469],["Karia Ba Mohamed","MA",34.3709,-5.2138],["Jerada","MA",34.31,-2.16],["Imouzzer Kandar","MA",33.7287,-5.0109],["Hassi Berkane","MA",34.839,-2.867],["Haj Kaddour","MA",33.8251,-5.425],["Had Kourt","MA",34.6159,-5.7404],["Guercif","MA",34.2257,-3.3536],["Guenfouda","MA",34.4836,-2.0456],["Ghafsa\xEF","MA",34.628,-4.9127],["Galaz","MA",34.5442,-4.8036],["Fnidek","MA",35.8491,-5.3575],["Fifi","MA",34.9487,-5.248],["New Fes","MA",34.0547,-5.0072],["F\xE8s al Bali","MA",34.0701,-4.9547],["Fes","MA",34.0331,-5.0003],["Bni Hadifa","MA",35.0225,-4.1401],["Essekhinat","MA",34.0339,-4.8615],["El Menzel","MA",33.8376,-4.5447],["Jebha","MA",35.2055,-4.6652],["El Harhoura","MA",33.9448,-6.9311],["El Hajeb","MA",33.6879,-5.371],["Laouamra","MA",35.0694,-6.0884],["El A\xEFoun","MA",34.5832,-2.5061],["Imzouren","MA",35.1464,-3.8506],["Driouch","MA",34.977,-3.379],["Douar Toulal","MA",33.8848,-5.5966],["Douar el Ca\xEFd el Gueddari","MA",34.4212,-6.091],["Derdara","MA",35.1104,-5.2901],["Debdou","MA",33.9823,-3.0426],["Dar Chaoui","MA",35.5377,-5.7174],["Ben Qarrich","MA",35.5109,-5.4205],["Chefchaouen","MA",35.1688,-5.2636],["Casablanca","MA",33.5883,-7.6114],["Brikcha","MA",34.9673,-5.5729],["Bouznika","MA",33.7894,-7.1597],["Boure\xEFt","MA",34.9983,-4.893],["Bou Fekrane","MA",33.761,-5.4875],["Boudinar","MA",35.156,-3.6236],["Bhalil","MA",33.8519,-4.8723],["Berkane","MA",34.92,-2.32],["Ben Taieb","MA",35.0443,-3.4542],["Benslimane","MA",33.616,-7.1215],["Beni Enzar","MA",35.26,-2.93],["Bni Drar","MA",34.8601,-1.9898],["Bab Taza","MA",35.0617,-5.1983],["Asilah","MA",35.4652,-6.0342],["Arbaoua","MA",34.9024,-5.9487],["Al M\u2019aziz","MA",33.6707,-6.3161],["El Mansouria","MA",33.7464,-7.3019],["Beni Yakhlef","MA",33.6841,-7.3392],["Khemisset","MA",33.824,-6.0663],["Al Hoce\xEFma","MA",35.2516,-3.9372],["Aknoul","MA",34.6537,-3.8675],["Ajdir","MA",35.1954,-3.9117],["A\xEFn Taoujdat","MA",33.9357,-5.2133],["Ain Erreggada","MA",34.9335,-2.23],["A\xEFn Harrouda","MA",33.6374,-7.4497],["A\xEFn Jemaa","MA",34.0259,-5.7935],["Ain Dourij","MA",34.6143,-5.2873],["A\xEFn Cheggag","MA",33.8929,-5.037],["A\xEFn Beni Mathar","MA",34.0097,-2.0324],["Ain El Aouda","MA",33.8033,-6.7946],["Ain Aicha","MA",34.461,-4.6903],["Ahfir","MA",34.9537,-2.1003],["Agoura\xEF","MA",33.63,-5.58],["Skhirate","MA",33.8527,-7.0317],["Had Beni Chiker","MA",35.2765,-3.0145],["Aklim","MA",34.92,-2.43],["Tizgane","MA",35.4121,-5.0684],["Bouarouss","MA",34.36,-4.81],["Azla","MA",35.553,-5.2447],["Boukhalef","MA",35.7328,-5.8995],["Zerarda","MA",33.97,-4.38],["Ribat Al Khayr","MA",33.8152,-4.4072],["Tamesna","MA",33.8181,-6.9166],["Touarga","MA",34.0101,-6.8317],["Douar Sidi Bouafif","MA",35.1724,-3.8673],["Mosqu\xE9e","MA",34.8062,-2.413],["Sidi Taibi","MA",34.187,-6.6818],["Sal\xE9 Al Jadida","MA",33.9972,-6.7405],["Had Oulad Zbair","MA",34.2894,-4.3195],["Cap Negro II","MA",35.6597,-5.2852],["Bni Bouayach","MA",35.1051,-3.8403],["Souq Khmis A\xEFt Yadine","MA",33.9716,-6.0169],["Sebt Jahjouh","MA",33.7158,-5.6687],["Ain Karma","MA",34.0066,-5.6157],["Bouderbala","MA",33.8167,-5.2758],["Lemhaya","MA",33.9772,-5.251],["Sabaa Aiyoun","MA",33.9033,-5.3687],["Korouna","MA",35.1163,-3.6421],["N'zalat","MA",34.123,-5.4307],["Kantina","MA",33.7318,-5.5794],["Al Machouar - Stinia","MA",33.8854,-5.5557],["Zoualet","MA",33.9366,-5.4651],["Ouislane","MA",33.9141,-5.4897],["M\xE9chouar de Casablanca","MA",33.5792,-7.6062],["Lahraouyine","MA",33.5414,-7.5285],["Kassita","MA",34.8903,-3.7266],["Bouizazarene Ihaddadene","MA",35.1578,-2.9738],["Sidi Slimane Echcharaa","MA",34.9082,-2.3506],["Zirara","MA",34.241,-5.7424],["Mers El Kheir","MA",33.8626,-6.9296],["A\xEFn Attig","MA",33.8876,-6.9681],["Souk El Arbaa","MA",34.6847,-6.0034],["Karia","MA",35.4665,-5.7972],["Issaguen","MA",34.9188,-4.5689]];var $s=function(n,t){let s=n,r=ia[t],a=null,o=0,l=null,c=[],u={},d=function(f,x){o=s*4+17,a=(function(E){let v=new Array(E);for(let T=0;T<E;T+=1){v[T]=new Array(E);for(let D=0;D<E;D+=1)v[T][D]=null}return v})(o),h(0,0),h(o-7,0),h(0,o-7),M(),m(),_(f,x),s>=7&&g(f),l==null&&(l=A(s,r,c)),w(l,x)},h=function(f,x){for(let E=-1;E<=7;E+=1)if(!(f+E<=-1||o<=f+E))for(let v=-1;v<=7;v+=1)x+v<=-1||o<=x+v||(0<=E&&E<=6&&(v==0||v==6)||0<=v&&v<=6&&(E==0||E==6)||2<=E&&E<=4&&2<=v&&v<=4?a[f+E][x+v]=!0:a[f+E][x+v]=!1)},p=function(){let f=0,x=0;for(let E=0;E<8;E+=1){d(!0,E);let v=bi.getLostPoint(u);(E==0||f>v)&&(f=v,x=E)}return x},m=function(){for(let f=8;f<o-8;f+=1)a[f][6]==null&&(a[f][6]=f%2==0);for(let f=8;f<o-8;f+=1)a[6][f]==null&&(a[6][f]=f%2==0)},M=function(){let f=bi.getPatternPosition(s);for(let x=0;x<f.length;x+=1)for(let E=0;E<f.length;E+=1){let v=f[x],T=f[E];if(a[v][T]==null)for(let D=-2;D<=2;D+=1)for(let I=-2;I<=2;I+=1)D==-2||D==2||I==-2||I==2||D==0&&I==0?a[v+D][T+I]=!0:a[v+D][T+I]=!1}},g=function(f){let x=bi.getBCHTypeNumber(s);for(let E=0;E<18;E+=1){let v=!f&&(x>>E&1)==1;a[Math.floor(E/3)][E%3+o-8-3]=v}for(let E=0;E<18;E+=1){let v=!f&&(x>>E&1)==1;a[E%3+o-8-3][Math.floor(E/3)]=v}},_=function(f,x){let E=r<<3|x,v=bi.getBCHTypeInfo(E);for(let T=0;T<15;T+=1){let D=!f&&(v>>T&1)==1;T<6?a[T][8]=D:T<8?a[T+1][8]=D:a[o-15+T][8]=D}for(let T=0;T<15;T+=1){let D=!f&&(v>>T&1)==1;T<8?a[8][o-T-1]=D:T<9?a[8][15-T-1+1]=D:a[8][15-T-1]=D}a[o-8][8]=!f},w=function(f,x){let E=-1,v=o-1,T=7,D=0,I=bi.getMaskFunction(x);for(let F=o-1;F>0;F-=2)for(F==6&&(F-=1);;){for(let B=0;B<2;B+=1)if(a[v][F-B]==null){let z=!1;D<f.length&&(z=(f[D]>>>T&1)==1),I(v,F-B)&&(z=!z),a[v][F-B]=z,T-=1,T==-1&&(D+=1,T=7)}if(v+=E,v<0||o<=v){v-=E,E=-E;break}}},P=function(f,x){let E=0,v=0,T=0,D=new Array(x.length),I=new Array(x.length);for(let L=0;L<x.length;L+=1){let Y=x[L].dataCount,$=x[L].totalCount-Y;v=Math.max(v,Y),T=Math.max(T,$),D[L]=new Array(Y);for(let Rt=0;Rt<D[L].length;Rt+=1)D[L][Rt]=255&f.getBuffer()[Rt+E];E+=Y;let q=bi.getErrorCorrectPolynomial($),gt=sa(D[L],q.getLength()-1).mod(q);I[L]=new Array(q.getLength()-1);for(let Rt=0;Rt<I[L].length;Rt+=1){let J=Rt+gt.getLength()-I[L].length;I[L][Rt]=J>=0?gt.getAt(J):0}}let F=0;for(let L=0;L<x.length;L+=1)F+=x[L].totalCount;let B=new Array(F),z=0;for(let L=0;L<v;L+=1)for(let Y=0;Y<x.length;Y+=1)L<D[Y].length&&(B[z]=D[Y][L],z+=1);for(let L=0;L<T;L+=1)for(let Y=0;Y<x.length;Y+=1)L<I[Y].length&&(B[z]=I[Y][L],z+=1);return B},A=function(f,x,E){let v=Gd.getRSBlocks(f,x),T=Vd();for(let I=0;I<E.length;I+=1){let F=E[I];T.put(F.getMode(),4),T.put(F.getLength(),bi.getLengthInBits(F.getMode(),f)),F.write(T)}let D=0;for(let I=0;I<v.length;I+=1)D+=v[I].dataCount;if(T.getLengthInBits()>D*8)throw"code length overflow. ("+T.getLengthInBits()+">"+D*8+")";for(T.getLengthInBits()+4<=D*8&&T.put(0,4);T.getLengthInBits()%8!=0;)T.putBit(!1);for(;!(T.getLengthInBits()>=D*8||(T.put(236,8),T.getLengthInBits()>=D*8));)T.put(17,8);return P(T,v)};u.addData=function(f,x){x=x||"Byte";let E=null;switch(x){case"Numeric":E=t_(f);break;case"Alphanumeric":E=e_(f);break;case"Byte":E=n_(f);break;case"Kanji":E=i_(f);break;default:throw"mode:"+x}c.push(E),l=null},u.isDark=function(f,x){if(f<0||o<=f||x<0||o<=x)throw f+","+x;return a[f][x]},u.getModuleCount=function(){return o},u.make=function(){if(s<1){let f=1;for(;f<40;f++){let x=Gd.getRSBlocks(f,r),E=Vd();for(let T=0;T<c.length;T++){let D=c[T];E.put(D.getMode(),4),E.put(D.getLength(),bi.getLengthInBits(D.getMode(),f)),D.write(E)}let v=0;for(let T=0;T<x.length;T++)v+=x[T].dataCount;if(E.getLengthInBits()<=v*8)break}s=f}d(!1,p())},u.createTableTag=function(f,x){f=f||2,x=typeof x>"u"?f*4:x;let E="";E+='<table style="',E+=" border-width: 0px; border-style: none;",E+=" border-collapse: collapse;",E+=" padding: 0px; margin: "+x+"px;",E+='">',E+="<tbody>";for(let v=0;v<u.getModuleCount();v+=1){E+="<tr>";for(let T=0;T<u.getModuleCount();T+=1)E+='<td style="',E+=" border-width: 0px; border-style: none;",E+=" border-collapse: collapse;",E+=" padding: 0px; margin: 0px;",E+=" width: "+f+"px;",E+=" height: "+f+"px;",E+=" background-color: ",E+=u.isDark(v,T)?"#000000":"#ffffff",E+=";",E+='"/>';E+="</tr>"}return E+="</tbody>",E+="</table>",E},u.createSvgTag=function(f,x,E,v){let T={};typeof arguments[0]=="object"&&(T=arguments[0],f=T.cellSize,x=T.margin,E=T.alt,v=T.title),f=f||2,x=typeof x>"u"?f*4:x,E=typeof E=="string"?{text:E}:E||{},E.text=E.text||null,E.id=E.text?E.id||"qrcode-description":null,v=typeof v=="string"?{text:v}:v||{},v.text=v.text||null,v.id=v.text?v.id||"qrcode-title":null;let D=u.getModuleCount()*f+x*2,I,F,B,z,L="",Y;for(Y="l"+f+",0 0,"+f+" -"+f+",0 0,-"+f+"z ",L+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',L+=T.scalable?"":' width="'+D+'px" height="'+D+'px"',L+=' viewBox="0 0 '+D+" "+D+'" ',L+=' preserveAspectRatio="xMinYMin meet"',L+=v.text||E.text?' role="img" aria-labelledby="'+R([v.id,E.id].join(" ").trim())+'"':"",L+=">",L+=v.text?'<title id="'+R(v.id)+'">'+R(v.text)+"</title>":"",L+=E.text?'<description id="'+R(E.id)+'">'+R(E.text)+"</description>":"",L+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',L+='<path d="',B=0;B<u.getModuleCount();B+=1)for(z=B*f+x,I=0;I<u.getModuleCount();I+=1)u.isDark(B,I)&&(F=I*f+x,L+="M"+F+","+z+Y);return L+='" stroke="transparent" fill="black"/>',L+="</svg>",L},u.createDataURL=function(f,x){f=f||2,x=typeof x>"u"?f*4:x;let E=u.getModuleCount()*f+x*2,v=x,T=E-x;return o_(E,E,function(D,I){if(v<=D&&D<T&&v<=I&&I<T){let F=Math.floor((D-v)/f),B=Math.floor((I-v)/f);return u.isDark(B,F)?0:1}else return 1})},u.createImgTag=function(f,x,E){f=f||2,x=typeof x>"u"?f*4:x;let v=u.getModuleCount()*f+x*2,T="";return T+="<img",T+=' src="',T+=u.createDataURL(f,x),T+='"',T+=' width="',T+=v,T+='"',T+=' height="',T+=v,T+='"',E&&(T+=' alt="',T+=R(E),T+='"'),T+="/>",T};let R=function(f){let x="";for(let E=0;E<f.length;E+=1){let v=f.charAt(E);switch(v){case"<":x+="&lt;";break;case">":x+="&gt;";break;case"&":x+="&amp;";break;case'"':x+="&quot;";break;default:x+=v;break}}return x},b=function(f){f=typeof f>"u"?2:f;let E=u.getModuleCount()*1+f*2,v=f,T=E-f,D,I,F,B,z,L={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},Y={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},$="";for(D=0;D<E;D+=2){for(F=Math.floor((D-v)/1),B=Math.floor((D+1-v)/1),I=0;I<E;I+=1)z="\u2588",v<=I&&I<T&&v<=D&&D<T&&u.isDark(F,Math.floor((I-v)/1))&&(z=" "),v<=I&&I<T&&v<=D+1&&D+1<T&&u.isDark(B,Math.floor((I-v)/1))?z+=" ":z+="\u2588",$+=f<1&&D+1>=T?Y[z]:L[z];$+=`
`}return E%2&&f>0?$.substring(0,$.length-E-1)+Array(E+1).join("\u2580"):$.substring(0,$.length-1)};return u.createASCII=function(f,x){if(f=f||1,f<2)return b(x);f-=1,x=typeof x>"u"?f*2:x;let E=u.getModuleCount()*f+x*2,v=x,T=E-x,D,I,F,B,z=Array(f+1).join("\u2588\u2588"),L=Array(f+1).join("  "),Y="",$="";for(D=0;D<E;D+=1){for(F=Math.floor((D-v)/f),$="",I=0;I<E;I+=1)B=1,v<=I&&I<T&&v<=D&&D<T&&u.isDark(F,Math.floor((I-v)/f))&&(B=0),$+=B?z:L;for(F=0;F<f;F+=1)Y+=$+`
`}return Y.substring(0,Y.length-1)},u.renderTo2dContext=function(f,x){x=x||2;let E=u.getModuleCount();for(let v=0;v<E;v++)for(let T=0;T<E;T++)f.fillStyle=u.isDark(v,T)?"black":"white",f.fillRect(T*x,v*x,x,x)},u};$s.stringToBytes=function(n){let t=[];for(let e=0;e<n.length;e+=1){let i=n.charCodeAt(e);t.push(i&255)}return t};$s.createStringToBytes=function(n,t){let e=(function(){let s=r_(n),r=function(){let l=s.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=s.read();if(l==-1)break;let c=r(),u=r(),d=r(),h=String.fromCharCode(l<<8|c),p=u<<8|d;o[h]=p,a+=1}if(a!=t)throw a+" != "+t;return o})(),i=63;return function(s){let r=[];for(let a=0;a<s.length;a+=1){let o=s.charCodeAt(a);if(o<128)r.push(o);else{let l=e[s.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(i)}}return r}};var Ye={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},ia={L:1,M:0,Q:3,H:2},Ei={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},bi=(function(){let n=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,i=21522,s={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return s.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return(a<<10|o)^i},s.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return a<<12|o},s.getPatternPosition=function(a){return n[a-1]},s.getMaskFunction=function(a){switch(a){case Ei.PATTERN000:return function(o,l){return(o+l)%2==0};case Ei.PATTERN001:return function(o,l){return o%2==0};case Ei.PATTERN010:return function(o,l){return l%3==0};case Ei.PATTERN011:return function(o,l){return(o+l)%3==0};case Ei.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case Ei.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case Ei.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case Ei.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},s.getErrorCorrectPolynomial=function(a){let o=sa([1],0);for(let l=0;l<a;l+=1)o=o.multiply(sa([1,Ai.gexp(l)],0));return o},s.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case Ye.MODE_NUMBER:return 10;case Ye.MODE_ALPHA_NUM:return 9;case Ye.MODE_8BIT_BYTE:return 8;case Ye.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case Ye.MODE_NUMBER:return 12;case Ye.MODE_ALPHA_NUM:return 11;case Ye.MODE_8BIT_BYTE:return 16;case Ye.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case Ye.MODE_NUMBER:return 14;case Ye.MODE_ALPHA_NUM:return 13;case Ye.MODE_8BIT_BYTE:return 16;case Ye.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},s.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let d=0;d<o;d+=1)for(let h=0;h<o;h+=1){let p=0,m=a.isDark(d,h);for(let M=-1;M<=1;M+=1)if(!(d+M<0||o<=d+M))for(let g=-1;g<=1;g+=1)h+g<0||o<=h+g||M==0&&g==0||m==a.isDark(d+M,h+g)&&(p+=1);p>5&&(l+=3+p-5)}for(let d=0;d<o-1;d+=1)for(let h=0;h<o-1;h+=1){let p=0;a.isDark(d,h)&&(p+=1),a.isDark(d+1,h)&&(p+=1),a.isDark(d,h+1)&&(p+=1),a.isDark(d+1,h+1)&&(p+=1),(p==0||p==4)&&(l+=3)}for(let d=0;d<o;d+=1)for(let h=0;h<o-6;h+=1)a.isDark(d,h)&&!a.isDark(d,h+1)&&a.isDark(d,h+2)&&a.isDark(d,h+3)&&a.isDark(d,h+4)&&!a.isDark(d,h+5)&&a.isDark(d,h+6)&&(l+=40);for(let d=0;d<o;d+=1)for(let h=0;h<o-6;h+=1)a.isDark(h,d)&&!a.isDark(h+1,d)&&a.isDark(h+2,d)&&a.isDark(h+3,d)&&a.isDark(h+4,d)&&!a.isDark(h+5,d)&&a.isDark(h+6,d)&&(l+=40);let c=0;for(let d=0;d<o;d+=1)for(let h=0;h<o;h+=1)a.isDark(h,d)&&(c+=1);let u=Math.abs(100*c/o/o-50)/5;return l+=u*10,l},s})(),Ai=(function(){let n=new Array(256),t=new Array(256);for(let i=0;i<8;i+=1)n[i]=1<<i;for(let i=8;i<256;i+=1)n[i]=n[i-4]^n[i-5]^n[i-6]^n[i-8];for(let i=0;i<255;i+=1)t[n[i]]=i;let e={};return e.glog=function(i){if(i<1)throw"glog("+i+")";return t[i]},e.gexp=function(i){for(;i<0;)i+=255;for(;i>=256;)i-=255;return n[i]},e})(),sa=function(n,t){if(typeof n.length>"u")throw n.length+"/"+t;let e=(function(){let s=0;for(;s<n.length&&n[s]==0;)s+=1;let r=new Array(n.length-s+t);for(let a=0;a<n.length-s;a+=1)r[a]=n[a+s];return r})(),i={};return i.getAt=function(s){return e[s]},i.getLength=function(){return e.length},i.multiply=function(s){let r=new Array(i.getLength()+s.getLength()-1);for(let a=0;a<i.getLength();a+=1)for(let o=0;o<s.getLength();o+=1)r[a+o]^=Ai.gexp(Ai.glog(i.getAt(a))+Ai.glog(s.getAt(o)));return sa(r,0)},i.mod=function(s){if(i.getLength()-s.getLength()<0)return i;let r=Ai.glog(i.getAt(0))-Ai.glog(s.getAt(0)),a=new Array(i.getLength());for(let o=0;o<i.getLength();o+=1)a[o]=i.getAt(o);for(let o=0;o<s.getLength();o+=1)a[o]^=Ai.gexp(Ai.glog(s.getAt(o))+r);return sa(a,0).mod(s)},i},Gd=(function(){let n=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let a={};return a.totalCount=s,a.dataCount=r,a},e={},i=function(s,r){switch(r){case ia.L:return n[(s-1)*4+0];case ia.M:return n[(s-1)*4+1];case ia.Q:return n[(s-1)*4+2];case ia.H:return n[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let a=i(s,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let u=a[c*3+0],d=a[c*3+1],h=a[c*3+2];for(let p=0;p<u;p+=1)l.push(t(d,h))}return l},e})(),Vd=function(){let n=[],t=0,e={};return e.getBuffer=function(){return n},e.getAt=function(i){let s=Math.floor(i/8);return(n[s]>>>7-i%8&1)==1},e.put=function(i,s){for(let r=0;r<s;r+=1)e.putBit((i>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(i){let s=Math.floor(t/8);n.length<=s&&n.push(0),i&&(n[s]|=128>>>t%8),t+=1},e},t_=function(n){let t=Ye.MODE_NUMBER,e=n,i={};i.getMode=function(){return t},i.getLength=function(a){return e.length},i.write=function(a){let o=e,l=0;for(;l+2<o.length;)a.put(s(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(s(o.substring(l,l+1)),4):o.length-l==2&&a.put(s(o.substring(l,l+2)),7))};let s=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return i},e_=function(n){let t=Ye.MODE_ALPHA_NUM,e=n,i={};i.getMode=function(){return t},i.getLength=function(r){return e.length},i.write=function(r){let a=e,o=0;for(;o+1<a.length;)r.put(s(a.charAt(o))*45+s(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(s(a.charAt(o)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return i},n_=function(n){let t=Ye.MODE_8BIT_BYTE,e=n,i=$s.stringToBytes(n),s={};return s.getMode=function(){return t},s.getLength=function(r){return i.length},s.write=function(r){for(let a=0;a<i.length;a+=1)r.put(i[a],8)},s},i_=function(n){let t=Ye.MODE_KANJI,e=n,i=$s.stringToBytes;(function(a,o){let l=i(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let s=i(n),r={};return r.getMode=function(){return t},r.getLength=function(a){return~~(s.length/2)},r.write=function(a){let o=s,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},Hd=function(){let n=[],t={};return t.writeByte=function(e){n.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,i,s){i=i||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+i])},t.writeString=function(e){for(let i=0;i<e.length;i+=1)t.writeByte(e.charCodeAt(i))},t.toByteArray=function(){return n},t.toString=function(){let e="";e+="[";for(let i=0;i<n.length;i+=1)i>0&&(e+=","),e+=n[i];return e+="]",e},t},s_=function(){let n=0,t=0,e=0,i="",s={},r=function(o){i+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return s.writeByte=function(o){for(n=n<<8|o&255,t+=8,e+=1;t>=6;)r(n>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(n<<6-t),n=0,t=0),e%3!=0){let o=3-e%3;for(let l=0;l<o;l+=1)i+="="}},s.toString=function(){return i},s},r_=function(n){let t=n,e=0,i=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;i=i<<6|a(l.charCodeAt(0)),s+=6}let o=i>>>s-8&255;return s-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},a_=function(n,t){let e=n,i=t,s=new Array(n*t),r={};r.setPixel=function(c,u,d){s[u*e+c]=d},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(i),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(i),c.writeByte(0);let u=2,d=o(u);c.writeByte(u);let h=0;for(;d.length-h>255;)c.writeByte(255),c.writeBytes(d,h,255),h+=255;c.writeByte(d.length-h),c.writeBytes(d,h,d.length-h),c.writeByte(0),c.writeString(";")};let a=function(c){let u=c,d=0,h=0,p={};return p.write=function(m,M){if(m>>>M)throw"length over";for(;d+M>=8;)u.writeByte(255&(m<<d|h)),M-=8-d,m>>>=8-d,h=0,d=0;h=m<<d|h,d=d+M},p.flush=function(){d>0&&u.writeByte(h)},p},o=function(c){let u=1<<c,d=(1<<c)+1,h=c+1,p=l();for(let w=0;w<u;w+=1)p.add(String.fromCharCode(w));p.add(String.fromCharCode(u)),p.add(String.fromCharCode(d));let m=Hd(),M=a(m);M.write(u,h);let g=0,_=String.fromCharCode(s[g]);for(g+=1;g<s.length;){let w=String.fromCharCode(s[g]);g+=1,p.contains(_+w)?_=_+w:(M.write(p.indexOf(_),h),p.size()<4095&&(p.size()==1<<h&&(h+=1),p.add(_+w)),_=w)}return M.write(p.indexOf(_),h),M.write(d,h),M.flush(),m.toByteArray()},l=function(){let c={},u=0,d={};return d.add=function(h){if(d.contains(h))throw"dup key:"+h;c[h]=u,u+=1},d.size=function(){return u},d.indexOf=function(h){return c[h]},d.contains=function(h){return typeof c[h]<"u"},d};return r},o_=function(n,t,e){let i=a_(n,t);for(let o=0;o<t;o+=1)for(let l=0;l<n;l+=1)i.setPixel(l,o,e(l,o));let s=Hd();i.write(s);let r=s_(),a=s.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},Wd=$s,Q4=$s.stringToBytes;var Lt=n=>document.querySelector(n),l_=new URLSearchParams(location.search),ri=l_.get("l")||(navigator.language||"").slice(0,2);Rl[ri]||(ri="en");var ln=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),It=Rl[ri],we={n:"M\xE1laga",cc:"ES",la:36.7202,lo:-4.42034},Ft,pn,Ys,jt={n:"",g:0,w:0,l:0,a:0,co:"13:00",s:"",lang:"en",tab:0},wi,Dl,Qi=!1,Ti,ts=!1,Ri=()=>Od[we.cc]||"Europe/Madrid",Xs=n=>n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim(),c_={\u99AC\u62C9\u52A0:"M\xE1laga",\u5361\u8FEA\u65AF:"Cadiz",\u52A0\u7684\u65AF:"Cadiz",\u5854\u91CC\u6CD5:"Tarifa",\u4F11\u9054:"Ceuta",\u76F4\u5E03\u7F85\u9640:"Gibraltar",\u585E\u7DAD\u4E9E:"Sevilla",\u8DEF\u514B\u7D22:"Luxor",\u4E39\u5409\u723E:"Tangier",\u99AC\u8C9D\u62C9:"Marbella",\u683C\u62C9\u7D0D\u9054:"Granada",\u9686\u9054:"Ronda"};function u_(n){let t=n.match(/^\s*(-?\d+(?:\.\d+)?)\s*[,，\s]\s*(-?\d+(?:\.\d+)?)\s*$/);if(t){let s=+t[1],r=+t[2];if(Math.abs(s)<90&&Math.abs(r)<180)return{n:`${s.toFixed(4)}, ${r.toFixed(4)}`,cc:h_(s,r),la:s,lo:r}}let e=Xs(c_[n.trim()]||n),i=Ll.find(s=>Xs(s[0])===e);return i&&{n:i[0],cc:i[1],la:i[2],lo:i[3]}}function h_(n,t){let e,i=9;for(let s of Ll){let r=Math.hypot(s[2]-n,s[3]-t);r<i&&(i=r,e=s[1])}return e||"ES"}async function d_(n){let t=h=>fetch(h,{signal:AbortSignal.timeout(7e3)}).then(p=>p.ok?p.json():Promise.reject()),e=Xs(n),i=e.split(",").slice(1).join(",")||e.split(" ").slice(-3).join(" "),s=e.split(/[^a-z0-9]+/).filter(h=>h.length>3),[r,a]=await Promise.all([t("https://www.cartociudad.es/geocoder/api/geocoder/candidates?limit=5&q="+encodeURIComponent(n)).catch(()=>[]),t("https://photon.komoot.io/api/?limit=4&lat=36&lon=-5&q="+encodeURIComponent(n)).then(h=>h.features).catch(()=>[])]),o=(r||[]).filter(h=>h.lat&&h.lng).map(h=>({n,cc:"ES",la:+h.lat,lo:+h.lng,full:h.address,sure:h.type==="portal"&&i.includes(Xs(h.muni||"~"))})),l=(a||[]).map(h=>{let p=h.properties,m=[...new Set([[p.name,[p.street,p.housenumber].filter(Boolean).join(" ")].filter(Boolean).join(", "),p.city||p.county,p.country].filter(Boolean))].join(", ");return{n,cc:p.countrycode,la:h.geometry.coordinates[1],lo:h.geometry.coordinates[0],full:m,sure:!!p.city&&i.includes(Xs(p.city))&&(!!p.housenumber||!!p.name)}}),c=[...o,...l].filter(h=>{let p=Xs(h.full);return s.filter(m=>p.includes(m)).length>=Math.max(1,Math.ceil(s.length/2))}),u=c.find(h=>h.sure);if(u)return u;let d=new Set;return c.filter(h=>!d.has(h.full)&&d.add(h.full)).slice(0,4)}var k0=n=>Math.min(99.9,Math.floor(n.cover*1e3)/10);function Yd(){Ft=D0(we.la,we.lo),pn=Ft.kind==="none"?null:Id(we.la,we.lo),Ft.kind==="partial"&&pn&&pn.km<2.5&&(Ft.kind="edge"),Ft.kind==="total"&&pn&&pn.km<1.2&&(Ft.kind="edge"),Ys=Ft.kind==="none"?null:Ld(Ft),window.R=Ft}var G0=()=>Ft.c2&&Ft.kind==="total"?Ft.c2:Ft.mid;function Jd(){Lt("h1").textContent=Ft.kind==="total"?It.h:It.hp;let n=ln(we.n),t;if(Ft.kind==="none"?t=It.none(n):Ft.kind==="total"?t=It.total(n,It.dur(...Il(Ft.dark)))+(pn?" "+It.edgeIn(pn.km.toFixed(1),It.dirs[pn.dir]):""):Ft.kind==="edge"?t=It.edge(n):t=It.part(n,k0(Ft),pn?Math.round(pn.km):"?",pn?It.dirs[pn.dir]:""),Lt("#res").innerHTML=t+(we.full?`<small>${ln(we.full)}</small>`:""),Ft.kind==="none"){Lt("#reh").hidden=!0;return}wi.setDigits(si(G0(),Ri()));let e=Lt("#t");e.min=0,e.max=1e3,Lt("#reh").hidden=!1;let i=new Date(Ys.ms);Lt("#rh").textContent=It.rh({date:new Intl.DateTimeFormat({zh:"zh-TW",en:"en-GB",es:"es-ES"}[ri],{timeZone:Ri(),day:"numeric",month:"long",year:"numeric"}).format(i),time:si(Ys.ms,Ri())}),Lt("#rc").textContent=It.rc(It.comp[N0(Ft.az)],Pl(Ft.alt)),m_()}function f_(){let n=Ft.c1-12e4,t=Ft.c4+12e4,e=Ft.c2||Ft.mid,i=Ft.c3||Ft.mid;return[[0,n],[.34,e-24e4],[.46,e],[.56,i],[.68,i+24e4],[1,t]]}var p_=n=>{let t=f_();for(let e=1;e<t.length;e++)if(n<=t[e][0])return t[e-1][1]+(t[e][1]-t[e-1][1])*(n-t[e-1][0])/(t[e][0]-t[e-1][0]||1);return t.at(-1)[1]};function Ci(n){if(Ft.kind==="none")return;Dl=n;let t=p_(n),e=U0(Ft,t);wi.set(e.c,e.dark,e.p),Lt("#t").value=n*1e3,Lt("#t").setAttribute("aria-valuetext",si(t,Ri(),1)),Lt("#clock").innerHTML=Fd(si(t,Ri(),1));let i=e.dark?1:Math.min(1,Math.max(0,(e.c-.9)/.04));document.documentElement.style.setProperty("--n",i.toFixed(3)),document.body.classList.toggle("night",i>.55);let s=e.dark||e.c>.985;Lt("#lamp").classList.toggle("on",s&&!ts),Lt("#lampn").hidden=!(s&&!ts)}var Zd=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function Kd(n){if(Qi&&O0(),cancelAnimationFrame(Ti),ts=!1,wi.lamp(!0),Zd()||Ft.kind==="none"){Ci(.5);return}let t=performance.now(),e=i=>{let s=Math.min(1,(i-t)/n);Ci(.03+.47*(1-(1-s)**2.2)),s<1&&(Ti=requestAnimationFrame(e))};Ci(.03),Ti=requestAnimationFrame(e)}function O0(){if(cancelAnimationFrame(Ti),Qi){Qi=!1,cancelAnimationFrame(Ti),Lt("#play").textContent=It.play;return}Qi=!0,Lt("#play").textContent=It.stop,ts=!1,wi.lamp(!0);let n=performance.now(),t=15e3,e=(Dl>.98,0),i=s=>{let r=Math.min(1,e+(s-n)/t);Ci(r),r<1&&Qi?Ti=requestAnimationFrame(i):(Qi=!1,Lt("#play").textContent=It.play)};Ti=requestAnimationFrame(i)}function m_(){let n=Pl(Ft.alt),t=230,e=196,i=150/9,s="";for(let a=0;a<n;a++){let o=e-(a+1)*30;s+=`<g transform="translate(150 ${o})"><path d="M4 27V7q0-5 6-5h31q9 0 9 9v9q0 8-9 8H9q-5 0-5-4z" fill="#f7f9f8" stroke="#1d4a9c" stroke-width="2.4" stroke-linejoin="round"/><path d="M15 2.5v13M26 2.5v13M37 2.5v13M4 17h22q6 0 6 5t-6 5" fill="none" stroke="#1d4a9c" stroke-width="2"/></g>`}let r=e-n*30;Lt("#fists").innerHTML=`<svg viewBox="0 0 360 ${t}" role="img" aria-label="${ln(Lt("#rc").textContent)}">${s}<path d="M10 ${e+.5}H350" stroke="#15221c" stroke-width="2"/><circle cx="176" cy="${r-20}" r="15" fill="#15221c"/><circle cx="176" cy="${r-20}" r="21" fill="none" stroke="#15221c" stroke-width="1" stroke-dasharray="2 5"/><path d="M34 ${e}v-40h44v40M34 ${e-40}l22-16 22 16" fill="none" stroke="#15221c" stroke-width="2" stroke-linejoin="round"/><path d="M262 ${e}c0-30 2-44 2-60m0 0c-14-12-26-6-30 4m30-4c14-12 26-6 30 4m-30-4c-6-16-20-16-26-8m26 8c6-16 20-16 26-8" fill="none" stroke="#2c7a55" stroke-width="3" stroke-linecap="round"/></svg>`}var V0=()=>jt.n.trim()||"Casa Jazm\xEDn",H0=()=>jt.s.trim()||It.sg;function B0(n){return new URL("guest.html",location.href).href.split("?")[0]+"#"+Ud({n:V0(),la:we.la,lo:we.lo,z:Ri(),k:Ft.kind,g:jt.g,w:jt.w,l:jt.l,a:jt.a,co:jt.co,s:H0(),L:n})}var qs=(n,t,e,i=700)=>{let s=/[\u3040-\u9fff]/.test(n),r=qs.c||(qs.c=document.createElement("canvas").getContext("2d"));r.font=`${i} ${e*10}px ${getComputedStyle(document.body).fontFamily}`;let a=c=>r.measureText(c).width/10,o=s?[...n.matchAll(/[A-Za-z0-9:.,%]+ ?|[\s\S][、。，．）」]?/g)].map(c=>c[0]):n.split(/(?<= )/),l=[""];for(let c of o)a(l.at(-1)+c.trimEnd())>t&&l.at(-1)&&l.push(""),l[l.length-1]+=c;return l.map(c=>c.trim())};function ra(n){let t=na[n],e=Ri(),i=(z,L)=>si(z,e,L),s=Ft.kind==="total",r=i(G0()),a=8,o=25,l=38,c=54,u=69,d=183,h=Ft.c2&&s?Ft.c2:Ft.mid,p=s?Ft.c3:Ft.mid,m=s?[[Ft.c1,u],[h-10*6e4,u+34],[h,u+56],[p,u+76],[p+10*6e4,u+92],[Ft.c4,d]]:[[Ft.c1,u],[Ft.mid,u+56],[Ft.c4,d]],M=z=>{for(let L=1;L<m.length;L++)if(z<=m[L][1])return m[L-1][0]+(m[L][0]-m[L-1][0])*(z-m[L-1][1])/(m[L][1]-m[L-1][1]);return Ft.c4},g=z=>{for(let L=1;L<m.length;L++)if(z<=m[L][0])return m[L-1][1]+(m[L][1]-m[L-1][1])*(z-m[L-1][0])/(m[L][0]-m[L-1][0]);return d},_="",w=1.5;for(let z=u;z<d-.1;z+=w){let L=U0(Ft,M(z+w/2)),Y=L.dark?w+.05:Math.max(.12,L.c*w*.9);_+=`<rect x="${a}" y="${(z+(w-Y)/2).toFixed(2)}" width="${o}" height="${Y.toFixed(2)}" rx="${L.dark?0:Math.min(.5,Y/2).toFixed(2)}" fill="${L.dark?"#0c1512":"#1f6b48"}"/>`}if(s){let z=(g(h)+g(p))/2;_+=`<circle cx="${a+o/2}" cy="${z}" r="5.6" fill="#fff" opacity=".22"/><circle cx="${a+o/2}" cy="${z}" r="4.6" fill="#fff" opacity=".55"/><circle cx="${a+o/2}" cy="${z}" r="3.9" fill="#fff"/><circle cx="${a+o/2}" cy="${z}" r="3.55" fill="#0c1512"/>`}_+=`<path d="M${a+5.5} ${u-1.4}V${d+1}M${a+o-5.5} ${u-1.4}V${d+1}" stroke="#e7ebe6" stroke-width=".55"/><path d="M${a+5.5} ${u-1.4}V${d+1}M${a+o-5.5} ${u-1.4}V${d+1}" stroke="#8d9a92" stroke-width=".12"/>`;let P=0,A="",R=(z,L,Y,$,q)=>{let ct=g(z),gt=i(z,L),Rt=Math.max(ct,P),J=q?5.4:3.75,dt=q?0:L?17:12,St=Rt+(q?6.2:4.4),Ut=`<path d="M${a+o} ${ct.toFixed(2)}L${l-2} ${Rt.toFixed(2)}H91" fill="none" stroke="#15221c" stroke-width=".22"/>`;q?(Ut+=`<text x="${l}" y="${St}" class="tm" font-size="5.4">${gt}</text>`,St+=6):Ut+=`<text x="91" y="${St}" class="tm" font-size="3.5" text-anchor="end">${gt}</text>`;let ft=qs(Y,c-1-dt,J);ft.forEach((Jt,Bt)=>{Ut+=`<text x="${l}" y="${(St+Bt*J*1.16).toFixed(2)}" class="hd" font-size="${J}">${ln(Jt)}</text>`}),St+=(ft.length-1)*J*1.16;let G=$?qs($,c-1,2.9,450):[];G.forEach((Jt,Bt)=>{Ut+=`<text x="${l}" y="${(St+4.1+Bt*3.6).toFixed(2)}" class="bd" font-size="2.9">${ln(Jt)}</text>`}),P=St+(G.length?4.1+(G.length-1)*3.6:0)+2.2,A+=Ut};R(Ft.c1,0,t.c1,t.g[jt.g]),R(h-20*6e4,0,t.w[jt.w],t.wp(t.comp[N0(Ft.az)],Pl(Ft.alt))),s?(jt.l<3&&R(h-5*6e4,0,t.l[jt.l],t.lp),R(h,1,t.d(...Il(Ft.dark)),t.c2,1),R(p-1e4,1,t.c3,t.c3p),jt.a<3&&R(p+12*6e4,0,F0(t,jt),"")):(R(Ft.mid,0,t.pk+(/ja|zh/.test(n)?"\uFF0C":", ")+k0(Ft)+"%",t.pp),jt.a<3&&R(Ft.mid+15*6e4,0,F0(t,jt),"")),R(Ft.c4,0,t.c4,""),ra.end=P;let b=13,f=(99-5*b)/2,x="";[...r].forEach((z,L)=>{let Y=f+L*b;x+=`<rect x="${Y+.12}" y="35.5" width="${b-.24}" height="${b}" rx=".35" fill="#f3f6f5" stroke="#c7d0cc" stroke-width=".15"/><text x="${Y+b/2}" y="${35.5+b/2+(z===":"?2.3:3.15)}" font-size="9" text-anchor="middle" class="dg">${z}</text>`}),x+=`<rect x="${f+1}" y="36.5" width="${5*b-2}" height="${b-2}" fill="none" stroke="#1d4a9c" stroke-width=".55"/><rect x="${f+1.75}" y="37.25" width="${5*b-3.5}" height="${b-3.5}" fill="none" stroke="#1d4a9c" stroke-width=".14"/>`;let E=(s?t.h:t.hp)(r),v=54.6,T=qs(E,80,4.9).map((z,L,Y)=>`<text x="49.5" y="${v+L*5.6}" font-size="4.9" class="hd" text-anchor="middle">${ln(z)}</text>`).join(""),D=Wd(0,"L");D.addData(B0(n)),D.make();let I=D.getModuleCount(),F=18.6,B="";for(let z=0;z<I;z++)for(let L=0;L<I;L++)D.isDark(z,L)&&(B+=`M${L} ${z}h1v1h-1z`);return`<svg class="card" viewBox="0 0 99 210" xmlns="http://www.w3.org/2000/svg" lang="${n}"><rect width="99" height="210" fill="#fff"/><path d="M99 13H62.77A14 14 0 1 0 62.77 22H99" fill="var(--hole,#e5eae7)"/><path d="M99 13H62.77A14 14 0 1 0 62.77 22H99" fill="none" stroke="#7f8d86" stroke-width=".2" stroke-dasharray="1.2 .9"/>${x}${T}<text x="49.5" y="${v+qs(E,80,4.9).length*5.6+.2}" font-size="2.95" class="bd" text-anchor="middle">${ln(V0())}${/ja|zh/.test(n)?"\uFF0C":", "}${ln(t.date)}</text>${_}${A}<g transform="translate(${a+3.2} ${d+3}) scale(${F/I})"><path d="${B}" fill="#15221c"/></g><text x="${l}" y="${d+15.6}" font-size="3.75" class="hd">${ln(H0())}</text><text x="${l}" y="${d+20.4}" font-size="2.6" class="bd">${ln({en:"Live countdown for this house",de:"Countdown f\xFCr dieses Haus",fr:"Compte \xE0 rebours de la maison",nl:"Aftellen voor dit huis",es:"Cuenta atr\xE1s de esta casa",ja:"\u3053\u306E\u5BB6\u306E\u30AB\u30A6\u30F3\u30C8\u30C0\u30A6\u30F3",zh:"\u9019\u9593\u623F\u5B50\u7684\u5012\u6578"}[n])}</text><text x="${l}" y="${d+24}" font-size="2.6" class="bd">${zd[n]}</text>${[72,124,172].map(z=>`<text transform="translate(52 ${z}) rotate(-28)" text-anchor="middle" font-size="17" class="wm">${It.prev}</text>`).join("")}</svg>`}function z0(n){let t=na[n],e=Ri(),i={n:V0(),t:si(G0(),e),d:Ft.kind==="total"?Nd[n](...Il(Ft.dark)):"",w:t.rw[jt.w],c1:si(Ft.c1,e),c4:si(Ft.c4,e),s:H0(),p:k0(Ft)},s=Ft.kind==="total"?t.r(i):t.rp(i),r=s.lastIndexOf(`

`);return s.slice(0,r)+(/ja|zh/.test(n)?"":" ")+kd[n][jt.g===3?1:0]+s.slice(r)}function Js(){let n=Ft.kind==="none";if(Lt("#make").hidden=Lt("#mini").hidden=Lt("#next").hidden=n,n)return;Lt("#mini").innerHTML=ra(ri),Lt("#coL").hidden=jt.a!==2;let t=`https://www.openstreetmap.org/export/embed.html?bbox=${(we.lo-.004).toFixed(5)}%2C${(we.la-.0018).toFixed(5)}%2C${(we.lo+.004).toFixed(5)}%2C${(we.la+.0018).toFixed(5)}&marker=${we.la.toFixed(5)}%2C${we.lo.toFixed(5)}`;Lt("#map").dataset.u!==t&&(Lt("#map").dataset.u=t,Lt("#map").src=t),document.querySelectorAll("#langs button").forEach(s=>s.setAttribute("aria-pressed",s.dataset.l===jt.lang)),document.querySelectorAll("#tabs button").forEach((s,r)=>s.setAttribute("aria-selected",r===jt.tab));let e=Lt("#view");e.className="v"+jt.tab;let i=Lt("#act");jt.tab===0&&(e.innerHTML=ra(jt.lang),i.innerHTML=`<button class="b2" id="pr">${It.print}</button><button class="b2" id="pra">${It.printa}</button>`,Lt("#pr").onclick=()=>$d([jt.lang,jt.lang,jt.lang]),Lt("#pra").onclick=()=>$d(Object.keys(na))),jt.tab===1&&(e.innerHTML=`<div class="ph"><iframe title="${It.t[1]}" src="${B0(jt.lang).replace("guest.html","guest.html?demo")}"></iframe></div>`,i.innerHTML=`<a class="b2" target="_blank" rel="noopener" href="${B0(jt.lang)}">${It.open}</a>`),jt.tab===2&&(e.innerHTML=`<p class="msg" lang="${jt.lang}">${ln(z0(jt.lang)).replace(/\n/g,"<br>")}<span>${It.prev}</span></p>`,i.innerHTML=`<button class="b2" id="cp">${It.copy}</button>`,Lt("#cp").onclick=async s=>{try{await navigator.clipboard.writeText(z0(jt.lang)+`
(${It.prev})`),s.target.textContent=It.copied}catch{getSelection().selectAllChildren(e.firstChild)}});try{localStorage.ec=JSON.stringify({P:we,S:jt})}catch{}}function $d(n){let t="";for(let e=0;e<n.length;e+=3)t+=`<div class="sheet">${n.slice(e,e+3).map(ra).join("")}</div>`;Lt("#print").innerHTML=t,window.print()}function g_(){It=Rl[ri],document.documentElement.lang={zh:"zh-Hant-TW"}[ri]||ri,document.title=It.title;for(let[t,e]of Object.entries({sub:It.sub,go:It.go,play:It.play,lampn:It.lampn,cta:It.cta,rp:It.rp,ical:It.ical,bh:It.bh,pinh:It.pin,pinp:It.pinp,cta2:It.cta2,free:It.free,bp:It.bp,oh:It.oh,op:It.op,ob:It.ob,src:It.src,safe:It.safe}))Lt("#"+t).textContent=e;Lt("#q").placeholder=It.ph,Lt("#q").setAttribute("aria-label",It.ph),Lt("#lamp").setAttribute("aria-label",It.lamp);let n=(t,e)=>`<fieldset><legend>${It.f[t]}</legend><div class="ch">${e.map((i,s)=>`<label><input type="radio" name="${t}" value="${s}" ${jt[t]==s?"checked":""}><span>${i}</span></label>`).join("")}</div></fieldset>`;Lt("#form").innerHTML=`<label class="tx"><span>${It.f.n}</span><input id="fn" maxlength="28" placeholder="${It.nm}" value="${ln(jt.n)}"></label>`+n("g",It.g)+n("w",It.w)+n("l",It.l)+n("a",It.a)+`<label class="tx" id="coL"><span>${It.co}</span><input id="co" type="time" value="${jt.co}"></label><label class="tx"><span>${It.f.s}</span><input id="fs" maxlength="24" placeholder="${It.sg}" value="${ln(jt.s)}"></label>`,Lt("#form").oninput=t=>{let e=t.target;e.type==="radio"?jt[e.name]=+e.value:jt[{fn:"n",fs:"s",co:"co"}[e.id]]=e.value||(e.id==="co"?"13:00":""),Js()},Lt("#lh").textContent=It.f.c,Lt("#langs").innerHTML=Object.entries(na).map(([t,e])=>`<button data-l="${t}" lang="${t}">${e.name}</button>`).join(""),Lt("#langs").onclick=t=>{t.target.dataset.l&&(jt.lang=t.target.dataset.l,Js())},Lt("#tabs").innerHTML=It.t.map(t=>`<button role="tab">${t}</button>`).join(""),Lt("#tabs").onclick=t=>{let e=[...Lt("#tabs").children].indexOf(t.target);e>=0&&(jt.tab=e,Js())},document.querySelectorAll("#ui a").forEach(t=>t.toggleAttribute("aria-current",t.dataset.l===ri))}function Xd(n){Lt("#say").classList.remove("pick"),Lt("#err").textContent="",we=n,n.n||(we.n=n.full),Yd(),Jd(),Js(),Kd(2600)}async function qd(n){if(!n.trim())return;let t=Lt("#err");t.textContent="",Lt("#say").classList.remove("pick");let e=u_(n);if(e||(t.textContent=It.loc,e=await d_(n)),Array.isArray(e)){if(!e.length){t.textContent=It.nf;return}t.textContent=It.which,Lt("#say").classList.add("pick");for(let i of e){let s=document.createElement("button");s.type="button",s.textContent=i.full,s.onclick=()=>Xd({...i,n:i.full.split(",").slice(0,2).join(",")}),t.append(s)}return}Xd(e)}(async()=>{await Bd();try{let r=JSON.parse(localStorage.ec);r?.P?.la&&(we=r.P,jt={...jt,...r.S,tab:0})}catch{}g_();let n=Lt("#wall");wi=rd(n,!0);let t=()=>wi.size(n.clientWidth,n.clientHeight,Math.min(devicePixelRatio,2)),e=()=>{let[r,a]=wi.lampAt();for(let o of[Lt("#lamp"),Lt("#lampn")])o.style.left=r*100+"%",o.style.top=a*n.clientHeight+"px"};Yd(),t(),Jd(),Js(),Kd(5200),e();let i="";new ResizeObserver(()=>{let r=n.clientWidth+"x"+n.clientHeight;r!==i&&(i=r,t(),e(),Ci(Dl))}).observe(n),Lt("#t").oninput=r=>{Qi&&O0(),cancelAnimationFrame(Ti),Ci(r.target.value/1e3)},Lt("#play").onclick=O0,Lt("#lamp").onclick=()=>{ts=!ts,wi.lamp(!ts),Ci(Dl)},Lt("#find").onsubmit=r=>{r.preventDefault(),qd(Lt("#q").value)},Lt("#cta").onclick=Lt("#cta2").onclick=Lt("#mini").onclick=()=>Lt("#make").scrollIntoView({behavior:Zd()?"auto":"smooth"}),Lt("#ical").onclick=()=>{let r=l=>new Date(l).toISOString().replace(/[-:]|\.\d+/g,""),a=`BEGIN:VCALENDAR\r
VERSION:2.0\r
PRODID:-//eclipse host//\r
BEGIN:VEVENT\r
UID:${Ys.ms}@eclipse-host\r
DTSTAMP:${r(Date.now())}\r
DTSTART:${r(Ys.ms)}\r
DTEND:${r(Ys.ms+9e5)}\r
SUMMARY:${Lt("#rh").textContent.replace(/,/g,"\\,")}\r
DESCRIPTION:${Lt("#rc").textContent.replace(/,/g,"\\,")}\r
END:VEVENT\r
END:VCALENDAR`,o=document.createElement("a");o.href=URL.createObjectURL(new Blob([a],{type:"text/calendar"})),o.download="rehearsal.ics",o.click()};let s=Lt("#cl");s.innerHTML=Ll.filter(r=>r[1]!=="EG"||r[0]==="Luxor").map(r=>`<option value="${r[0]}">`).join(""),window.app={go:qd,show:Ci,S:jt,build:Js,card:ra,reply:z0,get R(){return Ft},get P(){return we}},document.body.dataset.ready=1})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

astronomy-engine/esm/astronomy.js:
  (**
      @preserve
  
      Astronomy library for JavaScript (browser and Node.js).
      https://github.com/cosinekitty/astronomy
  
      MIT License
  
      Copyright (c) 2019-2023 Don Cross <cosinekitty@gmail.com>
  
      Permission is hereby granted, free of charge, to any person obtaining a copy
      of this software and associated documentation files (the "Software"), to deal
      in the Software without restriction, including without limitation the rights
      to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
      copies of the Software, and to permit persons to whom the Software is
      furnished to do so, subject to the following conditions:
  
      The above copyright notice and this permission notice shall be included in all
      copies or substantial portions of the Software.
  
      THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
      IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
      FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
      AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
      LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
      OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
      SOFTWARE.
  *)
  (**
   * @fileoverview Astronomy calculation library for browser scripting and Node.js.
   * @author Don Cross <cosinekitty@gmail.com>
   * @license MIT
   *)
*/
