(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,ne=33779,N=35840,re=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,P=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,De=36494,Oe=36495,ke=36283,Ae=36284,je=36285,Me=36286,Ne=2300,Pe=2301,F=2302,Fe=2303,Ie=2400,Le=2401,I=2402,Re=3200,ze=`srgb`,L=`srgb-linear`,R=`linear`,Be=`srgb`,Ve=7680,He=35044,Ue=35048,We=2e3;function Ge(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ke(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function qe(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Je(){let e=qe(`canvas`);return e.style.display=`block`,e}var Ye={};function Xe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ze(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=Ze(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=Ze(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Qe(...e){let t=e.join(` `);t in Ye||(Ye[t]=!0,z(...e))}function $e(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var et={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},tt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},nt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),rt=Math.PI/180,it=180/Math.PI;function at(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(nt[e&255]+nt[e>>8&255]+nt[e>>16&255]+nt[e>>24&255]+`-`+nt[t&255]+nt[t>>8&255]+`-`+nt[t>>16&15|64]+nt[t>>24&255]+`-`+nt[n&63|128]+nt[n>>8&255]+`-`+nt[n>>16&255]+nt[n>>24&255]+nt[r&255]+nt[r>>8&255]+nt[r>>16&255]+nt[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function ot(e,t){return(e%t+t)%t}function st(e,t,n){return(1-n)*e+n*t}function ct(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function lt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ut(e,t){if(t.constructor===Float32Array)return e;let n=lt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function dt(e,t){if(t.constructor===Float32Array)return e;let n=lt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ft=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pt.copy(this).projectOnVector(e),this.sub(pt)}reflect(e){return this.sub(pt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pt=new U,mt=new ft,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Qe(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ht.makeScale(e,t)),this}rotate(e){return Qe(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ht.makeRotation(-e)),this}translate(e,t){return Qe(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ht.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ht=new W,gt=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_t=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vt(){let e={enabled:!0,workingColorSpace:L,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=yt(e.r),e.g=yt(e.g),e.b=yt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=bt(e.r),e.g=bt(e.g),e.b=bt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?R:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[L]:{primaries:t,whitePoint:r,transfer:R,toXYZ:gt,fromXYZ:_t,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:r,transfer:Be,toXYZ:gt,fromXYZ:_t,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),e}var G=vt();function yt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function bt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var xt,St=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xt===void 0&&(xt=qe(`canvas`)),xt.width=e.width,xt.height=e.height;let t=xt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=xt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=qe(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=yt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(yt(t[e]/255)*255):t[e]=yt(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ct=0,wt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ct++}),this.uuid=at(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Tt(r[t].image)):e.push(Tt(r[t]))}else e=Tt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Tt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?St.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var Et=0,Dt=new U,Ot=class r extends tt{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Et++}),this.uuid=at(),this.name=``,this.source=new wt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dt).x}get height(){return this.source.getSize(Dt).y}get depth(){return this.source.getSize(Dt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null,Ot.DEFAULT_MAPPING=300,Ot.DEFAULT_ANISOTROPY=1;var kt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},At=class extends tt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Ot({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new wt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},jt=class extends At{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Mt=class extends Ot{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Nt=class extends Ot{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Pt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ft.setFromMatrixColumn(e,0).length(),i=1/Ft.setFromMatrixColumn(e,1).length(),a=1/Ft.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lt,e,Rt)}lookAt(e,t,n){let r=this.elements;return Vt.subVectors(e,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),zt.crossVectors(n,Vt),zt.lengthSq()===0&&(Math.abs(n.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),zt.crossVectors(n,Vt)),zt.normalize(),Bt.crossVectors(Vt,zt),r[0]=zt.x,r[4]=Bt.x,r[8]=Vt.x,r[1]=zt.y,r[5]=Bt.y,r[9]=Vt.y,r[2]=zt.z,r[6]=Bt.z,r[10]=Vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Ft.set(r[0],r[1],r[2]).length(),o=Ft.set(r[4],r[5],r[6]).length(),s=Ft.set(r[8],r[9],r[10]).length();i<0&&(a=-a),It.copy(this);let c=1/a,l=1/o,u=1/s;return It.elements[0]*=c,It.elements[1]*=c,It.elements[2]*=c,It.elements[4]*=l,It.elements[5]*=l,It.elements[6]*=l,It.elements[8]*=u,It.elements[9]*=u,It.elements[10]*=u,t.setFromRotationMatrix(It),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=We,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ft=new U,It=new Pt,Lt=new U(0,0,0),Rt=new U(1,1,1),zt=new U,Bt=new U,Vt=new U,Ht=new Pt,Ut=new ft,Wt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ht.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ht,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ut.setFromEuler(this),this.setFromQuaternion(Ut,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wt.DEFAULT_ORDER=`XYZ`;var Gt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Kt=0,qt=new U,Jt=new ft,Yt=new Pt,Xt=new U,Zt=new U,Qt=new U,$t=new ft,en=new U(1,0,0),tn=new U(0,1,0),nn=new U(0,0,1),rn={type:`added`},an={type:`removed`},on={type:`childadded`,child:null},sn={type:`childremoved`,child:null},cn=class e extends tt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kt++}),this.uuid=at(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new Wt,r=new ft,i=new U(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pt},normalMatrix:{value:new W}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Jt.setFromAxisAngle(e,t),this.quaternion.multiply(Jt),this}rotateOnWorldAxis(e,t){return Jt.setFromAxisAngle(e,t),this.quaternion.premultiply(Jt),this}rotateX(e){return this.rotateOnAxis(en,e)}rotateY(e){return this.rotateOnAxis(tn,e)}rotateZ(e){return this.rotateOnAxis(nn,e)}translateOnAxis(e,t){return qt.copy(e).applyQuaternion(this.quaternion),this.position.add(qt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(en,e)}translateY(e){return this.translateOnAxis(tn,e)}translateZ(e){return this.translateOnAxis(nn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xt.copy(e):Xt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Zt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yt.lookAt(Zt,Xt,this.up):Yt.lookAt(Xt,Zt,this.up),this.quaternion.setFromRotationMatrix(Yt),r&&(Yt.extractRotation(r.matrixWorld),Jt.setFromRotationMatrix(Yt),this.quaternion.premultiply(Jt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rn),on.child=e,this.dispatchEvent(on),on.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(an),sn.child=e,this.dispatchEvent(sn),sn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rn),on.child=e,this.dispatchEvent(on),on.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zt,e,Qt),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zt,$t,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};cn.DEFAULT_UP=new U(0,1,0),cn.DEFAULT_MATRIX_AUTO_UPDATE=!0,cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=class extends cn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},un={type:`move`},dn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(un)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},pn={h:0,s:0,l:0},mn={h:0,s:0,l:0};function hn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ze){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,G.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=G.workingColorSpace){return this.r=e,this.g=t,this.b=n,G.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=G.workingColorSpace){if(e=ot(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=hn(i,r,e+1/3),this.g=hn(i,r,e),this.b=hn(i,r,e-1/3)}return G.colorSpaceToWorking(this,r),this}setStyle(e,t=ze){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ze){let n=fn[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yt(e.r),this.g=yt(e.g),this.b=yt(e.b),this}copyLinearToSRGB(e){return this.r=bt(e.r),this.g=bt(e.g),this.b=bt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ze){return G.workingToColorSpace(gn.copy(this),e),Math.round(V(gn.r*255,0,255))*65536+Math.round(V(gn.g*255,0,255))*256+Math.round(V(gn.b*255,0,255))}getHexString(e=ze){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=G.workingColorSpace){G.workingToColorSpace(gn.copy(this),t);let n=gn.r,r=gn.g,i=gn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=G.workingColorSpace){return G.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=ze){G.workingToColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,r=gn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(pn),this.setHSL(pn.h+e,pn.s+t,pn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pn),e.getHSL(mn);let n=st(pn.h,mn.h,t),r=st(pn.s,mn.s,t),i=st(pn.l,mn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new K;K.NAMES=fn;var _n=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new K(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},vn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new K(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yn=class extends cn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wt,this.environmentIntensity=1,this.environmentRotation=new Wt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bn=new U,xn=new U,Sn=new U,Cn=new U,wn=new U,Tn=new U,En=new U,Dn=new U,On=new U,kn=new U,An=new kt,jn=new kt,Mn=new kt,Nn=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),bn.subVectors(e,t),r.cross(bn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){bn.subVectors(r,t),xn.subVectors(n,t),Sn.subVectors(e,t);let a=bn.dot(bn),o=bn.dot(xn),s=bn.dot(Sn),c=xn.dot(xn),l=xn.dot(Sn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Cn)!==null&&Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Cn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Cn.x),s.addScaledVector(a,Cn.y),s.addScaledVector(o,Cn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return An.setScalar(0),jn.setScalar(0),Mn.setScalar(0),An.fromBufferAttribute(e,t),jn.fromBufferAttribute(e,n),Mn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(An,i.x),a.addScaledVector(jn,i.y),a.addScaledVector(Mn,i.z),a}static isFrontFacing(e,t,n,r){return bn.subVectors(n,t),xn.subVectors(e,t),bn.cross(xn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),xn.subVectors(this.a,this.b),bn.cross(xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;wn.subVectors(r,n),Tn.subVectors(i,n),Dn.subVectors(e,n);let s=wn.dot(Dn),c=Tn.dot(Dn);if(s<=0&&c<=0)return t.copy(n);On.subVectors(e,r);let l=wn.dot(On),u=Tn.dot(On);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(wn,a);kn.subVectors(e,i);let f=wn.dot(kn),p=Tn.dot(kn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Tn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return En.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(En,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(wn,a).addScaledVector(Tn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,In):In.fromBufferAttribute(r,t),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Ln.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Ln.copy(e.boundingBox)),Ln.applyMatrix4(e.matrixWorld),this.union(Ln)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wn),Gn.subVectors(this.max,Wn),Rn.subVectors(e.a,Wn),zn.subVectors(e.b,Wn),Bn.subVectors(e.c,Wn),Vn.subVectors(zn,Rn),Hn.subVectors(Bn,zn),Un.subVectors(Rn,Bn);let t=[0,-Vn.z,Vn.y,0,-Hn.z,Hn.y,0,-Un.z,Un.y,Vn.z,0,-Vn.x,Hn.z,0,-Hn.x,Un.z,0,-Un.x,-Vn.y,Vn.x,0,-Hn.y,Hn.x,0,-Un.y,Un.x,0];return!Jn(t,Rn,zn,Bn,Gn)||(t=[1,0,0,0,1,0,0,0,1],!Jn(t,Rn,zn,Bn,Gn))?!1:(Kn.crossVectors(Vn,Hn),t=[Kn.x,Kn.y,Kn.z],Jn(t,Rn,zn,Bn,Gn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fn=[new U,new U,new U,new U,new U,new U,new U,new U],In=new U,Ln=new Pn,Rn=new U,zn=new U,Bn=new U,Vn=new U,Hn=new U,Un=new U,Wn=new U,Gn=new U,Kn=new U,qn=new U;function Jn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){qn.fromArray(e,a);let o=i.x*Math.abs(qn.x)+i.y*Math.abs(qn.y)+i.z*Math.abs(qn.z),s=t.dot(qn),c=n.dot(qn),l=r.dot(qn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Yn=new U,Xn=new H,Zn=0,Qn=class extends tt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zn++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=He,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:lt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.applyMatrix3(e),this.setXY(t,Xn.x,Xn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix3(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ut(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?dt(e,this.array):Math.round(e*t)}},$n=class extends Qn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},er=class extends Qn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},tr=class extends Qn{constructor(e,t,n){super(new Float32Array(e),t,n)}},nr=new Pn,rr=new U,ir=new U,ar=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?nr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rr.subVectors(e,this.center);let t=rr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(rr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ir.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rr.copy(e.center).add(ir)),this.expandByPoint(rr.copy(e.center).sub(ir))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},or=0,sr=new Pt,cr=new cn,lr=new U,ur=new Pn,dr=new Pn,fr=new U,pr=class e extends tt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:or++}),this.uuid=at(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ge(e)?er:$n)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return sr.makeRotationFromQuaternion(e),this.applyMatrix4(sr),this}rotateX(e){return sr.makeRotationX(e),this.applyMatrix4(sr),this}rotateY(e){return sr.makeRotationY(e),this.applyMatrix4(sr),this}rotateZ(e){return sr.makeRotationZ(e),this.applyMatrix4(sr),this}translate(e,t,n){return sr.makeTranslation(e,t,n),this.applyMatrix4(sr),this}scale(e,t,n){return sr.makeScale(e,t,n),this.applyMatrix4(sr),this}lookAt(e){return cr.lookAt(e),cr.updateMatrix(),this.applyMatrix4(cr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new tr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ur.setFromBufferAttribute(n),this.morphTargetsRelative?(fr.addVectors(this.boundingBox.min,ur.min),this.boundingBox.expandByPoint(fr),fr.addVectors(this.boundingBox.max,ur.max),this.boundingBox.expandByPoint(fr)):(this.boundingBox.expandByPoint(ur.min),this.boundingBox.expandByPoint(ur.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ar);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(ur.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];dr.setFromBufferAttribute(n),this.morphTargetsRelative?(fr.addVectors(ur.min,dr.min),ur.expandByPoint(fr),fr.addVectors(ur.max,dr.max),ur.expandByPoint(fr)):(ur.expandByPoint(dr.min),ur.expandByPoint(dr.max))}ur.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)fr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(fr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)fr.fromBufferAttribute(a,t),o&&(lr.fromBufferAttribute(e,t),fr.add(lr)),r=Math.max(r,n.distanceToSquared(fr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Qn(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Qn(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fr.fromBufferAttribute(e,t),fr.normalize(),e.setXYZ(t,fr.x,fr.y,fr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Qn(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},mr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=He,this.updateRanges=[],this.version=0,this.uuid=at()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function hr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=at()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var gr=new U,_r=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:lt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix4(e),this.setXYZ(t,gr.x,gr.y,gr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyNormalMatrix(e),this.setXYZ(t,gr.x,gr.y,gr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.transformDirection(e),this.setXYZ(t,gr.x,gr.y,gr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Xe(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Qn(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xe(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?ut(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?dt(e,this.data.array):Math.round(e*t)}},vr=new U,yr=new U,br=new W,xr=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=vr.subVectors(n,t).cross(yr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(vr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||br.getNormalMatrix(e),r=this.coplanarPoint(vr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Sr=0,Cr=class extends tt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sr++}),this.uuid=at(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ve,this.stencilZFail=Ve,this.stencilZPass=Ve,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new xr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},wr=class extends Cr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tr,Er=new U,Dr=new U,Or=new U,kr=new H,Ar=new H,jr=new Pt,Mr=new U,Nr=new U,Pr=new U,Fr=new H,Ir=new H,Lr=new H,Rr=class extends cn{constructor(e=new wr){if(super(),this.isSprite=!0,this.type=`Sprite`,Tr===void 0){Tr=new pr;let e=new mr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Tr.setIndex([0,1,2,0,2,3]),Tr.setAttribute(`position`,new _r(e,3,0,!1)),Tr.setAttribute(`uv`,new _r(e,2,3,!1))}this.geometry=Tr,this.material=e,this.center=new H(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&B(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Dr.setFromMatrixScale(this.matrixWorld),jr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Or.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Dr.multiplyScalar(-Or.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;zr(Mr.set(-.5,-.5,0),Or,a,Dr,r,i),zr(Nr.set(.5,-.5,0),Or,a,Dr,r,i),zr(Pr.set(.5,.5,0),Or,a,Dr,r,i),Fr.set(0,0),Ir.set(1,0),Lr.set(1,1);let o=e.ray.intersectTriangle(Mr,Nr,Pr,!1,Er);if(o===null&&(zr(Nr.set(-.5,.5,0),Or,a,Dr,r,i),Ir.set(0,1),o=e.ray.intersectTriangle(Mr,Pr,Nr,!1,Er),o===null))return;let s=e.ray.origin.distanceTo(Er);s<e.near||s>e.far||t.push({distance:s,point:Er.clone(),uv:Nn.getInterpolation(Er,Mr,Nr,Pr,Fr,Ir,Lr,new H),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function zr(e,t,n,r,i,a){kr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Ar.copy(kr):(Ar.x=a*kr.x-i*kr.y,Ar.y=i*kr.x+a*kr.y),e.copy(t),e.x+=Ar.x,e.y+=Ar.y,e.applyMatrix4(jr)}var Br=new U,Vr=new U,Hr=new U,Ur=new U,Wr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Br)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Br.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Br.copy(this.origin).addScaledVector(this.direction,t),Br.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Vr.copy(e).add(t).multiplyScalar(.5),Hr.copy(t).sub(e).normalize(),Ur.copy(this.origin).sub(Vr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Hr),o=Ur.dot(this.direction),s=-Ur.dot(Hr),c=Ur.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Vr).addScaledVector(Hr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Br.subVectors(e.center,this.origin);let n=Br.dot(this.direction),r=Br.dot(Br)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Br)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,ie=E-ne*D,ae=O-M*A,oe=k-ne*A,se=ee-M*te,ce=j-ne*te,le=se*oe-ce*ae,P=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(le<0||P<0||ue<0)return null}else if((le<0||P<0||ue<0)&&(le>0||P>0||ue>0))return null;let de=le+P+ue;if(de===0)return null;let fe=N*(le*D+P*A+ue*te);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},q=class extends Cr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gr=new Pt,Kr=new Wr,qr=new ar,Jr=new U,Yr=new U,Xr=new U,Zr=new U,Qr=new U,$r=new U,ei=new U,ti=new U,J=class extends cn{constructor(e=new pr,t=new q){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){$r.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Qr.fromBufferAttribute(s,e),a?$r.addScaledVector(Qr,r):$r.addScaledVector(Qr.sub(t),r))}t.add($r)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(i),Kr.copy(e.ray).recast(e.near),qr.containsPoint(Kr.origin)===!1&&(Kr.intersectSphere(qr,Jr)===null||Kr.origin.distanceToSquared(Jr)>(e.far-e.near)**2)||(Gr.copy(i).invert(),Kr.copy(e.ray).applyMatrix4(Gr),(n.boundingBox===null||Kr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Kr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ri(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ri(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ri(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ri(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ni(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ti.copy(s),ti.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ti);return l<n.near||l>n.far?null:{distance:l,point:ti.clone(),object:e}}function ri(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Yr),e.getVertexPosition(c,Xr),e.getVertexPosition(l,Zr);let u=ni(e,t,n,r,Yr,Xr,Zr,ei);if(u){let e=new U;Nn.getBarycoord(ei,Yr,Xr,Zr,e),i&&(u.uv=Nn.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=Nn.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=Nn.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};Nn.getNormal(Yr,Xr,Zr,t.normal),u.face=t,u.barycoord=e}return u}var ii=class extends Ot{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ai=class extends Qn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oi=new Pt,si=new Pt,ci=[],li=new Pn,ui=new Pt,di=new J,fi=new ar,pi=class extends J{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ui)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oi),li.copy(e.boundingBox).applyMatrix4(oi),this.boundingBox.union(li)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ar),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oi),fi.copy(e.boundingSphere).applyMatrix4(oi),this.boundingSphere.union(fi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(di.geometry=this.geometry,di.material=this.material,di.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fi.copy(this.boundingSphere),fi.applyMatrix4(n),e.ray.intersectsSphere(fi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,oi),si.multiplyMatrices(n,oi),di.matrixWorld=si,di.raycast(e,ci);for(let e=0,n=ci.length;e<n;e++){let n=ci[e];n.instanceId=i,n.object=this,t.push(n)}ci.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ii(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},mi=new ar,hi=new H(.5,.5),gi=new U,_i=class{constructor(e=new xr,t=new xr,n=new xr,r=new xr,i=new xr,a=new xr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=We,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(e){return mi.center.set(0,0,0),mi.radius=.7071067811865476+hi.distanceTo(e.center),mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(gi.x=r.normal.x>0?e.max.x:e.min.x,gi.y=r.normal.y>0?e.max.y:e.min.y,gi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(gi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vi=new Pt,yi=class e{constructor(){this.coordinateSystem=We,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];vi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new _i),n[e].setFromProjectionMatrix(vi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new _i),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},bi=class extends Cr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xi=new U,Si=new U,Ci=new Pt,wi=new Wr,Ti=new ar,Ei=new U,Di=new U,Oi=class extends cn{constructor(e=new pr,t=new bi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)xi.fromBufferAttribute(t,e-1),Si.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=xi.distanceTo(Si);e.setAttribute(`lineDistance`,new tr(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ti.copy(n.boundingSphere),Ti.applyMatrix4(r),Ti.radius+=i,e.ray.intersectsSphere(Ti)===!1)return;Ci.copy(r).invert(),wi.copy(e.ray).applyMatrix4(Ci);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ki(this,e,wi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ki(this,e,wi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ki(this,e,wi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ki(this,e,wi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ki(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(xi.fromBufferAttribute(s,i),Si.fromBufferAttribute(s,a),n.distanceSqToSegment(xi,Si,Ei,Di)>r)return;Ei.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ei);if(!(c<t.near||c>t.far))return{distance:c,point:Di.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Ai=class extends Oi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},ji=class extends Cr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mi=new Pt,Ni=new Wr,Pi=new ar,Fi=new U,Ii=class extends cn{constructor(e=new pr,t=new ji){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pi.copy(n.boundingSphere),Pi.applyMatrix4(r),Pi.radius+=i,e.ray.intersectsSphere(Pi)===!1)return;Mi.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(Mi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Fi.fromBufferAttribute(l,n),Li(Fi,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Fi.fromBufferAttribute(l,a),Li(Fi,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Li(e,t,n,r,i,a,o){let s=Ni.distanceSqToPoint(e);if(s<n){let n=new U;Ni.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ri=class extends Ot{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zi=class extends Ot{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bi=class extends Ot{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Vi=class extends Bi{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Hi=class extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ui=class e extends pr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new tr(c,3)),this.setAttribute(`normal`,new tr(l,3)),this.setAttribute(`uv`,new tr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Wi=class e extends pr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new U,g=new U;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new tr(o,3)),this.setAttribute(`normal`,new tr(s,3)),this.setAttribute(`uv`,new tr(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Gi=class e extends pr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new tr(a,3)),this.setAttribute(`normal`,new tr(o,3)),this.setAttribute(`uv`,new tr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ki=class e extends pr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new tr(u,3)),this.setAttribute(`normal`,new tr(d,3)),this.setAttribute(`uv`,new tr(f,2));function _(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qi=class e extends Ki{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ji=class e extends pr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new tr(i,3)),this.setAttribute(`normal`,new tr(i.slice(),3)),this.setAttribute(`uv`,new tr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Yi=class e extends Ji{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Xi=class e extends Ji{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Zi=class e extends pr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new tr(p,3)),this.setAttribute(`normal`,new tr(m,3)),this.setAttribute(`uv`,new tr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Qi=class e extends pr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new tr(s,3)),this.setAttribute(`normal`,new tr(c,3)),this.setAttribute(`uv`,new tr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},$i=class e extends pr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new tr(p,3)),this.setAttribute(`normal`,new tr(m,3)),this.setAttribute(`uv`,new tr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ea=class e extends pr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new tr(c,3)),this.setAttribute(`normal`,new tr(l,3)),this.setAttribute(`uv`,new tr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ta(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ra(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ra(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function na(e){let t={};for(let n=0;n<e.length;n++){let r=ta(e[n]);for(let e in r)t[e]=r[e]}return t}function ra(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ia(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function aa(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:G.workingColorSpace}var oa={clone:ta,merge:na},sa=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ca=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,la=class extends Cr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sa,this.fragmentShader=ca,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ta(e.uniforms),this.uniformsGroups=ia(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new kt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Pt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ua=class extends la{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},da=class extends Cr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fa=class extends Cr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wt,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pa=class extends Cr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Re,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ma=class extends Cr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ha(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ga(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var _a=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},va=class extends _a{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ie,endingEnd:Ie}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Le:i=e,o=2*t-n;break;case I:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Le:a=e,s=2*n-t;break;case I:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ya=class extends _a{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ba=class extends _a{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},xa=class extends _a{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=wa(n,t,g,y,r);i[p]=Sa(x,o,_,b,m)}return i}};function Sa(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ca(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function wa(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Sa(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ca(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ta=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ha(t,this.TimeBufferType),this.values=ha(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ha(e.times,Array),values:ha(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ga(e.settings)&&(n.settings={inTangents:ha(e.settings.inTangents,Array),outTangents:ha(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ne:t=this.InterpolantFactoryMethodDiscrete;break;case Pe:t=this.InterpolantFactoryMethodLinear;break;case F:t=this.InterpolantFactoryMethodSmooth;break;case Fe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ne;case this.InterpolantFactoryMethodLinear:return Pe;case this.InterpolantFactoryMethodSmooth:return F;case this.InterpolantFactoryMethodBezier:return Fe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ga(this.settings)&&(Ea(this.settings.inTangents,e),Ea(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ga(this.settings)&&(Da(this.settings.inTangents,e),Da(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ke(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===F,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ga(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ea(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Da(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ta.prototype.ValueTypeName=``,Ta.prototype.TimeBufferType=Float32Array,Ta.prototype.ValueBufferType=Float32Array,Ta.prototype.DefaultInterpolation=Pe;var Oa=class extends Ta{constructor(e,t,n){super(e,t,n)}};Oa.prototype.ValueTypeName=`bool`,Oa.prototype.ValueBufferType=Array,Oa.prototype.DefaultInterpolation=Ne,Oa.prototype.InterpolantFactoryMethodLinear=void 0,Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends Ta{constructor(e,t,n,r){super(e,t,n,r)}};ka.prototype.ValueTypeName=`color`;var Aa=class extends Ta{constructor(e,t,n,r){super(e,t,n,r)}};Aa.prototype.ValueTypeName=`number`;var ja=class extends _a{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ft.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ma=class extends Ta{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ja(this.times,this.values,this.getValueSize(),e)}};Ma.prototype.ValueTypeName=`quaternion`,Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends Ta{constructor(e,t,n){super(e,t,n)}};Na.prototype.ValueTypeName=`string`,Na.prototype.ValueBufferType=Array,Na.prototype.DefaultInterpolation=Ne,Na.prototype.InterpolantFactoryMethodLinear=void 0,Na.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends Ta{constructor(e,t,n,r){super(e,t,n,r)}};Pa.prototype.ValueTypeName=`vector`;var Fa=class extends cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ia=class extends Fa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},La=new Pt,Ra=new U,za=new U,Ba=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _i,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ra.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ra),za.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(za),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){La.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(La,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(La)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Va=new U,Ha=new ft,Ua=new U,Wa=class extends cn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=We,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Va,Ha,Ua),Ua.x===1&&Ua.y===1&&Ua.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ha,Ua.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Va,Ha,Ua),Ua.x===1&&Ua.y===1&&Ua.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ha,Ua.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ga=new U,Ka=new H,qa=new H,Ja=class extends Wa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=it*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return it*2*Math.atan(Math.tan(rt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ga.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ga.x,Ga.y).multiplyScalar(-e/Ga.z),Ga.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ga.x,Ga.y).multiplyScalar(-e/Ga.z)}getViewSize(e,t){return this.getViewBounds(e,Ka,qa),t.subVectors(qa,Ka)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ya=class extends Ba{constructor(){super(new Ja(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=it*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Xa=class extends Fa{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Ya}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Za=class extends Ba{constructor(){super(new Ja(90,1,.5,500)),this.isPointLightShadow=!0}},Qa=class extends Fa{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Za}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},$a=class extends Wa{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eo=class extends Ba{constructor(){super(new $a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},to=class extends Fa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new eo}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},no=class extends Fa{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},ro=-90,io=1,ao=class extends cn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ja(ro,io,e,t);r.layers=this.layers,this.add(r);let i=new Ja(ro,io,e,t);i.layers=this.layers,this.add(i);let a=new Ja(ro,io,e,t);a.layers=this.layers,this.add(a);let o=new Ja(ro,io,e,t);o.layers=this.layers,this.add(o);let s=new Ja(ro,io,e,t);s.layers=this.layers,this.add(s);let c=new Ja(ro,io,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},oo=class extends Ja{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},so=`\\[\\]\\.:\\/`,co=RegExp(`[\\[\\]\\.:\\/]`,`g`),lo=`[^\\[\\]\\.:\\/]`,uo=`[^`+so.replace(`\\.`,``)+`]`,fo=`((?:WC+[\\/:])*)`.replace(`WC`,lo),po=`(WCOD+)?`.replace(`WCOD`,uo),mo=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,lo),ho=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,lo),go=RegExp(`^`+fo+po+mo+ho+`$`),_o=[`material`,`materials`,`bones`,`map`],vo=class{constructor(e,t,n){let r=n||yo.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yo=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(co,``)}static parseTrackName(e){let t=go.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_o.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yo.Composite=vo,yo.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},yo.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},yo.prototype.GetterByBindingType=[yo.prototype._getValue_direct,yo.prototype._getValue_array,yo.prototype._getValue_arrayElement,yo.prototype._getValue_toArray],yo.prototype.SetterByBindingTypeAndVersioning=[[yo.prototype._setValue_direct,yo.prototype._setValue_direct_setNeedsUpdate,yo.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yo.prototype._setValue_array,yo.prototype._setValue_array_setNeedsUpdate,yo.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yo.prototype._setValue_arrayElement,yo.prototype._setValue_arrayElement_setNeedsUpdate,yo.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yo.prototype._setValue_fromArray,yo.prototype._setValue_fromArray_setNeedsUpdate,yo.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function bo(e,t,n,r){let i=xo(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case N:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case ue:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ke:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*8;case je:case Me:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function xo(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function So(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Co(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},X={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},wo={basic:{uniforms:na([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:na([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:na([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:na([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:na([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new K(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:na([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:na([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:na([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:na([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:na([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:na([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:na([X.common,X.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:na([X.lights,X.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};wo.physical={uniforms:na([wo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var To={r:0,b:0,g:0},Eo=new Pt,Do=new W;Do.set(-1,0,0,0,1,0,0,0,1);function Oo(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new J(new Ui(1,1,1),new la({name:`BackgroundCubeMaterial`,uniforms:ta(wo.backgroundCube.uniforms),vertexShader:wo.backgroundCube.vertexShader,fragmentShader:wo.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Eo.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Do),l.material.toneMapped=G.getTransfer(i.colorSpace)!==Be,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new J(new Zi(2,2),new la({name:`BackgroundMaterial`,uniforms:ta(wo.background.uniforms),vertexShader:wo.background.vertexShader,fragmentShader:wo.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=G.getTransfer(i.colorSpace)!==Be,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(To,aa(e)),n.buffers.color.setClear(To.r,To.g,To.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function ko(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Ao(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function jo(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(z(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Mo(e){let t=this,n=null,r=0,i=!1,a=!1,o=new xr,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var No=class extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ri(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ui(5,5,5),i=new la({name:`CubemapFromEquirect`,uniforms:ta(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new J(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new ao(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Po=256,Fo=3,Io=20,Lo=256,Ro=16,zo=3,Bo=new U,Vo=new K,Ho=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ao(1,10,null),this._boxMesh=new J(new Ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Bo}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Vo));let h=new ao(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Po,ct(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Po:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Uo(e,!1,!1),n=Math.log2(e)-Fo;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Uo(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yo()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jo()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Go(),this._integrationMaterial=Ko());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Ro);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-zo)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Lo*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=qo());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Uo(e,t,n){return new No(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:L,depthBuffer:n})}function Wo(e,t,n){return new la({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Go(){return Wo(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Lo}u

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
	`)}function Ko(){return Wo(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ro}},`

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
	`)}function qo(){return Wo(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Io}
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
	`)}function Jo(){return Wo(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Yo(){return Wo(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Xo(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new No(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Ho(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Ho(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Zo(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Qe(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Qo(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?er:$n)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function $o(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function es(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function ts(e,t,n){let r=new WeakMap,i=new kt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Mt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new H(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function ns(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var rs={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function is(e,t,n,r,i,a){let o=new jt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new pr;u.setAttribute(`position`,new tr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new tr([0,2,0,0,2,0],2));let d=new ua({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new J(u,d),p=new $a(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new jt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new jt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Bi(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},G.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=rs[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var as=new Ot,os=new Bi(1,1),ss=new Vi(1),cs=new Mt,ls=new Nt,us=new Ri,ds=[],fs=[],ps=new Float32Array(16),ms=new Float32Array(9),hs=new Float32Array(4);function gs(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ds[i];if(a===void 0&&(a=new Float32Array(i),ds[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function _s(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function vs(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ys(e,t){let n=fs[t];n===void 0&&(n=new Int32Array(t),fs[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function bs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function xs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_s(n,t))return;e.uniform2fv(this.addr,t),vs(n,t)}}function Ss(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(_s(n,t))return;e.uniform3fv(this.addr,t),vs(n,t)}}function Cs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_s(n,t))return;e.uniform4fv(this.addr,t),vs(n,t)}}function ws(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_s(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),vs(n,t)}else{if(_s(n,r))return;hs.set(r),e.uniformMatrix2fv(this.addr,!1,hs),vs(n,r)}}function Ts(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_s(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),vs(n,t)}else{if(_s(n,r))return;ms.set(r),e.uniformMatrix3fv(this.addr,!1,ms),vs(n,r)}}function Es(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_s(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),vs(n,t)}else{if(_s(n,r))return;ps.set(r),e.uniformMatrix4fv(this.addr,!1,ps),vs(n,r)}}function Ds(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Os(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_s(n,t))return;e.uniform2iv(this.addr,t),vs(n,t)}}function ks(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_s(n,t))return;e.uniform3iv(this.addr,t),vs(n,t)}}function As(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_s(n,t))return;e.uniform4iv(this.addr,t),vs(n,t)}}function js(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ms(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_s(n,t))return;e.uniform2uiv(this.addr,t),vs(n,t)}}function Ns(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_s(n,t))return;e.uniform3uiv(this.addr,t),vs(n,t)}}function Ps(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_s(n,t))return;e.uniform4uiv(this.addr,t),vs(n,t)}}function Fs(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Is(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Fs(os):as,n.setTexture2D(t||a,i)}function Ls(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ls,i)}function Rs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Fs(ss):us,n.setTextureCube(t||a,i)}function zs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||cs,i)}function Bs(e){switch(e){case 5126:return bs;case 35664:return xs;case 35665:return Ss;case 35666:return Cs;case 35674:return ws;case 35675:return Ts;case 35676:return Es;case 5124:case 35670:return Ds;case 35667:case 35671:return Os;case 35668:case 35672:return ks;case 35669:case 35673:return As;case 5125:return js;case 36294:return Ms;case 36295:return Ns;case 36296:return Ps;case 35678:case 36198:case 36298:case 36306:case 35682:return Is;case 35679:case 36299:case 36307:return Ls;case 35680:case 36300:case 36308:case 36293:return Rs;case 36289:case 36303:case 36311:case 36292:return zs}}function Vs(e,t){e.uniform1fv(this.addr,t)}function Hs(e,t){let n=gs(t,this.size,2);e.uniform2fv(this.addr,n)}function Us(e,t){let n=gs(t,this.size,3);e.uniform3fv(this.addr,n)}function Ws(e,t){let n=gs(t,this.size,4);e.uniform4fv(this.addr,n)}function Gs(e,t){let n=gs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ks(e,t){let n=gs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function qs(e,t){let n=gs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Js(e,t){e.uniform1iv(this.addr,t)}function Ys(e,t){e.uniform2iv(this.addr,t)}function Xs(e,t){e.uniform3iv(this.addr,t)}function Zs(e,t){e.uniform4iv(this.addr,t)}function Qs(e,t){e.uniform1uiv(this.addr,t)}function $s(e,t){e.uniform2uiv(this.addr,t)}function ec(e,t){e.uniform3uiv(this.addr,t)}function tc(e,t){e.uniform4uiv(this.addr,t)}function nc(e,t,n){let r=this.cache,i=t.length,a=ys(n,i);_s(r,a)||(e.uniform1iv(this.addr,a),vs(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Fs(os):as;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function rc(e,t,n){let r=this.cache,i=t.length,a=ys(n,i);_s(r,a)||(e.uniform1iv(this.addr,a),vs(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ls,a[e])}function ic(e,t,n){let r=this.cache,i=t.length,a=ys(n,i);_s(r,a)||(e.uniform1iv(this.addr,a),vs(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Fs(ss):us;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ac(e,t,n){let r=this.cache,i=t.length,a=ys(n,i);_s(r,a)||(e.uniform1iv(this.addr,a),vs(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||cs,a[e])}function oc(e){switch(e){case 5126:return Vs;case 35664:return Hs;case 35665:return Us;case 35666:return Ws;case 35674:return Gs;case 35675:return Ks;case 35676:return qs;case 5124:case 35670:return Js;case 35667:case 35671:return Ys;case 35668:case 35672:return Xs;case 35669:case 35673:return Zs;case 5125:return Qs;case 36294:return $s;case 36295:return ec;case 36296:return tc;case 35678:case 36198:case 36298:case 36306:case 35682:return nc;case 35679:case 36299:case 36307:return rc;case 35680:case 36300:case 36308:case 36293:return ic;case 36289:case 36303:case 36311:case 36292:return ac}}var sc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Bs(t.type)}},cc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=oc(t.type)}},lc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},uc=/(\w+)(\])?(\[|\.)?/g;function dc(e,t){e.seq.push(t),e.map[t.id]=t}function fc(e,t,n){let r=e.name,i=r.length;for(uc.lastIndex=0;;){let a=uc.exec(r),o=uc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){dc(n,l===void 0?new sc(s,e,t):new cc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new lc(s),dc(n,e)),n=e}}}var pc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);fc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function mc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var hc=37297,gc=0;function _c(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var vc=new W;function yc(e){G._getMatrix(vc,G.workingColorSpace,e);let t=`mat3( ${vc.elements.map(e=>e.toFixed(4))} )`;switch(G.getTransfer(e)){case R:return[t,`LinearTransferOETF`];case Be:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function bc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+_c(e.getShaderSource(t),r)}return i}function xc(e,t){let n=yc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Sc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Cc(e,t){let n=Sc[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var wc=new U;function Tc(){return G.getLuminanceCoefficients(wc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${wc.x.toFixed(4)}, ${wc.y.toFixed(4)}, ${wc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ec(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(kc).join(`
`)}function Dc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Oc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function kc(e){return e!==``}function Ac(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mc=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(e){return e.replace(Mc,Pc)}function Pc(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Nc(n)}var Fc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ic(e){return e.replace(Fc,Lc)}function Lc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Rc(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var zc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Bc(e){return zc[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Vc={302:`ENVMAP_MODE_REFRACTION`};function Hc(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Vc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Uc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Wc(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Uc[e.combine]||`ENVMAP_BLENDING_NONE`}function Gc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Bc(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Hc(n),d=Wc(n),f=Ec(n),p=Dc(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(kc).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(kc).join(`
`),g.length>0&&(g+=`
`)):(h=[Rc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(kc).join(`
`),g=[Rc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:Cc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,xc(`linearToOutputTexel`,n.outputColorSpace),Tc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(kc).join(`
`)),o=Nc(o),o=Ac(o,n),o=jc(o,n),s=Nc(s),s=Ac(s,n),s=jc(s,n),o=Ic(o),s=Ic(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=mc(i,i.VERTEX_SHADER,v),x=mc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=bc(i,b,`vertex`),n=bc(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new pc(i,m),w=Oc(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,hc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=gc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Kc=0,qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jc(e),t.set(e,n)),n}},Jc=class{constructor(e){this.id=Kc++,this.code=e,this.usedTimes=0}};function Yc(e){return e===1030||e===37490||e===36285}function Xc(e,t,n,r,i,a){let o=new Gt,s=new qc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=wo[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,ne=!!i.matcap,N=!!b,re=N&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,P=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,De=_e&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,ke=!!i.specularColorMap,Ae=!!i.specularIntensityMap,je=ve&&!!i.transmissionMap,Me=ve&&!!i.thicknessMap,Ne=!!i.gradientMap,Pe=!!i.alphaMap,F=i.alphaTest>0,Fe=!!i.alphaHash,Ie=!!i.extensions,Le=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Le=e.toneMapping);let I=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Re={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:G.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:re,envMapMaxLod:re?I.length-1:null,envMapSize:re?I[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&Yc(i.normalMap.format),metalnessMap:P,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:ke,specularIntensityMap:Ae,transmission:ve,transmissionMap:je,thicknessMap:Me,gradientMap:Ne,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Pe,alphaTest:F,alphaHash:Fe,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:P&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:Oe&&p(i.specularMap.channel),specularColorMapUv:ke&&p(i.specularColorMap.channel),specularIntensityMapUv:Ae&&p(i.specularIntensityMap.channel),transmissionMapUv:je&&p(i.transmissionMap.channel),thicknessMapUv:Me&&p(i.thicknessMap.channel),alphaMapUv:Pe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Pe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&G.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&G.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ie&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ie&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=wo[t];n=oa.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Gc(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Zc(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Qc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function $c(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function el(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Qc),r.length>1&&r.sort(t||$c),i.length>1&&i.sort(t||$c)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function tl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new el,e.set(t,[i])):n>=r.length?(i=new el,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function nl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new K};break;case`SpotLight`:n={position:new U,direction:new U,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function rl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var il=0;function al(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ol(e){let t=new nl,n=rl(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new Pt,o=new Pt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(al);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=il++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function sl(e){let t=new ol(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function cl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new sl(e),t.set(n,[a])):r>=i.length?(a=new sl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var ll=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ul=`uniform sampler2D shadow_pass;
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
}`,dl=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],fl=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],pl=new Pt,ml=new U,hl=new U;function gl(e,t,n){let i=new _i,a=new H,s=new H,c=new kt,l=new pa,u=new ma,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new la({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:ll,fragmentShader:ul}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new pr;y.setAttribute(`position`,new Qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new J(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){z(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new jt(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Bi(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new No(a.x),p.map.depthTexture=new Vi(a.x,m)):(p.map=new jt(a.x,a.y),p.map.depthTexture=new Bi(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ml.setFromMatrixPosition(d.matrixWorld),e.position.copy(ml),hl.copy(e.position),hl.add(dl[t]),e.up.copy(fl[t]),e.lookAt(hl),e.updateMatrixWorld(),n.makeTranslation(-ml.x,-ml.y,-ml.z),pl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(pl,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new jt(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function _l(e,t){function n(){let t=!1,n=new kt,r=null,i=new kt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=et[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new K(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,M=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),te=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(ne)[1]),te=M>=1);let N=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new kt().fromArray(ie),se=new kt().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),P(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),P(e.CULL_FACE),ge(0);function P(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(P(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):P(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?ue(e.CULL_FACE):(P(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==k&&(te&&e.lineWidth(t),k=t)}function xe(t,n,r){t?(P(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?P(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+j-1),N!==t&&(e.activeTexture(t),N=t)}function we(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+j-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function F(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Le(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function I(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Re(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function ze(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function L(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new K(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:P,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Pe,texImage3D:F,pixelStorei:Ie,getParameter:Fe,updateUBOMapping:Re,uniformBlockBinding:ze,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Le,viewport:I,reset:L}}function vl(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new H,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):qe(`canvas`)}function O(e,t,n){let r=1,i=je(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?R:G.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),le(e)}function se(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ce(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ce(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function le(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ae(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let P=0;function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(e,t){let n=f.get(e);if(e.isVideoTexture&&ke(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{be(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function fe(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?xe(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let pe={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},me={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},he={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function ge(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,pe[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,pe[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,pe[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,me[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,me[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,he[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function _e(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re),ne(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=ue(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ce(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ve(r.start,t.width,4),c=ve(n.start,t.width,4);r.start<=o+1&&s===c&&ve(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function be(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=_e(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=G.getPrimaries(G.workingColorSpace),n=t.colorSpace===``?null:G.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=Ae(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);ge(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=M(t,e);if(t.isDepthTexture)u=te(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&ye(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=bo(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=bo(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=je(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=je(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function xe(e,t,n){if(t.image.length!==6)return;let r=_e(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=G.getPrimaries(G.workingColorSpace),o=t.colorSpace===``?null:G.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Ae(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h);ge(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=je(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Oe(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,De(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Ce(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Oe(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,De(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,De(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);Oe(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,De(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,De(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function we(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?fe(t.depthTexture,0):de(t.depthTexture,0);let o=i.__webglTexture,s=De(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Oe(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)Oe(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)we(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?we(t.__webglFramebuffer[0],e,0):we(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Ce(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Ce(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Ee=[];function De(e){return Math.min(p.maxSamples,e.samples)}function Oe(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function ke(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Ae(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(G.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function je(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=P;return e>=p.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=de,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?be(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?be(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=fe,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&Se(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Te(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ie),ne(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Oe(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=De(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Ce(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),ge(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Se(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),ge(o,r),Se(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),ge(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Se(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Te(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(Oe(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Ee.length=0,Ee.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Ee.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Ee))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Oe,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function yl(e,t){function n(n,r=``){let i,a=G.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var bl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xl=`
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

}`,Sl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Hi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new la({vertexShader:bl,fragmentShader:xl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new J(new Zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cl=class extends tt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new Sl,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new H,k=null,A=null,ee=new Ja;ee.viewport=new kt;let j=new Ja;j.viewport=new kt;let te=[ee,j],M=new oo,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new dn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new dn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new dn,C[e]=t),t.getHandSpace()};function re(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new jt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Bi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new jt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=it*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ce=null;function le(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new Ja,o.layers.enable(n),o.viewport=new kt,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Hi,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let P=new So;P.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},wl=new Pt,Tl=new W;Tl.set(-1,0,0,0,1,0,0,0,1);function El(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,aa(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(wl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Tl),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Dl(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Ol=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),kl=null;function Al(){return kl===null&&(kl=new ii(Ol,16,16,k,g),kl.name=`DFG_LUT`,kl.minFilter=o,kl.magFilter=o,kl.wrapS=t,kl.wrapT=t,kl.generateMipmaps=!1,kl.needsUpdate=!0),kl}var jl=class{constructor(e={}){let{canvas:t=Je(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,te=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=ze;let ce=0,le=0,P=null,ue=-1,de=null,fe=new kt,pe=new kt,me=null,he=new K(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new kt(0,0,_e,ve),Ce=new kt(0,0,_e,ve),we=!1,Te=new _i,Ee=new yi,De=!1,Oe=!1,ke=new Pt,Ae=new U,je=new kt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Pe(){return P===null?ye:1}let F=n;function Fe(e,n){return t.getContext(e,n)}let Ie,Le,I,Re,L,R,Be,Ve,He,Ue,Ge,Ke,qe,Ye,Ze,Qe,et,tt,nt,rt,it,at,V;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ct,!1),t.addEventListener(`webglcontextrestored`,lt,!1),t.addEventListener(`webglcontextcreationerror`,ut,!1),F===null){let t=`webgl2`;if(F=Fe(t,e),F===null)throw Fe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ot()}catch(e){throw t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),B(`WebGLRenderer: `+e.message),e}function ot(){Ie=new Zo(F),Ie.init(),it=new yl(F,Ie),Le=new jo(F,Ie,e,it),I=new _l(F,Ie),Le.reversedDepthBuffer&&h&&I.buffers.depth.setReversed(!0),ae=F.createFramebuffer(),oe=F.createFramebuffer(),se=F.createFramebuffer(),Re=new es(F),L=new Zc,R=new vl(F,Ie,I,L,Le,it,Re),Be=new Xo(N),Ve=new Co(F),at=new ko(F,Ve),He=new Qo(F,Ve,Re,at),Ue=new ns(F,He,Ve,at,Re),tt=new ts(F,Le,R),Ze=new Mo(L),Ge=new Xc(N,Be,Ie,Le,at,Ze),Ke=new El(N,L),qe=new tl,Ye=new cl(Ie),et=new Oo(N,Be,I,Ue,x,s),Qe=new gl(N,Ue,Le),V=new Dl(F,Re,Le,I),nt=new Ao(F,Ie,Re),rt=new $o(F,Ie,Re),Re.programs=Ge.programs,N.capabilities=Le,N.extensions=Ie,N.properties=L,N.renderLists=qe,N.shadowMap=Qe,N.state=I,N.info=Re}S!==1009&&(ne=new is(S,t.width,t.height,o,r,i));let st=new Cl(N,F);this.xr=st,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){st.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(Pe()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=C.has(t)}if(e){let e=P.texture.type,t=w.has(e),n=et.getClearColor(),r=et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,F.clearBufferuiv(F.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferiv(F.COLOR,0,E))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),et.dispose(),qe.dispose(),Ye.dispose(),R.dispose(),L.dispose(),Be.dispose(),Ue.dispose(),He.dispose(),at.dispose(),V.dispose(),Ge.dispose(),st.dispose(),st.removeEventListener(`sessionstart`,ht),st.removeEventListener(`sessionend`,gt),_t.stop()};function ct(e){e.preventDefault(),Xe(`WebGLRenderer: Context Lost.`),re=!0}function lt(){Xe(`WebGLRenderer: Context Restored.`),re=!1;let e=Re.autoReset,t=Qe.enabled,n=Qe.autoUpdate,r=Qe.needsUpdate,i=Qe.type;ot(),Re.autoReset=e,Qe.enabled=t,Qe.autoUpdate=n,Qe.needsUpdate=r,Qe.type=i}function ut(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dt(e){let t=e.target;t.removeEventListener(`dispose`,dt),H(t)}function H(e){ft(e),L.remove(e)}function ft(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){Ge.releaseProgram(e)}),e.isShaderMaterial&&Ge.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ot(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=He.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;at.setup(i,r,s,n,c);let h,g=nt;if(c!==null&&(h=Ve.get(c),g=rt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Pe()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Pe()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Ie.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ve.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pt(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),De===!0&&Ze.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wt(e,t,r),e.side=0,e.needsUpdate=!0,wt(e,t,r),e.side=2):wt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),j=Ye.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),ie!==null&&ie.updateLights(j.state.lightsArray),Oe=this.localClippingEnabled,De=Ze.init(this.clippingPlanes,Oe),De===!0&&Ze.setGlobalState(this.clippingPlanes,t),ie!==null&&Qe.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pt(o,n,t,e),r.add(o)}else pt(i,n,t,e),r.add(i)}}),j=M.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ie.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mt=null;function W(e){mt&&mt(e)}function ht(){_t.stop()}function gt(){_t.start()}let _t=new So;_t.setAnimationLoop(W),typeof self<`u`&&_t.setContext(self),this.setAnimationLoop=function(e){mt=e,st.setAnimationLoop(e),e===null?_t.stop():_t.start()},st.addEventListener(`sessionstart`,ht),st.addEventListener(`sessionend`,gt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=st.enabled===!0&&st.isPresenting===!0,r=ne!==null&&(P===null||n)&&ne.begin(N,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(t),t=st.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,P),j=Ye.get(e,M.length),j.init(t),j.state.textureUnits=R.getTextureUnits(),M.push(j),ke.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(ke,We,t.reversedDepth),Oe=this.localClippingEnabled,De=Ze.init(this.clippingPlanes,Oe),k=qe.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&vt(e,t,-1/0,N.sortObjects)}vt(e,t,0,N.sortObjects),k.finish(),ie!==null&&ie.updateLights(j.state.lightsArray),N.sortObjects===!0&&k.sort(be,xe),Ne=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Ne&&et.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),De===!0&&Ze.beginShadows();let i=j.state.shadowsArray;if(Qe.render(i,e,t),De===!0&&Ze.endShadows(),(r&&ne.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bt(n,r,e,i[t]);Ne&&et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yt(k,e,n,n.viewport)}}else r.length>0&&bt(n,r,e,t),Ne&&et.render(e),yt(k,e,t)}P!==null&&le===0&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),at.resetDefaultState(),ue=-1,de=null,M.pop(),M.length>0?(j=M[M.length-1],R.setTextureUnits(j.state.textureUnits),De===!0&&Ze.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,ie!==null&&ie.renderEnd()};function vt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&je.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ke);let i=Ue.update(e),a=e.material;a.visible&&k.push(e,i,a,n,je.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ue.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),je.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),je.copy(e.boundingSphere.center)),je.applyMatrix4(e.matrixWorld).applyMatrix4(ke)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,je.z,s,t)}}else a.visible&&k.push(e,i,a,n,je.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vt(i[e],t,n,r)}function yt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),De===!0&&Ze.setGlobalState(N.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&xt(i,t,n),a.length>0&&xt(a,t,n),o.length>0&&xt(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function bt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Ie.has(`EXT_color_buffer_half_float`)||Ie.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new jt(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Le.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:G.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(he),ge=N.getClearAlpha(),ge<1&&N.setClearColor(0xffffff,.5),N.clear(),Ne&&et.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),De===!0&&Ze.setGlobalState(N.clippingPlanes,r),xt(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),Ie.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,St(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(he,ge),p!==void 0&&(r.viewport=p),N.toneMapping=f}function xt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&St(o,t,n,s,l,c)}}function St(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Ct(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wt(e,t,n){t.isScene!==!0&&(t=Me);let r=L.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=Ge.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=Ge.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Be.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Dt(e,s),d}else s.uniforms=Ge.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=Ge.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ze.uniform),Dt(e,s),r.needsLights=Mt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Ct(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tt(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Et(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=pc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Dt(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ot(e,t,n,r,i){t.isScene!==!0&&(t=Me),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?N.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:G.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Be.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=j.state.lights;if(De===!0&&(Oe===!0||e!==de)){let t=e===de&&r.id===ue;Ze.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ze.numPlanes||v.numIntersection!==Ze.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Ct(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Tt(r,t,i,s,h):wt(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(I.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ue&&(ue=r.id,w=!0),C||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(F,`projectionMatrix`,e.projectionMatrix),E.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(F,Ae.setFromMatrixPosition(e.matrixWorld)),Le.logarithmicDepthBuffer&&E.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(F,`sunShadowMap`,y.state.sunShadowMap,R),y.state.directionalShadowMap.length>0&&E.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,R),y.state.spotShadowMap.length>0&&E.setValue(F,`spotShadowMap`,y.state.spotShadowMap,R),y.state.pointShadowMap.length>0&&E.setValue(F,`pointShadowMap`,y.state.pointShadowMap,R)),i.isSkinnedMesh){E.setOptional(F,i,`bindMatrix`),E.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(E.setOptional(F,i,`batchingTexture`),E.setValue(F,`batchingTexture`,i._matricesTexture,R),E.setOptional(F,i,`batchingIdTexture`),E.setValue(F,`batchingIdTexture`,i._indirectTexture,R),E.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&tt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Al()),w){if(E.setValue(F,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&At(O,T),a&&r.fog===!0&&Ke.refreshFogUniforms(O,a),Ke.refreshMaterialUniforms(O,r,ye,ve,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}pc.upload(F,Et(v),O,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(pc.upload(F,Et(v),O,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(F,`center`,i.center),E.setValue(F,`modelViewMatrix`,i.modelViewMatrix),E.setValue(F,`normalMatrix`,i.normalMatrix),E.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];V.update(n,S),V.bind(n,S)}}return S}function At(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Mt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).floor(),pe.copy(Ce).multiplyScalar(ye).floor(),me=we;if(n!==0&&(r=ae),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function Nt(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Le.textureFormatReadable(e.format),t.__typeReadable=Le.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=Nt(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,it.convert(c),it.convert(l),a)}finally{let e=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=Nt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,it.convert(l),it.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await $e(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=it.convert(t.format),_=it.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,oe),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ce=0,le=0,P=null,I.reset(),at.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return We}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=G._getDrawingBufferColorSpace(e),t.unpackColorSpace=G._getUnpackColorSpace()}},Ml=class extends yn{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new Ui;e.deleteAttribute(`uv`);let t=new da({side:1}),n=new da,r=new Qa(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new J(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new pi(e,n,6),o=new cn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new J(e,Nl(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new J(e,Nl(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new J(e,Nl(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new J(e,Nl(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new J(e,Nl(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new J(e,Nl(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Nl(e){return new fa({color:0,emissive:0xffffff,emissiveIntensity:e})}var Pl={forward:`前進`,back:`後退`,left:`左移動`,right:`右移動`,jump:`ジャンプ / 乗り越え / 降下`,crouch:`しゃがみ / スライド`,sprint:`スプリント`,fire:`射撃`,ads:`ADS(照準)`,reload:`リロード`,weapon1:`武器1`,weapon2:`武器2`,interact:`拾う / 開ける / 蘇生`,ability:`アクティブ能力`,ultimate:`アルティメット`,ping:`ピン`,inventory:`インベントリ`,map:`マップ`,autoHeal:`おまかせ回復`,heal1:`パッチ`,heal2:`メディキット`,heal3:`シールドセル`,heal4:`シールドバッテリー`},Fl=[`forward`,`back`,`left`,`right`,`jump`,`crouch`,`sprint`,`fire`,`ads`,`reload`,`weapon1`,`weapon2`,`interact`,`ability`,`ultimate`,`ping`,`inventory`,`map`,`autoHeal`,`heal1`,`heal2`,`heal3`,`heal4`],Il=[`forward`,`back`,`left`,`right`,`jump`,`fire`,`interact`,`crouch`,`reload`],Ll={forward:`KeyW`,back:`KeyS`,left:`KeyA`,right:`KeyD`,jump:`Space`,crouch:`KeyC`,sprint:`ShiftLeft`,fire:`Mouse0`,ads:`Mouse2`,reload:`KeyR`,weapon1:`Digit1`,weapon2:`Digit2`,interact:`KeyE`,ability:`KeyQ`,ultimate:`KeyZ`,ping:`Mouse1`,inventory:`Tab`,map:`KeyM`,autoHeal:`KeyH`,heal1:`Digit4`,heal2:`Digit5`,heal3:`Digit6`,heal4:`Digit7`},Rl=[`Escape`,`Backquote`,`F5`,`F11`,`F12`],zl={low:{resScale:.7,shadows:!1,particles:.4},medium:{resScale:1,shadows:!0,particles:.7},high:{resScale:1,shadows:!0,particles:1},ultra:{resScale:1.25,shadows:!0,particles:1}};function Bl(){return{mouseSens:1,adsSens:.8,invertY:!1,fov:90,bindings:{...Ll},master:.8,bgm:.5,sfx:.9,quality:`medium`,resScale:1,shadows:!0,particles:.7,cameraShake:.6,damageNumbers:!0,fovKick:.5}}function Vl(e,t,n){if(Rl.includes(n))return{ok:!1,message:`${n} は予約キーのため割り当てできません`};let r;for(let i of Fl)i!==t&&e.bindings[i]===n&&(r=i);return r&&(e.bindings[r]=e.bindings[t]),e.bindings[t]=n,{ok:!0,conflict:r,message:r?`「${Pl[r]}」と入れ替えました`:void 0}}function Hl(e){let t=Bl(),n={...t,...e??{},bindings:{...t.bindings,...e?.bindings??{}}},r=(e,t,n,r)=>typeof e==`number`&&isFinite(e)?Math.min(n,Math.max(t,e)):r;n.mouseSens=r(n.mouseSens,.2,3,t.mouseSens),n.adsSens=r(n.adsSens,.2,2,t.adsSens),n.fov=r(n.fov,70,110,t.fov),n.master=r(n.master,0,1,t.master),n.bgm=r(n.bgm,0,1,t.bgm),n.sfx=r(n.sfx,0,1,t.sfx),n.resScale=r(n.resScale,.5,1.5,t.resScale),n.particles=r(n.particles,0,1,t.particles),n.cameraShake=r(n.cameraShake,0,1,t.cameraShake),n.fovKick=r(n.fovKick,0,1,t.fovKick),[`low`,`medium`,`high`,`ultra`].includes(n.quality)||(n.quality=t.quality);let i=new Map;for(let e of Fl){let t=n.bindings[e];(typeof t!=`string`||Rl.includes(t))&&(t=``),t&&i.has(t)&&(t=``),n.bindings[e]=t,t&&i.set(t,e)}for(let e of Il)if(!n.bindings[e]){let t=Ll[e];if(!i.has(t))n.bindings[e]=t,i.set(t,e);else{let t=Object.values(Ll).find(e=>!i.has(e));t&&(n.bindings[e]=t,i.set(t,e))}}return n}function Ul(e){return Il.filter(t=>!e.bindings[t])}function Wl(e){return e?e.startsWith(`Mouse`)?[`左クリック`,`中クリック`,`右クリック`,`マウス4`,`マウス5`][+e.slice(5)]??e:e.startsWith(`Key`)?e.slice(3):e.startsWith(`Digit`)?e.slice(5):{Space:`Space`,ShiftLeft:`左Shift`,ShiftRight:`右Shift`,ControlLeft:`左Ctrl`,ControlRight:`右Ctrl`,Tab:`Tab`,AltLeft:`左Alt`,ArrowUp:`↑`,ArrowDown:`↓`,ArrowLeft:`←`,ArrowRight:`→`,WheelUp:`ホイール↑`,WheelDown:`ホイール↓`}[e]??e:`未設定`}var Gl=class{down=new Set;pressedFrame=new Set;releasedFrame=new Set;mouseDX=0;mouseDY=0;wheel=0;locked=!1;enabled=!1;uiKeys=!1;settings;onPause;onLockChange;onDevKey;onRawKey;canvas;constructor(e,t){this.canvas=e,this.settings=t,window.addEventListener(`keydown`,e=>this.onKey(e,!0),!0),window.addEventListener(`keyup`,e=>this.onKey(e,!1),!0),window.addEventListener(`mousedown`,e=>this.onMouse(e,!0),!0),window.addEventListener(`mouseup`,e=>this.onMouse(e,!1),!0),window.addEventListener(`mousemove`,e=>{(this.locked||this.enabled)&&(this.mouseDX+=e.movementX,this.mouseDY+=e.movementY)},!0),window.addEventListener(`wheel`,e=>{this.enabled&&(this.wheel+=Math.sign(e.deltaY))},{passive:!0,capture:!0}),window.addEventListener(`contextmenu`,e=>{this.enabled&&e.preventDefault()}),window.addEventListener(`blur`,()=>this.clear()),document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.clear()}),document.addEventListener(`pointerlockchange`,()=>{this.locked=document.pointerLockElement===this.canvas,this.locked||this.clear(),this.onLockChange?.(this.locked)})}clear(){this.down.clear(),this.pressedFrame.clear(),this.releasedFrame.clear()}requestLock(){try{let e=this.canvas.requestPointerLock();e&&typeof e.catch==`function`&&e.catch(()=>{})}catch{}}exitLock(){document.pointerLockElement&&document.exitPointerLock()}onKey(e,t){t&&e.code===`Backquote`?(this.onDevKey?.(),e.preventDefault()):this.onRawKey&&t&&this.onRawKey(e)?e.preventDefault():t&&e.code===`Escape`&&!e.repeat?this.onPause?.():this.enabled?(([`Tab`,`Space`,`F1`,`F3`].includes(e.code)||e.code.startsWith(`Arrow`))&&e.preventDefault(),t?(this.down.has(e.code)||this.pressedFrame.add(e.code),this.down.add(e.code)):this.down.delete(e.code)&&this.releasedFrame.add(e.code)):this.uiKeys&&t&&!e.repeat&&(e.code===this.settings.bindings.inventory||e.code===this.settings.bindings.map)&&(this.pressedFrame.add(e.code),e.preventDefault())}onMouse(e,t){if(!this.enabled)return;let n=`Mouse`+e.button;t?(!this.locked&&e.target===this.canvas&&this.requestLock(),this.down.has(n)||this.pressedFrame.add(n),this.down.add(n)):this.down.delete(n)&&this.releasedFrame.add(n)}isDown(e){let t=this.settings.bindings[e];return!!t&&this.down.has(t)}pressed(e){let t=this.settings.bindings[e];return!!t&&this.pressedFrame.has(t)}released(e){let t=this.settings.bindings[e];return!!t&&this.releasedFrame.has(t)}codeDown(e){return this.down.has(e)}endFrame(){this.pressedFrame.clear(),this.releasedFrame.clear(),this.mouseDX=0,this.mouseDY=0,this.wheel=0}inject(e,t){t?(this.down.has(e)||this.pressedFrame.add(e),this.down.add(e)):this.down.delete(e)&&this.releasedFrame.add(e)}get allActions(){return Fl}},Kl=class e{s;constructor(t=Date.now()){this.s=typeof t==`number`?t>>>0:e.hash(t),this.s===0&&(this.s=0x9e3779b9)}static hash(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619)>>>0;return t>>>0}next(){this.s=this.s+0x6d2b79f5>>>0;let e=this.s;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return Math.floor(this.range(e,t+1))}chance(e){return this.next()<e}pick(e){return e[Math.floor(this.next()*e.length)%e.length]}gauss(){let e=0,t=0;for(;e===0;)e=this.next();for(;t===0;)t=this.next();return Math.sqrt(-2*Math.log(e))*Math.cos(2*Math.PI*t)}shuffle(e){for(let t=e.length-1;t>0;t--){let n=Math.floor(this.next()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}weighted(e,t){let n=0;for(let r of e)n+=t(r);let r=this.next()*n;for(let n of e)if(r-=t(n),r<=0)return n;return e[e.length-1]}};new Kl(0xc0ffee);var ql=[{id:`mio`,name:`ミオ`,nameEn:`MIO`,role:`機動`,tagline:`風のリズムを刻む疾走者`,bio:`リフト外周部の配達員だった少女。崩れかけた橋を一本ずつ駆け抜けるうちに、足音で地形を読む感覚を身につけた。`,personality:`快活でせっかち。「止まったら負け」が口癖。`,age:`19`,difficulty:2,hp:100,speedMul:1,palette:{primary:2078409,secondary:1454666,accent:0xffe14a,skin:0xf2c9a0,glow:7010303},build:{height:1,shoulder:.9,torso:.9,legs:1.08,head:`round`,features:[`ponytail`,`headphones`]},passive:{name:`スライドリズム`,desc:`スライド開始速度が15%上昇。着地時の減速を受けない。`},active:{id:`dash`,name:`ブリンクダッシュ`,desc:`向いた方向へ約9mを一気に駆け抜ける。空中でも使用可。`,cooldown:14,duration:.25,color:`#6af7ff`,aiHint:`move`,icon:`»`},ult:{id:`lane`,name:`リズムレーン`,desc:`前方に加速レーンを14秒間展開。上を走る味方の移動速度が45%上昇。`,cooldown:100,duration:14,color:`#ffe14a`,aiHint:`move`,icon:`≫`}},{id:`garo`,name:`ガロ`,nameEn:`GARO`,role:`防衛`,tagline:`一歩も退かない鉄壁の守護者`,bio:`旧防衛軍の工兵。崩壊した港湾のバリケード構築を一人で担った。今は仲間を守るためだけに盾を構える。`,personality:`寡黙で面倒見がよい。冗談は苦手。`,age:`41`,difficulty:1,hp:100,speedMul:.97,palette:{primary:0xb8651b,secondary:2829109,accent:0xff9d3a,skin:0xb98660,glow:0xffa24a},build:{height:1.07,shoulder:1.35,torso:1.3,legs:.95,head:`helm`,features:[`shieldplates`,`pack`]},passive:{name:`不動の構え`,desc:`しゃがみ中は受けるダメージが15%減少。`},active:{id:`wall`,name:`リフレクトウォール`,desc:`前方に敵弾を遮るエネルギー壁を10秒間展開。味方の弾は通す。`,cooldown:22,duration:10,color:`#ffa24a`,aiHint:`defend`,icon:`▮`},ult:{id:`dome`,name:`フォートレスドーム`,desc:`半径9mのドームを18秒間設置。内部の味方は被ダメ35%減＋シールド回復。`,cooldown:110,duration:18,color:`#ffc27a`,aiHint:`defend`,icon:`◠`}},{id:`rin`,name:`リン`,nameEn:`RIN`,role:`索敵`,tagline:`音で世界を視る耳`,bio:`元・音響測量士。リフトの共鳴を解析し、壁の向こうの足音まで聞き分ける。チームの「目」であり「耳」。`,personality:`分析的でマイペース。ヘッドフォンを外すのは寝る時だけ。`,age:`24`,difficulty:2,hp:100,speedMul:1,palette:{primary:9067519,secondary:1973050,accent:4456373,skin:0xefd2c0,glow:0x9d7bff},build:{height:.98,shoulder:.95,torso:.95,legs:1,head:`visor`,features:[`antenna`,`headphones`]},passive:{name:`聴覚拡張`,desc:`40m以内の敵の発砲・走行音を方位マーカーで検知する。`},active:{id:`pulse`,name:`ソナーパルス`,desc:`半径45mの敵を壁越しに4秒間表示。味方にも共有される。`,cooldown:20,duration:4,color:`#9d7bff`,aiHint:`scout`,icon:`◎`},ult:{id:`drone`,name:`ハウリングドローン`,desc:`探査ドローンを前方に設置。25秒間、周囲30mの敵を継続スキャンする。`,cooldown:100,duration:25,color:`#43ffb5`,aiHint:`scout`,icon:`✦`}},{id:`noa`,name:`ノア`,nameEn:`NOA`,role:`支援`,tagline:`最後まで諦めさせない癒やし手`,bio:`リフト医療班の元衛生兵。戦場に立つのは倒れた仲間を連れ帰るため。誰かが倒れても焦らない。`,personality:`穏やかで芯が強い。怒ると一番怖い。`,age:`28`,difficulty:1,hp:100,speedMul:1,palette:{primary:0xf4f7fb,secondary:2789227,accent:4587418,skin:0xe8b99a,glow:4587418},build:{height:1,shoulder:.95,torso:1,legs:1,head:`round`,features:[`cross`,`pack`]},passive:{name:`ナーシングタッチ`,desc:`回復アイテムの使用時間が25%短縮、蘇生時間が30%短縮。`},active:{id:`pod`,name:`ヒールポッド`,desc:`足元に回復ポッドを設置。半径5m内の味方が8秒間体力を回復。`,cooldown:24,duration:8,color:`#45ff9a`,aiHint:`heal`,icon:`✚`},ult:{id:`beacon`,name:`ライフビーコン`,desc:`半径18m内のダウン中の味方を即座に復帰させ、全員のシールドを回復。`,cooldown:120,duration:1.5,color:`#b7ffd9`,aiHint:`heal`,icon:`☼`}},{id:`zai`,name:`ザイ`,nameEn:`ZAI`,role:`妨害`,tagline:`戦場にノイズを撒く錯乱者`,bio:`通信ハッカー上がりの傭兵。敵の視界とコンソールを乱し、一歩先に動く。罠を置くのは趣味と実益。`,personality:`皮肉屋で口が悪いが、仲間のミスは黙って拾う。`,age:`26`,difficulty:3,hp:100,speedMul:1,palette:{primary:2764607,secondary:1119522,accent:0xff3b8d,skin:0xd6a98b,glow:0xff3b8d},build:{height:1,shoulder:1,torso:.95,legs:1,head:`hood`,features:[`spikes`,`scarf`]},passive:{name:`ジャミングタッチ`,desc:`弾を命中させた敵の移動速度を1秒間12%低下させる。`},active:{id:`mine`,name:`スタティックマイン`,desc:`前方に妨害機雷を投擲。敵が近づくと爆発し、減速と能力妨害を与える。`,cooldown:18,duration:15,color:`#ff3b8d`,aiHint:`defend`,icon:`※`},ult:{id:`emp`,name:`ブラックアウト`,desc:`前方に強力なEMPを放つ。範囲内の敵は8秒間視界・HUD・能力を妨害され、シールドを失う。`,cooldown:110,duration:8,color:`#ff6bb5`,aiHint:`engage`,icon:`⚡`}},{id:`vera`,name:`ヴェラ`,nameEn:`VERA`,role:`機動`,tagline:`重力を踏み台にする跳躍者`,bio:`重力実験施設の元テストパイロット。リフトの浮遊岩を足場にして生き延びた。高い場所からの景色が好き。`,personality:`飄々として自由。高所恐怖症の人を見ると不思議がる。`,age:`22`,difficulty:3,hp:100,speedMul:1,palette:{primary:0xe94f9b,secondary:2758720,accent:8060906,skin:0xf0cdb0,glow:0xff7ad9},build:{height:1.08,shoulder:.88,torso:.85,legs:1.18,head:`round`,features:[`rings`,`jets`]},passive:{name:`ライトステップ`,desc:`落下ダメージを受けず、空中での操作性が大きく向上する。`},active:{id:`lift`,name:`リフトジャンプ`,desc:`重力を弾いて大きく跳び上がる。空中でも使用可。`,cooldown:12,duration:.2,color:`#ff7ad9`,aiHint:`move`,icon:`▲`},ult:{id:`pad`,name:`ローンチパッド`,desc:`足元に発射台を40秒間設置。踏んだ者を遠方へ打ち上げる(敵味方問わず)。`,cooldown:90,duration:40,color:`#7affea`,aiHint:`move`,icon:`⬆`}},{id:`bolt`,name:`ボルト`,nameEn:`BOLT`,role:`突破`,tagline:`壁を砕いて進む重戦車`,bio:`リフト建設の重機オペレーター。パワードフレームを着たまま戦場に出た。装甲は厚いが、足は少し遅い。`,personality:`豪快で単純。仲間思い。約束は絶対に守る。`,age:`35`,difficulty:1,hp:120,speedMul:.96,palette:{primary:0xd94141,secondary:2761252,accent:0xffd23f,skin:0xa77557,glow:0xff6a3a},build:{height:1.12,shoulder:1.4,torso:1.35,legs:.92,head:`helm`,features:[`horns`,`pack`]},passive:{name:`ヘビーフレーム`,desc:`最大体力が120。ただし移動速度が4%低下する。`},active:{id:`charge`,name:`ショックチャージ`,desc:`前方へ突進し、触れた敵に25ダメージ＋1.5秒の強い減速。`,cooldown:16,duration:.5,color:`#ff6a3a`,aiHint:`engage`,icon:`▶`},ult:{id:`overdrive`,name:`オーバードライブ`,desc:`12秒間、連射速度+25%・リロード短縮・移動速度+8%・被ダメ10%減。`,cooldown:100,duration:12,color:`#ffd23f`,aiHint:`engage`,icon:`≋`}},{id:`kiri`,name:`キリ`,nameEn:`KIRI`,role:`潜入`,tagline:`霧に溶けて背後を取る影`,bio:`リフトの霧に紛れて活動する斥候。名前も素顔も多くを語らない。気づいた時には、もう後ろにいる。`,personality:`無口で観察眼が鋭い。時々ふざけた装飾を足す。`,age:`不明`,difficulty:3,hp:100,speedMul:1.02,palette:{primary:3489882,secondary:987936,accent:8188159,skin:0xd9b89a,glow:8188159},build:{height:.96,shoulder:.88,torso:.82,legs:1,head:`mask`,features:[`cloak`,`tail`]},passive:{name:`サイレントフット`,desc:`足音が出ない。しゃがみ中は敵に発見される距離が半分になる。`},active:{id:`decoy`,name:`ホログラムデコイ`,desc:`分身を前方へ走らせて8秒間敵の注意を引く。`,cooldown:20,duration:8,color:`#7cf0ff`,aiHint:`flee`,icon:`◈`},ult:{id:`cloak`,name:`ミラージュクローク`,desc:`7秒間、姿をほぼ完全に隠す。射撃や能力使用で解除される。`,cooldown:100,duration:7,color:`#b5ffff`,aiHint:`flee`,icon:`◌`}}],Jl=Object.fromEntries(ql.map(e=>[e.id,e]));function Yl(e){let t=Jl[e];if(!t)throw Error(`unknown hero `+e);return t}var Xl=[[`ミッドナイト`,`midnight`,2,e=>({primary:Zl(e.primary,.45),secondary:592660,accent:e.glow})],[`サンライズ`,`sunrise`,2,e=>({primary:0xffa05a,secondary:3809068,accent:0xfff0a0,glow:0xffd070})],[`プリズム`,`prism`,3,e=>({primary:0xe8f4ff,secondary:3882859,accent:0xff7ad9,glow:8060906})],[`ゴールドエコー`,`goldecho`,4,e=>({primary:0xf2c04a,secondary:2826768,accent:0xffffff,glow:0xffe28a})]];function Zl(e,t){let n=(e>>16&255)*t,r=(e>>8&255)*t,i=(e&255)*t;return Math.round(n)<<16|Math.round(r)<<8|Math.round(i)}var Ql=[];for(let e of ql)for(let[t,n,r,i]of Xl)Ql.push({id:`skin_${e.id}_${n}`,type:`skin`,name:`${e.name}「${t}」`,rarity:r,hero:e.id,palette:i(e.palette)});for(let[e,t,n,r]of[[`リフトの夜明け`,1,[`#16324a`,`#38e8ff`,`#0b1220`],`stripe`],[`ネオンウェーブ`,1,[`#2a1840`,`#ff7ad9`,`#0b1220`],`wave`],[`グリッドライン`,1,[`#1b2a1f`,`#4fd18b`,`#0b1220`],`grid`],[`サンセットドライブ`,2,[`#3a1f2c`,`#ffa05a`,`#14101a`],`wave`],[`ディープエコー`,2,[`#0e1a3a`,`#6aa6ff`,`#060a14`],`stripe`],[`エメラルドパルス`,2,[`#0f2a24`,`#43ffb5`,`#050e0c`],`burst`],[`アメジストバースト`,3,[`#26144a`,`#b66bff`,`#0a0618`],`burst`],[`クリムゾンコード`,3,[`#3a1018`,`#ff5d5d`,`#12060a`],`grid`],[`ゴールデンアワー`,4,[`#3a2a0a`,`#ffc43d`,`#120d03`],`burst`],[`シンフォニー`,4,[`#101a3a`,`#ffffff`,`#38e8ff`],`wave`]])Ql.push({id:`banner_${Ql.length}`,type:`banner`,name:`バナー「${e}」`,rarity:t,colors:n,pattern:r});for(let[e,t,n]of[[`シアン`,1,`#38e8ff`],[`アンバー`,1,`#ffb347`],[`ライム`,1,`#b6ff5a`],[`マゼンタ`,2,`#ff4fd8`],[`バイオレット`,2,`#a77bff`],[`コーラル`,2,`#ff7a6a`],[`ホワイト`,3,`#ffffff`],[`ゴールド`,4,`#ffd24a`]])Ql.push({id:`color_${Ql.length}`,type:`color`,name:`トレーサー「${e}」`,rarity:t,colors:[n,n,n]});var $l=Object.fromEntries(Ql.map(e=>[e.id,e])),eu={1:58,2:29,3:10,4:3};function tu(e,t){let n=[];if(t.fixed)n.push(...t.fixed);else{for(let t=0;t<3;t++)n.push(e.weighted([1,2,3,4],e=>eu[e]));n.some(e=>e>=2)||(n[e.int(0,2)]=2),t.pityCounter+1>=25&&!n.includes(4)&&(n[e.int(0,2)]=4)}return n.sort((e,t)=>e-t),{items:n.map(t=>{let n=Ql.filter(e=>e.rarity===t);return e.pick(n).id}),rarities:n,pityCounter:n.includes(4)?0:t.pityCounter+1}}var nu={1:10,2:25,3:60,4:150},ru=`echo-rift-save-v1`,iu=e=>300+e*60;function au(){return{v:1,profile:{name:`ルーキー`,level:1,xp:0,hero:`mio`,banner:``,tracer:``,skins:{},mode:`royale`,difficulty:`normal`,players:18},stats:{matches:0,wins:0,top3:0,kills:0,damage:0,bestKills:0,bestDamage:0,playtime:0},history:[],capsules:3,dust:0,owned:[],pity:0,openedTotal:0,settings:Bl(),seedCounter:1}}function ou(e){let t=au();if(!e||typeof e!=`object`)return t;let n=e,r={...t,...n,profile:{...t.profile,...n.profile??{}},stats:{...t.stats,...n.stats??{}},history:Array.isArray(n.history)?n.history.slice(-20):[],owned:Array.isArray(n.owned)?[...new Set(n.owned.filter(e=>typeof e==`string`&&$l[e]))]:[],settings:Hl(n.settings),v:1},i=(e,t,n=0)=>typeof e==`number`&&isFinite(e)?Math.max(n,Math.floor(e)):t;r.capsules=i(n.capsules,t.capsules),r.dust=i(n.dust,0),r.pity=i(n.pity,0),r.openedTotal=i(n.openedTotal,0),r.seedCounter=i(n.seedCounter,1),r.profile.level=i(r.profile.level,1,1),r.profile.xp=i(r.profile.xp,0),ql.some(e=>e.id===r.profile.hero)||(r.profile.hero=`mio`),[12,18,24,30].includes(r.profile.players)||(r.profile.players=18),[`easy`,`normal`,`hard`].includes(r.profile.difficulty)||(r.profile.difficulty=`normal`);for(let[e,t]of Object.entries(r.profile.skins))t&&!r.owned.includes(t)&&delete r.profile.skins[e];return r.profile.banner&&!r.owned.includes(r.profile.banner)&&(r.profile.banner=``),r.profile.tracer&&!r.owned.includes(r.profile.tracer)&&(r.profile.tracer=``),r}var su=class{data;kv;constructor(e){this.kv=e,this.data=this.load()}load(){try{let e=this.kv.getItem(ru);return e?ou(JSON.parse(e)):au()}catch{return au()}}save(){try{this.kv.setItem(ru,JSON.stringify(this.data))}catch{}}reset(){this.data=au(),this.save()}grantCapsules(e){this.data.capsules+=Math.max(0,Math.floor(e)),this.save()}openCapsule(e){let t=this.data;if(t.capsules<=0)return null;let n=tu(new Kl(e??(Date.now()^t.seedCounter*0x9e3779b1)>>>0),{pityCounter:t.pity}),r=[];for(let e of n.items){let n=$l[e],i=t.owned.includes(e),a=0;i?(a=nu[n.rarity],t.dust+=a):t.owned.push(e),r.push({id:e,dup:i,dust:a})}--t.capsules,t.pity=n.pityCounter,t.openedTotal+=1,t.seedCounter+=1;let i={at:Date.now(),items:r,fixed:!1,revealed:!1};return t.lastOpen=i,this.save(),i}markRevealed(){this.data.lastOpen&&!this.data.lastOpen.revealed&&(this.data.lastOpen.revealed=!0,this.save())}exchangeDust(){return this.data.dust<100?!1:(this.data.dust-=100,this.data.capsules+=1,this.save(),!0)}recordMatch(e){let t=this.data,n=t.stats;n.matches+=1,e.win&&(n.wins+=1),e.place<=3&&(n.top3+=1),n.kills+=e.kills,n.damage+=Math.round(e.damage),n.bestKills=Math.max(n.bestKills,e.kills),n.bestDamage=Math.max(n.bestDamage,Math.round(e.damage)),n.playtime+=Math.round(e.duration),t.history.push(e),t.history.length>20&&t.history.shift();let r=1+ +(e.place<=3)+ +!!e.win,i=100+e.kills*40+Math.round(e.damage/10)+(e.win?250:e.place<=3?100:0);t.profile.xp+=i;let a=0;for(;t.profile.xp>=iu(t.profile.level);)t.profile.xp-=iu(t.profile.level),t.profile.level+=1,a+=1,t.profile.level%2==0&&(r+=1);return t.capsules+=r,this.save(),{capsules:r,xp:i,levelUps:a}}},cu=Math.PI*2,lu=Math.PI/180,uu=(e,t,n)=>e<t?t:e>n?n:e,du=(e,t,n)=>e+(t-e)*n,fu=(e,t,n,r)=>du(e,t,1-Math.exp(-n*r)),pu=(e,t,n)=>{let r=uu((n-e)/(t-e),0,1);return r*r*(3-2*r)},mu=e=>(e=(e+Math.PI)%cu,e<0&&(e+=cu),e-Math.PI),hu=(e=0,t=0,n=0)=>({x:e,y:t,z:n}),gu=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function _u(e,t,n=hu()){let r=Math.cos(t);return n.x=-Math.sin(e)*r,n.y=Math.sin(t),n.z=-Math.cos(e)*r,n}function vu(e){return e=Math.max(0,Math.ceil(e)),`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`}var yu=class{ctx=null;master;sfxBus;bgmBus;comp;noiseBuf;active=0;volMaster=.8;volSfx=.9;volBgm=.5;lastPlay=new Map;windNode=null;riser=null;ready=!1;unlock(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e;let t=this.ctx;this.comp=t.createDynamicsCompressor(),this.comp.threshold.value=-14,this.comp.ratio.value=4,this.comp.attack.value=.004,this.comp.release.value=.2,this.master=t.createGain(),this.sfxBus=t.createGain(),this.bgmBus=t.createGain(),this.sfxBus.connect(this.master),this.bgmBus.connect(this.master),this.master.connect(this.comp),this.comp.connect(t.destination),this.applyVolumes();let n=t.sampleRate*1.5;this.noiseBuf=t.createBuffer(1,n,t.sampleRate);let r=this.noiseBuf.getChannelData(0);for(let e=0;e<n;e++)r[e]=Math.random()*2-1;this.ready=!0}setVolumes(e,t,n){this.volMaster=e,this.volSfx=t,this.volBgm=n,this.applyVolumes()}applyVolumes(){this.ctx&&(this.master.gain.value=this.volMaster,this.sfxBus.gain.value=this.volSfx,this.bgmBus.gain.value=this.volBgm)}setListener(e,t,n,r){let i=this.ctx;if(!i)return;let a=i.listener;a.positionX&&(a.positionX.value=e.x,a.positionY.value=e.y,a.positionZ.value=e.z,a.forwardX.value=t,a.forwardY.value=n,a.forwardZ.value=r,a.upX.value=0,a.upY.value=1,a.upZ.value=0)}out(e,t){let n=this.ctx;if(!e.pos)return{node:this.sfxBus,vol:1};let r=n.listener,i=e.pos.x-(r.positionX?.value??0),a=e.pos.y-(r.positionY?.value??0),o=e.pos.z-(r.positionZ?.value??0),s=Math.hypot(i,a,o),c=n.createPanner();c.panningModel=`HRTF`,c.distanceModel=`inverse`,c.refDistance=5,c.rolloffFactor=1.35,c.maxDistance=400,c.positionX.value=e.pos.x,c.positionY.value=e.pos.y,c.positionZ.value=e.pos.z;let l=n.createBiquadFilter();return l.type=`lowpass`,l.frequency.value=Math.max(1400,14e3-s*70),l.connect(c),c.connect(this.sfxBus),{node:l,vol:1}}gate(e,t){let n=this.ctx.currentTime;return n-(this.lastPlay.get(e)??-9)<t?!1:(this.lastPlay.set(e,n),this.active<44)}track(e){this.active++,e.onended=()=>{this.active--}}tone(e,t,n,r,i,a,o,s=.005){let c=this.ctx,l=c.createOscillator(),u=c.createGain();l.type=t,l.frequency.setValueAtTime(e,n),o&&l.frequency.exponentialRampToValueAtTime(Math.max(20,o),n+r),u.gain.setValueAtTime(1e-4,n),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),n+s),u.gain.exponentialRampToValueAtTime(1e-4,n+r),l.connect(u),u.connect(a),l.start(n),l.stop(n+r+.05),this.track(l)}noise(e,t,n,r,i,a,o,s=1,c=.002){let l=this.ctx,u=l.createBufferSource();u.buffer=this.noiseBuf,u.playbackRate.value=.7+Math.random()*.6;let d=l.createBiquadFilter();d.type=i,d.Q.value=s,d.frequency.setValueAtTime(a,e),o&&d.frequency.exponentialRampToValueAtTime(Math.max(30,o),e+t);let f=l.createGain();f.gain.setValueAtTime(1e-4,e),f.gain.exponentialRampToValueAtTime(Math.max(2e-4,n),e+c),f.gain.exponentialRampToValueAtTime(1e-4,e+t),u.connect(d),d.connect(f),f.connect(r),u.start(e,Math.random()*.5),u.stop(e+t+.05),this.track(u)}gunshot(e,t){if(!this.ready||!this.gate(`gun`+e.id+(t.pos?`w`:`l`),.025))return;let n=this.ctx.currentTime,{node:r}=this.out(t,n),i=(t.vol??1)*(t.silenced?.35:1),a=e.sfx,o=t.pitch??1;e.cls===`energy`?(this.tone(a.freq*2.2*o,`sawtooth`,n,.22,.22*i,r,a.freq*.5),this.tone(a.freq*4.4*o,`sine`,n,.28,.18*i,r,a.freq*1.2),this.noise(n,.12,.2*i,r,`highpass`,5e3,2e3)):(this.noise(n,a.decay,.9*i*a.noise,r,`bandpass`,a.bright,a.bright*.25,.8),this.noise(n,a.decay*.5,.5*i,r,`highpass`,2500,900),this.tone(a.freq*o,`sine`,n,a.decay*1.6,.9*a.thump*i,r,a.freq*.35),(e.cls===`sg`||e.cls===`sniper`||e.cls===`lmg`)&&this.noise(n+.02,a.decay*2.2,.35*i,r,`lowpass`,900,150),!t.silenced&&e.cls===`sniper`&&this.tone(1800,`sine`,n,.5,.05*i,r,600))}reload(e,t,n){if(!this.ready)return;let r=this.ctx.currentTime,{node:i}=this.out(e,r),a=e.vol??1;this.noise(r+.05,.05,.4*a,i,`bandpass`,2400,1500,4),this.tone(700,`square`,r+.05,.04,.05*a,i,300),this.noise(r+t*.55,.06,.5*a,i,`bandpass`,1600,900,3),this.tone(420,`square`,r+t*.55,.06,.07*a,i,200),n&&(this.noise(r+t*.85,.05,.45*a,i,`bandpass`,3e3,1800,5),this.tone(900,`triangle`,r+t*.85,.05,.05*a,i,500)),this.noise(r+t-.1,.05,.3*a,i,`bandpass`,2e3,1200,4)}dry(e){if(!this.ready||!this.gate(`dry`,.1))return;let t=this.ctx.currentTime,{node:n}=this.out(e,t);this.noise(t,.04,.3,n,`bandpass`,3e3,2e3,5)}switchWeapon(e){if(!this.ready||!this.gate(`sw`,.08))return;let t=this.ctx.currentTime,{node:n}=this.out(e,t);this.noise(t,.12,.25,n,`bandpass`,800,2400,2,.03),this.noise(t+.1,.04,.3,n,`bandpass`,2e3,1400,4)}footstep(e,t){if(!this.ready||!this.gate(`step`+(e.pos?`w`:`l`)+(e.pos?Math.round(e.pos.x/8):``),.07))return;let n=this.ctx.currentTime,{node:r}=this.out(e,n),i=(e.vol??1)*(t===2?.55:t===1?.38:.18);this.tone(95+Math.random()*20,`sine`,n,.09,.6*i,r,55),this.noise(n,.07,.35*i,r,`lowpass`,1400+Math.random()*600,500,1)}jump(e){if(!this.ready||!this.gate(`jump`,.1))return;let t=this.ctx.currentTime,{node:n}=this.out(e,t);this.noise(t,.12,.2*(e.vol??1),n,`bandpass`,500,1100,1.5,.03)}land(e,t){if(!this.ready||!this.gate(`land`,.1))return;let n=this.ctx.currentTime,{node:r}=this.out(e,n),i=(e.vol??1)*(t?1:.55);this.tone(80,`sine`,n,.18,.9*i,r,40),this.noise(n,.12,.5*i,r,`lowpass`,1200,300)}slide(e){if(!this.ready||!this.gate(`slide`,.3))return;let t=this.ctx.currentTime,{node:n}=this.out(e,t);this.noise(t,.55,.28*(e.vol??1),n,`bandpass`,2200,500,.9,.05)}vault(e){if(!this.ready||!this.gate(`vault`,.3))return;let t=this.ctx.currentTime,{node:n}=this.out(e,t);this.noise(t,.2,.25*(e.vol??1),n,`bandpass`,700,1500,1.2,.05),this.tone(120,`sine`,t+.18,.1,.4*(e.vol??1),n,60)}hitMarker(e,t,n){if(!this.ready)return;let r=this.ctx.currentTime,i=this.sfxBus;n?(this.tone(1200,`triangle`,r,.18,.28,i,900),this.tone(1800,`triangle`,r+.06,.22,.26,i,1400)):t?(this.noise(r,.3,.35,i,`highpass`,3e3,7e3,1.5),this.tone(1400,`sine`,r,.25,.2,i,400)):e?(this.tone(2400,`sine`,r,.07,.3,i),this.tone(3200,`sine`,r+.03,.08,.2,i)):this.tone(1700,`sine`,r,.05,.22,i)}damageTaken(e,t){if(!this.ready||!this.gate(`dmg`,.06))return;let n=this.ctx.currentTime;e?(this.noise(n,.12,.35,this.sfxBus,`bandpass`,3500,1800,3),this.tone(520,`triangle`,n,.1,.18,this.sfxBus,260)):(this.tone(120,`sine`,n,.2,t?.9:.6,this.sfxBus,55),this.noise(n,.1,.4,this.sfxBus,`lowpass`,700,200))}shieldBreakSelf(){if(!this.ready)return;let e=this.ctx.currentTime;this.noise(e,.5,.5,this.sfxBus,`highpass`,5e3,1200,1.2),this.tone(900,`sawtooth`,e,.4,.25,this.sfxBus,120)}down(e){if(!this.ready)return;let t=this.ctx.currentTime;this.tone(220,`sawtooth`,t,.6,e?.35:.2,this.sfxBus,55),this.noise(t,.4,.3,this.sfxBus,`lowpass`,1500,200)}revive(){if(!this.ready)return;let e=this.ctx.currentTime;[523,659,784,1047].forEach((t,n)=>this.tone(t,`triangle`,e+n*.07,.3,.2,this.sfxBus))}heal(e){if(!this.ready||!this.gate(`heal`,.08))return;let t=this.ctx.currentTime;e?(this.tone(660,`sine`,t,.25,.25,this.sfxBus,990),this.tone(990,`sine`,t+.1,.3,.2,this.sfxBus,1320)):this.tone(330,`sine`,t,.4,.12,this.sfxBus,520,.1)}pickup(e){if(!this.ready||!this.gate(`pickup`,.05))return;let t=this.ctx.currentTime,n=520+e*90;this.tone(n,`triangle`,t,.1,.2,this.sfxBus),this.tone(n*1.5,`triangle`,t+.06,.14,.2,this.sfxBus),e>=3&&this.tone(n*2,`sine`,t+.12,.25,.14,this.sfxBus)}binOpen(e){if(!this.ready)return;let t=this.ctx.currentTime,{node:n}=this.out(e,t);this.tone(90,`sine`,t,.2,.7,n,50),this.noise(t,.35,.3,n,`bandpass`,600,2400,1.5,.05),this.tone(660,`triangle`,t+.12,.3,.14,n,1320)}ping(e){if(!this.ready)return;let t=this.ctx.currentTime;e===`enemy`?(this.tone(520,`square`,t,.08,.1,this.sfxBus),this.tone(520,`square`,t+.12,.08,.1,this.sfxBus)):this.tone(880,`sine`,t,.18,.2,this.sfxBus,1175)}zoneWarn(){if(!this.ready||!this.gate(`zonew`,1.5))return;let e=this.ctx.currentTime;this.tone(150,`sawtooth`,e,.5,.18,this.sfxBus,110),this.noise(e,.5,.12,this.sfxBus,`lowpass`,400,200)}zoneShrink(){if(!this.ready)return;let e=this.ctx.currentTime;this.tone(70,`sawtooth`,e,2.2,.28,this.sfxBus,38,.4),this.noise(e,2,.2,this.sfxBus,`lowpass`,500,120,1,.4)}ability(e,t){if(!this.ready)return;let n=this.ctx.currentTime,{node:r}=this.out(t,n),i=t.vol??1;switch(e){case`dash`:this.noise(n,.3,.5*i,r,`bandpass`,400,3500,1.2,.02),this.tone(300,`sawtooth`,n,.25,.14*i,r,900);break;case`lane`:this.tone(440,`triangle`,n,.6,.2*i,r,880),this.tone(660,`triangle`,n+.1,.6,.15*i,r,1320);break;case`wall`:this.tone(120,`sawtooth`,n,.6,.25*i,r,360,.1),this.noise(n,.4,.2*i,r,`bandpass`,1500,4e3,2);break;case`dome`:this.tone(80,`sine`,n,1.2,.5*i,r,160,.3),this.tone(240,`triangle`,n+.2,1,.18*i,r,480);break;case`pulse`:this.tone(900,`sine`,n,.8,.28*i,r,300),this.tone(900,`sine`,n+.25,.7,.16*i,r,300);break;case`drone`:this.tone(300,`square`,n,.12,.12*i,r),this.tone(600,`square`,n+.14,.12,.12*i,r),this.tone(900,`square`,n+.28,.2,.12*i,r);break;case`pod`:this.tone(523,`sine`,n,.5,.2*i,r),this.tone(784,`sine`,n+.1,.6,.18*i,r);break;case`beacon`:[392,523,659,784,1047].forEach((e,t)=>this.tone(e,`triangle`,n+t*.08,.7,.2*i,r));break;case`mine`:this.tone(250,`square`,n,.1,.15*i,r,150),this.noise(n,.15,.3*i,r,`bandpass`,800,400);break;case`emp`:this.tone(1200,`sawtooth`,n,.9,.35*i,r,60),this.noise(n,.9,.5*i,r,`highpass`,2e3,6e3),this.tone(60,`sine`,n,.8,.8*i,r,30);break;case`lift`:this.tone(200,`sawtooth`,n,.35,.22*i,r,1200),this.noise(n,.3,.3*i,r,`bandpass`,600,3e3,1);break;case`pad`:this.tone(150,`square`,n,.5,.2*i,r,600),this.tone(300,`sine`,n+.2,.5,.2*i,r,900);break;case`charge`:this.tone(90,`sawtooth`,n,.5,.4*i,r,180),this.noise(n,.4,.4*i,r,`lowpass`,1500,300);break;case`overdrive`:this.tone(120,`sawtooth`,n,.8,.3*i,r,960,.2),this.tone(240,`square`,n+.2,.5,.12*i,r,1200);break;case`decoy`:this.tone(700,`sine`,n,.1,.15*i,r),this.tone(1050,`sine`,n+.08,.15,.15*i,r);break;case`cloak`:this.tone(1500,`sine`,n,.7,.2*i,r,200),this.noise(n,.6,.2*i,r,`highpass`,4e3,1e3);break;default:this.tone(600,`sine`,n,.2,.2*i,r)}}explosion(e){if(!this.ready)return;let t=this.ctx.currentTime,{node:n}=this.out(e,t);this.tone(70,`sine`,t,.5,1*(e.vol??1),n,30),this.noise(t,.6,.8*(e.vol??1),n,`lowpass`,2500,200)}abilityReady(){if(!this.ready)return;let e=this.ctx.currentTime;this.tone(880,`sine`,e,.08,.12,this.sfxBus),this.tone(1320,`sine`,e+.07,.12,.1,this.sfxBus)}denied(){if(!this.ready||!this.gate(`deny`,.2))return;let e=this.ctx.currentTime;this.tone(180,`square`,e,.12,.12,this.sfxBus,120)}ui(e){if(!this.ready||!this.gate(`ui`+e,e===`hover`?.04:.03))return;let t=this.ctx.currentTime,n=this.sfxBus;switch(e){case`hover`:this.tone(1500,`sine`,t,.04,.05,n);break;case`click`:this.tone(900,`triangle`,t,.06,.16,n,600),this.noise(t,.03,.1,n,`highpass`,4e3);break;case`tab`:this.tone(700,`triangle`,t,.07,.12,n,1e3);break;case`back`:this.tone(600,`triangle`,t,.08,.14,n,360);break;case`confirm`:this.tone(660,`triangle`,t,.1,.16,n),this.tone(990,`triangle`,t+.07,.16,.16,n);break;case`error`:this.tone(200,`square`,t,.15,.12,n,140);break;case`swoosh`:this.noise(t,.3,.22,n,`bandpass`,400,3e3,1,.08);break;case`start`:this.tone(220,`sawtooth`,t,.6,.2,n,880,.1),this.noise(t,.5,.3,n,`bandpass`,300,4e3,1,.1),this.tone(880,`triangle`,t+.3,.4,.15,n)}}wind(e){if(!this.ready)return;let t=this.ctx;if(!this.windNode){let e=t.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0;let n=t.createBiquadFilter();n.type=`bandpass`,n.Q.value=.6,n.frequency.value=600;let r=t.createGain();r.gain.value=0,e.connect(n),n.connect(r),r.connect(this.sfxBus),e.start(),this.windNode={src:e,gain:r,filt:n}}this.windNode.gain.gain.setTargetAtTime(e*.5,t.currentTime,.1),this.windNode.filt.frequency.setTargetAtTime(400+e*1800,t.currentTime,.1)}charge(e){if(!this.ready)return;let t=this.ctx;if(e&&!this.riser){let e=t.currentTime,n=t.createOscillator(),r=t.createOscillator(),i=t.createGain(),a=t.createBiquadFilter();n.type=`sawtooth`,r.type=`square`,n.frequency.setValueAtTime(80,e),r.frequency.setValueAtTime(120,e),n.frequency.exponentialRampToValueAtTime(900,e+2.2),r.frequency.exponentialRampToValueAtTime(1350,e+2.2),a.type=`lowpass`,a.frequency.setValueAtTime(300,e),a.frequency.exponentialRampToValueAtTime(5e3,e+2.2),i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(.28,e+2),n.connect(a),r.connect(a),a.connect(i),i.connect(this.sfxBus),n.start(e),r.start(e),this.riser={stop:()=>{let e=t.currentTime;i.gain.cancelScheduledValues(e),i.gain.setTargetAtTime(1e-4,e,.05),n.stop(e+.3),r.stop(e+.3)}}}else!e&&this.riser&&(this.riser.stop(),this.riser=null)}capsuleBurst(e){if(!this.ready)return;let t=this.ctx.currentTime,n=this.sfxBus;this.tone(60,`sine`,t,1,1.2,n,28),this.noise(t,.9,.7+e*.1,n,`bandpass`,800,7e3,.8,.01),e>=3&&this.noise(t+.05,1.6,.4,n,`highpass`,3e3,9e3,1)}reveal(e){if(!this.ready)return;let t=this.ctx.currentTime,n=this.sfxBus;([[523,659],[523,659,784],[523,659,784,1047],[523,659,784,1047,1319,1568]][e-1]??[523]).forEach((r,i)=>{this.tone(r,`triangle`,t+i*.06,.6+e*.2,.16,n),this.tone(r*2,`sine`,t+i*.06,.4,.07,n)}),e>=3&&this.tone(130,`sine`,t,.8,.5,n,60),e>=4&&(this.noise(t,1.2,.35,n,`highpass`,4e3,1e4),this.tone(1047,`sawtooth`,t+.3,1.4,.1,n,2093))}},bu=class e{a;track=`none`;timer=null;nextT=0;step=0;bar=0;tension=0;padNodes=[];constructor(e){this.a=e}setTension(e){this.tension=Math.max(0,Math.min(1,e))}want=null;tryResume(){if(this.want&&this.a.ctx){let e=this.want;this.want=null,this.track=`none`,this.play(e)}}play(e){this.a.ctx?(this.want=null,e!==this.track&&(this.track=e,this.stopPads(),this.step=0,this.bar=0,this.timer!==null&&(clearInterval(this.timer),this.timer=null),e!==`none`&&this.a.ctx&&(this.nextT=this.a.ctx.currentTime+.1,this.timer=window.setInterval(()=>this.schedule(),90)))):this.want=e===`none`?null:e}stop(){this.play(`none`)}stopPads(){for(let e of this.padNodes)e.stop();this.padNodes=[]}pad(e,t,n,r){let i=this.a.ctx,a=i.createGain(),o=i.createBiquadFilter();o.type=`lowpass`,o.frequency.setValueAtTime(500,t),o.frequency.linearRampToValueAtTime(1800,t+n*.5),o.frequency.linearRampToValueAtTime(600,t+n),a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(r,t+n*.35),a.gain.linearRampToValueAtTime(1e-4,t+n),o.connect(a),a.connect(this.a.bgmBus);for(let r of e)for(let e of[-6,6]){let a=i.createOscillator();a.type=`sawtooth`,a.frequency.value=r,a.detune.value=e,a.connect(o),a.start(t),a.stop(t+n+.1)}}kick(e,t=.5){this.a.tone(120,`sine`,e,.18,t,this.a.bgmBus,40)}hat(e,t=.08){this.a.noise(e,.04,t,this.a.bgmBus,`highpass`,7e3)}snare(e,t=.18){this.a.noise(e,.14,t,this.a.bgmBus,`bandpass`,2200,1200,.8),this.a.tone(190,`triangle`,e,.1,t*.6,this.a.bgmBus,120)}bass(e,t,n,r=.2){this.a.tone(e,`sawtooth`,t,n,r,this.a.bgmBus,e*.98)}pluck(e,t,n=.1){this.a.tone(e,`triangle`,t,.4,n,this.a.bgmBus,e*.995),this.a.tone(e*2,`sine`,t,.25,n*.5,this.a.bgmBus)}schedule(){let e=this.a.ctx;if(!e||this.track===`none`)return;let t=60/(this.track===`match`?98+this.tension*14:this.track===`lobby`?84:72)/4;for(;this.nextT<e.currentTime+.35;)this.play16(this.nextT,t),this.nextT+=t,this.step++,this.step%16==0&&this.bar++}static CH=[{root:110,notes:[220,261.63,329.63,392,493.88]},{root:87.31,notes:[174.61,220,261.63,329.63,392]},{root:130.81,notes:[261.63,329.63,392,493.88,587.33]},{root:98,notes:[196,246.94,293.66,329.63,392]}];static SCALE=[220,246.94,261.63,293.66,329.63,392,440,523.25,587.33,659.25];play16(t,n){let r=this.step%16,i=e.CH[this.bar%4];if(this.track===`lobby`)r===0&&this.pad(i.notes,t,n*16*1.05,.05),r===0&&this.bass(i.root,t,n*8,.16),r===8&&this.bass(i.root*1.5,t,n*4,.1),[0,3,6,10,12,14].includes(r)&&(this.bar+r)%3!=1&&this.pluck(e.SCALE[(r*3+this.bar*2)%e.SCALE.length]*(r>8?1:.5)*2,t,.06),r%4==2&&this.hat(t,.025),(r===0||r===8)&&this.kick(t,.28),r===12&&this.snare(t,.06);else if(this.track===`match`){let a=.5+this.tension*.5;r===0&&this.pad(i.notes.map(e=>e*.5),t,n*16*1.05,.045),r%4==0&&this.kick(t,.32*a),r%2==1&&this.hat(t,.035+this.tension*.04),(r===4||r===12)&&this.snare(t,.1*a),r%2==0&&this.bass(i.root*(r%8==6?1.5:1),t,n*1.6,.14*a),this.tension>.4&&[3,7,10,14].includes(r)&&this.pluck(e.SCALE[(r+this.bar)%8],t,.05*this.tension)}else this.track===`result`&&(r===0&&(this.pad(i.notes,t,n*16*1.05,.055),this.bass(i.root,t,n*12,.12)),[0,4,8,12].includes(r)&&this.pluck(i.notes[(r/4+this.bar)%i.notes.length]*2,t,.07))}},xu=class{h=new Map;on(e,t){let n=this.h.get(e);return n||this.h.set(e,n=new Set),n.add(t),()=>n.delete(t)}emit(e,t){let n=this.h.get(e);if(n)for(let e of[...n])e(t)}clear(){this.h.clear()}},Su={light:{name:`ライトマグ`,color:`#ffb347`},heavy:{name:`ヘビーマグ`,color:`#4fd18b`},shell:{name:`シェル`,color:`#ff5d5d`},sniper:{name:`ロングマグ`,color:`#6aa6ff`},energy:{name:`エネルギーセル`,color:`#9af0ff`}},Cu={arpeggio:{id:`arpeggio`,name:`アルペジオ`,nameEn:`ARPEGGIO AR-12`,cls:`ar`,clsName:`アサルトライフル`,ammo:`light`,fireMode:`auto`,rpm:640,mag:28,reload:2.2,reloadEmpty:2.7,damage:16,pellets:1,headMul:1.75,legMul:.85,falloffStart:45,falloffEnd:120,minDmgMul:.7,range:400,spreadHip:2.6,spreadAds:.18,spreadMove:1,spreadPerShot:.18,spreadRecover:6,recoilV:.62,recoilH:.26,recoilRecover:9,adsZoom:1.35,adsTime:.2,moveMul:1,switchTime:.45,chargeTime:0,pierce:1,noise:110,tracer:`#ffe08a`,slots:[`scope`,`barrel`,`mag`,`stock`],spawnWeight:10,desc:`扱いやすい万能の連射銃。安定した反動で中距離が得意。`,view:{len:.62,barrel:.22,body:`#2c3a52`,accent:`#ffb347`,magStyle:`box`,height:.13,stock:!0},sfx:{freq:180,noise:.9,decay:.11,thump:.8,bright:3200}},staccato:{id:`staccato`,name:`スタッカート`,nameEn:`STACCATO SMG`,cls:`smg`,clsName:`サブマシンガン`,ammo:`light`,fireMode:`auto`,rpm:900,mag:24,reload:1.8,reloadEmpty:2.2,damage:10.5,pellets:1,headMul:1.6,legMul:.9,falloffStart:18,falloffEnd:60,minDmgMul:.55,range:250,spreadHip:2,spreadAds:.35,spreadMove:.5,spreadPerShot:.2,spreadRecover:8,recoilV:.42,recoilH:.34,recoilRecover:12,adsZoom:1.25,adsTime:.14,moveMul:1.06,switchTime:.32,chargeTime:0,pierce:1,noise:90,tracer:`#ffd2a0`,slots:[`scope`,`barrel`,`mag`,`stock`],spawnWeight:10,desc:`圧倒的な連射速度。近距離の制圧に向く軽量SMG。`,view:{len:.42,barrel:.12,body:`#3a2f55`,accent:`#ff7ad9`,magStyle:`box`,height:.12,stock:!1},sfx:{freq:240,noise:1,decay:.07,thump:.5,bright:4200}},bassdrum:{id:`bassdrum`,name:`バスドラム`,nameEn:`BASS DRUM LMG`,cls:`lmg`,clsName:`ライトマシンガン`,ammo:`heavy`,fireMode:`auto`,rpm:560,mag:55,reload:4,reloadEmpty:4.6,damage:14.5,pellets:1,headMul:1.6,legMul:.85,falloffStart:55,falloffEnd:140,minDmgMul:.75,range:450,spreadHip:3,spreadAds:.3,spreadMove:1.2,spreadPerShot:.12,spreadRecover:5,recoilV:.5,recoilH:.4,recoilRecover:7,adsZoom:1.5,adsTime:.3,moveMul:.92,switchTime:.6,chargeTime:0,pierce:1,noise:130,tracer:`#aef28a`,slots:[`scope`,`barrel`,`mag`,`stock`],spawnWeight:6,desc:`大容量ドラムマガジン。制圧力は高いが取り回しは重い。`,view:{len:.72,barrel:.26,body:`#2e4a3a`,accent:`#4fd18b`,magStyle:`drum`,height:.15,stock:!0},sfx:{freq:110,noise:.8,decay:.16,thump:1.1,bright:2400}},cymbal:{id:`cymbal`,name:`シンバル`,nameEn:`CYMBAL SG`,cls:`sg`,clsName:`ショットガン`,ammo:`shell`,fireMode:`semi`,rpm:78,mag:6,reload:2.6,reloadEmpty:3,damage:9,pellets:9,headMul:1.4,legMul:.9,falloffStart:7,falloffEnd:24,minDmgMul:.12,range:60,spreadHip:4.2,spreadAds:3,spreadMove:.4,spreadPerShot:0,spreadRecover:10,recoilV:3.6,recoilH:.8,recoilRecover:14,adsZoom:1.2,adsTime:.18,moveMul:1,switchTime:.45,chargeTime:0,pierce:1,noise:100,tracer:`#ff9d7a`,slots:[`barrel`,`mag`,`stock`],spawnWeight:8,desc:`至近距離で一撃必殺。9発のペレットを散弾する。`,view:{len:.66,barrel:.3,body:`#4a3228`,accent:`#ff5d5d`,magStyle:`tube`,height:.12,stock:!0},sfx:{freq:90,noise:1,decay:.2,thump:1.4,bright:1800}},flute:{id:`flute`,name:`フルート`,nameEn:`FLUTE DMR`,cls:`dmr`,clsName:`マークスマン`,ammo:`heavy`,fireMode:`semi`,rpm:210,mag:12,reload:2.5,reloadEmpty:3,damage:36,pellets:1,headMul:2,legMul:.85,falloffStart:80,falloffEnd:220,minDmgMul:.8,range:600,spreadHip:2.2,spreadAds:.06,spreadMove:1.4,spreadPerShot:.5,spreadRecover:4,recoilV:1.15,recoilH:.3,recoilRecover:6,adsZoom:2,adsTime:.24,moveMul:.97,switchTime:.5,chargeTime:0,pierce:1,noise:120,tracer:`#c6f1ff`,slots:[`scope`,`barrel`,`mag`,`stock`],spawnWeight:6,desc:`精密な半自動。中〜遠距離を1発ずつ確実に刻む。`,view:{len:.78,barrel:.34,body:`#d8dee9`,accent:`#38e8ff`,magStyle:`box`,height:.11,stock:!0},sfx:{freq:150,noise:.7,decay:.14,thump:.9,bright:3600}},longnote:{id:`longnote`,name:`ロングノート`,nameEn:`LONGNOTE SR`,cls:`sniper`,clsName:`スナイパー`,ammo:`sniper`,fireMode:`semi`,rpm:48,mag:5,reload:3.1,reloadEmpty:3.6,damage:88,pellets:1,headMul:2.2,legMul:.8,falloffStart:200,falloffEnd:500,minDmgMul:.9,range:900,spreadHip:3.4,spreadAds:0,spreadMove:2,spreadPerShot:.8,spreadRecover:3,recoilV:2.4,recoilH:.4,recoilRecover:6,adsZoom:4,adsTime:.3,moveMul:.9,switchTime:.7,chargeTime:0,pierce:1,noise:160,tracer:`#ffffff`,slots:[`scope`,`barrel`,`mag`,`stock`],spawnWeight:3,desc:`一発の重みを響かせる長距離狙撃銃。頭部ヒットで大打撃。`,view:{len:.98,barrel:.46,body:`#232b3d`,accent:`#7cb8ff`,magStyle:`box`,height:.11,stock:!0},sfx:{freq:70,noise:.8,decay:.3,thump:1.6,bright:2e3}},metronome:{id:`metronome`,name:`メトロノーム`,nameEn:`METRONOME PS`,cls:`pistol`,clsName:`ハンドガン`,ammo:`light`,fireMode:`semi`,rpm:420,mag:14,reload:1.4,reloadEmpty:1.7,damage:19,pellets:1,headMul:1.8,legMul:.85,falloffStart:22,falloffEnd:70,minDmgMul:.6,range:200,spreadHip:1.8,spreadAds:.25,spreadMove:.7,spreadPerShot:.4,spreadRecover:8,recoilV:.7,recoilH:.25,recoilRecover:12,adsZoom:1.2,adsTime:.11,moveMul:1.08,switchTime:.2,chargeTime:0,pierce:1,noise:70,tracer:`#fff3b0`,slots:[`scope`,`barrel`,`mag`],spawnWeight:6,desc:`全員の初期装備。軽くて信頼できるサイドアーム。`,view:{len:.24,barrel:.1,body:`#4a4f66`,accent:`#ffd23f`,magStyle:`none`,height:.14,stock:!1},sfx:{freq:260,noise:.9,decay:.08,thump:.5,bright:4e3}},harp:{id:`harp`,name:`ハープ`,nameEn:`HARP ARC`,cls:`energy`,clsName:`エネルギー`,ammo:`energy`,fireMode:`charge`,rpm:120,mag:18,reload:2.4,reloadEmpty:2.4,damage:34,pellets:1,headMul:1.7,legMul:.9,falloffStart:70,falloffEnd:180,minDmgMul:.7,range:500,spreadHip:1.6,spreadAds:.1,spreadMove:.8,spreadPerShot:.25,spreadRecover:6,recoilV:.5,recoilH:.1,recoilRecover:10,adsZoom:1.5,adsTime:.2,moveMul:.98,switchTime:.45,chargeTime:.32,pierce:2,noise:60,tracer:`#6af7ff`,slots:[`scope`,`barrel`,`mag`],spawnWeight:4,desc:`短いチャージで放つ共鳴弾。最大2体まで貫通する。`,view:{len:.56,barrel:.2,body:`#1d3340`,accent:`#6af7ff`,magStyle:`cell`,height:.14,stock:!1},sfx:{freq:520,noise:.25,decay:.2,thump:.3,bright:6e3}}},wu=Object.values(Cu),Tu=`metronome`,Eu={1:{name:`コモン`,color:`#cfd8e3`,css:`common`},2:{name:`レア`,color:`#4aa8ff`,css:`rare`},3:{name:`エピック`,color:`#b66bff`,css:`epic`},4:{name:`レジェンド`,color:`#ffc43d`,css:`legend`}},Du={patch:{id:`patch`,name:`パッチ`,useTime:3,hp:25,shield:0,stack:5,desc:`体力+25`,color:`#58e08a`,key:4},kit:{id:`kit`,name:`メディキット`,useTime:7,hp:100,shield:0,stack:2,desc:`体力全回復`,color:`#3cff9e`,key:5},cell:{id:`cell`,name:`シールドセル`,useTime:3,hp:0,shield:25,stack:5,desc:`シールド+25`,color:`#4aa8ff`,key:6},battery:{id:`battery`,name:`シールドバッテリー`,useTime:5,hp:0,shield:9999,stack:2,desc:`シールド全回復`,color:`#7ad0ff`,key:7}},Ou=[0,50,75,100,125],ku=[`なし`,`ライトアーマー`,`ミディアムアーマー`,`ヘビーアーマー`,`レジェンドアーマー`],Au=[0,.1,.2,.3,.4],ju=[`なし`,`ライトヘルム`,`ミディアムヘルム`,`ヘビーヘルム`,`レジェンドヘルム`],Mu=[`なし`,`ミニパック`,`ミディアムパック`,`ラージパック`,`レジェンドパック`],Nu=[1,1.2,1.5,1.8,2.2],Pu=[1,1.3,1.7,2.1,2.6],Fu=[2,4,6,8,10],Iu={light:120,heavy:100,shell:36,sniper:30,energy:90},Lu={light:30,heavy:24,shell:8,sniper:8,energy:24};function Ru(e,t){switch(e.kind){case`weapon`:return t.weapon(e.id);case`ammo`:return`${t.ammo(e.id)} ×${e.qty}`;case`heal`:return`${Du[e.id].name} ×${e.qty}`;case`attach`:return t.attach(e.id);case`armor`:return`${ku[e.tier]}`;case`helmet`:return`${ju[e.tier]}`;case`pack`:return`${Mu[e.tier]}`}}var zu=[`ar`,`smg`,`lmg`,`sg`,`dmr`,`sniper`,`pistol`,`energy`],Bu=[{id:`holo1`,name:`ホロサイト 1x`,slot:`scope`,tier:1,compat:[`ar`,`smg`,`lmg`,`pistol`,`energy`,`dmr`],mods:{scopeZoom:1.5,adsTimeMul:.95},desc:`見やすいドット照準。`},{id:`scope2`,name:`コンパクト 2x`,slot:`scope`,tier:2,compat:[`ar`,`smg`,`lmg`,`dmr`,`energy`],mods:{scopeZoom:2},desc:`2倍の光学照準。`},{id:`scope3`,name:`ズーム 3x`,slot:`scope`,tier:3,compat:[`ar`,`lmg`,`dmr`,`energy`],mods:{scopeZoom:3,adsTimeMul:1.08},desc:`3倍の光学照準。`},{id:`scope4`,name:`スナイプ 4x`,slot:`scope`,tier:3,compat:[`dmr`,`sniper`],mods:{scopeZoom:4,adsTimeMul:1.1},desc:`4倍の長距離照準。`},{id:`scope6`,name:`ロングレンズ 6x`,slot:`scope`,tier:4,compat:[`sniper`],mods:{scopeZoom:6,adsTimeMul:1.18},desc:`6倍の超長距離照準。`},{id:`stab1`,name:`スタビライザー Ⅰ`,slot:`barrel`,tier:1,compat:[`ar`,`smg`,`lmg`,`dmr`,`pistol`,`energy`],mods:{recoilMul:.88,spreadMul:.95},desc:`反動を少し抑える。`},{id:`stab2`,name:`スタビライザー Ⅱ`,slot:`barrel`,tier:3,compat:[`ar`,`smg`,`lmg`,`dmr`,`pistol`,`energy`],mods:{recoilMul:.74,spreadMul:.9},desc:`反動を大きく抑える。`},{id:`suppressor`,name:`サプレッサー`,slot:`barrel`,tier:2,compat:[`ar`,`smg`,`dmr`,`sniper`,`pistol`],mods:{noiseMul:.35,tracerDim:!0,damageMul:.96},desc:`発砲音と弾道を抑える。わずかに威力低下。`},{id:`choke`,name:`チョーク`,slot:`barrel`,tier:2,compat:[`sg`],mods:{spreadMul:.7,adsSpreadMul:.7},desc:`散弾の広がりを絞る。`},{id:`brake`,name:`リコイルブレーキ`,slot:`barrel`,tier:2,compat:[`lmg`,`sniper`,`sg`],mods:{recoilMul:.8},desc:`大口径向けの反動軽減。`},{id:`lens`,name:`共鳴レンズ`,slot:`barrel`,tier:3,compat:[`energy`],mods:{pierceAdd:1,damageMul:.94},desc:`貫通数が増える。威力はやや低下。`},{id:`mag1`,name:`エクステンド Ⅰ`,slot:`mag`,tier:1,compat:zu,mods:{magMul:1.25},desc:`装弾数 +25%。`},{id:`mag2`,name:`エクステンド Ⅱ`,slot:`mag`,tier:2,compat:zu,mods:{magMul:1.45},desc:`装弾数 +45%。`},{id:`mag3`,name:`エクステンド Ⅲ`,slot:`mag`,tier:3,compat:zu,mods:{magMul:1.65,reloadMul:.92},desc:`装弾数 +65%、リロードも速い。`},{id:`quick`,name:`クイックマグ`,slot:`mag`,tier:4,compat:[`ar`,`smg`,`lmg`,`dmr`,`pistol`,`energy`],mods:{magMul:1.3,reloadMul:.7},desc:`装弾数 +30%、リロード大幅短縮。`},{id:`stock1`,name:`スタンダードストック`,slot:`stock`,tier:1,compat:[`ar`,`smg`,`lmg`,`dmr`,`sniper`,`sg`],mods:{adsTimeMul:.88,switchMul:.9},desc:`ADSと持ち替えが速くなる。`},{id:`stock2`,name:`スナイパーストック`,slot:`stock`,tier:3,compat:[`dmr`,`sniper`,`lmg`],mods:{adsTimeMul:.8,adsSpreadMul:.7,recoilMul:.92},desc:`ADSが速く、拡散も小さい。`}],Vu=Object.fromEntries(Bu.map(e=>[e.id,e]));function Hu(e,t){return e.slots.includes(t.slot)&&t.compat.includes(e.cls)}function Uu(e,t){let n={mag:e.mag,reload:e.reload,reloadEmpty:e.reloadEmpty,damage:e.damage,spreadHip:e.spreadHip,spreadAds:e.spreadAds,recoilV:e.recoilV,recoilH:e.recoilH,adsZoom:e.adsZoom,adsTime:e.adsTime,noise:e.noise,tracerDim:!1,pierce:e.pierce,switchTime:e.switchTime};for(let r of e.slots){let i=t[r];if(!i)continue;let a=Vu[i];if(!a||!Hu(e,a))continue;let o=a.mods;o.scopeZoom&&(n.adsZoom=o.scopeZoom),o.magMul&&(n.mag=Math.round(n.mag*o.magMul)),o.reloadMul&&(n.reload*=o.reloadMul,n.reloadEmpty*=o.reloadMul),o.spreadMul&&(n.spreadHip*=o.spreadMul),o.adsSpreadMul&&(n.spreadAds*=o.adsSpreadMul),o.recoilMul&&(n.recoilV*=o.recoilMul,n.recoilH*=o.recoilMul),o.adsTimeMul&&(n.adsTime*=o.adsTimeMul),o.damageMul&&(n.damage*=o.damageMul),o.noiseMul&&(n.noise*=o.noiseMul),o.tracerDim&&(n.tracerDim=!0),o.pierceAdd&&(n.pierce+=o.pierceAdd),o.switchMul&&(n.switchTime*=o.switchMul)}return n}function Wu(){return{ammo:{light:0,heavy:0,shell:0,sniper:0,energy:0},heals:{patch:0,kit:0,cell:0,battery:0},spare:[],armor:0,helmet:0,pack:0}}var Gu=(e,t)=>Math.round(Iu[t]*Pu[e.pack]),Ku=(e,t)=>Math.floor(Du[t].stack*Nu[e.pack]),qu=e=>Fu[e.pack],Ju=class{def;att;mag;stats;constructor(e,t={},n){this.def=Cu[e],this.att={};for(let[e,n]of Object.entries(t)){let t=Vu[n];t&&Hu(this.def,t)&&t.slot===e&&(this.att[e]=n)}this.stats=Uu(this.def,this.att),this.mag=Math.min(n??this.stats.mag,this.stats.mag)}recompute(){this.stats=Uu(this.def,this.att),this.mag>this.stats.mag&&(this.mag=this.stats.mag)}attach(e){let t=Vu[e];if(!t||!Hu(this.def,t))return{ok:!1,overflow:0};let n=this.att[t.slot];this.att[t.slot]=e;let r=this.mag;return this.recompute(),{ok:!0,replaced:n,overflow:Math.max(0,r-this.mag)}}detach(e){let t=this.att[e];if(!t)return{overflow:0};delete this.att[e];let n=this.mag;return this.recompute(),{id:t,overflow:Math.max(0,n-this.mag)}}};function Yu(e,t){let n=Vu[t];if(!n||!Hu(e.def,n))return`incompatible`;let r=e.att[n.slot];if(!r)return`new`;let i=Vu[r];return n.tier>i.tier?`upgrade`:n.tier===i.tier?(n.id,i.id,`same`):`worse`}var Xu=1.8,Zu=1.2,Qu=.75,$u=1.62,ed=1.08,td=.85,nd=.55,rd=5.6,id=8.6,ad=3.2,od=1.5,sd=7.6;function cd(){return{moveX:0,moveZ:0,dyaw:0,dpitch:0,jump:!1,jumpPressed:!1,crouch:!1,crouchPressed:!1,sprint:!1,fire:!1,firePressed:!1,ads:!1,reload:!1,slot:-1,ability:!1,ultimate:!1,heal:null,interact:!1,interactPressed:!1}}var ld=class{x=0;y=0;z=0;vx=0;vy=0;vz=0;r=.4;h=Xu;grounded=!1;landSpeed=0;bonked=!1;id;name;team;isPlayer=!1;isDummy=!1;heroId;hero;skin=``;ai=null;yaw=0;pitch=0;recoilP=0;recoilY=0;hp=100;maxHp=100;shield=0;state=`alive`;downHp=0;reviveProgress=0;reviver=null;phase=`ground`;crouching=!1;sliding=!1;slideT=0;slideCd=0;sprinting=!1;adsT=0;wantsAds=!1;vault=null;coyote=0;jumpBuf=0;stepOffset=0;walkCycle=0;stride=0;eyeH=$u;landDip=0;inv=Wu();weapons=[null,null];slot=0;switchT=0;reloadT=0;reloadDur=0;cooldown=0;heat=0;chargeT=0;dryClick=0;kick=0;fireLock=0;heal=null;cd=[0,0];abilityFlash=[0,0];status={slow:0,slowMul:1,jam:0,cloak:0,boost:0,boostMul:1,overdrive:0,reveal:0,stun:0,dome:0,lane:0,jamTag:0};kills=0;damageDealt=0;downs=0;placement=0;aliveTime=0;lastDamager=null;lastHitT=-99;lastDmgDir=0;killedBy=``;zoneT=0;landed=!1;lastShotT=-99;noiseT=0;dash=null;constructor(e,t,n,r){this.id=e,this.name=t,this.team=n,this.heroId=r,this.hero=Yl(r),this.maxHp=this.hero.hp,this.hp=this.maxHp,this.cd=[0,this.hero.ult.cooldown*.65]}get alive(){return this.state===`alive`}get shieldMax(){return Ou[this.inv.armor]}get weapon(){return this.weapons[this.slot]}get speedH(){return Math.hypot(this.vx,this.vz)}get isReloading(){return this.reloadT>0}get hitHeight(){return this.state===`down`?Qu:this.sliding?1:this.crouching?Zu:Xu}setHero(e){this.heroId=e,this.hero=Yl(e),this.maxHp=this.hero.hp,this.hp=Math.min(this.hp,this.maxHp),this.cd=[0,this.hero.ult.cooldown*.65]}eyePos(e=hu()){return e.x=this.x,e.y=this.y+this.eyeH+this.stepOffset,e.z=this.z,e}aimDir(e=hu()){return _u(this.yaw+this.recoilY,this.pitch+this.recoilP,e)}viewYaw(){return this.yaw+this.recoilY}viewPitch(){return this.pitch+this.recoilP}get speedMul(){let e=this.hero.speedMul;return this.status.slow>0&&(e*=this.status.slowMul),this.status.boost>0&&(e*=this.status.boostMul),this.status.overdrive>0&&(e*=1.08),this.status.jamTag>0&&(e*=.88),this.status.lane>0&&(e*=1.45),e}update(e,t,n){if(this.state===`dead`)return;this.aliveTime+=t;let r=this.status;r.slow=Math.max(0,r.slow-t),r.jam=Math.max(0,r.jam-t),r.cloak=Math.max(0,r.cloak-t),r.boost=Math.max(0,r.boost-t),r.overdrive=Math.max(0,r.overdrive-t),r.reveal=Math.max(0,r.reveal-t),r.stun=Math.max(0,r.stun-t),r.dome=Math.max(0,r.dome-t),r.lane=Math.max(0,r.lane-t),r.jamTag=Math.max(0,r.jamTag-t),this.abilityFlash[0]=Math.max(0,this.abilityFlash[0]-t),this.abilityFlash[1]=Math.max(0,this.abilityFlash[1]-t);for(let e=0;e<2;e++)this.cd[e]=Math.max(0,this.cd[e]-t);this.slideCd=Math.max(0,this.slideCd-t),this.kick=Math.max(0,this.kick-t*6),this.fireLock=Math.max(0,this.fireLock-t),this.landDip=fu(this.landDip,0,10,t),this.stepOffset=fu(this.stepOffset,0,14,t),(this.state===`alive`||this.state===`down`)&&(this.yaw+=e.dyaw,this.pitch=uu(this.pitch+e.dpitch,-1.5,1.5)),this.phase!==`ship`&&(this.phase===`dive`||this.phase===`chute`?this.skydive(e,t,n):this.state===`down`?this.crawl(e,t,n):(this.moveGround(e,t,n),this.weaponTick(e,t,n),this.healTick(e,t,n),e.ability&&n.abilities.use(this,0),e.ultimate&&n.abilities.use(this,1)))}skydive(e,t,n){let r=n.world;this.x=uu(this.x,-238,238),this.z=uu(this.z,-238,238);let i=r.groundAt(this.x,this.z,9999,.3,0),a=this.y-i;this.phase===`dive`&&a<55&&(this.phase=`chute`);let o,s,c,l=-Math.sin(this.yaw),u=-Math.cos(this.yaw);if(this.phase===`dive`){let e=uu((-this.pitch-.15)/1.2,0,1),t=du(36,9,e),n=du(26,62,e);o=l*t,s=u*t,c=-n}else o=l*14,s=u*14,c=-9,o+=Math.cos(this.yaw)*e.moveX*4,s+=-Math.sin(this.yaw)*e.moveX*4;this.vx=fu(this.vx,o,2.4,t),this.vz=fu(this.vz,s,2.4,t),this.vy=fu(this.vy,c,2.6,t),this.x+=this.vx*t,this.y+=this.vy*t,this.z+=this.vz*t;let d=r.groundAt(this.x,this.z,this.y+.5,this.r,.5);this.y<=d+.02&&(this.y=d,this.phase=`ground`,this.grounded=!0,this.landed=!0,this.vx*=.3,this.vz*=.3,this.vy=0,n.emit(`land`,{actor:this,speed:6,hard:!1})),this.x=uu(this.x,-238,238),this.z=uu(this.z,-238,238)}groundGradient(e){let t=.6;return{gx:(e.heightAt(this.x+t,this.z)-e.heightAt(this.x-t,this.z))/(2*t),gz:(e.heightAt(this.x,this.z+t)-e.heightAt(this.x,this.z-t))/(2*t)}}setStance(e,t){let n=this.sliding?1:t?Zu:Xu;n>this.h&&!e.clearAt(this.x,this.y,this.z,this.r*.95,n)||(this.h=n,this.crouching=this.h<1.75&&!this.sliding)}moveGround(e,t,n){let r=n.world,i=this.status;if(this.vault){let e=this.vault;e.t+=t;let n=uu(e.t/e.dur,0,1),r=n*n*(3-2*n);if(this.x=du(e.fx,e.tx,r),this.z=du(e.fz,e.tz,r),this.y=du(e.fy,e.ty,Math.min(1,r*1.25))+Math.sin(n*Math.PI)*.28,this.vx=this.vz=this.vy=0,this.grounded=!1,n>=1){this.vault=null,this.y=e.ty,this.grounded=!0;let t=e.tx-e.fx,n=e.tz-e.fz,r=Math.hypot(t,n)||1;this.vx=t/r*4.5,this.vz=n/r*4.5}return}let a=i.stun>0,o=a?0:e.moveX,s=a?0:e.moveZ,c=Math.hypot(o,s);c>1&&(o/=c,s/=c);let l=Math.sin(this.yaw),u=Math.cos(this.yaw),d=-l*s+u*o,f=-u*s-l*o,p=c>.05,m=this.speedH,h=this.grounded;this.wantsAds=e.ads&&!this.sprinting&&!this.heal&&this.reloadT<=1e-4&&!!this.weapon&&!a,this.adsT=uu(this.adsT+(this.wantsAds?1:-1)*t/Math.max(.05,this.weapon?.stats.adsTime??.2),0,1);let g=e.sprint&&s>.2&&!this.wantsAds&&!this.heal&&!this.crouching&&!this.sliding&&!a;if(this.sprinting=g&&this.fireLock<=0,this.jumpBuf=e.jumpPressed?.14:Math.max(0,this.jumpBuf-t),this.coyote=this.grounded?.1:Math.max(0,this.coyote-t),!this.sliding&&e.crouchPressed&&this.grounded&&this.slideCd<=0&&m>6.3&&this.sprinting){this.sliding=!0,this.slideT=0;let e=this.heroId===`mio`?1.15:1,t=uu(Math.max(m,8.2)*1.12*e,0,12.5),r=this.vx/m,i=this.vz/m;this.vx=r*t,this.vz=i*t,this.h=1,this.crouching=!1,n.emit(`slide`,{actor:this})}if(this.sliding){this.slideT+=t;let i=this.groundGradient(r);this.vx+=-i.gx*16*t,this.vz+=-i.gz*16*t;let a=this.speedH,o=Math.hypot(i.gx,i.gz)>.18&&this.vx*-i.gx+this.vz*-i.gz>0;if(a=Math.max(0,a-(o?.8:4.4)*t),a>.01){let e=this.vx/(this.speedH||1),n=this.vz/(this.speedH||1);if(p){let r=Math.atan2(e,n),i=Math.atan2(d,f)-r;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;let a=r+uu(i,-1.3*t,1.3*t);e=Math.sin(a),n=Math.cos(a)}this.vx=e*a,this.vz=n*a}(!this.grounded||!e.crouch||a<3.8||this.jumpBuf>0)&&(this.sliding=!1,this.slideCd=.35,this.setStance(r,e.crouch),this.jumpBuf>0&&this.grounded&&(this.vy=sd,this.grounded=!1,this.jumpBuf=0,this.speedH>.1&&(this.vx*=1.08,this.vz*=1.08),n.emit(`jump`,{actor:this})))}else this.setStance(r,e.crouch||this.crouching&&!r.clearAt(this.x,this.y,this.z,this.r*.95,1.8));if(!this.sliding&&!this.dash){let e=rd;this.sprinting?e=id:this.crouching&&(e=ad),(this.adsT>.3||this.wantsAds)&&(e*=du(1,.62,this.adsT)),this.heal&&(e*=.7);let i=this.weapon?.def.moveMul??1,o=e*this.speedMul*(this.sprinting?1:i);this.heroId===`bolt`&&this.sprinting&&(o*=1);let s=d*o,c=f*o;if(this.grounded){let e=s-this.vx,n=c-this.vz,i=Math.hypot(e,n),a=m>o+.5&&p,l=(p?a?9:50:38)*t;i>l&&(e=e/i*l,n=n/i*l),this.vx+=e,this.vz+=n;let u=this.groundGradient(r),d=(this.vx*u.gx+this.vz*u.gz)/(this.speedH||1);if(d>.3){let e=1-uu((d-.3)*.6,0,.4)*t*5;this.vx*=e,this.vz*=e}}else if(p){let e=this.heroId===`vera`?1.7:1,n=uu(6-(this.vx*d+this.vz*f),0,20*e*t);this.vx+=d*n,this.vz+=f*n}this.jumpBuf>0&&(this.grounded||this.coyote>0)&&!a&&(this.vy=sd,this.grounded=!1,this.coyote=0,this.jumpBuf=0,this.crouching&&this.setStance(r,!1),n.emit(`jump`,{actor:this}))}if(p&&!this.sliding&&(e.jump||this.sprinting)&&!a&&this.tryVault(r,d,f,e.jump))return;this.dash&&(this.vx=this.dash.dx*this.dash.speed,this.vz=this.dash.dz*this.dash.speed);let _=this.y;if(r.stepBody(this,t),this.grounded&&h&&this.y-_>.04&&(this.stepOffset-=this.y-_),this.landSpeed>0){let e=this.landSpeed;if(this.landSpeed=0,e>7&&(this.landDip=Math.min(.3,e*.014),n.emit(`land`,{actor:this,speed:e,hard:e>16})),e>17&&this.heroId!==`vera`){let t=(e-17)*3;n.combat.damage(this,null,t,{source:`fall`,head:!1,bypassShield:!1})}this.heroId!==`mio`&&e>9&&this.sliding===!1&&(this.vx*=.82,this.vz*=.82)}if(this.bonked&&(this.vy=Math.min(this.vy,0)),this.grounded&&!this.sliding){let e=this.speedH;if(e>1.5){this.stride+=e*t,this.walkCycle+=e*t*.9;let r=this.sprinting?2.3:this.crouching?1.7:1.9;this.stride>r&&(this.stride=0,this.heroId!==`kiri`&&n.emit(`footstep`,{actor:this,loud:this.sprinting?2:+!this.crouching}))}}let v=this.sliding?td:this.crouching?ed:$u;this.eyeH=fu(this.eyeH,v,16,t)}tryVault(e,t,n,r){let i=Math.hypot(t,n);if(i<.1)return!1;let a=t/i,o=n/i,s=this.r+.32,c=this.x+a*s,l=this.z+o*s,u=e.query(c-.05,l-.05,c+.05,l+.05),d=null;for(let e of u){if(c<=e.minX||c>=e.maxX||l<=e.minZ||l>=e.maxZ)continue;let t=e.maxY-this.y,n=this.grounded?r?1.5:1.25:1.3;t<.62||t>n||e.minY>this.y+1||(!d||e.maxY>d.maxY)&&(d=e)}if(!d)return!1;let f=this.x+a*(s+.45),p=this.z+o*(s+.45);return(f<=d.minX+.1||f>=d.maxX-.1||p<=d.minZ+.1||p>=d.maxZ-.1)&&(f=c,p=l),e.clearAt(f,d.maxY,p,this.r*.9,1.2,d)?(this.vault={t:0,dur:.34+(d.maxY-this.y)*.1,fx:this.x,fy:this.y,fz:this.z,tx:f,ty:d.maxY,tz:p},!0):!1}crawl(e,t,n){let r=n.world,i=e.moveX,a=e.moveZ,o=Math.hypot(i,a)||1,s=(-Math.sin(this.yaw)*a+Math.cos(this.yaw)*i)/Math.max(1,o),c=(-Math.cos(this.yaw)*a-Math.sin(this.yaw)*i)/Math.max(1,o),l=Math.hypot(i,a)>.05?od:0;this.vx=fu(this.vx,s*l,8,t),this.vz=fu(this.vz,c*l,8,t),this.h=Qu,this.crouching=!1,this.sliding=!1,this.sprinting=!1,this.adsT=0,this.heal=null,this.reloadT=0,r.stepBody(this,t),this.eyeH=fu(this.eyeH,nd,10,t),this.noiseT=0}startReload(e){let t=this.weapon;if(!t||this.reloadT>0||this.switchT>0||t.mag>=t.stats.mag||this.inv.ammo[t.def.ammo]<=0)return;this.heal=null;let n=this.status.overdrive>0?.6:1;this.reloadDur=(t.mag===0?t.stats.reloadEmpty:t.stats.reload)*n,this.reloadT=this.reloadDur,this.chargeT=0,e.emit(`reload`,{actor:this,dur:this.reloadDur,empty:t.mag===0})}weaponTick(e,t,n){this.cooldown=Math.max(0,this.cooldown-t),this.switchT=Math.max(0,this.switchT-t),this.dryClick=Math.max(0,this.dryClick-t);let r=this.weapon;if(r){this.heat=Math.max(0,this.heat-r.def.spreadRecover*t);let n=e.fire&&this.cooldown>0,i=r.def.recoilRecover*(n?.35:1)*lu*t;this.recoilP=this.recoilP>0?Math.max(0,this.recoilP-i):Math.min(0,this.recoilP+i),this.recoilY=this.recoilY>0?Math.max(0,this.recoilY-i):Math.min(0,this.recoilY+i)}else this.recoilP=fu(this.recoilP,0,10,t),this.recoilY=fu(this.recoilY,0,10,t);if(e.slot>=0&&e.slot!==this.slot&&this.weapons[e.slot]&&this.state===`alive`){this.slot=e.slot,this.switchT=this.weapons[e.slot].stats.switchTime,this.reloadT=0,this.chargeT=0,this.heal=null,this.heat=0,n.emit(`switch`,{actor:this});return}let i=this.weapon;if(!i)return;if(e.reload&&this.reloadT<=0&&this.startReload(n),this.reloadT>0){if(this.reloadT-=t,this.reloadT<=0){this.reloadT=0;let e=i.stats.mag-i.mag,t=Math.min(e,this.inv.ammo[i.def.ammo]);i.mag+=t,this.inv.ammo[i.def.ammo]-=t,n.emit(`reloadDone`,{actor:this})}return}let a=this.sprinting&&this.speedH>6,o=this.state===`alive`&&this.switchT<=0&&!this.heal&&!this.vault&&!a&&this.status.stun<=0;if(e.fire&&o){if(i.mag<=0){this.inv.ammo[i.def.ammo]>0?this.startReload(n):this.dryClick<=0&&e.firePressed&&(this.dryClick=.3,n.emit(`dry`,{actor:this}));return}i.def.fireMode===`charge`?this.cooldown<=0&&(this.chargeT+=t,this.chargeT>=i.def.chargeTime&&(this.chargeT=0,this.shoot(i,n))):this.cooldown<=0&&(i.def.fireMode===`auto`||e.firePressed)&&this.shoot(i,n)}else e.fire||(this.chargeT=0)}currentSpread(){let e=this.weapon;if(!e)return 0;let t=du(e.stats.spreadHip,e.stats.spreadAds,this.adsT),n=1+e.def.spreadMove*uu(this.speedH/8,0,1),r=this.grounded?1:1.6,i=this.crouching?.85:1;return t*n*r*i+this.heat}shoot(e,t){let n=this.status.overdrive>0?1.25:1;this.cooldown=60/(e.def.rpm*n),--e.mag,this.lastShotT=t.time;let r=this.eyePos(),i=this.aimDir(),a=this.currentSpread()*lu,o={x:0,y:1,z:0},s=i.y*o.z-i.z*o.y,c=i.z*o.x-i.x*o.z,l=i.x*o.y-i.y*o.x,u=Math.hypot(s,c,l)||1;s/=u,c/=u,l/=u;let d=c*i.z-l*i.y,f=l*i.x-s*i.z,p=s*i.y-c*i.x,m=e.def.pellets;for(let n=0;n<m;n++){let o=Math.sqrt(t.rng.next())*a,u=t.rng.next()*Math.PI*2,m=Math.cos(u)*o,h=Math.sin(u)*o,g=i.x+s*m+d*h,_=i.y+c*m+f*h,v=i.z+l*m+p*h,y=Math.hypot(g,_,v);g/=y,_/=y,v/=y,t.combat.fire(this,r,{x:g,y:_,z:v},e,n)}let h=du(1,.78,this.adsT);this.recoilP+=e.stats.recoilV*lu*h*(.85+t.rng.next()*.3),this.recoilY+=(t.rng.next()-.5)*2*e.stats.recoilH*lu*h,this.recoilP=Math.min(this.recoilP,.12+e.stats.recoilV*lu*14),this.heat+=e.def.spreadPerShot,this.kick=1,this.fireLock=.18,this.status.cloak>0&&(this.status.cloak=0),t.emit(`gunshot`,{actor:this,weapon:e,pos:{x:r.x,y:r.y,z:r.z},noise:e.stats.noise}),e.mag<=0&&this.inv.ammo[e.def.ammo]}healTick(e,t,n){if(this.state!==`alive`)this.heal=null;else if(e.heal&&!this.heal&&this.startHeal(e.heal===`auto`?this.pickAutoHeal():e.heal,n),this.heal){if(e.firePressed||this.vault){this.heal=null;return}if(this.heal.t+=t,this.heal.t>=this.heal.dur){let e=Du[this.heal.id];--this.inv.heals[this.heal.id],this.hp=Math.min(this.maxHp,this.hp+e.hp),this.shield=Math.min(this.shieldMax,this.shield+e.shield),n.emit(`healDone`,{actor:this,id:this.heal.id}),this.heal=null}}}pickAutoHeal(){let e=this.inv.heals,t=this.maxHp-this.hp,n=this.shieldMax-this.shield;return t>40&&e.kit>0?`kit`:t>0&&e.patch>0&&(t<=40||e.kit<=0)?`patch`:n>45&&e.battery>0?`battery`:n>0&&e.cell>0?`cell`:t>0&&e.kit>0?`kit`:n>0&&e.battery>0?`battery`:null}canHeal(e){if(this.inv.heals[e]<=0)return!1;let t=Du[e];return!(t.hp>0&&this.hp>=this.maxHp&&t.shield===0||t.shield>0&&this.shield>=this.shieldMax&&t.hp===0)}startHeal(e,t){if(!e||this.state!==`alive`||!this.canHeal(e)||this.vault)return!1;let n=Du[e],r=this.heroId===`noa`?.75:1;return this.heal={id:e,t:0,dur:n.useTime*r},this.reloadT=0,this.chargeT=0,t.emit(`healStart`,{actor:this,id:e}),!0}};function ud(e,t){let n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263);return n=Math.imul(n^n>>>13,0x4bf19f61),((n^n>>>16)>>>0)/4294967296}function dd(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=ud(n,r),l=ud(n+1,r),u=ud(n,r+1),d=ud(n+1,r+1);return du(du(c,l,o),du(u,d,o),s)*2-1}var fd=e=>80*Math.sin(e/85+.6)+10,pd=e=>80/85*Math.cos(e/85+.6),md=class{pads=[];flat=!1;heightAt(e,t){if(this.flat)return 0;let n=dd(e/60,t/60)*3.4+dd(e/23+7.3,t/23-3.1)*1+dd(e/9,t/9)*.18,r=Math.max(Math.abs(e),Math.abs(t))-230;r>0&&(n+=Math.min(r*r*.04,28));let i=Math.abs(t-fd(e))/Math.sqrt(1+pd(e)**2);n-=9.5*(1-pu(6,21,i));for(let r of this.pads){let i=Math.hypot(e-r.x,t-r.z);if(i<r.r+r.blend){let e=1-pu(r.r,r.r+r.blend,i);n=du(n,r.h,e)}}return n}inRift(e,t){return Math.abs(t-fd(e))/Math.sqrt(1+pd(e)**2)<12}},hd=.56,gd=8,_d=class{boxes=[];terrain=new md;grid=new Map;stamp=1;key(e,t){return(e+100)*1e3+(t+100)}add(e){this.boxes.push(e);let t=Math.floor(e.minX/gd),n=Math.floor(e.maxX/gd),r=Math.floor(e.minZ/gd),i=Math.floor(e.maxZ/gd);for(let a=t;a<=n;a++)for(let t=r;t<=i;t++){let n=this.key(a,t),r=this.grid.get(n);r||this.grid.set(n,r=[]),r.push(e)}return e}heightAt(e,t){return this.terrain.heightAt(e,t)}query(e,t,n,r,i=[]){i.length=0;let a=++this.stamp,o=Math.floor(e/gd),s=Math.floor(n/gd),c=Math.floor(t/gd),l=Math.floor(r/gd);for(let u=o;u<=s;u++)for(let o=c;o<=l;o++){let s=this.grid.get(this.key(u,o));if(s)for(let o of s)o.q!==a&&(o.q=a,o.maxX<e||o.minX>n||o.maxZ<t||o.minZ>r||i.push(o))}return i}tmp=[];groundAt(e,t,n,r,i=hd){let a=this.terrain.heightAt(e,t),o=this.query(e-r,t-r,e+r,t+r,this.tmp);for(let s of o)if(s.maxY<=n+i+.001&&s.maxY>a){let n=Math.max(s.minX,Math.min(e,s.maxX)),i=Math.max(s.minZ,Math.min(t,s.maxZ));(n-e)**2+(i-t)**2<=r*r&&(a=s.maxY)}return a}stepBody(e,t){let n=Math.hypot(e.vx,e.vz)+Math.abs(e.vy),r=Math.max(1,Math.min(8,Math.ceil(n*t/.28))),i=t/r;for(let t=0;t<r;t++)this.sub(e,i);e.x<-244&&(e.x=-244,e.vx=Math.max(0,e.vx)),e.x>244&&(e.x=244,e.vx=Math.min(0,e.vx)),e.z<-244&&(e.z=-244,e.vz=Math.max(0,e.vz)),e.z>244&&(e.z=244,e.vz=Math.min(0,e.vz))}sub(e,t){let n=this.terrain,r=e.x+e.vx*t,i=e.z+e.vz*t;if((e.grounded||e.y-n.heightAt(e.x,e.z)<.3)&&n.heightAt(r,i)>e.y+.56){let t=n.heightAt(r,e.z),a=n.heightAt(e.x,i);t<=e.y+.56?(i=e.z,e.vz=0):a<=e.y+.56?(r=e.x,e.vx=0):(r=e.x,i=e.z,e.vx=0,e.vz=0)}for(let t=0;t<3;t++){let t=this.query(r-e.r,i-e.r,r+e.r,i+e.r,this.tmp),n=!1;for(let a of t){if(a.maxY<=e.y+.56||a.minY>=e.y+e.h)continue;let t=Math.max(a.minX,Math.min(r,a.maxX)),o=Math.max(a.minZ,Math.min(i,a.maxZ)),s=r-t,c=i-o,l=s*s+c*c;if(l>=e.r*e.r)continue;if(n=!0,l>1e-8){let n=Math.sqrt(l);s/=n,c/=n,r=t+s*e.r,i=o+c*e.r}else{let t=r-a.minX,n=a.maxX-r,o=i-a.minZ,l=a.maxZ-i,u=Math.min(t,n,o,l);u===t?(r=a.minX-e.r,s=-1,c=0):u===n?(r=a.maxX+e.r,s=1,c=0):u===o?(i=a.minZ-e.r,s=0,c=-1):(i=a.maxZ+e.r,s=0,c=1)}let u=e.vx*s+e.vz*c;u<0&&(e.vx-=u*s,e.vz-=u*c)}if(!n)break}e.x=r,e.z=i,e.vy-=24*t,e.vy<-70&&(e.vy=-70);let a=e.y+e.vy*t,o=this.groundAt(e.x,e.z,e.y,e.r*.8);if(e.bonked=!1,e.vy>0){let t=this.query(e.x-e.r,e.z-e.r,e.x+e.r,e.z+e.r,this.tmp);for(let n of t){if(n.minY<e.y+e.h*.6)continue;let t=Math.max(n.minX,Math.min(e.x,n.maxX)),r=Math.max(n.minZ,Math.min(e.z,n.maxZ));(t-e.x)**2+(r-e.z)**2>e.r*e.r||a+e.h>n.minY&&(a=n.minY-e.h,e.vy=0,e.bonked=!0)}}e.grounded&&e.vy<=0&&e.y-o<.5&&e.y-o>-.56?(e.y=o,e.vy=0,e.grounded=!0):a<=o+1e-4&&e.vy<=0?(!e.grounded&&e.vy<-3&&(e.landSpeed=Math.max(e.landSpeed,-e.vy)),e.y=o,e.vy=0,e.grounded=!0):(e.y=a,e.grounded=!1),e.grounded||this.unstick(e)}unstick(e){let t=this.query(e.x,e.z,e.x,e.z,this.tmp);for(let n of t)e.x>n.minX&&e.x<n.maxX&&e.z>n.minZ&&e.z<n.maxZ&&e.y+.05<n.maxY&&e.y+e.h>n.minY+.05&&e.y>n.minY&&(e.y=n.maxY,e.vy=0,e.grounded=!0)}clearAt(e,t,n,r,i,a){let o=this.query(e-r,n-r,e+r,n+r,this.tmp);for(let s of o){if(s===a||s.maxY<=t+.02||s.minY>=t+i)continue;let o=Math.max(s.minX,Math.min(e,s.maxX)),c=Math.max(s.minZ,Math.min(n,s.maxZ));if((o-e)**2+(c-n)**2<r*r)return!1}return this.terrain.heightAt(e,n)<=t+.5}raycast(e,t,n,r={}){let i=n,a,o=[0,1,0],s=e.x+t.x*n,c=e.z+t.z*n,l=Math.floor(e.x/gd),u=Math.floor(e.z/gd),d=Math.floor(s/gd),f=Math.floor(c/gd),p=t.x>0?1:-1,m=t.z>0?1:-1,h=t.x===0?1/0:Math.abs(gd/t.x),g=t.z===0?1/0:Math.abs(gd/t.z),_=t.x===0?1/0:(t.x>0?(l+1)*gd-e.x:e.x-l*gd)/Math.abs(t.x),v=t.z===0?1/0:(t.z>0?(u+1)*gd-e.z:e.z-u*gd)/Math.abs(t.z),y=++this.stamp,b=0;for(;;){let n=this.grid.get(this.key(l,u));if(n)for(let s of n){if(s.q===y||(s.q=y,r.bulletOnly&&!s.bullet))continue;let n=vd(e,t,s,i);n&&n.t<i&&(i=n.t,a=s,o=n.n)}if(Math.min(_,v)>i||l===d&&u===f||++b>400)break;_<v?(_+=h,l+=p):(v+=g,u+=m)}if(r.terrain!==!1){let r=1.5,s=Math.min(i,n),c=0,l=e.y-this.terrain.heightAt(e.x,e.z);for(let n=r;n<=s+r;n+=r){let r=Math.min(n,s),u=e.x+t.x*r,d=e.y+t.y*r,f=e.z+t.z*r,p=d-this.terrain.heightAt(u,f);if(p<0&&l>=0){let n=c,s=r;for(let r=0;r<8;r++){let r=(n+s)/2;e.y+t.y*r-this.terrain.heightAt(e.x+t.x*r,e.z+t.z*r)>=0?n=r:s=r}s<i&&(i=s,a=void 0,o=[0,1,0]);break}if(c=r,l=p,r>=s)break}}return{t:i,box:a,nx:o[0],ny:o[1],nz:o[2]}}los(e,t){let n=t.x-e.x,r=t.y-e.y,i=t.z-e.z,a=Math.hypot(n,r,i);if(a<.01)return!0;let o={x:n/a,y:r/a,z:i/a};return this.raycast(e,o,a-.05,{bulletOnly:!0}).t>=a-.06}};function vd(e,t,n,r){let i=0,a=r,o=0,s=0,c=0,l=[[e.x,t.x,n.minX,n.maxX,0],[e.y,t.y,n.minY,n.maxY,1],[e.z,t.z,n.minZ,n.maxZ,2]];for(let[e,t,n,r,u]of l){if(Math.abs(t)<1e-9){if(e<n||e>r)return null;continue}let l=(n-e)/t,d=(r-e)/t,f=-1;if(l>d){let e=l;l=d,d=e,f=1}if(l>i&&(i=l,o=s=c=0,u===0?o=f:u===1?s=f:c=f),d<a&&(a=d),i>a)return null}return i<0||i>r?null:{t:i,n:[o,s,c]}}function yd(e,t,n,r,i,a,o){let s=e.x-n,c=e.y-r,l=e.z-i,u=s*t.x+c*t.y+l*t.z,d=s*s+c*c+l*l-a*a,f=u*u-d;if(f<0)return-1;let p=Math.sqrt(f),m=-u-p;return m<0&&(m=-u+p),m<0||m>o?-1:m}function bd(e,t,n,r){return e<=t?1:e>=n?r:du(1,r,(e-t)/(n-t))}function xd(e,t=[]){t.length=0;let n=e.hitHeight/1.8;if(e.state===`down`){let n=-Math.sin(e.yaw),r=-Math.cos(e.yaw);return t.push([e.x+n*.55,e.y+.3,e.z+r*.55,.2,`head`]),t.push([e.x+n*.15,e.y+.3,e.z+r*.15,.3,`body`]),t.push([e.x-n*.3,e.y+.28,e.z-r*.3,.28,`body`]),t.push([e.x-n*.7,e.y+.25,e.z-r*.7,.24,`leg`]),t}return t.push([e.x,e.y+1.62*n,e.z,.21,`head`]),t.push([e.x,e.y+1.28*n,e.z,.3,`body`]),t.push([e.x,e.y+.95*n,e.z,.29,`body`]),t.push([e.x,e.y+.6*n,e.z,.26,`leg`]),t.push([e.x,e.y+.25*n,e.z,.24,`leg`]),t}var Sd=[];function Cd(e,t,n,r){let i=e.y+e.hitHeight*.5;if(yd(t,n,e.x,i,e.z,1.2,r)<0)return null;let a=null;for(let[i,o,s,c,l]of xd(e,Sd)){let e=yd(t,n,i,o,s,c,r);e>=0&&(!a||e<a.t||l===`head`&&e<a.t+.15)&&(!a||e<a.t-1e-6||l===`head`)&&(a={t:e,part:l})}return a}var wd=class{m;constructor(e){this.m=e}fire(e,t,n,r,i){let a=this.m,o=r.def,s=r.stats,c=o.range,l=a.world.raycast(t,n,c,{bulletOnly:!0}),u=l.t,d=a.abilities.rayWalls(t,n,u,e.team);d&&d.t<u&&(u=d.t);let f=[];for(let r of a.actors){if(r===e||r.team===e.team||r.state===`dead`||r.phase===`ship`)continue;let i=Cd(r,t,n,u);i&&f.push({a:r,t:i.t,part:i.part})}f.sort((e,t)=>e.t-t.t);let p=s.pierce,m=u,h=!1;for(let r of f){if(p<=0)break;p--,h=!0;let i=r.t,c=s.damage*bd(i,o.falloffStart,o.falloffEnd,o.minDmgMul);r.part===`head`?c*=o.headMul:r.part===`leg`&&(c*=o.legMul);let l={x:t.x+n.x*r.t,y:t.y+n.y*r.t,z:t.z+n.z*r.t};if(this.damage(r.a,e,c,{head:r.part===`head`,source:o.id,dir:n,fromPos:t}),a.emit(`impact`,{pos:l,nx:-n.x,ny:-n.y,nz:-n.z,kind:`actor`,mat:`body`,part:r.part}),e.heroId===`zai`&&(r.a.status.jamTag=1),p<=0){m=r.t;break}}if(!h){let r=a.abilities.rayDecoys(t,n,u,e.team);r&&(m=r.t,h=!0,a.emit(`impact`,{pos:{x:t.x+n.x*r.t,y:t.y+n.y*r.t,z:t.z+n.z*r.t},nx:0,ny:1,nz:0,kind:`actor`,mat:`holo`,part:`body`}))}if(!h&&u<c){let e=d&&d.t<=l.t,r={x:t.x+n.x*u,y:t.y+n.y*u,z:t.z+n.z*u};e?(a.abilities.damageWall(d.dep,s.damage),a.emit(`impact`,{pos:r,nx:-n.x,ny:-n.y,nz:-n.z,kind:`shield`,mat:`shield`,part:`body`})):a.emit(`impact`,{pos:r,nx:l.nx,ny:l.ny,nz:l.nz,kind:`world`,mat:l.box?.mat??`ground`,part:`body`})}h&&(m=Math.min(m,u)),a.emit(`shot`,{from:{x:t.x,y:t.y,z:t.z},dir:{x:n.x,y:n.y,z:n.z},len:m,shooter:e,color:r.stats.tracerDim?`#9aa7b8`:o.tracer,dim:s.tracerDim,pellet:i,weaponId:o.id})}damage(e,t,n,r){let i=this.m;if(e.state===`dead`||n<=0||i.state===`ended`||e.phase===`ship`)return 0;let a=n;r.head&&r.source!==`zone`&&(a*=1-Au[e.inv.helmet]),e.heroId===`garo`&&e.crouching&&e.speedH<1&&(a*=.85),e.status.dome>0&&(a*=.65),e.status.overdrive>0&&(a*=.9);let o=0,s=!1;if(e.state===`down`){let t=Math.min(e.downHp,a);e.downHp-=t,o=t}else{if(!r.bypassShield&&e.shield>0){let t=Math.min(e.shield,a);e.shield-=t,a-=t,o+=t,e.shield<=0&&(s=!0)}if(a>0){let t=Math.min(e.hp,a);e.hp-=t,o+=t}}if(e.heal=null,e.lastHitT=i.time,t&&t!==e){e.lastDamager=t,t.team!==e.team&&(t.damageDealt+=o,t.cd[1]=Math.max(0,t.cd[1]-o*.05));let n=t.x-e.x,r=t.z-e.z;e.lastDmgDir=Math.atan2(-n,-r)}else r.dir&&(e.lastDmgDir=Math.atan2(r.dir.x,r.dir.z));let c=e.state===`alive`&&e.hp<=0,l=e.state===`down`&&e.downHp<=0;return i.emit(`damage`,{victim:e,attacker:t,amount:o,head:!!r.head,shieldBreak:s,source:r.source,willDown:c||l}),c?this.onZeroHp(e,t,r):l&&this.kill(e,t,r),o}onZeroHp(e,t,n){let r=this.m;if(r.actors.filter(t=>t.team===e.team&&t!==e&&t.state===`alive`).length>0)e.state=`down`,e.hp=0,e.downHp=100,e.reviveProgress=0,e.downs+=1,e.heal=null,e.sliding=!1,e.vault=null,t&&t.team!==e.team&&(t.cd[1]=Math.max(0,t.cd[1]-6)),r.emit(`down`,{victim:e,attacker:t,source:n.source});else{let i=r.actors.filter(t=>t.team===e.team&&t.state!==`dead`);for(let t of i)t!==e&&t.state===`down`&&(t.downHp=0);for(let e of i)this.kill(e,t,n)}}kill(e,t,n){let r=this.m;e.state!==`dead`&&(e.state=`dead`,e.hp=0,e.downHp=0,e.heal=null,e.reviveProgress=0,e.vx=e.vz=0,e.killedBy=t?t.name:n.source===`zone`?`安全地帯`:n.source===`fall`?`落下`:`不明`,t&&t.team!==e.team&&(t.kills+=1,t.cd[1]=Math.max(0,t.cd[1]-10)),r.emit(`kill`,{victim:e,attacker:t,source:n.source,head:!!n.head}),r.onActorDead(e))}},Td=1,Ed=class{m;deps=[];constructor(e){this.m=e}add(e,t,n,r,i,a,o,s={}){let c={id:Td++,type:e,team:t.team,owner:t,x:n,y:r,z:i,vx:0,vy:0,vz:0,yaw:t.yaw,ttl:a,maxTtl:a,hp:1,armed:0,data:{},color:o,...s};return this.deps.push(c),this.m.emit(`deployable`,{dep:c,added:!0}),c}canUse(e,t){return!(e.state!==`alive`||e.phase!==`ground`||e.cd[t]>0||e.status.jam>0||e.status.stun>0||e.vault)}use(e,t){if(!this.canUse(e,t))return t===0&&e.status.jam>0&&e.cd[t]<=0&&this.m.emit(`abilityDenied`,{actor:e}),!1;let n=t===0?e.hero.active:e.hero.ult,r=this.m,i=_u(e.yaw,0),a=e.aimDir();switch(e.cd[t]=n.cooldown,e.abilityFlash[t]=.7,r.emit(`ability`,{actor:e,idx:t,def:n}),e.heal=null,n.id){case`dash`:e.dash={t:.26,dx:i.x,dz:i.z,speed:28,hit:null},e.grounded&&=(e.vy=1.5,!1);break;case`lane`:{let t=e.x+i.x*15,a=e.z+i.z*15;this.add(`lane`,e,t,r.world.heightAt(t,a),a,n.duration,n.color,{yaw:e.yaw,data:{len:30,w:3.4}});break}case`wall`:{let t=e.x+i.x*3.2,r=e.z+i.z*3.2;this.add(`wall`,e,t,e.y,r,n.duration,n.color,{yaw:e.yaw,hp:600,data:{w:5.6,h:2.6}});break}case`dome`:this.add(`dome`,e,e.x,e.y,e.z,n.duration,n.color,{data:{r:9}});break;case`pulse`:for(let t of r.actors)t.team!==e.team&&t.state!==`dead`&&t.phase===`ground`&&Math.hypot(t.x-e.x,t.z-e.z)<45&&(t.status.reveal=4);this.add(`fx`,e,e.x,e.y,e.z,1,n.color,{data:{kind:1,r:45}});break;case`drone`:{let t=e.x+i.x*7,a=e.z+i.z*7;this.add(`drone`,e,t,Math.max(r.world.heightAt(t,a)+1.6,e.y+1.2),a,n.duration,n.color,{data:{r:30}});break}case`pod`:this.add(`pod`,e,e.x,e.y,e.z,n.duration,n.color,{data:{r:5}});break;case`beacon`:for(let t of r.actors)t.team!==e.team||t.state===`dead`||Math.hypot(t.x-e.x,t.z-e.z)>18||(t.state===`down`&&(t.state=`alive`,t.hp=50,t.downHp=0,t.reviveProgress=0,r.emit(`revive`,{victim:t,reviver:e})),t.shield=Math.min(t.shieldMax,t.shield+50),t.hp=Math.min(t.maxHp,t.hp+15));this.add(`fx`,e,e.x,e.y,e.z,1.5,n.color,{data:{kind:2,r:18}});break;case`mine`:{let t=e.eyePos();this.add(`bomb`,e,t.x+i.x*.5,t.y-.2,t.z+i.z*.5,4,n.color,{vx:a.x*16,vy:a.y*16+3,vz:a.z*16});break}case`emp`:{let t=e.x+i.x*20,a=e.z+i.z*20;for(let i of r.actors)i.team!==e.team&&i.state!==`dead`&&i.phase===`ground`&&Math.hypot(i.x-t,i.z-a)<20&&(i.status.jam=n.duration,i.shield=Math.max(0,i.shield-35),r.emit(`jammed`,{actor:i}));this.add(`fx`,e,t,r.world.heightAt(t,a),a,1.6,n.color,{data:{kind:3,r:20}});break}case`lift`:e.vy=13.5,e.grounded=!1;break;case`pad`:this.add(`pad`,e,e.x,r.world.groundAt(e.x,e.z,e.y+.3,.3),e.z,n.duration,n.color,{yaw:e.yaw,data:{r:1.9}});break;case`charge`:e.dash={t:.5,dx:i.x,dz:i.z,speed:15.5,hit:new Set};break;case`overdrive`:e.status.overdrive=n.duration;break;case`decoy`:{let t={r:.4,h:1.8,grounded:!1,landSpeed:0,bonked:!1,x:e.x+i.x,y:e.y,z:e.z+i.z,vx:i.x*6.2,vy:0,vz:i.z*6.2};this.add(`decoy`,e,t.x,t.y,t.z,n.duration,n.color,{yaw:e.yaw,hp:40,body:t});break}case`cloak`:e.status.cloak=n.duration}return!0}rayWalls(e,t,n,r){let i=null;for(let a of this.deps){if(a.type!==`wall`||a.team===r)continue;let o=-Math.sin(a.yaw),s=-Math.cos(a.yaw),c=t.x*o+t.z*s;if(Math.abs(c)<1e-5)continue;let l=((a.x-e.x)*o+(a.z-e.z)*s)/c;if(l<=0||l>n||i&&l>=i.t)continue;let u=e.x+t.x*l,d=e.y+t.y*l,f=e.z+t.z*l,p=Math.cos(a.yaw),m=-Math.sin(a.yaw),h=(u-a.x)*p+(f-a.z)*m;Math.abs(h)>a.data.w/2||d<a.y-.2||d>a.y+a.data.h||(i={t:l,dep:a})}return i}damageWall(e,t){e.hp-=t,e.data.hit=.25,e.hp<=0&&(e.ttl=0)}rayDecoys(e,t,n,r){let i=null;for(let a of this.deps){if(a.type!==`decoy`||a.team===r)continue;let o=e.x-a.x,s=e.y-(a.y+1),c=e.z-a.z,l=o*t.x+s*t.y+c*t.z,u=o*o+s*s+c*c-.5,d=l*l-u;if(d<0)continue;let f=-l-Math.sqrt(d);f<0||f>n||i&&f>=i.t||(i={t:f,dep:a})}return i&&(i.dep.hp-=20,i.dep.hp<=0&&(i.dep.ttl=0)),i}update(e){let t=this.m;for(let n of t.actors){if(!n.dash)continue;let r=n.dash;if(r.t-=e,n.vx=r.dx*r.speed,n.vz=r.dz*r.speed,r.hit)for(let e of t.actors)e.team===n.team||e.state===`dead`||r.hit.has(e.id)||Math.hypot(e.x-n.x,e.z-n.z)<1.5&&Math.abs(e.y-n.y)<1.8&&(r.hit.add(e.id),t.combat.damage(e,n,25,{source:`ability:charge`,head:!1}),e.status.slow=1.5,e.status.slowMul=.45,e.vx+=r.dx*6,e.vz+=r.dz*6,e.vy=3.5,e.grounded=!1,t.emit(`abilityHit`,{actor:n,victim:e,id:`charge`}));if(r.t<=0){n.dash=null;let e=n.speedH,t=n.hero.id===`mio`?10:9.5;e>t&&(n.vx*=t/e,n.vz*=t/e)}}for(let n of this.deps)switch(n.ttl-=e,n.data.hit&&(n.data.hit=Math.max(0,n.data.hit-e)),n.type){case`lane`:{let e=-Math.sin(n.yaw),r=-Math.cos(n.yaw);for(let i of t.actors){if(i.team!==n.team||i.state!==`alive`||!i.grounded)continue;let t=i.x-n.x,a=i.z-n.z,o=t*e+a*r,s=t*r*-1+a*e;Math.abs(o)<n.data.len/2&&Math.abs(s)<n.data.w/2&&i.y-n.y<2.5&&(i.status.lane=.4)}break}case`dome`:for(let r of t.actors)r.team===n.team&&r.state!==`dead`&&Math.hypot(r.x-n.x,r.z-n.z)<n.data.r&&Math.abs(r.y-n.y)<8&&(r.status.dome=.3,r.state===`alive`&&(r.shield=Math.min(r.shieldMax,r.shield+2.5*e)));break;case`pod`:for(let r of t.actors)r.team===n.team&&r.state===`alive`&&Math.hypot(r.x-n.x,r.z-n.z)<n.data.r&&Math.abs(r.y-n.y)<3&&(r.hp=Math.min(r.maxHp,r.hp+4.5*e));break;case`drone`:if(n.data.tick=(n.data.tick??0)-e,n.data.tick<=0){n.data.tick=.5;for(let e of t.actors)e.team!==n.team&&e.state!==`dead`&&e.phase===`ground`&&Math.hypot(e.x-n.x,e.z-n.z)<n.data.r&&(e.status.reveal=Math.max(e.status.reveal,.9))}break;case`pad`:for(let r of t.actors){if(r.state===`dead`||r.phase!==`ground`)continue;let i=`p`+r.id;if(n.data[i]=Math.max(0,(n.data[i]??0)-e),!(n.data[i]>0)&&Math.hypot(r.x-n.x,r.z-n.z)<n.data.r&&Math.abs(r.y-n.y)<1.2){n.data[i]=1.2;let e=-Math.sin(n.yaw),a=-Math.cos(n.yaw);r.vx=e*21,r.vz=a*21,r.vy=15.5,r.grounded=!1,r.sliding=!1,r.vault=null,t.emit(`launch`,{actor:r,dep:n})}}break;case`bomb`:{n.vy-=22*e;let r=n.x+n.vx*e,i=n.y+n.vy*e,a=n.z+n.vz*e,o=t.world.groundAt(r,a,i+.3,.1,.3);t.world.los({x:n.x,y:n.y,z:n.z},{x:r,y:i,z:a})?(n.x=r,n.z=a,n.y=i):(n.vx*=-.2,n.vz*=-.2,n.vy=Math.abs(n.vy)*.2),n.y<=o+.12&&(n.y=o+.12,n.type=`mine`,n.ttl=n.owner.hero.active.duration,n.maxTtl=n.ttl,n.armed=.7,n.vx=n.vy=n.vz=0,t.emit(`deployable`,{dep:n,added:!0}));break}case`mine`:if(n.armed>0){n.armed-=e;break}for(let e of t.actors)if(e.team!==n.team&&e.state!==`dead`&&e.phase===`ground`&&Math.hypot(e.x-n.x,e.z-n.z)<3.2&&Math.abs(e.y-n.y)<2.5){n.ttl=0;for(let e of t.actors){if(e.team===n.team||e.state===`dead`)continue;let r=Math.hypot(e.x-n.x,e.z-n.z);r<4.2&&(t.combat.damage(e,n.owner,20*(1-r/6),{source:`ability:mine`,head:!1}),e.status.slow=3,e.status.slowMul=.5,e.status.jam=Math.max(e.status.jam,3),t.emit(`jammed`,{actor:e}))}t.emit(`explosion`,{x:n.x,y:n.y,z:n.z,color:n.color,r:4.2});break}break;case`decoy`:n.body&&(t.world.stepBody(n.body,e),n.x=n.body.x,n.y=n.body.y,n.z=n.body.z,n.body.grounded&&Math.hypot(n.body.vx,n.body.vz)<2&&(n.body.vx=du(n.body.vx,0,.5)))}this.deps.length,this.deps=this.deps.filter(e=>e.ttl>0||(t.emit(`deployable`,{dep:e,added:!1}),!1))}};function Dd(e,t,n){let r=Vu[t],i=[e.weapons[e.slot],e.weapons[1-e.slot]].filter(e=>!!e);for(let a of i){let i=Yu(a,t);if(i===`new`||i===`upgrade`){let i=a.attach(t);if(i.ok)return i.replaced&&n.dropItem({kind:`attach`,id:i.replaced,qty:1,tier:Vu[i.replaced].tier},e.x,e.y+.4,e.z),i.overflow>0&&(e.inv.ammo[a.def.ammo]+=i.overflow),{ok:!0,msg:`${r.name} を ${a.def.name} に装着`}}}let a=i.some(e=>Hu(e.def,r));return e.inv.spare.length<qu(e.inv)?(e.inv.spare.push(t),{ok:!0,msg:`${r.name} を所持品へ${a?``:` (対応武器なし)`}`}):{ok:!1,msg:`所持品がいっぱいです`}}function Od(e,t,n){switch(t.kind){case`weapon`:{let r=Cu[t.id],i=new Ju(t.id,t.attach??{},t.qty),a=e.weapons.findIndex(e=>!e);if(a>=0)return e.weapons[a]=i,a!==e.slot&&e.weapon||(e.slot=a,e.switchT=i.stats.switchTime),Ad(e,i),{ok:!0,msg:`${r.name} を入手`};let o=e.weapons[e.slot];return n.dropItem({kind:`weapon`,id:o.def.id,qty:o.mag,tier:kd(o),attach:{...o.att}},e.x,e.y+.4,e.z),e.weapons[e.slot]=i,e.switchT=i.stats.switchTime,e.reloadT=0,Ad(e,i),{ok:!0,msg:`${r.name} に持ち替え`}}case`ammo`:{let n=t.id,r=Gu(e.inv,n)-e.inv.ammo[n];if(r<=0)return{ok:!1,msg:`弾薬がいっぱいです`};let i=Math.min(r,t.qty);return e.inv.ammo[n]+=i,{ok:!0,msg:`弾薬 +${i}`,remaining:i<t.qty?{...t,qty:t.qty-i}:null}}case`heal`:{let n=t.id,r=Ku(e.inv,n)-e.inv.heals[n];if(r<=0)return{ok:!1,msg:`${Du[n].name} はこれ以上持てません`};let i=Math.min(r,t.qty);return e.inv.heals[n]+=i,{ok:!0,msg:`${Du[n].name} ×${i}`,remaining:i<t.qty?{...t,qty:t.qty-i}:null}}case`attach`:return Dd(e,t.id,n);case`armor`:{if(t.tier<=e.inv.armor)return{ok:!1,msg:`今の防具の方が優秀です`};let r=e.inv.armor,i=Ou[r];return e.inv.armor=t.tier,e.shield=Math.min(Ou[t.tier],e.shield+(Ou[t.tier]-i)),r>0&&n.dropItem({kind:`armor`,id:`armor`,qty:1,tier:r},e.x,e.y+.4,e.z),{ok:!0,msg:`アーマーを換装`}}case`helmet`:{if(t.tier<=e.inv.helmet)return{ok:!1,msg:`今のヘルメットの方が優秀です`};let r=e.inv.helmet;return e.inv.helmet=t.tier,r>0&&n.dropItem({kind:`helmet`,id:`helmet`,qty:1,tier:r},e.x,e.y+.4,e.z),{ok:!0,msg:`ヘルメットを換装`}}case`pack`:{if(t.tier<=e.inv.pack)return{ok:!1,msg:`今のバックパックの方が大きいです`};let r=e.inv.pack;return e.inv.pack=t.tier,r>0&&n.dropItem({kind:`pack`,id:`pack`,qty:1,tier:r},e.x,e.y+.4,e.z),{ok:!0,msg:`バックパックを換装`}}}}function kd(e){let t=1;for(let n of Object.values(e.att))n&&(t=Math.max(t,Vu[n].tier));return Math.min(4,t)}function Ad(e,t){for(let n of[...e.inv.spare]){let r=Yu(t,n);if(r===`new`||r===`upgrade`){let r=t.attach(n);r.ok&&(e.inv.spare.splice(e.inv.spare.indexOf(n),1),r.replaced&&e.inv.spare.push(r.replaced),r.overflow>0&&(e.inv.ammo[t.def.ammo]+=r.overflow))}}}function jd(e,t,n){let r=e.inv.spare[t],i=e.weapons[n];if(!r||!i)return!1;let a=i.attach(r);return a.ok?(e.inv.spare.splice(t,1),a.replaced&&e.inv.spare.push(a.replaced),a.overflow>0&&(e.inv.ammo[i.def.ammo]+=a.overflow),!0):!1}function Md(e,t,n){let r=e.weapons[t];if(!r||!r.att[n]||e.inv.spare.length>=qu(e.inv))return!1;let i=r.detach(n);return i.id?(e.inv.spare.push(i.id),i.overflow>0&&(e.inv.ammo[r.def.ammo]+=i.overflow),!0):!1}function Nd(e,t,n){let r=e.inv.spare[t];return r?(e.inv.spare.splice(t,1),n.dropItem({kind:`attach`,id:r,qty:1,tier:Vu[r].tier},e.x,e.y+.4,e.z),!0):!1}function Pd(e,t,n){let r=e.weapons[t];return r?(n.dropItem({kind:`weapon`,id:r.def.id,qty:r.mag,tier:kd(r),attach:{...r.att}},e.x,e.y+.4,e.z),e.weapons[t]=null,t===e.slot&&(e.slot=e.weapons[1-t]?1-t:t),!0):!1}function Fd(e,t,n){let r=e.inv.ammo[t];return r<=0?!1:(e.inv.ammo[t]=0,n.dropItem({kind:`ammo`,id:t,qty:r,tier:1},e.x,e.y+.4,e.z),!0)}function Id(e,t,n){let r=e.inv.heals[t];return r<=0?!1:(e.inv.heals[t]=0,n.dropItem({kind:`heal`,id:t,qty:r,tier:1},e.x,e.y+.4,e.z),!0)}function Ld(e,t){for(let n of e.weapons)n&&n.def.id!==`metronome`&&t.dropItem({kind:`weapon`,id:n.def.id,qty:n.mag,tier:kd(n),attach:{...n.att}},e.x,e.y+.4,e.z);for(let n of Object.keys(e.inv.ammo))e.inv.ammo[n]>0&&t.dropItem({kind:`ammo`,id:n,qty:e.inv.ammo[n],tier:1},e.x,e.y+.4,e.z);for(let n of Object.keys(e.inv.heals))e.inv.heals[n]>0&&t.dropItem({kind:`heal`,id:n,qty:e.inv.heals[n],tier:n===`kit`||n===`battery`?3:1},e.x,e.y+.4,e.z);for(let n of e.inv.spare)t.dropItem({kind:`attach`,id:n,qty:1,tier:Vu[n].tier},e.x,e.y+.4,e.z);e.inv.armor>0&&t.dropItem({kind:`armor`,id:`armor`,qty:1,tier:e.inv.armor},e.x,e.y+.4,e.z),e.inv.helmet>0&&t.dropItem({kind:`helmet`,id:`helmet`,qty:1,tier:e.inv.helmet},e.x,e.y+.4,e.z),e.inv.pack>0&&t.dropItem({kind:`pack`,id:`pack`,qty:1,tier:e.inv.pack},e.x,e.y+.4,e.z)}var Rd={1:[70,25,5,0],2:[45,35,17,3],3:[20,35,32,13]},zd={1:{weapon:22,ammo:26,heal:24,attach:14,armor:8,helmet:3,pack:3},2:{weapon:22,ammo:22,heal:20,attach:16,armor:10,helmet:6,pack:4},3:{weapon:22,ammo:18,heal:17,attach:18,armor:12,helmet:8,pack:5}};function Bd(e,t,n=0){let r=Rd[t].slice();return n&&(r[0]*=.4,r[1]*=1,r[2]*=1.5+n,r[3]*=1.5+n*2),e.weighted([0,1,2,3],e=>r[e])+1}function Vd(e,t,n){let r=Bu.filter(e=>Hu(t,e)&&e.tier<=n);return r.length?e.pick(r).id:null}function Hd(e,t){let n=wu.filter(t=>t.id!==`metronome`||e.chance(.5)),r=e.weighted(n,e=>e.spawnWeight),i={};if(t>=2){let n=t-1;for(let a=0;a<n;a++){let n=Vd(e,r,t);if(!n)continue;let a=Bu.find(e=>e.id===n);!i[a.slot]&&e.chance(.7)&&(i[a.slot]=n)}}return{kind:`weapon`,id:r.id,qty:r.mag,tier:t,attach:i}}function Ud(e,t,n=0){let r=zd[t],i=e.weighted(Object.keys(r),e=>r[e]),a=Bd(e,t,n);switch(i){case`weapon`:return Hd(e,a);case`ammo`:{let t=e.weighted(Object.keys(Su),e=>({light:35,heavy:26,shell:14,sniper:9,energy:16})[e]);return{kind:`ammo`,id:t,qty:Math.round(Lu[t]*(.8+a*.2)),tier:1}}case`heal`:{let t=e.weighted([`patch`,`cell`,`kit`,`battery`],e=>({patch:40,cell:30,kit:14,battery:14})[e]);return{kind:`heal`,id:t,qty:t===`patch`||t===`cell`?e.int(1,3):1,tier:t===`kit`||t===`battery`?3:1}}case`attach`:{let t=Bu.filter(e=>e.tier<=a);return{kind:`attach`,id:e.pick(t).id,qty:1,tier:Math.max(1,Math.min(a,4))}}case`armor`:return{kind:`armor`,id:`armor`,qty:1,tier:a};case`helmet`:return{kind:`helmet`,id:`helmet`,qty:1,tier:a};default:return{kind:`pack`,id:`pack`,qty:1,tier:Math.max(1,+a)}}}function Wd(e,t){let n=[],r=e.int(2,3);for(let i=0;i<r;i++)n.push(Ud(e,t,.5));return n}var Gd=[{wait:120,shrink:60,r:150,dps:2},{wait:80,shrink:55,r:92,dps:3},{wait:65,shrink:50,r:52,dps:5},{wait:55,shrink:45,r:26,dps:7},{wait:45,shrink:38,r:9,dps:10},{wait:30,shrink:30,r:.5,dps:14}],Kd=class{rng;nav;phases;phase=-1;state=`wait`;timer;cx=0;cz=0;r=330;nx=0;nz=0;nr=330;fx=0;fz=0;fr=330;dps=1;constructor(e,t,n=Gd,r=70){this.rng=e,this.nav=t,this.phases=n,this.timer=r,this.chooseNext(0)}score(e,t,n){if(!this.nav)return 1;let r=0,i=0;for(let a=0;a<16;a++){let o=a/16*Math.PI*2,s=n*.6;i++,this.nav.walkable(e+Math.cos(o)*s,t+Math.sin(o)*s)&&r++}return this.nav.walkable(e,t)&&r++,i++,r/i}chooseNext(e){let t=this.phases[Math.min(e,this.phases.length-1)];this.nr=t.r;let n=Math.max(0,this.r-t.r)*.85,r={x:this.cx,z:this.cz,s:-1};for(let e=0;e<30;e++){let e=this.rng.range(0,Math.PI*2),i=Math.sqrt(this.rng.next())*n,a=this.cx+Math.cos(e)*i,o=this.cz+Math.sin(e)*i;if(Math.hypot(a,o)+t.r>255)continue;let s=this.score(a,o,t.r);if(s>r.s&&(r={x:a,z:o,s}),s>=.85)break}if(this.nx=r.x,this.nz=r.z,this.nav&&t.r>4){let e=this.nav.nearestWalkable(this.nx,this.nz,30);e&&(this.nx=e.x,this.nz=e.z)}}get phaseDef(){return this.phase>=0?this.phases[this.phase]:null}get remaining(){return Math.max(0,this.timer)}update(e){if(this.state!==`done`){if(this.timer-=e,this.state===`wait`){if(this.timer<=0){if(this.phase+=1,this.phase>=this.phases.length){this.state=`done`;return}let e=this.phases[this.phase];this.state=`shrink`,this.timer=e.shrink,this.fx=this.cx,this.fz=this.cz,this.fr=this.r,this.dps=e.dps}}else{let e=this.phases[this.phase],t=1-Math.max(0,this.timer)/e.shrink;if(this.cx=du(this.fx,this.nx,t),this.cz=du(this.fz,this.nz,t),this.r=du(this.fr,this.nr,t),this.timer<=0){if(this.cx=this.nx,this.cz=this.nz,this.r=this.nr,this.phase+1>=this.phases.length){this.state=`done`;return}this.state=`wait`,this.timer=this.phases[this.phase+1].wait,this.chooseNext(this.phase+1)}}}}outside(e,t,n=0){return Math.hypot(e-this.cx,t-this.cz)>this.r-n}outsideNext(e,t,n=0){return Math.hypot(e-this.nx,t-this.nz)>this.nr-n}},qd=class{world;cs=1.6;n;org;blocked;pen;g;from;stamp;closed;curStamp=1;heap=[];constructor(e){this.world=e,this.n=Math.ceil(492/this.cs),this.org=-246;let t=this.n*this.n;this.blocked=new Uint8Array(t),this.pen=new Uint8Array(t),this.g=new Float32Array(t),this.from=new Int32Array(t),this.stamp=new Uint32Array(t),this.closed=new Uint32Array(t),this.build()}build(){let{n:e,cs:t,org:n,world:r}=this,i=t/2;for(let a=0;a<e;a++)for(let o=0;o<e;o++){let s=n+(o+.5)*t,c=n+(a+.5)*t,l=a*e+o;if(Math.abs(s)>238||Math.abs(c)>238){this.blocked[l]=1;continue}let u=r.heightAt(s,c);if(Math.max(Math.abs(r.heightAt(s+t,c)-u),Math.abs(r.heightAt(s-t,c)-u),Math.abs(r.heightAt(s,c+t)-u),Math.abs(r.heightAt(s,c-t)-u))>1.45){this.blocked[l]=1;continue}let d=r.query(s-i,c-i,s+i,c+i);for(let e of d)if(e.maxY>u+.6&&e.minY<u+1.8){this.blocked[l]=1;break}}let a=new Int32Array(e*e).fill(-1),o=[],s=[];for(let t=0;t<e*e;t++){if(this.blocked[t]||a[t]>=0)continue;let n=o.length,r=0;for(s.push(t),a[t]=n;s.length;){let t=s.pop();r++;let i=t%e,o=t/e|0;for(let[t,r]of[[1,0],[-1,0],[0,1],[0,-1]]){let c=i+t,l=o+r;if(c<0||l<0||c>=e||l>=e)continue;let u=l*e+c;this.blocked[u]||a[u]>=0||(a[u]=n,s.push(u))}}o.push(r)}let c=0;for(let e=1;e<o.length;e++)o[e]>o[c]&&(c=e);for(let t=0;t<e*e;t++)!this.blocked[t]&&a[t]!==c&&(this.blocked[t]=1);for(let t=1;t<e-1;t++)for(let n=1;n<e-1;n++){let r=t*e+n;if(this.blocked[r])continue;let i=0;for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++)this.blocked[r+t*e+n]&&i++;this.pen[r]=i?2:0}}idx(e,t){let n=Math.floor((e-this.org)/this.cs),r=Math.floor((t-this.org)/this.cs);return n<0||r<0||n>=this.n||r>=this.n?-1:r*this.n+n}cx(e){return this.org+(e%this.n+.5)*this.cs}cz(e){return this.org+((e/this.n|0)+.5)*this.cs}walkable(e,t){let n=this.idx(e,t);return n>=0&&!this.blocked[n]}nearestWalkable(e,t,n=20){if(this.walkable(e,t))return{x:e,z:t};let r=this.idx(e,t),i=r>=0?r%this.n:Math.floor((e-this.org)/this.cs),a=r>=0?r/this.n|0:Math.floor((t-this.org)/this.cs),o=Math.ceil(n/this.cs);for(let e=1;e<=o;e++)for(let t=-e;t<=e;t++)for(let n=-e;n<=e;n++){if(Math.max(Math.abs(n),Math.abs(t))!==e)continue;let r=i+n,o=a+t;if(r<0||o<0||r>=this.n||o>=this.n)continue;let s=o*this.n+r;if(!this.blocked[s])return{x:this.cx(s),z:this.cz(s)}}return null}lineClear(e,t,n,r){let i=Math.hypot(n-e,r-t),a=Math.ceil(i/(this.cs*.5));for(let i=0;i<=a;i++){let o=a?i/a:0,s=this.idx(e+(n-e)*o,t+(r-t)*o);if(s<0||this.blocked[s])return!1}return!0}push(e,t){let n=this.heap;n.push(e,t);let r=n.length/2-1;for(;r>0;){let e=r-1>>1;if(n[e*2]<=n[r*2])break;[n[e*2],n[r*2]]=[n[r*2],n[e*2]],[n[e*2+1],n[r*2+1]]=[n[r*2+1],n[e*2+1]],r=e}}pop(){let e=this.heap,t=e[1],n=e.pop(),r=e.pop();if(e.length){e[0]=r,e[1]=n;let t=0,i=e.length/2;for(;;){let n=t*2+1,r=n+1,a=t;if(n<i&&e[n*2]<e[a*2]&&(a=n),r<i&&e[r*2]<e[a*2]&&(a=r),a===t)break;[e[a*2],e[t*2]]=[e[t*2],e[a*2]],[e[a*2+1],e[t*2+1]]=[e[t*2+1],e[a*2+1]],t=a}}return t}findPath(e,t,n,r,i=14e3){let a=this.nearestWalkable(e,t,6),o=this.nearestWalkable(n,r,24);if(!a||!o)return null;let s=this.idx(a.x,a.z),c=this.idx(o.x,o.z);if(s<0||c<0)return null;if(s===c)return[{x:o.x,z:o.z}];let l=this.n,u=++this.curStamp;this.heap.length=0,this.g[s]=0,this.stamp[s]=u,this.from[s]=-1;let d=c%l,f=c/l|0,p=e=>{let t=Math.abs(e%l-d),n=Math.abs((e/l|0)-f);return(t+n+(1.414-2)*Math.min(t,n))*1.02};this.push(p(s),s);let m=0,h=!1;for(;this.heap.length;){let e=this.pop();if(this.closed[e]===u)continue;if(this.closed[e]=u,e===c){h=!0;break}if(++m>i)break;let t=e%l,n=e/l|0;for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++){if(!i&&!r)continue;let a=t+i,o=n+r;if(a<0||o<0||a>=l||o>=l)continue;let s=o*l+a;if(this.blocked[s]||this.closed[s]===u||i&&r&&(this.blocked[n*l+a]||this.blocked[o*l+t]))continue;let c=this.g[e]+(i&&r?1.414:1)+this.pen[s]*.4;(this.stamp[s]!==u||c<this.g[s])&&(this.stamp[s]=u,this.g[s]=c,this.from[s]=e,this.push(c+p(s),s))}}if(!h)return null;let g=[];for(let e=c;e!==-1;e=this.from[e])g.push(e);g.reverse();let _=g.map(e=>({x:this.cx(e),z:this.cz(e)})),v=[],y=0;for(;y<_.length-1;){let e=_.length-1;for(;e>y+1&&!this.lineClear(_[y].x,_[y].z,_[e].x,_[e].z);)e--;v.push(_[e]),y=e}return v}},Jd=.4,Yd=3.6,Xd=3.4,Zd=.4,Qd=.5,$d=class{w;rng;loot=[];bins=[];deco=[];props=[];landmarks=[];constructor(e,t){this.w=e,this.rng=t}box(e,t,n,r,i,a,o,s=!0,c){return this.w.add({minX:Math.min(e,r),minY:Math.min(t,i),minZ:Math.min(n,a),maxX:Math.max(e,r),maxY:Math.max(t,i),maxZ:Math.max(n,a),mat:o,bullet:s,tag:c})}groundBox(e,t,n,r,i,a,o){let s=o??Math.max(this.w.heightAt(e-n/2,t-i/2),this.w.heightAt(e+n/2,t+i/2),this.w.heightAt(e,t));return this.box(e-n/2,s-2.5,t-i/2,e+n/2,s+r,t+i/2,a)}glow(e,t,n,r,i,a,o){this.deco.push({minX:Math.min(e,r),minY:Math.min(t,i),minZ:Math.min(n,a),maxX:Math.max(e,r),maxY:Math.max(t,i),maxZ:Math.max(n,a),color:o,glow:!0})}wallRun(e,t,n,r,i,a,o,s,c){s.sort((e,t)=>e.a0-t.a0);let l=r,u=(r,i,a,o)=>{i-r<.01||o-a<.01||(e?this.box(r,a,t,i,o,n,c):this.box(t,a,r,n,o,i,c))};for(let e of s)u(l,e.a0,a,o),u(e.a0,e.a1,a,e.y0),u(e.a0,e.a1,e.y1,o),l=e.a1;u(l,i,a,o)}slab(e,t,n,r,i,a,o=`floor`){let s=i-Jd,c=(e,t,n,r)=>{t-e>.01&&r-n>.01&&this.box(e,s,n,t,i,r,o)};a?(c(e,a.x0,t,r),c(a.x1,n,t,r),c(a.x0,a.x1,t,a.z0),c(a.x0,a.x1,a.z1,r)):c(e,n,t,r)}stairs(e,t,n,r,i){let a=Math.round(i/Zd),o=1.9;for(let i=0;i<a;i++){let a=e+n*i*Qd,s=e+n*(i+1)*Qd;this.box(Math.min(a,s),r-.3,t,Math.max(a,s),r+(i+1)*Zd,t+o,`concrete`)}let s=e+n*a*Qd;return{x0:Math.min(e,s),x1:Math.max(e,s),z0:t,z1:t+o}}building(e){let{x:t,z:n,w:r,d:i,y:a}=e,o=e.mat??`wall`,s=t-r/2,c=t+r/2,l=n-i/2,u=n+i/2,d=s+Jd,f=c-Jd,p=l+Jd,m=u-Jd,h=a+e.floors*Yd,g=[],_=e.floors-1+ +!!e.roofAccess;for(let e=0;e<_;e++){let t=a+e*Yd;e%2==0?g.push({...this.stairs(d+.1,p+.1,1,t,Yd),floor:e}):g.push({...this.stairs(f-.1,m-.1-1.9,-1,t,Yd),floor:e})}let v={N:{alongX:!0,f0:l,f1:l+Jd,a0:s,a1:c,c:t},S:{alongX:!0,f0:u-Jd,f1:u,a0:s,a1:c,c:t},W:{alongX:!1,f0:s,f1:s+Jd,a0:l+Jd,a1:u-Jd,c:n},E:{alongX:!1,f0:c-Jd,f1:c,a0:l+Jd,a1:u-Jd,c:n}};for(let t=0;t<e.floors;t++){let n=a+t*Yd,r=t===0?a-2.5:n;for(let i of[`N`,`S`,`W`,`E`]){let a=v[i],s=[];if(t===0)for(let t of e.doors){if(t.side!==i)continue;let e=a.c+(t.off??0);s.push({a0:e-Xd/2,a1:e+Xd/2,y0:r,y1:n+3})}if(e.windows!==!1){let e=a.a1-a.a0,t=Math.floor((e-4)/6.5);for(let r=0;r<t;r++){let i=a.a0+e/2+(r-(t-1)/2)*6.5,o=i-1,c=i+1;s.some(e=>c>e.a0-1&&o<e.a1+1)||o<a.a0+1.2||c>a.a1-1.2||s.push({a0:o,a1:c,y0:n+1,y1:n+2.9})}}this.wallRun(a.alongX,a.f0,a.f1,a.a0,a.a1,r,n+Yd,s,o)}}let y=e=>e?e.x0<t?{x0:e.x0+1.5,x1:e.x1,z0:e.z0,z1:e.z1}:{x0:e.x0,x1:e.x1-1.5,z0:e.z0,z1:e.z1}:null;for(let t=1;t<e.floors;t++)this.slab(d,p,f,m,a+t*Yd,y(g.find(e=>e.floor===t-1)));if(e.roof!==!1){let t=e.roofAccess?g.find(t=>t.floor===e.floors-1):void 0;if(this.slab(s,l,c,u,h,y(t),`concrete`),e.roofAccess){let e=1.1;this.box(s,h,l,c,h+e,l+.3,`concrete`),this.box(s,h,u-.3,c,h+e,u,`concrete`),this.box(s,h,l,s+.3,h+e,u,`concrete`),this.box(c-.3,h,l,c,h+e,u,`concrete`)}}let b=e.tier===3?3729663:e.tier===2?0xffb347:0x9aa7bd;this.glow(s-.05,h-.25,l-.05,c+.05,h-.05,l+.02,b),this.glow(s-.05,h-.25,u-.02,c+.05,h-.05,u+.05,b),this.glow(s-.05,h-.25,l,s+.02,h-.05,u,b),this.glow(c-.02,h-.25,l,c+.05,h-.05,u,b);for(let i=0;i<e.floors;i++){let e=a+(i+1)*Yd-Jd-.08;this.glow(t-Math.min(r/2-1.5,4),e,n-.2,t+Math.min(r/2-1.5,4),e+.06,n+.2,0xd8f4ff)}if(e.partition&&r>=13)for(let r=0;r<e.floors;r++){let e=a+r*Yd,i=r===0?a-2.5:e;this.wallRun(!1,t-.15,t+.15,p,m,i,e+Yd-Jd,[{a0:n-Xd/2,a1:n+Xd/2,y0:i,y1:e+2.8}],`wall`)}let x=e.loot??3,S=d+.8,C=f-.8,w=p+.8,T=m-.8;for(let n=0;n<e.floors;n++){let i=a+n*Yd,o=0,s=0;for(;o<x&&s++<60;){let n=this.rng.range(S,C),a=this.rng.range(w,T);g.some(e=>n>e.x0-1&&n<e.x1+1&&a>e.z0-1&&a<e.z1+1)||e.partition&&r>=13&&Math.abs(n-t)<.8||(this.loot.push({x:n,y:i+.35,z:a,tier:e.tier,indoor:!0}),o++)}}for(let n=0;n<(e.bins??0);n++){let n=this.rng.int(0,e.floors-1);for(let i=0;i<40;i++){let i=this.rng.range(S+.6,C-.6),o=this.rng.range(w+.6,T-.6);if(!g.some(e=>i>e.x0-1.5&&i<e.x1+1.5&&o>e.z0-1.5&&o<e.z1+1.5)&&!(e.partition&&r>=13&&Math.abs(i-t)<1.2)){this.bin(i,a+n*Yd,o,e.tier);break}}}}bin(e,t,n,r){this.box(e-.5,t,n-.45,e+.5,t+.95,n+.45,`bin`,!0,`bin`),this.bins.push({x:e,y:t+.95,z:n,tier:r})}crate(e,t,n=1.2,r=1){let i=this.w.heightAt(e,t);this.box(e-n/2,i-1,t-n/2,e+n/2,i+n*r,t+n/2,`crate`)}barrier(e,t,n=!0,r=3.2,i=1.05){n?this.groundBox(e,t,r,i,.7,`concrete`):this.groundBox(e,t,.7,i,r,`concrete`)}tallWall(e,t,n,r=4,i=2.6){n?this.groundBox(e,t,r,i,.5,`wall`):this.groundBox(e,t,.5,i,r,`wall`)}rock(e,t){let n=this.rng,r=n.range(2.6,5.2),i=n.range(2.6,5.2),a=n.range(1.6,3.6);this.groundBox(e,t,r,a,i,`rock`),n.chance(.6)&&this.groundBox(e+n.range(-.8,.8),t+n.range(-.8,.8),r*.6,a*1.5,i*.6,`rock`)}container(e,t,n,r,i){let a=12.2,o=2.44,s=2.6,c=n?a:o,l=n?o:a;this.box(e-c/2,i-2.5,t-l/2,e+c/2,i+s,t+l/2,r),this.glow(e-c/2+.05,i+s-.15,t-l/2+.05,e+c/2-.05,i+s-.05,t-l/2+.12,0xffffff)}ramp(e,t,n,r,i=3,a){let o=a??this.w.heightAt(e,t),s=Math.round(r/.5);for(let r=0;r<s;r++){let a=r*.9,s=(r+1)*.9,c=o+(r+1)*.5;n===`E`?this.box(e+a,o-1,t-i/2,e+s,c,t+i/2,`concrete`):n===`W`?this.box(e-s,o-1,t-i/2,e-a,c,t+i/2,`concrete`):n===`S`?this.box(e-i/2,o-1,t+a,e+i/2,c,t+s,`concrete`):this.box(e-i/2,o-1,t-s,e+i/2,c,t-a,`concrete`)}}};function ef(e,t,n,r,i,a,o){let s={x:t,z:n,r,blend:i,h:a,name:o};return e.pads.push(s),s}function tf(){let e=new _d,t=new Kl(20240601),n=new $d(e,t),r=e.terrain,i=ef(r,0,0,30,22,8,`spire`),a=ef(r,-150,-150,44,16,2,`harbor`),o=ef(r,140,-120,40,18,5,`lab`),s=ef(r,-135,115,42,16,3,`mill`),c=ef(r,150,160,40,16,4,`garden`),l=ef(r,0,-175,36,16,5,`gate`),u=ef(r,0,175,40,16,2,`stage`),d=[{id:`A`,x:-80,z:-80,tier:1},{id:`B`,x:75,z:-60,tier:2},{id:`C`,x:-70,z:70,tier:1},{id:`D`,x:80,z:30,tier:2},{id:`E`,x:-195,z:-20,tier:1},{id:`F`,x:195,z:-40,tier:1},{id:`G`,x:-70,z:190,tier:1},{id:`H`,x:75,z:-175,tier:1}],f=d.map(e=>ef(r,e.x,e.z,14,8,Math.round(r.heightAt(e.x,e.z)*2)/2)),p=[-90,20,125],m=1.5,h=[];for(let e of p){let t=fd(e);ef(r,e,t-34,8,9,m),ef(r,e,t+34,8,9,m),h.push({x:e,z0:t-34,z1:t+34,y:m})}for(let e of h){n.box(e.x-3,e.y-.8,e.z0,e.x+3,e.y,e.z1,`metal`),n.box(e.x-3,e.y,e.z0,e.x-2.8,e.y+1.15,e.z1,`accent`),n.box(e.x+2.8,e.y,e.z0,e.x+3,e.y+1.15,e.z1,`accent`),n.glow(e.x-.05,e.y+.01,e.z0,e.x+.05,e.y+.04,e.z1,3729663);let t=(e.z0+e.z1)/2;n.box(e.x-1,-14,t-1,e.x+1,e.y-.8,t+1,`concrete`),n.landmarks.push({name:`橋`,x:e.x,y:e.y,z:t})}{let e=i.h;n.building({x:0,z:0,w:14,d:14,y:e,floors:4,tier:3,roofAccess:!0,loot:4,bins:3,doors:[{side:`N`},{side:`S`},{side:`E`},{side:`W`}]});let r=e+4*Yd;n.box(-.9,r,-.9,.9,r+40,.9,`metal`),n.props.push({kind:`ring`,x:0,y:r+30,z:0,r:5.5,h:.5,color:3729663,glow:!0}),n.props.push({kind:`ring`,x:0,y:r+22,z:0,r:3.6,h:.4,color:0xff7ad9,glow:!0}),n.props.push({kind:`cone`,x:0,y:r+40,z:0,r:1.2,h:6,color:3729663,glow:!0}),n.landmarks.push({name:`コアスパイア`,x:0,y:r+40,z:0});for(let[t,r]of[[-26,-22],[26,-22],[-26,22],[26,22]])n.building({x:t,z:r,w:12,d:9,y:e,floors:2,tier:3,loot:3,bins:1,doors:[{side:t<0?`E`:`W`},{side:r<0?`S`:`N`}]});for(let e=0;e<12;e++){let t=e/12*Math.PI*2+.2,r=Math.cos(t)*15.5,i=Math.sin(t)*15.5;e%3==0?n.tallWall(r,i,Math.abs(Math.cos(t))<.7,4):n.barrier(r,i,Math.abs(Math.cos(t))<.7)}for(let r=0;r<10;r++)n.loot.push({x:t.range(-22,22),y:e+.35,z:t.range(-18,18),tier:3,indoor:!1})}{let e=a.h,r=[`c1`,`c2`,`c3`,`c4`];for(let i=0;i<3;i++)for(let a=0;a<4;a++){let o=-150+(a-1.5)*16.5,s=-150+(i-1)*11+6;t.chance(.15)||(n.container(o,s,!0,t.pick(r),e),t.chance(.4)&&(n.container(o,s,!0,t.pick(r),e+2.6),n.ramp(o+6.3,s+2.2,`E`,2.6,2.4,e)),n.loot.push({x:o,y:e+.35,z:s+3.2,tier:2,indoor:!1}))}n.building({x:-150,z:-172,w:30,d:14,y:e,floors:2,tier:2,loot:6,bins:3,partition:!0,doors:[{side:`S`,off:-8},{side:`S`,off:8},{side:`E`},{side:`W`}]}),n.building({x:-120,z:-152,w:10,d:9,y:e,floors:2,tier:2,loot:3,bins:1,doors:[{side:`W`},{side:`S`}]}),n.box(-196,e-2,-126,-194,e+30,-124,`metal`),n.box(-196,e-2,-112,-194,e+30,-110,`metal`),n.box(-196,e+28,-126,-128,e+30.5,-124,`accent`),n.box(-196,e+28,-112,-128,e+30.5,-110,`accent`),n.glow(-196,e+30.5,-126,-128,e+30.7,-124,0xffb347),n.landmarks.push({name:`ハーバークレーン`,x:-195,y:e+30,z:-118});for(let e=0;e<8;e++)n.crate(-150+t.range(-30,30),-116+t.range(-6,6),1.2,t.int(1,2))}{let e=o.h;n.building({x:140,z:-120,w:22,d:14,y:e,floors:2,tier:3,loot:5,bins:2,partition:!0,roofAccess:!0,doors:[{side:`N`},{side:`S`},{side:`E`},{side:`W`}]}),n.building({x:140,z:-144,w:14,d:10,y:e,floors:2,tier:3,loot:3,bins:1,doors:[{side:`S`},{side:`E`}]}),n.building({x:140,z:-96,w:14,d:10,y:e,floors:2,tier:3,loot:3,bins:1,doors:[{side:`N`},{side:`W`}]}),n.building({x:168,z:-120,w:14,d:14,y:e,floors:1,tier:3,loot:4,bins:1,roof:!1,doors:[{side:`W`},{side:`N`}]}),n.props.push({kind:`dome`,x:168,y:e+Yd,z:-120,r:7.2,h:5,color:0x9ae8ff}),n.box(154,e-1,-140,155.2,e+38,-138.8,`metal`),n.props.push({kind:`cone`,x:154.6,y:e+38,z:-139.4,r:.8,h:5,color:0xff3b8d,glow:!0}),n.landmarks.push({name:`ラボアンテナ`,x:154.6,y:e+38,z:-139.4}),n.props.push({kind:`disc`,x:115,y:e+.05,z:-100,r:9,h:.1,color:2799848,glow:!0});for(let e=0;e<8;e++){let r=t.range(0,Math.PI*2),i=t.range(26,34);e%2?n.barrier(140+Math.cos(r)*i,-120+Math.sin(r)*i,t.chance(.5)):n.crate(140+Math.cos(r)*i,-120+Math.sin(r)*i)}for(let r=0;r<8;r++)n.loot.push({x:140+t.range(-30,30),y:e+.35,z:-120+t.range(-28,28),tier:3,indoor:!1})}{let e=s.h;n.building({x:-135,z:115,w:36,d:20,y:e,floors:2,tier:2,loot:7,bins:3,partition:!0,roofAccess:!0,doors:[{side:`N`,off:-8},{side:`N`,off:8},{side:`S`},{side:`E`},{side:`W`}]}),n.building({x:-108,z:138,w:12,d:9,y:e,floors:2,tier:2,loot:3,bins:1,doors:[{side:`N`},{side:`W`}]});for(let[t,r]of[[-168,98],[-168,132]])n.box(t-2.4,e-2.5,r-2.4,t+2.4,e+44,r+2.4,`concrete`,!0,`chimney`),n.props.push({kind:`cyl`,x:t,y:e,z:r,r:2.8,h:44,color:7040900,r2:2}),n.props.push({kind:`ring`,x:t,y:e+43,z:r,r:2.7,h:.3,color:0xff6a3a,glow:!0}),n.landmarks.push({name:`ミルの煙突`,x:t,y:e+44,z:r});for(let t=0;t<3;t++){let r=88+t*11;n.box(-108.4,e-2.5,r-3.4,-101.6,e+12,r+3.4,`metal`),n.props.push({kind:`cyl`,x:-105,y:e,z:r,r:3.9,h:12.4,color:9081770}),n.loot.push({x:-111,y:e+.35,z:r,tier:2,indoor:!1})}for(let e=0;e<10;e++){let r=-135+t.range(-34,34),i=115+t.range(-24,24);Math.abs(r+135)<21&&Math.abs(i-115)<13||Math.abs(r+108)<9&&Math.abs(i-138)<8||(e%2?n.crate(r,i,1.3,t.int(1,2)):n.barrier(r,i,t.chance(.5)))}for(let r=0;r<6;r++)n.loot.push({x:-135+t.range(-34,34),y:e+.35,z:115+t.range(-26,26),tier:2,indoor:!1})}{let r=c.h;for(let e=0;e<6;e++){let t=e/6*Math.PI*2+.3,i=150+Math.cos(t)*26,a=160+Math.sin(t)*26,o=Math.abs(Math.cos(t))>Math.abs(Math.sin(t))?Math.cos(t)>0?`W`:`E`:Math.sin(t)>0?`N`:`S`;n.building({x:i,z:a,w:10,d:9,y:r,floors:2,tier:2,loot:3,bins:1,doors:[{side:o},{side:o===`N`||o===`S`?`E`:`N`}]})}n.box(147.5,r-2,157.5,152.5,r+.9,162.5,`concrete`),n.props.push({kind:`cyl`,x:150,y:r+.9,z:160,r:.5,h:3,color:8060906,glow:!0}),n.props.push({kind:`disc`,x:150,y:r+.95,z:160,r:2.2,h:.1,color:2799848,glow:!0});for(let e=0;e<14;e++){let t=e/14*Math.PI*2;e%2==0?n.groundBox(150+Math.cos(t)*13,160+Math.sin(t)*13,5.5,1.1,1.2,`hedge`):n.groundBox(150+Math.cos(t)*13,160+Math.sin(t)*13,1.2,1.1,5.5,`hedge`)}for(let e=0;e<6;e++)n.loot.push({x:150+t.range(-16,16),y:r+.35,z:160+t.range(-16,16),tier:2,indoor:!1});for(let r=0;r<18;r++){let r=t.range(0,Math.PI*2),i=t.range(34,52),a=150+Math.cos(r)*i,o=160+Math.sin(r)*i;Math.abs(a)>232||Math.abs(o)>232||n.props.push({kind:`tree`,x:a,y:e.heightAt(a,o),z:o,r:t.range(2.5,3.8),h:t.range(5,9),color:3133835})}}{let e=l.h;n.box(-17.5,e-3,-178.5,-10.5,e+24,-171.5,`rock`),n.box(10.5,e-3,-178.5,17.5,e+24,-171.5,`rock`),n.box(-20,e+19,-179,20,e+24,-171,`rock`),n.props.push({kind:`ring`,x:0,y:e+12,z:-175,r:6.5,h:.5,color:0xb66bff,glow:!0}),n.glow(-10.4,e+2,-178.5,-10.3,e+18,-171.5,0xb66bff),n.glow(10.3,e+2,-178.5,10.4,e+18,-171.5,0xb66bff),n.landmarks.push({name:`モノリスゲート`,x:0,y:e+24,z:-175}),n.building({x:0,z:-150,w:13,d:11,y:e,floors:1,tier:3,loot:4,bins:2,doors:[{side:`N`},{side:`S`}],mat:`concrete`});for(let e=0;e<14;e++){let e=t.range(-32,32),r=-175+t.range(-26,26);Math.abs(e)<22&&Math.abs(r+175)<9||Math.abs(e)<9&&Math.abs(r+150)<9||n.groundBox(e,r,t.chance(.5)?t.range(3,7):.7,t.range(1.2,2.8),t.chance(.5)?t.range(3,7):.7,`rock`)}for(let r=0;r<8;r++)n.loot.push({x:t.range(-28,28),y:e+.35,z:-175+t.range(-24,24),tier:3,indoor:!1})}{let e=u.h;n.building({x:0,z:202,w:26,d:14,y:e,floors:2,tier:2,loot:5,bins:2,partition:!0,roofAccess:!0,doors:[{side:`N`,off:-6},{side:`N`,off:6},{side:`E`},{side:`W`}]});for(let t=0;t<5;t++){let r=182-t*3.2;n.box(-18,e-1,r-1.6,18,e+.5*(t+1),r+1.6,`floor`)}for(let t of[-21,21])n.box(t-1.5,e-2,190.5,t+1.5,e+18,193.5,`metal`),n.props.push({kind:`ring`,x:t,y:e+17,z:192,r:2.2,h:.3,color:0xff7ad9,glow:!0}),n.landmarks.push({name:`スピーカータワー`,x:t,y:e+18,z:192});for(let r=0;r<8;r++)n.loot.push({x:t.range(-24,24),y:e+.35,z:160+t.range(-8,14),tier:2,indoor:!1});for(let e=0;e<6;e++)n.crate(t.range(-30,30),t.range(140,160),1.2,t.int(1,2))}d.forEach((e,r)=>{let i=f[r].h;n.building({x:e.x,z:e.z,w:9,d:8,y:i,floors:e.tier===2?2:1,tier:e.tier,loot:3,bins:1,doors:[{side:`S`},{side:`E`}]});for(let r=0;r<5;r++){let i=t.range(0,Math.PI*2),a=t.range(9,14),o=e.x+Math.cos(i)*a,s=e.z+Math.sin(i)*a;r%2?n.crate(o,s,1.2,t.int(1,2)):n.barrier(o,s,t.chance(.5))}for(let r=0;r<3;r++)n.loot.push({x:e.x+t.range(-12,12),y:i+.35,z:e.z+t.range(-12,12),tier:e.tier,indoor:!1})});let g=(e,t,n=6)=>r.pads.some(r=>Math.hypot(e-r.x,t-r.z)<r.r+r.blend+n),_=0,v=0;for(;_<90&&v++<3e3;){let e=t.range(-230,230),r=t.range(-230,230);g(e,r,2)||Math.abs(r-fd(e))<10&&!t.chance(.2)||(n.rock(e,r),_++)}let y=0;for(v=0;y<170&&v++<4e3;){let r=t.range(-234,234),i=t.range(-234,234);if(g(r,i,3)||Math.abs(i-fd(r))<24)continue;let a=t.range(4.5,9),o=e.heightAt(r,i);n.box(r-.35,o-1,i-.35,r+.35,o+3.2,i+.35,`trunk`),n.props.push({kind:`tree`,x:r,y:o,z:i,r:t.range(2,3.4),h:a,color:t.chance(.5)?3133835:7004356}),y++}v=0;let b=0;for(;b<90&&v++<1e3;){let r=t.range(-226,226),i=t.range(-226,226);e.terrain.inRift(r,i)&&t.chance(.7)||(n.loot.push({x:r,y:e.heightAt(r,i)+.35,z:i,tier:1,indoor:!1}),b++)}for(let r=0;r<8;r++){let r=t.range(-200,200),i=fd(r)+t.range(-3,3);n.loot.push({x:r,y:e.heightAt(r,i)+.35,z:i,tier:2,indoor:!1})}let x=[{id:`spire`,name:`コアスパイア`,x:0,z:0,r:46,tier:3,desc:`中央の巨塔。高層戦と立体的な撃ち合い。`},{id:`harbor`,name:`ハーバーヤード`,x:-150,z:-150,r:48,tier:2,desc:`コンテナの迷路。近距離戦が多発。`},{id:`lab`,name:`ミラージュラボ`,x:140,z:-120,r:46,tier:3,desc:`研究施設群。物資が豊富で人気。`},{id:`mill`,name:`サイレントミル`,x:-135,z:115,r:46,tier:2,desc:`巨大工場と煙突。屋内外が入り組む。`},{id:`garden`,name:`グラスガーデン`,x:150,z:160,r:44,tier:2,desc:`円形の住宅庭園。中距離の撃ち合い。`},{id:`gate`,name:`モノリスゲート`,x:0,z:-175,r:40,tier:3,desc:`古代の巨大アーチと遺跡。高ティア物資。`},{id:`stage`,name:`ノートステージ`,x:0,z:175,r:44,tier:2,desc:`野外ステージと客席の段差。遠距離向き。`},...d.map(e=>({id:`op`+e.id,name:`前哨 ${e.id}`,x:e.x,z:e.z,r:16,tier:e.tier,desc:`小さな前哨基地。`}))],S=x.map(e=>({x:e.x+10,z:e.z+10})),C=(t,n,r)=>e.query(t-.5,r-.5,t+.5,r+.5).some(e=>t>e.minX-.5&&t<e.maxX+.5&&r>e.minZ-.5&&r<e.maxZ+.5&&n+.2>e.minY&&n-.3<e.maxY&&e.maxY-n>0);return n.loot=n.loot.filter(e=>!C(e.x,e.y,e.z)),{world:e,pois:x,loot:n.loot,bins:n.bins,deco:n.deco,props:n.props,landmarks:n.landmarks,bridges:h,spawnPoints:S,isTraining:!1}}function nf(){let e=new _d;e.terrain.flat=!0;let t=new Kl(77),n=new $d(e,t);n.box(-60,-1,-61,60,14,-60,`wall`),n.box(-60,-1,60,60,14,61,`wall`),n.box(-61,-1,-60,-60,14,60,`wall`),n.box(60,-1,-60,61,14,60,`wall`),n.glow(-60,12,-59.9,60,12.3,-59.8,3729663),n.glow(-60,12,59.8,60,12.3,59.9,3729663);for(let e=-3;e<=3;e++)n.groundBox(e*8,34,2,1.1,.6,`concrete`);n.groundBox(-30,20,6,.5,1,`concrete`),n.groundBox(-30,12,6,1,1,`concrete`),n.groundBox(-30,4,6,1.4,1,`concrete`),n.groundBox(-30,-4,6,2.2,1,`concrete`),n.ramp(25,20,`E`,3,4,0),n.box(34,-1,18,45,3,22,`metal`),n.building({x:38,z:-20,w:14,d:10,y:0,floors:2,tier:2,loot:0,doors:[{side:`S`},{side:`W`}]});for(let e=0;e<8;e++)n.box(-10+e*1.2,-1,18,-10+(e+1)*1.2,.3*(e+1),22,`concrete`);for(let[e,r]of[[-12,0],[0,-8],[12,2],[20,-10],[-20,-12]])n.tallWall(e,r,t.chance(.5),4,2.4);for(let[e,t]of[[-6,8],[8,12],[16,8]])n.crate(e,t,1.2,1);let r=[];for(let e=0;e<12;e++)r.push({x:-22+e*4,y:.35,z:44,tier:3,indoor:!1});return{world:e,pois:[{id:`range`,name:`射撃訓練場`,x:0,z:0,r:60,tier:3,desc:``}],loot:r,bins:[],deco:n.deco,props:n.props,landmarks:[],bridges:[],spawnPoints:[{x:0,z:46}],isTraining:!0}}var rf={easy:{react:.75,aimErr:4.6,turn:4.2,vision:70,hear:.7,ability:.45,burst:.7},normal:{react:.42,aimErr:2.5,turn:6.8,vision:90,hear:1,ability:.8,burst:1},hard:{react:.22,aimErr:1.2,turn:10.5,vision:110,hear:1.25,ability:1,burst:1.3}},af={ar:7,smg:6,lmg:6,sg:5,dmr:7,sniper:6,energy:7,pistol:2},of={sg:[2,12],smg:[4,26],pistol:[3,22],ar:[10,60],lmg:[12,70],energy:[20,90],dmr:[30,130],sniper:[60,300]},sf=class{a;m;cmd=cd();mode=`loot`;followLeaderDrop=!1;reviveTarget=null;d;rng;dropTarget=null;jumpAt=0;path=[];pathGoal={x:1e9,z:1e9};pathT=0;wp=0;mem=new Map;target=null;perceiveT;lootT=0;lootGoal=null;ignore=new Map;strafeDir=1;strafeT=0;burstT=0;burstOn=!0;aimEY=0;aimEP=0;aimT=0;prevFire=!1;prevJump=!1;prevCrouch=!1;stuckT=0;stuckX=0;stuckZ=0;stuckN=0;coverPt=null;coverT=0;hideT=0;abilityT=0;noiseT=0;roamGoal=null;pingGoal=null;lastPingT=-99;healWait=0;wpSwitchT=0;lastSeenAny=-99;jumpT=0;constructor(e,t,n){this.a=e,this.m=t,this.d=rf[n],this.rng=new Kl(t.cfg.seed*31+e.id*977),this.perceiveT=this.rng.range(0,.2),this.lootT=this.rng.range(0,1),this.followLeaderDrop=e.team===0,this.strafeDir=this.rng.chance(.5)?1:-1,this.mode=`loot`}setDrop(e,t){this.dropTarget=e,this.jumpAt=t}shouldJump(e,t){return e>t-60||this.a.team!==0&&e>=this.jumpAt}think(e){let t=this.a,n=this.m,r=this.cmd;if(this.prevFire=r.fire,this.prevJump=r.jump,this.prevCrouch=r.crouch,r.moveX=r.moveZ=r.dyaw=r.dpitch=0,r.jump=r.jumpPressed=!1,r.crouch=r.crouchPressed=!1,r.sprint=!1,r.fire=r.firePressed=!1,r.ads=!1,r.reload=!1,r.slot=-1,r.ability=r.ultimate=!1,r.heal=null,r.interact=r.interactPressed=!1,this.reviveTarget=null,t.state===`dead`||t.phase===`ship`)return;if(t.state===`down`){this.downBehaviour(e);return}if(t.phase===`dive`||t.phase===`chute`){this.dive(e);return}this.perceiveT-=e,this.perceiveT<=0&&(this.perceiveT=.18+this.rng.range(0,.08),this.perceive()),this.listen(),this.followPings();let i=this.pickTarget();this.target=i;let a=i?this.mem.get(i.id):null,o=!!i&&!!a&&n.time-a.seen<4&&(a.vis||n.time-a.seen<2.5),s=(t.hp+t.shield)/(t.maxHp+t.shieldMax+1),c=a?Math.hypot(a.x-t.x,a.z-t.z):999;if(this.outsideZone()&&this.zoneMargin()>12&&(!o||!a.vis||c>30)&&!t.heal)this.mode=`travel`;else if(o&&(!a.vis||c>30)&&this.pickLootNear(13,t)&&this.lootScoreNow()>=4)this.mode=`loot`;else if(o){let e=a.vis&&n.time-a.firstSeen>=this.d.react;this.mode=this.canShoot()?s<.32&&!this.canWin()&&!(n.zone&&n.zone.r<25)?`flee`:this.shouldCover(s,e)?`cover`:`engage`:this.lootScoreNow()>=3&&this.pickLootNear(30,t)?`loot`:`flee`}else this.mode=this.needHeal()&&this.safe()?`heal`:this.findReviveTarget()?`revive`:this.outsideZone()?`travel`:this.idleMode();switch(this.weaponMgmt(o),this.mode){case`engage`:this.doEngage(e,i,a);break;case`cover`:this.doCover(e,i,a);break;case`flee`:this.doFlee(e,i,a);break;case`heal`:this.doHeal(e);break;case`revive`:this.doRevive(e);break;case`follow`:this.doFollow(e);break;case`travel`:this.doTravel(e);break;default:this.doLoot(e)}this.tryAbilities(e,i,a??null),this.stuckCheck(e),this.applyAim(e),r.firePressed=r.fire&&!this.prevFire,r.jumpPressed=r.jump&&!this.prevJump,r.crouchPressed=r.crouch&&!this.prevCrouch}dive(e){let t=this.a,n=this.cmd,r=this.m,i=this.dropTarget?.x??0,a=this.dropTarget?.z??0;t.team===0&&r.player.state!==`dead`&&r.player.phase!==`ship`&&(i=r.player.x+(t.id%2?8:-8),a=r.player.z+6,r.player.phase===`ground`&&(i=r.player.x,a=r.player.z));let o=i-t.x,s=a-t.z,c=Math.hypot(o,s);n.dyaw=uu(mu(Math.atan2(-o,-s)-t.yaw),-2.5*e,2.5*e);let l=t.y-r.world.heightAt(t.x,t.z),u=-.35;if(t.phase===`dive`){let e=c/Math.max(1,l);u=e>1.6?-.15:e>1.1?-.4:e>.7?-.8:-1.3}n.dpitch=uu(u-t.pitch,-2*e,2*e)}downBehaviour(e){let t=this.cmd,n=this.target??this.pickTarget();if(n){let e=this.a.x-n.x,r=this.a.z-n.z;t.dyaw=uu(mu(Math.atan2(-e,-r)-this.a.yaw),-.05,.05),t.moveZ=1}}eye(){return this.a.eyePos()}visionRange(e){let t=this.d.vision;return e.status.cloak>0?t=8:e.heroId===`kiri`&&e.crouching&&(t*=.5),this.a.status.jam>0&&(t*=.5),(e.sliding||e.speedH>6)&&(t*=1.1),t}perceive(){let e=this.a,t=this.m,n=this.eye(),r=-Math.sin(e.yaw),i=-Math.cos(e.yaw);t.noises.length;for(let a of t.actors){if(a.team===e.team||a.state===`dead`||a.phase!==`ground`)continue;let o=a.x-e.x,s=a.z-e.z,c=Math.hypot(o,s),l=this.mem.get(a.id),u=!1;if(c<this.visionRange(a)&&((o*r+s*i)/(c||1)>.42||c<7)){let e=a.hitHeight,r={x:a.x,y:a.y+e*.72,z:a.z};(t.world.los(n,r)||t.world.los(n,{x:a.x,y:a.y+e*.95,z:a.z}))&&(u=!0)}u?(l?(!l.vis&&t.time-l.seen>1&&(l.firstSeen=t.time),l.x=a.x,l.y=a.y,l.z=a.z,l.t=t.time,l.seen=t.time,l.vis=!0):(l={x:a.x,y:a.y,z:a.z,t:t.time,seen:t.time,firstSeen:t.time,vis:!0},this.mem.set(a.id,l)),this.lastSeenAny=t.time,e.team===0&&c>14&&t.time-this.lastPingT>12&&!t.pings.some(e=>e.kind===`enemy`&&e.team===0&&Math.hypot(e.x-a.x,e.z-a.z)<18)&&(this.lastPingT=t.time,t.addPing(e,`enemy`,a.x,a.y+1,a.z,`敵`))):l&&(l.vis=!1)}}listen(){let e=this.a,t=this.m;if(this.noiseT-=1/60,!(this.noiseT>0)){this.noiseT=.25;for(let n=t.noises.length-1;n>=0;n--){let r=t.noises[n];if(r.team===e.team||t.time-r.t>.5)continue;let i=Math.hypot(r.x-e.x,r.z-e.z);if(i>r.r*this.d.hear)continue;let a=t.actors.find(e=>e.id===r.id);if(!a||a.state===`dead`)continue;let o=this.mem.get(a.id);if(o&&o.vis)continue;let s=i*.18+2,c=r.x+this.rng.gauss()*s,l=r.z+this.rng.gauss()*s;!o||t.time-o.t>.8?this.mem.set(a.id,{x:c,y:a.y,z:l,t:t.time,seen:o?.seen??-99,firstSeen:t.time,vis:!1}):(o.x=c,o.z=l,o.t=t.time)}}}followPings(){let e=this.a,t=this.m;if(e.team===0){for(let n of t.pings)if(n.team===e.team&&n.owner!==e){if(n.kind===`go`&&n.owner.isPlayer)(!this.pingGoal||this.pingGoal.t<n.ttl-.5)&&(this.pingGoal={x:n.x,z:n.z,t:n.ttl});else if(n.kind===`enemy`&&n.owner.isPlayer){let r=t.actors.find(t=>t.team!==e.team&&t.state!==`dead`&&Math.hypot(t.x-n.x,t.z-n.z)<6);r&&!this.mem.has(r.id)&&this.mem.set(r.id,{x:n.x,y:n.y,z:n.z,t:t.time,seen:-99,firstSeen:t.time,vis:!1})}else if(n.kind===`loot`&&n.owner.isPlayer){let e=t.loot.find(e=>Math.hypot(e.x-n.x,e.z-n.z)<1.5);e&&!this.lootGoal&&(this.lootGoal=e)}}this.pingGoal&&(this.pingGoal.t-=1/60,(this.pingGoal.t<=0||Math.hypot(this.pingGoal.x-e.x,this.pingGoal.z-e.z)<4)&&(this.pingGoal=null))}}pickTarget(){let e=this.m,t=this.a,n=null,r=-1;for(let[i,a]of this.mem){let o=e.actors[i];if(!o||o.state===`dead`||o.team===t.team){this.mem.delete(i);continue}let s=e.time-Math.max(a.seen,a.t);if(s>8){this.mem.delete(i);continue}let c=100/(Math.hypot(a.x-t.x,a.z-t.z)+8)+(a.vis?3:0)-s*.3+(o.state===`down`?-1.5:0);o===this.target&&(c+=1),c>r&&(r=c,n=o)}return n}canShoot(){return this.a.weapons.some(e=>e&&(e.mag>0||this.a.inv.ammo[e.def.ammo]>0))}lootScoreNow(){let e=this.lootGoal;return e?`item`in e?this.itemScore(e):5:0}canWin(){return this.m.teamMates(this.a).filter(e=>e.state===`alive`).length>=1&&this.a.hp>20}shouldCover(e,t){let n=this.a,r=n.weapon,i=!!r&&(r.mag===0||r.mag<r.stats.mag*.2&&n.inv.ammo[r.def.ammo]>0);return this.hideT>0||i&&!t?!0:e<.5&&this.m.time-n.lastHitT<2&&this.rng.chance(.02)?(this.hideT=1.5+this.rng.range(0,1.5),!0):!!n.heal}idealRange(){let e=this.a.weapon;return e?of[e.def.cls]:[3,20]}doEngage(e,t,n){let r=this.a,i=this.cmd,a=this.m,o=n.x-r.x,s=n.z-r.z,c=Math.hypot(o,s),l=n.vis&&a.time-n.firstSeen>=this.d.react,[u,d]=this.idealRange();if(this.aimAt({x:n.x,y:n.y+t.hitHeight*(l&&this.rng.chance(.12)?.92:.7),z:n.z},c),this.strafeT-=e,this.strafeT<=0&&(this.strafeT=this.rng.range(.6,1.8),this.strafeDir=this.rng.chance(.5)?1:-1),mu(Math.atan2(-o,-s)-r.yaw),n.vis){let e=0;c>d?e=1:c<u&&(e=-1),c>d*1.8+8&&(i.sprint=!0),e!==0||!l?this.moveToward(n.x,n.z,e):(i.moveX=this.strafeDir,i.moveZ=e*.3,r.hero.id===`garo`&&this.rng.chance(.005)&&(i.crouch=!0)),this.d.aimErr<2&&c<25&&this.rng.chance(.004)&&(i.jump=!0),c<14&&this.rng.chance(.006)&&(i.crouch=!0)}else c>6&&this.goTo(n.x,n.z,4,!1),i.crouch=c<22;if(this.outsideZone()&&n.vis){let e=a.zone;this.setMoveWorld(e.nx-r.x,e.nz-r.z),i.moveX+=this.strafeDir*.35}let f=r.weapon;if(f&&l&&n.vis&&r.state===`alive`){let t=Math.abs(mu(this.desYaw-r.viewYaw())),n=Math.max(.025,Math.atan2(.45,c+1));if(c>9&&f.def.cls!==`sg`&&(i.ads=!0),t<n*2.2&&Math.abs(this.desPitch-r.viewPitch())<n*2.8){if(this.burstT-=e,this.burstT<=0){this.burstOn=!this.burstOn;let e=this.d.burst;this.burstT=this.burstOn?this.rng.range(.35,1.3)*e:this.rng.range(.12,.5)/e}let t=f.def.fireMode===`semi`;(this.burstOn||t)&&c<d*1.8+8&&(t?this.rng.chance(uu(f.def.rpm/60*e*.8,0,1))&&(i.fire=!0):i.fire=!0),i.sprint=!1}}else!n.vis&&c>12&&(i.sprint=this.d.react<.5);t.state===`down`&&c<8&&(i.fire=l)}doCover(e,t,n){let r=this.a,i=this.cmd;this.m,this.hideT=Math.max(0,this.hideT-e);let a=r.weapon;r.heal?i.crouch=!0:n&&(this.coverT-=e,(!this.coverPt||this.coverT<=0)&&(this.coverPt=this.findCover(n),this.coverT=1.5),this.coverPt?Math.hypot(this.coverPt.x-r.x,this.coverPt.z-r.z)>1.2?this.goTo(this.coverPt.x,this.coverPt.z,1,!0):(i.crouch=!0,a&&a.mag<a.stats.mag*.6&&r.inv.ammo[a.def.ammo]>0?i.reload=!0:this.needHeal()&&(i.heal=`auto`)):(t&&n.vis&&this.aimAt({x:n.x,y:n.y+1.1,z:n.z},Math.hypot(n.x-r.x,n.z-r.z)),this.moveToward(n.x,n.z,-1)),n.vis&&t&&this.aimAt({x:n.x,y:n.y+1.1,z:n.z},Math.hypot(n.x-r.x,n.z-r.z)))}doFlee(e,t,n){let r=this.a,i=this.cmd,a=this.m;if(!n)return;let o=a.teamMates(r).find(e=>e.state===`alive`),s=r.x-(n.x-r.x),c=r.z-(n.z-r.z),l=o?(o.x+s)/2:s,u=o?(o.z+c)/2:c,d=a.zone;if(d){let e=l-d.nx,t=u-d.nz,n=Math.hypot(e,t)||1,r=Math.max(5,d.nr-12);n>r&&(l=d.nx+e/n*r,u=d.nz+t/n*r),this.zoneMargin()>-6&&(l=d.nx,u=d.nz)}!n.vis&&!r.heal&&r.pickAutoHeal()&&a.time-r.lastHitT>1.5?(i.crouch=!0,i.heal=`auto`):(this.goTo(l,u,3,!0),i.sprint=!0,n.vis&&t&&(this.aimAt({x:n.x,y:n.y+1.1,z:n.z},Math.hypot(n.x-r.x,n.z-r.z)),Math.hypot(n.x-r.x,n.z-r.z)<14&&r.weapon&&r.weapon.mag>0&&this.rng.chance(.5)&&(i.sprint=!1,i.fire=!0)),r.speedH>7&&this.rng.chance(.01)&&(i.crouch=!0))}findCover(e){let t=this.a,n=this.m,r=n.nav,i={x:e.x,y:e.y+1.5,z:e.z},a=null,o=1e9;for(let s=0;s<16;s++){let s=this.rng.range(0,Math.PI*2),c=this.rng.range(3,13),l=t.x+Math.cos(s)*c,u=t.z+Math.sin(s)*c;if(!r.walkable(l,u))continue;let d=n.world.heightAt(l,u);if(n.world.los({x:l,y:d+1.1,z:u},i))continue;let f=Math.hypot(l-e.x,u-e.z),p=c+(f<6?30:0)-f*.05;p<o&&r.lineClear(t.x,t.z,l,u)&&(o=p,a={x:l,z:u})}return a}desYaw=0;desPitch=0;aimAt(e,t){let n=this.eye(),r=e.x-n.x,i=e.y-n.y,a=e.z-n.z;if(this.desYaw=Math.atan2(-r,-a),this.desPitch=Math.atan2(i,Math.hypot(r,a)),this.aimT-=1/60,this.aimT<=0){this.aimT=this.rng.range(.25,.6);let e=this.d.aimErr*lu*(1+t/70)*(1+uu(this.a.speedH/9,0,1)*.6);this.aimEY=this.rng.gauss()*e,this.aimEP=this.rng.gauss()*e*.7}this.aimed=!0}aimed=!1;applyAim(e){let t=this.a,n=this.cmd;if(this.aimed){let r=this.desYaw+this.aimEY,i=this.desPitch+this.aimEP-t.recoilP*.7,a=mu(r-t.yaw),o=this.d.turn*e*(1+Math.min(1.5,Math.abs(a)));n.dyaw=uu(a,-o,o),n.dpitch=uu(i-t.pitch,-o*.8,o*.8),this.aimed=!1}else this.moveYaw!==null&&(n.dyaw=uu(mu(this.moveYaw-t.yaw),-this.d.turn*.6*e,this.d.turn*.6*e),n.dpitch=uu(-t.pitch*.5,-2*e,2*e),this.moveYaw=null)}moveYaw=null;setMoveWorld(e,t,n=1){let r=Math.hypot(e,t);if(r<1e-4)return;e/=r,t/=r;let i=this.a,a=this.cmd,o=-Math.sin(i.yaw),s=-Math.cos(i.yaw),c=Math.cos(i.yaw),l=-Math.sin(i.yaw);a.moveZ=(e*o+t*s)*n,a.moveX=(e*c+t*l)*n}moveToward(e,t,n){let r=this.a;this.setMoveWorld((e-r.x)*n,(t-r.z)*n),this.strafeDir&&Math.abs(this.cmd.moveX)<.3&&(this.cmd.moveX+=this.strafeDir*.6)}repath(e,t){let n=this.a,r=this.m;this.pathT=.8+this.rng.range(0,.6),this.pathGoal={x:e,z:t};let i=r.nav.findPath(n.x,n.z,e,t);this.path=i??[],this.wp=0}goTo(e,t,n,r){let i=this.a,a=this.cmd,o=Math.hypot(e-i.x,t-i.z);if(o<n)return!0;this.pathT-=1/60,(this.pathT<=0||Math.hypot(this.pathGoal.x-e,this.pathGoal.z-t)>5||this.path.length===0&&this.pathT<.3)&&(this.pathT<=0||Math.hypot(this.pathGoal.x-e,this.pathGoal.z-t)>5)&&this.repath(e,t);let s=e,c=t;if(this.path.length){for(;this.wp<this.path.length-1&&Math.hypot(this.path[this.wp].x-i.x,this.path[this.wp].z-i.z)<1.6;)this.wp++;let e=this.path[Math.min(this.wp,this.path.length-1)];s=e.x,c=e.z}else this.m.nav.lineClear(i.x,i.z,e,t)||(s=i.x+this.rng.range(-5,5),c=i.z+this.rng.range(-5,5));return this.setMoveWorld(s-i.x,c-i.z),a.sprint=r&&o>10,this.moveYaw=Math.atan2(-(s-i.x),-(c-i.z)),!1}stuckCheck(e){let t=this.a,n=this.cmd;if(Math.abs(n.moveX)+Math.abs(n.moveZ)<.2||t.heal||t.vault)this.stuckT=0,this.stuckX=t.x,this.stuckZ=t.z;else{if(this.stuckT+=e,this.stuckT>1.4){let e=Math.hypot(t.x-this.stuckX,t.z-this.stuckZ);this.stuckT=0,this.stuckX=t.x,this.stuckZ=t.z,e<.7?(this.stuckN++,n.jump=!0,this.strafeDir=-this.strafeDir,this.pathT=0,this.path=[],this.stuckN>2&&(this.roamGoal=null,this.lootGoal=null,this.stuckN=0),this.stuckN>4&&(t.y+=.6)):this.stuckN=0}this.stuckT>.3&&this.stuckN>0&&(n.moveX+=this.strafeDir*.7,n.jump=n.jump||this.rng.chance(.05))}}needHeal(){let e=this.a;return e.heal?!0:(e.hp<e.maxHp*.7||e.shield<e.shieldMax*.5)&&e.pickAutoHeal()!==null}safe(){return this.m.time-this.a.lastHitT>2.5&&this.m.time-this.lastSeenAny>3}outsideZone(){let e=this.m.zone;if(!e)return!1;let t=this.a;return!!(e.outside(t.x,t.z,6)||e.phase>=0&&(e.state===`shrink`||e.remaining<25)&&e.outsideNext(t.x,t.z,14)||e.phase<0&&e.remaining<20&&e.outsideNext(t.x,t.z,14))}zoneMargin(){let e=this.m.zone;if(!e)return-99;let t=this.a;return Math.hypot(t.x-e.cx,t.z-e.cz)-e.r}idleMode(){let e=this.a,t=this.m;if(e.team===0&&!e.isPlayer&&t.player.state!==`dead`){let n=Math.hypot(t.player.x-e.x,t.player.z-e.z);if(this.pingGoal)return`travel`;if(n>16)return`follow`}else if(e.team!==0){let t=this.leader();if(t&&t!==e&&Math.hypot(t.x-e.x,t.z-e.z)>20)return`follow`}return this.wantsLoot()?`loot`:`travel`}leader(){let e=this.a,t=this.m;return e.team===0?t.player.state===`dead`?null:t.player:t.actors.find(t=>t.team===e.team&&t.state===`alive`)??null}wantsLoot(){return this.m.time<9999}doHeal(e){let t=this.a,n=this.cmd;n.crouch=!0,t.heal||(n.heal=`auto`),t.heal&&(this.healWait=0)}findReviveTarget(){let e=this.a,t=this.m,n=null,r=60;for(let i of t.actors){if(i.team!==e.team||i.state!==`down`)continue;let t=Math.hypot(i.x-e.x,i.z-e.z);t<r&&(r=t,n=i)}return!n||t.time-this.lastSeenAny<2.5?!1:(this.reviveTarget=n,!0)}doRevive(e){let t=this.a,n=this.cmd,r=this.reviveTarget;r&&(Math.hypot(r.x-t.x,r.z-t.z)>1.8?this.goTo(r.x,r.z,1.6,!0):(n.interact=!0,n.interactPressed=!1,n.crouch=!0))}doFollow(e){let t=this.a,n=this.cmd,r=this.leader();if(!r)return;let i=Math.hypot(r.x-t.x,r.z-t.z);i<28&&this.pickLootNear(24,r)?this.doLootStep():(this.goTo(r.x+(t.id%3-1)*3,r.z+3,7,!0),i<9&&(n.crouch=!1))}doTravel(e){let t=this.a,n=this.m;if(this.pingGoal){this.goTo(this.pingGoal.x,this.pingGoal.z,3,!0)&&(this.pingGoal=null);return}let r,i,a=n.zone;if(a&&(this.outsideZone()||a.phase>=0&&a.state!==`wait`||a.remaining<40)){let e=Math.max(2,a.nr*.5);r=a.nx+(t.id*37%11-5)*e/8,i=a.nz+(t.id*53%11-5)*e/8,this.goTo(r,i,4,!0)}else if(this.pickLootNear(80,t))this.doLootStep();else{if(!this.roamGoal||Math.hypot(this.roamGoal.x-t.x,this.roamGoal.z-t.z)<6){let e=n.map.pois[this.rng.int(0,n.map.pois.length-1)];this.roamGoal={x:e.x+this.rng.range(-e.r*.4,e.r*.4),z:e.z+this.rng.range(-e.r*.4,e.r*.4)},a&&a.outside(this.roamGoal.x,this.roamGoal.z,10)&&(this.roamGoal={x:a.cx+this.rng.range(-a.r*.6,a.r*.6),z:a.cz+this.rng.range(-a.r*.6,a.r*.6)})}this.goTo(this.roamGoal.x,this.roamGoal.z,5,!0)}}doLoot(e){let t=this.a;this.pickLootNear(70,t)?this.doLootStep():this.doTravel(e)}itemScore(e){let t=this.a,n=e.item;switch(n.kind){case`weapon`:{let e=af[Cu[n.id].cls]+n.tier*.4,r=t.weapons.map(e=>e?af[e.def.cls]+.3:0),i=Math.min(r[0]||0,r[1]||0);return t.weapons.some(e=>e?.def.id===n.id)?.2:t.weapons[1]?e>i+1?5+(e-i):.3:9}case`ammo`:{let e=n.id;if(!t.weapons.some(t=>t?.def.ammo===e))return .1;let r=t.inv.ammo[e]/Gu(t.inv,e);return r>.8?.2:6*(1-r)+1}case`heal`:{let e=n.id;return t.inv.heals[e]>=Ku(t.inv,e)?.1:3+(Du[e].hp>=100||Du[e].shield>=100?1.5:0)-t.inv.heals[e]*.3}case`attach`:{let e=Vu[n.id],r=t.weapons.find(t=>t&&t.def.slots.includes(e.slot)&&e.compat.includes(t.def.cls));if(!r)return .2;let i=r.att[e.slot];return i?Vu[i].tier<e.tier?3.5:.2:4}case`armor`:return n.tier>t.inv.armor?7+(n.tier-t.inv.armor)*2:0;case`helmet`:return n.tier>t.inv.helmet?4+(n.tier-t.inv.helmet):0;case`pack`:return n.tier>t.inv.pack?3.5:0}}pickLootNear(e,t){let n=this.a,r=this.m;if(this.lootT-=1/60,this.lootGoal&&(`item`in this.lootGoal?r.loot.includes(this.lootGoal)||(this.lootGoal=null):this.lootGoal.opened&&(this.lootGoal=null),this.lootGoal&&this.lootT>0))return!0;if(this.lootT>0&&!this.lootGoal)return!1;this.lootT=.8+this.rng.range(0,.6);let i=null,a=0,o=(e,t)=>r.world.heightAt(e,t);for(let s of r.loot){let c=Math.hypot(s.x-n.x,s.z-n.z);if(c>e||Math.hypot(s.x-t.x,s.z-t.z)>e||s.y-o(s.x,s.z)>1.4||(this.ignore.get(s.id)??0)>r.time||r.zone&&r.zone.outside(s.x,s.z,8)&&r.zone.phase>=0)continue;let l=this.itemScore(s)/(c+12);l>a&&(a=l,i=s)}for(let t of r.bins){if(t.opened)continue;let r=Math.hypot(t.spawn.x-n.x,t.spawn.z-n.z);if(r>e||t.spawn.y-o(t.spawn.x,t.spawn.z)>1.4)continue;let s=5/(r+12);s>a&&(a=s,i=t)}return this.lootGoal=i&&a>.04?i:null,!!this.lootGoal}doLootStep(){let e=this.a,t=this.m,n=this.cmd,r=this.lootGoal;if(!r)return;let i=`item`in r,a=i?r.x:r.spawn.x,o=i?r.z:r.spawn.z;if(Math.hypot(a-e.x,o-e.z)>1.7)this.goTo(a,o,1.5,!0);else if(n.sprint=!1,i){if(r.item.kind===`weapon`&&e.weapons[0]&&e.weapons[1]){let t=af[e.weapons[0].def.cls]<=af[e.weapons[1].def.cls]?0:1;if(e.slot!==t){n.slot=t;return}}t.pickupGround(e,r)||this.ignore.set(r.id,t.time+40),this.lootGoal=null,this.lootT=0}else t.openBin(r),this.lootGoal=null,this.lootT=0}weaponMgmt(e){let t=this.a,n=this.cmd;this.m;let r=t.weapon;if(!r){t.weapons[1-t.slot]&&(n.slot=1-t.slot);return}t.reloadT<=0&&!t.heal&&r.mag<r.stats.mag&&t.inv.ammo[r.def.ammo]>0&&(e&&r.mag!==0||(n.reload=!0)),this.wpSwitchT-=1/60;let i=t.weapons[1-t.slot];if(this.wpSwitchT<=0&&i&&e&&this.target&&t.reloadT<=0){this.wpSwitchT=1.5;let e=this.mem.get(this.target.id);if(e){let a=Math.hypot(e.x-t.x,e.z-t.z),o=e=>{let[n,r]=of[e.def.cls];return(a<n?(n-a)/n:a>r?(a-r)/r:0)+(e.mag+t.inv.ammo[e.def.ammo]>0?0:5)+(e.mag===0&&t.inv.ammo[e.def.ammo]===0?5:0)};o(i)+.4<o(r)&&(n.slot=1-t.slot)}}}tryAbilities(e,t,n){let r=this.a,i=this.cmd,a=this.m;if(this.abilityT-=e,this.abilityT>0||r.status.jam>0||r.state!==`alive`||(this.abilityT=.45+this.rng.range(0,.3),!this.rng.chance(this.d.ability)))return;let o=(r.hp+r.shield)/(r.maxHp+r.shieldMax+1),s=n?Math.hypot(n.x-r.x,n.z-r.z):999,c=!!n?.vis,l=a.teamMates(r),u=(e,t)=>{!t||r.cd[e]>0||(e===0?i.ability=!0:i.ultimate=!0)},d=r.hero.active.aiHint,f=r.hero.ult.aiHint,p=r.hero.active.id,m=r.hero.ult.id,h=l.find(e=>e.state===`down`&&Math.hypot(e.x-r.x,e.z-r.z)<14),g=l.some(e=>e.state===`alive`&&e.hp<55&&Math.hypot(e.x-r.x,e.z-r.z)<8)||o<.55,_=!!t&&!!n&&a.time-n.seen<3,v=(e,t,n)=>{switch(t){case`dash`:u(e,_&&c&&s>7&&s<24&&o>.4||this.mode===`flee`);break;case`lane`:u(e,this.mode===`travel`&&this.path.length>4&&!!a.zone&&a.zone.outside(r.x,r.z,20));break;case`wall`:u(e,_&&c&&s>6&&s<50&&o<.85);break;case`dome`:u(e,_&&c&&s<45&&(g||!!h));break;case`pulse`:u(e,_&&!c&&s<45||this.mode===`travel`&&this.rng.chance(.05)&&a.time-this.lastSeenAny>8);break;case`drone`:u(e,_&&s<40||!!h&&!_);break;case`pod`:u(e,g&&(!_||!c));break;case`beacon`:u(e,!!h||l.some(e=>e.state===`alive`&&e.hp<40)&&o<.6);break;case`mine`:u(e,_&&!c&&s<30||this.mode===`cover`||this.mode===`flee`);break;case`emp`:u(e,_&&c&&s<32&&s>8);break;case`lift`:u(e,this.stuckN>0||_&&c&&s<22&&o<.5);break;case`pad`:u(e,this.mode===`travel`&&!!a.zone&&a.zone.outside(r.x,r.z,40));break;case`charge`:u(e,_&&c&&s<13&&s>4);break;case`overdrive`:u(e,_&&c&&s<40&&o>.35);break;case`decoy`:u(e,_&&o<.55||this.mode===`flee`);break;case`cloak`:u(e,_&&o<.5&&!c||this.mode===`flee`)}};v(0,p,d),v(1,m,f)}},cf=`ユズ.カナタ.ハル.ソラ.レン.ミナト.アカリ.シグレ.ホムラ.イオ.ナギ.ツバサ.リョウ.アオイ.スバル.ヒカル.マイカ.トウマ.ユイ.コハク.ライカ.ジン.ノエル.カイ.ミズキ.レイ.セナ.タクト.ハヤテ.ルカ.シオン.ダイチ.ナツメ.ゲン`.split(`.`),lf=null,uf=null,df=null,ff=null;function pf(e){return e?(df??=nf(),ff??=new qd(df.world),{map:df,nav:ff}):(lf??=tf(),uf??=new qd(lf.world),{map:lf,nav:uf})}var mf=1,hf=class{cfg;map;world;nav;rng;bus=new xu;combat;abilities;zone=null;actors=[];player;teamCount=0;loot=[];bins=[];pings=[];noises=[];ship=null;time=0;state=`play`;training;teamPlace=new Map;playerOut=!1;winnerTeam=-1;result=null;spectateId=-1;zoneTick=0;cmds=new Map;nextPing=1;focus=null;interactHold=0;playerJumped=!1;dropTarget=null;allyJumpAt=new Map;dummyT=new Map;constructor(e){this.cfg=e,this.training=e.mode===`training`;let{map:t,nav:n}=pf(this.training);this.map=t,this.world=t.world,this.nav=n,this.rng=new Kl(e.seed),this.combat=new wd(this),this.abilities=new Ed(this),this.dropTarget=e.dropTarget??null,this.training?this.setupTraining():this.setupRoyale()}emit(e,t){if(e===`gunshot`){let e=t;this.noises.push({x:e.pos.x,z:e.pos.z,r:e.noise,t:this.time,team:e.actor.team,kind:`shot`,id:e.actor.id})}else if(e===`footstep`){let e=t,n=e.loud===2?26:e.loud===1?14:4;this.noises.push({x:e.actor.x,z:e.actor.z,r:n,t:this.time,team:e.actor.team,kind:`step`,id:e.actor.id})}this.bus.emit(e,t)}makeActor(e,t,n,r,i=``){let a=new ld(e,t,n,r);return a.skin=i,a.weapons[0]=new Ju(Tu),a.inv.ammo.light=28,a.shield=0,a}setupRoyale(){let e=this.cfg,t=Math.max(6,Math.round(e.players/3)*3);this.teamCount=t/3;let n=this.rng.shuffle([...cf]),r=0,i=0;for(let t=0;t<this.teamCount;t++){let a=this.rng.shuffle(ql.map(e=>e.id));for(let o=0;o<3;o++){let s=a[o];t===0&&(s=o===0?e.heroId:e.allyHeroes?.[o-1]??a.filter(t=>t!==e.heroId&&t!==e.allyHeroes?.[0])[o-1]??a[o]);let c=t===0&&o===0?e.playerName:n[i++%n.length],l=this.makeActor(r++,c,t,s,t===0&&o===0?e.skins?.[s]??``:``);l.phase=`ship`,t===0&&o===0?(l.isPlayer=!0,this.player=l):l.ai=new sf(l,this,e.difficulty),this.actors.push(l)}}let a=this.rng.range(0,Math.PI*2),o=this.rng.range(-70,70),s=Math.cos(a),c=Math.sin(a),l=-c,u=s;this.ship={x:l*o-s*340,y:300,z:u*o-c*340,dx:s,dz:c,speed:24,t:0,yaw:Math.atan2(-s,-c),length:680,progress:0},this.state=`drop`;let d=this.map.pois.filter(e=>Math.abs((e.x-l*o)*l+(e.z-u*o)*u)<170),f=d.length?d:this.map.pois;for(let e=0;e<this.teamCount;e++){let t=this.rng.weighted(f,e=>e.tier===3?3:e.tier===2?2.2:1),n={x:t.x+this.rng.range(-t.r*.5,t.r*.5),z:t.z+this.rng.range(-t.r*.5,t.r*.5)},r=(n.x-this.ship.x)*s+(n.z-this.ship.z)*c,i=55+Math.abs((n.x-this.ship.x)*l+(n.z-this.ship.z)*u)*.45+this.rng.range(0,40);for(let t of this.actors)t.team===e&&t.ai?.setDrop(n,r-i+(t.isPlayer?0:this.rng.range(0,14)))}this.zone=new Kd(new Kl(e.seed^24301),this.nav),this.spawnLoot(),this.updateShip(0)}setupTraining(){let e=this.cfg;this.teamCount=2;let t=this.makeActor(0,e.playerName,0,e.heroId,e.skins?.[e.heroId]??``);t.isPlayer=!0,this.player=t;let n=this.map.spawnPoints[0];t.x=n.x,t.z=n.z,t.y=this.world.heightAt(n.x,n.z),t.phase=`ground`,t.grounded=!0,t.yaw=0,t.cd=[0,0],this.actors.push(t),[[-20,-20,!1],[-8,-30,!0],[8,-22,!1],[22,-30,!0],[0,-45,!1],[30,-10,!0]].forEach(([e,t,n],r)=>{let i=this.makeActor(1+r,`ターゲット${r+1}`,1,ql[r*3%ql.length].id);i.isDummy=!0,i.x=e,i.z=t,i.y=0,i.phase=`ground`,i.grounded=!0,i.yaw=Math.PI,i.inv.armor=2,i.shield=75,i.weapons[0]=null,this.dummyT.set(i.id,+!!n),this.actors.push(i)}),this.state=`play`,this.spawnLoot(),t.inv.ammo={light:120,heavy:100,shell:36,sniper:30,energy:90},t.inv.heals={patch:5,kit:2,cell:5,battery:2}}spawnLoot(){let e=new Kl(this.cfg.seed^0xabc123);if(this.training){let{WEAPON_LIST:t}=gf();t.forEach((e,t)=>{let n=this.map.loot[t];n&&this.addGround({kind:`weapon`,id:e.id,qty:e.mag,tier:3,attach:{}},n.x,n.y,n.z,!0)});let n=this.map.loot.slice(8);for(let t of n)this.addGround(Ud(e,3),t.x,t.y,t.z,!0)}else{for(let t of this.map.loot)e.chance(t.indoor?.92:.7)&&(this.addGround(Ud(e,t.tier),t.x,t.y,t.z,!0),t.tier===3&&e.chance(.35)&&this.addGround(Ud(e,t.tier),t.x+e.range(-.5,.5),t.y,t.z+e.range(-.5,.5),!0));this.map.bins.forEach((e,t)=>this.bins.push({id:t,spawn:e,opened:!1,openT:0}))}}addGround(e,t,n,r,i=!1){let a={id:mf++,item:e,x:t,y:n,z:r,born:this.time,popFrom:i?void 0:n+.6};return this.loot.push(a),this.emit(`dropItem`,{ground:a}),a}dropItem(e,t,n,r){let i=this.rng.range(0,Math.PI*2),a=this.rng.range(.7,1.4),o=t+Math.cos(i)*a,s=r+Math.sin(i)*a,c=this.world.groundAt(o,s,n+1.5,.2,1)+.35;this.addGround(e,o,c,s)}removeGround(e){let t=this.loot.indexOf(e);t>=0&&this.loot.splice(t,1)}setPlayerCmd(e){this.cmds.set(this.player.id,e)}update(e){for(this.state===`ended`&&this.training,e=Math.min(e,.05),this.time+=e,this.updateShip(e);this.noises.length&&this.time-this.noises[0].t>1.2;)this.noises.shift();let t=cd();for(let n of this.actors){if(n.state===`dead`)continue;let r;n.isPlayer?r=this.cmds.get(n.id)??t:n.ai?(n.ai.think(e),r=n.ai.cmd):r=n.isDummy?this.dummyCmd(n,e):t,n.update(r,e,this)}this.abilities.update(e),this.updateInteractions(e),this.updateBleed(e),this.updateZone(e),this.updateBins(e),this.updateDummies(e),this.pings=this.pings.filter(t=>(t.ttl-=e)>0);for(let e of this.actors)e.state!==`dead`&&e.phase===`ground`&&e.y<-40&&(e.y=this.world.heightAt(e.x,e.z)+1,e.vy=0),e.state!==`dead`&&e.phase===`ground`&&!isFinite(e.x+e.y+e.z)&&(e.x=0,e.z=0,e.y=20,e.vx=e.vy=e.vz=0)}dummyCmd(e,t){let n=cd();if(e.state!==`alive`)return n;if(this.dummyT.get(e.id)){let t=this.time+e.id*1.7;n.moveX=Math.sin(t*.9)>0?1:-1,n.crouch=Math.sin(t*.37)>.8}return n}updateDummies(e){if(this.training){for(let t of this.actors)if(t.isDummy&&t.state===`dead`&&(t.zoneT+=e)>3){t.zoneT=0,t.state=`alive`,t.hp=t.maxHp,t.shield=75,t.downHp=0;let e=[[-20,-20],[-8,-30],[8,-22],[22,-30],[0,-45],[30,-10]][t.id-1];t.x=e[0],t.z=e[1],t.y=0,t.vx=t.vz=0}}}updateShip(e){let t=this.ship;if(!t)return;t.t+=e,t.progress=t.t*t.speed,t.x+=t.dx*t.speed*e,t.z+=t.dz*t.speed*e;let n=!1;for(let e of this.actors){if(e.phase!==`ship`)continue;n=!0,e.x=t.x,e.y=t.y-3,e.z=t.z,e.yaw=t.yaw;let r=!1;if(t.progress>t.length-45)r=!0;else if(e.isPlayer)r=!1;else if(e.ai){r=e.ai.shouldJump(t.progress,t.length);let n=this.allyJumpAt.get(e.id);e.team===0&&this.playerJumped&&n!==void 0&&this.time>=n&&(r=!0),e.team===0&&!this.playerJumped&&e.ai.followLeaderDrop&&(r=!1)}r&&this.jumpFromShip(e)}!n&&t.progress>t.length&&(this.ship=null),this.state===`drop`&&!this.actors.some(e=>e.phase===`ship`)&&(this.state=`play`),this.state===`drop`&&t.progress}jumpFromShip(e){e.phase===`ship`&&(e.phase=`dive`,e.vx=this.ship?this.ship.dx*10:0,e.vz=this.ship?this.ship.dz*10:0,e.vy=-4,e.pitch=-.5,e.isPlayer&&(this.playerJumped=!0,this.actors.filter(e=>e.team===0&&!e.isPlayer&&e.phase===`ship`).forEach(e=>this.allyJumpAt.set(e.id,this.time+this.rng.range(.4,1.4)))),this.emit(`jump_ship`,{actor:e}))}playerJump(){this.player.phase===`ship`&&this.jumpFromShip(this.player)}setDropTarget(e,t){this.dropTarget={x:e,z:t}}findFocus(e){if(e.state!==`alive`||e.phase!==`ground`)return null;let t=e.eyePos(),n=e.aimDir();for(let t of this.actors)if(t.team===e.team&&t.state===`down`&&Math.hypot(t.x-e.x,t.z-e.z)<2.4&&Math.abs(t.y-e.y)<2)return{kind:`revive`,a:t};let r=null,i=.78,a=(e,a,o,s,c)=>{let l=e-t.x,u=a-t.y,d=o-t.z,f=Math.hypot(l,u,d);if(f>s)return;let p=(l*n.x+u*n.y+d*n.z)/(f||1),m=f<1.3?Math.max(p,.9):p;m>i&&(i=m,r=c())};for(let t of this.loot)Math.abs(t.x-e.x)>3.6||Math.abs(t.z-e.z)>3.6||a(t.x,t.y,t.z,3.4,()=>({kind:`item`,g:t}));for(let t of this.bins)t.opened||Math.abs(t.spawn.x-e.x)>3.6||Math.abs(t.spawn.z-e.z)>3.6||a(t.spawn.x,t.spawn.y,t.spawn.z,3.4,()=>({kind:`bin`,b:t}));return r}updateInteractions(e){let t=this.player;this.focus=t?this.findFocus(t):null;for(let e of this.actors)e.reviver=null;for(let t of this.actors){if(t.state!==`alive`)continue;let n=t.isPlayer?!!this.cmds.get(t.id)?.interact:!!t.ai?.reviveTarget,r=t.isPlayer?this.focus?.kind===`revive`?this.focus.a:null:t.ai?.reviveTarget??null;if(!n||!r||r.state!==`down`||Math.hypot(r.x-t.x,r.z-t.z)>2.6)continue;r.reviver=t;let i=5*(t.heroId===`noa`?.7:1);r.reviveProgress+=e/i,t.vx*=.8,t.vz*=.8,r.reviveProgress>=1&&(r.state=`alive`,r.hp=30,r.downHp=0,r.reviveProgress=0,r.h=1.8,this.emit(`revive`,{victim:r,reviver:t}))}for(let t of this.actors)t.state===`down`&&!t.reviver&&(t.reviveProgress=Math.max(0,t.reviveProgress-e*.5));let n=t?this.cmds.get(t.id):null;t&&n&&t.state===`alive`&&n.interactPressed&&this.focus&&(this.focus.kind===`item`?this.pickupGround(t,this.focus.g):this.focus.kind===`bin`&&this.openBin(this.focus.b))}pickupGround(e,t){if(!this.loot.includes(t))return!1;let n=Od(e,t.item,this);return n.ok?(n.remaining?t.item=n.remaining:this.removeGround(t),this.emit(`pickup`,{actor:e,item:t.item,msg:n.msg}),!0):(e.isPlayer&&this.emit(`announce`,{text:n.msg,kind:`warn`}),!1)}openBin(e){if(e.opened)return;e.opened=!0,e.openT=0;let t=Wd(this.rng,e.spawn.tier);for(let n of t)this.dropItem(n,e.spawn.x,e.spawn.y+.2,e.spawn.z);this.emit(`binOpen`,{bin:e})}updateBins(e){for(let t of this.bins)t.opened&&(t.openT+=e)}updateBleed(e){for(let t of this.actors)t.state===`down`&&(t.reviver||(t.downHp-=1.2*e),t.downHp<=0&&this.combat.kill(t,t.lastDamager,{source:`bleed`,head:!1}))}updateZone(e){if(!this.zone)return;let t=this.zone,n=t.phase,r=t.state;if(t.update(e),(t.phase!==n||t.state!==r)&&(t.state===`shrink`?this.emit(`zone`,{text:`安全地帯が縮小を開始`,phase:t.phase}):t.state===`wait`&&t.phase>=0&&this.emit(`zone`,{text:`次の安全地帯が決定`,phase:t.phase})),this.zoneTick+=e,this.zoneTick>=1){--this.zoneTick;let e=t.phase<0?1:t.dps;for(let n of this.actors)n.state!==`dead`&&n.phase!==`ship`&&t.outside(n.x,n.z)&&this.combat.damage(n,null,e,{source:`zone`,head:!1})}}addPing(e,t,n,r,i,a=``){this.pings=this.pings.filter(t=>t.owner!==e);let o={id:this.nextPing++,team:e.team,owner:e,kind:t,x:n,y:r,z:i,ttl:9,label:a};return this.pings.push(o),this.emit(`ping`,{ping:o}),o}playerPing(){let e=this.player;if(e.state===`dead`)return null;let t=e.eyePos(),n=e.aimDir(),r=this.world.raycast(t,n,300,{bulletOnly:!1}),i=`go`,a=``,o=t.x+n.x*r.t,s=t.y+n.y*r.t,c=t.z+n.z*r.t,l=null,u=.985;for(let i of this.actors){if(i.team===e.team||i.state===`dead`||i.phase===`ship`)continue;let a=i.x-t.x,o=i.y+1-t.y,s=i.z-t.z,c=Math.hypot(a,o,s);if(c>220||c>r.t+2)continue;let d=(a*n.x+o*n.y+s*n.z)/c;d>u&&this.world.los(t,{x:i.x,y:i.y+1,z:i.z})&&(u=d,l=i)}if(l)i=`enemy`,a=`敵`,o=l.x,s=l.y+1,c=l.z;else{let e=null,r=.985;for(let i of this.loot){let a=i.x-t.x,o=i.y-t.y,s=i.z-t.z,c=Math.hypot(a,o,s);if(c>60)continue;let l=(a*n.x+o*n.y+s*n.z)/c;l>r&&(r=l,e=i)}e&&(i=`loot`,a=`物資`,o=e.x,s=e.y,c=e.z)}return this.addPing(e,i,o,s,c,a)}onActorDead(e){if(Ld(e,this),e.weapons=[null,null],!this.actors.some(t=>t.team===e.team&&t.state!==`dead`)&&!this.training&&!this.teamPlace.has(e.team)){let t=this.aliveTeams().length+1;this.teamPlace.set(e.team,t);for(let n of this.actors)n.team===e.team&&(n.placement=t);this.emit(`teamOut`,{team:e.team,place:t}),e.team===0&&(this.playerOut=!0,this.finishResult(t,!1)),this.checkEnd()}this.training&&e.isPlayer&&setTimeout(()=>this.respawnTrainingPlayer(),800)}respawnTrainingPlayer(){let e=this.player;e.state=`alive`,e.hp=e.maxHp,e.shield=0,e.x=0,e.z=46,e.y=0,e.vx=e.vz=e.vy=0,e.weapons[0]??=new Ju(Tu),e.inv.ammo={light:120,heavy:100,shell:36,sniper:30,energy:90}}aliveTeams(){let e=new Set;for(let t of this.actors)t.state!==`dead`&&e.add(t.team);return[...e]}aliveCount(){return this.actors.filter(e=>e.state!==`dead`).length}checkEnd(){if(this.training||this.state===`ended`)return;let e=this.aliveTeams();e.length<=1&&(this.winnerTeam=e[0]??-1,this.state=`ended`,e[0]!==void 0&&this.teamPlace.set(e[0],1),e[0]===0&&this.finishResult(1,!0),this.emit(`matchEnd`,{winner:this.winnerTeam}))}finishResult(e,t){if(this.result)return;let n=this.actors.filter(e=>e.team===0).map(e=>({name:e.name,hero:e.heroId,kills:e.kills,damage:Math.round(e.damageDealt),isPlayer:e.isPlayer})),r=this.player;this.result={win:t,place:e,teams:this.teamCount,kills:n.reduce((e,t)=>e+t.kills,0),damage:n.reduce((e,t)=>e+t.damage,0),duration:this.time,heroId:r.heroId,mode:this.cfg.mode,squad:n}}spectateTargets(){let e=this.actors.filter(e=>e.team===0&&e.state!==`dead`&&!e.isPlayer);return e.length?e:this.actors.filter(e=>e.state===`alive`)}spectateCurrent(){let e=this.spectateTargets();return e.length?e.find(e=>e.id===this.spectateId)??e[0]:null}spectateCycle(e){let t=this.spectateTargets();if(!t.length)return;let n=Math.max(0,t.findIndex(e=>e.id===this.spectateId));this.spectateId=t[(n+e+t.length)%t.length].id}teamMates(e){return this.actors.filter(t=>t.team===e.team&&t!==e)}enemiesOf(e){return this.actors.filter(t=>t.team!==e.team&&t.state!==`dead`)}rarityColor(e){return Eu[uu(e,1,4)].color}distTo(e,t){return gu(e,t)}};function gf(){return{WEAPON_LIST:wu}}function _f(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new pr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=vf(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=vf(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function vf(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Qn(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var yf={day:{top:3112920,horizon:0xbfe6f5,bottom:9417928,sun:0xfff2d6,sunInt:2.3,hemiSky:0xa9cff0,hemiGround:4872778,hemiInt:.85,fog:0xa8d4e8,fogNear:90,fogFar:520,sunDir:[-.5,.75,.35],stars:0,exposure:1},dusk:{top:2760540,horizon:0xff9b6a,bottom:8014442,sun:0xffb27a,sunInt:2.2,hemiSky:0xb48cc8,hemiGround:4864592,hemiInt:.95,fog:0xd9857a,fogNear:70,fogFar:460,sunDir:[-.85,.28,.4],stars:.35,exposure:1},night:{top:263958,horizon:1451338,bottom:659488,sun:9417983,sunInt:.55,hemiSky:3821704,hemiGround:1317420,hemiInt:.75,fog:791600,fogNear:50,fogFar:380,sunDir:[.4,.6,-.5],stars:1,exposure:1.1}},bf=class{mesh;stars;mat;constructor(){this.mat=new la({side:1,depthWrite:!1,fog:!1,uniforms:{top:{value:new K},horizon:{value:new K},bottom:{value:new K},sunDir:{value:new U(0,1,0)},sunCol:{value:new K}},vertexShader:`varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,fragmentShader:`varying vec3 vP; uniform vec3 top; uniform vec3 horizon; uniform vec3 bottom; uniform vec3 sunDir; uniform vec3 sunCol;
        void main(){
          float h = vP.y;
          vec3 c = h > 0.0 ? mix(horizon, top, pow(clamp(h,0.0,1.0), 0.55)) : mix(horizon, bottom, pow(clamp(-h*2.5,0.0,1.0), 0.6));
          float s = max(dot(normalize(vP), normalize(sunDir)), 0.0);
          c += sunCol * (pow(s, 600.0) * 3.0 + pow(s, 12.0) * 0.18);
          gl_FragColor = vec4(c, 1.0);
        }`}),this.mesh=new J(new $i(900,32,16),this.mat),this.mesh.renderOrder=-10,this.mesh.frustumCulled=!1;let e=new Float32Array(1800);for(let t=0;t<600;t++){let n=Math.random()*2-1,r=Math.random()*Math.PI*2,i=Math.sqrt(1-n*n);e[t*3]=Math.cos(r)*i*850,e[t*3+1]=Math.abs(n)*850*.9+40,e[t*3+2]=Math.sin(r)*i*850}let t=new pr;t.setAttribute(`position`,new Qn(e,3)),this.stars=new Ii(t,new ji({color:0xffffff,size:2.2,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,fog:!1})),this.stars.frustumCulled=!1}apply(e){let t=this.mat.uniforms;t.top.value.setHex(e.top),t.horizon.value.setHex(e.horizon),t.bottom.value.setHex(e.bottom),t.sunDir.value.set(...e.sunDir),t.sunCol.value.setHex(e.sun),this.stars.material.opacity=e.stars}};function xf(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function Sf(t,n=!0){let r=new zi(t);return n&&(r.wrapS=r.wrapT=e),r.colorSpace=ze,r.anisotropy=4,r}function Cf(e,t,n,r){let i=e.getImageData(0,0,t,n);for(let e=0;e<i.data.length;e+=4){let t=(Math.random()-.5)*r;i.data[e]+=t,i.data[e+1]+=t,i.data[e+2]+=t}e.putImageData(i,0,0)}function wf(e=`#d6deea`,t=`#8c98ab`){let[n,r]=xf(256,256);r.fillStyle=e,r.fillRect(0,0,256,256),Cf(r,256,256,10),r.strokeStyle=t,r.lineWidth=3,r.strokeRect(2,2,252,252),r.lineWidth=1.5,r.beginPath(),r.moveTo(128,2),r.lineTo(128,254),r.moveTo(2,128),r.lineTo(254,128),r.stroke(),r.fillStyle=t;for(let[e,t]of[[12,12],[244,12],[12,244],[244,244],[116,116],[140,140]])r.beginPath(),r.arc(e,t,2.2,0,7),r.fill();return Sf(n)}function Tf(e=`#566079`,t=`#6b7893`){let[n,r]=xf(256,256);r.fillStyle=e,r.fillRect(0,0,256,256),Cf(r,256,256,14),r.strokeStyle=t,r.lineWidth=2;for(let e=0;e<=256;e+=64)r.beginPath(),r.moveTo(e,0),r.lineTo(e,256),r.moveTo(0,e),r.lineTo(256,e),r.stroke();return Sf(n)}function Ef(e){let[t,n]=xf(256,256);n.fillStyle=e,n.fillRect(0,0,256,256);for(let e=0;e<256;e+=16){let t=n.createLinearGradient(e,0,e+16,0);t.addColorStop(0,`rgba(0,0,0,0.28)`),t.addColorStop(.5,`rgba(255,255,255,0.10)`),t.addColorStop(1,`rgba(0,0,0,0.0)`),n.fillStyle=t,n.fillRect(e,0,16,256)}return Cf(n,256,256,10),Sf(t)}function Df(){let[e,t]=xf(256,256);t.fillStyle=`#cfcde0`,t.fillRect(0,0,256,256);for(let e=0;e<120;e++){t.fillStyle=`rgba(${60+Math.random()*60},${60+Math.random()*50},${90+Math.random()*60},0.22)`;let e=Math.random()*256,n=Math.random()*256,r=8+Math.random()*30;t.beginPath(),t.ellipse(e,n,r,r*.6,Math.random()*3,0,7),t.fill()}return Cf(t,256,256,22),Sf(e)}function Of(){let[e,t]=xf(128,128);t.clearRect(0,0,128,128),t.strokeStyle=`rgba(255,255,255,0.9)`,t.lineWidth=3;for(let e=-1;e<4;e++)for(let n=-1;n<4;n++){let r=n*30*1.5*1.15,i=e*30*1.732+(n%2?25.98:0);t.beginPath();for(let e=0;e<6;e++){let n=Math.PI/3*e;t.lineTo(r+Math.cos(n)*30,i+Math.sin(n)*30)}t.closePath(),t.stroke()}return Sf(e)}function kf(){let[e,t]=xf(64,64),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.35,`rgba(255,255,255,0.45)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),Sf(e,!1)}function Af(){let[e,t]=xf(64,128);return t.clearRect(0,0,64,128),t.strokeStyle=`rgba(255,255,255,0.95)`,t.lineWidth=8,t.lineCap=`round`,t.lineJoin=`round`,t.beginPath(),t.moveTo(10,90),t.lineTo(32,50),t.lineTo(54,90),t.stroke(),Sf(e)}var jf={wall:{color:0xe4ebf5,tex:()=>wf(`#dfe7f2`,`#9aa7bb`),tile:4},concrete:{color:0xb3bccb,tex:()=>wf(`#b7c0ce`,`#8590a3`),tile:4},metal:{color:6055554,tex:()=>wf(`#5e6985`,`#3d465e`),tile:3,metal:.55,rough:.5},accent:{color:0xffb347,tile:3},floor:{color:8226979,tex:()=>Tf(`#6e7a96`,`#8793ae`),tile:2},crate:{color:0xd8a35a,tex:()=>wf(`#d9a65d`,`#8a5f2d`),tile:1.4},rock:{color:9341864,tex:()=>Df(),tile:5},hedge:{color:3516527,tex:()=>Df(),tile:2},glass:{color:0x9ae8ff,tile:4,transparent:.35},c1:{color:0xe05a44,tex:()=>Ef(`#e25b45`),tile:2.4},c2:{color:3900640,tex:()=>Ef(`#3c86e2`),tile:2.4},c3:{color:0xe6b83c,tex:()=>Ef(`#e8b93d`),tile:2.4},c4:{color:4174458,tex:()=>Ef(`#40b47c`),tile:2.4},trunk:{color:7032634,tile:2},bin:{color:2831696,tile:2}},Mf=(e,t,n)=>{let r=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return r-Math.floor(r)},Nf=class{map;group=new ln;sky=new bf;sun;hemi;fog;shadowSize=1024;props=new ln;tod=`day`;animated=[];t=0;constructor(e,t){this.map=e,t.add(this.group),this.fog=new vn(0xa8d4e8,80,520),t.fog=this.fog,t.add(this.sky.mesh,this.sky.stars),this.hemi=new Ia(0xbfe0ff,5925466,1.1),t.add(this.hemi),this.sun=new to(0xfff2d6,2.4),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(this.shadowSize,this.shadowSize);let n=this.sun.shadow.camera;n.left=-70,n.right=70,n.top=70,n.bottom=-70,n.near=1,n.far=400,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.05,t.add(this.sun,this.sun.target),this.buildTerrain(),this.buildBoxes(),this.buildDeco(),this.buildProps(),this.buildBins(),this.buildMisc(),this.group.add(this.props),this.setTime(`day`)}setShadows(e,t=2048){this.sun.castShadow=e,e&&t!==this.shadowSize&&(this.shadowSize=t,this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.sun.shadow.mapSize.set(t,t))}setTime(e){this.tod=e;let t=yf[e];this.sky.apply(t),this.hemi.color.setHex(t.hemiSky),this.hemi.groundColor.setHex(t.hemiGround),this.hemi.intensity=t.hemiInt,this.sun.color.setHex(t.sun),this.sun.intensity=t.sunInt,this.fog.color.setHex(t.fog),this.fog.near=t.fogNear,this.fog.far=t.fogFar,this.sunDir.set(...t.sunDir).normalize()}sunDir=new U(-.5,.75,.35);followShadow(e,t,n){let r=140/this.shadowSize,i=Math.round(e/r)*r,a=Math.round(n/r)*r;this.sun.target.position.set(i,t,a),this.sun.position.set(i+this.sunDir.x*160,t+this.sunDir.y*160,a+this.sunDir.z*160),this.sun.target.updateMatrixWorld()}buildTerrain(){let e=this.map.world,t=77.5,n=new K,r=new K(4173955),i=new K(2788474),a=new K(7302024),o=new K(3813222),s=new K(5661306),c=new K(0xb7a57a),l=this.map.isTraining,u=new fa({vertexColors:!0});this.terrainGroup=new ln;for(let d=0;d<8;d++)for(let f=0;f<8;f++){let p=new Zi(t,t,36,36);p.rotateX(-Math.PI/2),p.translate(-310+(f+.5)*t,0,-310+(d+.5)*t);let m=p.attributes.position,h=new Float32Array(m.count*3);for(let t=0;t<m.count;t++){let u=m.getX(t),d=m.getZ(t),f=Math.max(-280,Math.min(280,u)),p=Math.max(-280,Math.min(280,d)),g=e.heightAt(u,d);if(m.setY(t,g),l){n.set(4477034),n.multiplyScalar(.9+Mf(Math.floor(u*2),0,Math.floor(d*2))*.12),h[t*3]=n.r,h[t*3+1]=n.g,h[t*3+2]=n.b;continue}let _=.8,v=Math.max(Math.abs(e.heightAt(f+_,p)-e.heightAt(f-_,p)),Math.abs(e.heightAt(f,p+_)-e.heightAt(f,p-_)))/(2*_),y=Mf(Math.floor(u/3),1,Math.floor(d/3));n.copy(r).lerp(i,y*.8+Math.sin(u*.03)*.2),g<-2&&n.lerp(o,pu(-2,-9,g)),g>6&&n.lerp(c,pu(6,12,g)*.4),n.lerp(a,pu(.35,.75,v));for(let t of e.terrain.pads){let e=Math.hypot(u-t.x,d-t.z);e<t.r?n.lerp(s,.7*(t.name?1:.5)):e<t.r+t.blend*.5&&n.lerp(s,.2)}n.multiplyScalar(.92+Mf(Math.floor(u),2,Math.floor(d))*.14),h[t*3]=n.r,h[t*3+1]=n.g,h[t*3+2]=n.b}p.setAttribute(`color`,new Qn(h,3)),p.computeVertexNormals(),p.computeBoundingSphere();let g=new J(p,u);g.receiveShadow=!0,this.terrainGroup.add(g)}this.group.add(this.terrainGroup)}terrainGroup;buildBoxes(){let e=new Map;for(let t of this.map.world.boxes){if(t.mat===`bin`)continue;let n=new Ui(t.maxX-t.minX,t.maxY-t.minY,t.maxZ-t.minZ);n.translate((t.minX+t.maxX)/2,(t.minY+t.maxY)/2,(t.minZ+t.maxZ)/2);let r=jf[t.mat].tile,i=n.attributes.position,a=n.attributes.normal,o=n.attributes.uv,s=new Float32Array(i.count*3),c=.9+Mf(t.minX,t.minY,t.minZ)*.14;for(let e=0;e<i.count;e++){let n=Math.abs(a.getX(e)),l=Math.abs(a.getY(e)),u=i.getX(e),d=i.getY(e),f=i.getZ(e);l>.5?o.setXY(e,u/r,f/r):n>.5?o.setXY(e,f/r,d/r):o.setXY(e,u/r,d/r);let p=du(.72,1,Math.min(1,Math.max(0,(d-t.minY)/1.2))*(t.minY<-1?.5:1)+(t.minY<-1?.5:0)),m=c*(l>.5&&a.getY(e)>0?1.06:1)*p;s[e*3]=m,s[e*3+1]=m,s[e*3+2]=m}n.setAttribute(`color`,new Qn(s,3));let l=e.get(t.mat);l||e.set(t.mat,l=[]),l.push(n)}for(let[t,n]of e){let e=jf[t],r=_f(n,!1),i=e.tex?.(),a=e.metal===void 0?new fa({color:e.color,map:i,vertexColors:!0,emissive:e.emissive??0,transparent:!!e.transparent,opacity:e.transparent??1}):new da({color:e.color,map:i,vertexColors:!0,metalness:e.metal,roughness:e.rough??.6});t===`accent`&&(a.emissive=new K(4860416));let o=new J(r,a);o.castShadow=t!==`glass`,o.receiveShadow=!0,this.group.add(o)}}buildDeco(){let e=new Map;for(let t of this.map.deco){let n=new Ui(t.maxX-t.minX,t.maxY-t.minY,t.maxZ-t.minZ);n.translate((t.minX+t.maxX)/2,(t.minY+t.maxY)/2,(t.minZ+t.maxZ)/2);let r=e.get(t.color);r||e.set(t.color,r=[]),r.push(n)}for(let[t,n]of e){let e=new q({color:t,fog:!0});this.group.add(new J(_f(n,!1),e))}}buildProps(){let e=[];for(let t of this.map.props){if(t.kind===`tree`){e.push(t);continue}let n=new K(t.color),r,i=t.glow?new q({color:n}):new fa({color:n});t.kind===`cyl`?(r=new J(new Ki(t.r2??t.r,t.r,t.h,20,1),i),r.position.set(t.x,t.y+t.h/2,t.z),r.castShadow=!0):t.kind===`cone`?(r=new J(new qi(t.r,t.h,12),i),r.position.set(t.x,t.y+t.h/2,t.z)):t.kind===`ring`?(r=new J(new ea(t.r,Math.max(.12,t.h*.35),8,48),i),r.rotation.x=Math.PI/2,r.position.set(t.x,t.y,t.z),this.animated.push(e=>{r.rotation.z=e*.4})):t.kind===`dome`?(r=new J(new $i(t.r,24,12,0,Math.PI*2,0,Math.PI/2),new fa({color:n,transparent:!0,opacity:.35,side:2})),r.scale.y=t.h/t.r,r.position.set(t.x,t.y,t.z)):(r=new J(new Ki(t.r,t.r,t.h,24),new q({color:n,transparent:!0,opacity:.7})),r.position.set(t.x,t.y,t.z)),this.props.add(r)}if(e.length){let t=new Ki(.22,.34,3.4,6);t.translate(0,1.7,0);let n=new qi(1,1,7);n.translate(0,.5,0);let r=new pi(t,new fa({color:7032634}),e.length),i=new pi(n,new fa({color:0xffffff}),e.length*2),a=new Pt,o=new ft,s=new U,c=new U,l=new K;e.forEach((e,t)=>{a.compose(c.set(e.x,e.y,e.z),o.identity(),s.set(1,1,1)),r.setMatrixAt(t,a),a.compose(c.set(e.x,e.y+2.2,e.z),o.identity(),s.set(e.r,e.h*.62,e.r)),i.setMatrixAt(t*2,a),l.setHex(e.color).multiplyScalar(.85+Mf(e.x,0,e.z)*.3),i.setColorAt(t*2,l),a.compose(c.set(e.x,e.y+2.2+e.h*.35,e.z),o.identity(),s.set(e.r*.7,e.h*.5,e.r*.7)),i.setMatrixAt(t*2+1,a),i.setColorAt(t*2+1,l)}),r.castShadow=!0,i.castShadow=!0,this.props.add(r,i)}}binBody;binLid;binLight;binOpen=[];binAnim=new Set;binM=new Pt;binQ=new ft;binV=new U;binS=new U(1,1,1);binE=new Wt;buildBins(){let e=this.map.bins,t=Math.max(1,e.length);this.binBody=new pi(new Ui(1,.945,.9),new fa({color:2831696}),t),this.binLid=new pi(new Ui(1.04,.14,.94),new fa({color:4872312}),t),this.binLight=new pi(new Ui(.5,.05,.06),new q({color:0xffffff}),t),this.binBody.count=this.binLid.count=this.binLight.count=e.length;let n=new K;e.forEach((e,t)=>{this.binM.compose(this.binV.set(e.x,e.y-.475,e.z),this.binQ.identity(),this.binS),this.binBody.setMatrixAt(t,this.binM),this.setBinLid(t,0),n.setHex(e.tier===3?0xb66bff:e.tier===2?4892927:8060906),this.binLight.setColorAt(t,n),this.binOpen.push(0)}),this.binBody.castShadow=!1,this.props.add(this.binBody,this.binLid,this.binLight)}setBinLid(e,t){let n=this.map.bins[e],r=-t*1.9;this.binQ.setFromEuler(this.binE.set(r,0,0));let i=n.x,a=n.y-.03,o=n.z-.45,s=(e,t,n,r,s)=>{let c=this.binV.set(e,t,n).applyQuaternion(this.binQ);return r.compose(c.set(i+c.x,a+c.y,o+c.z),this.binQ,this.binS),s};s(0,.05,.47,this.binM,this.binLid).setMatrixAt(e,this.binM),s(0,.14,.47,this.binM,this.binLight).setMatrixAt(e,this.binM),this.binLid.instanceMatrix.needsUpdate=!0,this.binLight.instanceMatrix.needsUpdate=!0}openBin(e){!this.map.bins[e]||this.binOpen[e]>0||(this.binOpen[e]=.001,this.binAnim.add(e),this.binLight.setColorAt(e,new K(2236962)),this.binLight.instanceColor&&(this.binLight.instanceColor.needsUpdate=!0))}buildMisc(){if(this.map.isTraining)return;let e=new J(new Zi(700,700),new q({color:8019199,transparent:!0,opacity:.16,depthWrite:!1}));e.rotation.x=-Math.PI/2,e.position.y=-6.5,this.group.add(e),new Qi(246,310,4,1)}update(e){this.t+=e;for(let e of this.animated)e(this.t);for(let t of this.binAnim)this.binOpen[t]=Math.min(1,this.binOpen[t]+e*3),this.setBinLid(t,this.binOpen[t]),this.binOpen[t]>=1&&this.binAnim.delete(t)}static makeZoneWall(){let e=new ln,t=Of();t.repeat.set(24,3);let n=new q({color:3716863,map:t,transparent:!0,opacity:.38,side:2,depthWrite:!1,blending:2}),r=new J(new Ki(1,1,220,96,1,!0),n);r.position.y=60,r.frustumCulled=!1;let i=new bi({color:0xffffff,transparent:!0,opacity:.85}),a=[];for(let e=0;e<=128;e++)a.push(new U(Math.cos(e/128*Math.PI*2),0,Math.sin(e/128*Math.PI*2)));let o=new Ai(new pr().setFromPoints(a),i);o.position.y=2;let s=new J(new Ki(1,1,60,96,1,!0),new q({color:0xffffff,transparent:!0,opacity:.07,side:2,depthWrite:!1}));return s.position.y=25,e.add(r,o,s),{group:e,update(e,i,a,c,l,u,d,f,p=0,m=0){let h=Math.abs(a-Math.hypot(p-e,m-i));n.opacity=.42*Math.max(.05,1-h/160),r.visible=a<500,r.position.x=e,r.position.z=i,r.scale.set(a,1,a),t.offset.y=-f*.05,t.repeat.x=Math.max(8,a/6),n.color.setHex(d?0xff6a5a:3716863),o.position.x=c,o.position.z=l,o.scale.set(Math.max(.01,u),1,Math.max(.01,u)),s.position.x=c,s.position.z=l,s.scale.set(Math.max(.01,u),1,Math.max(.01,u)),s.visible=o.visible=u<a-.5}}}},Pf=new Map;function Z(e,t,n){let r=`b${e}_${t}_${n}`,i=Pf.get(r);return i||Pf.set(r,i=new Ui(e,t,n)),i}function Ff(e,t,n,r=10){let i=`c${e}_${t}_${n}_${r}`,a=Pf.get(i);return a||Pf.set(i,a=new Ki(e,t,n,r)),a}function If(e,t=14){let n=`s${e}_${t}`,r=Pf.get(n);return r||Pf.set(n,r=new $i(e,t,Math.max(6,t-4))),r}function Q(e,t,n=0,r=0,i=0,a){let o=new J(e,t);return o.position.set(n,r,i),o.castShadow=!0,a?.add(o),o}function Lf(e){let t=[];e.traverse(e=>t.push(e));for(let e of t){let t=new Map;for(let n of e.children){let e=n;if(!e.isMesh||n.userData.keep||e.isInstancedMesh||Array.isArray(e.material))continue;let r=t.get(e.material);r||t.set(e.material,r=[]),r.push(e)}for(let[n,r]of t){if(r.length<2)continue;let t=_f(r.map(e=>{let t=e.geometry.clone();return e.updateMatrix(),t.applyMatrix4(e.matrix),t}),!1);if(!t)continue;let i=new J(t,n);i.castShadow=!0;for(let t of r)e.remove(t);e.add(i)}}}function Rf(e,t={},n=!1,r=!1){let i=e.view,a=new da({color:i.body,roughness:.5,metalness:.25}),o=new da({color:2436156,roughness:.6,metalness:.3}),s=new da({color:i.accent,emissive:i.accent,emissiveIntensity:.9,roughness:.4}),c=new ln,l=i.len,u=i.height;Q(Z(.058,u,l*.62),a,0,0,-l*.28,c),Q(Z(.05,u*.72,l*.34),o,0,-u*.08,-l*.74,c),Q(Z(.062,.012,l*.5),s,0,u*.28,-l*.3,c);let d=new J(Ff(.014,.014,i.barrel,8),o);d.rotation.x=Math.PI/2,d.position.set(0,u*.2,-l-i.barrel*.4),c.add(d);let f=Q(Z(.045,.13,.05),o,0,-u*.5-.05,.03,c);f.rotation.x=.28,i.stock&&Q(Z(.05,u*.95,.2+(t.stock?.04:0)),a,0,-u*.05,.2,c);let p=null,m=t.mag?1+(t.mag.endsWith(`3`)||t.mag===`quick`?.5:t.mag.endsWith(`2`)?.35:.2):1;if(i.magStyle===`box`)p=Q(Z(.042,.16*m,.07),o,0,-u*.5-.06*m,-l*.3,c),p.rotation.x=.08;else if(i.magStyle===`drum`){let e=new J(Ff(.085*(m>1?1.12:1),.085*(m>1?1.12:1),.09,16),o);e.rotation.z=Math.PI/2,e.position.set(0,-u*.5-.07,-l*.3),e.castShadow=!0,c.add(e),p=e}else if(i.magStyle===`cell`)p=Q(Z(.05,.07,.16*m),new da({color:0x9af0ff,emissive:3729663,emissiveIntensity:1.4,transparent:!0,opacity:.85}),0,-u*.5-.02,-l*.5,c);else if(i.magStyle===`tube`){let e=new J(Ff(.022,.022,l*.6,8),o);e.rotation.x=Math.PI/2,e.position.set(0,-u*.28,-l*.7),c.add(e),p=e}else Q(Z(.05,.05,l*.9),a,0,u*.35,-l*.4,c);let h=u*.5+.03,g=t.scope;if(!g)Q(Z(.01,.025,.012),o,0,u*.5+.012,-l*.08,c),Q(Z(.008,.03,.01),o,0,u*.5+.015,-l*.88,c),h=u*.5+.03;else if(g===`holo1`)Q(Z(.045,.05,.05),o,0,u*.5+.03,-l*.3,c),Q(Z(.03,.03,.006),new q({color:0xff5050}),0,u*.5+.045,-l*.3-.026,c),h=u*.5+.055;else{let e=g===`scope6`?.3:g===`scope4`||g===`scope6`?.24:g===`scope3`?.16:.12,t=new J(Ff(.026,.026,e,12),o);t.rotation.x=Math.PI/2,t.position.set(0,u*.5+.045,-l*.3),t.castShadow=!0,c.add(t);let n=new J(Ff(.022,.022,.004,12),new q({color:6743807}));n.rotation.x=Math.PI/2,n.position.set(0,u*.5+.045,-l*.3-e/2-.002),c.add(n),h=u*.5+.075}let _=new cn,v=-l-i.barrel*.85;if(t.barrel===`suppressor`){let e=new J(Ff(.026,.026,.2,10),o);e.rotation.x=Math.PI/2,e.position.set(0,u*.2,v-.06),c.add(e),v-=.16}else if(t.barrel===`stab1`||t.barrel===`stab2`||t.barrel===`brake`||t.barrel===`choke`||t.barrel===`lens`){let e=t.barrel===`lens`?new q({color:7010303}):s;Q(Z(.045,.045,.05),e,0,u*.2,v+.02,c)}return _.position.set(0,u*.2,v),c.add(_),n&&c.scale.setScalar(.9),r&&Lf(c),{group:c,muzzle:_,sightY:h,magObj:p}}function zf(e,t){let n={...e.palette,...t??{}},r=new da({color:n.primary,roughness:.5,metalness:.15}),i=new da({color:n.secondary,roughness:.6,metalness:.2}),a=new da({color:n.accent,emissive:n.accent,emissiveIntensity:.55,roughness:.4}),o=new da({color:n.glow,emissive:n.glow,emissiveIntensity:1.3}),s=new da({color:n.skin,roughness:.7}),c=[r,i,a,o,s],l=e.build,u=new ln,d=new ln;u.add(d),d.scale.setScalar(l.height*.93);let f=l.shoulder,p=l.torso,m=e=>{let t=new ln;t.position.set(e*.12*f,.93,0);let n=Q(Ff(.115,.09,.46*l.legs,8),i,0,-.23*l.legs,0,t);n.castShadow=!0;let o=new ln;return o.position.set(0,-.46*l.legs,0),Q(Ff(.09,.075,.46*l.legs,8),r,0,-.23*l.legs,0,o),Q(Z(.15,.09,.27),a,0,-.46*l.legs+.045,-.05,o),t.add(o),d.add(t),{piv:t,low:o}},h=m(-1),g=m(1),_=.93*(l.legs,1),v=new ln;v.position.set(0,_,0),d.add(v),Q(Z(.4*p,.24,.27),i,0,.1,0,v),Q(Z(.52*f*p,.42,.31),r,0,.4,0,v),Q(Z(.34*p,.1,.02),a,0,.44,-.16,v);let y=new ln;switch(y.position.set(0,.76,0),v.add(y),Q(Ff(.045,.05,.1,8),s,0,-.04,0,y),Q(If(.145),l.head===`helm`?i:s,0,.1,0,y),l.head){case`round`:Q(If(.132),r,0,.14,.015,y).scale.set(1,.7,1.02),Q(Z(.18,.04,.02),o,0,.09,-.12,y);break;case`helm`:Q(Z(.28,.2,.28),r,0,.13,0,y),Q(Z(.22,.06,.02),o,0,.11,-.145,y);break;case`hood`:{let e=new J(new qi(.16,.3,8),r);e.position.set(0,.2,.03),e.castShadow=!0,y.add(e),Q(Z(.17,.07,.02),o,0,.09,-.12,y);break}case`visor`:Q(Z(.27,.07,.1),o,0,.1,-.08,y),Q(If(.132),r,0,.15,.02,y).scale.set(1,.65,1);break;case`mask`:Q(If(.135),r,0,.12,.02,y).scale.set(1,.85,1),Q(Z(.14,.05,.02),o,0,.1,-.125,y),Q(Z(.12,.09,.05),i,0,.02,-.09,y)}let b=e=>{let t=new ln;t.position.set(e*(.27*f+.06),.55,0),Q(If(.095),r,0,0,0,t),Q(Ff(.075,.065,.3,8),r,0,-.15,0,t);let n=new ln;return n.position.set(0,-.3,0),Q(Ff(.065,.055,.28,8),i,0,-.14,0,n),Q(Z(.1,.1,.12),a,0,-.32,0,n),t.add(n),v.add(t),{piv:t,fore:n}},x=b(-1),S=b(1),C=new ln;v.add(C),C.position.set(.14*f,.3,-.4);let w=[],T=[];for(let e of l.features)switch(e){case`ponytail`:{let e=new ln;e.position.set(0,.15,.11),y.add(e),Q(If(.05),a,0,0,.04,e);let t=new J(new qi(.06,.4,8),a);t.position.set(0,-.22,.08),t.rotation.x=-.25,e.add(t),w.push({o:e,amp:.35,ph:0,ax:`x`});break}case`antenna`:for(let e of[-1,1]){let t=Q(Ff(.008,.008,.28,5),i,e*.15,.3,0,y);t.rotation.z=-e*.25,Q(If(.025,8),o,e*.19,.43,0,y)}break;case`shieldplates`:for(let e of[-1,1]){let t=Q(Z(.2,.08,.28),a,e*(.29*f+.08),.56,0,v);t.rotation.z=e*.2,Q(Z(.08,.2,.2),a,e*(.25*f+.12),.5,-.02,v).castShadow=!0}Q(Z(.3,.3,.06),i,0,.4,-.16,v);break;case`pack`:Q(Z(.34*p,.38,.16),i,0,.36,.2,v),Q(Z(.3*p,.04,.02),a,0,.5,.29,v);break;case`cross`:Q(Z(.16,.05,.02),o,0,.4,-.145,v),Q(Z(.05,.16,.02),o,0,.4,-.145,v);break;case`spikes`:for(let e of[-1,1]){let t=new J(new qi(.05,.22,6),a);t.position.set(.3*f*e,.68,.02),t.rotation.z=-e*.5,t.castShadow=!0,v.add(t)}for(let e=0;e<3;e++){let t=new J(new qi(.04,.2,6),a);t.position.set(0,.5-e*.1,.18),t.rotation.x=1.2,v.add(t)}break;case`rings`:for(let e=0;e<2;e++){let t=new J(new ea(.34+e*.07,.012,6,30),o);t.position.set(0,.2+e*.28,0),t.rotation.x=Math.PI/2,t.userData.keep=!0,v.add(t),T.push(t)}break;case`horns`:for(let e of[-1,1]){let t=new J(new qi(.05,.28,8),a);t.position.set(e*.14,.3,0),t.rotation.z=-e*.5,t.castShadow=!0,y.add(t)}break;case`cloak`:{let e=Q(Z(.5*f,.95,.04),i,0,.15,.17,v);e.position.y=0,e.geometry=new Ki(.22,.38,1,8,1,!0,Math.PI*.6,Math.PI*.8),e.material.side=2,e.position.set(0,.2,.05),e.userData.keep=!0,w.push({o:e,amp:.12,ph:1,ax:`x`});break}case`scarf`:{let e=new ln;e.position.set(0,.7,.12),v.add(e),Q(Z(.1,.42,.03),a,0,-.2,.02,e),w.push({o:e,amp:.25,ph:2,ax:`x`}),Q(Ff(.11,.11,.06,10),a,0,.7,0,v);break}case`visorWide`:Q(Z(.3,.05,.02),o,0,.1,-.14,y);break;case`jets`:for(let e of[-1,1])Q(Ff(.04,.05,.12,8),o,e*.2,.2,.2,v);break;case`headphones`:for(let e of[-1,1])Q(Ff(.07,.07,.05,10),a,e*.14,.1,0,y).rotation.z=Math.PI/2;Q(new ea(.14,.012,6,16,Math.PI),i,0,.1,0,y);break;case`tail`:{let e=new ln;e.position.set(0,.1,.16),v.add(e);for(let t=0;t<5;t++)Q(If(.04-t*.004,6),t%2?a:i,0,-t*.09,.05+t*.03,e);w.push({o:e,amp:.3,ph:3,ax:`x`});break}}Lf(u);let E=null,D=(e,t)=>{if(E&&=(C.remove(E),null),!e)return;let n=Rf(e,t,!0,!0);n.group.rotation.y=0,n.group.scale.setScalar(1.3),C.add(n.group),E=n.group},O=0,k=0,A=0,ee=0,j=0,te=(e,t)=>{j+=e;let n=Math.min(1,t.speed/6);O+=e*(4+t.speed*1.5)*(t.grounded?1:.2),k+=(+!!t.crouch-k)*Math.min(1,e*12),A+=(+!!t.down-A)*Math.min(1,e*8),ee+=(+!!t.sliding-ee)*Math.min(1,e*12);let r=Math.sin(O)*.9*n*(t.grounded?1:.2);h.piv.rotation.x=r,g.piv.rotation.x=-r,h.low.rotation.x=Math.min(0,r)*1.3,g.low.rotation.x=Math.min(0,-r)*1.3;let i=.38*k+.5*ee,a=1.2*k+1.3*ee;if(k>.01||ee>.01){let e=Math.min(1,k+ee);h.piv.rotation.x=a*.55+r*(1-e),g.piv.rotation.x=a*.55-r*(1-e),h.low.rotation.x=-a,g.low.rotation.x=-a}h.piv.position.y=g.piv.position.y=.93-i,v.position.y=_-i+Math.abs(Math.sin(O))*.03*n,v.rotation.x=(t.sprint?-.22:0)+ee*.45;let o=Math.max(-.7,Math.min(.7,t.aimPitch));S.piv.rotation.set(1.28+o*.6,0,-.16),S.fore.rotation.x=.3,x.piv.rotation.set(1.18+o*.6,0,.3),x.fore.rotation.x=.55,C.rotation.x=o*.6,t.sprint&&(S.piv.rotation.x=.7,x.piv.rotation.x=.5-r*.5,C.rotation.x=-.5),t.healing&&(S.piv.rotation.x=1.7,x.piv.rotation.x=1.6),y.rotation.x=o*.6,u.rotation.x=-Math.PI/2*A,u.position.y=.18*A;for(let e of w)e.o.rotation[e.ax]=e.amp*(.4+n*.8)*Math.sin(j*5+e.ph)*.5+(t.speed>3?.4:.1);for(let t of T)t.rotation.z+=e*2.5;let s=t.cloak>0?.06+(Math.sin(j*12)*.5+.5)*.04:1;for(let e of c){let t=e;t.transparent=s<1,t.opacity=s}},M=new K;return{group:u,setWeapon:D,animate:te,materials:c,setPalette(e){r.color.setHex(e.primary),i.color.setHex(e.secondary),a.color.setHex(e.accent),a.emissive.setHex(e.accent),o.color.setHex(e.glow),o.emissive.setHex(e.glow),s.color.setHex(e.skin)},headWorld(e){return y.getWorldPosition(e)},setTint(e,t=.6){for(let n of[r,i,s])e===null?n.emissive.setHex(0):(M.setHex(e),n.emissive.copy(M),n.emissiveIntensity=t)}}}var Bf={speed:0,grounded:!0,crouch:!1,sliding:!1,down:!1,sprint:!1,aimPitch:0,firing:!1,reloading:!1,healing:!1,vault:!1,cloak:0,moving:!1},Vf=new Map;function Hf(e,t={}){let n=String(e)+(t.emissive?`e`:``),r=Vf.get(n);return r||(r=t.emissive?new da({color:e,emissive:e,emissiveIntensity:.9,roughness:.4}):new da({color:e,roughness:.5,metalness:.2}),Vf.set(n,r)),r}var Uf=new Ki(.035,.035,7,6,1,!0),Wf=new Ki(.42,.42,.03,20);function Gf(e){let t=new ln,n=Eu[e.tier].color;switch(e.kind){case`weapon`:{let n=Rf(Cu[e.id],e.attach??{},!0,!0);n.group.scale.setScalar(1.15),n.group.rotation.y=Math.PI/2,n.group.position.y=.18,t.add(n.group);break}case`ammo`:{let n=Su[e.id].color,r=new J(new Ui(.26,.18,.18),Hf(n,{emissive:!0}));r.position.y=.16,t.add(r);let i=new J(new Ui(.2,.14,.14),Hf(2239034));i.position.set(.05,.3,.02),t.add(i);break}case`heal`:{let n=Du[e.id].color,r=e.id===`kit`||e.id===`battery`,i=new J(r?new Ui(.32,.2,.22):new Ki(.09,.09,.3,12),Hf(n,{emissive:!0}));r||(i.rotation.z=Math.PI/2),i.position.y=.2,t.add(i);let a=new J(new Ui(.1,.02,.1),Hf(0xffffff));a.position.y=.32,t.add(a);break}case`attach`:{let e=new J(new Xi(.16),Hf(n,{emissive:!0}));e.position.y=.3,t.add(e);break}case`armor`:{let e=new J(new Ui(.4,.46,.14),Hf(n,{emissive:!0}));e.position.y=.35,t.add(e);let r=new J(new Ui(.3,.1,.16),Hf(1712176));r.position.y=.52,t.add(r);break}case`helmet`:{let e=new J(new $i(.22,14,8,0,Math.PI*2,0,Math.PI*.7),Hf(n,{emissive:!0}));e.position.y=.25,t.add(e);break}case`pack`:{let e=new J(new Ui(.34,.42,.2),Hf(n,{emissive:!0}));e.position.y=.3,t.add(e);break}}if(Lf(t),e.tier>=3||e.kind===`weapon`){let r=new J(Uf,new q({color:new K(n),transparent:!0,opacity:e.tier>=3?.4:.26,depthWrite:!1,blending:2,side:2}));r.position.y=3.5,t.add(r)}t.traverse(e=>{e.castShadow=!1});let r=new J(Wf,new q({color:new K(n),transparent:!0,opacity:.55,depthWrite:!1,blending:2}));return r.position.y=.01,t.add(r),t}var Kf=class{m;group=new ln;views=new Map;scanT=0;constructor(e){this.m=e}update(e,t,n,r){if(this.scanT-=e,this.scanT<=0){this.scanT=.3;let e=new Set;for(let i of this.m.loot){if(Math.hypot(i.x-t,i.z-n)>(i.item.tier>=3||i.item.kind===`weapon`?90:55))continue;e.add(i.id);let a=this.views.get(i.id);if(!a||a.item.item!==i.item){a&&this.group.remove(a.g);let e=Gf(i.item);e.position.set(i.x,i.y-.3,i.z),this.group.add(e),this.views.set(i.id,{g:e,item:i,t0:r})}}for(let[t,n]of this.views)e.has(t)&&this.m.loot.includes(n.item)||(this.group.remove(n.g),n.g.traverse(e=>{e.geometry&&e.geometry!==Uf&&e.geometry}),this.views.delete(t))}for(let t of this.views.values()){let n=t.item,i=n.popFrom===void 0?0:Math.max(0,1-(r-n.born)*3);t.g.position.y=n.y-.3+Math.sin(r*2+n.id)*.04+i*.5;let a=t.g.children[0];a&&(a.rotation.y+=e*.8)}}},qf=Of(),Jf=Af();function Yf(e,t){return e.add(t),t}var Xf=class{m;group=new ln;views=new Map;t=0;constructor(e){this.m=e}make(e){let t=new ln,n=new K(e.color),r=(e,t=2)=>new q({color:n,transparent:!0,opacity:e,depthWrite:!1,side:t,blending:2}),i=()=>{},a;switch(e.type){case`wall`:{let a=e.data.w,o=e.data.h,s=qf.clone();s.repeat.set(a/1.3,o/1.3),s.needsUpdate=!0;let c=new q({color:n,map:s,transparent:!0,opacity:.4,depthWrite:!1,side:2,blending:2}),l=new J(new Zi(a,o),c);l.position.y=o/2,Yf(t,l);let u=new J(new Ui(a,.08,.1),r(.9));u.position.y=.04,Yf(t,u);let d=u.clone();d.position.y=o,Yf(t,d);for(let e of[-1,1]){let n=new J(new Ui(.1,o,.1),r(.9));n.position.set(e*a/2,o/2,0),Yf(t,n)}t.position.set(e.x,e.y,e.z),t.rotation.y=e.yaw,i=(n,r)=>{c.opacity=.3+(e.data.hit>0?.5:0)+Math.sin(r*6)*.05,s.offset.y=-r*.2,t.position.y=e.y};break}case`dome`:{let a=e.data.r,o=new J(new $i(a,32,16,0,Math.PI*2,0,Math.PI/2),new q({color:n,map:qf,transparent:!0,opacity:.2,depthWrite:!1,side:2,blending:2}));Yf(t,o);let s=new J(new Qi(a-.25,a,64),r(.8));s.rotation.x=-Math.PI/2,s.position.y=.05,Yf(t,s);let c=new J(new Gi(a,48),r(.06));c.rotation.x=-Math.PI/2,c.position.y=.04,Yf(t,c),t.position.set(e.x,e.y,e.z),i=(e,t)=>{o.rotation.y=t*.1,o.material.opacity=.16+Math.sin(t*2)*.04};break}case`pod`:{let a=new J(new Ki(.7,.9,.3,20),new da({color:0xeef6f2,emissive:n,emissiveIntensity:.4}));a.position.y=.15,Yf(t,a);let o=new ln,s=new J(new Ui(.5,.14,.14),r(.95)),c=new J(new Ui(.14,.5,.14),r(.95));o.add(s,c),o.position.y=1.2,Yf(t,o);let l=new J(new Qi(e.data.r-.12,e.data.r,64),r(.5));l.rotation.x=-Math.PI/2,l.position.y=.06,Yf(t,l);let u=new J(new Gi(e.data.r,48),r(.07));u.rotation.x=-Math.PI/2,u.position.y=.05,Yf(t,u),t.position.set(e.x,e.y,e.z),i=(e,t)=>{o.rotation.y=t*2,o.position.y=1.2+Math.sin(t*3)*.12};break}case`mine`:{Yf(t,new J(new Ki(.28,.32,.1,12),new da({color:2105900,emissive:n,emissiveIntensity:.3})));let a=new J(new $i(.06,8,6),new q({color:n}));a.position.y=.09,Yf(t,a);let o=new J(new Qi(3.1,3.2,40),r(.25));o.rotation.x=-Math.PI/2,o.position.y=.04,Yf(t,o),t.position.set(e.x,e.y,e.z),i=(n,r)=>{a.material.opacity=1,a.visible=Math.sin(r*(e.armed>0?18:5))>0,t.position.set(e.x,e.y,e.z),o.visible=e.armed<=0};break}case`bomb`:Yf(t,new J(new $i(.14,10,8),new q({color:n}))),t.position.set(e.x,e.y,e.z),i=()=>{t.position.set(e.x,e.y,e.z)};break;case`drone`:{Yf(t,new J(new $i(.28,14,10),new da({color:1778224,emissive:n,emissiveIntensity:.6})));let a=new J(new ea(.45,.03,6,24),r(.95));Yf(t,a);let o=new J(new Qi(.98,1,64),r(.4));o.rotation.x=-Math.PI/2,Yf(t,o),t.position.set(e.x,e.y,e.z),i=(n,r)=>{a.rotation.x=r*2,a.rotation.y=r*1.3;let i=r*.6%1;o.scale.setScalar(e.data.r*i),o.material.opacity=(1-i)*.35,t.position.y=e.y+Math.sin(r*2)*.12};break}case`pad`:{let a=new J(new Ki(1.9,2,.16,28),new da({color:1910070,emissive:n,emissiveIntensity:.35}));a.position.y=.08,Yf(t,a);let o=Jf.clone();o.repeat.set(1,1),o.needsUpdate=!0;let s=new J(new Zi(2.2,2.2),new q({color:n,map:o,transparent:!0,opacity:.95,depthWrite:!1,blending:2}));s.rotation.x=-Math.PI/2,s.position.y=.18,Yf(t,s);let c=new J(new Qi(1.85,2.1,40),r(.9));c.rotation.x=-Math.PI/2,c.position.y=.17,Yf(t,c),t.position.set(e.x,e.y,e.z),t.rotation.y=e.yaw,i=(e,t)=>{c.scale.setScalar(1+Math.sin(t*5)*.03)};break}case`lane`:{let a=e.data.len,o=e.data.w,s=Jf.clone();s.repeat.set(1,a/3),s.needsUpdate=!0;let c=new J(new Zi(o,a),new q({color:n,map:s,transparent:!0,opacity:.9,depthWrite:!1,blending:2,side:2}));c.rotation.x=-Math.PI/2,c.position.y=.12,Yf(t,c);let l=new J(new Zi(o+.5,a),r(.18));l.rotation.x=-Math.PI/2,l.position.y=.1,Yf(t,l),t.position.set(e.x,e.y,e.z),t.rotation.y=e.yaw,t.position.y=e.y+.25,i=(e,t)=>{s.offset.y=t*1.5%1};break}case`decoy`:{a=zf(e.owner.hero),a.setTint(8188159,.9);for(let e of a.materials)e.transparent=!0,e.opacity=.55;t.add(a.group),t.position.set(e.x,e.y,e.z);let n=0;i=r=>{n+=r,t.position.set(e.x,e.y,e.z);let i=Math.hypot(e.body?.vx??0,e.body?.vz??0);a.group.rotation.y=e.yaw,a.animate(r,{...Bf,speed:i,sprint:i>5,moving:i>1});for(let e of a.materials)e.transparent=!0,e.opacity=.5+Math.sin(n*14)*.08};break}case`fx`:{let a=e.data.kind,o=e.data.r;if(a===1||a===3){let s=new J(new Qi(.94,1,80),r(.9));s.rotation.x=-Math.PI/2,s.position.y=.3,Yf(t,s);let c=null;a===3&&(c=new J(new $i(1,28,14,0,Math.PI*2,0,Math.PI/2),new q({color:n,map:qf,transparent:!0,opacity:.5,side:2,depthWrite:!1,blending:2})),Yf(t,c)),t.position.set(e.x,e.y,e.z),i=()=>{let t=1-e.ttl/e.maxTtl;s.scale.setScalar(Math.max(.1,o*Math.min(1,t*2.2))),s.material.opacity=Math.max(0,1-t),c&&(c.scale.setScalar(Math.max(.1,o*Math.min(1,t*2))),c.material.opacity=Math.max(0,.5-t*.5))}}else{let n=new J(new Ki(1,1,30,24,1,!0),r(.5));n.position.y=15,Yf(t,n);let a=new J(new Qi(.94,1,80),r(.9));a.rotation.x=-Math.PI/2,a.position.y=.3,Yf(t,a),t.position.set(e.x,e.y,e.z),i=()=>{let t=1-e.ttl/e.maxTtl;a.scale.setScalar(Math.max(.1,o*Math.min(1,t*2.5))),n.scale.set(2.2*(1-t*.7),1,2.2*(1-t*.7)),n.material.opacity=Math.max(0,.6-t*.6),a.material.opacity=Math.max(0,1-t)}}break}}return{g:t,upd:i,dep:e,rig:a}}update(e){this.t+=e;let t=this.m.abilities.deps,n=new Set;for(let r of t){n.add(r.id);let t=this.views.get(r.id);if(t&&t.dep.type!==r.type&&(this.group.remove(t.g),this.views.delete(r.id),t=void 0),!t){let e=this.make(r);if(!e)continue;this.group.add(e.g),this.views.set(r.id,e),t=e}t.upd(e,this.t)}for(let[e,t]of this.views)n.has(e)||(this.group.remove(t.g),this.views.delete(e))}},Zf=2400,Qf=class{points;pos=new Float32Array(Zf*3);col=new Float32Array(Zf*4);siz=new Float32Array(Zf);vel=new Float32Array(Zf*3);life=new Float32Array(Zf);maxLife=new Float32Array(Zf);grav=new Float32Array(Zf);drag=new Float32Array(Zf);base=new Float32Array(Zf*4);size0=new Float32Array(Zf);next=0;mat;density=1;constructor(){let e=new pr;e.setAttribute(`position`,new Qn(this.pos,3).setUsage(Ue)),e.setAttribute(`color`,new Qn(this.col,4).setUsage(Ue)),e.setAttribute(`size`,new Qn(this.siz,1).setUsage(Ue)),this.mat=new la({transparent:!0,depthWrite:!1,blending:2,uniforms:{uScale:{value:400}},vertexShader:`attribute vec4 color; attribute float size; varying vec4 vC; uniform float uScale;
        void main(){ vC = color; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = max(1.0, size * uScale / -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec4 vC; void main(){ vec2 p = gl_PointCoord - 0.5; float d = length(p); if (d > 0.5) discard; float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vC.rgb, vC.a * a); }`}),this.points=new Ii(e,this.mat),this.points.frustumCulled=!1,this.life.fill(0);for(let e=0;e<Zf;e++)this.pos[e*3+1]=-9999}emit(e,t,n,r,i,a,o,s,c,l,u,d,f=0,p=0){let m=this.next;this.next=(this.next+1)%Zf,this.pos[m*3]=e,this.pos[m*3+1]=t,this.pos[m*3+2]=n,this.vel[m*3]=r,this.vel[m*3+1]=i,this.vel[m*3+2]=a,this.base[m*4]=o,this.base[m*4+1]=s,this.base[m*4+2]=c,this.base[m*4+3]=l,this.size0[m]=u,this.life[m]=d,this.maxLife[m]=d,this.grav[m]=f,this.drag[m]=p}burst(e,t,n,r,i,a,o=8,s=1,c){t=Math.round(t*this.density);let l=(n>>16&255)/255,u=(n>>8&255)/255,d=(n&255)/255;for(let n=0;n<t;n++){let t=(Math.random()-.5)*2,n=(Math.random()-.3)*2,f=(Math.random()-.5)*2,p=Math.hypot(t,n,f)||1;t/=p,n/=p,f/=p;let m=r*(.3+Math.random()*.7);c&&(t=t*s+c.x,n=n*s+c.y,f=f*s+c.z),this.emit(e.x,e.y,e.z,t*m,n*m,f*m,l,u,d,1,i*(.6+Math.random()*.8),a*(.6+Math.random()*.6),o,.5)}}update(e,t){this.mat.uniforms.uScale.value=t;for(let t=0;t<Zf;t++){if(this.life[t]<=0)continue;if(this.life[t]-=e,this.life[t]<=0){this.pos[t*3+1]=-9999,this.col[t*4+3]=0,this.siz[t]=0;continue}let n=this.life[t]/this.maxLife[t],r=Math.max(0,1-this.drag[t]*e);this.vel[t*3]*=r,this.vel[t*3+1]=this.vel[t*3+1]*r-this.grav[t]*e,this.vel[t*3+2]*=r,this.pos[t*3]+=this.vel[t*3]*e,this.pos[t*3+1]+=this.vel[t*3+1]*e,this.pos[t*3+2]+=this.vel[t*3+2]*e,this.col[t*4]=this.base[t*4],this.col[t*4+1]=this.base[t*4+1],this.col[t*4+2]=this.base[t*4+2],this.col[t*4+3]=this.base[t*4+3]*Math.min(1,n*2.2),this.siz[t]=this.size0[t]*(.5+n*.5)}let n=this.points.geometry;n.attributes.position.needsUpdate=!0,n.attributes.color.needsUpdate=!0,n.attributes.size.needsUpdate=!0}},$f=class{group=new ln;particles=new Qf;tracers=[];rings=[];flashes=[];tex=kf();tmpV=new U;tmpQ=new ft;constructor(){this.group.add(this.particles.points);let e=new Ui(.018,.018,1);e.translate(0,0,-.5);for(let t=0;t<48;t++){let t=new J(e,new q({color:0xffffff,transparent:!0,depthWrite:!1,blending:2}));t.visible=!1,t.frustumCulled=!1,this.group.add(t),this.tracers.push({mesh:t,t:0,len:0,dx:0,dy:0,dz:0,ox:0,oy:0,oz:0,speed:280,seg:4,alive:!1})}let t=new Qi(.92,1,48);for(let e=0;e<20;e++){let e=new q({color:0xffffff,transparent:!0,depthWrite:!1,blending:2,side:2}),n=new J(t,e);n.visible=!1,n.frustumCulled=!1,this.group.add(n),this.rings.push({mesh:n,t:0,dur:1,r0:0,r1:1,alive:!1,mat:e,vertical:!1})}for(let e=0;e<16;e++){let e=new Rr(new wr({map:this.tex,color:0xffffff,transparent:!0,depthWrite:!1,blending:2}));e.visible=!1,this.group.add(e),this.flashes.push({spr:e,t:0,dur:.1,s:1,alive:!1})}}tracer(e,t,n,r,i,a){let o=this.tracers.find(e=>!e.alive)??this.tracers[0];o.alive=!0,o.ox=e.x+(a?.x??0),o.oy=e.y+(a?.y??0),o.oz=e.z+(a?.z??0);let s=e.x+t.x*n,c=e.y+t.y*n,l=e.z+t.z*n,u=s-o.ox,d=c-o.oy,f=l-o.oz,p=Math.hypot(u,d,f)||1;u/=p,d/=p,f/=p,o.dx=u,o.dy=d,o.dz=f,o.len=p,o.t=0,o.seg=Math.min(6,Math.max(1.5,p*.25)),o.mesh.material.color.set(r),o.mesh.material.opacity=i?.22:.9,o.mesh.visible=!0,o.mesh.quaternion.setFromUnitVectors(new U(0,0,-1),this.tmpV.set(u,d,f))}flash(e,t,n,r=.07){let i=this.flashes.find(e=>!e.alive)??this.flashes[0];i.alive=!0,i.t=0,i.dur=r,i.s=n,i.spr.position.set(e.x,e.y,e.z),i.spr.material.color.setHex(t),i.spr.visible=!0,i.spr.scale.setScalar(n)}ring(e,t,n,r,i,a=!1,o=0,s=.8){let c=this.rings.find(e=>!e.alive)??this.rings[0];c.alive=!0,c.t=0,c.dur=i,c.r0=n,c.r1=r,c.vertical=a,c.mat.color.setHex(t),c.mat.opacity=s,c.mesh.position.set(e.x,e.y,e.z),c.mesh.rotation.set(a?0:-Math.PI/2,a?o:0,0),c.mesh.visible=!0,c.mesh.scale.setScalar(n)}impact(e,t,n,r){let i=0xd8dde8,a=6,o=4,s=.12,c=9;if(n===`actor`)i=r===`holo`?8188159:0xffe6e0,a=7,o=3,s=.14,c=4;else if(n===`shield`)i=8048895,a=10,o=5,s=.16,c=0;else switch(r){case`metal`:case`accent`:i=0xffd890,a=8,o=6;break;case`hedge`:case`trunk`:i=7331994;break;case`rock`:case`ground`:i=0xb7aa8c,s=.18,c=5;break;case`crate`:i=0xe0b070;break;default:i=0xcfd6e6}this.particles.burst(e,a,i,o,s,.45,c,.9,{x:t.x*2.2,y:t.y*2.2,z:t.z*2.2}),this.flash({x:e.x+t.x*.05,y:e.y+t.y*.05,z:e.z+t.z*.05},i,.35,.08)}update(e,t,n){this.particles.update(e,n*.5/Math.tan(t*Math.PI/360));for(let t of this.tracers){if(!t.alive)continue;t.t+=e*t.speed;let n=Math.min(t.t,t.len),r=Math.max(0,t.t-t.seg);r>=t.len?(t.alive=!1,t.mesh.visible=!1):(t.mesh.position.set(t.ox+t.dx*n,t.oy+t.dy*n,t.oz+t.dz*n),t.mesh.scale.set(1,1,Math.max(.05,n-r)))}for(let t of this.rings){if(!t.alive)continue;t.t+=e;let n=t.t/t.dur;n>=1?(t.alive=!1,t.mesh.visible=!1):(t.mesh.scale.setScalar(t.r0+(t.r1-t.r0)*(1-(1-n)**2)),t.mat.opacity=(1-n)*.8)}for(let t of this.flashes){if(!t.alive)continue;if(t.t+=e,t.t>=t.dur){t.alive=!1,t.spr.visible=!1;continue}let n=1-t.t/t.dur;t.spr.scale.setScalar(t.s*(.6+n)),t.spr.material.opacity=n}}},ep=class{scene=new yn;camera=new Ja(60,16/9,.01,10);root=new ln;wm=null;wmKey=``;handR=new ln;handL=new ln;flashSpr;healItem;sway={x:0,y:0};bob=0;recoil=0;swX=0;armMats=[];visible=!0;muzzleWorld=new U;flashT=0;constructor(){this.scene.add(this.root),this.scene.add(new Ia(0xdfeaff,4212824,1.6));let e=new to(0xffffff,2);e.position.set(.4,1,.6),this.scene.add(e);let t=e=>{let t=new da({color:e,roughness:.55,metalness:.1});return this.armMats.push(t),t},n=t(2766160),r=t(2078409),i=t(0xf2c9a0);for(let[e,t]of[[this.handR,1],[this.handL,-1]]){let a=new J(new Ui(.075,.07,.1),r);e.add(a);let o=new J(new Ui(.06,.06,.06),i);o.position.set(0,0,.07),e.add(o);let s=new J(new Ui(.085,.085,.5),n);s.position.set(t*.03,-.03,.34),s.rotation.x=.28,s.rotation.y=-t*.1,e.add(s)}let a=new Rr(new wr({map:kf(),color:0xffd890,transparent:!0,depthWrite:!1,depthTest:!1,blending:2}));a.visible=!1,a.renderOrder=10,this.flashSpr=a,this.healItem=new ln;let o=new J(new Ki(.035,.035,.16,12),new da({color:0xeaf6ff,emissive:4587418,emissiveIntensity:.6}));o.rotation.x=Math.PI/2,this.healItem.add(o),this.healItem.visible=!1,this.root.add(this.healItem)}setPalette(e,t,n){this.armMats[0].color.setHex(t),this.armMats[1].color.setHex(e),this.armMats[2].color.setHex(n)}resize(e){this.camera.aspect=e,this.camera.updateProjectionMatrix()}rebuild(e){let t=e.weapon,n=t?t.def.id+JSON.stringify(t.att):``;if(n===this.wmKey||(this.wmKey=n,this.wm&&=(this.root.remove(this.wm.group),null),this.handR.parent?.remove(this.handR),this.handL.parent?.remove(this.handL),this.flashSpr.parent?.remove(this.flashSpr),!t))return;this.wm=Rf(t.def,t.att),this.wm.group.traverse(e=>{e.castShadow=!1}),this.root.add(this.wm.group);let r=t.def.view.len;this.handR.position.set(0,-t.def.view.height*.5-.06,.06),this.handR.rotation.set(0,0,0),this.handL.position.set(-.01,-.04,-r*.72),this.handL.rotation.set(0,0,0),this.wm.group.add(this.handR,this.handL),this.wm.muzzle.add(this.flashSpr),this.flashSpr.scale.setScalar(.5)}fire(){this.recoil=1,this.flashT=.05}update(e,t,n,r,i=0){this.rebuild(t);let a=this.wm,o=!!a&&t.state===`alive`&&t.phase===`ground`&&this.visible;if(this.root.visible=o,!a||!o)return;let s=t.weapon.def;this.sway.x=fu(this.sway.x,uu(-n*6e-4,-.05,.05),12,e),this.sway.y=fu(this.sway.y,uu(-r*6e-4,-.05,.05),12,e);let c=t.speedH;this.bob+=e*(3+c*.9)*!!t.grounded;let l=uu(c/8,0,1)*(1-t.adsT*.85),u=Math.sin(this.bob)*.012*l,d=Math.abs(Math.cos(this.bob))*-.014*l;this.recoil=fu(this.recoil,0,18,e);let f=t.adsT,p=f*f*(3-2*f),m=-.2-s.view.height*.3,h=du(.19,0,p)+u+this.sway.x,g=du(m,-a.sightY*.82-.002,p)+d+this.sway.y,_=du(-.56,-.3,p)+this.recoil*.035,v=this.recoil*.05+this.sway.y*.6,y=this.sway.x*.8,b=0;if(t.switchT>0){let e=t.switchT/Math.max(.05,t.weapon.stats.switchTime);g-=e*.25,v-=e*.5}let x=+!!t.sprinting;this.swX=fu(this.swX,x,9,e),h+=-.06*this.swX,g+=-.04*this.swX,y+=.55*this.swX,v+=-.25*this.swX,t.sliding&&(b+=.35,g-=.03);let S=!1;if(t.reloadT>0){let e=1-t.reloadT/Math.max(.1,t.reloadDur),n=Math.sin(uu(e,0,1)*Math.PI);if(v+=-.55*n,b+=.5*n,g-=.07*n,h-=.04*n,a.magObj){let t=e>.25&&e<.7?Math.sin((e-.25)/.45*Math.PI):0;a.magObj.position.y=(a.magObj.userData.y0??=a.magObj.position.y)-t*.2}}else a.magObj&&a.magObj.userData.y0!==void 0&&(a.magObj.position.y=a.magObj.userData.y0);if(t.heal){S=!0;let e=t.heal.t/t.heal.dur;g-=.35,v-=.4,this.healItem.position.set(.1,-.1+Math.sin(e*20)*.01,-.3),this.healItem.rotation.set(.2,.4,0)}this.healItem.visible=S,a.group.visible=!S||!0,a.group.scale.setScalar(.8),a.group.position.set(h,g,_),a.group.rotation.set(v,y,b),this.flashT-=e,this.flashSpr.visible=this.flashT>0&&f<.9,this.flashSpr.visible&&this.flashSpr.scale.setScalar(.35+Math.random()*.25),this.camera.fov=58+i,this.camera.updateProjectionMatrix(),a.muzzle.getWorldPosition(this.muzzleWorld)}render(e){this.root.visible&&(e.clearDepth(),e.render(this.scene,this.camera))}};function tp(e){e.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let n=t.material?Array.isArray(t.material)?t.material:[t.material]:[];for(let e of n){for(let t of Object.values(e))t&&t.isTexture&&t.dispose();e.dispose()}let r=e;r.isInstancedMesh&&r.dispose();let i=e;i.isSprite&&i.material&&(i.material.map?.dispose(),i.material.dispose())})}var np=new q({color:0xff3b8d,transparent:!0,opacity:.55,depthTest:!1,depthWrite:!1}),rp=class{m;settings;scene=new yn;camera=new Ja(90,16/9,.08,1400);world;loot;deploy;fx=new $f;vm=new ep;zoneWall=Nf.makeZoneWall();views=new Map;shipMesh;shake=0;roll=0;fovNow=90;t=0;offs=[];viewActor;freeCam=!1;freeCamPos=new U;freeYaw=0;freePitch=0;hidden=!1;lastSkin=``;tracerColorOverride=``;constructor(e,t){this.m=e,this.settings=t,this.world=new Nf(e.map,this.scene),this.loot=new Kf(e),this.deploy=new Xf(e),this.scene.add(this.loot.group,this.deploy.group,this.fx.group,this.zoneWall.group),this.viewActor=e.player,this.shipMesh=this.makeShip(),this.scene.add(this.shipMesh),this.shipMesh.visible=!!e.ship,this.zoneWall.group.visible=!!e.zone;for(let t of e.actors)this.ensureView(t);this.wire(),this.applySettings()}makeShip(){let e=new ln,t=new da({color:3819366,roughness:.5,metalness:.6}),n=new q({color:3729663}),r=new J(new Ui(9,4,34),t);e.add(r);let i=new J(new qi(4.5,12,4),t);i.rotation.x=-Math.PI/2,i.rotation.z=Math.PI/4,i.position.z=-23,e.add(i);for(let r of[-1,1]){let i=new J(new Ui(18,.6,12),t);i.position.set(r*12,-.5,6),i.rotation.z=r*-.08,e.add(i);let a=new J(new Ki(1.4,1.8,6,10),n);a.rotation.x=Math.PI/2,a.position.set(r*8,-.3,18),e.add(a)}let a=new J(new Ui(1.2,.2,30),n);return a.position.y=-2.1,e.add(a),e}applySettings(){let e=this.settings;this.fx.particles.density=e.particles,this.world.setShadows(e.shadows,e.quality===`ultra`?4096:e.quality===`high`?2048:1024)}ensureView(e){let t=this.views.get(e.id);if(t)return t;let n=zf(e.hero,this.skinPalette(e));this.scene.add(n.group);let r=new J(new $i(2.6,14,8,0,Math.PI*2,0,Math.PI/2),new da({color:e.hero.palette.primary,emissive:e.hero.palette.glow,emissiveIntensity:.3,side:2}));r.scale.y=.6,r.position.y=4.2,n.group.add(r);let i=new J(new Wi(.34,1.1,4,10),np);return i.position.y=.9,i.renderOrder=999,i.visible=!1,n.group.add(i),t={rig:n,actor:e,wkey:``,canopy:r,ghost:i,skin:e.skin,rotX:0},this.views.set(e.id,t),t}skinPalette(e){return(e.skin?$l[e.skin]:void 0)?.palette}refreshSkin(e){let t=this.views.get(e.id);t&&(t.rig.setPalette({...e.hero.palette,...this.skinPalette(e)??{}}),t.skin=e.skin)}wire(){let e=this.m,t=this.fx,n=(t,n)=>this.offs.push(e.bus.on(t,n));n(`shot`,e=>{let n=e.shooter===this.viewActor&&!this.freeCam,r=null;if(n&&this.vm.visible){let t=this.vm.muzzleWorld;r={x:t.x-e.from.x,y:t.y-e.from.y,z:t.z-e.from.z},this.viewActor.adsT>.5&&(r={x:0,y:-.04,z:0})}else{let t=e.shooter,n=Math.cos(t.yaw),i=-Math.sin(t.yaw);r={x:n*.22+e.dir.x*.6,y:-.18+e.dir.y*.6,z:i*.22+e.dir.z*.6}}t.tracer(e.from,e.dir,e.len,this.tracerColorOverride&&e.shooter.isPlayer?this.tracerColorOverride:e.color,e.dim,r),n?(this.vm.fire(),this.shake+=.35*this.settings.cameraShake):(e.shooter,t.flash({x:e.from.x+e.dir.x*.9,y:e.from.y-.15+e.dir.y*.9,z:e.from.z+e.dir.z*.9},0xffd890,.7,.06))}),n(`impact`,e=>t.impact(e.pos,{x:e.nx,y:e.ny,z:e.nz},e.kind,e.mat)),n(`explosion`,e=>{t.ring({x:e.x,y:e.y+.2,z:e.z},parseInt(e.color.slice(1),16),.5,e.r,.5),t.particles.burst({x:e.x,y:e.y+.4,z:e.z},40,parseInt(e.color.slice(1),16),9,.3,.7,6),t.flash({x:e.x,y:e.y+.6,z:e.z},0xffffff,3,.2);let n=Math.hypot(e.x-this.viewActor.x,e.z-this.viewActor.z);n<30&&(this.shake+=(1-n/30)*.9*this.settings.cameraShake)}),n(`land`,e=>{e.speed>9&&t.particles.burst({x:e.actor.x,y:e.actor.y+.1,z:e.actor.z},e.hard?16:8,0xcdd5e0,3,.18,.5,2,1.2),e.actor===this.viewActor&&(this.shake+=Math.min(.5,e.speed*.02)*this.settings.cameraShake)}),n(`damage`,e=>{e.victim===this.viewActor&&(this.shake+=Math.min(.9,.15+e.amount*.02)*this.settings.cameraShake),e.shieldBreak&&t.particles.burst({x:e.victim.x,y:e.victim.y+1.2,z:e.victim.z},28,8048895,6,.22,.7,2)}),n(`down`,e=>t.particles.burst({x:e.victim.x,y:e.victim.y+.8,z:e.victim.z},20,0xff6a6a,4,.2,.6,3)),n(`kill`,e=>{t.particles.burst({x:e.victim.x,y:e.victim.y+1,z:e.victim.z},40,e.victim.hero.palette.glow,6,.26,1,1),t.ring({x:e.victim.x,y:e.victim.y+.1,z:e.victim.z},e.victim.hero.palette.glow,.3,2.4,.7)}),n(`revive`,e=>{t.ring({x:e.victim.x,y:e.victim.y+.1,z:e.victim.z},4587418,.3,3,.8),t.particles.burst({x:e.victim.x,y:e.victim.y+.5,z:e.victim.z},24,4587418,4,.2,.9,-2)}),n(`ability`,e=>{let n=parseInt(e.def.color.slice(1),16),r=e.actor;t.ring({x:r.x,y:r.y+.15,z:r.z},n,.4,3.2,.6),t.particles.burst({x:r.x,y:r.y+1,z:r.z},22,n,6,.22,.7,0),(e.def.id===`dash`||e.def.id===`charge`)&&t.particles.burst({x:r.x,y:r.y+.9,z:r.z},30,n,9,.2,.5,0)}),n(`launch`,e=>{t.ring({x:e.dep.x,y:e.dep.y+.2,z:e.dep.z},8060906,.5,3.4,.5),t.particles.burst({x:e.dep.x,y:e.dep.y+.3,z:e.dep.z},26,8060906,8,.2,.6,0,.5,{x:0,y:4,z:0})}),n(`binOpen`,e=>{this.world.openBin(e.bin.id),t.particles.burst({x:e.bin.spawn.x,y:e.bin.spawn.y+.2,z:e.bin.spawn.z},34,e.bin.spawn.tier===3?0xb66bff:e.bin.spawn.tier===2?4892927:8060906,5,.22,.8,4,.6,{x:0,y:3,z:0})}),n(`jammed`,e=>t.particles.burst({x:e.actor.x,y:e.actor.y+1.2,z:e.actor.z},18,0xff3b8d,4,.2,.7,0)),n(`footstep`,e=>{e.loud===2&&e.actor.grounded&&t.particles.burst({x:e.actor.x,y:e.actor.y+.05,z:e.actor.z},2,0xb8c0cc,1.2,.14,.4,0)})}dispose(){for(let e of this.offs)e();this.offs=[],tp(this.scene),tp(this.vm.scene),this.scene.clear(),this.vm.scene.clear()}setTime(e){this.world.setTime(e)}project(e,t,n,r,i,a){let o=new U(e,t,n).project(this.camera);r.x=(o.x*.5+.5)*i,r.y=(-o.y*.5+.5)*a,r.behind=o.z>1}update(e,t,n,r,i){this.t+=e;let a=this.m,o=this.settings,s=a.player,c=s;if(s.state===`dead`&&(c=a.spectateCurrent()??s),this.viewActor=c,this.world.update(e),this.loot.update(e,c.x,c.z,this.t),this.deploy.update(e),this.fx.update(e,this.camera.fov,i),a.ship?(this.shipMesh.visible=!0,this.shipMesh.position.set(a.ship.x,a.ship.y,a.ship.z),this.shipMesh.rotation.y=a.ship.yaw):this.shipMesh.visible=!1,a.zone){let e=a.zone;this.zoneWall.update(e.cx,e.cz,e.r,e.nx,e.nz,e.nr,e.state===`shrink`,this.t,c.x,c.z)}for(let t of a.actors){let n=this.ensureView(t),r=n.rig.group,i=t===c&&!this.freeCam;t.skin!==n.skin&&this.refreshSkin(t);let a=!i&&t.state!==`dead`&&t.phase!==`ship`;if(r.visible=a,!a)continue;r.position.set(t.x,t.y,t.z),r.rotation.y=t.yaw;let o=t.weapon,s=o?o.def.id+JSON.stringify(o.att):``;s!==n.wkey&&(n.wkey=s,n.rig.setWeapon(o?o.def:null,o?o.att:{}));let l=t.phase===`dive`;n.canopy.visible=t.phase===`chute`;let u=l?-1.25:0;n.rotX=fu(n.rotX,u,6,e),n.rig.animate(e,{speed:t.speedH,grounded:t.grounded&&t.phase===`ground`,crouch:t.crouching,sliding:t.sliding,down:t.state===`down`,sprint:t.sprinting,aimPitch:t.pitch,firing:t.kick>.3,reloading:t.reloadT>0,healing:!!t.heal,vault:!!t.vault,cloak:t.status.cloak,moving:t.speedH>.5}),l&&(r.rotation.x=n.rotX);let d=t.team!==c.team;n.ghost.visible=d&&t.status.reveal>0,n.rig.setTint(d&&t.status.reveal>0||t.status.jam>0?0xff3b8d:null,.5)}let l,u,d,f,p,m=o.fov;if(this.freeCam)l=this.freeCamPos.x,u=this.freeCamPos.y,d=this.freeCamPos.z,f=this.freeYaw,p=this.freePitch;else if(c.phase===`ship`&&a.ship){let e=a.ship;l=e.x-e.dx*26,u=e.y+9,d=e.z-e.dz*26,f=s.yaw,p=s.pitch}else{let t=c.eyePos();l=t.x,u=t.y-c.landDip,d=t.z,f=c.viewYaw(),p=c.viewPitch();let n=c.weapon?.stats.adsZoom??1,r=c.adsT*c.adsT*(3-2*c.adsT),i=Math.tan(m*lu/2)/(1+(n-1)*r);m=2*Math.atan(i)/lu;let a=(c.sprinting?4:0)+(c.sliding?7:0)+(c.status.lane>0?5:0);this.fovKick=fu(this.fovKick,a*o.fovKick,8,e),m+=this.fovKick*(1-r),c.phase!==`ground`&&(m+=6*o.fovKick)}this.shake=fu(this.shake,0,10,e);let h=this.shake*.012,g=this.freeCam?0:uu(-(c.sliding?.06:0)-(c.vx*Math.cos(c.yaw)-c.vz*Math.sin(c.yaw))*-.0012*o.fovKick,-.05,.05);this.roll=fu(this.roll,g,8,e),this.camera.position.set(l,u,d),this.camera.rotation.order=`YXZ`,this.camera.rotation.set(p+(Math.random()-.5)*h,f+(Math.random()-.5)*h,this.roll+(Math.random()-.5)*h*.5),this.camera.fov=m,this.fovNow=m,this.camera.aspect=r/Math.max(1,i),this.camera.updateProjectionMatrix(),this.world.followShadow(l,u,d),this.vm.visible=!this.freeCam&&!this.hidden,this.vm.resize(this.camera.aspect);let _=c.skin&&$l[c.skin]?.palette?{...c.hero.palette,...$l[c.skin].palette}:c.hero.palette;return this.lastSkin!==c.heroId+c.skin&&(this.lastSkin=c.heroId+c.skin,this.vm.setPalette(_.primary,_.secondary,_.skin)),this.vm.update(e,c,t,n,this.fovKick*.2),{fov:m,yaw:f,pitch:p,pos:this.camera.position}}fovKick=0;render(e){e.autoClear=!0,e.render(this.scene,this.camera),e.autoClear=!1,this.vm.render(e),e.autoClear=!0}},ip={mio:`staccato`,garo:`bassdrum`,rin:`flute`,noa:`harp`,zai:`cymbal`,vera:`metronome`,bolt:`arpeggio`,kiri:`longnote`},ap=class{scene=new yn;camera=new Ja(36,16/9,.1,400);rigs=[];t=0;mouse={x:0,y:0};cam={x:0,y:1.5,z:6};particles;pPos;pop=0;rings=[];spot;skyline;focus=`center`;heroOffset={x:0};flashSpr;hero=`mio`;squad=[];constructor(){let e=this.scene;e.background=new K(330004),e.fog=new _n(462110,.028),e.add(new Ia(6982911,2101296,.9));let t=new to(0xbfe6ff,2.2);t.position.set(-3,5,4),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.left=-5,t.shadow.camera.right=5,t.shadow.camera.top=5,t.shadow.camera.bottom=-2,e.add(t);let n=new to(0xff4fd8,2.4);n.position.set(4,3,-4),e.add(n);let r=new to(3729663,1.8);r.position.set(-5,2,-3),e.add(r),this.spot=new Xa(0xffffff,80,22,.55,.6,1.4),this.spot.position.set(0,9,2),this.spot.target.position.set(0,0,0),e.add(this.spot,this.spot.target);let i=new J(new Ki(4.6,4.9,.5,64),new da({color:988710,metalness:.8,roughness:.28}));i.position.y=-.25,i.receiveShadow=!0,e.add(i);for(let t=0;t<4;t++){let n=new J(new Qi(1.2+t*.95,1.28+t*.95,96),new q({color:t%2?0xff4fd8:3729663,transparent:!0,opacity:.8-t*.12,side:2}));n.rotation.x=-Math.PI/2,n.position.y=.01,e.add(n),this.rings.push(n)}let a=new J(new Qi(.2,4.5,8,1),new q({color:3729663,transparent:!0,opacity:.05,side:2,wireframe:!0}));a.rotation.x=-Math.PI/2,a.position.y=.012,e.add(a);let o=new J(new Gi(60,48),new da({color:527640,metalness:.6,roughness:.5}));o.rotation.x=-Math.PI/2,o.position.y=-.52,e.add(o),this.skyline=new pi(new Ui(1,1,1),new da({color:791592,emissive:1718890,emissiveIntensity:.45,metalness:.5,roughness:.6}),90);let s=new Pt,c=new ft,l=new U,u=new U,d=7,f=()=>(d=d*16807%0x7fffffff,d/0x7fffffff);for(let e=0;e<90;e++){let t=e/90*Math.PI*2+f()*.05,n=28+f()*26,r=8+f()*f()*70,i=2+f()*5;s.compose(l.set(Math.cos(t)*n,r/2-.5,Math.sin(t)*n),c.identity(),u.set(i,r,i)),this.skyline.setMatrixAt(e,s)}e.add(this.skyline);let p=new J(new Zi(120,10),new q({color:8019199,transparent:!0,opacity:.28,blending:2,depthWrite:!1}));p.position.set(0,4,-42),e.add(p);let m=new J(new $i(7,24,16),new q({color:0x9fd6ff,fog:!1}));m.position.set(-30,32,-80),e.add(m);for(let t=0;t<3;t++){let n=new J(new qi(3.2,12,24,1,!0),new q({color:[3729663,0xff4fd8,8019199][t],transparent:!0,opacity:.06,side:2,blending:2,depthWrite:!1})),r=t*2.1+.5;n.position.set(Math.cos(r)*9,6,Math.sin(r)*9-4),e.add(n)}this.pPos=new Float32Array(780);for(let e=0;e<260;e++)this.pPos[e*3]=(Math.random()-.5)*24,this.pPos[e*3+1]=Math.random()*10,this.pPos[e*3+2]=(Math.random()-.5)*24-2;let h=new pr;h.setAttribute(`position`,new Qn(this.pPos,3)),this.particles=new Ii(h,new ji({color:0x9fe8ff,size:.08,transparent:!0,opacity:.7,depthWrite:!1,blending:2})),e.add(this.particles),this.flashSpr=new Rr(new wr({map:kf(),color:3729663,transparent:!0,blending:2,depthWrite:!1,opacity:0})),this.flashSpr.scale.setScalar(6),this.flashSpr.position.set(0,1.2,0),e.add(this.flashSpr),this.setSquad(`mio`,[])}setSquad(e,t,n=``,r={}){this.hero=e,this.squad=t;for(let e of this.rigs)this.scene.remove(e.g),tp(e.g);this.rigs=[],[e,...t].forEach((e,t)=>{let i=Yl(e),a=t===0?n:r[e]??``,o=zf(i,a?$l[a]?.palette:void 0);o.setWeapon(Cu[ip[e]??`arpeggio`],{});let s=new ln;s.add(o.group);let c=t===0?0:t===1?-2.4:2.4,l=t===0?0:-1.2;s.position.set(c,0,l),s.rotation.y=Math.PI+(t===0?0:t===1?-.35:.35),s.scale.setScalar(t===0?1.2:1),s.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),this.scene.add(s),this.rigs.push({rig:o,g:s,id:e})}),this.pop=1}setMouse(e,t){this.mouse.x=e,this.mouse.y=t}setFocus(e){this.focus=e}update(e,t,n=!0){if(!n)return;this.t+=e,this.pop=Math.max(0,this.pop-e*2.4),this.camera.aspect=t,this.camera.updateProjectionMatrix(),this.rigs.forEach((t,n)=>{let r=Math.sin(this.t*.8+n)*.06;t.rig.animate(e,{...Bf}),t.g.children[0].rotation.y=r+(n===0?.4+Math.sin(this.t*.37)*.2:.3),t.g.position.y=Math.sin(this.t*1.6+n*2)*.012;let i=(n===0?1.2:1)*(1+this.pop*.12*(n===0?1:.2));t.g.scale.setScalar(i)}),this.heroOffset.x=fu(this.heroOffset.x,this.focus===`left`?-1.8:0,4,e);let r=this.mouse.x*.8+this.heroOffset.x*-.9,i=1.45+this.mouse.y*.3;this.cam.x=fu(this.cam.x,r,3,e),this.cam.y=fu(this.cam.y,i,3,e),this.camera.position.set(this.cam.x+Math.sin(this.t*.2)*.3,this.cam.y,6.4-this.pop*.5),this.camera.lookAt(this.cam.x*.3+this.heroOffset.x*-.5,1.1,0);for(let[e,t]of this.rings.entries())t.rotation.z=this.t*(.1+e*.05)*(e%2?-1:1);for(let t=0;t<this.pPos.length/3;t++)this.pPos[t*3+1]+=e*(.2+t%5*.08),this.pPos[t*3+1]>10&&(this.pPos[t*3+1]=0);this.particles.geometry.attributes.position.needsUpdate=!0,this.flashSpr.material.opacity=this.pop*.9;let a=Yl(this.hero);this.flashSpr.material.color.setHex(a.palette.glow),this.spot.color.setHex(a.palette.glow).lerp(new K(0xffffff),.6)}};function op(e,t,n){let r=document.createElement(`canvas`);r.width=512,r.height=720;let i=r.getContext(`2d`),a=Eu[e.rarity].color,o=i.createLinearGradient(0,0,0,720);o.addColorStop(0,`#101a33`),o.addColorStop(1,`#070b16`),i.fillStyle=o,i.fillRect(0,0,512,720),i.save(),i.translate(256,300);for(let e=0;e<24;e++)i.rotate(Math.PI/12),i.fillStyle=a+`22`,i.fillRect(0,-10,380,20);if(i.restore(),i.strokeStyle=a,i.lineWidth=8,i.strokeRect(10,10,492,700),i.lineWidth=2,i.strokeRect(24,24,464,672),i.save(),i.translate(256,290),e.type===`skin`&&e.palette){let t={...Yl(e.hero).palette,...e.palette},n=e=>`#`+e.toString(16).padStart(6,`0`),r=i.createRadialGradient(0,0,10,0,0,200);r.addColorStop(0,n(t.glow)+`aa`),r.addColorStop(1,`transparent`),i.fillStyle=r,i.fillRect(-220,-220,440,440),i.fillStyle=n(t.secondary),i.fillRect(-46,30,36,130),i.fillRect(10,30,36,130),i.fillStyle=n(t.primary),i.beginPath(),i.moveTo(-78,-70),i.lineTo(78,-70),i.lineTo(58,40),i.lineTo(-58,40),i.closePath(),i.fill(),i.fillStyle=n(t.accent),i.fillRect(-50,-40,100,10),i.fillStyle=n(t.skin),i.beginPath(),i.arc(0,-108,34,0,7),i.fill(),i.fillStyle=n(t.glow),i.fillRect(-26,-118,52,10),i.fillStyle=n(t.primary),i.fillRect(-112,-66,34,100),i.fillRect(78,-66,34,100)}else if(e.type===`banner`&&e.colors)sp(i,-190,-90,380,150,e);else if(e.colors){let t=i.createRadialGradient(0,0,10,0,0,160);t.addColorStop(0,e.colors[0]),t.addColorStop(1,`transparent`),i.fillStyle=t,i.fillRect(-200,-200,400,400),i.fillStyle=e.colors[0],i.fillRect(-6,-150,12,300),i.fillRect(-150,-6,300,12)}i.restore(),i.textAlign=`center`,i.fillStyle=a,i.font=`bold 30px "Noto Sans JP", sans-serif`,i.fillText(Eu[e.rarity].name+`  /  `+{skin:`スキン`,banner:`バナー`,color:`トレーサー`,charm:`チャーム`}[e.type],256,520),i.fillStyle=`#fff`,i.font=`bold 38px "Noto Sans JP", sans-serif`,i.fillText(e.name,256,580,440),i.font=`24px "Noto Sans JP", sans-serif`,i.fillStyle=t?`#ffb347`:`#45ff9a`,i.fillText(t?`所持済み → エコーダスト +${n}`:`NEW`,256,640);let s=new zi(r);return s.colorSpace=ze,s.anisotropy=4,s}function sp(e,t,n,r,i,a){let[o,s,c]=a.colors??[`#16324a`,`#38e8ff`,`#0b1220`],l=e.createLinearGradient(t,n,t+r,n+i);switch(l.addColorStop(0,o),l.addColorStop(1,c),e.fillStyle=l,e.fillRect(t,n,r,i),e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),e.strokeStyle=s,e.fillStyle=s,e.lineWidth=Math.max(2,i/22),a.pattern){case`stripe`:for(let a=-i;a<r;a+=i/3)e.globalAlpha=.5,e.beginPath(),e.moveTo(t+a,n+i),e.lineTo(t+a+i,n),e.stroke();break;case`wave`:for(let a=0;a<4;a++){e.globalAlpha=.6-a*.1,e.beginPath();for(let o=0;o<=r;o+=4)e.lineTo(t+o,n+i*(.3+a*.17)+Math.sin(o/(r/10)+a)*i*.1);e.stroke()}break;case`grid`:e.globalAlpha=.35;for(let a=0;a<r;a+=i/3)e.beginPath(),e.moveTo(t+a,n),e.lineTo(t+a,n+i),e.stroke();for(let a=0;a<i;a+=i/3)e.beginPath(),e.moveTo(t,n+a),e.lineTo(t+r,n+a),e.stroke();break;case`burst`:e.globalAlpha=.4;for(let a=0;a<18;a++)e.beginPath(),e.moveTo(t+r*.7,n+i/2),e.lineTo(t+r*.7+Math.cos(a/18*6.28)*r,n+i/2+Math.sin(a/18*6.28)*r),e.lineWidth=3,e.stroke();e.globalAlpha=.9,e.beginPath(),e.arc(t+r*.7,n+i/2,i*.22,0,7),e.fill()}e.restore(),e.globalAlpha=1}var cp=class{scene=new yn;camera=new Ja(45,16/9,.1,200);phase=`idle`;core=new ln;shellA;shellB;inner;ringA;ringB;beams=[];glow;light;t=0;charge=0;cards=[];pending=[];revealIdx=0;revealT=0;burstT=0;maxRarity=1;cb={};sparks;sPos;sVel;sLife;shake=0;flash=0;bg;shock;pillar;holdIn;hPos;constructor(){let e=this.scene;e.background=new K(263694),e.fog=new _n(263694,.035),e.add(new no(6320288,.8));let t=new to(0xbfdfff,1.6);t.position.set(3,5,4),e.add(t),this.light=new Qa(3729663,6,18,1.6),this.light.position.set(0,1.4,0),e.add(this.light);let n=new J(new Ki(2.4,2.8,.35,48),new da({color:922918,metalness:.85,roughness:.3}));n.position.y=-1.6,e.add(n);for(let t=0;t<3;t++){let n=new J(new Qi(1+t*.6,1.06+t*.6,64),new q({color:t===1?0xff4fd8:3729663,side:2,transparent:!0,opacity:.7}));n.rotation.x=-Math.PI/2,n.position.y=-1.42,e.add(n)}this.inner=new J(new Yi(.55,2),new q({color:0x9af6ff})),this.core.add(this.inner);let r=new da({color:1581888,metalness:.9,roughness:.22,emissive:666202,emissiveIntensity:.6}),i=new $i(.95,36,18,0,Math.PI*2,0,Math.PI/2);this.shellA=new J(i,r),this.shellB=new J(i,r),this.shellB.rotation.x=Math.PI;let a=new J(new ea(.95,.04,8,48),new q({color:3729663}));a.rotation.x=Math.PI/2,this.core.add(this.shellA,this.shellB,a),this.ringA=new J(new ea(1.5,.03,8,80),new q({color:3729663})),this.ringB=new J(new ea(1.8,.025,8,80),new q({color:0xff4fd8})),this.core.add(this.ringA,this.ringB),this.core.position.y=.4,e.add(this.core),this.glow=new Rr(new wr({map:kf(),color:3729663,transparent:!0,blending:2,depthWrite:!1,opacity:.8})),this.glow.scale.setScalar(5),this.glow.position.set(0,.4,0),e.add(this.glow);for(let t=0;t<14;t++){let n=new J(new Zi(.16,30),new q({color:0xffffff,transparent:!0,opacity:0,blending:2,depthWrite:!1,side:2}));n.position.set(0,.4,0),n.rotation.z=t/14*Math.PI,n.rotation.y=t*.4,this.beams.push(n),e.add(n)}this.shock=new J(new Qi(.96,1,96),new q({color:0xffffff,transparent:!0,opacity:0,side:2,blending:2,depthWrite:!1})),this.shock.position.set(0,.4,0),e.add(this.shock),this.pillar=new J(new Ki(.5,.5,40,24,1,!0),new q({color:0xffffff,transparent:!0,opacity:0,blending:2,depthWrite:!1,side:2})),this.pillar.position.y=18,e.add(this.pillar),this.bg=new J(new $i(60,24,12),new q({color:660016,side:1,transparent:!0,opacity:1})),e.add(this.bg),this.sPos=new Float32Array(1500),this.sVel=new Float32Array(1500),this.sLife=new Float32Array(500);let o=new pr;o.setAttribute(`position`,new Qn(this.sPos,3)),this.sparks=new Ii(o,new ji({color:0xffffff,size:.12,transparent:!0,blending:2,depthWrite:!1}));for(let e=0;e<500;e++)this.sPos[e*3+1]=-99;e.add(this.sparks),this.hPos=new Float32Array(480);for(let e=0;e<160;e++)this.resetHold(e);let s=new pr;s.setAttribute(`position`,new Qn(this.hPos,3)),this.holdIn=new Ii(s,new ji({color:0x9af6ff,size:.07,transparent:!0,blending:2,depthWrite:!1,opacity:0})),e.add(this.holdIn)}resetHold(e){let t=Math.random()*Math.PI*2,n=Math.acos(Math.random()*2-1),r=3+Math.random()*3;this.hPos[e*3]=Math.sin(n)*Math.cos(t)*r,this.hPos[e*3+1]=.4+Math.cos(n)*r,this.hPos[e*3+2]=Math.sin(n)*Math.sin(t)*r}prepare(e,t){this.reset(),this.cb=t,this.pending=e.map(e=>({r:$l[e.id],rarity:$l[e.id].rarity,dup:e.dup,dust:e.dust})),this.maxRarity=this.pending.length?Math.max(...this.pending.map(e=>e.rarity)):1,this.phase=`idle`}reset(){for(let e of this.cards)this.scene.remove(e.mesh),this.scene.remove(e.glow),tp(e.mesh),e.glow.material.dispose();this.cards=[],this.phase=`idle`,this.charge=0,this.revealIdx=0,this.revealT=0,this.burstT=0,this.flash=0,this.shellA.position.set(0,0,0),this.shellB.position.set(0,0,0),this.shellA.visible=this.shellB.visible=!0,this.inner.visible=!0,this.core.visible=!0,this.glow.visible=!0}hold(e,t){return(this.phase===`idle`||this.phase===`charging`)&&(e?(this.phase=`charging`,this.charge=Math.min(1,this.charge+t/1.6)):(this.charge=Math.max(0,this.charge-t*1.8),this.charge===0&&(this.phase=`idle`)),this.charge>=1&&this.burst()),this.charge}rarityColor(){return new K(Eu[this.maxRarity].color)}burst(){this.phase=`burst`,this.burstT=0,this.flash=1,this.shake=1,this.cb.onBurst?.(this.maxRarity);let e=this.rarityColor();for(let e=0;e<this.sLife.length;e++){let t=Math.random()*Math.PI*2,n=Math.acos(Math.random()*2-1),r=4+Math.random()*(8+this.maxRarity*4);this.sPos[e*3]=0,this.sPos[e*3+1]=.4,this.sPos[e*3+2]=0,this.sVel[e*3]=Math.sin(n)*Math.cos(t)*r,this.sVel[e*3+1]=Math.cos(n)*r,this.sVel[e*3+2]=Math.sin(n)*Math.sin(t)*r,this.sLife[e]=1+Math.random()*1.2}this.sparks.material.color.copy(e),this.shock.material.color.copy(e),this.pillar.material.color.copy(e);for(let t of this.beams)t.material.color.copy(e)}skip(){if(this.phase===`reveal`){for(;this.revealIdx<this.pending.length;)this.spawnCard();this.revealT=99}}get busy(){return this.phase===`burst`||this.phase===`reveal`}spawnCard(){let e=this.pending[this.revealIdx],t=this.revealIdx++,n=this.pending.length,r=op(e.r,e.dup,e.dust),i=new J(new Zi(1.6,2.25),new q({map:r,transparent:!0,side:2}));i.position.set(0,.6,.5),i.scale.setScalar(.1);let a=new K(Eu[e.rarity].color),o=new Rr(new wr({map:kf(),color:a,transparent:!0,blending:2,depthWrite:!1,opacity:.9}));o.scale.setScalar(5),o.position.copy(i.position),this.scene.add(i,o);let s=(t-(n-1)/2)*2;this.cards.push({mesh:i,t:0,target:new U(s,.8,1.2),rarity:e.rarity,tex:r,glow:o}),this.cb.onReveal?.(t,e.r,e.rarity),this.flash=Math.max(this.flash,.25+e.rarity*.15),e.rarity>=3&&(this.shake=Math.max(this.shake,.4+(e.rarity-3)*.4)),this.shock.material.color.copy(a),this.burstT=1e-4}update(e,t){this.t+=e,this.camera.aspect=t,this.camera.updateProjectionMatrix(),(this.phase===`charging`||this.phase===`idle`)&&this.charge;let n=this.phase===`charging`?this.charge*.07:0;this.core.position.set((Math.random()-.5)*n,.4+Math.sin(this.t*1.6)*.08*(1-this.charge)+(Math.random()-.5)*n,(Math.random()-.5)*n),this.core.rotation.y+=e*(.4+this.charge*6),this.ringA.rotation.x+=e*(1+this.charge*8),this.ringA.rotation.y+=e*.7,this.ringB.rotation.z+=e*(1.4+this.charge*9),this.ringB.rotation.x+=e*.5;let r=this.phase===`charging`||this.phase===`idle`?new K(3729663).lerp(this.pending.length?this.rarityColor():new K(3729663),uu(this.charge*1.3,0,1)):this.rarityColor();this.inner.material.color.copy(r).lerp(new K(0xffffff),this.charge*.5),this.inner.scale.setScalar(.9+this.charge*.5+Math.sin(this.t*14)*.03*this.charge),this.glow.material.color.copy(r),this.glow.scale.setScalar(4+this.charge*4.5+(this.phase===`burst`?5:0)),this.glow.material.opacity=.5+this.charge*.5,this.light.color.copy(r),this.light.intensity=5+this.charge*60+this.flash*160,this.ringA.material.color.copy(r);let i=this.phase===`charging`||this.phase===`idle`?this.charge*1.4:0,a=this.shake*.25;if(this.camera.position.set((Math.random()-.5)*a,1.2+(Math.random()-.5)*a,7.2-i-(this.phase===`reveal`?-1:0)),this.camera.lookAt(0,.7,0),this.camera.fov=45-this.charge*6+(this.phase===`burst`?8*(1-this.burstT):0),this.shake=fu(this.shake,0,4,e),this.flash=fu(this.flash,0,5,e),this.holdIn.material.opacity=this.phase===`charging`?this.charge:0,this.holdIn.material.color.copy(r),this.phase===`charging`){for(let t=0;t<this.hPos.length/3;t++){let n=this.hPos[t*3],r=this.hPos[t*3+1]-.4,i=this.hPos[t*3+2],a=Math.hypot(n,r,i),o=Math.min(1,e*(2+this.charge*10));this.hPos[t*3]-=n*o,this.hPos[t*3+1]-=r*o,this.hPos[t*3+2]-=i*o,a<.6&&this.resetHold(t)}this.holdIn.geometry.attributes.position.needsUpdate=!0}if(this.phase===`burst`){this.burstT+=e*1.1;let t=this.burstT;this.shellA.position.y=t*7,this.shellB.position.y=-t*7,this.shellA.rotation.z=t*1.2,this.shellB.rotation.z=-t*1.2,t>.5&&(this.shellA.visible=this.shellB.visible=!1),this.inner.visible=t<.3,this.ringA.visible=this.ringB.visible=t<.4,this.shock.material.opacity=Math.max(0,1-t*1.2),this.shock.scale.setScalar(.5+t*22),this.shock.rotation.x=Math.PI/2*0+1.2,this.pillar.material.opacity=Math.max(0,.9-t*1.3),this.pillar.scale.set(1+t*3,1,1+t*3);for(let[n,r]of this.beams.entries())r.material.opacity=Math.max(0,1-t*1.1)*.6,r.rotation.y+=e*(.5+n*.03);t>.95&&(this.phase=`reveal`,this.revealT=0,this.spawnCard())}else if(this.phase===`reveal`){this.revealT+=e;for(let t of this.beams)t.material.opacity=Math.max(0,t.material.opacity-e*.6);this.pillar.material.opacity=Math.max(0,this.pillar.material.opacity-e);let t=1.1+(this.cards.length&&this.cards[this.cards.length-1].rarity>=3?.9:0);this.revealIdx<this.pending.length&&this.revealT>t&&(this.revealT=0,this.spawnCard()),this.revealIdx>=this.pending.length&&this.cards.every(e=>e.t>1.2)&&this.revealT>.8&&(this.phase=`done`,this.cb.onDone?.()),this.burstT>0&&(this.burstT+=e,this.shock.material.opacity=Math.max(0,.8-this.burstT*1.4),this.shock.scale.setScalar(.5+this.burstT*14))}for(let t of this.cards){t.t+=e;let n=uu(t.t/.7,0,1),r=1-(1-n)**3;t.mesh.position.set(du(0,t.target.x,r),du(.6,t.target.y,r)+Math.sin(this.t*1.4+t.target.x)*.05*n,du(.5,t.target.z,r));let i=du(.1,1,r)*(1+(t.t<.9?Math.sin(t.t/.9*Math.PI)*.18:0));t.mesh.scale.setScalar(i),t.mesh.rotation.y=(1-r)*Math.PI*2*(t.target.x>=0?1:-1),t.glow.position.copy(t.mesh.position),t.glow.position.z-=.05,t.glow.scale.setScalar((2.8+t.rarity*.9)*i),t.glow.material.opacity=.35+.15*Math.sin(this.t*3)+(t.rarity>=4?.2:0)}let o=!1;for(let t=0;t<this.sLife.length;t++)this.sLife[t]<=0||(o=!0,this.sLife[t]-=e,this.sVel[t*3+1]-=5*e,this.sPos[t*3]+=this.sVel[t*3]*e,this.sPos[t*3+1]+=this.sVel[t*3+1]*e,this.sPos[t*3+2]+=this.sVel[t*3+2]*e,this.sLife[t]<=0&&(this.sPos[t*3+1]=-99));o&&(this.sparks.geometry.attributes.position.needsUpdate=!0);let s=this.bg.material.color,c=this.phase===`reveal`||this.phase===`done`?new K(Eu[this.maxRarity].color).multiplyScalar(.12+this.flash*.3):new K(660016).lerp(r,this.charge*.25);s.lerp(c,Math.min(1,e*4)),this.core.visible=this.phase!==`done`&&this.phase!==`reveal`,this.glow.visible=this.phase===`idle`||this.phase===`charging`||this.phase===`burst`}get flashAmount(){return this.flash}};function $(e,t={},...n){let r=document.createElement(e);for(let[e,n]of Object.entries(t))n!=null&&n!==!1&&(e===`class`?r.className=String(n):e===`style`&&typeof n==`object`?Object.assign(r.style,n):e.startsWith(`on`)&&typeof n==`function`?r.addEventListener(e.slice(2).toLowerCase(),n):e===`html`?r.innerHTML=String(n):r.setAttribute(e,String(n)));for(let e of n)e!=null&&e!==!1&&r.append(e);return r}function lp(e,t){e.textContent!==t&&(e.textContent=t)}function up(e,t,n){e.style[t]!==n&&(e.style[t]=n)}function dp(e,t,n){e.classList.contains(t)!==n&&e.classList.toggle(t,n)}function fp(e){for(;e.firstChild;)e.removeChild(e.firstChild)}var pp=e=>`#`+e.toString(16).padStart(6,`0`),mp=500,hp=new WeakMap;function gp(e){let t=hp.get(e);if(t)return t;t=document.createElement(`canvas`),t.width=mp,t.height=mp;let n=t.getContext(`2d`),r=n.createImageData(mp,mp),i=e.world;for(let t=0;t<mp;t++)for(let n=0;n<mp;n++){let a=n-mp/2+.5,o=t-mp/2+.5,s=(t*mp+n)*4;if(Math.abs(a)>240||Math.abs(o)>240){r.data[s]=6,r.data[s+1]=10,r.data[s+2]=18,r.data[s+3]=255;continue}let c=i.heightAt(a,o),l=Math.max(0,Math.min(1,(c+10)/24)),u=26+l*40,d=70+l*70,f=76+l*40;c<-3&&(u=40+c*-1.5,d=30,f=90+c*-2),e.isTraining&&(u=44,d=56,f=78);let p=Math.abs(i.heightAt(a+1,o)-i.heightAt(a-1,o))+Math.abs(i.heightAt(a,o+1)-i.heightAt(a,o-1)),m=1-Math.min(.5,p*.12);r.data[s]=u*m,r.data[s+1]=d*m,r.data[s+2]=f*m,r.data[s+3]=255}n.putImageData(r,0,0);for(let e of i.boxes){if(e.maxY-e.minY<1.6&&e.mat!==`rock`||e.mat===`trunk`||e.mat===`bin`)continue;let t=i.heightAt((e.minX+e.maxX)/2,(e.minZ+e.maxZ)/2);e.minY>t+2.2&&e.mat!==`floor`||(n.fillStyle=e.mat===`rock`?`#4a4660`:e.mat.startsWith(`c`)&&e.mat.length===2?`#a07040`:e.mat===`hedge`?`#2a8a5a`:`#aab8cc`,n.fillRect(e.minX+mp/2,e.minZ+mp/2,Math.max(1,e.maxX-e.minX),Math.max(1,e.maxZ-e.minZ)))}n.fillStyle=`#38e8ff`;for(let t of e.bridges)n.fillRect(t.x-3+mp/2,t.z0+mp/2,6,t.z1-t.z0);return hp.set(e,t),t}function _p(e,t,n,r,i,a){let o=mp/2;if(t.zone){let n=t.zone;e.lineWidth=2/r*1.5,e.strokeStyle=n.state===`shrink`?`#ff6a5a`:`#38b6ff`,e.beginPath(),e.arc(n.cx+o,n.cz+o,n.r,0,Math.PI*2),e.stroke(),n.nr<n.r-.5&&(e.strokeStyle=`#ffffff`,e.lineWidth=1.5/r,e.beginPath(),e.arc(n.nx+o,n.nz+o,n.nr,0,Math.PI*2),e.stroke()),e.fillStyle=`rgba(255,40,40,0.16)`,e.beginPath(),e.rect(-2e3,-2e3,5e3,5e3),e.arc(n.cx+o,n.cz+o,n.r,0,Math.PI*2,!0),e.fill(`evenodd`)}if(i.showPOI){e.font=`${Math.round(11*a)}px "Noto Sans JP", sans-serif`,e.textAlign=`center`;for(let n of t.map.pois)n.id.startsWith(`op`)||(e.fillStyle=`rgba(0,0,0,0.6)`,e.fillText(n.name,n.x+o+1,n.z+o+1),e.fillStyle=n.tier===3?`#ffd27a`:`#e8f0ff`,e.fillText(n.name,n.x+o,n.z+o))}if(t.ship&&i.showShip!==!1){let n=t.ship;e.strokeStyle=`rgba(255,200,60,.7)`,e.lineWidth=2/r,e.setLineDash([8,6]),e.beginPath(),e.moveTo(n.x-n.dx*400+o,n.z-n.dz*400+o),e.lineTo(n.x+n.dx*400+o,n.z+n.dz*400+o),e.stroke(),e.setLineDash([]),e.fillStyle=`#ffd23f`,e.beginPath(),e.arc(n.x+o,n.z+o,5/r+2,0,7),e.fill()}for(let i of t.pings)i.team===n.team&&(e.fillStyle=i.kind===`enemy`?`#ff5d5d`:i.kind===`loot`?`#ffb347`:`#38e8ff`,e.beginPath(),e.save(),e.translate(i.x+o,i.z+o),e.rotate(Math.PI/4),e.fillRect(-4/r-2,-4/r-2,8/r+4,8/r+4),e.restore());i.dropTarget&&(e.strokeStyle=`#45ff9a`,e.lineWidth=2/r,e.beginPath(),e.arc(i.dropTarget.x+o,i.dropTarget.z+o,6,0,7),e.moveTo(i.dropTarget.x+o-10,i.dropTarget.z+o),e.lineTo(i.dropTarget.x+o+10,i.dropTarget.z+o),e.moveTo(i.dropTarget.x+o,i.dropTarget.z+o-10),e.lineTo(i.dropTarget.x+o,i.dropTarget.z+o+10),e.stroke());for(let i of t.actors){if(i.state===`dead`||i.phase===`ship`)continue;let t=i.team===n.team;if(!t&&i.status.reveal<=0)continue;let a=Math.max(3,4/r+1);e.fillStyle=t?`#38e8ff`:`#ff3b8d`,e.save(),e.translate(i.x+o,i.z+o),e.rotate(-i.yaw),e.beginPath(),e.moveTo(0,-a*1.6),e.lineTo(a,a),e.lineTo(-a,a),e.closePath(),i.state===`down`&&(e.fillStyle=`#ff5d5d`),e.fill(),e.restore()}if(n.heroId===`rin`)for(let i of t.noises)i.team===n.team||t.time-i.t>1.1||Math.hypot(i.x-n.x,i.z-n.z)>40||(e.strokeStyle=`rgba(157,123,255,${1-(t.time-i.t)})`,e.lineWidth=2/r,e.beginPath(),e.arc(i.x+o,i.z+o,3+(t.time-i.t)*8,0,7),e.stroke());let s=Math.max(4,5/r+1);e.fillStyle=`#ffffff`,e.strokeStyle=`#000`,e.lineWidth=1/r,e.save(),e.translate(n.x+o,n.z+o),e.rotate(-n.yaw),e.beginPath(),e.moveTo(0,-s*1.8),e.lineTo(s*1.1,s),e.lineTo(0,s*.4),e.lineTo(-s*1.1,s),e.closePath(),e.fill(),e.stroke(),e.restore()}function vp(e,t,n,r=90,i=!1){let a=e.getContext(`2d`),o=e.width;if(a.setTransform(1,0,0,1,0,0),a.fillStyle=`#080d18`,a.fillRect(0,0,o,o),i){for(let e=0;e<90;e++)a.fillStyle=`rgba(255,59,141,${Math.random()*.5})`,a.fillRect(Math.random()*o,Math.random()*o,30+Math.random()*40,2);return}let s=o/2/r;a.save(),a.translate(o/2,o/2),a.rotate(n.yaw),a.scale(s,s),a.translate(-(n.x+mp/2),-(n.z+mp/2)),a.drawImage(gp(t.map),0,0),_p(a,t,n,s,{showPOI:!1,showShip:!1},1/s*.8),a.restore(),a.fillStyle=`#ffb347`,a.font=`bold 13px sans-serif`,a.textAlign=`center`;let c=o/2+Math.sin(n.yaw)*(o/2-11),l=o/2-Math.cos(n.yaw)*(o/2-11)+4;a.fillText(`N`,c,l)}function yp(e,t,n,r){let i=e.getContext(`2d`),a=e.width,o=a/mp;i.setTransform(1,0,0,1,0,0),i.fillStyle=`#05080f`,i.fillRect(0,0,a,a),i.save(),i.scale(o,o),i.drawImage(gp(t.map),0,0),_p(i,t,n,o,{...r,showPOI:!0},1.25),i.restore()}function bp(e,t){let n=e.getBoundingClientRect(),r=(t.clientX-n.left)/n.width,i=(t.clientY-n.top)/n.height;return{x:r*mp-mp/2,z:i*mp-mp/2}}var xp={weapon:e=>Cu[e].name,attach:e=>Vu[e].name,ammo:e=>Su[e].name},Sp=class{host;onSound;root;el={};killfeed;toasts;markers;dnums;dirs=[];mini;compassItems=[];hitT=0;lastKey=``;squadEls=[];markerPool=[];nameEls=new Map;offs=[];jamNoise=0;visible=!0;lastDirT=[];dirIdx=0;abilReady=[!0,!1];miniT=0;tick=0;constructor(e,t){this.host=e,this.onSound=t,this.root=$(`div`,{id:`hud`});let n=this.root,r=(e,t=``,r)=>{let i=$(`div`,{class:e,html:t});return n.append(i),r&&(this.el[r]=i),i};r(``,`<div id="xhair"><i class="dot"></i><i id="xh-t"></i><i id="xh-b"></i><i id="xh-l"></i><i id="xh-r"></i></div><div id="hitmark"><i></i><i></i><i></i><i></i></div>`,`center`),r(`flash`,``,`flDmg`).id=`fl-dmg`,r(`flash`,``,`flSh`).id=`fl-shield`,r(`flash`,``,`flJam`).id=`fl-jam`,r(`flash`,``,`flDown`).id=`fl-down`,this.dirs=[];let i=r(`hud-abs dmgdir`);for(let e=0;e<5;e++){let e=$(`i`);i.append(e),this.dirs.push(e),this.lastDirT.push(-9)}let a=r(`hud-abs compass`,``,`compass`);for(let e=0;e<24;e++){let e=$(`div`,{class:`c`});a.append(e),this.compassItems.push(e)}for(let e=0;e<6;e++){let e=$(`div`,{class:`mk`});e.style.display=`none`,a.append(e),this.compassItems.push(e)}r(`hud-abs ztxt`,`<div id="zt">-</div><div class="bar zb"><i style="background:#38b6ff;width:0"></i></div>`,`ztxt`),r(`hud-abs alive`,`<div class="hud-panel box"><b id="al-n">18</b><span>生存</span></div><div class="hud-panel box"><b id="al-t">6</b><span>チーム</span></div><div class="hud-panel box"><b id="al-k">0</b><span>キル</span></div>`,`alive`),this.killfeed=r(`hud-abs killfeed`),this.toasts=r(`hud-abs toasts`);let o=r(`hud-abs`,``,`miniwrap`);o.id=`mini`,this.mini=$(`canvas`,{width:376,height:376}),o.append(this.mini),r(`hud-abs squadhud`,``,`squad`),r(`hud-abs vitals`,`<div class="nums"><span id="v-hp">100</span><span id="v-sh">0</span></div><div class="bar sh" id="v-shb"><i></i><div class="seg25"></div></div><div class="bar hp" id="v-hpb"><i></i></div><div class="heals" id="v-heals"></div>`,`vitals`),r(`heal-prog hidden`,`<div id="hp-t"></div><div class="bar" style="height:8px"><i style="background:var(--green);width:0" id="hp-b"></i></div>`,`healprog`),r(`hud-abs weap`,`<div class="wn" id="w-n"></div><div class="ammo"><span id="w-m">0</span><small id="w-r">/0</small></div><div class="atts" id="w-a"></div><div class="w2" id="w-2"></div><div class="abil" id="abil"></div>`,`weap`),r(`hud-abs prompt hidden`,``,`prompt`),r(`hud-abs dropprompt hidden`,``,`drop`),r(`hud-abs downpanel hidden`,``,`down`),r(`hud-abs specbar hidden`,``,`spec`),r(`hud-abs fps hidden`,``,`fps`),this.markers=r(``,``,`markers`),this.markers.style.cssText=`position:absolute;inset:0;overflow:hidden`,this.dnums=r(``,``),this.dnums.style.cssText=`position:absolute;inset:0;overflow:hidden`,this.bind()}setVisible(e){this.visible=e,this.root.style.display=e?``:`none`}dispose(){for(let e of this.offs)e();this.offs=[],this.root.remove()}bind(){let e=this.host().match,t=(t,n)=>this.offs.push(e.bus.on(t,n)),n=()=>this.host().match.player;t(`damage`,e=>{let t=this.host(),n=t.match.player;if(e.attacker===n&&e.victim.team!==n.team){let n=this.root.querySelector(`#hitmark`);n.className=e.willDown?`kill`:e.shieldBreak?`shield`:e.head?`head`:``,n.style.opacity=`1`,this.hitT=.18,this.onSound(`hit`,{head:e.head,shieldBreak:e.shieldBreak,kill:e.willDown}),t.settings.damageNumbers&&this.spawnDmg(e.victim,Math.round(e.amount),e.head,e.victim.shield>0||e.shieldBreak)}(e.victim===n||e.victim===t.view.viewActor)&&(this.flash(`flDmg`,Math.min(1,.35+e.amount*.02)),e.shieldBreak?(this.flash(`flSh`,1),this.toast(`シールド破壊!`,`warn`),this.onSound(`shieldBreakSelf`)):this.onSound(`damageTaken`,{shield:e.victim.shield>0,big:e.amount>25}),e.attacker&&this.showDir(e.attacker,t.view.viewActor))}),t(`down`,e=>{let t=n();e.victim===t?(this.toast(`ダウンしました! 味方の蘇生を待て`,`warn`),this.onSound(`down`,!0)):e.victim.team===t.team?this.toast(`${e.victim.name} がダウン`,`warn`):e.attacker===t&&this.toast(`${e.victim.name} をダウン!`,`good`),this.feed(`${e.attacker?.name??`環境`} ▶ ${e.victim.name} をダウン`,e.attacker===t?`mine`:e.victim.team===t.team?`me-dead`:``)}),t(`kill`,e=>{let t=n(),r=Cu[e.source]?.name??(e.source===`zone`?`安全地帯`:e.source.startsWith(`ability`)?`能力`:e.source===`fall`?`落下`:e.source===`bleed`?`失血`:``);this.feed(`${e.attacker?.name??r} [${r}] ▶ ${e.victim.name}`,e.attacker&&e.attacker.team===t.team?`mine`:e.victim.team===t.team?`me-dead`:``),e.attacker===t&&e.victim.team!==t.team&&this.toast(`${e.victim.name} を撃破!`,`good`)}),t(`revive`,e=>{this.toast(e.victim===n()?`蘇生されました`:`${e.victim.name} を蘇生`,`good`),this.onSound(`revive`)}),t(`announce`,e=>this.toast(e.text,e.kind===`warn`?`warn`:e.kind===`good`?`good`:``)),t(`zone`,e=>{this.toast(e.text,`warn`),this.onSound(e.text.includes(`縮小`)?`zoneShrink`:`zoneWarn`)}),t(`jammed`,e=>{e.actor===n()&&(this.toast(`ジャミング! 能力・マップが妨害されている`,`warn`),this.flash(`flJam`,1))}),t(`teamOut`,e=>{e.team!==0&&this.toast(`チーム壊滅 (残り ${e.place-1} チーム)`,``)}),t(`pickup`,e=>{e.actor===n()&&this.toast(e.msg,``)}),t(`abilityDenied`,e=>{e.actor===n()&&this.toast(`能力が妨害されている`,`warn`)})}flash(e,t){let n=this.el[e];n&&(n.style.transition=`none`,n.style.opacity=String(t),n.offsetWidth,n.style.transition=`opacity ${e===`flJam`?1.2:.45}s`,n.style.opacity=`0`)}toast(e,t=``){let n=$(`div`,{class:`toast `+t},e);for(this.toasts.append(n);this.toasts.children.length>4;)this.toasts.firstElementChild.remove();setTimeout(()=>n.remove(),2800)}feed(e,t){let n=$(`div`,{class:`k `+t},e);for(this.killfeed.append(n);this.killfeed.children.length>6;)this.killfeed.firstElementChild.remove();setTimeout(()=>n.remove(),7e3)}showDir(e,t){let n=mu(Math.atan2(-(e.x-t.x),-(e.z-t.z))-t.viewYaw()),r=this.dirIdx++%this.dirs.length,i=this.dirs[r];i.style.transition=`none`,i.style.transform=`rotate(${(-n/lu).toFixed(1)}deg)`,i.style.opacity=`1`,i.offsetWidth,i.style.transition=`opacity 1.1s`,i.style.opacity=`0`}spawnDmg(e,t,n,r){let i=this.host(),a={x:0,y:0,behind:!1};if(i.view.project(e.x+(Math.random()-.5)*.4,e.y+e.hitHeight*.9,e.z,a,i.w,i.h),a.behind)return;let o=$(`div`,{class:`dnum `+(n?`head`:r?`sh`:`hp`)},String(t));o.style.left=a.x+`px`,o.style.top=a.y+`px`,this.dnums.append(o),setTimeout(()=>o.remove(),950)}update(e){if(!this.visible)return;let t=this.host(),n=t.match,r=n.player,i=t.view.viewActor,a=r.state===`dead`;this.hitT>0&&(this.hitT-=e,this.hitT<=0&&(this.root.querySelector(`#hitmark`).style.opacity=`0`));let o=i.currentSpread(),s=Math.max(5,Math.tan(o*lu)*(t.h/2)/Math.tan(t.view.fovNow*lu/2)+6),c=(e,t)=>{let n=this.root.querySelector(`#`+e);n.style.cssText!==t&&(n.style.cssText=t)},l=i.adsT>.6||i.phase!==`ground`||i.state!==`alive`||!i.weapon||!!i.heal;this.el.center.firstElementChild.style.display=l?`none`:``,c(`xh-t`,`width:2px;height:9px;left:-1px;top:${-s-9}px`),c(`xh-b`,`width:2px;height:9px;left:-1px;top:${s}px`),c(`xh-l`,`height:2px;width:9px;top:-1px;left:${-s-9}px`),c(`xh-r`,`height:2px;width:9px;top:-1px;left:${s}px`),this.tick++;let u=!(this.tick&1),d=(-i.viewYaw()/lu%360+360)%360,f=[[0,`北`],[45,`北東`],[90,`東`],[135,`南東`],[180,`南`],[225,`南西`],[270,`西`],[315,`北西`]],p=2.4,m=0;if(u)for(let[e,t]of f){let n=this.compassItems[m++],r=mu((e-d)*lu)/lu;n.style.left=210+r*p+`px`,n.style.display=Math.abs(r)<90?``:`none`,lp(n,t),n.className=`c`+(e===0?` n`:``)}if(m=Math.max(m,8),u)for(let e=0;e<16;e++){let t=this.compassItems[m++],n=mu((e*22.5+11.25-d)*lu)/lu;t.style.left=210+n*p+`px`,t.style.display=Math.abs(n)<90&&e%2==0?``:`none`,lp(t,`·`),t.className=`c`}let h=0;if(u)for(let e of n.pings){if(e.team!==r.team||h>=6)continue;let t=this.compassItems[24+h++],n=mu(((Math.atan2(e.x-i.x,-(e.z-i.z))/lu+360)%360-d)*lu)/lu;t.style.display=Math.abs(n)<90?``:`none`,t.style.left=210+n*p+`px`,t.style.background=e.kind===`enemy`?`#ff5d5d`:e.kind===`loot`?`#ffb347`:`#38e8ff`}if(u)for(;h<6;h++)this.compassItems[24+h].style.display=`none`;let g=this.root.querySelector(`#zt`),_=this.el.ztxt.querySelector(`.bar > i`);if(n.zone){let e=n.zone,t=``,r=``,a=0;n.state===`drop`&&e.phase<0&&e.remaining>0?t=`安全地帯 初回縮小まで ${vu(e.remaining)}`:e.state===`wait`?(t=`安全地帯 縮小まで ${vu(e.remaining)}`,a=0,r=e.remaining<10?`warn`:``):e.state===`shrink`?(t=`安全地帯 縮小中 ${vu(e.remaining)}`,r=`shrink`,a=1-e.remaining/Math.max(1,e.phaseDef.shrink)):t=`最終安全地帯`,e.outside(i.x,i.z)&&i.state!==`dead`&&(t+=` — 範囲外! (${e.phase<0?1:e.dps}/秒)`,r=`warn`),lp(g,t),this.el.ztxt.className=`hud-abs ztxt `+r,up(_,`width`,(a*100).toFixed(0)+`%`)}else lp(g,t.match.training?`射撃訓練場`:``);lp(this.root.querySelector(`#al-n`),String(n.training?n.actors.filter(e=>e.team===0&&e.state!==`dead`).length:n.aliveCount())),lp(this.root.querySelector(`#al-t`),String(n.training?1:n.aliveTeams().length)),lp(this.root.querySelector(`#al-k`),String(r.kills)),this.root.querySelector(`#al-n`).parentElement.querySelector(`span`).textContent=n.training?`味方`:`生存`;let v=i.status.jam>0;this.miniT-=e,(this.miniT<=0||v)&&(this.miniT=.05,vp(this.mini,n,i,95,v)),u&&(this.updateSquad(n,r),this.updateVitals(i),this.updateWeapon(i),this.updatePrompt(n,i,t)),this.updateMarkers(n,i,t),up(this.el.flDown,`opacity`,i.state===`down`?`0.9`:`0`),v?(this.jamNoise+=e,up(this.el.flJam,`opacity`,(.5+Math.sin(this.jamNoise*30)*.2).toFixed(2))):this.el.flJam.style.opacity!==`0`&&this.el.flJam.style.transition.indexOf(`1.2`)<0&&up(this.el.flJam,`opacity`,`0`);let y=this.el.down;r.state===`down`?(y.classList.remove(`hidden`),y.innerHTML=`<div style="color:var(--red);font-size:30px">ダウン中</div><div>${r.reviver?`味方が蘇生中...`:`蘇生を待っています`}</div><div class="bar" style="width:260px;margin:8px auto"><i style="background:var(--red);width:${r.downHp.toFixed(0)}%"></i></div>${r.reviveProgress>0?`<div class="bar" style="width:260px;margin:0 auto"><i style="background:var(--green);width:${(r.reviveProgress*100).toFixed(0)}%"></i></div>`:``}`):y.classList.add(`hidden`);let b=this.el.spec;if(a&&!n.training){b.classList.remove(`hidden`);let e=n.spectateCurrent();b.innerHTML=`<div class="hud-panel">観戦中: <b>${e?e.name:`-`}</b>　<span class="dim">← → で切替 / 順位 #${n.result?.place??`-`}</span></div>`}else b.classList.add(`hidden`);let x=this.el.drop;if(r.phase===`ship`&&n.ship){x.classList.remove(`hidden`);let e=Wl(t.settings.bindings.jump),r=Math.max(0,(n.ship.length-n.ship.progress-45)/n.ship.speed);x.innerHTML=`<div class="big">降下準備</div><div>[${e}] で降下 ／ [${Wl(t.settings.bindings.map)}] マップで降下地点を指定</div><div class="dim">強制降下まで ${r.toFixed(0)}秒</div>`}else if(r.phase===`dive`||r.phase===`chute`){x.classList.remove(`hidden`);let e=t.dropTarget,a=Math.max(0,i.y-n.world.heightAt(i.x,i.z));x.innerHTML=`<div>${r.phase===`chute`?`パラシュート展開`:`降下中 — 視点を下げると急降下`}</div><div class="dim">高度 ${a.toFixed(0)}m${e?` ／ 目標まで ${Math.hypot(e.x-i.x,e.z-i.z).toFixed(0)}m`:``}</div>`,x.style.top=`14%`}else x.classList.add(`hidden`);let S=this.el.fps;t.showFps?(S.classList.remove(`hidden`),lp(S,t.fpsText)):S.classList.add(`hidden`)}updateSquad(e,t){let n=e.actors.filter(e=>e.team===t.team&&e!==t),r=this.el.squad;for(;this.squadEls.length<n.length;){let e=$(`div`,{class:`hud-panel m`});this.squadEls.push(e),r.append(e)}n.forEach((e,t)=>{let n=this.squadEls[t],r=`${e.name}|${e.state}|${Math.ceil(e.hp)}|${Math.ceil(e.shield)}|${e.heroId}`;if(n.dataset.k===r)return;n.dataset.k=r;let i=e.state===`down`?`<span style="color:var(--red)">ダウン</span>`:e.state===`dead`?`<span style="color:var(--dim)">撃破</span>`:``,a=Math.max(50,e.shieldMax);n.className=`hud-panel m `+(e.state===`down`?`down`:e.state===`dead`?`dead`:``),n.style.setProperty(`--ic`,pp(e.hero.palette.primary)),n.innerHTML=`<div class="ico">${e.hero.name[0]}</div><div><div class="nm"><span>${e.name} <span class="dim">${e.hero.name}</span></span>${i}</div><div class="bar sh" style="height:6px;margin-bottom:2px"><i style="width:${(e.shield/a*100).toFixed(0)}%"></i></div><div class="bar hp" style="height:6px"><i style="width:${(e.state===`down`?e.downHp:e.hp)/e.maxHp*100}%"></i></div></div>`})}updateVitals(e){let t=this.el.vitals,n=Math.max(1,e.shieldMax);lp(t.querySelector(`#v-hp`),`体力 ${Math.ceil(e.state===`down`?e.downHp:e.hp)}`),lp(t.querySelector(`#v-sh`),e.shieldMax>0?`シールド ${Math.ceil(e.shield)} / ${e.shieldMax}`:`シールドなし`);let r=t.querySelector(`#v-shb`);r.className=`bar sh t`+(e.inv.armor||1),up(r.firstElementChild,`width`,(e.shield/n*100).toFixed(1)+`%`),r.style.opacity=e.shieldMax>0?`1`:`0.3`,up(t.querySelector(`#v-hpb`).firstElementChild,`width`,((e.state===`down`?e.downHp:e.hp)/e.maxHp*100).toFixed(1)+`%`);let i=t.querySelector(`#v-heals`),a=Object.keys(e.inv.heals).map(t=>e.inv.heals[t]).join(`,`)+e.inv.armor+e.inv.helmet+e.inv.pack;i.dataset.k!==a&&(i.dataset.k=a,i.innerHTML=Object.keys(Du).map(t=>`<div class="h ${e.inv.heals[t]===0?`zero`:``}" style="border-color:${Du[t].color}"><b>${e.inv.heals[t]}</b>${Du[t].name.slice(0,5)}</div>`).join(``)+`<div class="h"><b>${`●`.repeat(e.inv.helmet)||`-`}</b>ヘルム</div><div class="h"><b>${`●`.repeat(e.inv.pack)||`-`}</b>パック</div>`);let o=this.el.healprog;e.heal?(o.classList.remove(`hidden`),lp(o.querySelector(`#hp-t`),`${Du[e.heal.id].name} 使用中... (撃つと中断)`),up(o.querySelector(`#hp-b`),`width`,(e.heal.t/e.heal.dur*100).toFixed(0)+`%`)):o.classList.add(`hidden`)}updateWeapon(e){let t=this.el.weap,n=e.weapon;lp(t.querySelector(`#w-n`),n?`${n.def.name}  ${n.def.clsName}${e.reloadT>0?`  [リロード中]`:``}`:`武器なし`),lp(t.querySelector(`#w-m`),n?String(n.mag):`-`),lp(t.querySelector(`#w-r`),n?` / ${e.inv.ammo[n.def.ammo]}`:``),t.querySelector(`#w-m`).style.color=n&&n.mag<=Math.max(2,n.stats.mag*.25)?`var(--red)`:``;let r=n?Object.values(n.att).join(`|`)+n.def.id:``,i=t.querySelector(`#w-a`);i.dataset.k!==r&&(i.dataset.k=r,i.innerHTML=n?n.def.slots.map(e=>{let t=n.att[e],r=t?Vu[t]:null;return`<i style="color:${r?Eu[r.tier].color:`#4a5670`}">${{scope:`照準`,barrel:`銃口`,mag:`弾倉`,stock:`銃床`}[e]}${r?` `+r.name.replace(/ ?[ⅠⅡⅢ]/,``):``}</i>`}).join(``):``);let a=e.weapons[1-e.slot];lp(t.querySelector(`#w-2`),a?`[${1-e.slot+1}] ${a.def.name}  ${a.mag}/${e.inv.ammo[a.def.ammo]}`:``);let o=t.querySelector(`#abil`);o.firstChild||(o.innerHTML=[0,1].map(e=>`<div class="a ${e?`ult`:``}" data-i="${e}"><span class="key"></span><span class="ic"></span><div class="cdo"></div><span class="cdt"></span></div>`).join(``)),[0,1].forEach(t=>{let n=o.children[t],r=t===0?e.hero.active:e.hero.ult,i=e.cd[t],a=i<=0&&e.status.jam<=0;n.querySelector(`.key`).textContent=Wl(this.host().settings.bindings[t===0?`ability`:`ultimate`]),n.querySelector(`.ic`).textContent=r.icon,n.querySelector(`.cdt`).textContent=i>0?String(Math.ceil(i)):``,n.querySelector(`.cdo`).style.height=i>0?(i/r.cooldown*100).toFixed(0)+`%`:`0`,dp(n,`ready`,a),dp(n,`jam`,e.status.jam>0),n.title=`${r.name}: ${r.desc}`,a&&!this.abilReady[t]&&e.isPlayer&&(this.onSound(`abilityReady`),t===1&&this.toast(`アルティメット使用可能!`,`good`)),this.abilReady[t]=a})}updatePrompt(e,t,n){let r=this.el.prompt,i=t===e.player?e.focus:null,a=Wl(n.settings.bindings.interact),o=``;if(i&&t.state===`alive`){if(i.kind===`item`){let e=i.g.item,t=Ru(e,xp),n=Eu[e.tier].color,r=``;if(e.kind===`weapon`&&e.attach){let t=Object.keys(e.attach).length;t&&(r=` <span class="dim">(アタッチメント${t})</span>`)}o=`<b>[${a}]</b> 拾う: <span style="color:${n}">${t}</span>${r}`}else i.kind===`bin`?o=`<b>[${a}]</b> 物資ビンを開ける`:i.kind===`revive`&&(o=`<b>[${a}] 長押し</b> ${i.a.name} を蘇生<div class="pb"><i style="width:${(i.a.reviveProgress*100).toFixed(0)}%"></i></div>`)}o?(r.dataset.h!==o&&(r.dataset.h=o,r.innerHTML=o),r.classList.remove(`hidden`)):(r.classList.add(`hidden`),r.dataset.h=``)}updateMarkers(e,t,n){let r=0,i=()=>{if(r>=this.markerPool.length){let e=$(`div`,{class:`marker`});this.markers.append(e),this.markerPool.push(e)}let e=this.markerPool[r++];return e.style.display=``,e},a={x:0,y:0,behind:!1},o=n.w,s=n.h;for(let r of e.pings){if(r.team!==t.team||(n.view.project(r.x,r.y+.8,r.z,a,o,s),a.behind))continue;let e=i(),c=Math.hypot(r.x-t.x,r.z-t.z);e.className=`marker `+r.kind;let l=Math.max(30,Math.min(o-30,a.x)),u=Math.max(60,Math.min(s-80,a.y));e.style.left=l+`px`,e.style.top=u+`px`;let d=`<div class="dia"></div>${r.label?r.label+` `:``}${c.toFixed(0)}m`;e.dataset.h!==d&&(e.dataset.h=d,e.innerHTML=d)}if(n.dropTarget&&t.phase!==`ground`&&(n.view.project(n.dropTarget.x,e.world.heightAt(n.dropTarget.x,n.dropTarget.z)+2,n.dropTarget.z,a,o,s),!a.behind)){let e=i();e.className=`marker drop`,e.style.left=Math.max(30,Math.min(o-30,a.x))+`px`,e.style.top=Math.max(60,Math.min(s-80,a.y))+`px`;let r=`<div class="dia"></div>着地目標 ${Math.hypot(n.dropTarget.x-t.x,n.dropTarget.z-t.z).toFixed(0)}m`;e.dataset.h!==r&&(e.dataset.h=r,e.innerHTML=r)}for(let r of e.actors){if(r===t||r.state===`dead`||r.phase===`ship`)continue;let e=r.team===t.team,c=!e&&r.status.reveal>0;if(!e&&!c)continue;let l=Math.hypot(r.x-t.x,r.z-t.z);if(l>160||(n.view.project(r.x,r.y+r.hitHeight+.4,r.z,a,o,s),a.behind))continue;let u=i();u.className=`name3d marker`,u.style.left=a.x+`px`,u.style.top=a.y+`px`;let d=e?`<span style="color:${r.state===`down`?`#ff6a6a`:`#7affea`}">${r.name}</span> <span class="dim">${l.toFixed(0)}m</span><div class="b"><i style="width:${(r.state===`down`?r.downHp:r.hp)/r.maxHp*100}%"></i></div>`:`<span style="color:#ff3b8d">▼ ${Yl(r.heroId).name} ${l.toFixed(0)}m</span>`;u.dataset.h!==d&&(u.dataset.h=d,u.innerHTML=d)}for(let e=r;e<this.markerPool.length;e++)this.markerPool[e].style.display=`none`;this.nameEls}};function Cp(e){let t=`ctrl`,n=$(`div`),r=()=>e.settings,i=()=>e.commitSettings(),a=(t,n,r,a,o,s,c=e=>e.toFixed(2))=>{let l=$(`span`,{class:`val`},c(o())),u=$(`input`,{type:`range`,min:String(n),max:String(r),step:String(a),value:String(o())});return u.addEventListener(`input`,()=>{s(parseFloat(u.value)),l.textContent=c(o()),e.applySettings()}),u.addEventListener(`change`,()=>i()),$(`div`,{class:`set-row`},$(`label`,{},t),u,l)},o=(e,t,n)=>{let r=$(`input`,{type:`checkbox`});return r.checked=t(),r.addEventListener(`change`,()=>{n(r.checked),i()}),$(`div`,{class:`set-row`},$(`label`,{},e),r)},s=null,c=$(`div`,{class:`warn`}),l=e=>s?e.code===`Escape`?(d(),!0):(f(e.code),!0):!1,u=e=>{if(!s)return;let t=e.target;t.closest(`.keybtn`)||(e.button===0&&t.closest(`button, input, select, .btn`)?d():(e.preventDefault(),e.stopPropagation(),f(`Mouse`+e.button)))},d=()=>{e.input.onRawKey=void 0,window.removeEventListener(`mousedown`,u,!0),s?.btn.classList.remove(`listening`),s=null,m()},f=t=>{if(!s)return;let n=s.action,a=Vl(r(),n,t);c.textContent=a.ok?a.message??``:a.message??`割り当てできません`,a.ok?(e.audio.ui(`confirm`),i()):e.audio.ui(`error`),d()},p=$(`div`,{class:`set-grid`}),m=()=>{fp(p);for(let t of Fl){let n=$(`button`,{class:`btn small keybtn`+(Il.includes(t)&&!r().bindings[t]?` danger`:``)},Wl(r().bindings[t]));n.addEventListener(`mousedown`,e=>e.stopPropagation()),n.addEventListener(`click`,()=>{s&&d(),s={action:t,btn:n},n.classList.add(`listening`),n.textContent=`入力待ち...(Escで取消)`,e.input.onRawKey=l,window.addEventListener(`mousedown`,u,!0)});let a=$(`button`,{class:`btn small ghost`,title:`割り当て解除`,onClick:()=>{if(r().bindings[t]=``,Il.includes(t)){c.textContent=`「${Pl[t]}」は必須操作のため未設定のままにはできません。`,r().bindings[t]=Ll[t];let e=Fl.find(e=>e!==t&&r().bindings[e]===r().bindings[t]);e&&(r().bindings[e]=``)}i(),m()}},`×`);p.append($(`div`,{class:`set-row`},$(`label`,{},Pl[t]),n,a))}},h=()=>{fp(n);let l=$(`div`,{class:`tabs`,style:{marginBottom:`12px`}},...[[`ctrl`,`操作`],[`video`,`映像`],[`audio`,`サウンド`],[`game`,`ゲーム`]].map(([e,n])=>$(`button`,{class:`btn small`+(t===e?` on`:``),onClick:()=>{s&&d(),t=e,h()}},n)));if(n.append(l),t===`ctrl`)n.append($(`div`,{class:`set-grid`},$(`div`,{},a(`マウス感度`,.2,3,.05,()=>r().mouseSens,e=>r().mouseSens=e),a(`ADS感度倍率`,.2,2,.05,()=>r().adsSens,e=>r().adsSens=e),o(`上下反転`,()=>r().invertY,e=>r().invertY=e)),$(`div`,{},a(`視野角 (FOV)`,70,110,1,()=>r().fov,e=>r().fov=e,e=>e.toFixed(0)+`°`),a(`走行・スライド時のFOV変化`,0,1,.05,()=>r().fovKick,e=>r().fovKick=e,e=>Math.round(e*100)+`%`),a(`カメラ揺れ`,0,1,.05,()=>r().cameraShake,e=>r().cameraShake=e,e=>Math.round(e*100)+`%`)))),n.append($(`h3`,{class:`h2`,style:{marginTop:`12px`}},`キー割り当て`),c,p,$(`div`,{class:`row`,style:{marginTop:`10px`}},$(`button`,{class:`btn small`,onClick:()=>{r().bindings={...Ll},i(),m(),c.textContent=`初期設定に戻しました`}},`初期設定に戻す`),$(`span`,{class:`dim`,style:{fontSize:`12px`}},"Esc=ポーズ / `=開発メニュー は固定です。重複したキーは入れ替わります。"))),m();else if(t===`video`){let e=$(`select`);for(let[t,n]of[[`low`,`低`],[`medium`,`中`],[`high`,`高`],[`ultra`,`最高`]]){let i=$(`option`,{value:t},n);r().quality===t&&i.setAttribute(`selected`,``),e.append(i)}e.addEventListener(`change`,()=>{let t=e.value;r().quality=t,Object.assign(r(),zl[t]),i(),h()}),n.append($(`div`,{class:`set-grid`},$(`div`,{},$(`div`,{class:`set-row`},$(`label`,{},`画質プリセット`),e),a(`描画解像度倍率`,.5,1.5,.05,()=>r().resScale,e=>r().resScale=e,e=>Math.round(e*100)+`%`),o(`影`,()=>r().shadows,e=>r().shadows=e),a(`パーティクル量`,0,1,.05,()=>r().particles,e=>r().particles=e,e=>Math.round(e*100)+`%`)),$(`div`,{},o(`ダメージ数値の表示`,()=>r().damageNumbers,e=>r().damageNumbers=e),$(`div`,{class:`dim`,style:{fontSize:`12px`,padding:`8px 0`}},`解像度倍率・影・パーティクルは試合中も即時反映されます。重い場合は「低」または解像度70%をお試しください。`))))}else t===`audio`?n.append($(`div`,{class:`set-grid`},$(`div`,{},a(`マスター音量`,0,1,.05,()=>r().master,e=>r().master=e,e=>Math.round(e*100)+`%`),a(`BGM音量`,0,1,.05,()=>r().bgm,e=>r().bgm=e,e=>Math.round(e*100)+`%`),a(`効果音量`,0,1,.05,()=>r().sfx,e=>r().sfx=e,e=>Math.round(e*100)+`%`)),$(`div`,{class:`dim`,style:{fontSize:`13px`,lineHeight:1.8}},`すべての音は Web Audio でその場で合成しています(外部音源なし)。足音・銃声は位置と距離に応じて立体的に聞こえます。ヘッドホン推奨。`,$(`div`,{},$(`button`,{class:`btn small`,onClick:()=>{e.audio.unlock(),e.audio.ui(`confirm`),e.audio.pickup(3)}},`テスト再生`))))):n.append($(`div`,{class:`set-grid`},$(`div`,{},$(`div`,{class:`dim`,style:{fontSize:`13px`,lineHeight:1.8}},`難易度やモードはロビー右側で選べます。`,$(`br`),`友軍の弾は当たりません(誤射なし)。ただし爆発・妨害能力は味方に影響しません。`)),$(`div`,{},$(`button`,{class:`btn small danger`,onClick:()=>{e.settings=Bl(),e.save.data.settings=e.settings,i(),h()}},`設定をすべて初期化`))));let u=Ul(r());u.length&&n.append($(`div`,{class:`warn`},`未設定の必須操作: ${u.map(e=>Pl[e]).join(`、`)}`))};return h(),n}var wp=[{id:`royale18`,name:`バトルロイヤル`,sub:`18人 / 6チーム`,players:18},{id:`royale12`,name:`ミニロイヤル`,sub:`12人 / 4チーム`,players:12},{id:`royale24`,name:`ラージロイヤル`,sub:`24人 / 8チーム`,players:24},{id:`training`,name:`射撃訓練場`,sub:`武器・能力・移動を試す`,players:0}],Tp=[{id:`easy`,name:`やさしい`},{id:`normal`,name:`ふつう`},{id:`hard`,name:`つよい`}];function Ep(e,t=240,n=92){let r=$(`canvas`,{width:t,height:n}),i=r.getContext(`2d`);return e?sp(i,0,0,t,n,e):(i.fillStyle=`#16324a`,i.fillRect(0,0,t,n),i.fillStyle=`#38e8ff`,i.fillRect(0,n-6,t,6)),r}function Dp(e){let t=$(`div`,{class:`screen title-wrap`});t.append($(`div`,{class:`sub`},`HERO BATTLE ROYALE FPS`),$(`h1`,{class:`logo`},`ECHO RIFT`,$(`small`,{},`エコー・リフト`)));let n=$(`div`,{class:`title-menu`}),r=$(`button`,{class:`btn primary`,onClick:()=>{e.audio.unlock(),e.audio.ui(`start`),e.transition(()=>e.showLobby())}},`ゲームスタート`),i=$(`button`,{class:`btn`,onClick:()=>e.setOverlay(Op(`設定`,Cp(e),e))},`設定`);return n.append(r,i),t.append(n,$(`div`,{class:`dim blink`,style:{marginTop:`28px`,fontSize:`13px`,letterSpacing:`.2em`}},`CLICK  TO  BEGIN`)),t.append($(`div`,{class:`dim`,style:{position:`absolute`,bottom:`12px`,fontSize:`12px`}},"v0.1 — Chrome / Edge 推奨 ／ ` キーで開発メニュー")),setTimeout(()=>r.focus(),50),t}function Op(e,t,n,r={}){let i=()=>{r.onClose?.(),n.commitSettings(),n.closeOverlay(),n.audio.ui(`back`)},a=$(`div`,{class:`modal-bg`});r.side&&(a.style.justifyContent=`flex-end`,a.style.paddingRight=`3vw`,a.style.background=`linear-gradient(90deg, transparent 20%, rgba(2,5,12,.75))`,a.style.backdropFilter=`none`);let o=$(`div`,{class:`panel modal`,style:r.side?{width:`min(760px, 58vw)`}:r.wide?{width:`min(1280px, 96vw)`}:{}},$(`div`,{class:`head`},$(`h2`,{class:`h2`},e),$(`button`,{class:`btn small`,onClick:i},`閉じる  [Esc]`)),$(`div`,{class:`body`},t));return a.append(o),a.addEventListener(`mousedown`,e=>{e.target===a&&i()}),a}function kp(e){let t=e.save.data,n=t.profile,r=$(`div`,{class:`screen lobby`}),i=t.profile.banner?$l[t.profile.banner]:null,a=iu(n.level),o=$(`div`,{class:`top`},$(`div`,{class:`panel profile`},$(`div`,{class:`banner`},Ep(i??null,240,92)),$(`div`,{class:`col`,style:{gap:`2px`}},$(`div`,{style:{fontWeight:`700`,fontSize:`18px`}},n.name,$(`span`,{class:`tag`,style:{marginLeft:`10px`,color:`var(--amber)`}},`Lv.${n.level}`)),$(`div`,{class:`xp`},$(`i`,{style:{width:`${n.xp/a*100}%`}})),$(`div`,{class:`dim`,style:{fontSize:`11px`}},`XP ${n.xp} / ${a}`))),$(`div`,{class:`panel cur`},$(`span`,{},`カプセル `,$(`b`,{},String(t.capsules))),$(`span`,{},`エコーダスト `,$(`b`,{},String(t.dust))),$(`span`,{},`勝利 `,$(`b`,{},String(t.stats.wins))))),s=$(`div`,{class:`nav`}),c=(e,t,n=``)=>s.append($(`button`,{class:`btn`,onClick:t},e,n?$(`span`,{class:`k`},n):null));c(`キャラクター`,()=>Ap(e)),c(`ロッカー`,()=>jp(e)),c(`報酬カプセル`,()=>e.openCapsuleScreen(),t.capsules>0?`×${t.capsules}`:``),c(`戦績・プロフィール`,()=>Mp(e)),c(`設定`,()=>e.setOverlay(Op(`設定`,Cp(e),e)));let l=$(`div`,{class:`right panel`}),u=$(`div`,{class:`col`}),d=n.mode===`training`?`training`:n.players===12?`royale12`:n.players===24?`royale24`:`royale18`,f=$(`button`,{class:`btn primary`},`出撃`),p=$(`div`,{class:`seg`}),m=()=>{fp(u);for(let t of wp)u.append($(`button`,{class:`btn`+(t.id===d?` on`:``),style:{textAlign:`left`},onClick:()=>{d=t.id,n.mode=t.id===`training`?`training`:`royale`,t.players&&(n.players=t.players),e.save.save(),m()}},t.name,$(`span`,{class:`k`},t.sub)));fp(p);for(let t of Tp)p.append($(`button`,{class:`btn small`+(n.difficulty===t.id?` on`:``),disabled:d===`training`?``:null,onClick:()=>{n.difficulty=t.id,e.save.save(),m()}},t.name));p.style.opacity=d===`training`?`0.4`:`1`,f.textContent=d===`training`?`訓練場へ`:`出撃`};f.addEventListener(`click`,()=>{e.audio.ui(`start`),e.startMatch(d===`training`)});let h=Yl(n.hero),g=$(`div`,{class:`squad`},...[n.hero,...e.squadMates()].map((e,t)=>{let r=Yl(e);return $(`div`,{class:`mem`,style:{borderColor:pp(r.palette.glow)}},$(`b`,{},t===0?`${n.name}`:`AI味方`),`${r.name} / ${r.role}`)}));l.append($(`div`,{class:`sub`},`SQUAD`),g,$(`div`,{class:`sub`,style:{marginTop:`8px`}},`MODE`),u,$(`div`,{class:`sub`,style:{marginTop:`6px`}},`AI DIFFICULTY`),p,$(`div`,{style:{marginTop:`10px`}},f),$(`div`,{class:`dim`,style:{fontSize:`11px`,textAlign:`center`}},`オンライン対戦は未実装 — 現在はAIとの対戦のみ`)),m();let _=$(`div`,{class:`hero-info`},$(`div`,{class:`sub`},h.role+` ／ `+h.nameEn),$(`h2`,{},h.name),$(`div`,{class:`dim`},h.tagline));return r.append(o,s,l,_),r}function Ap(e){let t=e.save.data.profile,n=Yl(t.hero),r=$(`div`),i=$(`div`),a=$(`div`,{class:`chars`}),o=()=>{fp(i);let r=n,a=(e,t,n,r)=>$(`div`,{class:`ab`},$(`div`,{class:`ic`},e),$(`div`,{},$(`div`,{class:`t`},t),$(`div`,{class:`d`},n),$(`div`,{class:`c`},r)));i.append($(`div`,{class:`row`,style:{alignItems:`baseline`,gap:`14px`}},$(`div`,{style:{fontSize:`36px`,fontWeight:`700`,letterSpacing:`.15em`}},r.name),$(`span`,{class:`tag`,style:{color:`var(--amber)`}},r.role),$(`span`,{class:`dim`},`${r.nameEn} / ${r.age}歳 / HP ${r.hp}`)),$(`div`,{style:{margin:`4px 0 8px`,color:`var(--cyan)`}},r.tagline),$(`div`,{class:`detail`},$(`div`,{},$(`div`,{class:`sub`},`PROFILE`),$(`p`,{style:{margin:`6px 0`,fontSize:`13px`,lineHeight:`1.7`}},r.bio),$(`p`,{class:`dim`,style:{margin:0,fontSize:`13px`}},`性格: `+r.personality),$(`div`,{class:`dim`,style:{marginTop:`8px`,fontSize:`12px`}},`難易度: ${`★`.repeat(r.difficulty)}${`☆`.repeat(3-r.difficulty)}`)),$(`div`,{},a(`◆`,`パッシブ: ${r.passive.name}`,r.passive.desc,``),a(r.active.icon,`アクティブ: ${r.active.name}`,r.active.desc,`クールダウン ${r.active.cooldown}秒`),a(r.ult.icon,`アルティメット: ${r.ult.name}`,r.ult.desc,`クールダウン ${r.ult.cooldown}秒`))),$(`div`,{class:`row`,style:{marginTop:`8px`}},$(`button`,{class:`btn primary`,style:{fontSize:`17px`,padding:`10px 30px`},onClick:()=>{t.hero=n.id,e.save.save(),e.lobbyRefresh(),e.audio.ui(`confirm`),e.closeOverlay(),e.showLobby()}},`${n.name} を選択`)))},s=()=>{fp(a);for(let r of ql)a.append($(`div`,{class:`card`+(r.id===n.id?` sel`:``),onClick:()=>{n=r,e.lobby.setSquad(r.id,e.squadMates().filter(e=>e!==r.id).slice(0,2),t.skins[r.id]??``,t.skins),s(),o()}},$(`div`,{class:`nm`},r.name),$(`div`,{class:`role`},`${r.role}${r.id===t.hero?`  ● 選択中`:``}`),$(`div`,{class:`dim`,style:{fontSize:`11px`,marginTop:`2px`}},r.tagline),$(`div`,{class:`sw`},...[r.palette.primary,r.palette.secondary,r.palette.accent,r.palette.glow].map(e=>$(`i`,{style:{background:pp(e)}})))))};s(),o(),r.append(a,i),e.setOverlay(Op(`キャラクター選択`,r,e,{side:!0,onClose:()=>e.lobbyRefresh()}),!0)}function jp(e){let t=e.save.data,n=t.profile,r=`skin`,i=n.hero,a=$(`div`),o=()=>{fp(a);let s=$(`div`,{class:`tabs`,style:{marginBottom:`10px`}},...[`skin`,`banner`,`color`].map(e=>$(`button`,{class:`btn small`+(r===e?` on`:``),onClick:()=>{r=e,o()}},{skin:`スキン`,banner:`バナー`,color:`トレーサーカラー`}[e])));a.append(s),r===`skin`&&a.append($(`div`,{class:`seg`,style:{marginBottom:`10px`}},...ql.map(t=>$(`button`,{class:`btn small`+(t.id===i?` on`:``),onClick:()=>{i=t.id,i!==n.hero&&(n.hero=i,e.save.save()),e.lobbyRefresh(),o()}},t.name))));let c=Ql.filter(e=>r===`skin`?e.type===`skin`&&e.hero===i:e.type===r),l=$(`div`,{class:`inv-grid`}),u=r===`skin`?n.skins[i]:r===`banner`?n.banner:n.tracer,d=$(`div`,{class:`item r1`+(u?``:` eq`),onClick:()=>{f(``)}},$(`div`,{class:`nm`},`デフォルト`),$(`div`,{class:`dim`},`標準`));l.append(d);let f=t=>{r===`skin`?t?n.skins[i]=t:delete n.skins[i]:r===`banner`?n.banner=t:n.tracer=t,e.save.save(),e.lobbyRefresh(),e.audio.ui(`confirm`),o()};for(let n of c.sort((e,t)=>e.rarity-t.rarity)){let r=t.owned.includes(n.id),i=n.type===`skin`&&n.palette?$(`div`,{class:`sw`},...[n.palette.primary,n.palette.secondary,n.palette.accent,n.palette.glow].filter(e=>e!==void 0).map(e=>$(`i`,{style:{background:pp(e)}}))):n.type===`banner`?Ep(n,130,50):$(`div`,{class:`sw`},$(`i`,{style:{background:n.colors[0],width:`40px`,borderRadius:`4px`,boxShadow:`0 0 10px ${n.colors[0]}`}}));l.append($(`div`,{class:`item r${n.rarity}`+(r?``:` locked`)+(u===n.id?` eq`:``),onClick:()=>{r?f(n.id):e.audio.ui(`error`)}},i,$(`div`,{class:`nm`},n.name),$(`div`,{style:{color:Eu[n.rarity].color,fontSize:`11px`}},Eu[n.rarity].name+(r?``:` / 未入手`))))}a.append(l)};o(),e.setOverlay(Op(`ロッカー — 外見の確認と装備`,a,e,{side:r===`skin`,onClose:()=>e.lobbyRefresh()}),!0)}function Mp(e){let t=e.save.data,n=t.stats,r=t.profile,i=$(`div`),a=$(`input`,{type:`text`,maxlength:`12`,value:r.name});a.addEventListener(`change`,()=>{r.name=a.value.trim().slice(0,12)||`ルーキー`,e.save.save()}),i.append($(`div`,{class:`row`,style:{marginBottom:`12px`}},$(`span`,{},`プレイヤー名`),a,$(`span`,{class:`dim`},`Lv.${r.level}`)));let o=(e,t)=>$(`div`,{class:`stat`},$(`span`,{class:`dim`,style:{fontSize:`12px`}},e),$(`b`,{},t));i.append($(`div`,{class:`stat-grid`},o(`試合数`,String(n.matches)),o(`勝利`,String(n.wins)),o(`トップ3`,String(n.top3)),o(`勝率`,n.matches?`${Math.round(n.wins/n.matches*100)}%`:`-`),o(`総キル`,String(n.kills)),o(`最多キル`,String(n.bestKills)),o(`総ダメージ`,String(n.damage)),o(`最大ダメージ`,String(n.bestDamage)),o(`プレイ時間`,vu(n.playtime)),o(`K/試合`,n.matches?(n.kills/n.matches).toFixed(2):`-`),o(`所持報酬`,String(t.owned.length)+` / ${Ql.length}`),o(`開封数`,String(t.openedTotal))));let s=[...t.history].reverse().slice(0,12).map(e=>$(`tr`,{},$(`td`,{},new Date(e.at).toLocaleString(`ja-JP`,{month:`numeric`,day:`numeric`,hour:`2-digit`,minute:`2-digit`})),$(`td`,{},Yl(e.hero).name),$(`td`,{},e.win?`ビクトリー`:`#${e.place} / ${e.teams}`),$(`td`,{},String(e.kills)),$(`td`,{},String(e.damage)),$(`td`,{},vu(e.duration)),$(`td`,{},e.mode)));i.append($(`h3`,{class:`h2`,style:{marginTop:`16px`}},`直近の試合`),s.length?$(`table`,{class:`tbl`},$(`tr`,{},...[`日時`,`キャラ`,`結果`,`キル`,`ダメージ`,`生存`,`モード`].map(e=>$(`th`,{},e))),...s):$(`div`,{class:`dim`},`まだ試合の記録がありません。`)),i.append($(`div`,{style:{marginTop:`14px`}},$(`button`,{class:`btn small danger`,onClick:()=>{confirm(`セーブデータを初期化しますか?`)&&(e.save.reset(),location.reload())}},`セーブデータ初期化`))),e.setOverlay(Op(`戦績・プロフィール`,i,e))}function Np(e){let t=e.match,n=$(`div`,{class:`hud-abs pause`});n.style.pointerEvents=`auto`;let r=$(`div`,{class:`panel`},$(`h2`,{class:`h2`},`ポーズ`),$(`button`,{class:`btn primary`,style:{fontSize:`18px`,padding:`12px`},onClick:()=>e.setPaused(!1)},`再開`),$(`button`,{class:`btn`,onClick:()=>{e.overlay?.remove(),e.overlay=Op(`設定`,Cp(e),e,{onClose:()=>e.setPaused(!0)}),e.uiRoot.insertBefore(e.overlay,e.wipe)}},`設定`));t.training&&r.append($(`button`,{class:`btn`,onClick:()=>{let n=ql.map(e=>e.id),r=(n.indexOf(t.player.heroId)+1)%n.length;t.player.setHero(n[r]),e.hud?.toast(`キャラ変更: ${t.player.hero.name}`,``)}},`キャラクター切替`),$(`button`,{class:`btn`,onClick:()=>{let n=t.player;n.inv.ammo={light:120,heavy:100,shell:36,sniper:30,energy:90},n.inv.heals={patch:5,kit:2,cell:5,battery:2},n.cd=[0,0],n.hp=n.maxHp,e.hud?.toast(`補充しました`,`good`)}},`弾薬・回復を補充`));let i=$(`div`,{class:`dim`,style:{fontSize:`12px`,lineHeight:1.7,marginTop:`10px`,borderTop:`1px solid var(--line)`,paddingTop:`8px`}}),a=e.settings.bindings,o=e=>Wl(a[e]);return i.append(`移動 ${o(`forward`)}${o(`left`)}${o(`back`)}${o(`right`)} ／ ジャンプ ${o(`jump`)} ／ しゃがみ・スライド ${o(`crouch`)} ／ ダッシュ ${o(`sprint`)}`,$(`br`),`射撃 ${o(`fire`)} ／ ADS ${o(`ads`)} ／ リロード ${o(`reload`)} ／ 武器 ${o(`weapon1`)}・${o(`weapon2`)}`,$(`br`),`拾う・開ける・蘇生 ${o(`interact`)} ／ 能力 ${o(`ability`)} ／ アルティメット ${o(`ultimate`)}`,$(`br`),`ピン ${o(`ping`)} ／ マップ ${o(`map`)} ／ インベントリ ${o(`inventory`)} ／ おまかせ回復 ${o(`autoHeal`)} ／ 開発メニュー \``),r.append(i),r.append($(`button`,{class:`btn danger`,onClick:()=>{(t.training||confirm(`試合を放棄してロビーへ戻りますか?`))&&e.leaveMatch()}},`ロビーへ戻る`)),n.append(r),n}function Pp(e){let t=$(`div`,{class:`hud-abs pause`});t.style.pointerEvents=`auto`;let n=e.match;return t.append($(`div`,{class:`panel`,style:{width:`420px`,textAlign:`center`}},$(`div`,{class:`sub`},`SQUAD ELIMINATED`),$(`div`,{style:{fontSize:`44px`,fontWeight:`700`,color:`var(--red)`,letterSpacing:`.15em`}},`チーム壊滅`),$(`div`,{class:`dim`,style:{margin:`6px 0 12px`}},`最終順位 #${n.result?.place??`-`} / ${n.teamCount}`),$(`button`,{class:`btn`,style:{width:`100%`},onClick:()=>e.continueSpectate()},`観戦を続ける`),$(`button`,{class:`btn primary`,style:{width:`100%`,marginTop:`8px`,fontSize:`18px`,padding:`12px`},onClick:()=>e.forceResult()},`結果を見る`))),t}function Fp(e,t,n){let r=$(`div`,{class:`screen result`}),i=Yl(t.heroId),a=$(`div`,{class:`panel rp`});return a.append($(`div`,{class:`sub`},t.mode===`training`?`TRAINING`:`MATCH RESULT`),$(`div`,{class:`place `+(t.win?`win`:`lose`)},t.win?`VICTORY`:`#${t.place}`,$(`span`,{class:`dim`,style:{fontSize:`22px`,marginLeft:`16px`}},t.win?`ビクトリー!`:`/ ${t.teams} チーム`)),$(`div`,{class:`stat-grid`,style:{margin:`14px 0`}},...[[`チームキル`,String(t.kills)],[`チームダメージ`,String(t.damage)],[`生存時間`,vu(t.duration)],[`使用キャラ`,i.name]].map(([e,t])=>$(`div`,{class:`stat`},$(`span`,{class:`dim`,style:{fontSize:`12px`}},e),$(`b`,{},t)))),$(`table`,{class:`tbl`},$(`tr`,{},...[`メンバー`,`キャラ`,`キル`,`ダメージ`].map(e=>$(`th`,{},e))),...t.squad.map(e=>$(`tr`,{},$(`td`,{},e.name+(e.isPlayer?` (あなた)`:``)),$(`td`,{},Yl(e.hero).name),$(`td`,{},String(e.kills)),$(`td`,{},String(e.damage))))),$(`div`,{class:`row`,style:{marginTop:`14px`}},$(`div`,{class:`reward grow`},$(`div`,{style:{fontSize:`30px`}},`◈`),$(`div`,{},$(`div`,{class:`big`},`報酬カプセル ×${n.capsules}`),$(`div`,{class:`dim`},`XP +${n.xp}${n.levelUps?` ／ レベルアップ ×${n.levelUps}`:``}`))),$(`button`,{class:`btn`,onClick:()=>e.transition(()=>{e.disposeMatch(),e.showLobby(),e.openCapsuleScreen()})},`カプセルを開ける`),$(`button`,{class:`btn primary`,style:{fontSize:`18px`,padding:`14px 30px`},onClick:()=>e.resultToLobby()},`ロビーへ戻る`))),r.append(a),r}function Ip(e){let t=e.match,n=t.player,r=$(`div`,{class:`hud-abs invpanel panel`});r.style.pointerEvents=`auto`;let i=$(`div`),a=()=>{fp(i);let r=$(`div`),o=$(`div`),s=$(`div`);r.append($(`div`,{class:`sub`},`WEAPONS`));for(let i=0;i<2;i++){let o=n.weapons[i],s=$(`div`,{class:`slotbox`});if(s.append($(`div`,{class:`t`},`スロット ${i+1}${n.slot===i?`  ● 使用中`:``}`)),!o){s.append($(`div`,{class:`dim`},`空`)),r.append(s);continue}s.append($(`div`,{style:{fontWeight:`700`,fontSize:`16px`}},o.def.name,$(`span`,{class:`dim`,style:{fontSize:`12px`,marginLeft:`8px`}},o.def.clsName)),$(`div`,{class:`dim`,style:{fontSize:`12px`}},`装弾 ${o.mag}/${o.stats.mag}  ／ 予備 ${n.inv.ammo[o.def.ammo]}  ／ 威力 ${o.stats.damage.toFixed(1)}  ／ ADS ${o.stats.adsZoom.toFixed(1)}x`));let c=$(`div`,{style:{marginTop:`6px`}});for(let t of o.def.slots){let r=o.att[t],s=r?Vu[r]:null,l={scope:`照準`,barrel:`銃口`,mag:`弾倉`,stock:`銃床`}[t];c.append($(`span`,{class:`att`,style:{color:s?Eu[s.tier].color:`#4a5670`},title:s?s.desc+` (クリックで取り外し)`:`空き`,onClick:()=>{s&&Md(n,i,t)?(e.audio.ui(`click`),a()):s&&(e.audio.ui(`error`),e.hud?.toast(`所持品がいっぱいです`,`warn`))}},`${l}: ${s?s.name:`—`}`))}s.append(c,$(`div`,{style:{marginTop:`6px`}},$(`button`,{class:`btn small`,onClick:()=>{n.slot=i,n.switchT=o.stats.switchTime,a()}},`持ち替え`),$(`button`,{class:`btn small danger`,style:{marginLeft:`6px`},onClick:()=>{Pd(n,i,t),a()}},`捨てる`))),r.append(s)}o.append($(`div`,{class:`sub`},`CONSUMABLES`));let c=$(`div`,{class:`slotbox`});Object.keys(Du).forEach(r=>{let i=Du[r];c.append($(`div`,{class:`invrow`},$(`span`,{style:{color:i.color}},`${i.name} ×${n.inv.heals[r]} / ${Ku(n.inv,r)}`),$(`span`,{},$(`button`,{class:`btn small`,disabled:n.canHeal(r)?null:``,onClick:()=>{n.startHeal(r,t)&&e.toggleInventory(!1)}},`使う`),$(`button`,{class:`btn small ghost`,onClick:()=>{Id(n,r,t),a()}},`捨`))))}),o.append(c,$(`div`,{class:`sub`},`AMMO`));let l=$(`div`,{class:`slotbox`});Object.keys(Su).forEach(e=>{l.append($(`div`,{class:`invrow`},$(`span`,{style:{color:Su[e].color}},`${Su[e].name}  ${n.inv.ammo[e]} / ${Gu(n.inv,e)}`),$(`button`,{class:`btn small ghost`,onClick:()=>{Fd(n,e,t),a()}},`捨`)))}),o.append(l),s.append($(`div`,{class:`sub`},`ATTACHMENTS (${n.inv.spare.length}/${qu(n.inv)})`));let u=$(`div`,{class:`slotbox`});n.inv.spare.length||u.append($(`div`,{class:`dim`},`予備はありません`)),n.inv.spare.forEach((r,i)=>{let o=Vu[r],s=$(`div`,{class:`invrow`},$(`span`,{style:{color:Eu[o.tier].color},title:o.desc},o.name)),c=$(`span`);for(let t=0;t<2;t++){let o=n.weapons[t];o&&Yu(o,r)!==`incompatible`&&c.append($(`button`,{class:`btn small`,title:`${o.def.name}に装着`,onClick:()=>{jd(n,i,t)&&(e.audio.ui(`confirm`),a())}},`W${t+1}へ`))}c.append($(`button`,{class:`btn small ghost`,onClick:()=>{Nd(n,i,t),a()}},`捨`)),s.append(c),u.append(s)}),s.append(u,$(`div`,{class:`sub`},`EQUIPMENT`)),s.append($(`div`,{class:`slotbox`},$(`div`,{class:`invrow`},$(`span`,{},`アーマー`),$(`span`,{style:{color:Eu[Math.max(1,n.inv.armor)].color}},`${ku[n.inv.armor]} (${Ou[n.inv.armor]})`)),$(`div`,{class:`invrow`},$(`span`,{},`ヘルメット`),$(`span`,{},`${ju[n.inv.helmet]} (頭部ダメ -${Au[n.inv.helmet]*100}%)`)),$(`div`,{class:`invrow`},$(`span`,{},`バックパック`),$(`span`,{},Mu[n.inv.pack]))));let d=$(`div`,{class:`slotbox`},$(`div`,{class:`t`},`HERO`),$(`div`,{},`${n.hero.name} — ${n.hero.role}`),$(`div`,{class:`dim`,style:{fontSize:`12px`}},`パッシブ: ${n.hero.passive.name} — ${n.hero.passive.desc}`));s.append(d),i.append($(`div`,{class:`invcols`},r,o,s))};a();let o=``,s=()=>JSON.stringify([n.inv,n.weapons.map(e=>e&&[e.def.id,e.mag,e.att]),n.slot]);o=s();let c=setInterval(()=>{if(!r.isConnected){clearInterval(c);return}let e=s();e!==o&&(o=e,a())},300);return r.append($(`div`,{class:`head`,style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`}},$(`h2`,{class:`h2`},`インベントリ`),$(`button`,{class:`btn small`,onClick:()=>e.toggleInventory(!1)},`閉じる [${Wl(e.settings.bindings.inventory)}]`)),i),r}function Lp(e){let t=$(`div`,{class:`screen`});t.style.pointerEvents=`none`;let n=e.save,r=e.capsulePreview,i=null,a=!1,o=!1,s=$(`div`,{id:`cap-flash`,style:{position:`absolute`,inset:`0`,background:`#fff`,opacity:`0`,pointerEvents:`none`,transition:`opacity .1s`}}),c=$(`div`,{style:{position:`absolute`,left:`28px`,right:`28px`,top:`20px`,display:`flex`,justifyContent:`space-between`,alignItems:`center`,pointerEvents:`auto`}}),l=$(`div`,{class:`cap-ui`}),u=$(`div`,{class:`revealed`});t.append(s,c,u,l);let d=$(`button`,{class:`btn`,onClick:()=>{e.capsule.busy||e.leaveCapsule()}},`◀ ロビーへ  [Esc]`),f=$(`div`,{class:`panel row`,style:{gap:`20px`}}),p=()=>{fp(c),fp(f);let t=n.data;f.append($(`span`,{},`所持カプセル `,$(`b`,{style:{color:`var(--amber)`,fontSize:`22px`}},String(t.capsules))),$(`span`,{},`エコーダスト `,$(`b`,{style:{color:`var(--cyan)`}},`${t.dust}`),$(`span`,{class:`dim`},` / 100で交換`)),$(`button`,{class:`btn small`,disabled:t.dust>=100?null:``,onClick:()=>{n.exchangeDust()&&(e.audio.ui(`confirm`),p(),b())}},`ダスト → カプセル`),$(`span`,{class:`dim`,style:{fontSize:`12px`}},`天井まであと${Math.max(0,25-t.pity)}個 (レジェンド保証)`)),c.append(d,f)},m=t=>{a=!0,o=!1,e.capsule.prepare(t,{onBurst:t=>{e.audio.charge(!1),e.audio.capsuleBurst(t)},onReveal:(n,r,i)=>{e.audio.reveal(i),h(r,i,n,t.length)},onDone:()=>{o=!0,i&&n.markRevealed(),b(),p(),g(t)}})},h=(e,t,n,r)=>{u.innerHTML=``,u.append($(`div`,{style:{color:Eu[t].color,fontSize:`28px`,fontWeight:`700`,letterSpacing:`.2em`}},Eu[t].name),$(`div`,{},`${n+1} / ${r}  ${e.name}`))},g=e=>{u.innerHTML=``,u.append($(`div`,{style:{fontSize:`22px`,letterSpacing:`.2em`}},r?`演出確認 完了 (保存されません)`:`獲得しました!`),$(`div`,{class:`dim`,style:{fontSize:`13px`}},e.map(e=>`${$l[e.id].name}${e.dup?`(重複→+${e.dust}ダスト)`:` NEW`}`).join(` ／ `)))},_=$(`button`,{class:`btn primary holdbtn`},$(`div`,{class:`fill`,id:`cap-fill`}),$(`span`,{style:{position:`relative`}},`長押しで開封`)),v=()=>{e.capHold=!1},y=t=>{if(t.preventDefault(),e.audio.unlock(),!(e.capsule.busy||o)){if(!a){if(r){let e=tu(new Kl(Date.now()),{pityCounter:0,fixed:r.rarities});m(e.items.map(e=>({id:e,dup:!1,dust:0})))}else{if(n.data.capsules<=0){e.audio.ui(`error`);return}let t=n.openCapsule();if(!t)return;i=t,p(),m(t.items)}}e.capHold=!0}};_.addEventListener(`pointerdown`,y),window.addEventListener(`pointerup`,v),_.addEventListener(`keydown`,e=>{(e.code===`Space`||e.code===`Enter`)&&y(e)}),_.addEventListener(`keyup`,e=>{(e.code===`Space`||e.code===`Enter`)&&v()}),_.addEventListener(`mouseleave`,()=>{e.capsule.busy||v()});let b=()=>{fp(l);let t=n.data;if(o){l.append($(`div`,{class:`row`},!r&&t.capsules>0?$(`button`,{class:`btn primary`,style:{fontSize:`18px`,padding:`14px 30px`},onClick:()=>{e.capHold=!1,e.openCapsuleScreen()}},`もう一度開ける (残り${t.capsules})`):null,r?$(`button`,{class:`btn`,onClick:()=>{e.capHold=!1,e.openCapsulePreview(r.rarities)}},`もう一度再生`):null,$(`button`,{class:`btn`,onClick:()=>e.leaveCapsule()},`ロビーへ戻る`)));return}if(e.capsule.phase===`reveal`||e.capsule.phase===`burst`){l.append($(`button`,{class:`btn small ghost`,onClick:()=>e.capsule.skip()},`スキップ`));return}let i=!(!n.data.lastOpen||n.data.lastOpen.revealed),s=r||t.capsules>0||i;_.classList.toggle(`disabled`,!s),_.lastElementChild.textContent=s?i&&!a?`長押しで続きを開封`:`長押しで開封`:`カプセルがありません`,r&&l.append($(`div`,{class:`tag`,style:{color:`var(--amber)`}},`演出確認モード (${r.rarities.map(e=>Eu[e].name).join(` / `)}) — 保存されません`)),i&&l.append($(`div`,{class:`tag`,style:{color:`var(--green)`}},`前回の未確認の報酬があります (すでに所持品へ反映済み)`)),l.append(_,$(`div`,{class:`dim`,style:{fontSize:`12px`}},`開封の途中で閉じても、報酬は失われず二重にも付与されません`))};p(),b(),!r&&n.data.lastOpen&&!n.data.lastOpen.revealed?(i=n.data.lastOpen,m(i.items)):e.capsule.prepare([],{});let x=setInterval(()=>{t.isConnected?o||e.capsule.phase!==`reveal`&&e.capsule.phase!==`burst`||l.querySelector(`.ghost`)||b():(clearInterval(x),window.removeEventListener(`pointerup`,v))},250);return t}var Rp=class{app;el=$(`div`,{id:`dev`,class:`hidden`});infoEl=$(`pre`,{style:{margin:`0`,fontSize:`11px`,color:`#9f9`,whiteSpace:`pre-wrap`}});open=!1;constructor(e){this.app=e,document.body.append(this.el),this.render()}toggle(){this.open=!this.open,this.el.classList.toggle(`hidden`,!this.open),this.open&&(this.render(),document.activeElement?.blur())}onScreenChange(){this.open&&this.render()}tickInfo(e){this.open&&(this.infoEl.textContent=e)}render(){let e=this.app;fp(this.el);let t=e=>this.el.append($(`h3`,{},e)),n=(e,t)=>$(`button`,{class:`btn small`,onClick:t},e),r=(...e)=>this.el.append($(`div`,{},...e));this.el.append($(`div`,{style:{color:`var(--amber)`,fontWeight:`700`,letterSpacing:`.15em`}},"DEV MENU  (` で閉じる)"),this.infoEl);let i=e.screen===`match`&&!!e.match;t(`移動`),r(n(`ロビーへ`,()=>{i?e.leaveMatch():e.transition(()=>e.showLobby())}),n(`射撃訓練場`,()=>{e.startMatch(!0)}),n(`試合開始`,()=>{e.startMatch(!1)})),t(`乱数シード`);let a=$(`input`,{type:`number`,placeholder:`シード`,value:e.fixedSeed===null?``:String(e.fixedSeed)});r(a,n(`固定`,()=>{let t=parseInt(a.value,10);e.fixedSeed=isFinite(t)?t>>>0:null,this.render()}),n(`解除`,()=>{e.fixedSeed=null,this.render()}),$(`span`,{class:`dim`},e.fixedSeed===null?` 毎回ランダム`:` 固定中: ${e.fixedSeed}`)),r(n(`このシードで試合開始`,()=>{let t=parseInt(a.value,10);e.startMatch(!1,{seed:isFinite(t)?t>>>0:void 0})})),i&&r($(`span`,{class:`dim`},`現在の試合シード: ${e.match.cfg.seed}`)),t(`キャラクター`);let o=$(`select`);for(let t of ql){let n=$(`option`,{value:t.id},`${t.name} (${t.role})`);(i?e.match.player.heroId:e.save.data.profile.hero)===t.id&&n.setAttribute(`selected`,``),o.append(n)}r(o,n(`切替`,()=>{if(i){let t=e.match.player;t.setHero(o.value),t.cd=[0,0],e.view?.refreshSkin(t),e.hud?.toast(`キャラ切替: ${t.hero.name}`,``)}else e.save.data.profile.hero=o.value,e.save.save(),e.lobbyRefresh()})),t(`武器 / 装備 (試合中)`);let s=$(`select`);for(let e of wu)s.append($(`option`,{value:e.id},`${e.name} (${e.clsName})`));let c=$(`input`,{type:`checkbox`});r(s,$(`label`,{},c,`全アタッチ`)),r(n(`呼び出し`,()=>{if(!i)return;let t=e.match.player,n=wu.find(e=>e.id===s.value),r={};if(c.checked)for(let e of n.slots){let t=Bu.filter(t=>t.slot===e&&Hu(n,t)).sort((e,t)=>t.tier-e.tier)[0];t&&(r[e]=t.id)}let a=new Ju(n.id,r);t.weapons[t.slot]=a,t.inv.ammo[n.ammo]=200,t.switchT=a.stats.switchTime}),n(`弾薬/回復MAX`,()=>{if(!i)return;let t=e.match.player;t.inv.pack=3,t.inv.ammo={light:270,heavy:210,shell:75,sniper:60,energy:190},t.inv.heals={patch:9,kit:3,cell:9,battery:3},t.inv.armor=4,t.inv.helmet=4,t.shield=t.shieldMax,t.hp=t.maxHp}),n(`CT解除`,()=>{i&&(e.match.player.cd=[0,0])}));let l=$(`input`,{type:`checkbox`});l.checked=e.godMode,l.addEventListener(`change`,()=>{e.godMode=l.checked}),r($(`label`,{},l,`無敵`)),t(`報酬カプセル`),r(n(`+1個`,()=>{e.save.grantCapsules(1),e.hud?.toast(`カプセル +1`,`good`)}),n(`+10個`,()=>{e.save.grantCapsules(10)}),n(`ダスト+100`,()=>{e.save.data.dust+=100,e.save.save()})),r($(`span`,{class:`dim`},`演出確認(固定結果・保存なし):`)),r(...[1,2,3,4].map(t=>n([`コモン`,`レア`,`エピック`,`レジェンド`][t-1],()=>{this.open&&this.toggle(),e.openCapsulePreview(t===1?[1,1,1]:t===2?[1,1,2]:t===3?[1,2,3]:[2,3,4])}))),r(n(`通常開封へ`,()=>{this.open&&this.toggle(),e.openCapsuleScreen()})),t(`撮影`);let u=$(`input`,{type:`checkbox`});u.checked=e.hud?.visible??!0,u.addEventListener(`change`,()=>{e.hud?.setVisible(u.checked)});let d=$(`input`,{type:`checkbox`});d.checked=e.showFps,d.addEventListener(`change`,()=>{e.showFps=d.checked});let f=$(`input`,{type:`checkbox`});f.checked=e.freeCam,f.addEventListener(`change`,()=>{e.setFreeCam(f.checked),f.checked&&(this.toggle(),e.input.requestLock())}),r($(`label`,{},u,`HUD表示 `),$(`label`,{},d,` FPS/負荷表示 `)),r($(`label`,{},f,`フリーカメラ (WASD/Space/Ctrl/Shift)`)),r($(`span`,{},`時間帯: `),...[`day`,`dusk`,`night`].map(t=>n({day:`昼`,dusk:`夕`,night:`夜`}[t],()=>{e.timeOfDay=t,e.view?.setTime(t)})));let p=$(`select`);for(let t of[.1,.25,.5,1,2]){let n=$(`option`,{value:String(t)},`${t}x`);e.timeScale===t&&n.setAttribute(`selected`,``),p.append(n)}p.addEventListener(`change`,()=>{e.timeScale=parseFloat(p.value)});let m=$(`input`,{type:`checkbox`});if(m.checked=e.freeze,m.addEventListener(`change`,()=>{e.freeze=m.checked}),r($(`span`,{},`時間倍率 `),p,$(`label`,{},m,` 停止`)),i){t(`試合操作`);let i=e.match,a=$(`select`);for(let e of i.map.pois)a.append($(`option`,{value:e.id},e.name));r(a,n(`テレポート`,()=>{let e=i.map.pois.find(e=>e.id===a.value),t=i.player;t.phase===`ship`&&i.jumpFromShip(t),t.phase=`ground`,t.x=e.x,t.z=e.z,t.y=i.world.heightAt(e.x,e.z)+3,t.vx=t.vy=t.vz=0})),r(n(`即着地`,()=>{let e=i.player;e.phase!==`ground`&&(e.phase===`ship`&&i.jumpFromShip(e),e.y=i.world.heightAt(e.x,e.z)+1,e.phase=`ground`,e.vy=0)}),n(`ゾーン次へ`,()=>{i.zone&&(i.zone.timer=.01)}),n(`AI全員撃破`,()=>{for(let e of i.actors)e.team!==0&&e.state!==`dead`&&i.combat.kill(e,i.player,{source:`dev`,head:!1})})),r(n(`敵を目の前に召喚`,()=>{let e=i.actors.find(e=>e.team!==0&&e.state===`alive`);e&&(e.phase=e.phase===`ship`?`ground`:e.phase,e.x=i.player.x-Math.sin(i.player.yaw)*20,e.z=i.player.z-Math.cos(i.player.yaw)*20,e.y=i.world.heightAt(e.x,e.z)+1,e.vy=0)}))}t(`状態`),r($(`span`,{class:`dim`},"`: 開閉 / F11: 全画面 / AIとの対戦のみ(オンライン無し)"))}};function zp(e,t,n){return e+(t-e)*n}new class{canvas=document.getElementById(`gl`);uiRoot=document.getElementById(`ui`);renderer;save=new su(localStorage);settings;input;audio=new yu;music=new bu(this.audio);lobby=new ap;capsule=new cp;screen=`title`;match=null;view=null;hud=null;screenEl=null;overlay=null;wipe=$(`div`,{id:`wipe`});lockHint=$(`div`,{class:`press hidden`,style:{position:`absolute`,left:`50%`,transform:`translateX(-50%)`,top:`78%`,fontSize:`16px`,padding:`8px 22px`,pointerEvents:`none`,zIndex:`5`}},`画面をクリックして操作を開始 (マウスをロック)`);lockHintT=0;envTex;paused=!1;invOpen=!1;mapOpen=!1;invEl=null;mapEl=null;defeatEl=null;dev;capHold=!1;capsulePreview=null;recorded=!1;fixedSeed=null;timeOfDay=`day`;showFps=!1;fpsText=``;godMode=!1;freeze=!1;timeScale=1;freeCam=!1;dropTarget=null;last=performance.now();acc=0;frames=0;fpsT=0;fps=0;frameMs=0;worstMs=0;offs=[];mouseDX=0;mouseDY=0;resultShown=!1;expectUnlock=!1;matchStartAt=0;lobbyHover={x:0,y:0};endTimer=null;w=window.innerWidth;hgt=window.innerHeight;lastToggleT=0;lastAbilityReady=[!1,!1];lowFpsT=0;cpuSim=0;cpuView=0;cpuHud=0;cpuRender=0;constructor(){this.settings=this.save.data.settings,this.renderer=new jl({canvas:this.canvas,antialias:!0,powerPreference:`high-performance`}),this.renderer.outputColorSpace=ze,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1;let e=new Ho(this.renderer);this.envTex=e.fromScene(new Ml,.04).texture,e.dispose();for(let e of[this.lobby.scene,this.capsule.scene])e.environment=this.envTex,e.environmentIntensity=.7;this.renderer.autoClear=!0,this.renderer.info.autoReset=!1,this.input=new Gl(this.canvas,this.settings),this.input.onPause=()=>this.onEscape(),this.input.onDevKey=()=>this.dev.toggle(),this.input.onLockChange=e=>{e||this.screen!==`match`||this.expectUnlock||this.paused||this.invOpen||this.mapOpen||this.resultShown||this.setPaused(!0),this.expectUnlock=!1},this.uiRoot.append(this.lockHint,this.wipe),this.dev=new Rp(this),window.addEventListener(`resize`,()=>this.resize()),window.addEventListener(`blur`,()=>{this.screen===`match`&&!this.paused&&!this.resultShown&&this.setPaused(!0),this.input.clear(),this.capHold=!1}),window.addEventListener(`mousemove`,e=>{this.lobbyHover.x=e.clientX/window.innerWidth*2-1,this.lobbyHover.y=-(e.clientY/window.innerHeight*2-1)}),this.uiRoot.addEventListener(`mouseover`,e=>{e.target.closest?.(`.btn:not(:disabled), .card, .item`)&&(this.audio.unlock(),this.audio.ui(`hover`))}),this.uiRoot.addEventListener(`click`,e=>{e.target.closest?.(`.btn:not(:disabled), .card, .item`)&&(this.audio.unlock(),this.audio.ui(`click`))},!0),window.addEventListener(`keydown`,e=>{this.audio.unlock(),this.music.tryResume(),(e.code===`ArrowLeft`||e.code===`ArrowRight`)&&this.onArrow(e.code===`ArrowRight`?1:-1)}),window.addEventListener(`pointerdown`,()=>{this.audio.unlock(),this.music.tryResume()},{once:!1}),this.applySettings(),this.resize(),this.lobbyRefresh(),window.__echo=this}applySettings(){let e=this.settings;this.input.settings=e,this.audio.setVolumes(e.master,e.sfx,e.bgm),this.resize(),this.view&&this.view.applySettings();let t=e.shadows;this.renderer.shadowMap.enabled=t,this.renderer.shadowMap.needsUpdate=!0}commitSettings(){this.settings=Hl(this.settings),this.save.data.settings=this.settings,this.save.save(),this.applySettings()}resize(){this.w=window.innerWidth,this.hgt=window.innerHeight;let e=Math.min(window.devicePixelRatio||1,2)*this.settings.resScale;this.renderer.setPixelRatio(Math.max(.4,e)),this.renderer.setSize(this.w,this.hgt,!1),this.view?.vm.resize(this.w/this.hgt)}async transition(e){this.audio.ui(`swoosh`),this.wipe.classList.remove(`run`),this.wipe.offsetWidth,this.wipe.classList.add(`run`),await new Promise(e=>setTimeout(e,300)),e(),await new Promise(e=>setTimeout(e,340)),this.wipe.classList.remove(`run`)}setScreenEl(e){this.screenEl?.remove(),this.screenEl=e,e&&this.uiRoot.insertBefore(e,this.wipe)}closeOverlay(){this.overlay?.remove(),this.overlay=null,this.lobby.setFocus(`center`)}setOverlay(e,t=!1){this.overlay?.remove(),this.overlay=e,this.uiRoot.insertBefore(e,this.wipe),this.lobby.setFocus(t?`left`:`center`)}showTitle(){this.screen=`title`,this.input.enabled=!1,this.lockHint.classList.add(`hidden`),this.music.play(`lobby`),this.setScreenEl(Dp(this))}lobbyRefresh(){let e=this.save.data.profile,t=this.squadMates();this.lobby.setSquad(e.hero,t,e.skins[e.hero]??``,e.skins)}squadMates(){let e=this.save.data.profile,t=ql.map(e=>e.id).filter(t=>t!==e.hero);return new Kl(this.save.data.stats.matches*7+3).shuffle(t),t.slice(0,2)}showLobby(e=!1){this.screen=`lobby`,this.input.enabled=!1,this.input.exitLock(),this.closeOverlay(),this.lobbyRefresh(),this.music.play(`lobby`),this.setScreenEl(kp(this))}startMatch(e,t={}){let n=this.save.data.profile,r=t.seed??this.fixedSeed??(Date.now()^this.save.data.seedCounter++*0x9e3779b1)>>>0,i={...n.skins},a={mode:e?`training`:`royale`,players:t.players??n.players,difficulty:t.difficulty??n.difficulty,seed:r,heroId:t.heroId??n.hero,playerName:n.name,skins:i,allyHeroes:this.squadMates(),dropTarget:null};this.save.save(),this.disposeMatch(),this.transition(()=>{this.buildMatch(a)})}buildMatch(e){this.closeOverlay(),this.setScreenEl(null),this.match=new hf(e),this.view=new rp(this.match,this.settings),this.view.scene.environment=this.envTex,this.view.scene.environmentIntensity=.45,this.view.vm.scene.environment=this.envTex,this.view.vm.scene.environmentIntensity=.8,this.view.setTime(this.timeOfDay);let t=this.save.data.profile.tracer;this.view.tracerColorOverride=t&&$l[t]?.colors?$l[t].colors[0]:``,this.hud=new Sp(()=>this.hudHost(),(e,t)=>this.hudSound(e,t)),this.uiRoot.insertBefore(this.hud.root,this.wipe),this.screen=`match`,this.paused=!1,this.invOpen=!1,this.mapOpen=!1,this.resultShown=!1,this.recorded=!1,this.dropTarget=null,this.freeCam=!1,this.input.enabled=!0,this.input.requestLock(),this.matchStartAt=performance.now(),this.bindMatchAudio(this.match),this.music.play(`match`),this.resize(),this.match.bus.on(`matchEnd`,()=>this.onMatchEnd()),this.match.bus.on(`teamOut`,e=>{e.team===0&&this.onPlayerOut()}),this.match.training?this.hud.toast(`射撃訓練場: 武器を拾って自由に試そう`,``):this.hud.toast(`降下ルートが決定 — マップで降下地点を決めよう`,``)}hudHost(){return{match:this.match,view:this.view,settings:this.settings,w:this.w,h:this.hgt,showFps:this.showFps,fpsText:this.fpsText,dropTarget:this.dropTarget}}hudSound(e,t){let n=this.audio,r=t;switch(e){case`hit`:n.hitMarker(!!r?.head,!!r?.shieldBreak,!!r?.kill);break;case`damageTaken`:n.damageTaken(!!r?.shield,!!r?.big);break;case`shieldBreakSelf`:n.shieldBreakSelf();break;case`down`:n.down(!0);break;case`revive`:n.revive();break;case`zoneShrink`:n.zoneShrink();break;case`zoneWarn`:n.zoneWarn();break;case`abilityReady`:n.abilityReady()}}disposeMatch(){this.hud?.dispose(),this.hud=null,this.lockHint.classList.add(`hidden`),this.lockHintT=0,this.view?.dispose(),this.view=null,this.match=null,this.defeatEl?.remove(),this.defeatEl=null,this.invEl?.remove(),this.invEl=null,this.mapEl?.remove(),this.mapEl=null,this.offs.forEach(e=>e()),this.offs=[],this.audio.wind(0),this.audio.charge(!1),this.endTimer&&=(clearTimeout(this.endTimer),null)}leaveMatch(){this.input.exitLock(),this.transition(()=>{this.disposeMatch(),this.dev.onScreenChange(),this.showLobby(!0)})}onPlayerOut(){let e=this.match;e&&!this.resultShown&&(this.setNotDefeatYet(),this.endTimer&&clearTimeout(this.endTimer),this.endTimer=window.setTimeout(()=>{this.match&&e===this.match&&!this.resultShown&&(this.expectUnlock=!0,this.input.exitLock(),this.input.enabled=!1,this.defeatEl=Pp(this),this.uiRoot.insertBefore(this.defeatEl,this.wipe))},2500))}setNotDefeatYet(){this.hud?.toast(`チームが全滅した…`,`warn`)}continueSpectate(){this.defeatEl?.remove(),this.defeatEl=null,this.input.enabled=!0,this.input.requestLock()}onMatchEnd(){let e=this.match;e&&(e.winnerTeam===0&&this.hud?.toast(`ビクトリー!`,`good`),this.endTimer&&clearTimeout(this.endTimer),this.endTimer=window.setTimeout(()=>{this.match===e&&this.showResult()},e.winnerTeam===0?3200:1200))}showResult(){let e=this.match;if(!e||this.resultShown||!e.result)return;this.resultShown=!0,this.defeatEl?.remove(),this.defeatEl=null,this.input.enabled=!1,this.expectUnlock=!0,this.input.exitLock();let t={capsules:0,xp:0,levelUps:0};if(!this.recorded&&!e.training){this.recorded=!0;let n=e.result,r={at:Date.now(),hero:n.heroId,place:n.place,teams:n.teams,kills:n.kills,damage:n.damage,win:n.win,duration:n.duration,mode:`${e.cfg.players}人`};t=this.save.recordMatch(r)}this.hud?.setVisible(!1),this.music.play(`result`),this.setScreenEl(Fp(this,e.result,t)),this.screen=`result`}forceResult(){let e=this.match;e&&e.result&&this.showResult()}resultToLobby(){this.transition(()=>{this.disposeMatch(),this.dev.onScreenChange(),this.showLobby(!0)})}onEscape(){if(this.screen===`match`&&!this.resultShown){if(this.invOpen){this.toggleInventory(!1);return}if(this.mapOpen){this.toggleMap(!1);return}this.setPaused(!this.paused)}else(this.screen===`lobby`||this.screen===`capsule`)&&(this.overlay?(this.closeOverlay(),this.audio.ui(`back`)):this.screen===`capsule`&&!this.capsule.busy&&this.leaveCapsule())}onArrow(e){this.screen===`match`&&this.match&&this.match.player.state===`dead`&&this.match.spectateCycle(e)}setPaused(e){this.screen!==`match`||this.resultShown||(this.paused=e,this.input.enabled=!e&&!this.invOpen&&!this.mapOpen,e?(this.expectUnlock=!0,this.input.exitLock(),this.input.clear(),this.overlay?.remove(),this.overlay=Np(this),this.uiRoot.insertBefore(this.overlay,this.wipe)):(this.overlay?.remove(),this.overlay=null,this.input.enabled=!0,this.input.requestLock()))}toggleInventory(e){!this.match||this.paused||this.mapOpen||(e??=!this.invOpen,e!==this.invOpen&&(this.invOpen=e,this.input.uiKeys=this.invOpen||this.mapOpen,e?(this.expectUnlock=!0,this.input.exitLock(),this.input.enabled=!1,this.input.clear(),this.invEl=Ip(this),this.uiRoot.insertBefore(this.invEl,this.wipe)):(this.invEl?.remove(),this.invEl=null,this.input.enabled=!0,this.input.requestLock())))}toggleMap(e){if(!(!this.match||this.paused||this.invOpen)&&(e??=!this.mapOpen,e!==this.mapOpen)){if(this.mapOpen=e,this.input.uiKeys=this.invOpen||this.mapOpen,e){this.expectUnlock=!0,this.input.exitLock(),this.input.enabled=!1,this.input.clear();let e=this.match,t=$(`canvas`,{width:900,height:900}),n=e.player.phase===`ship`?`クリックで降下目標を設定 (着地までガイド表示)`:`クリックでその地点にピンを打つ`;this.mapEl=$(`div`,{class:`hud-abs bigmap screen`},$(`div`,{class:`h2`},`マップ`),t,$(`div`,{class:`dim`},`${n} ／ [${this.settings.bindings.map}] で閉じる`)),this.mapEl.style.pointerEvents=`auto`,t.addEventListener(`click`,n=>{let r=bp(t,n);e.player.phase===`ship`||e.player.phase===`dive`||e.player.phase===`chute`?(this.dropTarget=r,e.setDropTarget(r.x,r.z),this.hud?.toast(`着地目標を設定`,`good`),this.audio.ping(`go`)):(e.addPing(e.player,`go`,r.x,e.world.heightAt(r.x,r.z)+1,r.z),this.audio.ping(`go`))}),this.uiRoot.insertBefore(this.mapEl,this.wipe);let r=()=>{this.mapOpen&&this.match&&(yp(t,this.match,this.match.player,{dropTarget:this.dropTarget,showShip:!0}),requestAnimationFrame(r))};r()}else this.mapEl?.remove(),this.mapEl=null,this.input.enabled=!0,this.input.requestLock()}}buildCmd(e){let t=cd(),n=this.input,r=this.settings;if(!n.enabled||!this.match)return t;let i=this.match.player;if(t.moveZ=+!!n.isDown(`forward`)-!!n.isDown(`back`),t.moveX=+!!n.isDown(`right`)-!!n.isDown(`left`),t.jump=n.isDown(`jump`),t.crouch=n.isDown(`crouch`),t.sprint=n.isDown(`sprint`),t.fire=n.isDown(`fire`),t.ads=n.isDown(`ads`),t.interact=n.isDown(`interact`),e){t.jumpPressed=n.pressed(`jump`),t.crouchPressed=n.pressed(`crouch`),t.firePressed=n.pressed(`fire`),t.reload=n.pressed(`reload`),t.interactPressed=n.pressed(`interact`),n.pressed(`weapon1`)?t.slot=0:n.pressed(`weapon2`)&&(t.slot=1),n.wheel!==0&&(t.slot=1-i.slot),t.ability=n.pressed(`ability`),t.ultimate=n.pressed(`ultimate`),n.pressed(`autoHeal`)?t.heal=`auto`:n.pressed(`heal1`)?t.heal=`patch`:n.pressed(`heal2`)?t.heal=`kit`:n.pressed(`heal3`)?t.heal=`cell`:n.pressed(`heal4`)&&(t.heal=`battery`);let e=i.adsT>.1?r.adsSens*(Math.tan(this.view.fovNow*lu/2)/Math.tan(r.fov*lu/2)):1,a=.0022*r.mouseSens*zp(1,e,i.adsT);t.dyaw=-this.mouseDX*a,t.dpitch=-this.mouseDY*a*(r.invertY?-1:1)}return i.phase===`ship`&&t.jump&&this.match.playerJump(),t}bindMatchAudio(e){let t=this.audio,n=(t,n)=>this.offs.push(e.bus.on(t,n)),r=t=>t.id===(this.view?.viewActor.id??e.player.id),i=(e,t=1)=>r(e)?{}:{pos:{x:e.x,y:e.y+t,z:e.z}};n(`gunshot`,e=>{let n=e.weapon.stats.tracerDim;t.gunshot(e.weapon.def,{...i(e.actor,1.5),silenced:n,vol:r(e.actor)?1:1.2})}),n(`reload`,e=>t.reload(i(e.actor),e.dur,e.empty)),n(`dry`,e=>t.dry(i(e.actor))),n(`switch`,e=>t.switchWeapon(i(e.actor))),n(`footstep`,e=>t.footstep(i(e.actor,0),e.loud)),n(`jump`,e=>t.jump(i(e.actor))),n(`land`,e=>t.land(i(e.actor,0),e.hard)),n(`slide`,e=>t.slide(i(e.actor))),n(`healStart`,e=>{r(e.actor)&&t.heal(!1)}),n(`healDone`,e=>{r(e.actor)&&t.heal(!0)}),n(`pickup`,n=>{n.actor===e.player&&t.pickup(n.item.tier)}),n(`binOpen`,e=>t.binOpen({pos:{x:e.bin.spawn.x,y:e.bin.spawn.y,z:e.bin.spawn.z}})),n(`ability`,e=>t.ability(e.def.id,i(e.actor))),n(`explosion`,e=>t.explosion({pos:{x:e.x,y:e.y,z:e.z}})),n(`launch`,e=>t.ability(`pad`,{pos:{x:e.dep.x,y:e.dep.y,z:e.dep.z}})),n(`down`,e=>{r(e.victim)||t.down(!1)}),n(`ping`,n=>{n.ping.team===e.player.team&&t.ping(n.ping.kind)}),n(`kill`,n=>{n.attacker===e.player&&n.victim.team!==e.player.team&&t.hitMarker(n.head,!1,!0)}),n(`jump_ship`,n=>{n.actor===e.player&&t.ui(`swoosh`)})}openCapsuleScreen(){this.transition(()=>{this.closeOverlay(),this.screen=`capsule`,this.capsulePreview=null,this.setScreenEl(Lp(this))})}openCapsulePreview(e){this.screen===`match`&&(this.input.exitLock(),this.disposeMatch()),this.transition(()=>{this.capsulePreview={rarities:e},this.screen=`capsule`,this.input.enabled=!1,this.setScreenEl(Lp(this))})}leaveCapsule(){this.capHold=!1,this.audio.charge(!1),this.transition(()=>{this.capsulePreview=null,this.showLobby()})}start(){this.showTitle();let e=t=>{requestAnimationFrame(e);let n=Math.min(.1,(t-this.last)/1e3);if(this.last=t,this.frameMs=n*1e3,this.worstMs=Math.max(this.worstMs*.995,this.frameMs),this.frames++,this.fpsT+=n,this.fpsT>=.5){this.fps=this.frames/this.fpsT,this.frames=0,this.fpsT=0;let e=this.renderer.info,t=performance.memory;this.fpsText=`FPS ${this.fps.toFixed(0)}  (${this.frameMs.toFixed(1)}ms, worst ${this.worstMs.toFixed(0)}ms)
calls ${e.render.calls}  tris ${(e.render.triangles/1e3).toFixed(0)}k
geo ${e.memory.geometries} tex ${e.memory.textures}${t?`
JS ${(t.usedJSHeapSize/1048576).toFixed(0)}MB`:``}
res ${this.renderer.getPixelRatio().toFixed(2)}x  ${this.canvas.width}x${this.canvas.height}
CPU sim ${this.cpuSim.toFixed(1)} view ${this.cpuView.toFixed(1)} submit ${this.cpuRender.toFixed(1)} hud ${this.cpuHud.toFixed(1)} ms`,this.dev.tickInfo(this.fpsText)}this.frame(n)};requestAnimationFrame(e)}frame(e){let t=this.renderer;t.info.reset(),t.autoClear=!0;let n=this.w/this.hgt,r=e*this.timeScale;if(this.screen===`title`||this.screen===`lobby`||this.screen===`result`)this.lobby.setMouse(this.lobbyHover.x,this.lobbyHover.y),this.lobby.update(e,n),t.render(this.lobby.scene,this.lobby.camera),this.audio.setListener({x:0,y:1.5,z:6},0,0,-1);else if(this.screen===`capsule`)this.capsule.update(e,n),t.render(this.capsule.scene,this.capsule.camera),this.capsuleFrame(e);else if(this.screen===`match`&&this.match&&this.view){let n=this.match,i=performance.now();if(!this.paused&&!this.freeze){this.acc+=r;let e=0,t=!0;for(;this.acc>=1/60&&e<5;){this.acc-=1/60,e++;let r=this.buildCmd(t);this.freeCam,n.setPlayerCmd(this.freeCam?cd():r),t&&!this.freeCam&&this.handleUiKeys(n),this.godMode&&(n.player.hp=n.player.maxHp,n.player.state===`down`&&(n.player.state=`alive`,n.player.hp=n.player.maxHp)),n.update(1/60),t=!1}this.acc>.1&&(this.acc=0)}else this.input.enabled;this.updateFreeCam(e);let a=performance.now(),o=this.view.update(e,this.mouseDX,this.mouseDY,this.w,this.hgt);this.mouseDX=this.mouseDY=0;let s=performance.now();this.view.render(t);let c=performance.now();this.hud?.update(e);let l=performance.now(),u=.05;this.cpuSim+=(a-i-this.cpuSim)*u,this.cpuView+=(s-a-this.cpuView)*u,this.cpuRender+=(c-s-this.cpuRender)*u,this.cpuHud+=(l-c-this.cpuHud)*u;let d=new U(0,0,-1).applyEuler(this.view.camera.rotation);this.audio.setListener({x:o.pos.x,y:o.pos.y,z:o.pos.z},d.x,d.y,d.z);let f=this.view.viewActor;this.audio.wind(f.phase===`dive`?uu(-f.vy/60,.1,1):f.phase===`chute`?.15:f.phase===`ship`?.1:0),this.music.setTension(uu((n.player.status.reveal>0?.3:0)+(n.time-n.player.lastHitT<6?.6:0)+(n.zone?.state===`shrink`?.3:0),0,1)),n.state===`ended`&&n.winnerTeam===0&&this.resultShown,n.training||!n.result||this.resultShown||this.defeatEl||n.state!==`ended`||n.winnerTeam===0||this.endTimer||this.onMatchEnd();let p=this.input.enabled&&!this.input.locked&&!this.paused&&!this.freeCam;this.lockHintT=p?this.lockHintT+e:0,this.lockHint.classList.toggle(`hidden`,this.lockHintT<1.2),this.lastToggleT,this.lastAbilityReady,this.lowFpsT}this.input.endFrame()}handleUiKeys(e){let t=this.input;t.pressed(`inventory`)?this.toggleInventory():t.pressed(`map`)&&this.toggleMap(),t.pressed(`ping`)&&e.player.state!==`dead`&&e.playerPing(),this.mouseDX+=t.mouseDX,this.mouseDY+=t.mouseDY}pumpMouse(){this.mouseDX+=0}capsuleFrame(e){let t=this.capsule.hold(this.capHold&&!this.capsule.busy&&this.capsule.phase!==`done`,e);this.audio.charge(this.capsule.phase===`charging`&&this.capHold);let n=document.getElementById(`cap-fill`);n&&(n.style.width=(t*100).toFixed(0)+`%`);let r=document.getElementById(`cap-flash`);r&&(r.style.opacity=String(Math.min(.9,this.capsule.flashAmount)))}setFreeCam(e){if(this.view&&this.match&&(this.freeCam=e,this.view.freeCam=e,e)){let e=this.view.camera;this.view.freeCamPos.copy(e.position),this.view.freeYaw=this.match.player.yaw,this.view.freePitch=this.match.player.pitch}}updateFreeCam(e){if(!this.freeCam||!this.view)return;let t=this.input,n=this.view;n.freeYaw-=t.mouseDX*.0022,n.freePitch=uu(n.freePitch-t.mouseDY*.0022,-1.55,1.55);let r=(t.isDown(`sprint`)?40:10)*e,i=-Math.sin(n.freeYaw)*Math.cos(n.freePitch),a=Math.sin(n.freePitch),o=-Math.cos(n.freeYaw)*Math.cos(n.freePitch),s=Math.cos(n.freeYaw),c=-Math.sin(n.freeYaw),l=+!!t.isDown(`forward`)-!!t.isDown(`back`),u=+!!t.isDown(`right`)-!!t.isDown(`left`);n.freeCamPos.x+=(i*l+s*u)*r,n.freeCamPos.y+=(a*l+ +!!t.isDown(`jump`)-+!!t.isDown(`crouch`))*r,n.freeCamPos.z+=(o*l+c*u)*r}}().start();