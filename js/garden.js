(()=>{var Em=0,nf=1,Sm=2;var Ap=1,bm=2,Ei=3,ni=0,ln=1,Rt=2,$i=0,or=1,_o=2,sf=3,rf=4,mu=5,bi=100,wm=101,Tm=102,Am=103,Rm=104,Cm=200,gu=201,Im=202,Pm=203,$l=204,vo=205,Lm=206,Dm=207,Nm=208,Um=209,Fm=210,Om=211,Bm=212,Hm=213,zm=214,Jl=0,jl=1,Ql=2,ur=3,eh=4,th=5,nh=6,ih=7,_c=0,km=1,Vm=2,Ji=0,Gm=1,Wm=2,Xm=3,qm=4,Ym=5,Zm=6,Km=7,of="attached",$m="detached",Rp=300,dr=301,fr=302,sh=303,rh=304,vc=306,ii=1e3,Ti=1001,yo=1002,hn=1003,xu=1004;var sr=1005;var Ft=1006,fo=1007;var yn=1008;var Ci=1009,Cp=1010,Ip=1011,Mo=1012,_u=1013,ys=1014,Zn=1015,Do=1016,vu=1017,yu=1018,pr=1020,Pp=35902,Lp=1021,Dp=1022,Un=1023,Np=1024,Up=1025,ar=1026,mr=1027,Mu=1028,Eu=1029,Fp=1030,Su=1031;var bu=1033,Oa=33776,Ba=33777,Ha=33778,za=33779,oh=35840,ah=35841,ch=35842,lh=35843,hh=36196,uh=37492,dh=37496,fh=37808,ph=37809,mh=37810,gh=37811,xh=37812,_h=37813,vh=37814,yh=37815,Mh=37816,Eh=37817,Sh=37818,bh=37819,wh=37820,Th=37821,ka=36492,Ah=36494,Rh=36495,Op=36283,Ch=36284,Ih=36285,Ph=36286;var gr=2300,xr=2301,fl=2302,af=2400,cf=2401,lf=2402,Jm=2500;var Bp=0,yc=1,No=2,jm=3200,Qm=3201;var Mc=0,eg=1,Zi="",dt="srgb",dn="srgb-linear",Ec="linear",xt="srgb";var Hs=7680;var hf=519,tg=512,ng=513,ig=514,Hp=515,sg=516,rg=517,og=518,ag=519,Lh=35044,zp=35048;var uf="300 es",Ai=2e3,Va=2001,ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],df=1234567,cr=Math.PI/180,_r=180/Math.PI;function Kn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[s&255]+an[s>>8&255]+an[s>>16&255]+an[s>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function Ut(s,e,t){return Math.max(e,Math.min(t,s))}function wu(s,e){return(s%e+e)%e}function cg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function lg(s,e,t){return s!==e?(t-s)/(e-s):0}function po(s,e,t){return(1-t)*s+t*e}function hg(s,e,t,n){return po(s,e,1-Math.exp(-t*n))}function ug(s,e=1){return e-Math.abs(wu(s,e*2)-e)}function dg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function fg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function pg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function mg(s,e){return s+Math.random()*(e-s)}function gg(s){return s*(.5-Math.random())}function xg(s){s!==void 0&&(df=s);let e=df+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _g(s){return s*cr}function vg(s){return s*_r}function yg(s){return(s&s-1)===0&&s!==0}function Mg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Eg(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Sg(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*m,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*m,a*l);break;case"ZYZ":s.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Yn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function gt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Sc={DEG2RAD:cr,RAD2DEG:_r,generateUUID:Kn,clamp:Ut,euclideanModulo:wu,mapLinear:cg,inverseLerp:lg,lerp:po,damp:hg,pingpong:ug,smoothstep:dg,smootherstep:fg,randInt:pg,randFloat:mg,randFloatSpread:gg,seededRandom:xg,degToRad:_g,radToDeg:vg,isPowerOfTwo:yg,ceilPowerOfTwo:Mg,floorPowerOfTwo:Eg,setQuaternionFromProperEuler:Sg,normalize:gt,denormalize:Yn},le=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=i[0],g=i[3],p=i[6],_=i[1],y=i[4],v=i[7],A=i[2],b=i[5],T=i[8];return r[0]=o*x+a*_+c*A,r[3]=o*g+a*y+c*b,r[6]=o*p+a*v+c*T,r[1]=l*x+h*_+u*A,r[4]=l*g+h*y+u*b,r[7]=l*p+h*v+u*T,r[2]=d*x+f*_+m*A,r[5]=d*g+f*y+m*b,r[8]=d*p+f*v+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(pl.makeScale(e,t)),this}rotate(e){return this.premultiply(pl.makeRotation(-e)),this}translate(e,t){return this.premultiply(pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pl=new ke;function kp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Eo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function bg(){let s=Eo("canvas");return s.style.display="block",s}var ff={};function ho(s){s in ff||(ff[s]=!0,console.warn(s))}function wg(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Tg(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ag(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Qe={enabled:!0,workingColorSpace:dn,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===xt&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===xt&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?Ec:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ri(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function lr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var pf=[.64,.33,.3,.6,.15,.06],mf=[.2126,.7152,.0722],gf=[.3127,.329],xf=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_f=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qe.define({[dn]:{primaries:pf,whitePoint:gf,transfer:Ec,toXYZ:xf,fromXYZ:_f,luminanceCoefficients:mf,workingColorSpaceConfig:{unpackColorSpace:dt},outputColorSpaceConfig:{drawingBufferColorSpace:dt}},[dt]:{primaries:pf,whitePoint:gf,transfer:xt,toXYZ:xf,fromXYZ:_f,luminanceCoefficients:mf,outputColorSpaceConfig:{drawingBufferColorSpace:dt}}});var zs,Dh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{zs===void 0&&(zs=Eo("canvas")),zs.width=e.width,zs.height=e.height;let n=zs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=zs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Eo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ri(t[n]/255)*255):t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rg=0,Ga=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Kn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ml(i[o].image)):r.push(ml(i[o]))}else r=ml(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function ml(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Dh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cg=0,Yt=class s extends ji{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Ti,i=Ti,r=Ft,o=yn,a=Un,c=Ci,l=s.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Kn(),this.name="",this.source=new Ga(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ii:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ii:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Rp;Yt.DEFAULT_ANISOTROPY=1;var $e=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(f+1)/2,A=(p+1)/2,b=(h+d)/4,T=(u+x)/4,S=(m+g)/4;return y>v&&y>A?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=b/n,r=T/n):v>A?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=b/i,r=S/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=T/r,i=S/r),this.set(n,i,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nh=class extends ji{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new $e(0,0,e,t),this.scissorTest=!1,this.viewport=new $e(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Yt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ga(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends Nh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Wa=class extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uh=class extends Yt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Je=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let g=1-a,p=c*d+l*f+h*m+u*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let A=Math.sqrt(y),b=Math.atan2(A,p*_);g=Math.sin(g*b)/A,a=Math.sin(a*b)/A}let v=a*_;if(c=c*g+d*v,l=l*g+f*v,h=h*g+m*v,u=u*g+x*v,g===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-a*f,e[t+2]=l*m+h*f+a*d-c*u,e[t+3]=h*m-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gl.copy(this).projectOnVector(e),this.sub(gl)}reflect(e){return this.sub(gl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gl=new w,vf=new Je,zt=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),na.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(e.matrixWorld),this.union(na)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qr),ia.subVectors(this.max,Qr),ks.subVectors(e.a,Qr),Vs.subVectors(e.b,Qr),Gs.subVectors(e.c,Qr),Vi.subVectors(Vs,ks),Gi.subVectors(Gs,Vs),ds.subVectors(ks,Gs);let t=[0,-Vi.z,Vi.y,0,-Gi.z,Gi.y,0,-ds.z,ds.y,Vi.z,0,-Vi.x,Gi.z,0,-Gi.x,ds.z,0,-ds.x,-Vi.y,Vi.x,0,-Gi.y,Gi.x,0,-ds.y,ds.x,0];return!xl(t,ks,Vs,Gs,ia)||(t=[1,0,0,0,1,0,0,0,1],!xl(t,ks,Vs,Gs,ia))?!1:(sa.crossVectors(Vi,Gi),t=[sa.x,sa.y,sa.z],xl(t,ks,Vs,Gs,ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},gi=[new w,new w,new w,new w,new w,new w,new w,new w],Wn=new w,na=new zt,ks=new w,Vs=new w,Gs=new w,Vi=new w,Gi=new w,ds=new w,Qr=new w,ia=new w,sa=new w,fs=new w;function xl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){fs.fromArray(s,r);let a=i.x*Math.abs(fs.x)+i.y*Math.abs(fs.y)+i.z*Math.abs(fs.z),c=e.dot(fs),l=t.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ig=new zt,eo=new w,_l=new w,Qt=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ig.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;eo.subVectors(e,this.center);let t=eo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(eo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(eo.copy(e.center).add(_l)),this.expandByPoint(eo.copy(e.center).sub(_l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},xi=new w,vl=new w,ra=new w,Wi=new w,yl=new w,oa=new w,Ml=new w,vr=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){vl.copy(e).add(t).multiplyScalar(.5),ra.copy(t).sub(e).normalize(),Wi.copy(this.origin).sub(vl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ra),a=Wi.dot(this.direction),c=-Wi.dot(ra),l=Wi.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(vl).addScaledVector(ra,d),f}intersectSphere(e,t){xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),i=xi.dot(xi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,i,r){yl.subVectors(t,e),oa.subVectors(n,e),Ml.crossVectors(yl,oa);let o=this.direction.dot(Ml),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wi.subVectors(this.origin,e);let c=a*this.direction.dot(oa.crossVectors(Wi,oa));if(c<0)return null;let l=a*this.direction.dot(yl.cross(Wi));if(l<0||c+l>o)return null;let h=-a*Wi.dot(Ml);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,d,f,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,d,f,m,x,g)}set(e,t,n,i,r,o,a,c,l,h,u,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ws.setFromMatrixColumn(e,0).length(),r=1/Ws.setFromMatrixColumn(e,1).length(),o=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pg,e,Lg)}lookAt(e,t,n){let i=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),Xi.crossVectors(n,An),Xi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Xi.crossVectors(n,An)),Xi.normalize(),aa.crossVectors(An,Xi),i[0]=Xi.x,i[4]=aa.x,i[8]=An.x,i[1]=Xi.y,i[5]=aa.y,i[9]=An.y,i[2]=Xi.z,i[6]=aa.z,i[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],_=n[3],y=n[7],v=n[11],A=n[15],b=i[0],T=i[4],S=i[8],M=i[12],E=i[1],P=i[5],N=i[9],D=i[13],I=i[2],F=i[6],U=i[10],G=i[14],B=i[3],j=i[7],ee=i[11],se=i[15];return r[0]=o*b+a*E+c*I+l*B,r[4]=o*T+a*P+c*F+l*j,r[8]=o*S+a*N+c*U+l*ee,r[12]=o*M+a*D+c*G+l*se,r[1]=h*b+u*E+d*I+f*B,r[5]=h*T+u*P+d*F+f*j,r[9]=h*S+u*N+d*U+f*ee,r[13]=h*M+u*D+d*G+f*se,r[2]=m*b+x*E+g*I+p*B,r[6]=m*T+x*P+g*F+p*j,r[10]=m*S+x*N+g*U+p*ee,r[14]=m*M+x*D+g*G+p*se,r[3]=_*b+y*E+v*I+A*B,r[7]=_*T+y*P+v*F+A*j,r[11]=_*S+y*N+v*U+A*ee,r[15]=_*M+y*D+v*G+A*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+g*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*d+i*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],_=u*g*l-x*d*l+x*c*f-a*g*f-u*c*p+a*d*p,y=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,v=h*x*l-m*u*l+m*a*f-o*x*f-h*a*p+o*u*p,A=m*u*c-h*x*c-m*a*d+o*x*d+h*a*g-o*u*g,b=t*_+n*y+i*v+r*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return e[0]=_*T,e[1]=(x*d*r-u*g*r-x*i*f+n*g*f+u*i*p-n*d*p)*T,e[2]=(a*g*r-x*c*r+x*i*l-n*g*l-a*i*p+n*c*p)*T,e[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*T,e[4]=y*T,e[5]=(h*g*r-m*d*r+m*i*f-t*g*f-h*i*p+t*d*p)*T,e[6]=(m*c*r-o*g*r-m*i*l+t*g*l+o*i*p-t*c*p)*T,e[7]=(o*d*r-h*c*r+h*i*l-t*d*l-o*i*f+t*c*f)*T,e[8]=v*T,e[9]=(m*u*r-h*x*r-m*n*f+t*x*f+h*n*p-t*u*p)*T,e[10]=(o*x*r-m*a*r+m*n*l-t*x*l-o*n*p+t*a*p)*T,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*T,e[12]=A*T,e[13]=(h*x*i-m*u*i+m*n*d-t*x*d-h*n*g+t*u*g)*T,e[14]=(m*a*i-o*x*i-m*n*c+t*x*c+o*n*g-t*a*g)*T,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*d+t*a*d)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,x=o*h,g=o*u,p=a*u,_=c*l,y=c*h,v=c*u,A=n.x,b=n.y,T=n.z;return i[0]=(1-(x+p))*A,i[1]=(f+v)*A,i[2]=(m-y)*A,i[3]=0,i[4]=(f-v)*b,i[5]=(1-(d+p))*b,i[6]=(g+_)*b,i[7]=0,i[8]=(m+y)*T,i[9]=(g-_)*T,i[10]=(1-(d+x))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Ws.set(i[0],i[1],i[2]).length(),o=Ws.set(i[4],i[5],i[6]).length(),a=Ws.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Xn.copy(this);let l=1/r,h=1/o,u=1/a;return Xn.elements[0]*=l,Xn.elements[1]*=l,Xn.elements[2]*=l,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,t.setFromRotationMatrix(Xn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Ai){let c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,m;if(a===Ai)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Va)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Ai){let c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(o-r),d=(t+e)*l,f=(n+i)*h,m,x;if(a===Ai)m=(o+r)*u,x=-2*u;else if(a===Va)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ws=new w,Xn=new ge,Pg=new w(0,0,0),Lg=new w(1,1,1),Xi=new w,aa=new w,An=new w,yf=new ge,Mf=new Je,Pt=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mf.setFromEuler(this),this.setFromQuaternion(Mf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pt.DEFAULT_ORDER="XYZ";var Xa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dg=0,Ef=new w,Xs=new Je,_i=new ge,ca=new w,to=new w,Ng=new w,Ug=new Je,Sf=new w(1,0,0),bf=new w(0,1,0),wf=new w(0,0,1),Tf={type:"added"},Fg={type:"removed"},qs={type:"childadded",child:null},El={type:"childremoved",child:null},_t=class s extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new w,t=new Pt,n=new Je,i=new w(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ge},normalMatrix:{value:new ke}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(Sf,e)}rotateY(e){return this.rotateOnAxis(bf,e)}rotateZ(e){return this.rotateOnAxis(wf,e)}translateOnAxis(e,t){return Ef.copy(e).applyQuaternion(this.quaternion),this.position.add(Ef.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sf,e)}translateY(e){return this.translateOnAxis(bf,e)}translateZ(e){return this.translateOnAxis(wf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ca.copy(e):ca.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(to,ca,this.up):_i.lookAt(ca,to,this.up),this.quaternion.setFromRotationMatrix(_i),i&&(_i.extractRotation(i.matrixWorld),Xs.setFromRotationMatrix(_i),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tf),qs.child=e,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fg),El.child=e,this.dispatchEvent(El),El.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tf),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,e,Ng),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,Ug,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};_t.DEFAULT_UP=new w(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qn=new w,vi=new w,Sl=new w,yi=new w,Ys=new w,Zs=new w,Af=new w,bl=new w,wl=new w,Tl=new w,Al=new $e,Rl=new $e,Cl=new $e,wi=class s{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),qn.subVectors(e,t),i.cross(qn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){qn.subVectors(i,t),vi.subVectors(n,t),Sl.subVectors(e,t);let o=qn.dot(qn),a=qn.dot(vi),c=qn.dot(Sl),l=vi.dot(vi),h=vi.dot(Sl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,yi.x),c.addScaledVector(o,yi.y),c.addScaledVector(a,yi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Al.setScalar(0),Rl.setScalar(0),Cl.setScalar(0),Al.fromBufferAttribute(e,t),Rl.fromBufferAttribute(e,n),Cl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Al,r.x),o.addScaledVector(Rl,r.y),o.addScaledVector(Cl,r.z),o}static isFrontFacing(e,t,n,i){return qn.subVectors(n,t),vi.subVectors(e,t),qn.cross(vi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),qn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Ys.subVectors(i,n),Zs.subVectors(r,n),bl.subVectors(e,n);let c=Ys.dot(bl),l=Zs.dot(bl);if(c<=0&&l<=0)return t.copy(n);wl.subVectors(e,i);let h=Ys.dot(wl),u=Zs.dot(wl);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Ys,o);Tl.subVectors(e,r);let f=Ys.dot(Tl),m=Zs.dot(Tl);if(m>=0&&f<=m)return t.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Zs,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Af.subVectors(r,i),a=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(Af,a);let p=1/(g+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Ys,o).addScaledVector(Zs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},la={h:0,s:0,l:0};function Il(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Qe.workingColorSpace){if(e=wu(e,1),t=Ut(t,0,1),n=Ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Il(o,r,e+1/3),this.g=Il(o,r,e),this.b=Il(o,r,e-1/3)}return Qe.toWorkingColorSpace(this,i),this}setStyle(e,t=dt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){let n=Vp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return Qe.fromWorkingColorSpace(cn.copy(this),e),Math.round(Ut(cn.r*255,0,255))*65536+Math.round(Ut(cn.g*255,0,255))*256+Math.round(Ut(cn.b*255,0,255))}getHexString(e=dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace(cn.copy(this),t);let n=cn.r,i=cn.g,r=cn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=dt){Qe.fromWorkingColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,i=cn.b;return e!==dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(la);let n=po(qi.h,la.h,t),i=po(qi.s,la.s,t),r=po(qi.l,la.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new ae;ae.NAMES=Vp;var Og=0,un=class extends ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=Kn(),this.name="",this.blending=or,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$l,this.blendDst=vo,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==or&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$l&&(n.blendSrc=this.blendSrc),this.blendDst!==vo&&(n.blendDst=this.blendDst),this.blendEquation!==bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ur&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},gn=class extends un{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pt,this.combine=_c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Nt=new w,ha=new le,Ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lh,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lh&&(e.usage=this.usage),e}};var qa=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ya=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ie=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},Bg=0,Nn=new ge,Pl=new _t,Ks=new w,Rn=new zt,no=new zt,Xt=new w,rt=class s extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kp(e)?Ya:qa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return Pl.lookAt(e),Pl.updateMatrix(),this.applyMatrix4(Pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ie(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];no.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(Rn.min,no.min),Rn.expandByPoint(Xt),Xt.addVectors(Rn.max,no.max),Rn.expandByPoint(Xt)):(Rn.expandByPoint(no.min),Rn.expandByPoint(no.max))}Rn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Xt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Xt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Xt.fromBufferAttribute(a,l),c&&(Ks.fromBufferAttribute(e,l),Xt.add(Ks)),i=Math.max(i,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let S=0;S<n.count;S++)a[S]=new w,c[S]=new w;let l=new w,h=new w,u=new w,d=new le,f=new le,m=new le,x=new w,g=new w;function p(S,M,E){l.fromBufferAttribute(n,S),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,E),d.fromBufferAttribute(r,S),f.fromBufferAttribute(r,M),m.fromBufferAttribute(r,E),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(P),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(P),a[S].add(x),a[M].add(x),a[E].add(x),c[S].add(g),c[M].add(g),c[E].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let S=0,M=_.length;S<M;++S){let E=_[S],P=E.start,N=E.count;for(let D=P,I=P+N;D<I;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let y=new w,v=new w,A=new w,b=new w;function T(S){A.fromBufferAttribute(i,S),b.copy(A);let M=a[S];y.copy(M),y.sub(A.multiplyScalar(A.dot(M))).normalize(),v.crossVectors(b,M);let P=v.dot(c[S])<0?-1:1;o.setXYZW(S,y.x,y.y,y.z,P)}for(let S=0,M=_.length;S<M;++S){let E=_[S],P=E.start,N=E.count;for(let D=P,I=P+N;D<I;D+=3)T(e.getX(D+0)),T(e.getX(D+1)),T(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new w,r=new w,o=new w,a=new w,c=new w,l=new w,h=new w,u=new w;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new Ct(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rf=new ge,ps=new vr,ua=new Qt,Cf=new w,da=new w,fa=new w,pa=new w,Ll=new w,ma=new w,If=new w,ga=new w,Ke=class extends _t{constructor(e=new rt,t=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){ma.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Ll.fromBufferAttribute(u,e),o?ma.addScaledVector(Ll,h):ma.addScaledVector(Ll.sub(t),h))}t.add(ma)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(r),ps.copy(e.ray).recast(e.near),!(ua.containsPoint(ps.origin)===!1&&(ps.intersectSphere(ua,Cf)===null||ps.origin.distanceToSquared(Cf)>(e.far-e.near)**2))&&(Rf.copy(r).invert(),ps.copy(e.ray).applyMatrix4(Rf),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,A=y;v<A;v+=3){let b=a.getX(v),T=a.getX(v+1),S=a.getX(v+2);i=xa(this,p,e,n,l,h,u,b,T,S),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);i=xa(this,o,e,n,l,h,u,_,y,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,A=y;v<A;v+=3){let b=v,T=v+1,S=v+2;i=xa(this,p,e,n,l,h,u,b,T,S),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let _=g,y=g+1,v=g+2;i=xa(this,o,e,n,l,h,u,_,y,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Hg(s,e,t,n,i,r,o,a){let c;if(e.side===ln?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===ni,a),c===null)return null;ga.copy(a),ga.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(ga);return l<t.near||l>t.far?null:{distance:l,point:ga.clone(),object:s}}function xa(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,da),s.getVertexPosition(c,fa),s.getVertexPosition(l,pa);let h=Hg(s,e,t,n,da,fa,pa,If);if(h){let u=new w;wi.getBarycoord(If,da,fa,pa,u),i&&(h.uv=wi.getInterpolatedAttribute(i,a,c,l,u,new le)),r&&(h.uv1=wi.getInterpolatedAttribute(r,a,c,l,u,new le)),o&&(h.normal=wi.getInterpolatedAttribute(o,a,c,l,u,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new w,materialIndex:0};wi.getNormal(da,fa,pa,d.normal),h.face=d,h.barycoord=u}return h}var si=class s extends rt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(u,2));function m(x,g,p,_,y,v,A,b,T,S,M){let E=v/T,P=A/S,N=v/2,D=A/2,I=b/2,F=T+1,U=S+1,G=0,B=0,j=new w;for(let ee=0;ee<U;ee++){let se=ee*P-D;for(let Me=0;Me<F;Me++){let Ee=Me*E-N;j[x]=Ee*_,j[g]=se*y,j[p]=I,l.push(j.x,j.y,j.z),j[x]=0,j[g]=0,j[p]=b>0?1:-1,h.push(j.x,j.y,j.z),u.push(Me/T),u.push(1-ee/S),G+=1}}for(let ee=0;ee<S;ee++)for(let se=0;se<T;se++){let Me=d+se+F*ee,Ee=d+se+F*(ee+1),Y=d+(se+1)+F*(ee+1),ne=d+(se+1)+F*ee;c.push(Me,Ee,ne),c.push(Ee,Y,ne),B+=6}a.addGroup(f,B,M),f+=B,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function yr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function pn(s){let e={};for(let t=0;t<s.length;t++){let n=yr(s[t]);for(let i in n)e[i]=n[i]}return e}function zg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Gp(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var bc={clone:yr,merge:pn},kg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kt=class extends un{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kg,this.fragmentShader=Vg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yr(e.uniforms),this.uniformsGroups=zg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Za=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Ai}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new w,Pf=new le,Lf=new le,Ht=class extends Za{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,Pf,Lf),t.subVectors(Lf,Pf)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$s=-90,Js=1,Fh=class extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ht($s,Js,e,t);i.layers=this.layers,this.add(i);let r=new Ht($s,Js,e,t);r.layers=this.layers,this.add(r);let o=new Ht($s,Js,e,t);o.layers=this.layers,this.add(o);let a=new Ht($s,Js,e,t);a.layers=this.layers,this.add(a);let c=new Ht($s,Js,e,t);c.layers=this.layers,this.add(c);let l=new Ht($s,Js,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Va)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ka=class extends Yt{constructor(e,t,n,i,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:dr,super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Oh=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ka(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ft}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new si(5,5,5),r=new kt({name:"CubemapFromEquirect",uniforms:yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:$i});r.uniforms.tEquirect.value=t;let o=new Ke(i,r),a=t.minFilter;return t.minFilter===yn&&(t.minFilter=Ft),new Fh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Dl=new w,Gg=new w,Wg=new ke,Si=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Dl.subVectors(n,t).cross(Gg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Dl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wg.getNormalMatrix(e),i=this.coplanarPoint(Dl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new Qt,_a=new w,So=class{constructor(e=new Si,t=new Si,n=new Si,i=new Si,r=new Si,o=new Si){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ai){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],m=i[9],x=i[10],g=i[11],p=i[12],_=i[13],y=i[14],v=i[15];if(n[0].setComponents(c-r,d-l,g-f,v-p).normalize(),n[1].setComponents(c+r,d+l,g+f,v+p).normalize(),n[2].setComponents(c+o,d+h,g+m,v+_).normalize(),n[3].setComponents(c-o,d-h,g-m,v-_).normalize(),n[4].setComponents(c-a,d-u,g-x,v-y).normalize(),t===Ai)n[5].setComponents(c+a,d+u,g+x,v+y).normalize();else if(t===Va)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){return ms.center.set(0,0,0),ms.radius=.7071067811865476,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(_a.x=i.normal.x>0?e.max.x:e.min.x,_a.y=i.normal.y>0?e.max.y:e.min.y,_a.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(_a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Wp(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Xg(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Mn=class s extends rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let _=p*d-o;for(let y=0;y<l;y++){let v=y*u-r;m.push(v,-_,0),x.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let y=_+l*p,v=_+l*(p+1),A=_+1+l*(p+1),b=_+1+l*p;f.push(y,v,b),f.push(v,A,b)}this.setIndex(f),this.setAttribute("position",new Ie(m,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},qg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yg=`#ifdef USE_ALPHAHASH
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
#endif`,Zg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$g=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jg=`#ifdef USE_AOMAP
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
#endif`,Qg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ex=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,tx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ix=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rx=`#ifdef USE_IRIDESCENCE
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
#endif`,ox=`#ifdef USE_BUMPMAP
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
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ux=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,px=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,mx=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,gx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xx=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,_x=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ex="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,wx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ix=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Px=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dx=`#ifdef USE_GRADIENTMAP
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
}`,Nx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ox=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Bx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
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
#endif`,Hx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Wx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Xx=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,qx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Yx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$x=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t1=`#if defined( USE_POINTS_UV )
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
#endif`,n1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,o1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a1=`#ifdef USE_MORPHTARGETS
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
#endif`,c1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,h1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,u1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,p1=`#ifdef USE_NORMALMAP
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
#endif`,m1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,M1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,R1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,I1=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,P1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L1=`#ifdef USE_SKINNING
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
#endif`,D1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N1=`#ifdef USE_SKINNING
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
#endif`,U1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H1=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,z1=`#ifdef USE_TRANSMISSION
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
#endif`,k1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,X1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q1=`uniform sampler2D t2D;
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
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J1=`#include <common>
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
}`,j1=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Q1=`#define DISTANCE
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
}`,e_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i_=`uniform float scale;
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
}`,s_=`uniform vec3 diffuse;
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
}`,r_=`#include <common>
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
}`,o_=`uniform vec3 diffuse;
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
}`,a_=`#define LAMBERT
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
}`,c_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,l_=`#define MATCAP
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
}`,h_=`#define MATCAP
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
}`,u_=`#define NORMAL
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
}`,d_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,f_=`#define PHONG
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
}`,p_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,m_=`#define STANDARD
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
}`,g_=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,x_=`#define TOON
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
}`,__=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,v_=`uniform float size;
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
}`,y_=`uniform vec3 diffuse;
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
}`,M_=`#include <common>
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
}`,E_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,S_=`uniform float rotation;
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
}`,b_=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:qg,alphahash_pars_fragment:Yg,alphamap_fragment:Zg,alphamap_pars_fragment:Kg,alphatest_fragment:$g,alphatest_pars_fragment:Jg,aomap_fragment:jg,aomap_pars_fragment:Qg,batching_pars_vertex:ex,batching_vertex:tx,begin_vertex:nx,beginnormal_vertex:ix,bsdfs:sx,iridescence_fragment:rx,bumpmap_pars_fragment:ox,clipping_planes_fragment:ax,clipping_planes_pars_fragment:cx,clipping_planes_pars_vertex:lx,clipping_planes_vertex:hx,color_fragment:ux,color_pars_fragment:dx,color_pars_vertex:fx,color_vertex:px,common:mx,cube_uv_reflection_fragment:gx,defaultnormal_vertex:xx,displacementmap_pars_vertex:_x,displacementmap_vertex:vx,emissivemap_fragment:yx,emissivemap_pars_fragment:Mx,colorspace_fragment:Ex,colorspace_pars_fragment:Sx,envmap_fragment:bx,envmap_common_pars_fragment:wx,envmap_pars_fragment:Tx,envmap_pars_vertex:Ax,envmap_physical_pars_fragment:Bx,envmap_vertex:Rx,fog_vertex:Cx,fog_pars_vertex:Ix,fog_fragment:Px,fog_pars_fragment:Lx,gradientmap_pars_fragment:Dx,lightmap_pars_fragment:Nx,lights_lambert_fragment:Ux,lights_lambert_pars_fragment:Fx,lights_pars_begin:Ox,lights_toon_fragment:Hx,lights_toon_pars_fragment:zx,lights_phong_fragment:kx,lights_phong_pars_fragment:Vx,lights_physical_fragment:Gx,lights_physical_pars_fragment:Wx,lights_fragment_begin:Xx,lights_fragment_maps:qx,lights_fragment_end:Yx,logdepthbuf_fragment:Zx,logdepthbuf_pars_fragment:Kx,logdepthbuf_pars_vertex:$x,logdepthbuf_vertex:Jx,map_fragment:jx,map_pars_fragment:Qx,map_particle_fragment:e1,map_particle_pars_fragment:t1,metalnessmap_fragment:n1,metalnessmap_pars_fragment:i1,morphinstance_vertex:s1,morphcolor_vertex:r1,morphnormal_vertex:o1,morphtarget_pars_vertex:a1,morphtarget_vertex:c1,normal_fragment_begin:l1,normal_fragment_maps:h1,normal_pars_fragment:u1,normal_pars_vertex:d1,normal_vertex:f1,normalmap_pars_fragment:p1,clearcoat_normal_fragment_begin:m1,clearcoat_normal_fragment_maps:g1,clearcoat_pars_fragment:x1,iridescence_pars_fragment:_1,opaque_fragment:v1,packing:y1,premultiplied_alpha_fragment:M1,project_vertex:E1,dithering_fragment:S1,dithering_pars_fragment:b1,roughnessmap_fragment:w1,roughnessmap_pars_fragment:T1,shadowmap_pars_fragment:A1,shadowmap_pars_vertex:R1,shadowmap_vertex:C1,shadowmask_pars_fragment:I1,skinbase_vertex:P1,skinning_pars_vertex:L1,skinning_vertex:D1,skinnormal_vertex:N1,specularmap_fragment:U1,specularmap_pars_fragment:F1,tonemapping_fragment:O1,tonemapping_pars_fragment:B1,transmission_fragment:H1,transmission_pars_fragment:z1,uv_pars_fragment:k1,uv_pars_vertex:V1,uv_vertex:G1,worldpos_vertex:W1,background_vert:X1,background_frag:q1,backgroundCube_vert:Y1,backgroundCube_frag:Z1,cube_vert:K1,cube_frag:$1,depth_vert:J1,depth_frag:j1,distanceRGBA_vert:Q1,distanceRGBA_frag:e_,equirect_vert:t_,equirect_frag:n_,linedashed_vert:i_,linedashed_frag:s_,meshbasic_vert:r_,meshbasic_frag:o_,meshlambert_vert:a_,meshlambert_frag:c_,meshmatcap_vert:l_,meshmatcap_frag:h_,meshnormal_vert:u_,meshnormal_frag:d_,meshphong_vert:f_,meshphong_frag:p_,meshphysical_vert:m_,meshphysical_frag:g_,meshtoon_vert:x_,meshtoon_frag:__,points_vert:v_,points_frag:y_,shadow_vert:M_,shadow_frag:E_,sprite_vert:S_,sprite_frag:b_},ce={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},mn={basic:{uniforms:pn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:pn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new ae(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:pn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:pn([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:pn([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new ae(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:pn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:pn([ce.points,ce.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:pn([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:pn([ce.common,ce.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:pn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:pn([ce.sprite,ce.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:pn([ce.common,ce.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:pn([ce.lights,ce.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};mn.physical={uniforms:pn([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var va={r:0,b:0,g:0},gs=new Pt,w_=new ge;function T_(s,e,t,n,i,r,o){let a=new ae(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function x(_){let y=!1,v=m(_);v===null?p(a,c):v&&v.isColor&&(p(v,1),y=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,y){let v=m(y);v&&(v.isCubeTexture||v.mapping===vc)?(h===void 0&&(h=new Ke(new si(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:yr(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),gs.copy(y.backgroundRotation),gs.x*=-1,gs.y*=-1,gs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(w_.makeRotationFromEuler(gs)),h.material.toneMapped=Qe.getTransfer(v.colorSpace)!==xt,(u!==v||d!==v.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ke(new Mn(2,2),new kt({name:"BackgroundMaterial",uniforms:yr(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(v.colorSpace)!==xt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,y){_.getRGB(va,Gp(s)),n.buffers.color.setClear(va.r,va.g,va.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:x,addToRenderList:g}}function A_(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(E,P,N,D,I){let F=!1,U=u(D,N,P);r!==U&&(r=U,l(r.object)),F=f(E,D,N,I),F&&m(E,D,N,I),I!==null&&e.update(I,s.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,v(E,P,N,D),I!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return s.createVertexArray()}function l(E){return s.bindVertexArray(E)}function h(E){return s.deleteVertexArray(E)}function u(E,P,N){let D=N.wireframe===!0,I=n[E.id];I===void 0&&(I={},n[E.id]=I);let F=I[P.id];F===void 0&&(F={},I[P.id]=F);let U=F[D];return U===void 0&&(U=d(c()),F[D]=U),U}function d(E){let P=[],N=[],D=[];for(let I=0;I<t;I++)P[I]=0,N[I]=0,D[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:D,object:E,attributes:{},index:null}}function f(E,P,N,D){let I=r.attributes,F=P.attributes,U=0,G=N.getAttributes();for(let B in G)if(G[B].location>=0){let ee=I[B],se=F[B];if(se===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(se=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(se=E.instanceColor)),ee===void 0||ee.attribute!==se||se&&ee.data!==se.data)return!0;U++}return r.attributesNum!==U||r.index!==D}function m(E,P,N,D){let I={},F=P.attributes,U=0,G=N.getAttributes();for(let B in G)if(G[B].location>=0){let ee=F[B];ee===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(ee=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(ee=E.instanceColor));let se={};se.attribute=ee,ee&&ee.data&&(se.data=ee.data),I[B]=se,U++}r.attributes=I,r.attributesNum=U,r.index=D}function x(){let E=r.newAttributes;for(let P=0,N=E.length;P<N;P++)E[P]=0}function g(E){p(E,0)}function p(E,P){let N=r.newAttributes,D=r.enabledAttributes,I=r.attributeDivisors;N[E]=1,D[E]===0&&(s.enableVertexAttribArray(E),D[E]=1),I[E]!==P&&(s.vertexAttribDivisor(E,P),I[E]=P)}function _(){let E=r.newAttributes,P=r.enabledAttributes;for(let N=0,D=P.length;N<D;N++)P[N]!==E[N]&&(s.disableVertexAttribArray(N),P[N]=0)}function y(E,P,N,D,I,F,U){U===!0?s.vertexAttribIPointer(E,P,N,I,F):s.vertexAttribPointer(E,P,N,D,I,F)}function v(E,P,N,D){x();let I=D.attributes,F=N.getAttributes(),U=P.defaultAttributeValues;for(let G in F){let B=F[G];if(B.location>=0){let j=I[G];if(j===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(j=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(j=E.instanceColor)),j!==void 0){let ee=j.normalized,se=j.itemSize,Me=e.get(j);if(Me===void 0)continue;let Ee=Me.buffer,Y=Me.type,ne=Me.bytesPerElement,xe=Y===s.INT||Y===s.UNSIGNED_INT||j.gpuType===_u;if(j.isInterleavedBufferAttribute){let he=j.data,Ce=he.stride,Ne=j.offset;if(he.isInstancedInterleavedBuffer){for(let Oe=0;Oe<B.locationSize;Oe++)p(B.location+Oe,he.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Oe=0;Oe<B.locationSize;Oe++)g(B.location+Oe);s.bindBuffer(s.ARRAY_BUFFER,Ee);for(let Oe=0;Oe<B.locationSize;Oe++)y(B.location+Oe,se/B.locationSize,Y,ee,Ce*ne,(Ne+se/B.locationSize*Oe)*ne,xe)}else{if(j.isInstancedBufferAttribute){for(let he=0;he<B.locationSize;he++)p(B.location+he,j.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let he=0;he<B.locationSize;he++)g(B.location+he);s.bindBuffer(s.ARRAY_BUFFER,Ee);for(let he=0;he<B.locationSize;he++)y(B.location+he,se/B.locationSize,Y,ee,se*ne,se/B.locationSize*he*ne,xe)}}else if(U!==void 0){let ee=U[G];if(ee!==void 0)switch(ee.length){case 2:s.vertexAttrib2fv(B.location,ee);break;case 3:s.vertexAttrib3fv(B.location,ee);break;case 4:s.vertexAttrib4fv(B.location,ee);break;default:s.vertexAttrib1fv(B.location,ee)}}}}_()}function A(){S();for(let E in n){let P=n[E];for(let N in P){let D=P[N];for(let I in D)h(D[I].object),delete D[I];delete P[N]}delete n[E]}}function b(E){if(n[E.id]===void 0)return;let P=n[E.id];for(let N in P){let D=P[N];for(let I in D)h(D[I].object),delete D[I];delete P[N]}delete n[E.id]}function T(E){for(let P in n){let N=n[P];if(N[E.id]===void 0)continue;let D=N[E.id];for(let I in D)h(D[I].object),delete D[I];delete N[E.id]}}function S(){M(),o=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:S,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function R_(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function C_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Un&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let S=T===Do&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Ci&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Zn&&!S)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:A,maxSamples:b}}function I_(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Si,a=new ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,y=_*4,v=p.clippingState||null;c.value=v,v=h(m,d,y,f);for(let A=0;A!==y;++A)v[A]=t[A];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=f;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function P_(s){let e=new WeakMap;function t(o,a){return a===sh?o.mapping=dr:a===rh&&(o.mapping=fr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===sh||a===rh)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Oh(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ii=class extends Za{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rr=4,Df=[.125,.215,.35,.446,.526,.582],vs=20,Nl=new Ii,Nf=new ae,Ul=null,Fl=0,Ol=0,Bl=!1,_s=(1+Math.sqrt(5))/2,js=1/_s,Uf=[new w(-_s,js,0),new w(_s,js,0),new w(-js,0,_s),new w(js,0,_s),new w(0,_s,-js),new w(0,_s,js),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)],$a=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Ul=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ul,Fl,Ol),this._renderer.xr.enabled=Bl,e.scissorTest=!1,ya(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===dr||e.mapping===fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ul=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ft,minFilter:Ft,generateMipmaps:!1,type:Do,format:Un,colorSpace:dn,depthBuffer:!1},i=Ff(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ff(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=L_(r)),this._blurMaterial=D_(r,e,t)}return i}_compileMaterial(e){let t=new Ke(this._lodPlanes[0],e);this._renderer.compile(t,Nl)}_sceneToCubeUV(e,t,n,i){let a=new Ht(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Nf),h.toneMapping=Ji,h.autoClear=!1;let f=new gn({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),m=new Ke(new si,f),x=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,x=!0):(f.color.copy(Nf),x=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):_===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let y=this._cubeSize;ya(i,_*y,p>2?y:0,y,y),h.setRenderTarget(i),x&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===dr||e.mapping===fr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Of());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ke(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;ya(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Nl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Uf[(i-r-1)%Uf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ke(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*vs-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):vs;g>vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${vs}`);let p=[],_=0;for(let T=0;T<vs;++T){let S=T/x,M=Math.exp(-S*S/2);p.push(M),T===0?_+=M:T<g&&(_+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;let v=this._sizeLods[i],A=3*v*(i>y-rr?i-y+rr:0),b=4*(this._cubeSize-v);ya(t,A,b,3*v,2*v),c.setRenderTarget(t),c.render(u,Nl)}};function L_(s){let e=[],t=[],n=[],i=s,r=s-rr+1+Df.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-rr?c=Df[o-s+rr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*f),y=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let b=0;b<f;b++){let T=b%3*2/3-1,S=b>2?0:-1,M=[T,S,0,T+2/3,S,0,T+2/3,S+1,0,T,S,0,T+2/3,S+1,0,T,S+1,0];_.set(M,x*m*b),y.set(d,g*m*b);let E=[b,b,b,b,b,b];v.set(E,p*m*b)}let A=new rt;A.setAttribute("position",new Ct(_,x)),A.setAttribute("uv",new Ct(y,g)),A.setAttribute("faceIndex",new Ct(v,p)),e.push(A),i>rr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ff(s,e,t){let n=new Fn(s,e,t);return n.texture.mapping=vc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ya(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function D_(s,e,t){let n=new Float32Array(vs),i=new w(0,1,0);return new kt({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Tu(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Of(){return new kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tu(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Bf(){return new kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function Tu(){return`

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
	`}function N_(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===sh||c===rh,h=c===dr||c===fr;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new $a(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new $a(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function U_(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ho("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function F_(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)e.remove(x[g])}d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let m in d)e.update(d[m],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)e.update(x[g],s.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let y=0,v=_.length;y<v;y+=3){let A=_[y+0],b=_[y+1],T=_[y+2];d.push(A,b,b,T,T,A)}}else if(m!==void 0){let _=m.array;x=m.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let A=y+0,b=y+1,T=y+2;d.push(A,b,b,T,T,A)}}else return;let g=new(kp(d)?Ya:qa)(d,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function O_(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*x[_];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function B_(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function H_(s,e,t){let n=new WeakMap,i=new $e;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*A*4*u),T=new Wa(b,v,A,u);T.type=Zn,T.needsUpdate=!0;let S=y*4;for(let E=0;E<u;E++){let P=g[E],N=p[E],D=_[E],I=v*A*4*E;for(let F=0;F<P.count;F++){let U=F*S;f===!0&&(i.fromBufferAttribute(P,F),b[I+U+0]=i.x,b[I+U+1]=i.y,b[I+U+2]=i.z,b[I+U+3]=0),m===!0&&(i.fromBufferAttribute(N,F),b[I+U+4]=i.x,b[I+U+5]=i.y,b[I+U+6]=i.z,b[I+U+7]=0),x===!0&&(i.fromBufferAttribute(D,F),b[I+U+8]=i.x,b[I+U+9]=i.y,b[I+U+10]=i.z,b[I+U+11]=D.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new le(v,A)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function z_(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Ja=class extends Yt{constructor(e,t,n,i,r,o,a,c,l,h=ar){if(h!==ar&&h!==mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ar&&(n=ys),n===void 0&&h===mr&&(n=pr),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:hn,this.minFilter=c!==void 0?c:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Xp=new Yt,Hf=new Ja(1,1),qp=new Wa,Yp=new Uh,Zp=new Ka,zf=[],kf=[],Vf=new Float32Array(16),Gf=new Float32Array(9),Wf=new Float32Array(4);function Ir(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=zf[i];if(r===void 0&&(r=new Float32Array(i),zf[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Vt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Gt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function wc(s,e){let t=kf[e];t===void 0&&(t=new Int32Array(e),kf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function k_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function V_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2fv(this.addr,e),Gt(t,e)}}function G_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;s.uniform3fv(this.addr,e),Gt(t,e)}}function W_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4fv(this.addr,e),Gt(t,e)}}function X_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;Wf.set(n),s.uniformMatrix2fv(this.addr,!1,Wf),Gt(t,n)}}function q_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;Gf.set(n),s.uniformMatrix3fv(this.addr,!1,Gf),Gt(t,n)}}function Y_(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;Vf.set(n),s.uniformMatrix4fv(this.addr,!1,Vf),Gt(t,n)}}function Z_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function K_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2iv(this.addr,e),Gt(t,e)}}function $_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;s.uniform3iv(this.addr,e),Gt(t,e)}}function J_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4iv(this.addr,e),Gt(t,e)}}function j_(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Q_(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2uiv(this.addr,e),Gt(t,e)}}function ev(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;s.uniform3uiv(this.addr,e),Gt(t,e)}}function tv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4uiv(this.addr,e),Gt(t,e)}}function nv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Hf.compareFunction=Hp,r=Hf):r=Xp,t.setTexture2D(e||r,i)}function iv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Yp,i)}function sv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Zp,i)}function rv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||qp,i)}function ov(s){switch(s){case 5126:return k_;case 35664:return V_;case 35665:return G_;case 35666:return W_;case 35674:return X_;case 35675:return q_;case 35676:return Y_;case 5124:case 35670:return Z_;case 35667:case 35671:return K_;case 35668:case 35672:return $_;case 35669:case 35673:return J_;case 5125:return j_;case 36294:return Q_;case 36295:return ev;case 36296:return tv;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return rv}}function av(s,e){s.uniform1fv(this.addr,e)}function cv(s,e){let t=Ir(e,this.size,2);s.uniform2fv(this.addr,t)}function lv(s,e){let t=Ir(e,this.size,3);s.uniform3fv(this.addr,t)}function hv(s,e){let t=Ir(e,this.size,4);s.uniform4fv(this.addr,t)}function uv(s,e){let t=Ir(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function dv(s,e){let t=Ir(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function fv(s,e){let t=Ir(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function pv(s,e){s.uniform1iv(this.addr,e)}function mv(s,e){s.uniform2iv(this.addr,e)}function gv(s,e){s.uniform3iv(this.addr,e)}function xv(s,e){s.uniform4iv(this.addr,e)}function _v(s,e){s.uniform1uiv(this.addr,e)}function vv(s,e){s.uniform2uiv(this.addr,e)}function yv(s,e){s.uniform3uiv(this.addr,e)}function Mv(s,e){s.uniform4uiv(this.addr,e)}function Ev(s,e,t){let n=this.cache,i=e.length,r=wc(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Xp,r[o])}function Sv(s,e,t){let n=this.cache,i=e.length,r=wc(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Yp,r[o])}function bv(s,e,t){let n=this.cache,i=e.length,r=wc(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Zp,r[o])}function wv(s,e,t){let n=this.cache,i=e.length,r=wc(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||qp,r[o])}function Tv(s){switch(s){case 5126:return av;case 35664:return cv;case 35665:return lv;case 35666:return hv;case 35674:return uv;case 35675:return dv;case 35676:return fv;case 5124:case 35670:return pv;case 35667:case 35671:return mv;case 35668:case 35672:return gv;case 35669:case 35673:return xv;case 5125:return _v;case 36294:return vv;case 36295:return yv;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Sv;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return wv}}var Bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ov(t.type)}},Hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tv(t.type)}},zh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Hl=/(\w+)(\])?(\[|\.)?/g;function Xf(s,e){s.seq.push(e),s.map[e.id]=e}function Av(s,e,t){let n=s.name,i=n.length;for(Hl.lastIndex=0;;){let r=Hl.exec(n),o=Hl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Xf(t,l===void 0?new Bh(a,s,e):new Hh(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new zh(a),Xf(t,u)),t=u}}}var hr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Av(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function qf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Rv=37297,Cv=0;function Iv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Yf=new ke;function Pv(s){Qe._getMatrix(Yf,Qe.workingColorSpace,s);let e=`mat3( ${Yf.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(s)){case Ec:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Zf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Iv(s.getShaderSource(e),o)}else return i}function Lv(s,e){let t=Pv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Dv(s,e){let t;switch(e){case Gm:t="Linear";break;case Wm:t="Reinhard";break;case Xm:t="Cineon";break;case qm:t="ACESFilmic";break;case Zm:t="AgX";break;case Km:t="Neutral";break;case Ym:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ma=new w;function Nv(){Qe.getLuminanceCoefficients(Ma);let s=Ma.x.toFixed(4),e=Ma.y.toFixed(4),t=Ma.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function Fv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ov(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function uo(s){return s!==""}function Kf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $f(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bv=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(s){return s.replace(Bv,zv)}var Hv=new Map;function zv(s,e){let t=Ye[e];if(t===void 0){let n=Hv.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return kh(t)}var kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jf(s){return s.replace(kv,Vv)}function Vv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function jf(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Gv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ap?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===bm?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ei&&(e="SHADOWMAP_TYPE_VSM"),e}function Wv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case dr:case fr:e="ENVMAP_TYPE_CUBE";break;case vc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Xv(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===fr&&(e="ENVMAP_MODE_REFRACTION"),e}function qv(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case _c:e="ENVMAP_BLENDING_MULTIPLY";break;case km:e="ENVMAP_BLENDING_MIX";break;case Vm:e="ENVMAP_BLENDING_ADD";break}return e}function Yv(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Zv(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Gv(t),l=Wv(t),h=Xv(t),u=qv(t),d=Yv(t),f=Uv(t),m=Fv(r),x=i.createProgram(),g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(uo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(uo).join(`
`),p.length>0&&(p+=`
`)):(g=[jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),p=[jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Ji?Dv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Lv("linearToOutputTexel",t.outputColorSpace),Nv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(uo).join(`
`)),o=kh(o),o=Kf(o,t),o=$f(o,t),a=kh(a),a=Kf(a,t),a=$f(a,t),o=Jf(o),a=Jf(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===uf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+g+o,v=_+p+a,A=qf(i,i.VERTEX_SHADER,y),b=qf(i,i.FRAGMENT_SHADER,v);i.attachShader(x,A),i.attachShader(x,b),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function T(P){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(x).trim(),D=i.getShaderInfoLog(A).trim(),I=i.getShaderInfoLog(b).trim(),F=!0,U=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,A,b);else{let G=Zf(i,A,"vertex"),B=Zf(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+G+`
`+B)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(D===""||I==="")&&(U=!1);U&&(P.diagnostics={runnable:F,programLog:N,vertexShader:{log:D,prefix:g},fragmentShader:{log:I,prefix:p}})}i.deleteShader(A),i.deleteShader(b),S=new hr(i,x),M=Ov(i,x)}let S;this.getUniforms=function(){return S===void 0&&T(this),S};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(x,Rv)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=b,this}var Kv=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gh(e),t.set(e,n)),n}},Gh=class{constructor(e){this.id=Kv++,this.code=e,this.usedTimes=0}};function $v(s,e,t,n,i,r,o){let a=new Xa,c=new Vh,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,E,P,N,D){let I=N.fog,F=D.geometry,U=M.isMeshStandardMaterial?N.environment:null,G=(M.isMeshStandardMaterial?t:e).get(M.envMap||U),B=G&&G.mapping===vc?G.image.height:null,j=m[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let ee=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,se=ee!==void 0?ee.length:0,Me=0;F.morphAttributes.position!==void 0&&(Me=1),F.morphAttributes.normal!==void 0&&(Me=2),F.morphAttributes.color!==void 0&&(Me=3);let Ee,Y,ne,xe;if(j){let mt=mn[j];Ee=mt.vertexShader,Y=mt.fragmentShader}else Ee=M.vertexShader,Y=M.fragmentShader,c.update(M),ne=c.getVertexShaderID(M),xe=c.getFragmentShaderID(M);let he=s.getRenderTarget(),Ce=s.state.buffers.depth.getReversed(),Ne=D.isInstancedMesh===!0,Oe=D.isBatchedMesh===!0,pt=!!M.map,Ge=!!M.matcap,yt=!!G,H=!!M.aoMap,jt=!!M.lightMap,et=!!M.bumpMap,tt=!!M.normalMap,Ue=!!M.displacementMap,bt=!!M.emissiveMap,Le=!!M.metalnessMap,L=!!M.roughnessMap,R=M.anisotropy>0,V=M.clearcoat>0,$=M.dispersion>0,Q=M.iridescence>0,K=M.sheen>0,Ae=M.transmission>0,de=R&&!!M.anisotropyMap,_e=V&&!!M.clearcoatMap,st=V&&!!M.clearcoatNormalMap,re=V&&!!M.clearcoatRoughnessMap,ve=Q&&!!M.iridescenceMap,Fe=Q&&!!M.iridescenceThicknessMap,Be=K&&!!M.sheenColorMap,ye=K&&!!M.sheenRoughnessMap,nt=!!M.specularMap,qe=!!M.specularColorMap,Mt=!!M.specularIntensityMap,O=Ae&&!!M.transmissionMap,ue=Ae&&!!M.thicknessMap,Z=!!M.gradientMap,J=!!M.alphaMap,me=M.alphaTest>0,fe=!!M.alphaHash,We=!!M.extensions,Lt=Ji;M.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Lt=s.toneMapping);let on={shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:Ee,fragmentShader:Y,defines:M.defines,customVertexShaderID:ne,customFragmentShaderID:xe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Oe,batchingColor:Oe&&D._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&D.instanceColor!==null,instancingMorph:Ne&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:he===null?s.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:dn,alphaToCoverage:!!M.alphaToCoverage,map:pt,matcap:Ge,envMap:yt,envMapMode:yt&&G.mapping,envMapCubeUVHeight:B,aoMap:H,lightMap:jt,bumpMap:et,normalMap:tt,displacementMap:d&&Ue,emissiveMap:bt,normalMapObjectSpace:tt&&M.normalMapType===eg,normalMapTangentSpace:tt&&M.normalMapType===Mc,metalnessMap:Le,roughnessMap:L,anisotropy:R,anisotropyMap:de,clearcoat:V,clearcoatMap:_e,clearcoatNormalMap:st,clearcoatRoughnessMap:re,dispersion:$,iridescence:Q,iridescenceMap:ve,iridescenceThicknessMap:Fe,sheen:K,sheenColorMap:Be,sheenRoughnessMap:ye,specularMap:nt,specularColorMap:qe,specularIntensityMap:Mt,transmission:Ae,transmissionMap:O,thicknessMap:ue,gradientMap:Z,opaque:M.transparent===!1&&M.blending===or&&M.alphaToCoverage===!1,alphaMap:J,alphaTest:me,alphaHash:fe,combine:M.combine,mapUv:pt&&x(M.map.channel),aoMapUv:H&&x(M.aoMap.channel),lightMapUv:jt&&x(M.lightMap.channel),bumpMapUv:et&&x(M.bumpMap.channel),normalMapUv:tt&&x(M.normalMap.channel),displacementMapUv:Ue&&x(M.displacementMap.channel),emissiveMapUv:bt&&x(M.emissiveMap.channel),metalnessMapUv:Le&&x(M.metalnessMap.channel),roughnessMapUv:L&&x(M.roughnessMap.channel),anisotropyMapUv:de&&x(M.anisotropyMap.channel),clearcoatMapUv:_e&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:st&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:ye&&x(M.sheenRoughnessMap.channel),specularMapUv:nt&&x(M.specularMap.channel),specularColorMapUv:qe&&x(M.specularColorMap.channel),specularIntensityMapUv:Mt&&x(M.specularIntensityMap.channel),transmissionMapUv:O&&x(M.transmissionMap.channel),thicknessMapUv:ue&&x(M.thicknessMap.channel),alphaMapUv:J&&x(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(tt||R),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(pt||J),fog:!!I,useFog:M.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ce,skinning:D.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Me,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Lt,decodeVideoTexture:pt&&M.map.isVideoTexture===!0&&Qe.getTransfer(M.map.colorSpace)===xt,decodeVideoTextureEmissive:bt&&M.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(M.emissiveMap.colorSpace)===xt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Rt,flipSided:M.side===ln,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:We&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&M.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return on.vertexUv1s=l.has(1),on.vertexUv2s=l.has(2),on.vertexUv3s=l.has(3),l.clear(),on}function p(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)E.push(P),E.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(_(E,M),y(E,M),E.push(s.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function _(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function y(M,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let E=m[M.type],P;if(E){let N=mn[E];P=bc.clone(N.uniforms)}else P=M.uniforms;return P}function A(M,E){let P;for(let N=0,D=h.length;N<D;N++){let I=h[N];if(I.cacheKey===E){P=I,++P.usedTimes;break}}return P===void 0&&(P=new Zv(s,E,M,r),h.push(P)),P}function b(M){if(--M.usedTimes===0){let E=h.indexOf(M);h[E]=h[h.length-1],h.pop(),M.destroy()}}function T(M){c.remove(M)}function S(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:S}}function Jv(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function jv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Qf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ep(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,m,x,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||jv),n.length>1&&n.sort(d||Qf),i.length>1&&i.sort(d||Qf)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function Qv(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new ep,s.set(n,[o])):i>=r.length?(o=new ep,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function ey(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new w,color:new ae};break;case"SpotLight":t={position:new w,direction:new w,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":t={color:new ae,position:new w,halfWidth:new w,halfHeight:new w};break}return s[e.id]=t,t}}}function ty(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var ny=0;function iy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function sy(s){let e=new ey,t=ty(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new w);let i=new w,r=new ge,o=new ge;function a(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,_=0,y=0,v=0,A=0,b=0,T=0;l.sort(iy);for(let M=0,E=l.length;M<E;M++){let P=l[M],N=P.color,D=P.intensity,I=P.distance,F=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*D,u+=N.g*D,d+=N.b*D;else if(P.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(P.sh.coefficients[U],D);T++}else if(P.isDirectionalLight){let U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,B=t.get(P);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=P.shadow.matrix,_++}n.directional[f]=U,f++}else if(P.isSpotLight){let U=e.get(P);U.position.setFromMatrixPosition(P.matrixWorld),U.color.copy(N).multiplyScalar(D),U.distance=I,U.coneCos=Math.cos(P.angle),U.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),U.decay=P.decay,n.spot[x]=U;let G=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,G.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[x]=G.matrix,P.castShadow){let B=t.get(P);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=F,v++}x++}else if(P.isRectAreaLight){let U=e.get(P);U.color.copy(N).multiplyScalar(D),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=U,g++}else if(P.isPointLight){let U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),U.distance=P.distance,U.decay=P.decay,P.castShadow){let G=P.shadow,B=t.get(P);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,B.shadowCameraNear=G.camera.near,B.shadowCameraFar=G.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=P.shadow.matrix,y++}n.point[m]=U,m++}else if(P.isHemisphereLight){let U=e.get(P);U.skyColor.copy(P.color).multiplyScalar(D),U.groundColor.copy(P.groundColor).multiplyScalar(D),n.hemi[p]=U,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let S=n.hash;(S.directionalLength!==f||S.pointLength!==m||S.spotLength!==x||S.rectAreaLength!==g||S.hemiLength!==p||S.numDirectionalShadows!==_||S.numPointShadows!==y||S.numSpotShadows!==v||S.numSpotMaps!==A||S.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+A-b,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,S.directionalLength=f,S.pointLength=m,S.spotLength=x,S.rectAreaLength=g,S.hemiLength=p,S.numDirectionalShadows=_,S.numPointShadows=y,S.numSpotShadows=v,S.numSpotMaps=A,S.numLightProbes=T,n.version=ny++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let y=l[p];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(y.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function tp(s){let e=new sy(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ry(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new tp(s),e.set(i,[a])):r>=o.length?(a=new tp(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Wh=class extends un{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=jm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xh=class extends un{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},oy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ay=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function cy(s,e,t){let n=new So,i=new le,r=new le,o=new $e,a=new Wh({depthPacking:Qm}),c=new Xh,l={},h=t.maxTextureSize,u={[ni]:ln,[ln]:ni,[Rt]:Rt},d=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:oy,fragmentShader:ay}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new rt;m.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ke(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ap;let p=this.type;this.render=function(b,T,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let M=s.getRenderTarget(),E=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),N=s.state;N.setBlending($i),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=p!==Ei&&this.type===Ei,I=p===Ei&&this.type!==Ei;for(let F=0,U=b.length;F<U;F++){let G=b[F],B=G.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let j=B.getFrameExtents();if(i.multiply(j),r.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/j.x),i.x=r.x*j.x,B.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/j.y),i.y=r.y*j.y,B.mapSize.y=r.y)),B.map===null||D===!0||I===!0){let se=this.type!==Ei?{minFilter:hn,magFilter:hn}:{};B.map!==null&&B.map.dispose(),B.map=new Fn(i.x,i.y,se),B.map.texture.name=G.name+".shadowMap",B.camera.updateProjectionMatrix()}s.setRenderTarget(B.map),s.clear();let ee=B.getViewportCount();for(let se=0;se<ee;se++){let Me=B.getViewport(se);o.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),N.viewport(o),B.updateMatrices(G,se),n=B.getFrustum(),v(T,S,B.camera,G,this.type)}B.isPointLightShadow!==!0&&this.type===Ei&&_(B,S),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(M,E,P)};function _(b,T){let S=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Fn(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(T,null,S,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(T,null,S,f,x,null)}function y(b,T,S,M){let E=null,P=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)E=P;else if(E=S.isPointLight===!0?c:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let N=E.uuid,D=T.uuid,I=l[N];I===void 0&&(I={},l[N]=I);let F=I[D];F===void 0&&(F=E.clone(),I[D]=F,T.addEventListener("dispose",A)),E=F}if(E.visible=T.visible,E.wireframe=T.wireframe,M===Ei?E.side=T.shadowSide!==null?T.shadowSide:T.side:E.side=T.shadowSide!==null?T.shadowSide:u[T.side],E.alphaMap=T.alphaMap,E.alphaTest=T.alphaTest,E.map=T.map,E.clipShadows=T.clipShadows,E.clippingPlanes=T.clippingPlanes,E.clipIntersection=T.clipIntersection,E.displacementMap=T.displacementMap,E.displacementScale=T.displacementScale,E.displacementBias=T.displacementBias,E.wireframeLinewidth=T.wireframeLinewidth,E.linewidth=T.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=s.properties.get(E);N.light=S}return E}function v(b,T,S,M,E){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===Ei)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let D=e.update(b),I=b.material;if(Array.isArray(I)){let F=D.groups;for(let U=0,G=F.length;U<G;U++){let B=F[U],j=I[B.materialIndex];if(j&&j.visible){let ee=y(b,j,M,E);b.onBeforeShadow(s,b,T,S,D,ee,B),s.renderBufferDirect(S,null,D,ee,b,B),b.onAfterShadow(s,b,T,S,D,ee,B)}}}else if(I.visible){let F=y(b,I,M,E);b.onBeforeShadow(s,b,T,S,D,F,null),s.renderBufferDirect(S,null,D,F,b,null),b.onAfterShadow(s,b,T,S,D,F,null)}}let N=b.children;for(let D=0,I=N.length;D<I;D++)v(N[D],T,S,M,E)}function A(b){b.target.removeEventListener("dispose",A);for(let S in l){let M=l[S],E=b.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}var ly={[Jl]:jl,[Ql]:nh,[eh]:ih,[ur]:th,[jl]:Jl,[nh]:Ql,[ih]:eh,[th]:ur};function hy(s,e){function t(){let O=!1,ue=new $e,Z=null,J=new $e(0,0,0,0);return{setMask:function(me){Z!==me&&!O&&(s.colorMask(me,me,me,me),Z=me)},setLocked:function(me){O=me},setClear:function(me,fe,We,Lt,on){on===!0&&(me*=Lt,fe*=Lt,We*=Lt),ue.set(me,fe,We,Lt),J.equals(ue)===!1&&(s.clearColor(me,fe,We,Lt),J.copy(ue))},reset:function(){O=!1,Z=null,J.set(-1,0,0,0)}}}function n(){let O=!1,ue=!1,Z=null,J=null,me=null;return{setReversed:function(fe){if(ue!==fe){let We=e.get("EXT_clip_control");ue?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);let Lt=me;me=null,this.setClear(Lt)}ue=fe},getReversed:function(){return ue},setTest:function(fe){fe?he(s.DEPTH_TEST):Ce(s.DEPTH_TEST)},setMask:function(fe){Z!==fe&&!O&&(s.depthMask(fe),Z=fe)},setFunc:function(fe){if(ue&&(fe=ly[fe]),J!==fe){switch(fe){case Jl:s.depthFunc(s.NEVER);break;case jl:s.depthFunc(s.ALWAYS);break;case Ql:s.depthFunc(s.LESS);break;case ur:s.depthFunc(s.LEQUAL);break;case eh:s.depthFunc(s.EQUAL);break;case th:s.depthFunc(s.GEQUAL);break;case nh:s.depthFunc(s.GREATER);break;case ih:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=fe}},setLocked:function(fe){O=fe},setClear:function(fe){me!==fe&&(ue&&(fe=1-fe),s.clearDepth(fe),me=fe)},reset:function(){O=!1,Z=null,J=null,me=null,ue=!1}}}function i(){let O=!1,ue=null,Z=null,J=null,me=null,fe=null,We=null,Lt=null,on=null;return{setTest:function(mt){O||(mt?he(s.STENCIL_TEST):Ce(s.STENCIL_TEST))},setMask:function(mt){ue!==mt&&!O&&(s.stencilMask(mt),ue=mt)},setFunc:function(mt,Vn,pi){(Z!==mt||J!==Vn||me!==pi)&&(s.stencilFunc(mt,Vn,pi),Z=mt,J=Vn,me=pi)},setOp:function(mt,Vn,pi){(fe!==mt||We!==Vn||Lt!==pi)&&(s.stencilOp(mt,Vn,pi),fe=mt,We=Vn,Lt=pi)},setLocked:function(mt){O=mt},setClear:function(mt){on!==mt&&(s.clearStencil(mt),on=mt)},reset:function(){O=!1,ue=null,Z=null,J=null,me=null,fe=null,We=null,Lt=null,on=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,A=null,b=null,T=new ae(0,0,0),S=0,M=!1,E=null,P=null,N=null,D=null,I=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,G=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=G>=1):B.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=G>=2);let j=null,ee={},se=s.getParameter(s.SCISSOR_BOX),Me=s.getParameter(s.VIEWPORT),Ee=new $e().fromArray(se),Y=new $e().fromArray(Me);function ne(O,ue,Z,J){let me=new Uint8Array(4),fe=s.createTexture();s.bindTexture(O,fe),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let We=0;We<Z;We++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(ue,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,me):s.texImage2D(ue+We,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,me);return fe}let xe={};xe[s.TEXTURE_2D]=ne(s.TEXTURE_2D,s.TEXTURE_2D,1),xe[s.TEXTURE_CUBE_MAP]=ne(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[s.TEXTURE_2D_ARRAY]=ne(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xe[s.TEXTURE_3D]=ne(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(s.DEPTH_TEST),o.setFunc(ur),et(!1),tt(nf),he(s.CULL_FACE),H($i);function he(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function Ce(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function Ne(O,ue){return u[O]!==ue?(s.bindFramebuffer(O,ue),u[O]=ue,O===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ue),O===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ue),!0):!1}function Oe(O,ue){let Z=f,J=!1;if(O){Z=d.get(ue),Z===void 0&&(Z=[],d.set(ue,Z));let me=O.textures;if(Z.length!==me.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let fe=0,We=me.length;fe<We;fe++)Z[fe]=s.COLOR_ATTACHMENT0+fe;Z.length=me.length,J=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,J=!0);J&&s.drawBuffers(Z)}function pt(O){return m!==O?(s.useProgram(O),m=O,!0):!1}let Ge={[bi]:s.FUNC_ADD,[wm]:s.FUNC_SUBTRACT,[Tm]:s.FUNC_REVERSE_SUBTRACT};Ge[Am]=s.MIN,Ge[Rm]=s.MAX;let yt={[Cm]:s.ZERO,[gu]:s.ONE,[Im]:s.SRC_COLOR,[$l]:s.SRC_ALPHA,[Fm]:s.SRC_ALPHA_SATURATE,[Nm]:s.DST_COLOR,[Lm]:s.DST_ALPHA,[Pm]:s.ONE_MINUS_SRC_COLOR,[vo]:s.ONE_MINUS_SRC_ALPHA,[Um]:s.ONE_MINUS_DST_COLOR,[Dm]:s.ONE_MINUS_DST_ALPHA,[Om]:s.CONSTANT_COLOR,[Bm]:s.ONE_MINUS_CONSTANT_COLOR,[Hm]:s.CONSTANT_ALPHA,[zm]:s.ONE_MINUS_CONSTANT_ALPHA};function H(O,ue,Z,J,me,fe,We,Lt,on,mt){if(O===$i){x===!0&&(Ce(s.BLEND),x=!1);return}if(x===!1&&(he(s.BLEND),x=!0),O!==mu){if(O!==g||mt!==M){if((p!==bi||v!==bi)&&(s.blendEquation(s.FUNC_ADD),p=bi,v=bi),mt)switch(O){case or:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _o:s.blendFunc(s.ONE,s.ONE);break;case sf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case rf:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case or:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _o:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case sf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case rf:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}_=null,y=null,A=null,b=null,T.set(0,0,0),S=0,g=O,M=mt}return}me=me||ue,fe=fe||Z,We=We||J,(ue!==p||me!==v)&&(s.blendEquationSeparate(Ge[ue],Ge[me]),p=ue,v=me),(Z!==_||J!==y||fe!==A||We!==b)&&(s.blendFuncSeparate(yt[Z],yt[J],yt[fe],yt[We]),_=Z,y=J,A=fe,b=We),(Lt.equals(T)===!1||on!==S)&&(s.blendColor(Lt.r,Lt.g,Lt.b,on),T.copy(Lt),S=on),g=O,M=!1}function jt(O,ue){O.side===Rt?Ce(s.CULL_FACE):he(s.CULL_FACE);let Z=O.side===ln;ue&&(Z=!Z),et(Z),O.blending===or&&O.transparent===!1?H($i):H(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let J=O.stencilWrite;a.setTest(J),J&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),bt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?he(s.SAMPLE_ALPHA_TO_COVERAGE):Ce(s.SAMPLE_ALPHA_TO_COVERAGE)}function et(O){E!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),E=O)}function tt(O){O!==Em?(he(s.CULL_FACE),O!==P&&(O===nf?s.cullFace(s.BACK):O===Sm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ce(s.CULL_FACE),P=O}function Ue(O){O!==N&&(U&&s.lineWidth(O),N=O)}function bt(O,ue,Z){O?(he(s.POLYGON_OFFSET_FILL),(D!==ue||I!==Z)&&(s.polygonOffset(ue,Z),D=ue,I=Z)):Ce(s.POLYGON_OFFSET_FILL)}function Le(O){O?he(s.SCISSOR_TEST):Ce(s.SCISSOR_TEST)}function L(O){O===void 0&&(O=s.TEXTURE0+F-1),j!==O&&(s.activeTexture(O),j=O)}function R(O,ue,Z){Z===void 0&&(j===null?Z=s.TEXTURE0+F-1:Z=j);let J=ee[Z];J===void 0&&(J={type:void 0,texture:void 0},ee[Z]=J),(J.type!==O||J.texture!==ue)&&(j!==Z&&(s.activeTexture(Z),j=Z),s.bindTexture(O,ue||xe[O]),J.type=O,J.texture=ue)}function V(){let O=ee[j];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function $(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ae(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function de(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _e(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function st(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function re(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ve(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Fe(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Be(O){Ee.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),Ee.copy(O))}function ye(O){Y.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),Y.copy(O))}function nt(O,ue){let Z=l.get(ue);Z===void 0&&(Z=new WeakMap,l.set(ue,Z));let J=Z.get(O);J===void 0&&(J=s.getUniformBlockIndex(ue,O.name),Z.set(O,J))}function qe(O,ue){let J=l.get(ue).get(O);c.get(ue)!==J&&(s.uniformBlockBinding(ue,J,O.__bindingPointIndex),c.set(ue,J))}function Mt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},j=null,ee={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,A=null,b=null,T=new ae(0,0,0),S=0,M=!1,E=null,P=null,N=null,D=null,I=null,Ee.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:Ce,bindFramebuffer:Ne,drawBuffers:Oe,useProgram:pt,setBlending:H,setMaterial:jt,setFlipSided:et,setCullFace:tt,setLineWidth:Ue,setPolygonOffset:bt,setScissorTest:Le,activeTexture:L,bindTexture:R,unbindTexture:V,compressedTexImage2D:$,compressedTexImage3D:Q,texImage2D:ve,texImage3D:Fe,updateUBOMapping:nt,uniformBlockBinding:qe,texStorage2D:st,texStorage3D:re,texSubImage2D:K,texSubImage3D:Ae,compressedTexSubImage2D:de,compressedTexSubImage3D:_e,scissor:Be,viewport:ye,reset:Mt}}function np(s,e,t,n){let i=uy(n);switch(t){case Lp:return s*e;case Np:return s*e;case Up:return s*e*2;case Mu:return s*e/i.components*i.byteLength;case Eu:return s*e/i.components*i.byteLength;case Fp:return s*e*2/i.components*i.byteLength;case Su:return s*e*2/i.components*i.byteLength;case Dp:return s*e*3/i.components*i.byteLength;case Un:return s*e*4/i.components*i.byteLength;case bu:return s*e*4/i.components*i.byteLength;case Oa:case Ba:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ha:case za:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ah:case lh:return Math.max(s,16)*Math.max(e,8)/4;case oh:case ch:return Math.max(s,8)*Math.max(e,8)/2;case hh:case uh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case dh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ph:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case mh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case gh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case xh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case _h:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case vh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case yh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Mh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Eh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Sh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case bh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case wh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Th:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ka:case Ah:case Rh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Op:case Ch:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ih:case Ph:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function uy(s){switch(s){case Ci:case Cp:return{byteLength:1,components:1};case Mo:case Ip:case Do:return{byteLength:2,components:1};case vu:case yu:return{byteLength:2,components:4};case ys:case _u:case Zn:return{byteLength:4,components:1};case Pp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function dy(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,R){return f?new OffscreenCanvas(L,R):Eo("canvas")}function x(L,R,V){let $=1,Q=Le(L);if((Q.width>V||Q.height>V)&&($=V/Math.max(Q.width,Q.height)),$<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let K=Math.floor($*Q.width),Ae=Math.floor($*Q.height);u===void 0&&(u=m(K,Ae));let de=R?m(K,Ae):u;return de.width=K,de.height=Ae,de.getContext("2d").drawImage(L,0,0,K,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+Ae+")."),de}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function g(L){return L.generateMipmaps}function p(L){s.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(L,R,V,$,Q=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let K=R;if(R===s.RED&&(V===s.FLOAT&&(K=s.R32F),V===s.HALF_FLOAT&&(K=s.R16F),V===s.UNSIGNED_BYTE&&(K=s.R8)),R===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.R8UI),V===s.UNSIGNED_SHORT&&(K=s.R16UI),V===s.UNSIGNED_INT&&(K=s.R32UI),V===s.BYTE&&(K=s.R8I),V===s.SHORT&&(K=s.R16I),V===s.INT&&(K=s.R32I)),R===s.RG&&(V===s.FLOAT&&(K=s.RG32F),V===s.HALF_FLOAT&&(K=s.RG16F),V===s.UNSIGNED_BYTE&&(K=s.RG8)),R===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.RG8UI),V===s.UNSIGNED_SHORT&&(K=s.RG16UI),V===s.UNSIGNED_INT&&(K=s.RG32UI),V===s.BYTE&&(K=s.RG8I),V===s.SHORT&&(K=s.RG16I),V===s.INT&&(K=s.RG32I)),R===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.RGB8UI),V===s.UNSIGNED_SHORT&&(K=s.RGB16UI),V===s.UNSIGNED_INT&&(K=s.RGB32UI),V===s.BYTE&&(K=s.RGB8I),V===s.SHORT&&(K=s.RGB16I),V===s.INT&&(K=s.RGB32I)),R===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),V===s.UNSIGNED_INT&&(K=s.RGBA32UI),V===s.BYTE&&(K=s.RGBA8I),V===s.SHORT&&(K=s.RGBA16I),V===s.INT&&(K=s.RGBA32I)),R===s.RGB&&V===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),R===s.RGBA){let Ae=Q?Ec:Qe.getTransfer($);V===s.FLOAT&&(K=s.RGBA32F),V===s.HALF_FLOAT&&(K=s.RGBA16F),V===s.UNSIGNED_BYTE&&(K=Ae===xt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(L,R){let V;return L?R===null||R===ys||R===pr?V=s.DEPTH24_STENCIL8:R===Zn?V=s.DEPTH32F_STENCIL8:R===Mo&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ys||R===pr?V=s.DEPTH_COMPONENT24:R===Zn?V=s.DEPTH_COMPONENT32F:R===Mo&&(V=s.DEPTH_COMPONENT16),V}function A(L,R){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==hn&&L.minFilter!==Ft?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function b(L){let R=L.target;R.removeEventListener("dispose",b),S(R),R.isVideoTexture&&h.delete(R)}function T(L){let R=L.target;R.removeEventListener("dispose",T),E(R)}function S(L){let R=n.get(L);if(R.__webglInit===void 0)return;let V=L.source,$=d.get(V);if($){let Q=$[R.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(L),Object.keys($).length===0&&d.delete(V)}n.remove(L)}function M(L){let R=n.get(L);s.deleteTexture(R.__webglTexture);let V=L.source,$=d.get(V);delete $[R.__cacheKey],o.memory.textures--}function E(L){let R=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(R.__webglFramebuffer[$]))for(let Q=0;Q<R.__webglFramebuffer[$].length;Q++)s.deleteFramebuffer(R.__webglFramebuffer[$][Q]);else s.deleteFramebuffer(R.__webglFramebuffer[$]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[$])}else{if(Array.isArray(R.__webglFramebuffer))for(let $=0;$<R.__webglFramebuffer.length;$++)s.deleteFramebuffer(R.__webglFramebuffer[$]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let $=0;$<R.__webglColorRenderbuffer.length;$++)R.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[$]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let V=L.textures;for(let $=0,Q=V.length;$<Q;$++){let K=n.get(V[$]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(V[$])}n.remove(L)}let P=0;function N(){P=0}function D(){let L=P;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),P+=1,L}function I(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function F(L,R){let V=n.get(L);if(L.isVideoTexture&&Ue(L),L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){let $=L.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(V,L,R);return}}t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+R)}function U(L,R){let V=n.get(L);if(L.version>0&&V.__version!==L.version){Y(V,L,R);return}t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+R)}function G(L,R){let V=n.get(L);if(L.version>0&&V.__version!==L.version){Y(V,L,R);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+R)}function B(L,R){let V=n.get(L);if(L.version>0&&V.__version!==L.version){ne(V,L,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+R)}let j={[ii]:s.REPEAT,[Ti]:s.CLAMP_TO_EDGE,[yo]:s.MIRRORED_REPEAT},ee={[hn]:s.NEAREST,[xu]:s.NEAREST_MIPMAP_NEAREST,[sr]:s.NEAREST_MIPMAP_LINEAR,[Ft]:s.LINEAR,[fo]:s.LINEAR_MIPMAP_NEAREST,[yn]:s.LINEAR_MIPMAP_LINEAR},se={[tg]:s.NEVER,[ag]:s.ALWAYS,[ng]:s.LESS,[Hp]:s.LEQUAL,[ig]:s.EQUAL,[og]:s.GEQUAL,[sg]:s.GREATER,[rg]:s.NOTEQUAL};function Me(L,R){if(R.type===Zn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Ft||R.magFilter===fo||R.magFilter===sr||R.magFilter===yn||R.minFilter===Ft||R.minFilter===fo||R.minFilter===sr||R.minFilter===yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,j[R.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,j[R.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,j[R.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,ee[R.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,ee[R.minFilter]),R.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,se[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===hn||R.minFilter!==sr&&R.minFilter!==yn||R.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Ee(L,R){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",b));let $=R.source,Q=d.get($);Q===void 0&&(Q={},d.set($,Q));let K=I(R);if(K!==L.__cacheKey){Q[K]===void 0&&(Q[K]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),Q[K].usedTimes++;let Ae=Q[L.__cacheKey];Ae!==void 0&&(Q[L.__cacheKey].usedTimes--,Ae.usedTimes===0&&M(R)),L.__cacheKey=K,L.__webglTexture=Q[K].texture}return V}function Y(L,R,V){let $=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&($=s.TEXTURE_3D);let Q=Ee(L,R),K=R.source;t.bindTexture($,L.__webglTexture,s.TEXTURE0+V);let Ae=n.get(K);if(K.version!==Ae.__version||Q===!0){t.activeTexture(s.TEXTURE0+V);let de=Qe.getPrimaries(Qe.workingColorSpace),_e=R.colorSpace===Zi?null:Qe.getPrimaries(R.colorSpace),st=R.colorSpace===Zi||de===_e?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let re=x(R.image,!1,i.maxTextureSize);re=bt(R,re);let ve=r.convert(R.format,R.colorSpace),Fe=r.convert(R.type),Be=y(R.internalFormat,ve,Fe,R.colorSpace,R.isVideoTexture);Me($,R);let ye,nt=R.mipmaps,qe=R.isVideoTexture!==!0,Mt=Ae.__version===void 0||Q===!0,O=K.dataReady,ue=A(R,re);if(R.isDepthTexture)Be=v(R.format===mr,R.type),Mt&&(qe?t.texStorage2D(s.TEXTURE_2D,1,Be,re.width,re.height):t.texImage2D(s.TEXTURE_2D,0,Be,re.width,re.height,0,ve,Fe,null));else if(R.isDataTexture)if(nt.length>0){qe&&Mt&&t.texStorage2D(s.TEXTURE_2D,ue,Be,nt[0].width,nt[0].height);for(let Z=0,J=nt.length;Z<J;Z++)ye=nt[Z],qe?O&&t.texSubImage2D(s.TEXTURE_2D,Z,0,0,ye.width,ye.height,ve,Fe,ye.data):t.texImage2D(s.TEXTURE_2D,Z,Be,ye.width,ye.height,0,ve,Fe,ye.data);R.generateMipmaps=!1}else qe?(Mt&&t.texStorage2D(s.TEXTURE_2D,ue,Be,re.width,re.height),O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,re.width,re.height,ve,Fe,re.data)):t.texImage2D(s.TEXTURE_2D,0,Be,re.width,re.height,0,ve,Fe,re.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){qe&&Mt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ue,Be,nt[0].width,nt[0].height,re.depth);for(let Z=0,J=nt.length;Z<J;Z++)if(ye=nt[Z],R.format!==Un)if(ve!==null)if(qe){if(O)if(R.layerUpdates.size>0){let me=np(ye.width,ye.height,R.format,R.type);for(let fe of R.layerUpdates){let We=ye.data.subarray(fe*me/ye.data.BYTES_PER_ELEMENT,(fe+1)*me/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,fe,ye.width,ye.height,1,ve,We)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,ye.width,ye.height,re.depth,ve,ye.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Z,Be,ye.width,ye.height,re.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qe?O&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,ye.width,ye.height,re.depth,ve,Fe,ye.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Z,Be,ye.width,ye.height,re.depth,0,ve,Fe,ye.data)}else{qe&&Mt&&t.texStorage2D(s.TEXTURE_2D,ue,Be,nt[0].width,nt[0].height);for(let Z=0,J=nt.length;Z<J;Z++)ye=nt[Z],R.format!==Un?ve!==null?qe?O&&t.compressedTexSubImage2D(s.TEXTURE_2D,Z,0,0,ye.width,ye.height,ve,ye.data):t.compressedTexImage2D(s.TEXTURE_2D,Z,Be,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?O&&t.texSubImage2D(s.TEXTURE_2D,Z,0,0,ye.width,ye.height,ve,Fe,ye.data):t.texImage2D(s.TEXTURE_2D,Z,Be,ye.width,ye.height,0,ve,Fe,ye.data)}else if(R.isDataArrayTexture)if(qe){if(Mt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ue,Be,re.width,re.height,re.depth),O)if(R.layerUpdates.size>0){let Z=np(re.width,re.height,R.format,R.type);for(let J of R.layerUpdates){let me=re.data.subarray(J*Z/re.data.BYTES_PER_ELEMENT,(J+1)*Z/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,re.width,re.height,1,ve,Fe,me)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ve,Fe,re.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Be,re.width,re.height,re.depth,0,ve,Fe,re.data);else if(R.isData3DTexture)qe?(Mt&&t.texStorage3D(s.TEXTURE_3D,ue,Be,re.width,re.height,re.depth),O&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ve,Fe,re.data)):t.texImage3D(s.TEXTURE_3D,0,Be,re.width,re.height,re.depth,0,ve,Fe,re.data);else if(R.isFramebufferTexture){if(Mt)if(qe)t.texStorage2D(s.TEXTURE_2D,ue,Be,re.width,re.height);else{let Z=re.width,J=re.height;for(let me=0;me<ue;me++)t.texImage2D(s.TEXTURE_2D,me,Be,Z,J,0,ve,Fe,null),Z>>=1,J>>=1}}else if(nt.length>0){if(qe&&Mt){let Z=Le(nt[0]);t.texStorage2D(s.TEXTURE_2D,ue,Be,Z.width,Z.height)}for(let Z=0,J=nt.length;Z<J;Z++)ye=nt[Z],qe?O&&t.texSubImage2D(s.TEXTURE_2D,Z,0,0,ve,Fe,ye):t.texImage2D(s.TEXTURE_2D,Z,Be,ve,Fe,ye);R.generateMipmaps=!1}else if(qe){if(Mt){let Z=Le(re);t.texStorage2D(s.TEXTURE_2D,ue,Be,Z.width,Z.height)}O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ve,Fe,re)}else t.texImage2D(s.TEXTURE_2D,0,Be,ve,Fe,re);g(R)&&p($),Ae.__version=K.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function ne(L,R,V){if(R.image.length!==6)return;let $=Ee(L,R),Q=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+V);let K=n.get(Q);if(Q.version!==K.__version||$===!0){t.activeTexture(s.TEXTURE0+V);let Ae=Qe.getPrimaries(Qe.workingColorSpace),de=R.colorSpace===Zi?null:Qe.getPrimaries(R.colorSpace),_e=R.colorSpace===Zi||Ae===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let st=R.isCompressedTexture||R.image[0].isCompressedTexture,re=R.image[0]&&R.image[0].isDataTexture,ve=[];for(let J=0;J<6;J++)!st&&!re?ve[J]=x(R.image[J],!0,i.maxCubemapSize):ve[J]=re?R.image[J].image:R.image[J],ve[J]=bt(R,ve[J]);let Fe=ve[0],Be=r.convert(R.format,R.colorSpace),ye=r.convert(R.type),nt=y(R.internalFormat,Be,ye,R.colorSpace),qe=R.isVideoTexture!==!0,Mt=K.__version===void 0||$===!0,O=Q.dataReady,ue=A(R,Fe);Me(s.TEXTURE_CUBE_MAP,R);let Z;if(st){qe&&Mt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ue,nt,Fe.width,Fe.height);for(let J=0;J<6;J++){Z=ve[J].mipmaps;for(let me=0;me<Z.length;me++){let fe=Z[me];R.format!==Un?Be!==null?qe?O&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,me,0,0,fe.width,fe.height,Be,fe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,me,nt,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,me,0,0,fe.width,fe.height,Be,ye,fe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,me,nt,fe.width,fe.height,0,Be,ye,fe.data)}}}else{if(Z=R.mipmaps,qe&&Mt){Z.length>0&&ue++;let J=Le(ve[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ue,nt,J.width,J.height)}for(let J=0;J<6;J++)if(re){qe?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ve[J].width,ve[J].height,Be,ye,ve[J].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,nt,ve[J].width,ve[J].height,0,Be,ye,ve[J].data);for(let me=0;me<Z.length;me++){let We=Z[me].image[J].image;qe?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,me+1,0,0,We.width,We.height,Be,ye,We.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,me+1,nt,We.width,We.height,0,Be,ye,We.data)}}else{qe?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Be,ye,ve[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,nt,Be,ye,ve[J]);for(let me=0;me<Z.length;me++){let fe=Z[me];qe?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,me+1,0,0,Be,ye,fe.image[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,me+1,nt,Be,ye,fe.image[J])}}}g(R)&&p(s.TEXTURE_CUBE_MAP),K.__version=Q.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function xe(L,R,V,$,Q,K){let Ae=r.convert(V.format,V.colorSpace),de=r.convert(V.type),_e=y(V.internalFormat,Ae,de,V.colorSpace),st=n.get(R),re=n.get(V);if(re.__renderTarget=R,!st.__hasExternalTextures){let ve=Math.max(1,R.width>>K),Fe=Math.max(1,R.height>>K);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,K,_e,ve,Fe,R.depth,0,Ae,de,null):t.texImage2D(Q,K,_e,ve,Fe,0,Ae,de,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),tt(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,Q,re.__webglTexture,0,et(R)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,Q,re.__webglTexture,K),t.bindFramebuffer(s.FRAMEBUFFER,null)}function he(L,R,V){if(s.bindRenderbuffer(s.RENDERBUFFER,L),R.depthBuffer){let $=R.depthTexture,Q=$&&$.isDepthTexture?$.type:null,K=v(R.stencilBuffer,Q),Ae=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=et(R);tt(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de,K,R.width,R.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,de,K,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,K,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ae,s.RENDERBUFFER,L)}else{let $=R.textures;for(let Q=0;Q<$.length;Q++){let K=$[Q],Ae=r.convert(K.format,K.colorSpace),de=r.convert(K.type),_e=y(K.internalFormat,Ae,de,K.colorSpace),st=et(R);V&&tt(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,st,_e,R.width,R.height):tt(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,st,_e,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,_e,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ce(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(R.depthTexture);$.__renderTarget=R,(!$.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),F(R.depthTexture,0);let Q=$.__webglTexture,K=et(R);if(R.depthTexture.format===ar)tt(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(R.depthTexture.format===mr)tt(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ne(L){let R=n.get(L),V=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let $=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),$){let Q=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,$.removeEventListener("dispose",Q)};$.addEventListener("dispose",Q),R.__depthDisposeCallback=Q}R.__boundDepthTexture=$}if(L.depthTexture&&!R.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Ce(R.__webglFramebuffer,L)}else if(V){R.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[$]),R.__webglDepthbuffer[$]===void 0)R.__webglDepthbuffer[$]=s.createRenderbuffer(),he(R.__webglDepthbuffer[$],L,!1);else{let Q=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=R.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,K)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),he(R.__webglDepthbuffer,L,!1);else{let $=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,Q)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Oe(L,R,V){let $=n.get(L);R!==void 0&&xe($.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Ne(L)}function pt(L){let R=L.texture,V=n.get(L),$=n.get(R);L.addEventListener("dispose",T);let Q=L.textures,K=L.isWebGLCubeRenderTarget===!0,Ae=Q.length>1;if(Ae||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=R.version,o.memory.textures++),K){V.__webglFramebuffer=[];for(let de=0;de<6;de++)if(R.mipmaps&&R.mipmaps.length>0){V.__webglFramebuffer[de]=[];for(let _e=0;_e<R.mipmaps.length;_e++)V.__webglFramebuffer[de][_e]=s.createFramebuffer()}else V.__webglFramebuffer[de]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){V.__webglFramebuffer=[];for(let de=0;de<R.mipmaps.length;de++)V.__webglFramebuffer[de]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(Ae)for(let de=0,_e=Q.length;de<_e;de++){let st=n.get(Q[de]);st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&tt(L)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let de=0;de<Q.length;de++){let _e=Q[de];V.__webglColorRenderbuffer[de]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[de]);let st=r.convert(_e.format,_e.colorSpace),re=r.convert(_e.type),ve=y(_e.internalFormat,st,re,_e.colorSpace,L.isXRRenderTarget===!0),Fe=et(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Fe,ve,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,V.__webglColorRenderbuffer[de])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),he(V.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),Me(s.TEXTURE_CUBE_MAP,R);for(let de=0;de<6;de++)if(R.mipmaps&&R.mipmaps.length>0)for(let _e=0;_e<R.mipmaps.length;_e++)xe(V.__webglFramebuffer[de][_e],L,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,_e);else xe(V.__webglFramebuffer[de],L,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);g(R)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let de=0,_e=Q.length;de<_e;de++){let st=Q[de],re=n.get(st);t.bindTexture(s.TEXTURE_2D,re.__webglTexture),Me(s.TEXTURE_2D,st),xe(V.__webglFramebuffer,L,st,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,0),g(st)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let de=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(de=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(de,$.__webglTexture),Me(de,R),R.mipmaps&&R.mipmaps.length>0)for(let _e=0;_e<R.mipmaps.length;_e++)xe(V.__webglFramebuffer[_e],L,R,s.COLOR_ATTACHMENT0,de,_e);else xe(V.__webglFramebuffer,L,R,s.COLOR_ATTACHMENT0,de,0);g(R)&&p(de),t.unbindTexture()}L.depthBuffer&&Ne(L)}function Ge(L){let R=L.textures;for(let V=0,$=R.length;V<$;V++){let Q=R[V];if(g(Q)){let K=_(L),Ae=n.get(Q).__webglTexture;t.bindTexture(K,Ae),p(K),t.unbindTexture()}}}let yt=[],H=[];function jt(L){if(L.samples>0){if(tt(L)===!1){let R=L.textures,V=L.width,$=L.height,Q=s.COLOR_BUFFER_BIT,K=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=n.get(L),de=R.length>1;if(de)for(let _e=0;_e<R.length;_e++)t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let _e=0;_e<R.length;_e++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),de){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[_e]);let st=n.get(R[_e]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,st,0)}s.blitFramebuffer(0,0,V,$,0,0,V,$,Q,s.NEAREST),c===!0&&(yt.length=0,H.length=0,yt.push(s.COLOR_ATTACHMENT0+_e),L.depthBuffer&&L.resolveDepthBuffer===!1&&(yt.push(K),H.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,H)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),de)for(let _e=0;_e<R.length;_e++){t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,Ae.__webglColorRenderbuffer[_e]);let st=n.get(R[_e]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.TEXTURE_2D,st,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let R=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function et(L){return Math.min(i.maxSamples,L.samples)}function tt(L){let R=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ue(L){let R=o.render.frame;h.get(L)!==R&&(h.set(L,R),L.update())}function bt(L,R){let V=L.colorSpace,$=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==dn&&V!==Zi&&(Qe.getTransfer(V)===xt?($!==Un||Q!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),R}function Le(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=N,this.setTexture2D=F,this.setTexture2DArray=U,this.setTexture3D=G,this.setTextureCube=B,this.rebindTextures=Oe,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=tt}function fy(s,e){function t(n,i=Zi){let r,o=Qe.getTransfer(i);if(n===Ci)return s.UNSIGNED_BYTE;if(n===vu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===yu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Pp)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Cp)return s.BYTE;if(n===Ip)return s.SHORT;if(n===Mo)return s.UNSIGNED_SHORT;if(n===_u)return s.INT;if(n===ys)return s.UNSIGNED_INT;if(n===Zn)return s.FLOAT;if(n===Do)return s.HALF_FLOAT;if(n===Lp)return s.ALPHA;if(n===Dp)return s.RGB;if(n===Un)return s.RGBA;if(n===Np)return s.LUMINANCE;if(n===Up)return s.LUMINANCE_ALPHA;if(n===ar)return s.DEPTH_COMPONENT;if(n===mr)return s.DEPTH_STENCIL;if(n===Mu)return s.RED;if(n===Eu)return s.RED_INTEGER;if(n===Fp)return s.RG;if(n===Su)return s.RG_INTEGER;if(n===bu)return s.RGBA_INTEGER;if(n===Oa||n===Ba||n===Ha||n===za)if(o===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oh||n===ah||n===ch||n===lh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ah)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ch)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hh||n===uh||n===dh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hh||n===uh)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fh||n===ph||n===mh||n===gh||n===xh||n===_h||n===vh||n===yh||n===Mh||n===Eh||n===Sh||n===bh||n===wh||n===Th)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ph)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_h)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wh)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Th)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ka||n===Ah||n===Rh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ka)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Op||n===Ch||n===Ih||n===Ph)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ka)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ih)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var qh=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},qt=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},py={type:"move"},mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(py)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},my=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gy=`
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

}`,Yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Yt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new kt({vertexShader:my,fragmentShader:gy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zh=class extends ji{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=new Yh,g=t.getContextAttributes(),p=null,_=null,y=[],v=[],A=new le,b=null,T=new Ht;T.viewport=new $e;let S=new Ht;S.viewport=new $e;let M=[T,S],E=new qh,P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ne=y[Y];return ne===void 0&&(ne=new mo,y[Y]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Y){let ne=y[Y];return ne===void 0&&(ne=new mo,y[Y]=ne),ne.getGripSpace()},this.getHand=function(Y){let ne=y[Y];return ne===void 0&&(ne=new mo,y[Y]=ne),ne.getHandSpace()};function D(Y){let ne=v.indexOf(Y.inputSource);if(ne===-1)return;let xe=y[ne];xe!==void 0&&(xe.update(Y.inputSource,Y.frame,l||o),xe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function I(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",I),i.removeEventListener("inputsourceschange",F);for(let Y=0;Y<y.length;Y++){let ne=v[Y];ne!==null&&(v[Y]=null,y[Y].disconnect(ne))}P=null,N=null,x.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,_=null,Ee.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",I),i.addEventListener("inputsourceschange",F),g.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(A),i.renderState.layers===void 0){let ne={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ne),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Fn(f.framebufferWidth,f.framebufferHeight,{format:Un,type:Ci,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ne=null,xe=null,he=null;g.depth&&(he=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=g.stencil?mr:ar,xe=g.stencil?pr:ys);let Ce={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Ce),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Fn(d.textureWidth,d.textureHeight,{format:Un,type:Ci,depthTexture:new Ja(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Ee.setContext(i),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function F(Y){for(let ne=0;ne<Y.removed.length;ne++){let xe=Y.removed[ne],he=v.indexOf(xe);he>=0&&(v[he]=null,y[he].disconnect(xe))}for(let ne=0;ne<Y.added.length;ne++){let xe=Y.added[ne],he=v.indexOf(xe);if(he===-1){for(let Ne=0;Ne<y.length;Ne++)if(Ne>=v.length){v.push(xe),he=Ne;break}else if(v[Ne]===null){v[Ne]=xe,he=Ne;break}if(he===-1)break}let Ce=y[he];Ce&&Ce.connect(xe)}}let U=new w,G=new w;function B(Y,ne,xe){U.setFromMatrixPosition(ne.matrixWorld),G.setFromMatrixPosition(xe.matrixWorld);let he=U.distanceTo(G),Ce=ne.projectionMatrix.elements,Ne=xe.projectionMatrix.elements,Oe=Ce[14]/(Ce[10]-1),pt=Ce[14]/(Ce[10]+1),Ge=(Ce[9]+1)/Ce[5],yt=(Ce[9]-1)/Ce[5],H=(Ce[8]-1)/Ce[0],jt=(Ne[8]+1)/Ne[0],et=Oe*H,tt=Oe*jt,Ue=he/(-H+jt),bt=Ue*-H;if(ne.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(bt),Y.translateZ(Ue),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ce[10]===-1)Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let Le=Oe+Ue,L=pt+Ue,R=et-bt,V=tt+(he-bt),$=Ge*pt/L*Le,Q=yt*pt/L*Le;Y.projectionMatrix.makePerspective(R,V,$,Q,Le,L),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function j(Y,ne){ne===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ne.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let ne=Y.near,xe=Y.far;x.texture!==null&&(x.depthNear>0&&(ne=x.depthNear),x.depthFar>0&&(xe=x.depthFar)),E.near=S.near=T.near=ne,E.far=S.far=T.far=xe,(P!==E.near||N!==E.far)&&(i.updateRenderState({depthNear:E.near,depthFar:E.far}),P=E.near,N=E.far),T.layers.mask=Y.layers.mask|2,S.layers.mask=Y.layers.mask|4,E.layers.mask=T.layers.mask|S.layers.mask;let he=Y.parent,Ce=E.cameras;j(E,he);for(let Ne=0;Ne<Ce.length;Ne++)j(Ce[Ne],he);Ce.length===2?B(E,T,S):E.projectionMatrix.copy(T.projectionMatrix),ee(Y,E,he)};function ee(Y,ne,xe){xe===null?Y.matrix.copy(ne.matrixWorld):(Y.matrix.copy(xe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ne.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=_r*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(E)};let se=null;function Me(Y,ne){if(h=ne.getViewerPose(l||o),m=ne,h!==null){let xe=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let he=!1;xe.length!==E.cameras.length&&(E.cameras.length=0,he=!0);for(let Ne=0;Ne<xe.length;Ne++){let Oe=xe[Ne],pt=null;if(f!==null)pt=f.getViewport(Oe);else{let yt=u.getViewSubImage(d,Oe);pt=yt.viewport,Ne===0&&(e.setRenderTargetTextures(_,yt.colorTexture,d.ignoreDepthValues?void 0:yt.depthStencilTexture),e.setRenderTarget(_))}let Ge=M[Ne];Ge===void 0&&(Ge=new Ht,Ge.layers.enable(Ne),Ge.viewport=new $e,M[Ne]=Ge),Ge.matrix.fromArray(Oe.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(Oe.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(pt.x,pt.y,pt.width,pt.height),Ne===0&&(E.matrix.copy(Ge.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),he===!0&&E.cameras.push(Ge)}let Ce=i.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){let Ne=u.getDepthInformation(xe[0]);Ne&&Ne.isValid&&Ne.texture&&x.init(e,Ne,i.renderState)}}for(let xe=0;xe<y.length;xe++){let he=v[xe],Ce=y[xe];he!==null&&Ce!==void 0&&Ce.update(he,ne,l||o)}se&&se(Y,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),m=null}let Ee=new Wp;Ee.setAnimationLoop(Me),this.setAnimationLoop=function(Y){se=Y},this.dispose=function(){}}},xs=new Pt,xy=new ge;function _y(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Gp(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,_,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ln&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ln&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,xs.copy(v),xs.x*=-1,xs.y*=-1,xs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),g.envMapRotation.value.setFromMatrix4(xy.makeRotationFromEuler(xs)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function vy(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function l(_,y){let v=i[_.id];v===void 0&&(m(_),v=h(_),i[_.id]=v,_.addEventListener("dispose",g));let A=y.program;n.updateUBOMapping(_,A);let b=e.render.frame;r[_.id]!==b&&(d(_),r[_.id]=b)}function h(_){let y=u();_.__bindingPointIndex=y;let v=s.createBuffer(),A=_.__size,b=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,A,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=i[_.id],v=_.uniforms,A=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let b=0,T=v.length;b<T;b++){let S=Array.isArray(v[b])?v[b]:[v[b]];for(let M=0,E=S.length;M<E;M++){let P=S[M];if(f(P,b,M,A)===!0){let N=P.__offset,D=Array.isArray(P.value)?P.value:[P.value],I=0;for(let F=0;F<D.length;F++){let U=D[F],G=x(U);typeof U=="number"||typeof U=="boolean"?(P.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,N+I,P.__data)):U.isMatrix3?(P.__data[0]=U.elements[0],P.__data[1]=U.elements[1],P.__data[2]=U.elements[2],P.__data[3]=0,P.__data[4]=U.elements[3],P.__data[5]=U.elements[4],P.__data[6]=U.elements[5],P.__data[7]=0,P.__data[8]=U.elements[6],P.__data[9]=U.elements[7],P.__data[10]=U.elements[8],P.__data[11]=0):(U.toArray(P.__data,I),I+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,y,v,A){let b=_.value,T=y+"_"+v;if(A[T]===void 0)return typeof b=="number"||typeof b=="boolean"?A[T]=b:A[T]=b.clone(),!0;{let S=A[T];if(typeof b=="number"||typeof b=="boolean"){if(S!==b)return A[T]=b,!0}else if(S.equals(b)===!1)return S.copy(b),!0}return!1}function m(_){let y=_.uniforms,v=0,A=16;for(let T=0,S=y.length;T<S;T++){let M=Array.isArray(y[T])?y[T]:[y[T]];for(let E=0,P=M.length;E<P;E++){let N=M[E],D=Array.isArray(N.value)?N.value:[N.value];for(let I=0,F=D.length;I<F;I++){let U=D[I],G=x(U),B=v%A,j=B%G.boundary,ee=B+j;v+=j,ee!==0&&A-ee<G.storage&&(v+=A-ee),N.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=G.storage}}}let b=v%A;return b>0&&(v+=A-b),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var ja=class{constructor(e={}){let{canvas:t=bg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dt,this.toneMapping=Ji,this.toneMappingExposure=1;let v=this,A=!1,b=0,T=0,S=null,M=-1,E=null,P=new $e,N=new $e,D=null,I=new ae(0),F=0,U=t.width,G=t.height,B=1,j=null,ee=null,se=new $e(0,0,U,G),Me=new $e(0,0,U,G),Ee=!1,Y=new So,ne=!1,xe=!1,he=new ge,Ce=new ge,Ne=new w,Oe=new $e,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function yt(){return S===null?B:1}let H=n;function jt(C,z){return t.getContext(C,z)}try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",fe,!1),H===null){let z="webgl2";if(H=jt(z,C),H===null)throw jt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let et,tt,Ue,bt,Le,L,R,V,$,Q,K,Ae,de,_e,st,re,ve,Fe,Be,ye,nt,qe,Mt,O;function ue(){et=new U_(H),et.init(),qe=new fy(H,et),tt=new C_(H,et,e,qe),Ue=new hy(H,et),tt.reverseDepthBuffer&&d&&Ue.buffers.depth.setReversed(!0),bt=new B_(H),Le=new Jv,L=new dy(H,et,Ue,Le,tt,qe,bt),R=new P_(v),V=new N_(v),$=new Xg(H),Mt=new A_(H,$),Q=new F_(H,$,bt,Mt),K=new z_(H,Q,$,bt),Be=new H_(H,tt,L),re=new I_(Le),Ae=new $v(v,R,V,et,tt,Mt,re),de=new _y(v,Le),_e=new Qv,st=new ry(et),Fe=new T_(v,R,V,Ue,K,f,c),ve=new cy(v,K,tt),O=new vy(H,bt,tt,Ue),ye=new R_(H,et,bt),nt=new O_(H,et,bt),bt.programs=Ae.programs,v.capabilities=tt,v.extensions=et,v.properties=Le,v.renderLists=_e,v.shadowMap=ve,v.state=Ue,v.info=bt}ue();let Z=new Zh(v,H);this.xr=Z,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let C=et.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=et.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(C){C!==void 0&&(B=C,this.setSize(U,G,!1))},this.getSize=function(C){return C.set(U,G)},this.setSize=function(C,z,W=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,G=z,t.width=Math.floor(C*B),t.height=Math.floor(z*B),W===!0&&(t.style.width=C+"px",t.style.height=z+"px"),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(U*B,G*B).floor()},this.setDrawingBufferSize=function(C,z,W){U=C,G=z,B=W,t.width=Math.floor(C*W),t.height=Math.floor(z*W),this.setViewport(0,0,C,z)},this.getCurrentViewport=function(C){return C.copy(P)},this.getViewport=function(C){return C.copy(se)},this.setViewport=function(C,z,W,X){C.isVector4?se.set(C.x,C.y,C.z,C.w):se.set(C,z,W,X),Ue.viewport(P.copy(se).multiplyScalar(B).round())},this.getScissor=function(C){return C.copy(Me)},this.setScissor=function(C,z,W,X){C.isVector4?Me.set(C.x,C.y,C.z,C.w):Me.set(C,z,W,X),Ue.scissor(N.copy(Me).multiplyScalar(B).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(C){Ue.setScissorTest(Ee=C)},this.setOpaqueSort=function(C){j=C},this.setTransparentSort=function(C){ee=C},this.getClearColor=function(C){return C.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(C=!0,z=!0,W=!0){let X=0;if(C){let k=!1;if(S!==null){let oe=S.texture.format;k=oe===bu||oe===Su||oe===Eu}if(k){let oe=S.texture.type,pe=oe===Ci||oe===ys||oe===Mo||oe===pr||oe===vu||oe===yu,Se=Fe.getClearColor(),be=Fe.getClearAlpha(),ze=Se.r,Xe=Se.g,we=Se.b;pe?(m[0]=ze,m[1]=Xe,m[2]=we,m[3]=be,H.clearBufferuiv(H.COLOR,0,m)):(x[0]=ze,x[1]=Xe,x[2]=we,x[3]=be,H.clearBufferiv(H.COLOR,0,x))}else X|=H.COLOR_BUFFER_BIT}z&&(X|=H.DEPTH_BUFFER_BIT),W&&(X|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),_e.dispose(),st.dispose(),Le.dispose(),R.dispose(),V.dispose(),K.dispose(),Mt.dispose(),O.dispose(),Ae.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Zd),Z.removeEventListener("sessionend",Kd),us.stop()};function J(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let C=bt.autoReset,z=ve.enabled,W=ve.autoUpdate,X=ve.needsUpdate,k=ve.type;ue(),bt.autoReset=C,ve.enabled=z,ve.autoUpdate=W,ve.needsUpdate=X,ve.type=k}function fe(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function We(C){let z=C.target;z.removeEventListener("dispose",We),Lt(z)}function Lt(C){on(C),Le.remove(C)}function on(C){let z=Le.get(C).programs;z!==void 0&&(z.forEach(function(W){Ae.releaseProgram(W)}),C.isShaderMaterial&&Ae.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,W,X,k,oe){z===null&&(z=pt);let pe=k.isMesh&&k.matrixWorld.determinant()<0,Se=vm(C,z,W,X,k);Ue.setMaterial(X,pe);let be=W.index,ze=1;if(X.wireframe===!0){if(be=Q.getWireframeAttribute(W),be===void 0)return;ze=2}let Xe=W.drawRange,we=W.attributes.position,ct=Xe.start*ze,Et=(Xe.start+Xe.count)*ze;oe!==null&&(ct=Math.max(ct,oe.start*ze),Et=Math.min(Et,(oe.start+oe.count)*ze)),be!==null?(ct=Math.max(ct,0),Et=Math.min(Et,be.count)):we!=null&&(ct=Math.max(ct,0),Et=Math.min(Et,we.count));let wt=Et-ct;if(wt<0||wt===1/0)return;Mt.setup(k,X,Se,W,be);let vn,ht=ye;if(be!==null&&(vn=$.get(be),ht=nt,ht.setIndex(vn)),k.isMesh)X.wireframe===!0?(Ue.setLineWidth(X.wireframeLinewidth*yt()),ht.setMode(H.LINES)):ht.setMode(H.TRIANGLES);else if(k.isLine){let Re=X.linewidth;Re===void 0&&(Re=1),Ue.setLineWidth(Re*yt()),k.isLineSegments?ht.setMode(H.LINES):k.isLineLoop?ht.setMode(H.LINE_LOOP):ht.setMode(H.LINE_STRIP)}else k.isPoints?ht.setMode(H.POINTS):k.isSprite&&ht.setMode(H.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ht.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ht.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Re=k._multiDrawStarts,mi=k._multiDrawCounts,ut=k._multiDrawCount,Gn=be?$.get(be).bytesPerElement:1,Bs=Le.get(X).currentProgram.getUniforms();for(let Tn=0;Tn<ut;Tn++)Bs.setValue(H,"_gl_DrawID",Tn),ht.render(Re[Tn]/Gn,mi[Tn])}else if(k.isInstancedMesh)ht.renderInstances(ct,wt,k.count);else if(W.isInstancedBufferGeometry){let Re=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,mi=Math.min(W.instanceCount,Re);ht.renderInstances(ct,wt,mi)}else ht.render(ct,wt)};function mt(C,z,W){C.transparent===!0&&C.side===Rt&&C.forceSinglePass===!1?(C.side=ln,C.needsUpdate=!0,ta(C,z,W),C.side=ni,C.needsUpdate=!0,ta(C,z,W),C.side=Rt):ta(C,z,W)}this.compile=function(C,z,W=null){W===null&&(W=C),p=st.get(W),p.init(z),y.push(p),W.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),C!==W&&C.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let X=new Set;return C.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let oe=k.material;if(oe)if(Array.isArray(oe))for(let pe=0;pe<oe.length;pe++){let Se=oe[pe];mt(Se,W,k),X.add(Se)}else mt(oe,W,k),X.add(oe)}),y.pop(),p=null,X},this.compileAsync=function(C,z,W=null){let X=this.compile(C,z,W);return new Promise(k=>{function oe(){if(X.forEach(function(pe){Le.get(pe).currentProgram.isReady()&&X.delete(pe)}),X.size===0){k(C);return}setTimeout(oe,10)}et.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Vn=null;function pi(C){Vn&&Vn(C)}function Zd(){us.stop()}function Kd(){us.start()}let us=new Wp;us.setAnimationLoop(pi),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(C){Vn=C,Z.setAnimationLoop(C),C===null?us.stop():us.start()},Z.addEventListener("sessionstart",Zd),Z.addEventListener("sessionend",Kd),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(z),z=Z.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,z,S),p=st.get(C,y.length),p.init(z),y.push(p),Ce.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Y.setFromProjectionMatrix(Ce),xe=this.localClippingEnabled,ne=re.init(this.clippingPlanes,xe),g=_e.get(C,_.length),g.init(),_.push(g),Z.enabled===!0&&Z.isPresenting===!0){let oe=v.xr.getDepthSensingMesh();oe!==null&&dl(oe,z,-1/0,v.sortObjects)}dl(C,z,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(j,ee),Ge=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Ge&&Fe.addToRenderList(g,C),this.info.render.frame++,ne===!0&&re.beginShadows();let W=p.state.shadowsArray;ve.render(W,C,z),ne===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,k=g.transmissive;if(p.setupLights(),z.isArrayCamera){let oe=z.cameras;if(k.length>0)for(let pe=0,Se=oe.length;pe<Se;pe++){let be=oe[pe];Jd(X,k,C,be)}Ge&&Fe.render(C);for(let pe=0,Se=oe.length;pe<Se;pe++){let be=oe[pe];$d(g,C,be,be.viewport)}}else k.length>0&&Jd(X,k,C,z),Ge&&Fe.render(C),$d(g,C,z);S!==null&&(L.updateMultisampleRenderTarget(S),L.updateRenderTargetMipmap(S)),C.isScene===!0&&C.onAfterRender(v,C,z),Mt.resetDefaultState(),M=-1,E=null,y.pop(),y.length>0?(p=y[y.length-1],ne===!0&&re.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function dl(C,z,W,X){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)W=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Y.intersectsSprite(C)){X&&Oe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ce);let pe=K.update(C),Se=C.material;Se.visible&&g.push(C,pe,Se,W,Oe.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Y.intersectsObject(C))){let pe=K.update(C),Se=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Oe.copy(C.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Oe.copy(pe.boundingSphere.center)),Oe.applyMatrix4(C.matrixWorld).applyMatrix4(Ce)),Array.isArray(Se)){let be=pe.groups;for(let ze=0,Xe=be.length;ze<Xe;ze++){let we=be[ze],ct=Se[we.materialIndex];ct&&ct.visible&&g.push(C,pe,ct,W,Oe.z,we)}}else Se.visible&&g.push(C,pe,Se,W,Oe.z,null)}}let oe=C.children;for(let pe=0,Se=oe.length;pe<Se;pe++)dl(oe[pe],z,W,X)}function $d(C,z,W,X){let k=C.opaque,oe=C.transmissive,pe=C.transparent;p.setupLightsView(W),ne===!0&&re.setGlobalState(v.clippingPlanes,W),X&&Ue.viewport(P.copy(X)),k.length>0&&ea(k,z,W),oe.length>0&&ea(oe,z,W),pe.length>0&&ea(pe,z,W),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function Jd(C,z,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Fn(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Do:Ci,minFilter:yn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));let oe=p.state.transmissionRenderTarget[X.id],pe=X.viewport||P;oe.setSize(pe.z,pe.w);let Se=v.getRenderTarget();v.setRenderTarget(oe),v.getClearColor(I),F=v.getClearAlpha(),F<1&&v.setClearColor(16777215,.5),v.clear(),Ge&&Fe.render(W);let be=v.toneMapping;v.toneMapping=Ji;let ze=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),ne===!0&&re.setGlobalState(v.clippingPlanes,X),ea(C,W,X),L.updateMultisampleRenderTarget(oe),L.updateRenderTargetMipmap(oe),et.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let we=0,ct=z.length;we<ct;we++){let Et=z[we],wt=Et.object,vn=Et.geometry,ht=Et.material,Re=Et.group;if(ht.side===Rt&&wt.layers.test(X.layers)){let mi=ht.side;ht.side=ln,ht.needsUpdate=!0,jd(wt,W,X,vn,ht,Re),ht.side=mi,ht.needsUpdate=!0,Xe=!0}}Xe===!0&&(L.updateMultisampleRenderTarget(oe),L.updateRenderTargetMipmap(oe))}v.setRenderTarget(Se),v.setClearColor(I,F),ze!==void 0&&(X.viewport=ze),v.toneMapping=be}function ea(C,z,W){let X=z.isScene===!0?z.overrideMaterial:null;for(let k=0,oe=C.length;k<oe;k++){let pe=C[k],Se=pe.object,be=pe.geometry,ze=X===null?pe.material:X,Xe=pe.group;Se.layers.test(W.layers)&&jd(Se,z,W,be,ze,Xe)}}function jd(C,z,W,X,k,oe){C.onBeforeRender(v,z,W,X,k,oe),C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),k.onBeforeRender(v,z,W,X,C,oe),k.transparent===!0&&k.side===Rt&&k.forceSinglePass===!1?(k.side=ln,k.needsUpdate=!0,v.renderBufferDirect(W,z,X,k,C,oe),k.side=ni,k.needsUpdate=!0,v.renderBufferDirect(W,z,X,k,C,oe),k.side=Rt):v.renderBufferDirect(W,z,X,k,C,oe),C.onAfterRender(v,z,W,X,k,oe)}function ta(C,z,W){z.isScene!==!0&&(z=pt);let X=Le.get(C),k=p.state.lights,oe=p.state.shadowsArray,pe=k.state.version,Se=Ae.getParameters(C,k.state,oe,z,W),be=Ae.getProgramCacheKey(Se),ze=X.programs;X.environment=C.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(C.isMeshStandardMaterial?V:R).get(C.envMap||X.environment),X.envMapRotation=X.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,ze===void 0&&(C.addEventListener("dispose",We),ze=new Map,X.programs=ze);let Xe=ze.get(be);if(Xe!==void 0){if(X.currentProgram===Xe&&X.lightsStateVersion===pe)return ef(C,Se),Xe}else Se.uniforms=Ae.getUniforms(C),C.onBeforeCompile(Se,v),Xe=Ae.acquireProgram(Se,be),ze.set(be,Xe),X.uniforms=Se.uniforms;let we=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(we.clippingPlanes=re.uniform),ef(C,Se),X.needsLights=Mm(C),X.lightsStateVersion=pe,X.needsLights&&(we.ambientLightColor.value=k.state.ambient,we.lightProbe.value=k.state.probe,we.directionalLights.value=k.state.directional,we.directionalLightShadows.value=k.state.directionalShadow,we.spotLights.value=k.state.spot,we.spotLightShadows.value=k.state.spotShadow,we.rectAreaLights.value=k.state.rectArea,we.ltc_1.value=k.state.rectAreaLTC1,we.ltc_2.value=k.state.rectAreaLTC2,we.pointLights.value=k.state.point,we.pointLightShadows.value=k.state.pointShadow,we.hemisphereLights.value=k.state.hemi,we.directionalShadowMap.value=k.state.directionalShadowMap,we.directionalShadowMatrix.value=k.state.directionalShadowMatrix,we.spotShadowMap.value=k.state.spotShadowMap,we.spotLightMatrix.value=k.state.spotLightMatrix,we.spotLightMap.value=k.state.spotLightMap,we.pointShadowMap.value=k.state.pointShadowMap,we.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=Xe,X.uniformsList=null,Xe}function Qd(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=hr.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function ef(C,z){let W=Le.get(C);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function vm(C,z,W,X,k){z.isScene!==!0&&(z=pt),L.resetTextureUnits();let oe=z.fog,pe=X.isMeshStandardMaterial?z.environment:null,Se=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:dn,be=(X.isMeshStandardMaterial?V:R).get(X.envMap||pe),ze=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Xe=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),we=!!W.morphAttributes.position,ct=!!W.morphAttributes.normal,Et=!!W.morphAttributes.color,wt=Ji;X.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(wt=v.toneMapping);let vn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ht=vn!==void 0?vn.length:0,Re=Le.get(X),mi=p.state.lights;if(ne===!0&&(xe===!0||C!==E)){let Dn=C===E&&X.id===M;re.setState(X,C,Dn)}let ut=!1;X.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==mi.state.version||Re.outputColorSpace!==Se||k.isBatchedMesh&&Re.batching===!1||!k.isBatchedMesh&&Re.batching===!0||k.isBatchedMesh&&Re.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Re.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Re.instancing===!1||!k.isInstancedMesh&&Re.instancing===!0||k.isSkinnedMesh&&Re.skinning===!1||!k.isSkinnedMesh&&Re.skinning===!0||k.isInstancedMesh&&Re.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Re.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Re.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Re.instancingMorph===!1&&k.morphTexture!==null||Re.envMap!==be||X.fog===!0&&Re.fog!==oe||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==re.numPlanes||Re.numIntersection!==re.numIntersection)||Re.vertexAlphas!==ze||Re.vertexTangents!==Xe||Re.morphTargets!==we||Re.morphNormals!==ct||Re.morphColors!==Et||Re.toneMapping!==wt||Re.morphTargetsCount!==ht)&&(ut=!0):(ut=!0,Re.__version=X.version);let Gn=Re.currentProgram;ut===!0&&(Gn=ta(X,z,k));let Bs=!1,Tn=!1,Jr=!1,Tt=Gn.getUniforms(),ti=Re.uniforms;if(Ue.useProgram(Gn.program)&&(Bs=!0,Tn=!0,Jr=!0),X.id!==M&&(M=X.id,Tn=!0),Bs||E!==C){Ue.buffers.depth.getReversed()?(he.copy(C.projectionMatrix),Tg(he),Ag(he),Tt.setValue(H,"projectionMatrix",he)):Tt.setValue(H,"projectionMatrix",C.projectionMatrix),Tt.setValue(H,"viewMatrix",C.matrixWorldInverse);let zi=Tt.map.cameraPosition;zi!==void 0&&zi.setValue(H,Ne.setFromMatrixPosition(C.matrixWorld)),tt.logarithmicDepthBuffer&&Tt.setValue(H,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Tt.setValue(H,"isOrthographic",C.isOrthographicCamera===!0),E!==C&&(E=C,Tn=!0,Jr=!0)}if(k.isSkinnedMesh){Tt.setOptional(H,k,"bindMatrix"),Tt.setOptional(H,k,"bindMatrixInverse");let Dn=k.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),Tt.setValue(H,"boneTexture",Dn.boneTexture,L))}k.isBatchedMesh&&(Tt.setOptional(H,k,"batchingTexture"),Tt.setValue(H,"batchingTexture",k._matricesTexture,L),Tt.setOptional(H,k,"batchingIdTexture"),Tt.setValue(H,"batchingIdTexture",k._indirectTexture,L),Tt.setOptional(H,k,"batchingColorTexture"),k._colorsTexture!==null&&Tt.setValue(H,"batchingColorTexture",k._colorsTexture,L));let jr=W.morphAttributes;if((jr.position!==void 0||jr.normal!==void 0||jr.color!==void 0)&&Be.update(k,W,Gn),(Tn||Re.receiveShadow!==k.receiveShadow)&&(Re.receiveShadow=k.receiveShadow,Tt.setValue(H,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(ti.envMap.value=be,ti.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(ti.envMapIntensity.value=z.environmentIntensity),Tn&&(Tt.setValue(H,"toneMappingExposure",v.toneMappingExposure),Re.needsLights&&ym(ti,Jr),oe&&X.fog===!0&&de.refreshFogUniforms(ti,oe),de.refreshMaterialUniforms(ti,X,B,G,p.state.transmissionRenderTarget[C.id]),hr.upload(H,Qd(Re),ti,L)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(hr.upload(H,Qd(Re),ti,L),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Tt.setValue(H,"center",k.center),Tt.setValue(H,"modelViewMatrix",k.modelViewMatrix),Tt.setValue(H,"normalMatrix",k.normalMatrix),Tt.setValue(H,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Dn=X.uniformsGroups;for(let zi=0,ki=Dn.length;zi<ki;zi++){let tf=Dn[zi];O.update(tf,Gn),O.bind(tf,Gn)}}return Gn}function ym(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function Mm(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(C,z,W){Le.get(C.texture).__webglTexture=z,Le.get(C.depthTexture).__webglTexture=W;let X=Le.get(C);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,z){let W=Le.get(C);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(C,z=0,W=0){S=C,b=z,T=W;let X=!0,k=null,oe=!1,pe=!1;if(C){let be=Le.get(C);if(be.__useDefaultFramebuffer!==void 0)Ue.bindFramebuffer(H.FRAMEBUFFER,null),X=!1;else if(be.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(be.__hasExternalTextures)L.rebindTextures(C,Le.get(C.texture).__webglTexture,Le.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let we=C.depthTexture;if(be.__boundDepthTexture!==we){if(we!==null&&Le.has(we)&&(C.width!==we.image.width||C.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}let ze=C.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(pe=!0);let Xe=Le.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Xe[z])?k=Xe[z][W]:k=Xe[z],oe=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?k=Le.get(C).__webglMultisampledFramebuffer:Array.isArray(Xe)?k=Xe[W]:k=Xe,P.copy(C.viewport),N.copy(C.scissor),D=C.scissorTest}else P.copy(se).multiplyScalar(B).floor(),N.copy(Me).multiplyScalar(B).floor(),D=Ee;if(Ue.bindFramebuffer(H.FRAMEBUFFER,k)&&X&&Ue.drawBuffers(C,k),Ue.viewport(P),Ue.scissor(N),Ue.setScissorTest(D),oe){let be=Le.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+z,be.__webglTexture,W)}else if(pe){let be=Le.get(C.texture),ze=z||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,be.__webglTexture,W||0,ze)}M=-1},this.readRenderTargetPixels=function(C,z,W,X,k,oe,pe){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Le.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&pe!==void 0&&(Se=Se[pe]),Se){Ue.bindFramebuffer(H.FRAMEBUFFER,Se);try{let be=C.texture,ze=be.format,Xe=be.type;if(!tt.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-X&&W>=0&&W<=C.height-k&&H.readPixels(z,W,X,k,qe.convert(ze),qe.convert(Xe),oe)}finally{let be=S!==null?Le.get(S).__webglFramebuffer:null;Ue.bindFramebuffer(H.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(C,z,W,X,k,oe,pe){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Le.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&pe!==void 0&&(Se=Se[pe]),Se){let be=C.texture,ze=be.format,Xe=be.type;if(!tt.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=C.width-X&&W>=0&&W<=C.height-k){Ue.bindFramebuffer(H.FRAMEBUFFER,Se);let we=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,we),H.bufferData(H.PIXEL_PACK_BUFFER,oe.byteLength,H.STREAM_READ),H.readPixels(z,W,X,k,qe.convert(ze),qe.convert(Xe),0);let ct=S!==null?Le.get(S).__webglFramebuffer:null;Ue.bindFramebuffer(H.FRAMEBUFFER,ct);let Et=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await wg(H,Et,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,we),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,oe),H.deleteBuffer(we),H.deleteSync(Et),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,z=null,W=0){C.isTexture!==!0&&(ho("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,C=arguments[1]);let X=Math.pow(2,-W),k=Math.floor(C.image.width*X),oe=Math.floor(C.image.height*X),pe=z!==null?z.x:0,Se=z!==null?z.y:0;L.setTexture2D(C,0),H.copyTexSubImage2D(H.TEXTURE_2D,W,0,0,pe,Se,k,oe),Ue.unbindTexture()},this.copyTextureToTexture=function(C,z,W=null,X=null,k=0){C.isTexture!==!0&&(ho("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,C=arguments[1],z=arguments[2],k=arguments[3]||0,W=null);let oe,pe,Se,be,ze,Xe,we,ct,Et,wt=C.isCompressedTexture?C.mipmaps[k]:C.image;W!==null?(oe=W.max.x-W.min.x,pe=W.max.y-W.min.y,Se=W.isBox3?W.max.z-W.min.z:1,be=W.min.x,ze=W.min.y,Xe=W.isBox3?W.min.z:0):(oe=wt.width,pe=wt.height,Se=wt.depth||1,be=0,ze=0,Xe=0),X!==null?(we=X.x,ct=X.y,Et=X.z):(we=0,ct=0,Et=0);let vn=qe.convert(z.format),ht=qe.convert(z.type),Re;z.isData3DTexture?(L.setTexture3D(z,0),Re=H.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(L.setTexture2DArray(z,0),Re=H.TEXTURE_2D_ARRAY):(L.setTexture2D(z,0),Re=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,z.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,z.unpackAlignment);let mi=H.getParameter(H.UNPACK_ROW_LENGTH),ut=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Gn=H.getParameter(H.UNPACK_SKIP_PIXELS),Bs=H.getParameter(H.UNPACK_SKIP_ROWS),Tn=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,wt.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,wt.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,be),H.pixelStorei(H.UNPACK_SKIP_ROWS,ze),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Xe);let Jr=C.isDataArrayTexture||C.isData3DTexture,Tt=z.isDataArrayTexture||z.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let ti=Le.get(C),jr=Le.get(z),Dn=Le.get(ti.__renderTarget),zi=Le.get(jr.__renderTarget);Ue.bindFramebuffer(H.READ_FRAMEBUFFER,Dn.__webglFramebuffer),Ue.bindFramebuffer(H.DRAW_FRAMEBUFFER,zi.__webglFramebuffer);for(let ki=0;ki<Se;ki++)Jr&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Le.get(C).__webglTexture,k,Xe+ki),C.isDepthTexture?(Tt&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Le.get(z).__webglTexture,k,Et+ki),H.blitFramebuffer(be,ze,oe,pe,we,ct,oe,pe,H.DEPTH_BUFFER_BIT,H.NEAREST)):Tt?H.copyTexSubImage3D(Re,k,we,ct,Et+ki,be,ze,oe,pe):H.copyTexSubImage2D(Re,k,we,ct,Et+ki,be,ze,oe,pe);Ue.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Tt?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(Re,k,we,ct,Et,oe,pe,Se,vn,ht,wt.data):z.isCompressedArrayTexture?H.compressedTexSubImage3D(Re,k,we,ct,Et,oe,pe,Se,vn,wt.data):H.texSubImage3D(Re,k,we,ct,Et,oe,pe,Se,vn,ht,wt):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,k,we,ct,oe,pe,vn,ht,wt.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,k,we,ct,wt.width,wt.height,vn,wt.data):H.texSubImage2D(H.TEXTURE_2D,k,we,ct,oe,pe,vn,ht,wt);H.pixelStorei(H.UNPACK_ROW_LENGTH,mi),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ut),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Gn),H.pixelStorei(H.UNPACK_SKIP_ROWS,Bs),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Tn),k===0&&z.generateMipmaps&&H.generateMipmap(Re),Ue.unbindTexture()},this.copyTextureToTexture3D=function(C,z,W=null,X=null,k=0){return C.isTexture!==!0&&(ho("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,C=arguments[2],z=arguments[3],k=arguments[4]||0),ho('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,z,W,X,k)},this.initRenderTarget=function(C){Le.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),Ue.unbindTexture()},this.resetState=function(){b=0,T=0,S=null,Ue.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var Qa=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ae(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},bo=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pt,this.environmentIntensity=1,this.environmentRotation=new Pt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ms=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Lh,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new w,xn=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Yn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Qi=class extends un{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qs,io=new w,er=new w,tr=new w,nr=new le,so=new le,Kp=new ge,Ea=new w,ro=new w,Sa=new w,ip=new le,zl=new le,sp=new le,Es=class extends _t{constructor(e=new Qi){if(super(),this.isSprite=!0,this.type="Sprite",Qs===void 0){Qs=new rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ms(t,5);Qs.setIndex([0,1,2,0,2,3]),Qs.setAttribute("position",new xn(n,3,0,!1)),Qs.setAttribute("uv",new xn(n,2,3,!1))}this.geometry=Qs,this.material=e,this.center=new le(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),er.setFromMatrixScale(this.matrixWorld),Kp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),tr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&er.multiplyScalar(-tr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;ba(Ea.set(-.5,-.5,0),tr,o,er,i,r),ba(ro.set(.5,-.5,0),tr,o,er,i,r),ba(Sa.set(.5,.5,0),tr,o,er,i,r),ip.set(0,0),zl.set(1,0),sp.set(1,1);let a=e.ray.intersectTriangle(Ea,ro,Sa,!1,io);if(a===null&&(ba(ro.set(-.5,.5,0),tr,o,er,i,r),zl.set(0,1),a=e.ray.intersectTriangle(Ea,Sa,ro,!1,io),a===null))return;let c=e.ray.origin.distanceTo(io);c<e.near||c>e.far||t.push({distance:c,point:io.clone(),uv:wi.getInterpolation(io,Ea,ro,Sa,ip,zl,sp,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ba(s,e,t,n,i,r){nr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(so.x=r*nr.x-i*nr.y,so.y=i*nr.x+r*nr.y):so.copy(nr),s.copy(e),s.x+=so.x,s.y+=so.y,s.applyMatrix4(Kp)}var rp=new w,op=new $e,ap=new $e,yy=new w,cp=new ge,wa=new w,kl=new Qt,lp=new ge,Vl=new vr,ec=class extends Ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=of,this.bindMatrix=new ge,this.bindMatrixInverse=new ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new zt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wa),this.boundingBox.expandByPoint(wa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wa),this.boundingSphere.expandByPoint(wa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kl.copy(this.boundingSphere),kl.applyMatrix4(i),e.ray.intersectsSphere(kl)!==!1&&(lp.copy(i).invert(),Vl.copy(e.ray).applyMatrix4(lp),!(this.boundingBox!==null&&Vl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Vl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new $e,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===of?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$m?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;op.fromBufferAttribute(i.attributes.skinIndex,e),ap.fromBufferAttribute(i.attributes.skinWeight,e),rp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=ap.getComponent(r);if(o!==0){let a=op.getComponent(r);cp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(yy.copy(rp).applyMatrix4(cp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},wo=class extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}},Cn=class extends Yt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=hn,h=hn,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hp=new ge,My=new ge,tc=class s{constructor(e=[],t=[]){this.uuid=Kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:My;hp.multiplyMatrices(a,t[r]),hp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Cn(t,e,e,Un,Zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new wo),this.bones.push(o),this.boneInverses.push(new ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Pi=class extends Ct{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ir=new ge,up=new ge,Ta=[],dp=new zt,Ey=new ge,oo=new Ke,ao=new Qt,es=class extends Ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ey)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),dp.copy(e.boundingBox).applyMatrix4(ir),this.boundingBox.union(dp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ir),ao.copy(e.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(oo.geometry=this.geometry,oo.material=this.material,oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(n),e.ray.intersectsSphere(ao)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ir),up.multiplyMatrices(n,ir),oo.matrixWorld=up,oo.raycast(e,Ta);for(let o=0,a=Ta.length;o<a;o++){let c=Ta[o];c.instanceId=r,c.object=this,t.push(c)}Ta.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cn(new Float32Array(i*this.count),i,this.count,Mu,Zn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ss=class extends un{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nc=new w,ic=new w,fp=new ge,co=new vr,Aa=new Qt,Gl=new w,pp=new w,Mr=class extends _t{constructor(e=new rt,t=new Ss){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)nc.fromBufferAttribute(t,i-1),ic.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=nc.distanceTo(ic);e.setAttribute("lineDistance",new Ie(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(i),Aa.radius+=r,e.ray.intersectsSphere(Aa)===!1)return;fp.copy(i).invert(),co.copy(e.ray).applyMatrix4(fp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=h.getX(x),_=h.getX(x+1),y=Ra(this,e,co,c,p,_);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=Ra(this,e,co,c,x,g);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=Ra(this,e,co,c,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=Ra(this,e,co,c,m-1,f);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ra(s,e,t,n,i,r){let o=s.geometry.attributes.position;if(nc.fromBufferAttribute(o,i),ic.fromBufferAttribute(o,r),t.distanceSqToSegment(nc,ic,Gl,pp)>n)return;Gl.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Gl);if(!(c<e.near||c>e.far))return{distance:c,point:pp.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var mp=new w,gp=new w,Er=class extends Mr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)mp.fromBufferAttribute(t,i),gp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+mp.distanceTo(gp);e.setAttribute("lineDistance",new Ie(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},sc=class extends Mr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ts=class extends un{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xp=new ge,Kh=new vr,Ca=new Qt,Ia=new w,bs=class extends _t{constructor(e=new rt,t=new ts){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(i),Ca.radius+=r,e.ray.intersectsSphere(Ca)===!1)return;xp.copy(i).invert(),Kh.copy(e.ray).applyMatrix4(xp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=l.getX(m);Ia.fromBufferAttribute(u,g),_p(Ia,g,c,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,x=f;m<x;m++)Ia.fromBufferAttribute(u,m),_p(Ia,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _p(s,e,t,n,i,r,o){let a=Kh.distanceSqToPoint(s);if(a<t){let c=new w;Kh.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Sr=class extends Yt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},$n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new le:new w);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new w,i=[],r=[],o=[],a=new w,c=new ge;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new w)}r[0]=new w,o[0]=new w;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ut(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Ut(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},rc=class extends $n{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new le){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$h=class extends rc{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Au(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Pa=new w,Wl=new Au,Xl=new Au,ql=new Au,Li=class extends $n{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new w){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Pa.subVectors(i[0],i[1]).add(i[0]),l=Pa);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Pa.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Pa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Wl.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,x,g),Xl.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,x,g),ql.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Wl.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Xl.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),ql.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Wl.calc(c),Xl.calc(c),ql.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new w().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vp(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function Sy(s,e){let t=1-s;return t*t*e}function by(s,e){return 2*(1-s)*s*e}function wy(s,e){return s*s*e}function go(s,e,t,n){return Sy(s,e)+by(s,t)+wy(s,n)}function Ty(s,e){let t=1-s;return t*t*t*e}function Ay(s,e){let t=1-s;return 3*t*t*s*e}function Ry(s,e){return 3*(1-s)*s*s*e}function Cy(s,e){return s*s*s*e}function xo(s,e,t,n,i){return Ty(s,e)+Ay(s,t)+Ry(s,n)+Cy(s,i)}var Jh=class extends $n{constructor(e=new le,t=new le,n=new le,i=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new le){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xo(e,i.x,r.x,o.x,a.x),xo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jh=class extends $n{constructor(e=new w,t=new w,n=new w,i=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new w){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xo(e,i.x,r.x,o.x,a.x),xo(e,i.y,r.y,o.y,a.y),xo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qh=class extends $n{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eu=class extends $n{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tu=class extends $n{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(go(e,i.x,r.x,o.x),go(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oc=class extends $n{constructor(e=new w,t=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(go(e,i.x,r.x,o.x),go(e,i.y,r.y,o.y),go(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nu=class extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(vp(a,c.x,l.x,h.x,u.x),vp(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new le().fromArray(i))}return this}},Iy=Object.freeze({__proto__:null,ArcCurve:$h,CatmullRomCurve3:Li,CubicBezierCurve:Jh,CubicBezierCurve3:jh,EllipseCurve:rc,LineCurve:Qh,LineCurve3:eu,QuadraticBezierCurve:tu,QuadraticBezierCurve3:oc,SplineCurve:nu});var To=class s extends rt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ut(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new w,d=new le,f=new w,m=new w,x=new w,g=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let _=0;_<=t;_++){let y=n+_*h*i,v=Math.sin(y),A=Math.cos(y);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*v,u.y=e[b].y,u.z=e[b].x*A,o.push(u.x,u.y,u.z),d.x=_/t,d.y=b/(e.length-1),a.push(d.x,d.y);let T=c[3*b+0]*v,S=c[3*b+1],M=c[3*b+0]*A;l.push(T,S,M)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let v=y+_*e.length,A=v,b=v+e.length,T=v+e.length+1,S=v+1;r.push(A,b,S),r.push(T,S,b)}this.setIndex(r),this.setAttribute("position",new Ie(o,3)),this.setAttribute("uv",new Ie(a,2)),this.setAttribute("normal",new Ie(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var br=class s extends rt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new w,h=new le;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(a,3)),this.setAttribute("uv",new Ie(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},iu=class s extends rt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],g=n/2,p=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ie(u,3)),this.setAttribute("normal",new Ie(d,3)),this.setAttribute("uv",new Ie(f,2));function _(){let v=new w,A=new w,b=0,T=(t-e)/n;for(let S=0;S<=r;S++){let M=[],E=S/r,P=E*(t-e)+e;for(let N=0;N<=i;N++){let D=N/i,I=D*c+a,F=Math.sin(I),U=Math.cos(I);A.x=P*F,A.y=-E*n+g,A.z=P*U,u.push(A.x,A.y,A.z),v.set(F,T,U).normalize(),d.push(v.x,v.y,v.z),f.push(D,1-E),M.push(m++)}x.push(M)}for(let S=0;S<i;S++)for(let M=0;M<r;M++){let E=x[M][S],P=x[M+1][S],N=x[M+1][S+1],D=x[M][S+1];(e>0||M!==0)&&(h.push(E,P,D),b+=3),(t>0||M!==r-1)&&(h.push(P,N,D),b+=3)}l.addGroup(p,b,0),p+=b}function y(v){let A=m,b=new le,T=new w,S=0,M=v===!0?e:t,E=v===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,g*E,0),d.push(0,E,0),f.push(.5,.5),m++;let P=m;for(let N=0;N<=i;N++){let I=N/i*c+a,F=Math.cos(I),U=Math.sin(I);T.x=M*U,T.y=g*E,T.z=M*F,u.push(T.x,T.y,T.z),d.push(0,E,0),b.x=F*.5+.5,b.y=U*.5*E+.5,f.push(b.x,b.y),m++}for(let N=0;N<i;N++){let D=A+N,I=P+N;v===!0?h.push(I,I+1,D):h.push(I+1,I,D),S+=3}l.addGroup(p,S,v===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ao=class s extends iu{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ac=class s extends rt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Ie(r,3)),this.setAttribute("normal",new Ie(r.slice(),3)),this.setAttribute("uv",new Ie(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new w,v=new w,A=new w;for(let b=0;b<t.length;b+=3)f(t[b+0],y),f(t[b+1],v),f(t[b+2],A),c(y,v,A,_)}function c(_,y,v,A){let b=A+1,T=[];for(let S=0;S<=b;S++){T[S]=[];let M=_.clone().lerp(v,S/b),E=y.clone().lerp(v,S/b),P=b-S;for(let N=0;N<=P;N++)N===0&&S===b?T[S][N]=M:T[S][N]=M.clone().lerp(E,N/P)}for(let S=0;S<b;S++)for(let M=0;M<2*(b-S)-1;M++){let E=Math.floor(M/2);M%2===0?(d(T[S][E+1]),d(T[S+1][E]),d(T[S][E])):(d(T[S][E+1]),d(T[S+1][E+1]),d(T[S+1][E]))}}function l(_){let y=new w;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let _=new w;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=g(_)/2/Math.PI+.5,A=p(_)/Math.PI+.5;o.push(v,1-A)}m(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],A=o[_+4],b=Math.max(y,v,A),T=Math.min(y,v,A);b>.9&&T<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,y){let v=_*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function m(){let _=new w,y=new w,v=new w,A=new w,b=new le,T=new le,S=new le;for(let M=0,E=0;M<r.length;M+=9,E+=6){_.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),b.set(o[E+0],o[E+1]),T.set(o[E+2],o[E+3]),S.set(o[E+4],o[E+5]),A.copy(_).add(y).add(v).divideScalar(3);let P=g(A);x(b,E+0,_,P),x(T,E+2,y,P),x(S,E+4,v,P)}}function x(_,y,v,A){A<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=A/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var La=new w,Da=new w,Yl=new w,Na=new wi,cc=class extends rt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(cr*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:x,b:g,c:p}=Na;if(x.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Na.getNormal(Yl),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let y=(_+1)%3,v=u[_],A=u[y],b=Na[h[_]],T=Na[h[y]],S=`${v}_${A}`,M=`${A}_${v}`;M in d&&d[M]?(Yl.dot(d[M].normal)<=r&&(f.push(b.x,b.y,b.z),f.push(T.x,T.y,T.z)),d[M]=null):S in d||(d[S]={index0:l[_],index1:l[y],normal:Yl.clone()})}}for(let m in d)if(d[m]){let{index0:x,index1:g}=d[m];La.fromBufferAttribute(a,x),Da.fromBufferAttribute(a,g),f.push(La.x,La.y,La.z),f.push(Da.x,Da.y,Da.z)}this.setAttribute("position",new Ie(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var ns=class s extends ac{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ro=class s extends ac{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var In=class s extends rt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new w,d=new w,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let _=[],y=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){let b=A/t;u.x=-e*Math.cos(i+b*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(i+b*r)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(b+v,1-y),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let y=h[p][_+1],v=h[p][_],A=h[p+1][_],b=h[p+1][_+1];(p!==0||o>0)&&f.push(y,v,b),(p!==n-1||c<Math.PI)&&f.push(v,A,b)}this.setIndex(f),this.setAttribute("position",new Ie(m,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Co=class s extends rt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new w,u=new w,d=new w;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){let x=m/i*r,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){let x=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,_=(i+1)*f+m;o.push(x,g,_),o.push(g,p,_)}this.setIndex(o),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Io=class s extends rt{constructor(e=new oc(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new w,c=new w,l=new le,h=new w,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Ie(u,3)),this.setAttribute("normal",new Ie(d,3)),this.setAttribute("uv",new Ie(f,2));function x(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),_(),p()}function g(y){h=e.getPointAt(y/t,h);let v=o.normals[y],A=o.binormals[y];for(let b=0;b<=i;b++){let T=b/i*Math.PI*2,S=Math.sin(T),M=-Math.cos(T);c.x=M*v.x+S*A.x,c.y=M*v.y+S*A.y,c.z=M*v.z+S*A.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let v=1;v<=i;v++){let A=(i+1)*(y-1)+(v-1),b=(i+1)*y+(v-1),T=(i+1)*y+v,S=(i+1)*(y-1)+v;m.push(A,b,S),m.push(b,T,S)}}function _(){for(let y=0;y<=t;y++)for(let v=0;v<=i;v++)l.x=y/t,l.y=v/i,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Iy[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},lc=class extends rt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new w,r=new w;if(e.index!==null){let o=e.attributes.position,a=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start,f=u.count;for(let m=d,x=d+f;m<x;m+=3)for(let g=0;g<3;g++){let p=a.getX(m+g),_=a.getX(m+(g+1)%3);i.fromBufferAttribute(o,p),r.fromBufferAttribute(o,_),yp(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){let h=3*a+l,u=3*a+(l+1)%3;i.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),yp(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ie(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function yp(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var wr=class extends un{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mc,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pn=class extends wr{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},hc=class extends un{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new ae(16777215),this.specular=new ae(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mc,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pt,this.combine=_c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var En=class extends un{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mc,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pt,this.combine=_c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ua(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Py(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ly(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Mp(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function $p(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var is=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},su=class extends is{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:af,endingEnd:af}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case cf:r=e,a=2*t-n;break;case lf:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case cf:o=e,c=2*n-t;break;case lf:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,y=(-1-f)*g+(1.5+f)*x+.5*m,v=f*g-f*x;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+_*o[l+A]+y*o[c+A]+v*o[u+A];return r}},ru=class extends is{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},ou=class extends is{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},On=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ua(t,this.TimeBufferType),this.values=Ua(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ua(e.times,Array),values:Ua(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ru(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new su(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case gr:t=this.InterpolantFactoryMethodDiscrete;break;case xr:t=this.InterpolantFactoryMethodLinear;break;case fl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return xr;case this.InterpolantFactoryMethodSmooth:return fl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Py(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===fl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[d+m]||x!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=xr;var ss=class extends On{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=gr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends On{};uc.prototype.ValueTypeName="color";var Di=class extends On{};Di.prototype.ValueTypeName="number";var au=class extends is{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)Je.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ni=class extends On{InterpolantFactoryMethodLinear(e){return new au(this.times,this.values,this.getValueSize(),e)}};Ni.prototype.ValueTypeName="quaternion";Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends On{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=gr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends On{};Ui.prototype.ValueTypeName="vector";var dc=class{constructor(e="",t=-1,n=[],i=Jm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Kn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Ny(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(On.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Ly(c);c=Mp(c,1,h),l=Mp(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Di(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,x){if(f.length!==0){let g=[],p=[];$p(f,g,p,m),g.length!==0&&x.push(new u(d,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let x=0;x<d[m].morphTargets.length;x++)f[d[m].morphTargets[x]]=-1;for(let x in f){let g=[],p=[];for(let _=0;_!==d[m].morphTargets.length;++_){let y=d[m];g.push(y.time),p.push(y.morphTarget===x?1:0)}i.push(new Di(".morphTargetInfluence["+x+"]",g,p))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(Ui,f+".position",d,"pos",i),n(Ni,f+".quaternion",d,"rot",i),n(Ui,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Dy(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Di;case"vector":case"vector2":case"vector3":case"vector4":return Ui;case"color":return uc;case"quaternion":return Ni;case"bool":case"boolean":return ss;case"string":return rs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Ny(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Dy(s.type);if(s.times===void 0){let t=[],n=[];$p(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Ki={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},cu=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},Uy=new cu,Fi=class{constructor(e){this.manager=e!==void 0?e:Uy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Fi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mi={},lu=class extends Error{constructor(e,t){super(e),this.response=t}},Po=class extends Fi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ki.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Mi[e]!==void 0){Mi[e].push({onLoad:t,onProgress:n,onError:i});return}Mi[e]=[],Mi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Mi[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,x=0,g=new ReadableStream({start(p){_();function _(){u.read().then(({done:y,value:v})=>{if(y)p.close();else{x+=v.byteLength;let A=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let b=0,T=h.length;b<T;b++){let S=h[b];S.onProgress&&S.onProgress(A)}p.enqueue(v),_()}},y=>{p.error(y)})}}});return new Response(g)}else throw new lu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{Ki.add(e,l);let h=Mi[e];delete Mi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Mi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Mi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var hu=class extends Fi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ki.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Eo("img");function c(){h(),Ki.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Oi=class extends Fi{constructor(e){super(e)}load(e,t,n,i){let r=new Yt,o=new hu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Tr=class extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},fc=class extends Tr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Zl=new ge,Ep=new w,Sp=new w,Lo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new So,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ep.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ep),Sp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sp),t.updateMatrixWorld(),Zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},uu=class extends Lo{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=_r*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},pc=class extends Tr{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new uu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},bp=new ge,lo=new w,Kl=new w,du=class extends Lo{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new $e(2,1,1,1),new $e(0,1,1,1),new $e(3,1,1,1),new $e(1,1,1,1),new $e(3,0,1,1),new $e(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),lo.setFromMatrixPosition(e.matrixWorld),n.position.copy(lo),Kl.copy(n.position),Kl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Kl),n.updateMatrixWorld(),i.makeTranslation(-lo.x,-lo.y,-lo.z),bp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bp)}},Ar=class extends Tr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new du}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},fu=class extends Lo{constructor(){super(new Ii(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rr=class extends Tr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new fu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var os=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Cr=class extends rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var mc=class extends Fi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ki.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ki.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Ki.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ki.add(e,c),r.manager.itemStart(e)}};var gc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=wp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=wp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function wp(){return performance.now()}var Ru="\\[\\]\\.:\\/",Fy=new RegExp("["+Ru+"]","g"),Cu="[^"+Ru+"]",Oy="[^"+Ru.replace("\\.","")+"]",By=/((?:WC+[\/:])*)/.source.replace("WC",Cu),Hy=/(WCOD+)?/.source.replace("WCOD",Oy),zy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cu),ky=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cu),Vy=new RegExp("^"+By+Hy+zy+ky+"$"),Gy=["material","materials","bones","map"],pu=class{constructor(e,t,n){let i=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fy,"")}static parseTrackName(e){let t=Vy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Gy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=pu;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cE=new Float32Array(1);var ws=class extends Ms{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Tp=new w,Fa=new w,xc=class{constructor(e=new w,t=new w){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Tp.subVectors(e,this.start),Fa.subVectors(this.end,this.start);let n=Fa.dot(Fa),r=Fa.dot(Tp)/n;return t&&(r=Ut(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function jp(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new rt,l=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Jp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let m=Jp(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Jp(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Ct(o,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let x=h.getComponent(d,m);a.setComponent(d+u,m,x)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Qp(s,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count,o=0,a=Object.keys(s.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let _=0,y=a.length;_<y;_++){let v=a[_],A=s.attributes[v];c[v]=new A.constructor(new A.array.constructor(A.count*A.itemSize),A.itemSize,A.normalized);let b=s.morphAttributes[v];b&&(l[v]||(l[v]=[]),b.forEach((T,S)=>{let M=new T.array.constructor(T.count*T.itemSize);l[v][S]=new T.constructor(M,T.itemSize,T.normalized)}))}let f=e*.5,m=Math.log10(1/e),x=Math.pow(10,m),g=f*x;for(let _=0;_<r;_++){let y=n?n.getX(_):_,v="";for(let A=0,b=a.length;A<b;A++){let T=a[A],S=s.getAttribute(T),M=S.itemSize;for(let E=0;E<M;E++)v+=`${~~(S[u[E]](y)*x+g)},`}if(v in t)h.push(t[v]);else{for(let A=0,b=a.length;A<b;A++){let T=a[A],S=s.getAttribute(T),M=s.morphAttributes[T],E=S.itemSize,P=c[T],N=l[T];for(let D=0;D<E;D++){let I=u[D],F=d[D];if(P[F](o,S[I](y)),M)for(let U=0,G=M.length;U<G;U++)N[U][F](o,M[U][I](y))}}t[v]=o,h.push(o),o++}}let p=s.clone();for(let _ in s.attributes){let y=c[_];if(p.setAttribute(_,new y.constructor(y.array.slice(0,o*y.itemSize),y.itemSize,y.normalized)),_ in l)for(let v=0;v<l[_].length;v++){let A=l[_][v];p.morphAttributes[_][v]=new A.constructor(A.array.slice(0,o*A.itemSize),A.itemSize,A.normalized)}}return p.setIndex(h),p}function Iu(s,e){if(e===Bp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===No||e===yc){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===No)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Tc=class extends Fi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ou(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Ju(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=os.extractUrlBase(e);o=os.resolveURL(l,this.path)}else o=os.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Po(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===s0){try{o[je.KHR_BINARY_GLTF]=new ju(e)}catch(u){i&&i(u);return}r=JSON.parse(o[je.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new rd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case je.KHR_MATERIALS_UNLIT:o[u]=new Uu;break;case je.KHR_DRACO_MESH_COMPRESSION:o[u]=new Qu(r,this.dracoLoader);break;case je.KHR_TEXTURE_TRANSFORM:o[u]=new ed;break;case je.KHR_MESH_QUANTIZATION:o[u]=new td;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Xy(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Nu=class{constructor(e){this.parser=e,this.name=je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new ae(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],dn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Rr(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ar(h),l.distance=u;break;case"spot":l=new pc(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Bi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Uu=class{constructor(){this.name=je.KHR_MATERIALS_UNLIT}getMaterialType(){return gn}extendParams(e,t,n){let i=[];e.color=new ae(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],dn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,dt))}return Promise.all(i)}},Fu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Ou=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(a,a)}return Promise.all(r)}},Bu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Hu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},zu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ae(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],dn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,dt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},ku=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Vu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ae().setRGB(a[0],a[1],a[2],dn),Promise.all(r)}},Gu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Wu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ae().setRGB(a[0],a[1],a[2],dn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,dt)),Promise.all(r)}},Xu=class{constructor(e){this.parser=e,this.name=je.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},qu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Yu=class{constructor(e){this.parser=e,this.name=je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Zu=class{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ku=class{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},$u=class{constructor(e){this.name=je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Ju=class{constructor(e){this.name=je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Bn.TRIANGLES&&l.mode!==Bn.TRIANGLE_STRIP&&l.mode!==Bn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let m of u){let x=new ge,g=new w,p=new Je,_=new w(1,1,1),y=new es(m.geometry,m.material,d);for(let v=0;v<d;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&_.fromBufferAttribute(c.SCALE,v),y.setMatrixAt(v,x.compose(g,p,_));for(let v in c)if(v==="_COLOR_0"){let A=c[v];y.instanceColor=new Pi(A.array,A.itemSize,A.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,c[v]);_t.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},s0="glTF",Uo=12,e0={JSON:1313821514,BIN:5130562},ju=class{constructor(e){this.name=je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Uo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==s0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Uo,r=new DataView(e,Uo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===e0.JSON){let l=new Uint8Array(e,Uo+o,a);this.content=n.decode(l)}else if(c===e0.BIN){let l=Uo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Qu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=id[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=id[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Pr[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let m in f.attributes){let x=f.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}u(f)},a,l,dn,d)})})}},ed=class{constructor(){this.name=je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},td=class{constructor(){this.name=je.KHR_MESH_QUANTIZATION}},Ac=class extends is{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,m=e*l,x=m-l,g=-2*f+3*d,p=f-d,_=1-g,y=p-d+u;for(let v=0;v!==a;v++){let A=o[x+v+a],b=o[x+v+c]*h,T=o[m+v+a],S=o[m+v]*h;r[v]=_*A+y*b+g*T+p*S}return r}},qy=new Je,nd=class extends Ac{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return qy.fromArray(r).normalize().toArray(r),r}},Bn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Pr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},t0={9728:hn,9729:Ft,9984:xu,9985:fo,9986:sr,9987:yn},n0={33071:Ti,33648:yo,10497:ii},Pu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},id={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},as={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Yy={CUBICSPLINE:void 0,LINEAR:xr,STEP:gr},Lu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Zy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new wr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ni})),s.DefaultMaterial}function Ts(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Bi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ky(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function $y(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Jy(s){let e,t=s.extensions&&s.extensions[je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Du(t.attributes):e=s.indices+":"+Du(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Du(s.targets[n]);return e}function Du(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function sd(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function jy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Qy=new ge,rd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Xy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Oi(this.options.manager):this.textureLoader=new mc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Po(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ts(r,a,i),Bi(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[je.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(os.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Pu[i.type],a=Pr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Ct(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Pu[i.type],l=Pr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,x,g;if(f&&f!==u){let p=Math.floor(d/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,y=t.cache.get(_);y||(x=new l(a,p*f,i.count*f/h),y=new Ms(x,f/h),t.cache.add(_,y)),g=new xn(y,c,d%f/h,m)}else a===null?x=new l(i.count*c):x=new l(a,d,i.count*c),g=new Ct(x,c,m);if(i.sparse!==void 0){let p=Pu.SCALAR,_=Pr[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,A=new _(o[1],y,i.sparse.count*p),b=new l(o[2],v,i.sparse.count*c);a!==null&&(g=new Ct(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,S=A.length;T<S;T++){let M=A[T];if(g.setX(M,b[T*c]),c>=2&&g.setY(M,b[T*c+1]),c>=3&&g.setZ(M,b[T*c+2]),c>=4&&g.setW(M,b[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=t0[d.magFilter]||Ft,h.minFilter=t0[d.minFilter]||yn,h.wrapS=n0[d.wrapS]||ii,h.wrapT=n0[d.wrapT]||ii,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==hn&&h.minFilter!==Ft,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(x){let g=new Yt(x);g.needsUpdate=!0,d(g)}),t.load(os.resolveURL(u,r.path),m,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Bi(u,o),u.userData.mimeType=o.mimeType||jy(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[je.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[je.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[je.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ts,un.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ss,un.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return wr}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[je.KHR_MATERIALS_UNLIT]){let u=i[je.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new ae(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],dn),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,dt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Rt);let h=r.alphaMode||Lu.OPAQUE;if(h===Lu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Lu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==gn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new le(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==gn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==gn){let u=r.emissiveFactor;a.emissive=new ae().setRGB(u[0],u[1],u[2],dn)}return r.emissiveTexture!==void 0&&o!==gn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,dt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Bi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ts(i,u,r),u})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return i0(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=Jy(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[je.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=i0(new rt,l,t),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Zy(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let x=h[f],g=o[f],p,_=l[f];if(g.mode===Bn.TRIANGLES||g.mode===Bn.TRIANGLE_STRIP||g.mode===Bn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new ec(x,_):new Ke(x,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Bn.TRIANGLE_STRIP?p.geometry=Iu(p.geometry,yc):g.mode===Bn.TRIANGLE_FAN&&(p.geometry=Iu(p.geometry,No));else if(g.mode===Bn.LINES)p=new Er(x,_);else if(g.mode===Bn.LINE_STRIP)p=new Mr(x,_);else if(g.mode===Bn.LINE_LOOP)p=new sc(x,_);else if(g.mode===Bn.POINTS)p=new bs(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&$y(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Bi(p,r),g.extensions&&Ts(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ts(i,u[0],r),u[0];let d=new qt;r.extensions&&Ts(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ht(Sc.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ii(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Bi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new ge;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new tc(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],m=i.samplers[f.sampler],x=f.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,_=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let _=0,y=d.length;_<y;_++){let v=d[_],A=f[_],b=m[_],T=x[_],S=g[_];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let M=n._createAnimationTracks(v,A,b,T,S);if(M)for(let E=0;E<M.length;E++)p.push(M[E])}return new dc(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Qy)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new wo:l.length>1?h=new qt:l.length===1?h=l[0]:h=new _t,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Bi(h,r),r.extensions&&Ts(n,h,r),r.matrix!==void 0){let u=new ge;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new qt;n.name&&(r.name=i.createUniqueName(n.name)),Bi(r,n),n.extensions&&Ts(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof un||d instanceof Yt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];as[r.path]===as.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(as[r.path]){case as.weights:l=Di;break;case as.rotation:l=Ni;break;case as.position:case as.scale:l=Ui;break;default:n.itemSize===1?l=Di:l=Ui;break}let h=i.interpolation!==void 0?Yy[i.interpolation]:xr,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let m=new l(c[d]+"."+as[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=sd(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Ni?nd:Ac;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function eM(s,e,t){let n=e.attributes,i=new zt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new w(c[0],c[1],c[2]),new w(l[0],l[1],l[2])),a.normalized){let h=sd(Pr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new w,c=new w;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let x=sd(Pr[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Qt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function i0(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=id[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Qe.workingColorSpace!==dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qe.workingColorSpace}" not supported.`),Bi(s,e),eM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Ky(s,e.targets,t):s})}var r0=new zt,Rc=new w,As=class extends Cr{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Ie(e,3)),this.setAttribute("uv",new Ie(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new ws(t,6,1);return this.setAttribute("instanceStart",new xn(n,3,0)),this.setAttribute("instanceEnd",new xn(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new ws(t,6,1);return this.setAttribute("instanceColorStart",new xn(n,3,0)),this.setAttribute("instanceColorEnd",new xn(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new lc(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zt);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),r0.setFromBufferAttribute(t),this.boundingBox.union(r0))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qt),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Rc.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Rc)),Rc.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Rc));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}};ce.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new le(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};mn.line={uniforms:bc.merge([ce.common,ce.fog,ce.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var Lr=class extends kt{static get type(){return"LineMaterial"}constructor(e){super({uniforms:bc.clone(mn.line.uniforms),vertexShader:mn.line.vertexShader,fragmentShader:mn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var od=new $e,o0=new w,a0=new w,en=new $e,tn=new $e,ri=new $e,ad=new w,cd=new ge,nn=new xc,c0=new w,Cc=new zt,Ic=new Qt,oi=new $e,ai,Rs;function l0(s,e,t){return oi.set(0,0,-e,1).applyMatrix4(s.projectionMatrix),oi.multiplyScalar(1/oi.w),oi.x=Rs/t.width,oi.y=Rs/t.height,oi.applyMatrix4(s.projectionMatrixInverse),oi.multiplyScalar(1/oi.w),Math.abs(Math.max(oi.x,oi.y))}function tM(s,e){let t=s.matrixWorld,n=s.geometry,i=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,i.count);for(let a=0,c=o;a<c;a++){nn.start.fromBufferAttribute(i,a),nn.end.fromBufferAttribute(r,a),nn.applyMatrix4(t);let l=new w,h=new w;ai.distanceSqToSegment(nn.start,nn.end,h,l),h.distanceTo(l)<Rs*.5&&e.push({point:h,pointOnLine:l,distance:ai.origin.distanceTo(h),object:s,face:null,faceIndex:a,uv:null,uv1:null})}}function nM(s,e,t){let n=e.projectionMatrix,r=s.material.resolution,o=s.matrixWorld,a=s.geometry,c=a.attributes.instanceStart,l=a.attributes.instanceEnd,h=Math.min(a.instanceCount,c.count),u=-e.near;ai.at(1,ri),ri.w=1,ri.applyMatrix4(e.matrixWorldInverse),ri.applyMatrix4(n),ri.multiplyScalar(1/ri.w),ri.x*=r.x/2,ri.y*=r.y/2,ri.z=0,ad.copy(ri),cd.multiplyMatrices(e.matrixWorldInverse,o);for(let d=0,f=h;d<f;d++){if(en.fromBufferAttribute(c,d),tn.fromBufferAttribute(l,d),en.w=1,tn.w=1,en.applyMatrix4(cd),tn.applyMatrix4(cd),en.z>u&&tn.z>u)continue;if(en.z>u){let y=en.z-tn.z,v=(en.z-u)/y;en.lerp(tn,v)}else if(tn.z>u){let y=tn.z-en.z,v=(tn.z-u)/y;tn.lerp(en,v)}en.applyMatrix4(n),tn.applyMatrix4(n),en.multiplyScalar(1/en.w),tn.multiplyScalar(1/tn.w),en.x*=r.x/2,en.y*=r.y/2,tn.x*=r.x/2,tn.y*=r.y/2,nn.start.copy(en),nn.start.z=0,nn.end.copy(tn),nn.end.z=0;let x=nn.closestPointToPointParameter(ad,!0);nn.at(x,c0);let g=Sc.lerp(en.z,tn.z,x),p=g>=-1&&g<=1,_=ad.distanceTo(c0)<Rs*.5;if(p&&_){nn.start.fromBufferAttribute(c,d),nn.end.fromBufferAttribute(l,d),nn.start.applyMatrix4(o),nn.end.applyMatrix4(o);let y=new w,v=new w;ai.distanceSqToSegment(nn.start,nn.end,v,y),t.push({point:v,pointOnLine:y,distance:ai.origin.distanceTo(v),object:s,face:null,faceIndex:d,uv:null,uv1:null})}}}var Pc=class extends Ke{constructor(e=new As,t=new Lr({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let o=0,a=0,c=t.count;o<c;o++,a+=2)o0.fromBufferAttribute(t,o),a0.fromBufferAttribute(n,o),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+o0.distanceTo(a0);let r=new ws(i,2,1);return e.setAttribute("instanceDistanceStart",new xn(r,1,0)),e.setAttribute("instanceDistanceEnd",new xn(r,1,1)),this}raycast(e,t){let n=this.material.worldUnits,i=e.camera;i===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;ai=e.ray;let o=this.matrixWorld,a=this.geometry,c=this.material;Rs=c.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Ic.copy(a.boundingSphere).applyMatrix4(o);let l;if(n)l=Rs*.5;else{let u=Math.max(i.near,Ic.distanceToPoint(ai.origin));l=l0(i,u,c.resolution)}if(Ic.radius+=l,ai.intersectsSphere(Ic)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Cc.copy(a.boundingBox).applyMatrix4(o);let h;if(n)h=Rs*.5;else{let u=Math.max(i.near,Cc.distanceToPoint(ai.origin));h=l0(i,u,c.resolution)}Cc.expandByScalar(h),ai.intersectsBox(Cc)!==!1&&(n?tM(this,t):nM(this,i,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(od),this.material.uniforms.resolution.value.set(od.z,od.w))}};var Fo=new w;function Hn(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;Fo.copy(e),Fo[n]=0,Fo.normalize();let l=.5*o/(o+a),h=1-Fo.angleTo(s)/c;return Math.sign(Fo[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Lc=class extends si{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new w,c=new w,l=new w(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,m=new w,x=.5/i;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(a.fromArray(h,g),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[g+0]=l.x*Math.sign(a.x)+c.x*r,h[g+1]=l.y*Math.sign(a.y)+c.y*r,h[g+2]=l.z*Math.sign(a.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/f)){case 0:m.set(1,0,0),d[p+0]=Hn(m,c,"z","y",r,n),d[p+1]=1-Hn(m,c,"y","z",r,t);break;case 1:m.set(-1,0,0),d[p+0]=1-Hn(m,c,"z","y",r,n),d[p+1]=1-Hn(m,c,"y","z",r,t);break;case 2:m.set(0,1,0),d[p+0]=1-Hn(m,c,"x","z",r,e),d[p+1]=Hn(m,c,"z","x",r,n);break;case 3:m.set(0,-1,0),d[p+0]=1-Hn(m,c,"x","z",r,e),d[p+1]=1-Hn(m,c,"z","x",r,n);break;case 4:m.set(0,0,1),d[p+0]=1-Hn(m,c,"x","y",r,e),d[p+1]=1-Hn(m,c,"y","x",r,t);break;case 5:m.set(0,0,-1),d[p+0]=Hn(m,c,"x","y",r,e),d[p+1]=1-Hn(m,c,"y","x",r,t);break}}};var At=(s,e,t)=>Math.max(e,Math.min(t,s)),ie=(s,e,t)=>s+(e-s)*t,Ve=(s,e,t)=>{let n=At((t-s)/(e-s),0,1);return n*n*(3-2*n)},Ds=7,ft=()=>(Ds=Ds*16807%2147483647,(Ds-1)/2147483646),q=(s,e)=>s+(e-s)*ft(),Ze=(s,e)=>{let t=Math.sin(s*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function Ot(s,e){let t=Math.floor(s),n=Math.floor(e),i=s-t,r=e-n,o=i*i*(3-2*i),a=r*r*(3-2*r);return ie(ie(Ze(t,n),Ze(t+1,n),o),ie(Ze(t,n+1),Ze(t+1,n+1),o),a)}var Bt={x:-70,z:90},Ls=[[130,80],[0,60],[-60,38],[-100,22],[-150,12],[-165,12],[-172,8],[-190,8],[-205,1.2],[-225,.2],[-260,-3],[-300,-6]],Dr=Ls.map(s=>s[0]),Nr=Ls.map(s=>s[1]);function iM(s){if(s>=Dr[0])return Nr[0];for(let e=1;e<Dr.length;e++)if(s>=Dr[e])return Nr[e-1]+(Nr[e]-Nr[e-1])*((Dr[e-1]-s)/(Dr[e-1]-Dr[e]));return Nr[Nr.length-1]}var ci=s=>s<=-110?0:6*Math.sin(s*.045)*Ve(-110,-70,s);function De(s,e){let t=iM(e),n=s-Bt.x,i=e-Bt.z,r=Math.sqrt(n*n+i*i),o=Math.abs(s);if(r<26?t+=Math.min(95-.6*r,86.6+(Ot(s*.23+9,e*.23)-.5)*5+(r<9?(r-9)*.5:0)):r<159&&(t+=Math.max(0,95-.6*r)),r<64&&(t+=Math.pow(64-Math.max(r,13),2)*.0065),e>-110){let a=Math.abs(s-ci(e));if(a>2){let c=Ve(-110,-85,e)*Ve(2,9,a);t+=(Ot(s*.06,e*.06)-.5)*9*c+(Ot(s*.25,e*.25)-.5)*1.6*c}r>16&&r<118&&a>5&&(t-=3.4*Math.pow(1-Math.abs(Ot(Math.atan2(i,n)*7+40,r*.03)-.5)*2,3)*Ve(16,34,r)*Ve(118,84,r)*Ve(5,14,a))}return o>70&&e<60&&(t-=Math.pow(o-70,2)*.006*Ve(60,-40,e)),t}var Xr=document.getElementById("scene"),It;try{It=new ja({canvas:Xr,antialias:!0,powerPreference:"high-performance"})}catch(s){throw document.documentElement.classList.add("no-gl"),s}document.documentElement.classList.add("has-gl");It.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));var lt=new bo;lt.fog=new Qa(658460,30,430);var it=new Ht(58,1,.1,9e3),Hc=new fc(16777215,3355443,1),Or=new Rr(16777215,1),Pd=new Ar(16734746,2,0,0);Pd.position.set(Bt.x,De(Bt.x,Bt.z)+6,Bt.z);lt.add(Hc,Or,Or.target,Pd);var kn=Math.min(window.innerWidth,window.innerHeight)<700,I0={paving:[134,127,117],sand:[52,50,51],plaster:[229,225,216],turf:[120,120,100],lava:[84,80,79],basalt:[110,110,110],cane:[142,106,76],tiles:[133,141,178],ash:[62,59,57],scoria:[156,108,87]},Ld="?v=4",Qn=Object.fromEntries(Object.entries(I0).map(([s,e])=>{let t=new Cn(new Uint8Array([...e,255]),1,1);t.colorSpace=dt,t.needsUpdate=!0;let n={value:t};return new Oi().load("assets/garden/tex/"+s+(kn?"-s":"")+".webp"+Ld,i=>{i.wrapS=i.wrapT=ii,i.colorSpace=dt,i.anisotropy=kn?4:8,It.initTexture(i),n.value=i,n.then&&n.then(i),t.dispose()}),[s,n]})),Zc={uHeat:{value:0},uGlow:{value:1}},Bo=-1.4,Vo={uShade:{value:null},uShadeM:{value:new ge},uShadeOn:{value:0}},sM=`float groundY(float z){
`+Ls.slice(0,-1).map(([s,e],t)=>{let[n,i]=Ls[t+1];return`  if (z >= ${n.toFixed(1)}) return mix(${e.toFixed(2)}, ${i.toFixed(2)}, clamp((${s.toFixed(1)} - z) / ${(s-n).toFixed(1)}, 0.0, 1.0));`}).join(`
`)+`
  return ${Ls[Ls.length-1][1].toFixed(2)};
}`,Yr=`varying vec3 vWP;
  ${sM}
  float fall(float hi, float lo, float x){ return 1.0 - smoothstep(lo, hi, x); }
  float pHash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float pNoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(pHash(i), pHash(i + vec2(1, 0)), f.x), mix(pHash(i + vec2(0, 1)), pHash(i + vec2(1, 1)), f.x), f.y); }`,jo=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <project_vertex>",`#include <project_vertex>
      { vec4 wp = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        wp = instanceMatrix * wp;
      #endif
      vWP = (modelMatrix * wp).xyz; }`)};function Us(s,e,t,n=!1){let i=new ae().setRGB(...I0[e].map(r=>r/255),dt);return s.onBeforeCompile=r=>{r.uniforms.uPhoto=Qn[e],jo(r);let o=n==="own";o&&(r.uniforms.uStone=Qn.lava,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aHE; varying vec2 vHE;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vHE = aHE;`)),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uPhoto;${o?"uniform sampler2D uStone; varying vec2 vHE;":""}
${Yr}`).replace("#include <color_fragment>",`#include <color_fragment>
        { vec3 q = vWP / ${t.toFixed(2)}, qx = dFdx(q), qy = dFdy(q), a = abs(cross(qx, qy));
          vec3 tx = a.x > a.y && a.x > a.z ? textureGrad(uPhoto, q.zy, qx.zy, qy.zy).rgb : a.y > a.z ? textureGrad(uPhoto, q.xz, qx.xz, qy.xz).rgb : textureGrad(uPhoto, q.xy, qx.xy, qy.xy).rgb;
          diffuseColor.rgb *= ${o?"mix(vec3(1.0), ":"("}tx / vec3(${i.r.toFixed(4)}, ${i.g.toFixed(4)}, ${i.b.toFixed(4)})${o?", 0.62)":")"};
          ${n?`${o?"{":"if (abs(vWP.x) < 70.0) {"}                    // rain-splash grime and shade where a wall meets the ground
            float h = ${o?"vHE.x":"vWP.y - groundY(vWP.z)"}, along = vWP.x + vWP.z, n = pNoise(vec2(along * 1.3, vWP.y * 1.3)), side = 1.0 - smoothstep(0.5, 0.8, a.y / (length(a) + 1e-9));
            float grime = fall(1.0, 0.0, h - n * 0.7) * 0.75 + smoothstep(0.55, 0.85, pNoise(vec2(along * 3.1, vWP.y * 0.35))) * 0.22;
            diffuseColor.rgb *= mix(vec3(1.0), vec3(0.60, 0.56, 0.47), clamp(grime, 0.0, 1.0) * side) * mix(0.62, 1.0, smoothstep(-0.05, 0.45, h));
            ${o?`if (h < 2.7) { vec2 lq = vWP.xz * 85.0; float lich = smoothstep(0.50, 0.80, pNoise(lq) * 0.6 + pNoise(lq * 0.37) * 0.4) * smoothstep(0.35, 0.7, pNoise(vWP.xz * 2.3 + 7.0)) * (1.0 - side) * (1.0 - smoothstep(0.3, 1.0, length(fwidth(lq)))); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.27, 0.22, 0.12), lich * 0.7); }   // lichen on the tops of low walls
            if (vHE.y > 0.0) {                          // the plaster has come away from the lava stone at the foot of the wall
              float edge = vHE.y * (0.12 + 0.75 * pNoise(vec2(along * 0.35, 4.0)) * pNoise(vec2(along * 1.7, 9.0)) + 0.1 * pNoise(vec2(along * 6.0, vWP.y * 6.0)));
              vec2 su = (a.x > a.z ? vWP.zy : vWP.xy) / 1.1, sx = dFdx(su), sy = dFdy(su);
              if (h < edge + 0.05) { vec2 g = su * vec2(3.0, 4.2) + pNoise(su * 3.0) * 0.5, c0 = floor(g), f = g - c0; float d1 = 9.0, d2 = 9.0, id = 0.0;      // rubble: rounded stones set in pale mortar
                for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) { vec2 o = vec2(float(i), float(j)), k = c0 + o; float r1 = fract(sin(dot(k, vec2(127.1, 311.7))) * 43758.5), r2 = fract(r1 * 91.7); float dd = length(o + 0.2 + 0.6 * vec2(r1, r2) - f); if (dd < d1) { d2 = d1; d1 = dd; id = r2; } else if (dd < d2) d2 = dd; }
                float px = length(fwidth(g)), joint = smoothstep(0.02, 0.10 + px, d2 - d1);
                vec3 st = textureGrad(uStone, su * 2.3, sx * 2.3, sy * 2.3).rgb * mix(vec3(0.8, 0.78, 0.8), vec3(2.6, 1.95, 1.6), id) * (0.75 + 0.4 * smoothstep(0.7, 0.1, d1)); st = mix(vec3(0.17, 0.15, 0.13), st, mix(joint, 0.8, clamp(px * 1.5, 0.0, 1.0))); diffuseColor.rgb = mix(diffuseColor.rgb * 0.7, st * mix(0.5, 1.0, smoothstep(0.0, 0.3, h)), fall(edge + 0.03, edge, h) * side); }
            }`:""}
          }`:""} }`)},s.customProgramCacheKey=()=>"photo-"+e+t+n,s}var Kt=(s,e={})=>new En({color:s,flatShading:!0,...e}),Dd={white:Kt(15921128),stone:Kt(3814450),blue:Kt(3105464),sky:Kt(10273760),wood:Kt(8018492),green:Kt(5208629),dgreen:Kt(3103276),lgreen:Kt(9416282),pink:Kt(14230623),terracotta:Kt(11886908),dark:Kt(1776413),red:Kt(12729130),cat:Kt(7035461),goat:Kt(15722972),yellow:Kt(15126666),orange:Kt(15900714)};Us(Dd.white,"plaster",3,!0);Us(Dd.stone,"lava",1.4);var Vr=(s,e,t,n,i,r=lt)=>{let o=new Ke(s,e);return o.position.set(t,n,i),r.add(o),o},Dc=(s,e,t,n,i,r,o,a)=>Vr(new si(s,e,t),n,i,r,o,a),yd;{let i=new Mn(560,460,220,180);i.rotateX(-Math.PI/2),i.translate(0,0,-85);let r=i.attributes.position,o=new Float32Array(r.count*3),a=new ae,c=new ae(6126138),l=new ae(8819535),h=new ae(7311686),u=new ae(1842207);for(let p=0;p<r.count;p++){let _=r.getX(p),y=r.getZ(p),v=De(_,y);r.setY(p,v-(Math.abs(_)<3&&y<-165.5&&y>-171?.9:0));let A=Ot(_*.15,y*.15);a.copy(c).lerp(l,A),y<-148&&y>-192&&Math.abs(_)<16&&a.copy(h).lerp(l,A*.3),a.lerp(u,Ve(-192,-200,y)),a.lerp(u,Ve(4,.5,v)*Ve(-150,-200,y+Math.abs(_)*.2)),o[p*3]=a.r,o[p*3+1]=a.g,o[p*3+2]=a.b}i.setAttribute("color",new Ct(o,3));let d=new Float32Array(r.count*3),f=new w,m=.6;for(let p=0;p<r.count;p++){let _=r.getX(p),y=r.getZ(p);f.set(De(_-m,y)-De(_+m,y),2*m,De(_,y-m)-De(_,y+m)).normalize().toArray(d,p*3)}i.setAttribute("normal",new Ct(d,3));let x=new En({vertexColors:!0}),g=`vec2(${Bt.x.toFixed(1)}, ${Bt.z.toFixed(1)})`;x.onBeforeCompile=p=>{Object.assign(p.uniforms,{uPaving:Qn.paving,uSand:Qn.sand,uTurf:Qn.turf,uAsh:Qn.ash,uScoria:Qn.scoria},Zc,Vo),jo(p),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D uPaving, uSand, uShade, uTurf, uAsh, uScoria; uniform float uHeat, uGlow; uniform mat4 uShadeM; uniform float uShadeOn;
      ${Yr}
      const mat2 TURN = mat2(0.664, 0.498, -0.498, 0.664);
      vec3 twice(sampler2D t, vec2 uv, vec2 dx, vec2 dy, float k){      // two lays of the same texture, so it doesn't visibly repeat; the second is only read where it shows
        vec3 a = k < 0.999 ? textureGrad(t, uv, dx, dy).rgb : vec3(0.0);
        return k > 0.001 ? mix(a, textureGrad(t, TURN * uv + 0.37, TURN * dx, TURN * dy).rgb, k) : a; }`).replace("#include <color_fragment>",`#include <color_fragment>
        float photo = 0.0, ashK = 0.0, grit = 0.0;
        { vec2 p = vWP.xz, px = dFdx(p), py = dFdy(p), t = p / 2.1, q = p - ${g}; float cone = length(q), track = 0.0;
          float mid = pNoise(p * 0.9);
          if (p.y > -106.0) {                                                      // the open slope: bare ash above, straw and scrub below
            float fine = pNoise(p * 5.0);
            ashK = fall(140.0, 112.0, cone + pNoise(p * 0.12) * 26.0 + (mid - 0.5) * 9.0 + (fine - 0.5) * 7.0);
            track = fall(2.5, 1.5, abs(p.x - 6.0 * sin(p.y * 0.045) * smoothstep(-110.0, -70.0, p.y)) + (mid - 0.5) * 1.3 + (fine - 0.5) * 0.7) * smoothstep(-104.0, -98.0, p.y);
          }
          float bare = max(ashK, track);
          if (bare < 0.999) { vec3 turf = textureGrad(uTurf, t, px / 2.1, py / 2.1).rgb * 0.6 + texture2D(uTurf, t.yx * 0.23 + 0.4).rgb * 0.4;             // grass and earth detail over the painted colours
            float straw = smoothstep(0.47, 0.60, pNoise(p * 0.035 + 3.0) * 0.55 + pNoise(p * 0.11) * 0.3 + pNoise(p * 0.6) * 0.15); straw = max(straw, fall(176.0, 138.0, cone + (mid - 0.5) * 24.0) * 0.9) * smoothstep(-108.0, -88.0, p.y);         // dry meadow in broad patches
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.3419, 0.2789, 0.1170), straw * 0.75);
            diffuseColor.rgb *= mix(vec3(1.0), turf / vec3(0.1878, 0.1878, 0.1274), 0.9) * mix(0.78, 1.16, pNoise(p * 0.35)); }
          if (bare > 0.0) {
            float ang = atan(q.y, q.x), slide = pNoise(vec2(ang * 34.0, cone * 0.05)) * 0.6 + pNoise(vec2(ang * 90.0 + 7.0, cone * 0.09)) * 0.4, broad = smoothstep(0.4, 0.6, pNoise(p * 0.31));   // slides of coarse and fine ash run straight downhill
            vec3 a = twice(uAsh, p / 2.4, px / 2.4, py / 2.4, broad); grit = a.g / 0.0437;
            a = mix(a, texture2D(uAsh, t.yx * 0.17).rgb, 0.3) * mix(0.62, 1.5, smoothstep(0.25, 0.75, slide)) * mix(0.8, 1.2, pNoise(p * 0.05));
            float burnt = smoothstep(0.55, 0.67, pNoise(vec2(ang * 11.0 + 2.0, cone * 0.04)) * 0.6 + pNoise(p * 0.10 + 5.0) * 0.3 + pNoise(p * 0.7) * 0.1) * smoothstep(14.0, 30.0, cone) * (1.0 - track);   // rust-red scoria where the ash has slid away
            if (burnt > 0.0) { vec3 r = twice(uScoria, p / 5.0, px / 5.0, py / 5.0, broad); a = mix(a, r * mix(0.38, 0.72, slide), burnt * 0.85); }
            vec3 soil = pow(grit, 0.55) * vec3(0.1221, 0.0844, 0.0578);                                                                                                 // lower down the footpath is trodden earth
            a = mix(soil * mix(0.8, 1.15, mix(slide, broad, 0.5)), a, ashK); diffuseColor.rgb = mix(diffuseColor.rgb, a, bare); grit *= bare; }
        }
        if (vWP.z < -92.0) {
          vec2 p = vWP.xz, px = dFdx(p), py = dFdy(p); float n = pNoise(p * 1.1), fine = pNoise(p * 4.3), broad = smoothstep(0.35, 0.65, pNoise(p * 0.23));
          float off = abs(p.x - 6.0 * sin(p.y * 0.045) * smoothstep(-110.0, -70.0, p.y));
          float lane = fall(-97.0, -101.0, p.y + (n - 0.5) * 4.0) * smoothstep(-193.0, -190.5, p.y + (n - 0.5) * 3.0) * fall(3.75, 3.25, off + (n - 0.5) * 0.7 + (fine - 0.5) * 0.4);
          float beach = fall(-194.5, -198.5, p.y + (n - 0.5) * 3.5 + (fine - 0.5) * 1.2);
          if (lane > 0.0) {
          vec3 pav = twice(uPaving, p / 3.4, px / 3.4, py / 3.4, broad) * mix(0.86, 1.1, pNoise(p * 0.5));
          pav = mix(pav, pav * vec3(0.62, 0.66, 0.44), smoothstep(2.2, 3.3, off + (n - 0.5) * 0.9) * 0.7);                                  // moss and dirt gather at the edges
          diffuseColor.rgb = mix(diffuseColor.rgb, pav, lane); }
          if (beach > 0.0) {
          const vec2 SZ = vec2(3.0, 3.6); vec3 snd = twice(uSand, p / SZ, px / SZ, py / SZ, broad) * mix(0.85, 1.3, pNoise(p * 0.4));
          float tide = vWP.y + (pNoise(p * vec2(0.35, 0.2)) - 0.5) * 0.35;
          snd *= mix(0.5, 1.0, smoothstep(0.12, 0.42, tide));                                                                                 // wet sand
          diffuseColor.rgb = mix(diffuseColor.rgb, snd, beach); }
          photo = smoothstep(-93.0, -99.0, p.y);
          vec4 sp = uShadeM * vec4(vWP, 1.0); vec2 suv = sp.xy * 0.5 + 0.5, m = smoothstep(vec2(0.0), vec2(0.04), suv) * (1.0 - smoothstep(vec2(0.96), vec2(1.0), suv));
          diffuseColor.rgb *= 1.0 - texture2D(uShade, suv).r * m.x * m.y * uShadeOn;
        }`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        normal = normalize(vNormal);
        if (grit > 0.0) {                                                         // stones and grit stand up from the ash
          float h = sqrt(min(grit, 4.0)) * 0.007 * (1.0 - smoothstep(5.0, 13.0, length(vWP - cameraPosition))); vec3 P = -vViewPosition, dx = dFdx(P), dy = dFdy(P), r1 = cross(dy, normal), r2 = cross(normal, dx); float det = dot(dx, r1);
          normal = normalize(abs(det) * normal - sign(det) * (dFdx(h) * r1 + dFdy(h) * r2)); }`).replace("#include <fog_fragment>",`#ifdef USE_FOG
        gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, smoothstep(fogNear, fogFar, vFogDepth) * (1.0 - 0.45 * ashK));                       // the black cone stays dark through the haze
      #endif`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        { vec2 q = vWP.xz - ${g}; float d = length(q);
          if (d < 80.0) {                                                       // lava on the ground: a cooling crust round the rim, and two thin runs down the flank
            float n = pNoise(vWP.xz * 0.5) * 0.35 + pNoise(vWP.xz * 2.3) * 0.35 + pNoise(vWP.xz * 5.9) * 0.3, reach = 10.0 + 14.0 * uHeat;
            float crust = fall(reach + 7.0, reach - 6.0, d + (n - 0.5) * 9.0) * smoothstep(0.62 - 0.12 * uHeat, 0.80 - 0.08 * uHeat, n);
            float along = dot(q, vec2(${Math.cos(Bo+.15).toFixed(4)}, ${Math.sin(Bo+.15).toFixed(4)})), side = dot(q, vec2(${(-Math.sin(Bo+.15)).toFixed(4)}, ${Math.cos(Bo+.15).toFixed(4)}));
            float w1 = abs(side - 3.0 - 5.0 * (pNoise(vec2(along * 0.07, 3.0)) - 0.5) * along * 0.06), w2 = abs(side + 6.0 + along * 0.13 - 4.0 * (pNoise(vec2(along * 0.09, 8.0)) - 0.5));
            float runs = max(fall(1.0, 0.2, w1) * fall(40.0 + 36.0 * uHeat, 14.0 + 26.0 * uHeat, along), fall(0.8, 0.15, w2) * fall(26.0 + 30.0 * uHeat, 9.0 + 18.0 * uHeat, along) * 0.8) * step(4.0, along) * smoothstep(0.2, 0.55, pNoise(vec2(along * 0.55, side * 1.3)));
            float hot = max(crust, runs) * uGlow;
            totalEmissiveRadiance += hot * mix(vec3(0.7, 0.045, 0.004), vec3(1.0, 0.30, 0.035), clamp(hot * (0.4 + 0.6 * uHeat), 0.0, 1.0)) * (0.7 + 0.7 * uHeat);
          } }`)},yd=new Ke(i,x),lt.add(yd)}var rn={top:{value:new ae},mid:{value:new ae},hor:{value:new ae},glow:{value:new ae},lit:{value:new ae},shade:{value:new ae},uSunDir:{value:new w(0,0,-1)},uCloud:{value:0},uClouds:{value:null},uTime:{value:0}},Nd={uTime:{value:0}},h0=new hc({color:3495275,flatShading:!0,shininess:70,specular:3820120}),P0;{let s=Ls.filter(([i])=>i<=-150),t=`uniform float uTime;
    ${`float seaProfile(float z){
`+s.slice(0,-1).map(([i,r],o)=>{let[a,c]=s[o+1];return`  if (z >= ${a.toFixed(1)}) return mix(${r.toFixed(2)}, ${c.toFixed(2)}, (${i.toFixed(1)} - z) / ${(i-a).toFixed(1)});`}).join(`
`)+`
  return ${s[s.length-1][1].toFixed(2)};
}`}
    float seaGround(vec2 p){ return seaProfile(p.y) - pow(max(0.0, abs(p.x) - 70.0), 2.0) * 0.006; }   // terrain() near the shore
    float fall(float hi, float lo, float x){ return 1.0 - smoothstep(lo, hi, x); }          // 1 below lo, 0 above hi
    float seaHash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float seaNoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(seaHash(i), seaHash(i + vec2(1, 0)), f.x), mix(seaHash(i + vec2(0, 1)), seaHash(i + vec2(1, 1)), f.x), f.y); }`;h0.onBeforeCompile=i=>{i.uniforms.uTime=Nd.uTime,["top","mid","hor","glow","uSunDir"].forEach(r=>{i.uniforms[r]=rn[r]}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
${t}
varying vec3 vSeaW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec3 sw = (modelMatrix * vec4(position, 1.0)).xyz;
        float inner = fall(340.0, 260.0, abs(sw.x)) * smoothstep(-525.0, -470.0, sw.z) * fall(-172.0, -200.0, sw.z);   // calm at the patch's edges
        float deep = smoothstep(-0.2, 2.0, -seaGround(sw.xz));
        float h = 0.3 * sin(dot(sw.xz, vec2(0.05, 0.22)) + uTime * 1.0 + 1.5 * seaNoise(sw.xz * 0.02))   // the long swell, bent a little
                + 0.14 * sin(dot(sw.xz, vec2(-0.21, 0.17)) + uTime * 0.8) + 0.08 * sin(dot(sw.xz, vec2(0.37, 0.29)) + uTime * 1.7)
                + 0.1 * (seaNoise(sw.xz * 0.18 + vec2(0.0, uTime * 0.4)) - 0.5);                              // chop
        h *= inner * (0.35 + 0.65 * deep);
        transformed.z += h; vSeaW = sw + vec3(0.0, h, 0.0);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
${t}
varying vec3 vSeaW;`).replace("#include <color_fragment>",`#include <color_fragment>
        float depth = vSeaW.y - seaGround(vSeaW.xz);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.25, 1.55, 1.45) + vec3(0.02, 0.06, 0.06), fall(3.5, 0.2, depth) * 0.6);   // shallows
        float near = fall(4.5, 0.6, depth);
        float roll = fract(depth * 0.55 + uTime * 0.22 + 0.6 * seaNoise(vSeaW.xz * vec2(0.035, 0.08)));   // wavy bands creeping ashore
        float crest = smoothstep(0.0, 0.04, roll) * fall(0.2, 0.05, roll);
        float lace = seaNoise(vSeaW.xz * vec2(0.22, 0.5) + vec2(uTime * 0.07, 0.0)) * 0.65 + seaNoise(vSeaW.xz * vec2(0.9, 1.6) - uTime * 0.2) * 0.35;
        float breakup = smoothstep(0.42, 0.72, lace + 0.3 * near - 0.1);
        float swash = 0.35 * sin(uTime * 0.9 + vSeaW.x * 0.04) + 0.25;                               // the wash slides up and back
        float wash = fall(0.32, 0.0, depth - swash * 0.25) * (0.75 + 0.25 * seaNoise(vSeaW.xz * 0.6 + uTime * 0.3));
        float foam = clamp(max(crest * breakup * near, wash), 0.0, 1.0);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.93, 0.95, 0.96), foam * 0.85);`).replace("void main() {",`uniform vec3 top, mid, hor, glow, uSunDir;
void main() {`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        { float far = length(vSeaW - cameraPosition), sc = 1.0 / (1.0 + far * 0.0022); vec2 w = vSeaW.xz * vec2(0.22, 1.3) * sc;       // ripples, so the sun breaks into glitter instead of flat facets
          vec2 r = vec2(seaNoise(w + uTime * 0.25), seaNoise(w * 1.3 + 17.0 - uTime * 0.21)) + 0.5 * vec2(seaNoise(w * 2.7 - uTime * 0.4), seaNoise(w * 3.1 + 5.0 + uTime * 0.35)) - 0.75;
          normal = normalize(mix(normal, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz), 0.65) + (viewMatrix * vec4(r.x * 0.10, 0.0, r.y * 0.16, 0.0)).xyz); }`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
        { vec3 d = vSeaW - cameraPosition; float dist = length(d); d /= dist;                                   // the sea mirrors the sky more the flatter you look across it
          float ruffle = seaNoise(vSeaW.xz * vec2(0.004, 0.02) + uTime * 0.02) * 0.6 + seaNoise(vSeaW.xz * vec2(0.0012, 0.006)) * 0.4;
          float mirror = pow(1.0 - clamp(-d.y, 0.0, 1.0), 6.0) * (0.42 + 0.3 * ruffle) * (1.0 - foam);
          float toSun = max(0.0, dot(normalize(d.xz), normalize(uSunDir.xz)));
          vec3 sky = mix(mid, top, 0.45) * 0.9 + glow * pow(toSun, 60.0) * 0.6;
          gl_FragColor.rgb = mix(gl_FragColor.rgb, sky, mirror);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, hor, 0.3 * smoothstep(400.0, 7000.0, dist)); }`).replace("#include <fog_fragment>","")};let n=(i,r,o,a,c=1,l=1)=>{let h=Vr(new Mn(r-i,o-a,c,l),h0,(i+r)/2,0,(o+a)/2);return h.rotation.x=-Math.PI/2,h};P0=n(-350,350,-170,-530,175,90),n(-8e3,8e3,1600,-170),n(-8e3,8e3,-530,-8500),n(-8e3,-350,-170,-530),n(350,8e3,-170,-530)}var L0=(s,e)=>new Oi().load("assets/garden/tex/"+s+(kn?"-s":"")+".webp"+Ld,e),Ud=new Cn(new Uint8Array([0,0,0,255]),1,1);Ud.needsUpdate=!0;rn.uClouds.value=Ud;L0("clouds",s=>{s.wrapS=ii,s.generateMipmaps=!1,s.minFilter=Ft,It.initTexture(s),rn.uClouds.value=s,Ud.dispose()});var Fd=new Ke(new In(1200,24,12),new kt({side:ln,depthWrite:!1,fog:!1,uniforms:rn,vertexShader:"varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform vec3 top, mid, hor, glow, lit, shade, uSunDir; uniform sampler2D uClouds; uniform float uCloud, uTime; varying vec3 vD;
    void main(){
      vec3 d = normalize(vD); float h = max(d.y, 0.0), s = max(dot(d, uSunDir), 0.0);
      vec3 c = mix(mix(hor, mid, smoothstep(0.0, 0.16, h)), top, smoothstep(0.08, 0.62, h));
      c += glow * (0.55 * pow(s, 6.0) * exp(-h * 7.0) + 0.5 * pow(s, 90.0));
      if (uCloud > 0.0 && h < 0.72) {
        vec2 q = texture2D(uClouds, vec2(atan(d.x, -d.z) / 1.5707963 + 0.62 + uTime * 0.00025, (asin(h) - 0.035) / 0.76)).rg;
        vec3 cc = mix(shade, lit, smoothstep(0.25, 0.95, q.g)) + glow * pow(s, 8.0) * 0.5;
        c = mix(c, mix(cc, hor, 0.45 * exp(-h * 9.0)), min(1.0, q.r * 1.05) * uCloud * smoothstep(0.72, 0.5, h) * smoothstep(0.03, 0.06, h));
      }
      gl_FragColor = vec4(c, 1.0);
      #include <colorspace_fragment>
      gl_FragColor.rgb += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;   // stops the smooth gradient showing bands
    }`}));Fd.renderOrder=-2;lt.add(Fd);var D0=new rt;{let s=[];for(let e=0;e<700;e++){let t=q(0,Math.PI*2),n=q(.05,1.5);s.push(Math.cos(t)*Math.cos(n)*1100,Math.sin(n)*1100,Math.sin(t)*Math.cos(n)*1100)}D0.setAttribute("position",new Ie(s,3))}var il=new bs(D0,new ts({color:16777215,size:1.6,sizeAttenuation:!1,transparent:!0,fog:!1,depthWrite:!1}));il.renderOrder=-1;lt.add(il);function rM(s,e){let t=c=>c.match(/[\d.]+/g).map(Number),n=t(s),i=t(e),r=128,o=new Uint8Array(r*r*4);for(let c=0;c<r;c++)for(let l=0;l<r;l++){let h=Math.hypot(l+.5-r/2,c+.5-r/2)/(r/2),u=(c*r+l)*4,d=h<.25?n.map((f,m)=>f+(i[m]-f)*h/.25):i.map(f=>f*(1-Math.min(1,(h-.25)/.75)));o[u]=d[0],o[u+1]=d[1],o[u+2]=d[2],o[u+3]=Math.round(d[3]*255)}let a=new Cn(o,r,r);return a.magFilter=Ft,a.minFilter=yn,a.generateMipmaps=!0,a.needsUpdate=!0,a}var Kc=new Es(new Qi({map:rM("rgba(255,250,220,1)","rgba(255,150,50,0.55)"),blending:_o,fog:!1,depthWrite:!1,transparent:!0}));Kc.scale.setScalar(320);lt.add(Kc);var N0=.17,Zr=new qt;Zr.visible=!1;Zr.scale.setScalar(5*N0);lt.add(Zr);var $c={uTex:{value:null},uLight:{value:new ae},mid:rn.mid,hor:rn.hor,glow:rn.glow,uHaze:{value:.6}},oM=new kt({uniforms:$c,transparent:!1,alphaToCoverage:!0,fog:!1,vertexShader:"varying vec2 vUv; varying float vY; void main(){ vUv = uv; vY = position.y; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform sampler2D uTex; uniform vec3 uLight, mid, hor; uniform float uHaze; varying vec2 vUv; varying float vY;
    void main(){
      vec4 t = texture2D(uTex, vUv); float a = clamp((t.a - 0.5) / max(fwidth(t.a), 0.001) + 0.5, 0.0, 1.0); if (a < 0.02) discard;
      vec3 air = mix(hor, mid, 0.55);
      gl_FragColor = vec4(mix(t.rgb * uLight * 1.5, air, clamp(uHaze + 0.18 * exp(-vY * 0.14), 0.0, 1.0)), a);
      #include <colorspace_fragment>
    }`});[["Salina",178,-1010,330,.1733,32,384],["Lipari",-292,-1e3,260,.1588,448,384],["Panarea",-78,-1030,84,.1086,864,128]].forEach(([,s,e,t,n,i,r])=>{let o=new Mn(t,t*n),a=o.attributes.uv,c=992;for(let h=0;h<a.count;h++)a.setY(h,1-(i+1.5+(1-a.getY(h))*(r-3))/c);o.translate(0,t*n/2,0);let l=new Ke(o,oM);l.position.set(s,0,e),Zr.add(l)});L0("islands",s=>{s.colorSpace=dt,s.anisotropy=4,It.initTexture(s),$c.uTex.value=s,Zr.visible=!0});var ei=kn?3600:5600,Kr=new Cr,Sn=new Float32Array(ei*3).fill(-9999),zc=new Float32Array(ei*3),kc=new Float32Array(ei),U0=new Float32Array(ei),Dt=new Float32Array(ei*3),cs=new Float32Array(ei),F0=new Float32Array(ei),Vc=new Uint8Array(ei),li=new w(Bt.x,De(Bt.x,Bt.z)+1,Bt.z);Kr.setAttribute("position",new Ie([-1,0,0,1,0,0,1,1,0,-1,1,0],3));Kr.setIndex([0,1,2,0,2,3]);Kr.instanceCount=ei;[["iPos",Sn,3],["iVel",Dt,3],["iCol",zc,3],["iSize",kc,1]].forEach(([s,e,t])=>Kr.setAttribute(s,new Pi(e,t).setUsage(zp)));var Od=new kt({uniforms:{uH:{value:360},uOpacity:{value:1}},transparent:!0,depthWrite:!1,blending:mu,blendEquation:bi,blendSrc:gu,blendDst:vo,fog:!1,side:Rt,vertexShader:`attribute vec3 iPos, iVel, iCol; attribute float iSize; varying vec3 vC; varying vec2 vQ; varying float vL, vDim; uniform float uH;
    void main(){
      vec4 a = projectionMatrix * viewMatrix * vec4(iPos, 1.0), b = projectionMatrix * viewMatrix * vec4(iPos - iVel * 0.05, 1.0);
      if (iSize <= 0.0 || a.w < 1.0 || b.w < 1.0) { gl_Position = vec4(0.0, 0.0, 2.0, 1.0); return; }
      float asp = projectionMatrix[1][1] / projectionMatrix[0][0]; vec2 A = a.xy / a.w * vec2(asp, 1.0), B = b.xy / b.w * vec2(asp, 1.0), d = A - B; float len = length(d); if (len > 0.05) { B = A - d * 0.05 / len; d = A - B; len = 0.05; }
      d = len > 1e-5 ? d / len : vec2(1.0, 0.0); float r0 = iSize * projectionMatrix[1][1] / a.w, r = clamp(r0, 1.1 / uH, 0.0065), e = r * 3.0;    // never thinner than a pixel, just fainter; never a slab when one lands by the path
      vDim = min(1.0, r0 / r); vC = iCol; vL = len / r; vQ = vec2(position.x * 3.0, mix(-3.0, vL + 3.0, position.y));
      vec2 p = B + d * (vQ.y * r) + vec2(-d.y, d.x) * vQ.x * r; gl_Position = vec4(p / vec2(asp, 1.0) * a.w, a.z, a.w);
    }`,fragmentShader:`varying vec3 vC; varying vec2 vQ; varying float vL, vDim; uniform float uOpacity;
    void main(){
      float d = length(vec2(vQ.x, vQ.y - clamp(vQ.y, 0.0, vL))); if (d > 3.0) discard;
      float core = 1.0 - smoothstep(0.45, 1.15, d), halo = (1.0 - d / 3.0); halo *= halo * 0.22;
      float a = max(core, halo) * uOpacity * vDim; gl_FragColor = vec4(mix(vC * vec3(1.0, 0.55, 0.3), vC, core) * a, a * mix(0.6, 1.0, core));
    }`}),Bd=new Ke(Kr,Od);Bd.frustumCulled=!1;Bd.renderOrder=3;lt.add(Bd);function O0(s,e,t){let i=new Uint8Array(65536);for(let a=0;a<128;a++)for(let c=0;c<128;c++){let l=(c+.5)/128*2-1,h=(a+.5)/128*2-1,u=Math.hypot(l*(t?1+.5*h:1),h),d=Math.pow(Math.max(0,1-u),2.2),f=(a*128+c)*4;for(let m=0;m<3;m++)i[f+m]=ie(e[m],s[m],Math.min(1,d*d*1.6));i[f+3]=Math.round(255*d)}let r=new Cn(i,128,128);r.magFilter=Ft,r.minFilter=yn,r.generateMipmaps=!0,r.colorSpace=dt,r.needsUpdate=!0;let o=new Es(new Qi({map:r,blending:_o,fog:!1,depthWrite:!1,transparent:!0}));return lt.add(o),o}var qo=O0([255,236,170],[255,104,18],!0),sl=O0([214,84,26],[122,40,26],!1);qo.renderOrder=2;sl.renderOrder=0;qo.position.copy(li);sl.position.copy(li).add(new w(0,14,0));var Jc={x:.79,z:.61},ld=0;function hd(s,e){let t=ld,n=t*3;ld=(ld+1)%ei;let i,r,o,a,c=Math.random()*6.283,l=Math.pow(Math.random(),2.5);if(s===0)i=6+Math.random()*11,r=.5+Math.random()*3,o=1.6+Math.random()*2.2,a=.1+l*.2;else if(s===1){let x=Math.random();i=(9+34*x*x)*(.55+.45*e)+Math.random()*5,r=(1+15*Math.random())*(1-.45*x),o=5+Math.random()*7,a=.12+l*.42}else c=Bo+(Math.random()-.5)*1.5,i=2+Math.random()*6,r=4+Math.random()*9,o=8+Math.random()*9,a=.16+l*.4;let h=Math.random()<.62?4.5:-5.5,u=Math.random()*6.283,d=Math.random()*2.2,f=li.x+h*Jc.x+Math.cos(u)*d,m=li.z+h*Jc.z+Math.sin(u)*d;Sn[n]=f,Sn[n+1]=li.y,Sn[n+2]=m,Dt[n]=Math.cos(c)*r,Dt[n+1]=i,Dt[n+2]=Math.sin(c)*r,cs[t]=F0[t]=o,U0[t]=a,Vc[t]=s===0?3:0}var aM=(()=>{let e=new Uint8Array(65536),t=(i,r)=>Ot(i,r)*.5+Ot(i*2.1+7,r*2.1)*.27+Ot(i*4.3,r*4.3+3)*.15+Ot(i*8.7+1,r*8.7)*.08;for(let i=0;i<128;i++)for(let r=0;r<128;r++){let o=r/128*5,a=i/128*5,c=t(o+31,a+12),l=t(o+c*1.6+50,a+c*1.6+80),h=Math.hypot(r+.5-128/2,i+.5-128/2)/(128/2),u=(i*128+r)*4,d=At((1-h)*1.7+(l-.5)*2.1-.35,0,1)*Ve(1,.72,h),f=165+90*At(l*1.8-.4,0,1);e[u]=e[u+1]=e[u+2]=f,e[u+3]=255*d}let n=new Cn(e,128,128);return n.magFilter=Ft,n.minFilter=yn,n.generateMipmaps=!0,n.needsUpdate=!0,n})(),B0=new ae,u0=new ae,cM=new ae(1.5,.36,.04),lM=new ae(.8,.13,.035),ud=Array.from({length:56},()=>{let s=new Es(new Qi({map:aM,transparent:!0,opacity:0,depthWrite:!1,fog:!1}));return s.userData={age:99,life:1,v:new w},s.renderOrder=1,s.visible=!1,lt.add(s),s}),H0=1,Wt=0,dd=0,fd=0,Md=2.5,Ed=-99,pd=0,md=0,gd=0,Ho=0,Sd=0;window.__shade=Vo;window.__erupt=()=>{Md=0};window.__et=()=>Wt-Ed;var _n={bloom:0,bloomLeaf:1,plumbago:2,leaf:3,scrub:4,vine:5,grass:6,reed:7,frond:8,banana:9,agave:10,cactus:11,pad:11.5},Hd=new Cn(new Uint8Array([90,100,60,0]),1,1);Hd.needsUpdate=!0;var di=new En({map:Hd,vertexColors:!0,side:Rt,alphaTest:.4,alphaToCoverage:!0});di.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal = normalize(vNormal);`)};new Oi().load("assets/garden/tex/foliage"+(kn?"-s":"")+".webp"+Ld,s=>{s.colorSpace=dt,s.anisotropy=4,It.initTexture(s),di.map=s,Hd.dispose()});var fi=s=>{let e=Ds;try{return s()}finally{Ds=e}},bd=s=>s[Math.floor(ft()*s.length)];function Gr(s){let e=[],t=[],n=[],i=[],r=[],o=new w;s.forEach(({p:c,u:l,v:h,n:u,cell:d,c:f=[1,1],tint:m=[1,1,1],flip:x,vr:g=[0,1]},p)=>{let _=d%4/4,y=(2-Math.floor(d/4))/3;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([v,A])=>{o.copy(c).addScaledVector(l,v).addScaledVector(h,A),e.push(o.x,o.y,o.z),t.push(u.x,u.y,u.z),n.push(_+((x?-v:v)*.5+.5)/4,y+(A<0?g[0]:g[1])/3);let b=A<0?f[0]:f[1];i.push(b*m[0],b*m[1],b*m[2])}),r.push(p*4,p*4+1,p*4+2,p*4,p*4+2,p*4+3)});let a=new rt;return a.setAttribute("position",new Ie(e,3)),a.setAttribute("normal",new Ie(t,3)),a.setAttribute("uv",new Ie(n,2)),a.setAttribute("color",new Ie(i,3)),a.setIndex(r),a}function zd(s,e,t,n,i){let r=[],o=0,a=new zt,c=new w,l=new w,h=new w;s.forEach(([x,g])=>{let p=x.attributes.position,_=x.index,y=_?_.count:p.count,v=(A,b)=>b.fromBufferAttribute(p,_?_.getX(A):A).applyMatrix4(g);for(let A=0;A<y;A+=3){v(A,c),v(A+1,l),v(A+2,h);let b=l.clone().sub(c).cross(h.clone().sub(c)),T=b.length();T<1e-9||(o+=T,r.push([o,c.clone(),l.clone(),h.clone(),b.normalize()]),[c,l,h].forEach(S=>a.expandByPoint(S)))}});let u=a.getCenter(new w),d=Math.max(.01,a.max.y-a.min.y),f=[],m=new w(0,1,0);for(let x=0;x<e;x++){let g=(x+ft())/e*o,[,p,_,y,v]=r.find(I=>I[0]>=g)||r[r.length-1],A=ft(),b=ft();A+b>1&&(A=1-A,b=1-b);let T=p.clone().addScaledVector(_.clone().sub(p),A).addScaledVector(y.clone().sub(p),b),S=v.clone().add(new w(q(-.7,.7),q(-.5,.7),q(-.7,.7))).normalize(),M=new w().crossVectors(Math.abs(S.y)>.95?new w(1,0,0):m,S).normalize().applyAxisAngle(S,q(-.6,.6)),E=new w().crossVectors(S,M),P=t*q(.38,.62),N=T.clone().sub(u).normalize().multiplyScalar(.8).add(v).add(new w(0,.45,0)).normalize(),D=ie(.62,1.12,At((T.y-a.min.y)/d,0,1));f.push({p:T.addScaledVector(v,-P*.25),u:M.multiplyScalar(P),v:E.multiplyScalar(P),n:N,cell:bd(n),c:[D*.88,D],tint:i,flip:ft()<.5})}return f}var Gc=(s,e,t,n,i,r,o=.12)=>Array.from({length:s},(a,c)=>{let l=Math.PI*c/s+q(-.2,.2),h=new w(Math.cos(l),0,Math.sin(l)),u=new w(q(-o,o),1,q(-o,o));return{p:u.clone().multiplyScalar(t/2-.05),u:h.multiplyScalar(e/2),v:u.multiplyScalar(t/2),n:new w(q(-.3,.3),1,q(-.3,.3)).normalize(),cell:n,c:[i,1.05],tint:r,flip:c%2}}),hM={bougainvillea:[[["SG_magenta","SG_pink"],60,.95,[0,0,1]],[["SG_leaf_dark"],16,.9,[1,5]]],citrus:[[["SG_leaf_dark","SG_leaf"],60,.85,[3,3,4]]],hibiscus:[[["SG_leaf_dark","SG_leaf"],54,.6,[3]]],plumbago:[[["SG_leaf","SG_plumbago"],46,.8,[2]]],caper:[[["SG_caper_leaf"],26,.55,[3,4]]],pot:[[["SG_leaf"],14,.4,[3]],[["SG_pink"],9,.3,[0]]]},Br=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[],this.idx=[]}add(e,t,n,{cell:i,out:r,uv:o=(u,d)=>[u,d],tone:a=()=>1,tint:c=[1,1,1],lift:l=0,poles:h=!1}){let u=this.pos.length/3,d=i===_n.cactus||i===_n.pad,f=Math.floor(i),m=f%4/4+(i>f?.125:0),x=(2-Math.floor(f/4))/3,g=d?.125:.25,p=new w,_=new w,y=new w,v=.02,A=(b,T,S)=>n(At(b,0,1),At(T,0,1),S);for(let b=0;b<=t;b++)for(let T=0;T<=e;T++){let S=T/e,M=b/t;A(S,M,p);let E=a(S,M),[P,N]=o(S,M);A(S+v,At(M,v,1-v),_).sub(A(S-v,At(M,v,1-v),new w)),A(S,M+v,y).sub(A(S,M-v,new w));let D=_.cross(y).normalize(),I=r(p);if(D.dot(I)<0&&D.negate(),D.lengthSq()<.5&&D.copy(I),D.y+=l,D.normalize(),this.pos.push(p.x,p.y,p.z),this.nor.push(D.x,D.y,D.z),this.uv.push(m+(.012+.976*P)*g,x+(.006+.988*N)/3),this.col.push(E*c[0],E*c[1],E*c[2]),T<e&&b<t){let F=u+b*(e+1)+T;h&&b===0||this.idx.push(F,F+1,F+e+2),h&&b===t-1||this.idx.push(F,F+e+2,F+e+1)}}return this}group(){let e=new rt;return[["position",this.pos,3],["normal",this.nor,3],["uv",this.uv,2],["color",this.col,3]].forEach(([t,n,i])=>e.setAttribute(t,new Ie(n,i))),e.setIndex(this.idx),new qt().add(new Ke(e,di))}},d0=s=>1-Math.abs((s%2+2)%2-1);function xd(s,e,t,{root:n,az:i,p0:r,p1:o,len:a,wide:c,fold:l,cell:h,tone:u,tint:d,roll:f=0,bow:m=1.3}){let g=[0],p=[0],_=[r];for(let T=1;T<=24;T++){let S=ie(r,o,Math.pow(T/24,m));g.push(g[T-1]+Math.cos(S)*a/24),p.push(p[T-1]+Math.sin(S)*a/24),_.push(S)}let y=(T,S)=>{let M=S*24,E=Math.min(23,Math.floor(M));return ie(T[E],T[E+1],M-E)},v=Math.cos(i),A=Math.sin(i),b=new w(-v*.4,1,-A*.4);s.add(e,t,(T,S,M)=>{let E=(T-.5)*2,P=y(g,S),N=y(p,S),D=y(_,S),I=Math.abs(E)*l*c+E*f*c,F=E*c/2*Math.sqrt(Math.max(.1,1-l*l)),U=P-Math.sin(D)*I,G=N+Math.cos(D)*I;return M.set(n.x+v*U-A*F,n.y+G,n.z+A*U+v*F)},{cell:h,out:()=>b,tone:u,tint:d,lift:.35})}function uM(s){let e=t=>{let n=fi(()=>t(!0)),i=t(!1);return i.userData.lite=n.children[0].geometry,i};s.agave=e(t=>{let n=new Br,i=24;for(let r=0;r<i;r++){let o=r/(i-1),a=ie(1.45,.22,Math.pow(o,.8))+q(-.07,.07),c=ie(1.08,.9,o);xd(n,t?1:2,t?2:4,{root:new w(Math.cos(r*2.4)*.05,.05,Math.sin(r*2.4)*.05),az:r*2.4+q(-.12,.12),p0:a,p1:a-ie(.05,.4,o)+q(-.12,.12),len:ie(.72,1.08,Math.sin(Math.min(1,o*1.5)*1.57))*q(.92,1.08),wide:.27,fold:.34,cell:_n.agave,tone:(l,h)=>c*ie(.5,1.12,Math.min(1,h*1.8))})}return n.group()}),s.prickly_pear=e(t=>{let n=new Br,i=(r,o,a,c,l)=>{let h=new ge().makeRotationY(o).multiply(new ge().makeRotationZ(a)),u=new w(0,1,0).applyMatrix4(h),d=r.clone().addScaledVector(u,.45*c),f=[.98,.9,.8][l]*q(.94,1.06),m=l===0?[1.32,1.42,1.1]:[1.2,1.3,1.25];n.add(t?6:9,t?2:4,(g,p,_)=>{let y=g*Math.PI*2,v=p*Math.PI-Math.PI/2,A=Math.cos(v),b=Math.sin(y),T=1+.16*b;return _.set(Math.cos(y)*A*.35*c*T,b*A*.48*c,Math.sin(v)*.075*c).applyMatrix4(h).add(d)},{cell:_n.pad,poles:!0,out:g=>g.clone().sub(d).normalize(),tint:m,uv:(g,p)=>{let _=Math.cos(p*Math.PI-Math.PI/2),y=g*Math.PI*2;return[.5+.49*Math.cos(y)*_,.5+.49*Math.sin(y)*_]},tone:(g,p)=>f*ie(.72,1.08,.5+.5*Math.sin(g*Math.PI*2)*Math.cos(p*Math.PI-Math.PI/2))});let x=g=>new w(Math.sin(g)*.36*c,Math.cos(g)*.46*c,0).applyMatrix4(h).add(d);if(l>0){let g=1+(ft()<.7);for(let p=0;p<g;p++){let _=g>1?(p?.62:-.62)+q(-.2,.2):q(-.3,.3);i(x(_).addScaledVector(u,-.05),o+q(-.9,.9),a-_*.75+q(-.15,.15),c*q(.74,.92),l-1)}}else{let g=Math.floor(q(0,3.6));for(let p=0;p<g;p++){let _=(p-(g-1)/2)*.42+q(-.08,.08),y=x(_),v=y.clone().sub(d).normalize(),A=new w(0,0,1).applyMatrix4(h),b=new w().crossVectors(v,A),T=y.clone().addScaledVector(v,.05);n.add(t?2:4,t?1:2,(S,M,E)=>{let P=.047*Math.pow(Math.sin(Math.min(1,M*.88+.06)*Math.PI),.6);return E.copy(y).addScaledVector(v,M*.13-.015).addScaledVector(A,Math.cos(S*6.2832)*P).addScaledVector(b,Math.sin(S*6.2832)*P)},{cell:_n.pad,out:S=>S.clone().sub(T).normalize(),tint:ft()<.7?[3.2,.32,.9]:[3,1.1,.5],uv:(S,M)=>[.3+S*.3,.3+M*.15]})}}};for(let r=0;r<3;r++)i(new w(q(-.25,.25),-.05,q(-.25,.25)),r*2.1+q(-.4,.4),q(-.35,.35),q(.9,1.15),2);return n.group()});{let t=new Br,n=(r,o,a)=>{let c=new Li(r),l=c.getLength(),h=Math.max(8,Math.round(l/.11)),u=Array.from({length:h+1},(m,x)=>{let g=c.getPointAt(x/h),p=c.getTangentAt(x/h),_=new w(Math.cos(a),0,Math.sin(a));return _.addScaledVector(p,-_.dot(p)).normalize(),{p:g,x:_,y:new w().crossVectors(p,_)}}),d=m=>(x,g,p)=>{let _=g*h,y=Math.min(h-1,Math.floor(_)),v=_-y,A=u[y],b=u[y+1],T=g*l,S=Math.min(1,Math.sqrt(Math.max(0,(l-T)/.16))+.02),M=Math.min(1,.55+T/.2),E=Math.abs(x-.5)*2,P=1+.13*Math.sin(T*17+a*3+(x<.5?m:m+1)%4*1.7),N=o*S*M*ie(.46,P,Math.pow(E,1.25)),D=(m+x)*Math.PI/2;return p.copy(A.p).lerp(b.p,v).addScaledVector(A.x,Math.cos(D)*N).addScaledVector(A.y,Math.sin(D)*N)},f=q(0,2);for(let m=0;m<4;m++)t.add(4,h,d(m),{cell:_n.cactus,tint:[1.4,1.42,1.35],out:x=>{let g=u[0].p,p=1e9;return u.forEach(_=>{let y=_.p.distanceToSquared(x);y<p&&(p=y,g=_.p)}),x.clone().sub(g).normalize()},uv:(x,g)=>[x,d0(f+m*.37+g*l/1.5)],tone:(x,g)=>ie(.72,1.12,Math.abs(x-.5)*2)*ie(.82,1.05,Math.min(1,g*3))})},i=(r,o,a)=>new w(r,o,a);n([i(0,-.1,0),i(.03,1.1,.02),i(-.03,2.2,0),i(.02,3.5,.03)],.2,.4);for(let r=0;r<7;r++){let o=r*2.4+q(-.25,.25),a=ie(.35,2,r*.43%1),c=q(.42,.72),l=q(1.2,2.1),h=Math.cos(o),u=Math.sin(o);n([i(h*.08,a,u*.08),i(h*c*.62,a+.22,u*c*.62),i(h*c,a+.65,u*c),i(h*c*1.12,a+l,u*c*1.12)],q(.125,.155),o),r%3===0&&n([i(h*c,a+.75,u*c),i(h*c-u*.24,a+.95,u*c+h*.24),i(h*c-u*.32,a+1.35+l*.2,u*c+h*.32)],.1,o+1)}s.cactus=t.group()}{let t=new Br,n=new w(.02,1.62,0);t.add(9,6,(i,r,o)=>{let a=ie(.17,.085,Math.pow(r,.8))*(1+.05*Math.sin(r*19+i*6.2832));return o.set(Math.cos(i*6.2832)*a+.03*Math.sin(r*3),-.05+r*1.75,Math.sin(i*6.2832)*a)},{cell:_n.agave,out:i=>new w(i.x,.05,i.z).normalize(),tint:[1.25,1.12,.62],uv:(i,r)=>[.36+.28*d0(i*2),.15+r*.5],tone:(i,r)=>ie(.6,1.05,r)});for(let i=0;i<11;i++){let r=i/10,o=ie(1.42,.55,r)+q(-.06,.06),a=ie(1.9,2.5,Math.min(1,r*2))*q(.92,1.05);xd(t,4,8,{root:n,az:i*2.4+q(-.15,.15),p0:o,p1:o-ie(.7,1.75,r),len:a,wide:q(.62,.74),fold:ie(.3,.08,r),cell:_n.banana,roll:q(-.18,.18),tint:r<.2?[1.15,1.18,.95]:[1,1,1],tone:(c,l)=>ie(1.05,.88,r)*ie(.75,1.08,Math.min(1,l*2))})}[1.1,4].forEach(i=>xd(t,4,6,{root:n.clone().setY(1.4),az:i,p0:.1,p1:-1.75,len:1.35,wide:.42,fold:.05,cell:_n.banana,roll:.3,bow:.5,tint:[1.9,1.05,.9],tone:()=>.72})),s.banana=t.group()}}var Qo=new En({vertexColors:!0,side:Rt});Qo.onBeforeCompile=s=>{jo(s),s.uniforms.uPhoto=Qn.basalt;let e=new ae().setRGB(110/255,0,0,dt).r;s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float aK; attribute vec2 uv2k; varying vec3 vBk;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vBk = vec3(uv2k, aK);`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uPhoto; varying vec3 vBk; float bkH;
${Yr}`).replace("#include <color_fragment>",`#include <color_fragment>
      bkH = 0.0; vec2 bx = dFdx(vBk.xy), by = dFdy(vBk.xy);
      if (vBk.z > 1.5) {                                                    // palm: rows of diamonds, each a ledge that catches light above and shade below
        float y = vBk.y + 0.030 * (pNoise(vec2(vWP.x + vWP.z, vWP.y) * 7.0) - 0.5) + 0.016 * (pNoise(vec2(vWP.x - vWP.z, vWP.y) * 23.0) - 0.5); vec2 g = vec2(vBk.x + y / 0.10, vBk.x - y / 0.10), f = fract(g); float px = clamp(length(fwidth(g)) * 1.1, 0.0, 1.0), e = min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y)), id = pHash(floor(g));
        float scar = smoothstep(0.02, 0.2, e), up = (f.x - f.y) * 0.5 + 0.5, grain = textureGrad(uPhoto, vBk.xy * vec2(0.5, 5.0), bx * vec2(0.5, 5.0), by * vec2(0.5, 5.0)).r / ${e.toFixed(4)};
        diffuseColor.rgb *= mix(mix(0.42, 1.12, scar) * mix(0.62, 1.25, up) * (0.72 + 0.5 * id), 0.84, px) * mix(1.0, grain, 0.8) * (0.8 + 0.35 * pNoise(vWP.xz * 2.0 + vWP.y * 1.6)); bkH = (scar * (0.25 + 0.75 * up) * 0.020 + grain * 0.004) * (1.0 - px);
      } else if (vBk.z > 0.5) {                                             // bark: the pitted photo drawn out lengthways into ridges
        vec2 k = vec2(1.0, 0.55), k2 = vec2(2.0, 3.1); float a = textureGrad(uPhoto, vBk.xy * k, bx * k, by * k).r / ${e.toFixed(4)}, b = textureGrad(uPhoto, vBk.xy * k2 + 0.4, bx * k2, by * k2).r / ${e.toFixed(4)}, near = 1.0 - smoothstep(6.0, 16.0, length(vWP - cameraPosition));
        float rough = clamp(vBk.z * 2.0 - 1.0, 0.0, 1.0);                      // 1 bark, less for peeled and planed wood
        diffuseColor.rgb *= mix(1.0, a, 0.95 * rough) * mix(1.0, b, 0.5 * rough) * (0.8 + 0.4 * pNoise(vWP.xz * 5.0 + vWP.y * 2.0)); bkH = (a * 0.011 + b * 0.003) * near * rough;
      }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      if (bkH > 0.0) { vec3 P = -vViewPosition, dx = dFdx(P), dy = dFdy(P), r1 = cross(dy, normal), r2 = cross(normal, dx); float det = dot(dx, r1); normal = normalize(abs(det) * normal - sign(det) * (dFdx(bkH) * r1 + dFdy(bkH) * r2) * faceDirection); }`)};Qo.customProgramCacheKey=()=>"bark";var qr=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[],this.k=[],this.idx=[]}limb(e,t,{seg:n=8,nb:i=0,kind:r=1,col:o,lobes:a=0,turns:c=0,reps:l=2}){let h=new Li(e.map(p=>p.isVector3?p:new w(...p))),u=h.getLength(),d=i||Math.max(3,Math.round(u/.14)),f=this.pos.length/3,m=new w(1,0,0),x=new w,g=new w;for(let p=0;p<=d;p++){let _=p/d,y=h.getPointAt(_),v=h.getTangentAt(_);m.addScaledVector(v,-m.dot(v)),m.lengthSq()<1e-4&&m.set(0,0,1),m.normalize(),x.crossVectors(v,m);let A=t(_);for(let b=0;b<=n;b++){let T=b/n*6.28319,S=3*T+c*_*6.28,M=A*(1+a*(Math.sin(S)+.5*Math.sin(2*T-_*5))),E=A*a*(3*Math.cos(S)+Math.cos(2*T-_*5)),P=Math.cos(T),N=Math.sin(T);g.copy(y).addScaledVector(m,P*M).addScaledVector(x,N*M),this.pos.push(g.x,g.y,g.z);let D=E/M;if(g.set(0,0,0).addScaledVector(m,P+D*N).addScaledVector(x,N-D*P).normalize(),this.nor.push(g.x,g.y,g.z),this.uv.push(b/n*l,_*u),this.col.push(...typeof o=="function"?o(_,T):o),this.k.push(r),b<n&&p<d){let I=f+p*(n+1)+b;this.idx.push(I,I+1,I+n+2,I,I+n+2,I+n+1)}}}return h}geo(e,t,n){/^(Octa|Icosa)hedronGeometry$/.test(e.type)&&(e.attributes.normal.copy(e.attributes.position).needsUpdate=!0),n&&e.applyMatrix4(n),e.normalizeNormals();let i=e.attributes.position,r=e.attributes.normal,o=this.pos.length/3;for(let a=0;a<i.count;a++)this.pos.push(i.getX(a),i.getY(a),i.getZ(a)),this.nor.push(r.getX(a),r.getY(a),r.getZ(a)),this.uv.push(0,0),this.col.push(...typeof t=="function"?t(i.getX(a),i.getY(a),i.getZ(a),a):t),this.k.push(0);for(let a=0;a<(e.index?e.index.count:i.count);a++)this.idx.push(o+(e.index?e.index.getX(a):a));return this}build(){let e=new rt;return[["position",this.pos,3],["normal",this.nor,3],["uv2k",this.uv,2],["color",this.col,3],["aK",this.k,1]].forEach(([t,n,i])=>e.setAttribute(t,new Ie(n,i))),e.setIndex(this.idx),e}},z0=s=>new Je().setFromUnitVectors(new w(0,1,0),s);function dM(s,e,t,n,i){let r=z0(t).multiply(new Je().setFromAxisAngle(new w(0,1,0),q(0,6.28))),o=new ge().compose(e,r,new w(n,n,n)),a=5,c=5,l=te(13639723,i),h=te(7146012,i),u=te(15222858,i),d=q(.75,1.1);for(let m=0;m<5;m++){let x=[],g=[],p=[],_=m*1.25664,y=q(0,6);for(let A=0;A<=c;A++)for(let b=0;b<=a;b++){let T=b/a*2-1,S=.04+.96*A/c,M=S*(1-.13*T*T*S),E=T*.6*Math.pow(Math.sin(Math.min(1,S*1.02)*2.15),.8),P=.62*Math.pow(S,.7)-.5*d*Math.pow(S,2.4)+.075*Math.sin(T*5+y)*S*S+.1*T*S;x.push(Math.cos(_)*M-Math.sin(_)*E,P,Math.sin(_)*M+Math.cos(_)*E);let N=Ve(.12,.42,S),D=1-.13*(b%2);if(p.push(h.map((I,F)=>ie(I,ie(l[F],u[F],Ve(.75,1,S)*.6),N)*D)),b<a&&A<c){let I=A*(a+1)+b;g.push(I,I+a+2,I+1,I,I+a+1,I+a+2)}}let v=new rt;v.setAttribute("position",new Ie(x,3)),v.setIndex(g),v.computeVertexNormals(),s.geo(v,(A,b,T,S)=>p[S],o)}let f=(m,x,g)=>new w(m,x,g).applyMatrix4(o);s.limb([f(0,.02,0),f(.03,.6,.02),f(.12,1.15,.05)],m=>n*ie(.05,.022,m),{seg:4,nb:3,kind:0,col:te(14703184)});for(let m=0;m<12;m++){let x=q(.6,1.08),g=m*2.4;s.geo(new Ro(.042,0),te(m>9?11540520:15777836),new ge().multiplyMatrices(o,Pe(.03+.09*(x-.6)*2+Math.cos(g)*.085,x,.03+Math.sin(g)*.085)))}}function fM(s){let e=i=>{let r=[];s[i].updateMatrixWorld(!0),s[i].traverse(o=>{o.isMesh&&o.material!==di&&r.push(o)}),r.forEach(o=>o.removeFromParent())},t=(i,r)=>{e(i);let o=new qr,a=new qr;fi(()=>r(a,!0)),r(o,!1);let c=new Ke(o.build(),Qo);c.userData.lite=a.build(),s[i].add(c)},n=(i,r,o)=>new w(i,r,o);t("palm",(i,r)=>{let o=r?7:16,a=te(9140841),c=te(5061163),l=h=>{let u=h/6.5;return n(.6*u*u,h,.03*Math.sin(h*1.3))};i.limb([-.25,.4,1.2,2.4,3.6,4.8,5.6,6.2,6.75].map(l),h=>{let u=h*7;return .215+.17*Math.exp(-u*2.2)+.012*Math.sin(u*2.7)+.15*Ve(5.1,6.2,u)-.24*Ve(6.4,7,u)},{seg:o,nb:r?9:36,kind:2,reps:8,col:h=>a.map((u,d)=>ie(u,c[d],Ve(.72,.86,h))*ie(.55,1,Ve(.03,.09,h)))});for(let h=0;h<(r?0:74);h++){let u=ie(5.25,6.6,h/73),d=h*2.4,f=.2+.13*Ve(5.1,6.1,u),m=n(Math.cos(d),0,Math.sin(d)),x=l(u).addScaledVector(m,f),g=m.clone().multiplyScalar(ie(.08,.17,h/73)).setY(q(.12,.2)),p=te(10121542,q(.55,1.05));i.limb([x.clone().addScaledVector(m,-.05),x.clone().addScaledVector(g,.5),x.clone().add(g)],_=>ie(.075,.04,_),{seg:5,nb:2,kind:1,col:_=>p.map(y=>y*ie(.45,1.15,_))})}for(let h=0;h<5;h++){let u=h*1.31+.4,d=n(Math.cos(u),0,Math.sin(u)),f=l(6.35),m=q(.85,1.1),x=(_,y)=>f.clone().addScaledVector(d,_).add(n(0,y,0)),g=te(13208106),p=x(.62,-m+.15);i.limb([x(.15,0),x(.42,.12),x(.58,-.2),p],()=>.021,{seg:r?3:5,nb:r?3:7,kind:0,col:g});for(let _=0;_<(r?3:15);_++){let y=_*2.4,v=.05+.17*Math.sqrt((_+.5)/15),A=p.clone().add(n(Math.cos(y)*v,q(-.5,-.28),Math.sin(y)*v));r||i.limb([p.clone().add(n(0,q(0,.12),0)),p.clone().lerp(A,.5).add(n(Math.cos(y)*.05,.05,Math.sin(y)*.05)),A],()=>.005,{seg:3,nb:3,kind:0,col:te(12089894)});for(let b=0;b<(r?1:9);b++){let T=r?.6:.25+b*.095,S=p.clone().lerp(A,T),M=r?.13:.018;i.geo(r?new ns(M,0):new Ro(M,0),te([13662748,12082968,14260784][(_+b)%3],q(.8,1.1)),Pe(S.x+Math.cos(b*2.4+_)*.028,S.y,S.z+Math.sin(b*2.4+_)*.028,0,0,0,1,1.45,1))}}}}),t("pot",(i,r)=>{let o=[[.001,0],[.19,0],[.205,.015],[.262,.24],[.312,.455],[.345,.46],[.362,.475],[.366,.555],[.355,.58],[.335,.582],[.322,.565],[.312,.5]],a=te(11559487);i.geo(new To((r?o.filter((c,l)=>[1,4,6,8,11].includes(l)):o).map(c=>new le(...c)),r?9:26),(c,l,h)=>{let u=Ve(.45,.75,Ot(c*9+5,h*9+l*7))*.35;return a.map(d=>ie(d*ie(.62,1.05,Ve(0,.3,l)),.42,u*Ve(.05,.3,l)))}),i.geo(new br(.318,r?9:22).rotateX(-Math.PI/2),te(3878178),Pe(0,.525,0))}),t("bougainvillea",(i,r)=>{let o=te(8086355),a=r?2:4;for(let c=0;c<a;c++){let l=c*1.7,h=[.085,.06,.045,.032][c],u=(d,f)=>n(.05+Math.cos(l+d*2.1)*f+.09*Math.sin(d*1.9),d,Math.sin(l+d*2.1)*f+.06*Math.sin(d*2.6+1));i.limb([u(-.12,.11),u(.35,.075),u(.8,.07),u(1.25,.085),u(1.7,.13),u(2.15,.22)],d=>h*ie(1.25,.72,d),{seg:r?4:8,nb:r?4:16,col:d=>o.map(f=>f*ie(1,.62,d)),lobes:.1,turns:1});for(let d=0;d<(r?1:3);d++){let f=u(1.55+.25*d,.12),m=l+d*2.2,x=Math.sin(m)*1.15,g=Math.cos(m)*.7;i.limb([f,n(f.x+g*.35,f.y+.35,f.z+x*.35),n(g,2.45+.2*d,x),n(g*1.3,2.75+.1*d,x*1.25)],p=>h*ie(.55,.12,p),{seg:r?3:5,nb:r?3:7,col:o.map(p=>p*.6)})}}}),t("citrus",(i,r)=>{let o=te(9076076),a=n(.03,1.02,.01);i.limb([n(0,-.1,0),n(.05,.35,.02),n(0,.75,-.02),n(.03,1.15,.01)],c=>.085+.05*Math.exp(-c*9)+.018*c,{seg:r?6:12,nb:r?3:12,col:o,lobes:.055,turns:.4});for(let c=0;c<(r?3:5);c++){let l=c*2.4+.5,h=Math.cos(l),u=Math.sin(l),d=n(h*.42,1.62,u*.42),f=n(h*.85,2.15+.12*(c%3),u*.85);i.limb([n(a.x-h*.02,.95,-u*.02),n(h*.16,1.28,u*.16),d,f],m=>ie(.062,.016,m),{seg:r?4:7,nb:r?3:9,col:m=>o.map(x=>x*ie(.95,.5,m)),lobes:.04}),r||[-.8,.8].forEach(m=>i.limb([d,n(Math.cos(l+m)*.7,1.9,Math.sin(l+m)*.7),n(Math.cos(l+m)*1.05,2,Math.sin(l+m)*1.05)],x=>ie(.026,.007,x),{seg:4,nb:4,col:o.map(x=>x*.55)}))}for(let c=0;c<17;c++){let l=c*2.4+q(-.3,.3),h=q(-.85,.35),u=1.2,d=Math.cos(l)*Math.cos(h)*u,f=2.12+Math.sin(h)*.98,m=Math.sin(l)*Math.cos(h)*u,x=r?new ns(1,0):new In(1,10,10),g=x.attributes.position;if(!r)for(let y=0;y<g.count;y++){let v=g.getY(y);g.setY(y,v*(1.12+.26*Math.pow(Math.abs(v),8)))}let p=ft(),_=te(p<.22?12172602:p<.6?15780910:15317279,q(.88,1.05));i.geo(x,(y,v)=>_.map(A=>A*ie(.72,1.05,At((v-f)*8+.6,0,1))),Pe(d,f,m,q(-.35,.35),0,q(-.35,.35),.05,.057,.05))}}),t("hibiscus",(i,r)=>{let o=te(10193784),a=r?3:6;for(let c=0;c<a;c++){let l=c*2.4,h=Math.cos(l),u=Math.sin(l),d=q(.3,.55),f=q(1.2,1.75),m=n(h*d*.75,f*.62,u*d*.75);i.limb([n(h*.05,-.08,u*.05),n(h*.11,.3,u*.11),m,n(h*d,f,u*d)],x=>ie(c?.03:.042,.009,x),{seg:r?3:6,nb:r?3:9,col:x=>o.map(g=>g*ie(1,.5,x)),lobes:.03}),r||i.limb([m,n(h*d+u*.18,f*.85,u*d-h*.18),n(h*d*1.2+u*.34,f,u*d*1.2-h*.34)],x=>ie(.015,.005,x),{seg:4,nb:4,col:o.map(x=>x*.6)})}if(!r)for(let c=0;c<17;c++){let l=c<12,h=c*2.4+q(-.3,.3),u=l?q(0,.95):q(.2,1.2),d=n(Math.cos(h)*Math.cos(u),Math.sin(u),Math.sin(h)*Math.cos(u)),f=l?.86:.47,m=n(l?0:.25,l?1.15:1.85,l?0:.1).add(n(d.x*f,d.y*f*.9,d.z*f)),x=d.clone().add(n(q(-.35,.35),q(0,.35),q(-.35,.35))).normalize();i.limb([m.clone(),m.clone().addScaledVector(x,-.06),m.clone().addScaledVector(d,-.2).add(n(0,-.07,0))],()=>.006,{seg:4,nb:3,kind:0,col:te(6257204)}),c%6===5?i.geo(new In(1,7,6),te(12066088),new ge().compose(m,z0(x),new w(.018,.05,.018))):dM(i,m,x,q(.105,.135),q(.85,1.08))}})}function pM(s){fi(()=>{Object.entries(hM).forEach(([t,n])=>{let i=s[t];i.updateMatrixWorld(!0);let r=[],o=[];n.forEach(([a,c,l,h])=>{let u=[];i.traverse(d=>{d.isMesh&&a.includes(d.material.name)&&(u.push([d.geometry,d.matrixWorld.clone()]),o.push(d))}),r.push(...zd(u,c,l,h))}),o.forEach(a=>a.removeFromParent()),i.add(new Ke(Gr(r),di))});{let t=s.palm,n=new w,i=new w,r=[],o=[],a=0;t.updateMatrixWorld(!0),t.traverse(c=>{if(c.isMesh&&(/leaf/.test(c.material.name)&&o.push(c),c.material.name==="SG_trunk")){let l=c.geometry.attributes.position;for(let h=0;h<l.count;h++)i.fromBufferAttribute(l,h).applyMatrix4(c.matrixWorld),i.y>6.5&&(n.add(i),a++)}}),n.divideScalar(a),o.forEach(c=>c.removeFromParent());for(let c=0;c<34;c++){let l=c*2.4,h=c/33,u=ie(1.35,-.35,h)+q(-.1,.1),d=q(2.7,3.3),f=5,m=new w(-Math.sin(l),q(-.35,.35),Math.cos(l)).multiplyScalar(.55),x=n.clone();for(let g=0;g<f;g++){let p=u-(.75+.5*(1-h))*Math.pow((g+.5)/f,1.4)*1.3,_=new w(Math.cos(l)*Math.cos(p),Math.sin(p),Math.sin(l)*Math.cos(p)).multiplyScalar(d/f/2);r.push({p:x.clone().add(_),u:m,v:_,n:new w(Math.cos(l)*.6,1,Math.sin(l)*.6).normalize(),cell:_n.frond,c:[ie(1.1,.72,h),ie(1.15,.8,h)],vr:[g/f,(g+1)/f]}),x.addScaledVector(_,2)}}t.add(new Ke(Gr(r),di))}let e=t=>new qt().add(new Ke(Gr(t),di));s.grass_tuft=e(Gc(3,1.15,.95,_n.grass,.5,[.86,.92,.74])),s.broom=e([...Gc(4,2,1.7,_n.grass,.5,[.62,.86,.42],.25),...Gc(2,1.5,1.3,_n.grass,.6,[1.25,1.12,.45],.3)]),uM(s),fM(s)})}var rl=[],mM=new w;function Fs(s,e,t,{colors:n=null,far:i=1/0,cx:r=90,cz:o=45,lite:a=null}={}){let c=new Map;t.forEach((l,h)=>{let u=Math.floor(l.elements[12]/r+.5)+","+Math.floor(l.elements[14]/o);c.has(u)||c.set(u,[]),c.get(u).push(h)}),c.forEach(l=>{let h=new es(s,e,l.length);l.forEach((u,d)=>{h.setMatrixAt(d,t[u]),n&&h.setColorAt(d,n[u])}),h.computeBoundingSphere(),h.matrixAutoUpdate=!1,h.userData.far=i,a&&(h.userData.lod=[s,a]),lt.add(h),rl.push(h)})}function gM(){rl.forEach(s=>{let e=s.boundingSphere,{far:t,lod:n}=s.userData;if(t===1/0&&!n)return;let i=mM.copy(e.center).distanceTo(it.position)-e.radius;s.visible=i<t,n&&(s.geometry=n[i<22?0:1])})}var _d={},xM=s=>{if(!_d[s]){let e=new ns(1,s);e.deleteAttribute("uv"),e.deleteAttribute("normal"),_d[s]=Qp(e)}return _d[s]};function Os(s,e,{p:t=6,faces:n=8,rough:i=.05,chip:r=0}={}){let o=m=>Ze(e*13.7+m,e*3.1+m*.7),a=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map((m,x)=>[new w(...m).add(new w(o(x)-.5,o(x+20)-.5,o(x+40)-.5).multiplyScalar(.7)).normalize(),.78+.22*o(x+60)]);for(let m=0;m<n;m++){let x=1-2*(m+.5)/n,g=m*2.4+o(m+80)*1.4,p=Math.sqrt(1-x*x);a.push([new w(Math.cos(g)*p,x,Math.sin(g)*p),.86+.26*o(m+100)])}let c=xM(s).clone(),l=c.attributes.position,h=new w,u=m=>Ot(h.x*m+h.y*m*.7+e*9,h.z*m-h.y*m*.6+40)+Ot(h.y*m+70,(h.x-h.z)*m*.7+e*5)-1;for(let m=0;m<l.count;m++){h.fromBufferAttribute(l,m).normalize();let x=0;for(let[p,_]of a){let y=h.dot(p)/_;y>0&&(x+=y**t)}let g=x**(-1/t)*(1+i*(u(2.3)+.6*u(5.1)+(s>5?.35*u(11):0))-r*(Ve(.02,.1,u(1.7))+.5*Ve(0,.06,u(3.4))));l.setXYZ(m,h.x*g,h.y*g,h.z*g)}c.computeBoundingBox();let{min:d,max:f}=c.boundingBox;for(let m=0;m<l.count;m++)l.setXYZ(m,(l.getX(m)-d.x)/(f.x-d.x)*2-1,(l.getY(m)-d.y)/(f.y-d.y)*2-1,(l.getZ(m)-d.z)/(f.z-d.z)*2-1);return c.computeVertexNormals(),c}function f0(s,e,t){let n=new En,i=new ae().setRGB(110/255,0,0,dt).r;return n.onBeforeCompile=r=>{jo(r),Object.assign(r.uniforms,{uPhoto:Qn.basalt,rTop:rn.top,rHor:rn.hor}),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vRk;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vRk = vec2(position.y, 0.5);
      #ifdef USE_INSTANCING
        vRk.y = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5);
      #endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uPhoto; uniform vec3 rTop, rHor; varying vec2 vRk; vec3 rkN; float rkWet;
${Yr}
      float rk(vec2 u, vec2 dx, vec2 dy){ return textureGrad(uPhoto, u, dx, dy).r / ${i.toFixed(4)}; }
      vec3 rkSide(vec2 u, vec2 dx, vec2 dy, float near){                    // brightness, and its slope both ways
        float c = rk(u, dx, dy); if (near <= 0.0) return vec3(c, 0.0, 0.0);
        float e = 0.006; return vec3(c, (vec2(rk(u + vec2(e, 0.0), dx, dy), rk(u + vec2(0.0, e), dx, dy)) - c) * near); }`).replace("#include <color_fragment>",`#include <color_fragment>
        { vec3 N = inverseTransformDirection(normalize(vNormal), viewMatrix), q = vWP / ${s.toFixed(2)} + vRk.y * 7.0, dx = dFdx(q), dy = dFdy(q), w = pow(abs(N), vec3(5.0)); w /= w.x + w.y + w.z;
          float dist = length(vWP - cameraPosition), near = 1.0 - smoothstep(9.0, 20.0, dist), pit = mix(0.35, 1.0, smoothstep(0.25, 0.6, vRk.y)); vec3 g = vec3(0.0); float t = 0.0, k = 0.0;
          if (w.x > 0.12) { vec3 s = rkSide(q.zy, dx.zy, dy.zy, near); t += s.x * w.x; g += vec3(0.0, s.z, s.y) * w.x; k += w.x; }
          if (w.y > 0.12) { vec3 s = rkSide(q.xz, dx.xz, dy.xz, near); t += s.x * w.y; g += vec3(s.y, 0.0, s.z) * w.y; k += w.y; }
          if (w.z > 0.12) { vec3 s = rkSide(q.xy, dx.xy, dy.xy, near); t += s.x * w.z; g += vec3(s.y, s.z, 0.0) * w.z; k += w.z; }
          t = mix(1.0, t / k, pit); g *= pit / k; rkN = normalize(N - ${e.toFixed(2)} * (g - dot(g, N) * N));
          float big = pNoise(vWP.xz * 1.9 + vWP.y * 1.3 + vRk.y * 31.0), fine = pNoise(vWP.zx * 7.0 - vWP.y * 6.0);
          diffuseColor.rgb *= t * (0.78 + 0.44 * big) * mix(0.34, 1.0, smoothstep(-0.55, 0.45, N.y + 0.5 * vRk.x + 0.25));      // shaded where it curves under
          rkWet = 0.0;
          ${t?`rkWet = smoothstep(0.75, 0.15, vWP.y + 0.25 * fine) * smoothstep(-203.0, -209.0, vWP.z); diffuseColor.rgb *= 1.0 - 0.5 * rkWet;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.036, 0.034, 0.035) * t, 0.55 * smoothstep(-0.05, -0.5, vRk.x));                                        // sand stuck to the foot`:`float up = smoothstep(0.15, 0.8, N.y), li = smoothstep(0.60, 0.72, 0.55 * pNoise(vWP.xz * 4.3 + vWP.y * 3.0 + 9.0) + 0.45 * pNoise(vWP.zx * 17.0 + vWP.y * 13.0));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.20, 0.195, 0.16) * (0.6 + 0.4 * t), li * (0.25 + 0.5 * up)); 
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.17, 0.045) * (0.6 + 0.4 * t), smoothstep(0.70, 0.78, 0.5 * pNoise(vWP.zy * 3.1 + vWP.x * 2.0 + 30.0) + 0.5 * pNoise(vWP.xz * 14.0 - vWP.y * 12.0 + 5.0)) * 0.6);`}
        }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = normalize((viewMatrix * vec4(rkN, 0.0)).xyz);`).replace("#include <opaque_fragment>",`${t?`if (rkWet > 0.01) { vec3 V = normalize(vWP - cameraPosition), R = reflect(V, rkN); float F = 0.03 + 0.6 * pow(1.0 - clamp(-dot(V, rkN), 0.0, 1.0), 4.0);
          outgoingLight = mix(outgoingLight, mix(rHor, rTop, smoothstep(0.0, 0.7, R.y)), F * rkWet * smoothstep(-0.1, 0.25, R.y)); }`:""}
        #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"rock"+s+e+t,n}var ol={hill:f0(.75,1.1,!1),shore:f0(.55,.9,!0)},wd=[5920083,4933964,6774874,7033418,5524810,8024168].map(s=>new ae(s)),p0=[{p:60,faces:9,rough:.07,chip:.09},{p:40,faces:6,rough:.09,chip:.12},{p:80,faces:12,rough:.06,chip:.07}];function Oo(s,e=-.1,t={}){let n={};s.forEach(l=>{let h=Math.floor(Ze(l.x,l.z)*3),u=l.s>.95?kn?7:10:l.s>.3?4:1;(n[h+" "+u]=n[h+" "+u]||[]).push(l)});let i=new w(0,1,0),r=new w,o=new Je,a=new Je,c=.6;Object.entries(n).forEach(([l,h])=>{let[u,d]=l.split(" ").map(Number),f=(m,x)=>Ze(m.x*3+x,m.z*5-x);Fs(Os(d,u+1,p0[u]),ol.hill,h.map(m=>(r.set(De(m.x-c,m.z)-De(m.x+c,m.z),2*c,De(m.x,m.z-c)-De(m.x,m.z+c)).normalize(),t.flat&&r.copy(i),r.lerp(i,.35).normalize(),o.setFromUnitVectors(i,r).multiply(a.setFromEuler(new Pt((f(m,1)-.5)*.4,m.ry,(f(m,2)-.5)*.4))),new ge().compose(new w(m.x,m.y+(.24+e)*m.s,m.z),o,new w(m.s*(.85+.35*f(m,3)),m.s*(.5+.22*f(m,4)),m.s*(.7+.3*f(m,5)))))),{colors:h.map(m=>wd[Math.floor(f(m,6)*wd.length)].clone().multiplyScalar(.8+.45*f(m,7))),lite:d>1?Os(d>5?3:1,u+1,p0[u]):null,...t.cells||{}})})}var Zt={x0:-42,x1:42,z0:-90,z1:-236},zo=null,Wc=new kt({side:Rt,vertexShader:`varying vec3 vWP; void main(){ vec4 wp = vec4(position, 1.0);
    #ifdef USE_INSTANCING
      wp = instanceMatrix * wp;
    #endif
    wp = modelMatrix * wp; vWP = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }`,fragmentShader:`${Yr} void main(){ float h = vWP.y - groundY(vWP.z); gl_FragColor = vec4(vec3(1.0 - 0.8 * smoothstep(0.1, 2.6, h)), 1.0); }`}),k0=new Ii(-1,1,1,-1,0,1),V0=new Mn(2,2),G0=(s,e)=>new kt({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:e}),W0=G0({t:{value:null},d:{value:null}},`varying vec2 vUv; uniform sampler2D t; uniform vec2 d;
  void main(){ float s = 0.0, k = 0.0; for (int i = -12; i <= 12; i++) { float x = float(i) / 5.0, g = exp(-0.5 * x * x); s += g * texture2D(t, vUv + d * x).r; k += g; } gl_FragColor = vec4(vec3(s / k), 1.0); }`),X0=G0({n:{value:null},w:{value:null}},"varying vec2 vUv; uniform sampler2D n; uniform sampler2D w; void main(){ gl_FragColor = vec4(vec3(min(0.85, 0.5 * texture2D(n, vUv).r + 1.0 * texture2D(w, vUv).r)), 1.0); }");function q0(){let s=kn?512:1024,e=Math.round(s*(Zt.z0-Zt.z1)/(Zt.x1-Zt.x0)),t=s/(Zt.x1-Zt.x0),n=new Ii((Zt.x0-Zt.x1)/2,(Zt.x1-Zt.x0)/2,(Zt.z0-Zt.z1)/2,(Zt.z1-Zt.z0)/2,1,200);n.up.set(0,0,1),n.position.set((Zt.x0+Zt.x1)/2,-40,(Zt.z0+Zt.z1)/2),n.lookAt(n.position.x,0,n.position.z),n.updateMatrixWorld();let i=()=>new Fn(s,e,{depthBuffer:!0,generateMipmaps:!1}),r=i(),o=i(),a=i();zo=zo||i();let c=[],l=[];rl.forEach(f=>{f.visible||(f.visible=!0,l.push(f))}),lt.traverse(f=>{!(f.isMesh||f.isSprite||f.isPoints||f.isLine)||!f.visible||f!==yd&&f.isMesh&&(f.material.isMeshLambertMaterial||f.material.isMeshStandardMaterial)||(f.visible=!1,c.push(f))});let h=It.getRenderTarget();lt.overrideMaterial=Wc,It.setRenderTarget(r),It.clear(),It.render(lt,n),lt.overrideMaterial=null,c.forEach(f=>{f.visible=!0}),l.forEach(f=>{f.visible=!1});let u=(f,m,x)=>{for(let g in m)f.uniforms[g].value=m[g];It.setRenderTarget(x),It.render(new Ke(V0,f),k0)},d=(f,m,x,g,p)=>u(W0,{t:f.texture,d:new le(x*p*t/s,g*p*t/e)},m);d(r,o,1,0,.2),d(o,a,0,1,.2),d(a,o,1,0,1.1),d(o,r,0,1,1.1),u(X0,{n:a.texture,w:r.texture},zo),It.setRenderTarget(h),[r,o,a].forEach(f=>f.dispose()),Vo.uShade.value=zo.texture,Vo.uShadeM.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Vo.uShadeOn.value=1}function Y0(){if(It.compile(lt,it),!zo){let t=V0,n=new es(t,Wc,1),i=new bo,r=new Fn(1,1);n.setColorAt(0,new ae),i.add(n,new es(t,Wc,1),new Ke(t,Wc),new Ke(t,W0),new Ke(t,X0)),It.setRenderTarget(r),It.compile(i,k0),It.setRenderTarget(null),r.dispose()}let s=performance.now(),e=[...It.info.programs];return new Promise(t=>{let n=()=>e.every(i=>i.isReady())||performance.now()-s>15e3?t():setTimeout(n,15);n()})}var _M=1;function vM(){let s=[],e=[];lt.traverse(t=>{t.frustumCulled&&(t.frustumCulled=!1,s.push(t))}),rl.forEach(t=>{t.visible||(t.visible=!0,e.push(t))}),It.render(lt,it),s.forEach(t=>{t.frustumCulled=!0}),e.forEach(t=>{t.visible=!1})}var Yo=[],Go=(s,e)=>Math.abs(s-ci(e)),Td=(s,e)=>e<-96&&e>-192&&Math.abs(s)<17,Hr=(s,e)=>Math.hypot(s-Bt.x,e-Bt.z),Z0=(s,e)=>{let t=Bt.x,n=Bt.z,i=At((s*t+e*n)/(t*t+n*n),0,1);return Math.hypot(s-t*i,e-n*i)},jc=(s,e)=>Yo.every(([t,n,i])=>(s-t)**2+(e-n)**2>i*i);function Jn(s,e,t,n,i,r,o=1,a=1,c=1.2){let l=[],h=0;for(;l.length<s&&h++<s*60;){let u=q(t,n),d=q(i,r),f=De(u,d);f<c||!e(u,d,f)||l.push({x:u,y:f,z:d,ry:q(0,6.28),s:q(o,a)})}return l}var yM=new w(0,1,0);function MM(){let e=[],t=[],n=new ge,i=new Je;Jn(2600,(l,h)=>Go(l,h)>3.5&&!Td(l,h)&&jc(l,h)&&Z0(l,h)>9&&Hr(l,h)>62+Ze(l,h)*30,-175,175,-204,70,.7,2.6,2.5).forEach(l=>{i.setFromEuler(new Pt(q(0,3),q(0,3),0)),n.compose(new w(l.x,l.y+l.s*.25,l.z),i,new w(l.s*1.3,l.s*.7,l.s*1.3)),e.push(n.clone()),t.push(new ae().setHSL(q(.2,.31),q(.28,.5),q(.2,.36)))}),fi(()=>{let l=[[new ns(1,1),new ge]],h=new w,u=new Je,d=new w,f=new Je,m=[[],[]],x=[[],[]];e.forEach((g,p)=>{g.decompose(h,u,d),g.compose(h,f.setFromAxisAngle(yM,p*2.4),d.multiplyScalar(.92)),t[p].setHSL(.16+p*.618%1*.1,.25,.5).multiplyScalar(2*(.75+p*.377%1*.45)),(Go(h.x,h.z)<9+d.x*2?m:x)[p%2].push(p)}),[[m,80,.62],[x,9,1.75]].forEach(([g,p,_])=>g.forEach((y,v)=>Fs(Gr(zd(l,p,_,v?[4]:[4,4,5])),di,y.map(A=>e[A]),{colors:y.map(A=>t[A])})))});let o=[];for(let l=0;l<26;l++){let h=q(-200,10),u=q(-130,110),d=q(4,11);for(let f=0;f<d;f++){let m=u+f*2.5;Go(m,h)>3.2&&!Td(m,h)&&jc(m,h)&&Hr(m,h)>85&&De(m,h)>2.5&&o.push([m,h+Math.sin(m*.2)*1.5])}}let a=[],c=[];o.forEach(([l,h])=>{i.setFromEuler(new Pt(0,q(-.15,.15),Math.atan2(De(l+1.3,h)-De(l-1.3,h),2.6))),a.push(n.compose(new w(l,De(l,h)+.2,h),i,new w(1,q(.8,1.2),1)).clone())}),fi(()=>{let l=(h,u)=>{let d=[];for(let f=0;f<h;f++)for(let m=0;m<u;m++){let x=2.75/u,g=Os(h>2?1:0,f*u+m+50,{p:12,faces:6,rough:.05}).scale(.5,.5,.5),p=1.15/h;g.applyMatrix4(new ge().compose(new w(-1.375+(m+.5+(f%2?.35:0)+q(-.12,.12))*x,-.55+(f+.5)*p+q(-.04,.04),q(-.08,.08)),new Je().setFromEuler(new Pt(q(-.4,.4),q(0,6),q(-.3,.3))),new w(x*q(1.15,1.5),p*q(1.2,1.55),q(.7,.95)))),d.push(g)}return jp(d)};a.forEach((h,u)=>c.push(new ae(5985104).multiplyScalar(.8+.5*Ze(u,2)))),Fs(l(3,6),ol.hill,a,{colors:c,lite:l(2,3)})})}var hs={plaster:Us(new En({vertexColors:!0,side:Rt}),"plaster",3,"own"),stone:Us(new En({vertexColors:!0,side:Rt}),"lava",.6),paint:new En({vertexColors:!0,side:Rt}),lamp:new En({vertexColors:!0,side:Rt,emissive:16753226,emissiveIntensity:0}),tile:null},te=(s,e=1)=>{let t=new ae(s);return[t.r*e,t.g*e,t.b*e]},He=(s,e)=>s.map(t=>t*e),vt=te(16052714),ls=te(6972514),m0=te(2372156),EM=te(7178137),g0=te(11111004),x0=te(7031859),wn=class{constructor(){this.b={},this.at(new ge),this.v=new w,this.w=new w,this.lite=!1,this.bare=0}at(e){return this.m=e,this.r=new ke().setFromMatrix4(e),this}quad(e,t,n,i,r=1,o=null){let a=this.b[e]||(this.b[e]={pos:[],nor:[],col:[],he:[],uv:[],idx:[]}),c=a.pos.length/3,l=Array.isArray(n[0]),h=l?n[0]:n,u=this.v,d=this.w,f=this.bare;for(let v=0;v<t.length;v++){let A=t[v],b=l?n[v]:n,T=Array.isArray(r)?r[v]:r;u.set(A[0],A[1],A[2]).applyMatrix4(this.m),(l||!v)&&d.set(b[0],b[1],b[2]).applyMatrix3(this.r).normalize(),a.pos.push(u.x,u.y,u.z),a.nor.push(d.x,d.y,d.z),a.col.push(i[0]*T,i[1]*T,i[2]*T),a.he.push(u.y-De(u.x,u.z),f),o?a.uv.push(o[v][0],o[v][1]):a.uv.push(0,0)}let[m,x,g]=t,p=[x[0]-m[0],x[1]-m[1],x[2]-m[2]],_=[g[0]-m[0],g[1]-m[1],g[2]-m[2]];return(p[1]*_[2]-p[2]*_[1])*h[0]+(p[2]*_[0]-p[0]*_[2])*h[1]+(p[0]*_[1]-p[1]*_[0])*h[2]>=0?a.idx.push(c,c+1,c+2,c,c+2,c+3):a.idx.push(c,c+2,c+1,c,c+3,c+2),this}box(e,t,n,i,r,o,a,c,l=.85){let h=[l,l,1,1];return this.quad(e,[[t,i,a],[n,i,a],[n,r,a],[t,r,a]],[0,0,1],c,h).quad(e,[[t,i,o],[n,i,o],[n,r,o],[t,r,o]],[0,0,-1],c,h),this.quad(e,[[t,i,o],[t,i,a],[t,r,a],[t,r,o]],[-1,0,0],c,h).quad(e,[[n,i,o],[n,i,a],[n,r,a],[n,r,o]],[1,0,0],c,h),this.quad(e,[[t,r,o],[n,r,o],[n,r,a],[t,r,a]],[0,1,0],c).quad(e,[[t,i,o],[n,i,o],[n,i,a],[t,i,a]],[0,-1,0],c,.6)}post(e,t,n,i,r,o,a,c,l=10){for(let h=0;h<l;h++){let u=h/l*6.2832,d=(h+1)/l*6.2832,f=[Math.cos(u),0,Math.sin(u)],m=[Math.cos(d),0,Math.sin(d)];this.quad(e,[[t+f[0]*o,i,n+f[2]*o],[t+m[0]*o,i,n+m[2]*o],[t+m[0]*a,r,n+m[2]*a],[t+f[0]*a,r,n+f[2]*a]],[f,m,m,f],c,[.85,.85,.9,.9])}return this}wall(e,t,n,i,r,o,a,c=0){let l=(g,p,_=0)=>[e[0]+t[0]*g-n[0]*_,e[1]+p,e[2]+t[2]*g-n[2]*_],h=g=>[...new Set(g.map(p=>+p.toFixed(3)))].sort((p,_)=>p-_),u=o.map(g=>({...g,x0:g.x-g.w/2,x1:g.x+g.w/2,y0:g.y,y1:g.y+g.h+(g.arch?g.w/2:0)})).filter(g=>g.x0>c+.1&&g.x1<i-c-.1&&g.y1<r-.2),d=h([c,i-c,...u.flatMap(g=>[g.x0,g.x1])]),f=h([0,r-.45,r,...u.flatMap(g=>[g.y0,g.y1])]),m=g=>g>r-.01?.74:1;for(let g=0;g<d.length-1;g++)for(let p=0;p<f.length-1;p++){let _=(d[g]+d[g+1])/2,y=(f[p]+f[p+1])/2;u.some(v=>_>v.x0&&_<v.x1&&y>v.y0&&y<v.y1)||this.quad("plaster",[l(d[g],f[p]),l(d[g+1],f[p]),l(d[g+1],f[p+1]),l(d[g],f[p+1])],n,a,[m(f[p]),m(f[p]),m(f[p+1]),m(f[p+1])])}let x=t.map(g=>-g);return u.forEach(g=>{let p=g.deep||.2,{x0:_,x1:y,y0:v,y1:A}=g,b=g.w/2,T=g.arch?A-b:A,S=[.92,.55,.55,.92];if(this.quad("plaster",[l(_,v),l(_,v,p),l(_,T,p),l(_,T)],t,a,S).quad("plaster",[l(y,v),l(y,v,p),l(y,T,p),l(y,T)],x,a,S),g.kind!=="door"&&this.quad("plaster",[l(_,v),l(_,v,p),l(y,v,p),l(y,v)],[0,1,0],a,[1,.7,.7,1]),!g.arch)this.quad("plaster",[l(_,A),l(_,A,p),l(y,A,p),l(y,A)],[0,-1,0],a,[.7,.42,.42,.7]);else{let M=this.lite?6:12,E=Array.from({length:M+1},(P,N)=>{let D=Math.PI*(1-N/M);return[g.x+Math.cos(D)*b,T+Math.sin(D)*b,D]});for(let P=0;P<M;P++){let[N,D,I]=E[P],[F,U,G]=E[P+1],B=j=>[-Math.cos(j)*t[0],-Math.sin(j),-Math.cos(j)*t[2]];this.quad("plaster",[l(N,D),l(F,U),l(F,A),l(N,A)],n,a).quad("plaster",[l(N,D),l(F,U),l(F,U,p),l(N,D,p)],[B(I),B(G),B(G),B(I)],a,[.8,.8,.45,.45]),this.quad("paint",[l(g.x,T,p),l(N,D,p),l(F,U,p),l(g.x,T,p)],n,g.kind==="dark"?te(1380623):m0,1),!this.lite&&g.kind!=="dark"&&P%2===0&&P&&this.strip(l,n,g.x,T,N,D,.05,p-.03,g.col)}!this.lite&&g.kind!=="dark"&&this.quad("paint",[l(_,T-.05,p-.04),l(y,T-.05,p-.04),l(y,T+.05,p-.04),l(_,T+.05,p-.04)],n,g.col)}if(this.fill(l,n,g,_,y,v,T,p),g.kind!=="door"&&g.kind!=="dark"){let M=_-.1,E=y+.1,P=-.07,N=[v-.09,v+.01];this.quad("plaster",[l(M,N[0],P),l(E,N[0],P),l(E,N[1],P),l(M,N[1],P)],n,a,[.8,.8,1,1]).quad("plaster",[l(M,N[1],P),l(E,N[1],P),l(E,N[1],0),l(M,N[1],0)],[0,1,0],a)}}),this}strip(e,t,n,i,r,o,a,c,l){let h=Math.hypot(r-n,o-i),u=-(o-i)/h*a/2,d=(r-n)/h*a/2;return this.quad("paint",[e(n+u,i+d,c),e(n-u,i-d,c),e(r-u,o-d,c),e(r+u,o+d,c)],t,l)}fill(e,t,n,i,r,o,a,c){let l=(g,p,_,y,v,A,b,T)=>this.quad(g,[e(p,y,A),e(_,y,A),e(_,v,A),e(p,v,A)],t,b,T),h=(i+r)/2,u=r-i,d=[1,1,.62,.62];if(n.kind==="dark")return l("paint",i,r,o,a,c,te(1380623));if(n.kind==="door"){l("paint",i,r,o,a,c,He(n.col,.3));let g=this.lite?2:6,p=u/g;for(let _=0;_<g;_++)l("paint",i+_*p+.012,i+(_+1)*p-.012,o+.03,a-.02,c-.02,He(n.col,.86+.28*Ze(_,u*9)),d);return this.lite||[.18,.5,.84].forEach(_=>l("paint",i+.04,r-.04,ie(o,a,_)-.06,ie(o,a,_)+.06,c-.045,He(n.col,1.12))),null}if(n.kind==="shut")return l("paint",i,r,o,a,c*.55,He(n.col,.45)),[[i,h-.012],[h+.012,r]].forEach(([g,p])=>{if(this.lite)return l("paint",g+.02,p-.02,o+.02,a-.02,c*.5,n.col,d);let _=c*.42,y=.06;[[g,g+y,o,a],[p-y,p,o,a],[g,p,o,o+y*1.4],[g,p,a-y,a],[g,p,(o+a)/2-y/2,(o+a)/2+y/2]].forEach(A=>l("paint",...A,_,n.col));let v=Math.round((a-o)/.075);for(let A=1;A<v;A++){let b=ie(o,a,A/v);this.quad("paint",[e(g+y,b-.03,_+.005),e(p-y,b-.03,_+.005),e(p-y,b+.022,_+.05),e(g+y,b+.022,_+.05)],[t[0],.7,t[2]],n.col,[1,1,.6,.6])}return null}),null;l(n.lit?"lamp":"paint",i,r,o,a,c,m0,1),n.lit||l("paint",i,r,ie(o,a,.35),a,c-.005,EM,[.35,.35,.9,.9]);let f=n.frame||He(vt,.95),m=this.lite?.06:.045,x=c-.03;return[[i,i+m,o,a],[r-m,r,o,a],[i,r,o,o+m],[i,r,a-m,a],[h-m/2,h+m/2,o,a]].forEach(g=>l("paint",...g,x,f)),this.lite||l("paint",i,r,ie(o,a,.62)-.02,ie(o,a,.62)+.02,x,f),n.kind==="open"&&[[i-u/2-.02,i-.02],[r+.02,r+u/2+.02]].forEach(([g,p])=>{if(l("paint",g,p,o,a,-.05,n.col,d),!this.lite)for(let _=1,y=Math.round((a-o)/.1);_<y;_++)l("paint",g+.05,p-.05,ie(o,a,_/y)-.012,ie(o,a,_/y)+.012,-.055,He(n.col,.5))}),null}cube(e,t,n,i,r,o,a,{f:c=[],b:l=[],l:h=[],r:u=[],lip:d=.32,roof:f=te(13617338),out:m=.07}={}){let g=t-e,p=o-r,_=i-n,y=Math.SQRT1_2,v=[1,0,0],A=[0,0,1],b=[-1,0,0],T=[0,0,-1],S=M=>M.map(E=>({...E,y:E.y-n}));return this.wall([e,n,o],v,A,g,_,S(c),a,.07).wall([t,n,r],b,T,g,_,S(l),a,.07).wall([e,n,r],A,b,p,_,S(h),a,.07).wall([t,n,o],T,v,p,_,S(u),a,.07),[[e,o,1,-1,b,A],[t,o,-1,-1,v,A],[e,r,1,1,b,T],[t,r,-1,1,v,T]].forEach(([M,E,P,N,D,I])=>this.quad("plaster",[[M,n,E+N*.07],[M+P*.07,n,E],[M+P*.07,i,E],[M,i,E+N*.07]],[D,I,I,D],a,[1,1,.8,.8])),this.rim(e,t,r,o,[[0,i-.02,0,-1],[m,i+.03,y,-y],[m,i+.13,1,0],[.02,i+.18,y,y],[.02,i+d-.05,1,0],[-.04,i+d,y,y],[-.2,i+d,0,1],[-.24,i+d-.05,-1,0],[-.24,i+.02,-1,0]].slice(...this.lite?[0]:[0]),a).quad("plaster",[[e+.2,i+.03,r+.2],[t-.2,i+.03,r+.2],[t-.2,i+.03,o-.2],[e+.2,i+.03,o-.2]],[0,1,0],f)}rim(e,t,n,i,r,o){let a=(l,h)=>[[e-l,h,i+l],[t+l,h,i+l],[t+l,h,n-l],[e-l,h,n-l]],c=[[0,1],[1,0],[0,-1],[-1,0]];for(let l=0;l<r.length-1;l++){let[h,u]=r[l],[d,f,,]=r[l+1],m=a(h,u),x=a(d,f),g=f-u,p=h-d,_=Math.hypot(g,p)||1,y=p<0&&g<.1?.6:1;for(let v=0;v<4;v++){let A=(v+1)%4,[b,T]=c[v];this.quad("plaster",[m[v],m[A],x[A],x[v]],[b*g/_,p/_,T*g/_],o,y)}}return this}run([e,t],[n,i],r,o,a,c=vt,{step:l=.9,bare:h=0,wob:u=.02,ends:d=!0}={}){let f=Math.hypot(n-e,i-t),m=Math.max(1,Math.ceil(f/l)),x=(n-e)/f,g=(i-t)/f,p=-g,_=x,y=a/2,v=[];this.bare=h;let A=[[-y,0,-1,0],[-y,.5,-1,0],[-y,-.13,-1,.15],[-y*.72,-.035,-.7,.7],[0,0,0,1],[y*.72,-.035,.7,.7],[y,-.13,1,.15],[y,.5,1,0],[y,0,1,0]];for(let b=0;b<=m;b++){let T=b/m*f,S=e+x*T,M=t+g*T,E=r(S,M)+(Ot(T*.6,e*3)-.5)*u*2.5,P=o(S,M);v.push(A.map(([N,D,I,F],U)=>{let G=U===0||U===8?P:D===.5?ie(P,E,.62):E+D,B=(Ot(T*.8+U*.3,G*.7+e)-.5)*u*2*Math.sign(N);return{p:[S+p*(N+B),G,M+_*(N+B)],n:[p*I,F,_*I]}}))}for(let b=0;b<m;b++)for(let T=0;T<8;T++){let S=[v[b][T],v[b+1][T],v[b+1][T+1],v[b][T+1]];this.quad("plaster",S.map(M=>M.p),S.map(M=>M.n),c)}return d&&[[v[0],-1],[v[m],1]].forEach(([b,T])=>{for(let S=0;S<4;S++)this.quad("plaster",[b[S].p,b[8-S].p,b[7-S].p,b[S+1].p],[x*T,0,g*T],c)}),this.bare=0,this}pillar(e,t,n,i,r,o=vt){let a=r/2;return this.bare=.4,this.box("plaster",e-a,e+a,n,i,t-a,t+a,o,1),this.bare=0,this.rim(e-a,e+a,t-a,t+a,[[0,i-.12],[.06,i-.08],[.06,i+.02],[-a,i+.12]],o)}porch(e,t,n,i,r,o,a,c,l=!1){let h=l?14:6,u=.24;this.box("plaster",e,t,r-2.2,r,n,i,c),this.box("stone",e+.02,t-.02,r,r+.012,n,i-.02,He(ls,1.5));for(let m=0;m<a;m++){let x=ie(e+u+.05,t-u-.05,a>1?m/(a-1):.5);this.post("plaster",x,i-.35,r,r+o,u*1.12,u*.92,c,h).box("plaster",x-.32,x+.32,r+o,r+o+.13,i-.67,i-.03,c)}let d=r+o+.13;this.box("paint",e-.1,t+.1,d,d+.18,i-.45,i-.25,x0);for(let m=0,x=l?Math.round((t-e)/.8):a;m<=x;m++){let g=ie(e+.1,t-.1,m/x);this.box("paint",g-.06,g+.06,d+.18,d+.32,n,i+.15,He(x0,.85+.3*Ze(m,e)))}let f=l?Math.round((i-n+.2)/.16):3;for(let m=0;m<f;m++){let x=ie(n,i+.2,m/f),g=ie(n,i+.2,(m+1)/f),p=He(g0,.72+.5*Ze(m*3.1,e));this.quad("paint",[[e-.05,d+.33,x],[t+.05,d+.33,x],[t+.05,d+.36,g],[e-.05,d+.36,g]],[0,1,.12],p,[.75,.75,1,1])}return this.quad("paint",[[e,d+.325,n],[t,d+.325,n],[t,d+.325,i+.2],[e,d+.325,i+.2]],[0,-1,0],He(g0,.4)),this}steps(e,t,n,i,r,o,a,{tile:c=!1}={}){let l=(i-n)/a,h=(o-r)/a,u=h<0,d=Math.sign(l)*(u?1:-1),f=t-e;for(let m=0;m<a;m++){let x=r+h*(m+1),g=n+l*m,p=n+l*(m+1),_=u?p:g,y=u?g:p,v=Math.abs(h),A=_+d*.03,b=u?y:_,T=u?x+v:x,S=u?[.75,.75,1,1]:[.75,.75,1,1];c?this.quad("tile",[[e,T-v,b],[t,T-v,b],[t,T-.04,b],[e,T-.04,b]],[0,0,d],[1,1,1],S,[[0,0],[f/v/2,0],[f/v/2,.5],[0,.5]]):this.quad("plaster",[[e,T-v,b],[t,T-v,b],[t,T,b],[e,T,b]],[0,0,d],vt,.85);let M=f>2?3:1,E=Ze(m,5)*.5-.25,P=Ze(m,9)*.5-.25,N=M===3?[e,e+f*.33+E,e+f*.67+P,t]:[e,t],D=A-d*.07;this.quad("stone",[[e,x-.02,y],[t,x-.02,y],[t,x-.02,A-d*.01],[e,x-.02,A-d*.01]],[0,1,0],ls,.25).quad("stone",[[e,x-.02,A-d*.012],[t,x-.02,A-d*.012],[t,x-.055,A-d*.012],[e,x-.055,A-d*.012]],[0,0,d],ls,.25);for(let I=0;I<M;I++){let U=N[I]+(I?.005:0),G=N[I+1]-(I<M-1?.005:0),B=He(ls,.85+.45*Ze(m*1.7,I+e));this.quad("stone",[[U,x,y],[G,x,y],[G,x,D],[U,x,D]],[0,1,0],B,[.38,.38,1.05,1.05]),this.quad("stone",[[U,x,D],[G,x,D],[G,x-.012,A],[U,x-.012,A]],[[0,1,0],[0,1,0],[0,.7,d*.7],[0,.7,d*.7]],B,[1.35,1.35,1.7,1.7]),this.quad("stone",[[U,x-.012,A],[G,x-.012,A],[G,x-.055,A],[U,x-.055,A]],[0,0,d],B,[1.2,1.2,.7,.7])}}return this}flags(e,t,n,i,r,o,a,c=1){this.box("stone",e,t,r-.5,r-.02,n,i,He(ls,.45));let l=(t-e)/o,h=(i-n)/a;for(let u=0;u<a;u++)for(let d=0;d<o;d++){let f=(Ze(u,c)-.5)*l*.5,m=d?e+l*d+f:e,x=d<o-1?e+l*(d+1)+f:t,g=r+(Ze(d,u+c)-.5)*.012;this.box("stone",m+.012,x-.012,r-.06,g,n+h*u+.012,n+h*(u+1)-.012,He(ls,.85+.5*Ze(d+c*7,u*3)),.6)}return this}turn(e,t,n,i,r,o=22){for(let a=0;a<i.length-1;a++){let[c,l]=i[a],[h,u]=i[a+1],d=Math.hypot(h-c,u-l),f=(u-l)/d,m=(c-h)/d,x=m<-.3?.72:1;for(let g=0;g<o;g++){let p=g/o*6.28319,_=(g+1)/o*6.28319,y=Math.cos(p),v=Math.sin(p),A=Math.cos(_),b=Math.sin(_),T=[y*f,m,v*f],S=[A*f,m,b*f];this.quad("plaster",[[e+y*c,n+l,t+v*c],[e+A*c,n+l,t+b*c],[e+A*h,n+u,t+b*h],[e+y*h,n+u,t+v*h]],[T,S,S,T],r,x)}}return this}build(e=lt){Object.entries(this.b).forEach(([t,n])=>{let i=new rt;[["position",n.pos,3],["normal",n.nor,3],["color",n.col,3]].forEach(([o,a,c])=>i.setAttribute(o,new Ie(a,c))),t==="plaster"&&i.setAttribute("aHE",new Ie(n.he,2)),t==="tile"&&i.setAttribute("uv",new Ie(n.uv,2)),i.setIndex(n.idx);let r=new Ke(i,hs[t]);r.matrixAutoUpdate=!1,e.add(r)}),this.b={}}},zn=te(2777008),jn=te(2054722),SM=[zn,zn,jn,te(4163253),te(7162416),te(8366525)],zr=(s,e,t,n=0)=>new ge().makeRotationY(n).setPosition(s,e,t);function al(s,e,t={}){let n=new En({vertexColors:!0,side:Rt,...t});return n.onBeforeCompile=i=>{jo(i),Object.assign(i.uniforms,{rTop:rn.top,rHor:rn.hor,rGlow:rn.glow,rSun:rn.uSunDir}),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 rTop, rHor, rGlow, rSun;
${Yr}`).replace("#include <color_fragment>",`#include <color_fragment>
        float grub = ${e.toFixed(2)} * (smoothstep(0.45, 0.85, pNoise(vWP.xz * 3.1 + vWP.y * 2.3)) * 0.6 + smoothstep(0.55, 0.8, pNoise(vWP.zx * 11.0 + vWP.y * 9.0)) * 0.4);      // sun-bleached and dusty in patches
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.62 + vec3(0.085, 0.078, 0.066), grub);`).replace("#include <opaque_fragment>",`{ vec3 V = normalize(vWP - cameraPosition), N = inverseTransformDirection(normal, viewMatrix), R = reflect(V, N);
          float F = ${s.toFixed(3)} + ${(1-s).toFixed(3)} * pow(1.0 - clamp(-dot(V, N), 0.0, 1.0), 5.0);
          vec3 sky = mix(vec3(0.10, 0.095, 0.085) * (rHor.r + rHor.g + rHor.b) * 0.5, mix(rHor, rTop, smoothstep(0.0, 0.7, R.y)), smoothstep(-0.12, 0.10, R.y));
          outgoingLight = mix(outgoingLight, sky, F * (1.0 - 0.75 * grub)) + rGlow * pow(max(dot(R, rSun), 0.0), 260.0) * step(0.0, rSun.y) * 1.6 * (1.0 - grub); }
        #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"enamel"+s+e,n}hs.gloss=al(.05,.35);hs.hull=al(.03,.8);hs.glass=al(.16,.1);wn.prototype.geo=function(s,e,t,n=null){n&&e.applyMatrix4(n);let i=e.attributes.position,r=e.attributes.normal,o=e.index,a=this.b[s]||(this.b[s]={pos:[],nor:[],col:[],he:[],uv:[],idx:[]}),c=a.pos.length/3;for(let l=0;l<i.count;l++){let h=typeof t=="function"?t(i.getX(l),i.getY(l),i.getZ(l)):t;this.v.fromBufferAttribute(i,l).applyMatrix4(this.m),this.w.fromBufferAttribute(r,l).applyMatrix3(this.r).normalize(),a.pos.push(this.v.x,this.v.y,this.v.z),a.nor.push(this.w.x,this.w.y,this.w.z),a.col.push(...h),a.he.push(9,0),a.uv.push(0,0)}for(let l=0;l<(o?o.count:i.count);l++)a.idx.push(c+(o?o.getX(l):l));return this};var Pe=(s,e,t,n=0,i=0,r=0,o=1,a=o,c=o)=>new ge().compose(new w(s,e,t),new Je().setFromEuler(new Pt(n,i,r)),new w(o,a,c));wn.prototype.pipe=function(s,e,t,n,{seg:i=7,loop:r=!1,bend:o=.5,per:a=5}={}){return this.geo(s,new Io(new Li(e.map(c=>new w(...c)),r,"catmullrom",o),(e.length-(r?0:1))*a,t,i,r),n)};wn.prototype.spin=function(s,e,t,n,i=20){return this.geo(s,new To(e.map(r=>new le(...r)),i),t,n)};wn.prototype.block=function(s,e,t,n,i,r,o){return this.geo(s,new Lc(e,t,n,2,i),r,o)};wn.prototype.sheet=function(s,e,t,n,{close:i=!1,flip:r=1,k:o=1}={}){let a=e.length-1,c=e[0].length-(i?0:1),l=(x,g)=>e[x][g%e[0].length],h=[],u=new w,d=new w,f=new w;for(let x=0;x<a;x++){h.push([]);for(let g=0;g<c;g++){let p=l(x,g),_=l(x+1,g),y=l(x+1,g+1),v=l(x,g+1);u.set(y[0]-p[0],y[1]-p[1],y[2]-p[2]),d.set(v[0]-_[0],v[1]-_[1],v[2]-_[2]);let A=u.clone().cross(d).normalize();f.set((p[0]+y[0])/2-n[0],(p[1]+y[1])/2-n[1],(p[2]+y[2])/2-n[2]),A.dot(f)*r<0&&A.negate(),h[x].push(A)}}let m=(x,g,p)=>{let _=new w;for(let y of[x-1,x])for(let v of[g-1,g]){i&&(v=(v+c)%c);let A=h[y]&&h[y][v];A&&A.dot(p)>.76&&_.add(A)}return(_.lengthSq()?_.normalize():p).toArray()};for(let x=0;x<a;x++)for(let g=0;g<c;g++){let p=h[x][g];p.lengthSq()<.5||this.quad(s,[l(x,g),l(x+1,g),l(x+1,g+1),l(x,g+1)],[m(x,g,p),m(x+1,g,p),m(x+1,g+1,p),m(x,g+1,p)],typeof t=="function"?t(x,g):t,o)}return this};var Xc=s=>e=>{let t=0;for(;t<s.length-2&&e>s[t+1][0];)t++;let[n,i]=s[t],[r,o]=s[t+1],a=r-n,c=At((e-n)/a,0,1),l=(o-i)/a,h=(f,m,x)=>{let g=(m[1]-f[1])/(m[0]-f[0]),p=(x[1]-m[1])/(x[0]-m[0]);return g*p<=0?0:2*g*p/(g+p)},u=t?h(s[t-1],s[t],s[t+1]):l,d=t<s.length-2?h(s[t],s[t+1],s[t+2]):l;return i*(1+2*c)*(1-c)**2+u*a*c*(1-c)**2+o*c*c*(3-2*c)-d*a*c*c*(1-c)},$t=te(1315862),Is=te(12172736),bM=te(1710619),_0=te(14833180),wM=te(11018008),Ad=te(12035454),ko=te(9401170);function v0(s,e,t,n,i,r,o){let a=(l=0)=>Pe(e+l,t,n,0,0,-Math.PI/2),c=r/2;s.spin("paint",[[i*.62,-c*.8],[i*.8,-c],[i*.95,-c*.8],[i,-c*.4],[i,c*.4],[i*.95,c*.8],[i*.8,c],[i*.62,c*.8]],bM,a(),26);for(let l of[-1,1])s.spin("gloss",[[.001,l*c*.62],[i*.2,l*c*.62],[i*.24,l*c*.45],[i*.46,l*c*.4],[i*.54,l*c*.75],[i*.64,l*c*.82]],o,a(),22);for(let l=0;l<26;l++){let h=l/26*6.283;s.box("paint",e-c*.55,e+c*.55,t+Math.cos(h)*i-.004,t+Math.cos(h)*i+.004,n+Math.sin(h)*i-.006,n+Math.sin(h)*i+.006,$t)}}function TM(s){let e=te(2053541),t=te(14723868),n=te(2237479),i=I=>Xc(I),r=i([[.33,1.1],[.42,1.24],[.62,1.33],[.86,1.29],[.96,1.22],[1.46,.93],[1.55,.84],[1.6,.66]]),o=i([[.33,.24],[.95,.24],[1.46,.3],[1.55,.34],[1.6,.42]]),a=i([[.33,.24],[.42,.31],[.62,.36],[.9,.39],[1.46,.4],[1.55,.36],[1.6,.24]]),c=i([[.33,.55],[.42,.585],[.62,.6],[.95,.6],[1.46,.535],[1.55,.49],[1.6,.36]]),l=9,h=(I,F=0)=>{let U=r(I)+F,G=o(I)-F,B=a(I)+F,j=c(I)+F,ee=[];for(let se=0;se<=l;se++){let Me=se/l*Math.PI/2,Ee=B*.72,Y=.2;ee.push([B-Ee+Math.sin(Me)*Ee,U-Y+Math.cos(Me)*Y])}ee.unshift([0,U]);for(let se=1;se<=8;se++)ee.push([ie(B,j,se/8),ie(U-.2,G+.07,se/8)]);for(let se=1;se<=4;se++){let Me=se/4*Math.PI/2;ee.push([j-.07+Math.cos(Me)*.07,G+.07-Math.sin(Me)*.07])}return ee.push([0,G]),ee},u=I=>{let F=h(I);return[...F,...F.slice(1,-1).reverse().map(([U,G])=>[-U,G])].map(([U,G])=>[U,I,G])},d=[.33,.37,.42,.5,.62,.74,.86,.91,.96,1.06,1.2,1.34,1.46,1.51,1.55,1.58,1.6],f=d.map(u),m=f[0].length;s.sheet("gloss",[...f,f[0].map(()=>[0,1.612,.55])],I=>He(e,I<1?.7:1),[0,.95,.7],{close:!0}),s.sheet("paint",[f[0],f[0].map(()=>[0,.33,.6])],$t,[0,.95,.7],{close:!0});let x=(I,F,U,G)=>{let B=h(U,G),j=I==="s"?1:0,ee=Math.abs(F),se=I==="b"?B.length-1:0,Me=I==="b"?-1:1;if(I==="s"){for(let Ee=l+1;Ee<B.length-1;Ee++)if((B[Ee][1]-ee)*(B[Ee+1][1]-ee)<=0){let Y=(ee-B[Ee][1])/(B[Ee+1][1]-B[Ee][1]||1);return[ie(B[Ee][0],B[Ee+1][0],Y),U,ee]}return[B[l+1][0],U,ee]}for(let Ee=se;B[Ee+Me];Ee+=Me)if(B[Ee+Me][j]>=ee){let Y=(ee-B[Ee][j])/(B[Ee+Me][j]-B[Ee][j]||1);return[Math.sign(F||1)*ee,U,ie(B[Ee][1],B[Ee+Me][1],Y)]}return[F,U,B[se][1]]},g=(I,F,U,G,B,j,ee,se,Me,Ee=4,Y=0)=>{let xe=[0,.3,.6,.84,1].map(he=>Array.from({length:40},(Ce,Ne)=>{let Oe=Ne/40*6.2832,pt=Math.cos(Oe),Ge=Math.sin(Oe),yt=he/Math.pow(Math.abs(pt)**Ee+Math.abs(Ge)**Ee,1/Ee),H=G+Ge*yt*j,jt=x(I,U+pt*yt*B+Y*(H-G),H,Me+.007);return I==="s"?[jt[0]*F,jt[1],jt[2]]:jt}));s.sheet(ee,xe,se,[0,.95,.7],{close:!0})},p=(I,F,U,G=.007,B=$t,j=.004)=>{for(let ee=0;ee<U.length-1;ee++){let[se,Me]=[U[ee],U[ee+1]],Ee=5;for(let Y=0;Y<Ee;Y++){let[ne,xe]=[Y/Ee,(Y+1)/Ee].map(Ge=>[ie(se[0],Me[0],Ge),ie(se[1],Me[1],Ge)]),he=Math.hypot(Me[0]-se[0],Me[1]-se[1]),Ce=-(Me[1]-se[1])/he*G/2,Ne=(Me[0]-se[0])/he*G/2,Oe=(Ge,yt)=>{let H=x(I,Ge,yt,j);return I==="s"?[H[0]*F,H[1],H[2]]:H},pt=I==="f"?1:I==="b"?-1:0;s.quad("paint",[Oe(ne[0]+Ce,ne[1]+Ne),Oe(xe[0]+Ce,xe[1]+Ne),Oe(xe[0]-Ce,xe[1]-Ne),Oe(ne[0]-Ce,ne[1]-Ne)],pt?[0,.1,pt]:[F,.1,0],B)}}},_=te(1910832);g("f",1,0,1.205,.352,.235,"paint",$t,.004,6),g("f",1,0,1.205,.332,.215,"glass",_,.008,6),g("b",1,0,1.24,.29,.155,"paint",$t,.004,5),g("b",1,0,1.24,.27,.135,"glass",_,.008,5);for(let I of[-1,1]){g("s",I,.655,1.2,.235,.205,"paint",$t,.004,6,-.28),g("s",I,.655,1.2,.217,.187,"glass",_,.008,6,-.28),p("s",I,[[.66,1.01],[.57,1.385]],.014,$t,.012),p("s",I,[[.93,.93],[.93,.56],[.86,.46],[.36,.46],[.36,1],[.4,1.42],[.74,1.42],[.93,.97],[.93,.93]]);let F=x("s",.44,.88,.015);s.block("gloss",.02,.022,.1,.008,Is,Pe(F[0]*I,.88,.44)),[.6,1.1].forEach(G=>{let B=x("s",.935,G,.006);s.block("gloss",.02,.06,.03,.008,He(e,.8),Pe(B[0]*I,G,G>1?.86:.935))}),s.pipe("paint",[[.44*I,1,1.02],[.6*I,1.05,1.1],[.66*I,1.14,1.1]],.009,$t),s.geo("gloss",new In(1,14,10),n,Pe(.675*I,1.21,1.1,0,-.25*I,0,.075,.1,.03)),s.geo("glass",new br(1,18),te(5595755),Pe(.672*I,1.21,1.07,0,Math.PI-.25*I,0,.062,.085,1));let U=x("f",.29*I,.76,0);s.geo("gloss",new In(1,12,8),te(14711314),Pe(U[0],.76,U[2],0,.6*I,0,.05,.034,.03))}p("f",1,[[-.385,.93],[-.2,.93],[0,.93],[.2,.93],[.385,.93]],.012,He(e,.45));for(let I=0;I<4;I++)p("b",1,[[-.3,.66+I*.08],[.3,.66+I*.08]],.012,He(e,.5),.005);for(let I=0;I<4;I++)p("f",1,[[-.13,.8+I*.022],[.13,.8+I*.022]],.009,$t,.005);s.pipe("paint",[[.05,.975,1.235],[-.06,1.08,1.178],[-.2,1.2,1.09]],.007,$t).pipe("paint",[[0,.985,1.23],[.05,.965,1.238]],.012,$t);let y=r(.62),v=Pe(0,.62,y-.02,Math.PI/2);s.spin("gloss",[[.098,0],[.1,.035],[.09,.052],[.082,.05]],Is,v,26).spin("glass",[[.082,.05],[.06,.06],[.03,.066],[.001,.068]],te(8226442),v,26),s.block("gloss",.17,.035,.01,.004,Is,Pe(0,.765,r(.765)+.004)),v0(s,0,.215,1.2,.215,.12,Is);let A=[];for(let I=0;I<=14;I++){let F=ie(-.25,2.55,I/14),U=.262,G=.215+Math.sin(F)*U,B=1.2+Math.cos(F)*U,j=[Math.cos(F),Math.sin(F)];A.push([[-.1,-.05],[-.1,0],[-.075,.022],[0,.03],[.075,.022],[.1,0],[.1,-.05]].map(([ee,se])=>[ee,G+j[1]*se,B+j[0]*se]))}s.sheet("gloss",A,e,[0,.215,1.2]);for(let I of[-1,1])s.pipe("gloss",[[.085*I,.215,1.2],[.085*I,.36,1.1]],.018,n);let b=-1.4,T=.17,S=.64,M=.6,E=.86;s.box("paint",-.36,.36,.36,.5,-1.25,.3,n).box("paint",-.3,.3,.27,.42,-.95,-.45,$t).box("gloss",-S,S,M-.08,M-.02,b,T,He(e,.8));for(let I=0;I<7;I++)s.box("paint",ie(-S+.03,S-.03,I/7)+.004,ie(-S+.03,S-.03,(I+1)/7)-.004,M-.02,M+.003,b+.02,T-.02,He(te(7300956),.75+.5*Ze(I,3)));let P=(I,F,U,G)=>{let B=[[0,M-.08],[0,M-.01],[.014,M+.02],[.014,M+.055],[0,M+.075],[0,M+.095],[.014,M+.115],[.014,M+.15],[0,M+.17],[0,E-.03],[.014,E-.02],[.016,E],[-.03,E],[-.03,M-.02]],j=Math.cos(G),ee=Math.sin(G);s.sheet("gloss",B.map(([se,Me])=>[-1,1].map(Ee=>{let Y=Ee*U/2;return[I+Y*j+se*ee,Me,F-Y*ee+se*j]})),e,[I-ee*.018,(M+E)/2,F-j*.018]),[-1,1].forEach(se=>s.block("gloss",.03,E-M+.08,.05,.008,He(e,.92),Pe(I+se*U/2*j,(M+E)/2-.04,F-se*U/2*ee,0,G)))};P(S,(b+T)/2,T-b,Math.PI/2),P(-S,(b+T)/2,T-b,-Math.PI/2),P(0,b,2*S,Math.PI),P(0,T,2*S,0);for(let I of[-1,1])v0(s,I*.53,.215,-.72,.215,.13,Is),s.block("gloss",.19,.03,.62,.012,e,Pe(I*.56,.485,-.72)).block("paint",.17,.2,.012,.004,$t,Pe(I*.54,.32,-1.03)),s.block("gloss",.13,.1,.05,.012,wM,Pe(I*.53,.455,b)).block("gloss",.13,.035,.054,.012,te(14711314),Pe(I*.53,.485,b)),s.box("gloss",I*.45-.05,I*.45+.05,.4,.52,b+.02,b+.12,n),s.box("gloss",I*S-.012,I*S+.03,E-.07,E-.04,b-.02,b+.05,Is);s.block("gloss",1.2,.05,.05,.015,e,Pe(0,.39,b+.01)).block("gloss",.2,.12,.012,.004,te(15329764),Pe(.28,.46,b-.02));let N=(I,F,U)=>[[-S*U,M,I],[-S*U,F-.32,I+.02],[-S*U+.05,F-.08,I+.03],[-.44,F,I+.03],[0,F+.005,I+.03],[.44,F,I+.03],[S*U-.05,F-.08,I+.03],[S*U,F-.32,I+.02],[S*U,M,I]];s.pipe("gloss",N(.1,1.66,.93),.024,t,{seg:10,per:6}),s.pipe("gloss",[[-.59,1.02,.11],[.59,1.02,.11]],.019,t);for(let I of[-1,1])s.pipe("gloss",[[I*.595,1.32,.12],[I*.6,1.24,-.12],[I*.6,1,-.3],[I*.6,.62,-.34]],.021,t,{seg:9});let D=Pe(.33,M,-1.02);s.block("gloss",.3,.03,.3,.01,_0,Pe(.33,M+.018,-1.02,0,.3)),[[.105,.03,.085,.13,0],[.085,.13,.066,.23,1],[.066,.23,.05,.31,0],[.05,.31,.036,.38,1],[.036,.38,.02,.46,0]].forEach(([I,F,U,G,B])=>s.spin("gloss",[[I,F],[U,G]],B?te(15263455):_0,D,20));for(let I=0;I<4;I++)s.geo("paint",new Co(.13-I*.008,.013,6,24),He(Ad,.8+.1*I),Pe(-.02+I*.012,M+.02+I*.022,-1.05,Math.PI/2+.05*(I%2),0,I));[[-.5,.012,te(8014384)],[-.45,.018,te(9211790)],[-.4,.014,te(8014384)]].forEach(([I,F,U],G)=>s.pipe("paint",[[I,M+.03,-1.32],[I+.06*G,M+.04,.1]],F,U));for(let I=0;I<3;I++)for(let[F,U,G,B]of[[.3,-.32,.44,.014],[.3,-.02,.44,.014],[.08,-.17,.014,.3],[.52,-.17,.014,.3]])s.box("paint",F-G/2,F+G/2,M+.02+I*.09,M+.09+I*.09,U-B/2,U+B/2,He(ko,.8+.4*Ze(I,F+U)));for(let I=0;I<16;I++)s.geo("gloss",new In(.052,9,7),He(te(I%4?15251486:14256410),.85+.25*Ze(I,8)),Pe(.14+I%4*.105,M+.24+.03*Ze(I,2),-.27+Math.floor(I/4)*.07))}function AM(s){let e=te(9270098),t=te(12165242),n=te(2760472),i=(h,u,d)=>h.map((f,m)=>ie(f,u[m],d)),r=(h,u)=>new In(1,h,u),o=(h,u=0)=>(d,f,m)=>{let x=Ot(d*60+9,f*60+m*40)*.5,g=At((Math.sin(h(d,f,m))+x*1.2-.25)*2.2,0,1);return He(i(i(e,t,At(u-f*3,0,1)),n,g*.92),.82+.36*Ot(d*140,m*140+f*90))},a=o((h,u,d)=>(h+.35*u*Math.sin(d*14)+.02*Math.sin(u*50))*72,.12);s.geo("paint",r(36,24),a,Pe(-.03,.105,0,0,0,.04,.205,.112,.118)).geo("paint",r(26,18),a,Pe(-.14,.09,.03,0,.2,0,.115,.095,.115)).geo("paint",r(22,16),o((h,u)=>u*95+h*20,.5),Pe(.125,.105,.05,.1,0,0,.085,.105,.09));let c=[.15,.225,.1],l=(h,u,d)=>{let f=h-c[0],m=u-c[1];return m<-.015&&Math.abs(f)<.034&&d>c[2]+.03?He(t,1.35):m>.015?o(()=>f*210+Math.PI/2,.2)(h,u,d):o(()=>m*170+Math.abs(f)*90,.4)(h,u,d)};s.geo("paint",r(28,20),l,Pe(...c,.12,0,0,.072,.062,.062));for(let h of[-1,1]){s.geo("paint",r(12,9),He(t,1.2),Pe(c[0]+h*.018,c[1]-.024,c[2]+.052,0,0,0,.024,.018,.018)),s.geo("paint",new Ao(.03,.058,9),(u,d)=>d>c[1]+.085?n:e,Pe(c[0]+h*.043,c[1]+.068,c[2]-.005,-.1,0,-h*.3,1,1,.55)),s.geo("paint",new Ao(.018,.04,7),te(13081222),Pe(c[0]+h*.042,c[1]+.064,c[2]+.009,-.1,0,-h*.3,1,1,.35)),s.geo("glass",r(10,8),te(11907146),Pe(c[0]+h*.027,c[1]+.008,c[2]+.053,0,0,h*.25,.0135,.0105,.0085)).geo("paint",r(8,6),$t,Pe(c[0]+h*.027,c[1]+.008,c[2]+.0605,0,0,0,.0035,.009,.0025)),s.geo("paint",r(12,8),o((u,d,f)=>f*130,.6),Pe(.1+h*.035,.022,.13,0,0,0,.026,.022,.045));for(let u=0;u<3;u++)s.pipe("paint",[[c[0]+h*.03,c[1]-.022-u*.004,c[2]+.062],[c[0]+h*.075,c[1]-.016-u*.013,c[2]+.062],[c[0]+h*.115,c[1]-.02-u*.022,c[2]+.05]],8e-4,te(15262422),{seg:3,per:2})}s.geo("paint",r(8,6),te(10115660),Pe(c[0],c[1]-.013,c[2]+.067,0,0,0,.008,.006,.005)),s.geo("paint",new Io(new Li([[-.2,.06,-.05],[-.25,.035,.06],[-.17,.028,.14],[-.03,.026,.15],[.03,.026,.145]].map(h=>new w(...h))),30,.024,8),(h,u,d)=>h>0?n:o(()=>(h-d)*110)(h,u,d))}function RM(s,{kind:e="gozzo",strakes:t,rail:n,inside:i,L:r=4.7,motor:o=!1,bare:a=!1,key:c=1}){let l=e==="gozzo",h=Xc(l?[[0,.02],[.08,.27],[.2,.56],[.36,.78],[.52,.84],[.7,.76],[.86,.48],[.95,.22],[1,.03]]:[[0,.02],[.08,.3],[.2,.58],[.38,.79],[.6,.84],[.8,.8],[1,.7]]),u=Xc(l?[[0,.2],[.05,.07],[.14,.02],[.5,0],[.86,.02],[.96,.08],[1,.2]]:[[0,.32],[.05,.14],[.16,.04],[.5,0],[1,.03]]),d=Xc(l?[[0,1.06],[.2,.86],[.5,.72],[.8,.8],[1,.95]]:[[0,.98],[.2,.86],[.5,.74],[1,.72]]),f=26,m=S=>Ve(0,.32,S)*(l?Ve(1,.72,S):1),x=(S,M,E,P=0)=>{let N=m(S),D=u(S)+P*.9,I=d(S),F=Math.max(.004,h(S)-P),U=l?Math.pow(1-S,6)*.22-Math.pow(S,8)*.14:Math.pow(1-S,6)*.34;return[E*F*Math.pow(M,ie(.95,.44,N)),D+(I-D)*Math.pow(M,ie(1,1.75,N)),(.5-S)*r+U*M]},g=t.length,p=Array.from({length:g+1},(S,M)=>Math.pow(M/g,.9)),_=Array.from({length:f+1},(S,M)=>{let E=M/f;return l?.5-.5*Math.cos(E*Math.PI)*(.86+.14*Math.abs(Math.cos(E*Math.PI))):1-Math.pow(1-E,1)*1}),y=l?_:_.map(S=>Math.pow(S,1.45));y[0]=0,y[f]=1;let v=(S,M,E)=>He(S,.9+.18*Ze(E+c,Math.floor(M/4)));for(let S of[-1,1]){for(let E=0;E<g;E++)if(s.sheet("hull",y.map(P=>[x(P,p[E],S),x(P,ie(p[E],p[E+1],.5),S),x(P,p[E+1],S)]),(P,N)=>v(t[E],P,E),[0,.6,0],{}),E)for(let P=0;P<f;P++){let N=x(y[P],p[E],S),D=x(y[P+1],p[E],S),I=.004*S;s.quad("paint",[[N[0]+I,N[1]-.004,N[2]],[D[0]+I,D[1]-.004,D[2]],[D[0]+I,D[1]+.004,D[2]],[N[0]+I,N[1]+.004,N[2]]],[S,0,0],He(t[E],.35))}if(a)continue;let M=.4;s.sheet("hull",y.map(E=>[M,.6,.8,1].map(P=>x(E,P,S,.035))),(E,P)=>He(v(i,E,P),[.6,.78,.95][P]),[0,.6,0],{flip:-1});for(let E=2;E<15;E++){let P=E/16,N=[M,.55,.7,.85,.99].map(D=>x(P,D,S,.045));s.pipe("hull",N,.016,He(i,.8),{seg:5,per:2})}}if(!l){let S=[0,.15,.35,.6,.8,1],M=S.map(P=>x(1,P,1)),E=S.map(P=>x(1,P,-1));for(let P=0;P<5;P++)for(let[N,D,I]of[[0,-1,t[Math.min(g-1,P+1)]],[.045,1,He(i,.7)]])s.quad("hull",[M[P],M[P+1],E[P+1],E[P]].map(F=>[F[0],F[1],F[2]+N]),[0,0,D],I);s.box("hull",-h(1),h(1),d(1)-.05,d(1)+.015,-r/2-.03,-r/2+.08,n)}for(let S of[-1,1])s.sheet("hull",y.map(M=>{let E=x(M,1,S),P=At(h(M)*6,.15,1);return[[-.055*P,-.02],[-.055*P,.022],[.028,.022],[.04,.008],[.04,-.05],[0,-.06]].map(([N,D])=>[E[0]+S*N,E[1]+D,E[2]+(M<.04?.02:0)])}),n,[0,.3,0],{});let A=[0,.2,.45,.7,1].map(S=>x(0,S,0));if(s.pipe("hull",[...A,[0,A[4][1]+(l?.2:.03),A[4][2]+.03]],.032,He(l?n:t[g-1],.9)),s.pipe("hull",y.filter((S,M)=>M%3===0||M===f).map(S=>[0,u(S)-.012,x(S,0,0)[2]]),.03,He(t[0],.7),{per:3}),l){let S=[0,.3,.6,1].map(M=>x(1,M,0));s.pipe("hull",[...S,[0,S[3][1]+.1,S[3][2]]],.032,He(n,.9))}if(a)return;let b=(S,M,E)=>{let N=Array.from({length:8},(D,I)=>ie(S,M,I/7));for(let D=0;D<6;D++)s.sheet("hull",N.map(I=>[D/6,(D+.96)/6].map(F=>{let U=Math.max(.005,h(I)-.05),G=x(I,1,0);return[ie(-U,U,F),d(I)-.035+.03*(1-(2*F-1)**2),G[2]]})),He(E,.85+.3*Ze(D,c)),[0,-5,0],{})};l?(b(.02,.27,He(i,.95)),b(.84,.98,He(i,.95))):b(.02,.2,He(i,.95));let T=[.24,.36,.48,.6,.72,.84,l?.88:.98];for(let S=0;S<5;S++)s.sheet("paint",T.map(M=>[S/5,(S+.94)/5].map(E=>{let P=x(M,.44,1,.04);return[ie(-P[0],P[0],E),P[1],P[2]]})),He(te(9140838),.7+.5*Ze(S,c+4)),[0,-5,0]);[.42,.62,...l?[]:[.86]].forEach((S,M)=>{let E=h(S)*.9-.045,P=(.5-S)*r,N=d(S)-.2;[-.085,.035].forEach(D=>s.block("hull",E*2,.032,.11,.008,He(l?n:ko,.85+.25*Ze(M,D+c)),Pe(0,N,P+D)))}),[-1,1].forEach(S=>{s.pipe("paint",[[S*.2,.56,1.35],[S*.3,d(.62)-.165,-.9]],.019,ko),s.block("paint",.1,.016,.5,.007,He(ko,1.1),Pe(S*.31,d(.62)-.165,-1.1,0,S*-.04)),[.48].forEach(M=>{let E=x(M,1,S);s.pipe("hull",[[E[0],E[1],E[2]],[E[0],E[1]+.12,E[2]]],.014,ko)})});for(let S=0;S<4;S++)s.geo("paint",new Co(.16-.012*S,.014,6,24),He(Ad,.85+.08*S),Pe(.1,d(.15)+.03+S*.022,(.5-(l?.17:.14))*r,Math.PI/2+.06*(S%2),0,S));{let S=s.m,M=(G,B,j)=>new w(G,B,j).applyMatrix4(S),E=x(0,1,0),P=M(.1,d(.12)+.05,(.5-.13)*r),N=M(.04,E[1]+.06,E[2]-.02),D=M(.06,E[1]-.3,E[2]+.1),I=M(0,0,E[2]+1).sub(M(0,0,E[2])).setY(0).normalize(),F=new w(-I.z,0,I.x),U=(G,B)=>{let j=N.x+I.x*G+F.x*B,ee=N.z+I.z*G+F.z*B;return[j,De(j,ee)+.02,ee]};s.at(new ge).pipe("paint",[P.toArray(),N.toArray(),D.toArray(),U(.22,.05),U(.5,.22),U(.85,.1),U(1.1,-.2),U(1.5,-.1)],.012,Ad,{seg:5,per:7}).at(S)}if(o){let S=s.m.clone();s.at(S.clone().multiply(Pe(0,d(1)+.05,-r/2-.06,.62)));let M=te(2830390);s.block("gloss",.27,.27,.4,.09,M,Pe(0,.26,-.08)).block("gloss",.275,.05,.36,.02,te(14211284),Pe(0,.2,-.08)).block("gloss",.2,.1,.3,.04,$t,Pe(0,.09,-.08)),s.block("gloss",.09,.62,.16,.035,M,Pe(0,-.24,-.1)).block("gloss",.2,.015,.3,.006,M,Pe(0,-.45,-.14)),s.geo("gloss",new In(1,14,10),M,Pe(0,-.6,-.12,0,0,0,.05,.05,.17)).block("gloss",.018,.2,.12,.008,M,Pe(0,-.7,-.1));for(let E=0;E<3;E++)s.geo("gloss",new In(1,10,6),Is,Pe(0,-.6,-.29,0,0,E*2.094).multiply(Pe(0,.075,0,0,.6,0,.045,.07,.008)));s.block("paint",.12,.22,.07,.02,$t,Pe(0,0,.05)).pipe("paint",[[0,.18,.1],[.05,.2,.45]],.018,$t),s.at(S)}}var y0=(()=>{let e=new Uint8Array(16384);for(let i=0;i<64;i++)for(let r=0;r<64;r++){let o=c=>Ve(0,.42,Math.min(c,1-c)),a=(i*64+r)*4;e[a+3]=255*o((r+.5)/64)*o((i+.5)/64)}let t=new Cn(e,64,64);t.magFilter=t.minFilter=Ft,t.needsUpdate=!0;let n=new gn({map:t,color:0,transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return(i,r,o,a,c)=>{let l=new Mn(a,c,4,6).rotateX(-Math.PI/2).rotateY(o),h=l.attributes.position;for(let d=0;d<h.count;d++){let f=h.getX(d)+i,m=h.getZ(d)+r;h.setXYZ(d,f,De(f,m)+.015,m)}l.computeBoundingSphere();let u=new Ke(l,n);u.matrixAutoUpdate=!1,u.renderOrder=-1,lt.add(u)}})(),M0=(s,e,t,n,i,r,o,a)=>s.spin("hull",[[.001,-o/2-r*.5],[r*.6,-o/2-r*.4],[r,-o/2],[r,-o*.2],[r*1.04,-o*.18],[r*1.04,-o*.14],[r,-o*.12],[r,o*.12],[r*1.04,o*.14],[r*1.04,o*.18],[r,o*.2],[r,o/2],[r*.6,o/2+r*.4],[.001,o/2+r*.5]],a,Pe(e,t,n).multiply(new ge().makeRotationY(i)).multiply(new ge().makeRotationZ(Math.PI/2)),18);{let s=te(1846357),e=te(15129796),t=te(7251663),n=te(2449581),i=te(15657955),r=te(10364448),o=te(12599338),a=(d,f,m,x,g,p=0)=>{let _=new wn;return _.at(new ge().compose(new w(d,De(d,f)-.05+p,f),new Je().setFromEuler(new Pt(g.rx||0,m,x,"YXZ")),new w(1,1,1))),RM(_,g),y0(d,f,m,1.9,5),_},c=new wn,l=2,h=-118;c.at(new ge().compose(new w(l,De(l,h)+.01,h),new Je().setFromEuler(new Pt(-.2,.06,0,"YXZ")),new w(1,1,1))),TM(c),c.at(c.m.clone().multiply(Pe(-.02,1.6,.6,0,-.45,0,1.12))),AM(c),c.build(),y0(l-.02,h-.05,.06,1.75,3.3);let u={strakes:[r,r,s,s,s,o,e,e],rail:t,inside:t};a(3.5,-223,1.9,.12,{...u,key:1}).build();{let d=a(-7,-218,.5,.2,{kind:"skiff",strakes:[n,n,i,i,i,i,n],rail:r,inside:i,motor:!0,L:4.6,key:2});d.at(new ge);let f=(m,x,g)=>De(m,x)+g;M0(d,-5.2,f(-5.2,-217.2,.14),-217.2,.9,.15,.75,te(14393626)),M0(d,-5,f(-5,-216.8,.13),-216.8,.5,.15,.7,te(14715410)),d.geo("hull",new In(.2,16,12),n,Pe(-5.7,f(-5.7,-216.3,.15),-216.3)),d.build()}a(7,-216,-.4,-.18,{kind:"skiff",strakes:[r,r,r,o,o,o,i],rail:i,inside:te(12178399),L:4.5,key:3}).build(),a(15,-221,1.1,Math.PI+.16,{kind:"skiff",strakes:[r,r,r,n,i,i,i],rail:$t,inside:i,L:4.3,bare:!0,key:4},.74).build(),a(-15,-214,-1,-.2,{...u,strakes:[n,n,i,i,i,i,n,r],rail:n,inside:i,key:5}).build()}{let s={},e=(n,i)=>{let r=(n>0?"e":"w")+(i<-137?"s":"n")+(Math.abs(n)>62?"o":"i");return s[r]||(s[r]=new wn,s[r].lite=!0),s[r]},t=0;for(;t<80;){let n=q(-110,110),i=q(-190,-85);if(Math.abs(n)<20)continue;let r=De(n,i);if(r<4)continue;let o=q(5,10),a=q(3,6),c=q(5,9);t++,Yo.push([n,i,Math.max(o,c)*.8]),fi(()=>{let l=e(n,i),h=ft(),u=He(h<.74?vt:h<.84?te(15786685):h<.92?te(15520704):te(14016740),q(.9,1)),d=bd(SM),f=a>4.1,m=f?2.75:Math.max(2.5,a-.8);l.at(zr(n,r,i,q(-.16,.16)));let x=o/2,g=c/2,p=De(n,i+g)-r,_=()=>ft()<.42,y=(M,E,P,N,D)=>{let I=Math.max(1,Math.round(M/2.7)),F=[];for(let U=0;U<I;U++){if(ft()<.18)continue;let G=N&&U===Math.floor(I/2),B=G?1.05:q(.75,1),j=G?2.05:Math.min(q(.95,1.3),D-E-.45);j<.45||F.push({x:M*(U+.5)/I+q(-.25,.25),y:G?P:E,w:B,h:j,arch:G&&ft()<.5&&D>2.95,kind:G?"door":bd(["shut","open","glass","open"]),col:d,lit:_()})}return F},v=n<0?"r":"l",A={l:y(c,1,0,!1,m),r:y(c,1,0,!1,m)};if(A[v]=y(c,.95,.05,!0,m),l.cube(-x,x,-2.6,m,-g,g,u,{f:y(o,Math.max(.95,p+.75),0,!1,m),b:y(o,.6,-.6,!0,m),...A}),f){let M=q(.5,.78),E=o*M,P=ft()<.5?-1:1,N=P<0?-x:x-E,D=-g,I=-g+c*q(.7,1),F=m+q(2.5,2.9);l.cube(N,N+E,m,F,D,I,u,{f:y(E,m+.95,0,!1,F),b:y(E,m+.9,m,!0,F),l:y(I-D,m+.95,m+.05,P>0,F),r:y(I-D,m+.95,m+.05,P<0,F)})}else if(ft()<.3){let M=ft()<.5?-1:1;l.cube(M*x*.55-.9,M*x*.55+.9,m,m+1.7,-g+.1,-g+2,u,{lip:.12})}let b=q(-x+.8,x-.8),T=q(-.5,g-.8),S=m+0;if(ft()<.45&&l.box("plaster",b-.3,b+.3,S,S+1.25,T-.3,T+.3,u).box("stone",b-.38,b+.38,S+1.25,S+1.33,T-.38,T+.38,ls),ft()<.4){let M=q(3,Math.min(5.5,c)),E=n<0?1:-1;l.at(l.m.clone().multiply(zr(E*x,0,0,E*Math.PI/2))),l.porch(-M/2,M/2,0,q(2.4,3.2),.06,2.25,M>4?3:2,u)}})}Yo.push([-34,-150,9],[-29,-143,4]),fi(()=>{let n=e(-34,-150),i=De(-34,-150),r=te(14927486),o=te(15985103),a=4.5,c=7,l=1.9;n.lite=!1,n.at(zr(-34,i,-150));let h=x=>({x,y:3.6,w:.9,h:1.4,arch:!0,kind:"glass",col:o,frame:o,deep:.3}),u=[2,4.7,7.3,10].map(h);n.wall([-a,-3,6],[1,0,0],[0,0,1],9,c+3,[{x:4.5,y:3+.9,w:1.8,h:2.1,arch:!0,kind:"door",col:te(5913382),deep:.35},{x:4.5,y:3+4.6,w:1.1,h:.75,arch:!0,kind:"glass",col:o,frame:o,deep:.3}],r),n.wall([a,-3,6],[0,0,-1],[1,0,0],12,c+3,u.map(x=>({...x,y:6.6})),r).wall([-a,-3,-6],[0,0,1],[-1,0,0],12,c+3,u.map(x=>({...x,y:6.6})),r).wall([a,-3,-6],[-1,0,0],[0,0,-1],9,c+3,[],r),[6,-6].forEach(x=>{let g=[0,0,Math.sign(x)];n.quad("plaster",[[-a,c,x],[a,c,x],[0,c+l,x],[0,c+l,x]],g,r)}),[-1,1].forEach(x=>{n.quad("plaster",[[x*(a+.35),c-.1,6.25],[0,c+l+.05,6.25],[0,c+l+.05,-6.2],[x*(a+.35),c-.1,-6.2]],[x*.4,1,0],te(13081208),[.85,1,1,.85]),n.quad("plaster",[[x*(a+.35),c-.45,6.26],[0,c+l-.28,6.26],[0,c+l+.06,6.26],[x*(a+.35),c-.09,6.26]],[0,0,1],o).quad("plaster",[[x*(a+.35),c-.45,6.26],[0,c+l-.28,6.26],[0,c+l-.28,6],[x*(a+.35),c-.45,6]],[0,-1,0],o,.5),[a-.35,2.05].forEach(g=>n.box("plaster",x*g-.35,x*g+.35,-3,c-.45,6,6.14,o));for(let g=0;g<5;g++)n.box("plaster",x>0?a:-a-.12,x>0?a+.12:-a,-3,c-.3,-5.9+g*2.75,-5.4+g*2.75,o);n.box("plaster",x>0?a:-a-.25,x>0?a+.25:-a,c-.35,c-.1,-6.1,6.1,o)}),n.box("plaster",-a-.1,a+.1,c-.55,c-.3,6,6.24,o),n.at(zr(-29,i,-143));let d={x:1.5,y:9.2,w:1.15,h:1.5,arch:!0,kind:"dark",col:o,deep:.55},f={x:1.5,y:4.6,w:.5,h:.9,kind:"dark",col:o,deep:.3},m=[d,f];n.cube(-1.5,1.5,-3,12,-1.5,1.5,r,{f:m,b:m,l:m,r:m,lip:.35,out:.2}),n.rim(-1.5,1.5,-1.5,1.5,[[0,8.3],[.14,8.36],[.14,8.55],[0,8.6]],o),[[0,1],[1,0],[0,-1],[-1,0]].forEach(([x,g])=>{let p=[x*1.35-g*1.35,12.1,g*1.35+x*1.35],_=[x*1.35+g*1.35,12.1,g*1.35-x*1.35];n.quad("plaster",[p,_,[0,15.6,0],[0,15.6,0]],[x,.4,g],te(15259298),[.85,.85,1,1])}),[-1,1].forEach(x=>[-1,1].forEach(g=>n.post("plaster",x*1.35,g*1.35,12.3,13.1,.14,.02,o,6))),n.box("paint",-.03,.03,15.5,16.5,-.03,.03,te(2763306)).box("paint",-.25,.25,16.05,16.11,-.03,.03,te(2763306)),n.lite=!0}),Object.values(s).forEach(n=>n.build())}{let s=new wn,e=1.25,t={[-1]:[-121.6,-144.4],1:[-115.2,-130.8]},n=(l,h)=>De(l,h)+1.95,i=(l,h)=>De(l,h)-.7;[-1,1].forEach(l=>{let h=l*3.4,u=-99.6;[...t[l],null].forEach(d=>{let f=d===null?-152:d+e/2+.25;if(s.run([h,u],[h,f],n,i,.46,vt,{bare:1}),d===null)return;let m=De(h,d),x=d+e/2,g=d-e/2;u=g-.25,[x+.27,g-.27].forEach(y=>s.pillar(h,y,m-.9,m+2.3,.56)),s.flags(Math.min(h-.3,h+.3),Math.max(h-.3,h+.3),g,x,m+.13,1,1);let p=7,_=l<0?zn:te(5215416);for(let y=0;y<p;y++){let v=ie(g,x,y/p)+.012,A=ie(g,x,(y+1)/p)-.012,b=1.75+.22*Math.sin((y+.5)/p*Math.PI);s.box("paint",h-.025,h+.025,m+.2,m+b,v,A,He(_,.8+.35*Ze(y,d)))}[.45,1.45].forEach(y=>s.box("paint",h-.05,h+.05,m+y,m+y+.1,g,x,He(_,.8)))}),[-99.6,-152].forEach(d=>s.pillar(h,d,De(h,d)-.9,De(h,d)+2.2,.6))});let r=(l,h,u)=>({x:l,y:.05,w:1.1,h:2,arch:!0,kind:"door",col:h,...u}),o=(l,h,u,d="open",f=.95,m=1.25)=>({x:l,y:h,w:f,h:m,kind:d,col:u,lit:(l*7+h)%2>1}),a=(l,h)=>{s.at(zr(l,De(l,h)-.6,h,l<0?Math.PI/2:-Math.PI/2)),s.cube(-4,4,-1.7,3.55,-3.5,3.5,vt,{f:[{...r(2.4,zn),y:.32,h:1.95},o(5.7,1.2,zn),o(.75,1.3,zn,"shut",.7,.95)],b:[o(2,1.6,zn),o(5.8,1.6,zn)],l:[o(1.9,1.75,zn),o(5.1,1.75,zn,"shut")],r:[o(1.9,1.75,zn,"shut"),o(5.1,1.75,zn)]}),s.porch(-4,4,3.5,7,.3,2.55,3,vt,!0),[-1.9,1.9].forEach(u=>s.box("plaster",u-1.35,u+1.35,.3,.75,6.4,6.9,vt)),s.box("plaster",2.45,3.15,3.5,4.75,-2.6,-1.9,vt).rim(2.45,3.15,-2.6,-1.9,[[0,4.7],[.08,4.74],[.08,4.84],[-.35,5.05]],vt)},c=(l,h)=>{s.at(zr(l,De(l,h)-.6,h,l<0?Math.PI/2:-Math.PI/2)),s.cube(-3.5,3.5,-1.7,3.15,-3,3,vt,{f:[{...r(5.1,jn),h:1.9},o(1.9,1.15,jn)],b:[o(3.5,1.5,jn)],l:[o(1.8,1.7,jn,"open",.9,1.05),o(4.4,1.7,jn,"shut",.9,1.05)],r:[]}),s.cube(-3.5,1,3.15,5.95,-3,1.5,vt,{f:[{x:2.9,y:3.2,w:.95,h:2.05,kind:"shut",col:jn},o(.95,4.1,jn,"shut",.7,.95)],l:[o(2.2,4.1,jn)],r:[o(2.6,4.1,jn,"open",.9,1.15)],b:[o(2.2,4.1,jn)]}),s.box("plaster",3.5,4.6,-1.7,.02,-2.7,2.9,vt).steps(3.5,4.6,2.9,-2.6,0,3.2,16);for(let u of[3.62,4.6]){let d=[1,0,0];s.quad("plaster",[[u,-1.7,2.9],[u,-1.7,-2.7],[u,3.15,-2.7],[u,0,2.9]],d,vt)}s.run([4.7,3.1],[4.7,-2.8],(u,d)=>ie(4.05,.85,(d+2.8)/5.9),()=>-1.7,.24,vt,{step:6,wob:0}),s.run([-3.3,2.8],[3.3,2.8],()=>4.2,()=>3.3,.24,vt,{step:3,wob:0}),s.box("plaster",-.6,0,5.95,7.1,-2.4,-1.8,vt).box("stone",-.7,.1,7.1,7.18,-2.5,-1.7,ls)};[[a,-11.6,-106],[c,7.6,-113],[c,-7.6,-124],[a,11.6,-131],[a,-11.6,-141],[c,7.6,-146]].forEach(([l,h,u])=>l(h,u)),s.at(new ge).build()}function CM(s,e,t,n,i,r){let o=[],a=new _t;for(let c=0;c<i;c++){let l=q(.5,1.1)*n;a.position.set(q(-n,n),q(-n*.6,n*.8),q(-n*1.4,n*1.4)),a.rotation.set(q(0,3),q(0,3),0),a.updateMatrix(),o.push([new ns(l*.8,0),a.matrix.clone()])}fi(()=>Vr(Gr(zd(o,i*11,.85,r)),di,s,e,t))}CM(-3.5,De(-3.4,-139)+2.9,-139,1.2,12,[_n.plumbago]);{let s=new wn,e=12.06,t=(h,u)=>De(h,u);[-1,1].forEach(h=>{s.run([h*2,-165.3],[h*15.2,-165.3],()=>12.32,()=>7.7,.56,vt,{bare:.2}),s.run([h*15.2,-165.3],[h*15.2,-190.2],(u,d)=>t(u,d)+1.1,(u,d)=>t(u,d)-.5,.5,vt,{bare:.45}),s.run([h*15.2,-190],[h*2.9,-190],()=>9.05,()=>7.6,.5,vt,{bare:.45}),s.pillar(h*2.65,-190,7.6,9.3,.62),s.run([h*1.79,-164.7],[h*1.79,-172.4],(u,d)=>e+.92+4/7*At(d+165,-7,0),()=>6.6,.38,vt,{bare:.12,wob:.008}),[[-164.75,e+1.02],[-172.35,9.12]].forEach(([u,d])=>s.pillar(h*1.79,u,d-3,d,.5))}),s.steps(-1.62,1.62,-165,-172,e,e-4,22,{tile:!0}),s.flags(-1.56,1.56,-165,-163.2,e,3,2,3),s.flags(-1.56,1.56,-175.2,-172,8.055,3,4,8),hs.tile=al(.04,.3,{map:Qn.tiles.value}),Qn.tiles.then=h=>{hs.tile.map=h},hs.cane=Us(new En({vertexColors:!0,side:Rt}),"cane",1.3),s.run([5.06,-158.8],[5.06,-153.2],()=>13.16,()=>11.8,.26,vt,{bare:.25,wob:.012}),s.run([3.94,-158.66],[3.94,-153.34],()=>12.52,()=>11.8,.17,vt,{bare:.2,wob:.008}),[-158.66,-153.34].forEach(h=>s.run([3.78,h],[5.14,h],()=>12.84,()=>11.8,.28,vt,{bare:.2,wob:.01,step:.4})),s.quad("tile",[[3.98,12.47,-158.56],[4.95,12.47,-158.56],[4.95,12.47,-153.44],[3.98,12.47,-153.44]],[0,1,0],[1.22,1.22,1.18],[1,.78,.78,1],[[0,0],[1.617,0],[1.617,8.533],[0,8.533]]);let n=new qr,i=-6.4,r=-156,o=(h,u,d)=>new w(h,12+u,d),a=te(10123864),c=(h,u,d,f)=>{let m=te(4862502,.8+.4*Ze(f,3)),x=u.clone().sub(h).normalize(),g=h.clone().lerp(u,.5).add(new w(0,.02*(Ze(f,7)-.5),.03*(Ze(f,9)-.5)));n.limb([h,g,u],p=>d*ie(1.06,.92,p),{seg:10,nb:6,col:m,lobes:.02,kind:.75}),[[h,-1,1.06],[u,1,.92]].forEach(([p,_,y])=>n.geo(new br(d*y,10),a,new ge().compose(p,new Je().setFromUnitVectors(new w(0,0,1),x.clone().multiplyScalar(_)),new w(1,1,1))))};[-2.2,2.2].forEach((h,u)=>{[-4,4].forEach(d=>s.turn(i+h,r+d,12,[[.345,-.3],[.335,.03],[.315,.12],[.305,.6],[.29,1.5],[.26,2.5],[.258,2.56],[.285,2.6],[.34,2.625],[.35,2.65],[.35,2.73],[.335,2.755],[.001,2.76]],vt)),c(o(i+h,2.86,r-4.5),o(i+h,2.86,r+4.5),.115,u)});for(let h=0;h<9;h++)c(o(i-2.62-.1*Ze(h,1),3.03,r-4+h),o(i+2.62+.1*Ze(h,2),3.03,r-4+h),.072,h+5);for(let h=i-2.5,u=0;h<i+2.5;u++){let d=.07+.09*Ze(u,11),f=15.115+.012*Ze(u,13),m=te(10120262,.75+.5*Ze(u,17));s.box("cane",h,h+d,f,f+.03,r-4.32-.16*Ze(u,19),r+4.32+.16*Ze(u,23),m),h+=d+(Ze(u,29)>.7?.014:.002)}[-3.5,-1.5,.5,2.5].forEach((h,u)=>c(o(i-2.55,3.165,r+h),o(i+2.55,3.165,r+h),.018,u+20));let l=new Ke(n.build(),Qo);l.matrixAutoUpdate=!1,lt.add(l),s.build()}var IM=(()=>{let s=document.createElement("canvas");s.width=256,s.height=256;let e=s.getContext("2d"),t=e.createImageData(256,256);for(let i=0;i<256;i++)for(let r=0;r<256;r++){let o=Math.min(r,255-r)/26,a=Math.min(i,255-i)/16,c=.72+.28*Ve(.25,.5,Ot(r*.42,i*.035))-.12*Ot(r*.05,i*.05);t.data[(i*256+r)*4+3]=255*Ve(0,1,o)*Ve(0,1,a)*c}e.putImageData(t,0,0);let n=new Ke(new Mn(5.9,9.4).rotateX(-Math.PI/2),new gn({map:new Sr(s),color:658968,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return n.position.set(-6.4,12.03,-154.9),lt.add(n),n})();{let s=new ge,e=new Je,t=Ds,n=[{p:5,faces:7,rough:.035},{p:7,faces:6,rough:.03},{p:4,faces:9,rough:.05},{p:9,faces:8,rough:.045}],i=[5263444,4408135,5526100,5986134,6048840,6572096,4736843,6249042,5065551,5656656,4144963,5392967],r=[[-7,-218],[7,-216],[15,-221],[-15,-214],[3.5,-223]],o=new Map,a=(u,d,f)=>{let m=Math.floor(u),x=Math.floor(d);for(let p=-1;p<=1;p++)for(let _=-1;_<=1;_++)for(let[y,v,A]of o.get(m+p+","+(x+_))||[])if(Math.hypot(u-y,d-v)<(A+f)*.86)return!1;let g=m+","+x;return o.has(g)||o.set(g,[]),o.get(g).push([u,d,f]),!0};[[-11,-221,1.3],[-4,-225,.9],[6,-227,1.2]].forEach(([u,d,f])=>a(u,d,f*.8));let c=(u,d,f)=>{let m=Array.from({length:8},()=>({mats:[],colors:[]})),x=u,g=u*40;for(;x>0&&g-- >0;){let p=q(-d,d),_=q(-232,-206),y=De(p,_),v=Ve(-215,-225,_+3*(Ot(p*.12,7.3)-.5)*2);if(ft()>.05+.95*v*Ve(.25,.55,Ot(p*.16+40,_*.3))||y<-.9)continue;let A=.09+.5*Math.pow(ft(),2.2)*(.5+.5*v);if(Math.abs(p)<1.6&&_>-214||r.some(([T,S])=>Math.hypot(p-T,_-S)<2.3+A)||!a(p,_,A))continue;let b=m[x%4+(A>.26?4:0)];x--,e.setFromEuler(new Pt(q(-.3,.3),q(0,6.28),q(-.3,.3))),b.mats.push(s.compose(new w(p,y+A*.18,_),e,new w(A*q(.9,1.35),A*q(.6,.85),A)).clone()),b.colors.push(new ae(i[Math.floor(ft()*i.length)]).multiplyScalar(q(.8,1.25)))}m.forEach((p,_)=>Fs(Os(f+(_>3?2:0),_%4+11,n[_%4]),ol.shore,p.mats,{colors:p.colors,cx:40,cz:60,lite:Os(_>3?1:0,_%4+11,n[_%4])}))};c(kn?500:900,24,2),c(kn?400:900,110,1),Ds=t;for(let u=0;u<260*6;u++)ft();let l=[],h=[];for(let u=0;u<500;u++){let d=q(-90,90);Math.abs(d)<3&&(d+=Math.sign(d||1)*4);let f=q(-201,-192);e.setFromEuler(new Pt(q(-.15,.15),0,q(-.15,.15))),s.compose(new w(d,De(d,f)-.1,f),e,new w(1,q(.7,1.3),1)),l.push(s.clone()),h.push(new ae().setHSL(.13+u*.618%1*.07,.14,.42+u*.377%1*.14).multiplyScalar(1.75))}fi(()=>Fs(Gr(Gc(2,2.1,3.1,_n.reed,.55)),di,l,{colors:h}))}var E0=new Tc,PM=s=>Uint8Array.from(atob(s),e=>e.charCodeAt(0)).buffer,LM=["goat","pot","cactus","banana","citrus","bougainvillea","palm","prickly_pear","agave","broom","grass_tuft","hibiscus","plumbago","caper"],vd={},K0=!1,DM=()=>Promise.all(LM.map(s=>new Promise((e,t)=>{let n=i=>{i.scene.traverse(r=>{if(!r.material)return;let o=r.material.name;if(o==="SG_tile"){r.material.side=Rt;return}vd[o]||(vd[o]=r.material,r.material.side=Rt,o==="SG_white"?Us(r.material,"plaster",3,!0):o==="SG_lava"&&Us(r.material,"lava",1.4)),r.material=vd[o]}),e([s,i.scene])};window.__KIT__?E0.parse(PM(window.__KIT__[s]),"",n,t):E0.load("assets/garden/"+s+".glb",n,void 0,t)}))).then(Object.fromEntries);function NM(s){pM(s);let e=(u,d,f,m={})=>{let x=s[u].clone();return x.position.set(d,(m.y??De(d,f))+(m.dy||0),f),x.rotation.set(m.rx||0,m.ry||0,m.rz||0,"YXZ"),x.scale.setScalar(m.s||1),lt.add(x),x},t=Math.PI/2,n=()=>q(0,6.28);e("goat",ci(-54)+6,-54,{ry:2.2}),e("goat",ci(-70)-9,-70,{ry:-1.1,s:.85}),e("bougainvillea",-4,-110,{dy:-.3}),e("bougainvillea",4,-127,{ry:Math.PI,dy:-.3}),e("pot",-2.6,-103),e("pot",2.7,-134,{ry:2}),e("bougainvillea",-9.2,-151.6,{y:12,ry:t}),e("palm",-3.8,-182.6,{ry:1}),e("palm",11,-158,{s:.78,ry:3}),e("palm",-12,-184,{s:.7,ry:5}),e("cactus",5.5,-176),e("cactus",7,-178.5,{s:.8,ry:2}),nl=e("cactus",-10.5,-156,{ry:4}),nl.visible=!um(),e("banana",3.6,-185),e("banana",-4,-187,{ry:2,s:1.15}),e("banana",9,-168.5,{ry:4}),e("citrus",-9,-171),e("citrus",9.5,-183,{ry:2}),e("citrus",-12.6,-172.4,{ry:4,s:.9}),e("citrus",8,-150.5,{ry:1}),[[2.4,-163.6],[-2.4,-163.6],[2.4,-173.6],[-2.4,-173.6],[-2,-150],[2.6,-189]].forEach(([u,d])=>e("pot",u,d,{ry:n()})),e("bougainvillea",-14.3,-176.6,{y:8,ry:0}),e("plumbago",-13.9,-180.4,{y:8,s:1.25}),e("plumbago",-13.9,-187.2,{y:8,s:1.1,ry:2}),e("hibiscus",-9.6,-180.2,{y:8}),e("hibiscus",-10.8,-181.6,{y:8,s:.85,ry:2}),e("hibiscus",-8.5,-181.7,{y:8,s:.9,ry:4}),Oo(Array.from({length:15},(u,d)=>{let f=d/15*6.283;return{x:-9.6+Math.cos(f)*2.6,y:8,z:-181+Math.sin(f)*2.3,s:q(.27,.38),ry:n()}}),-.05,{flat:!0}),e("caper",-8.2,-189.85,{y:9,ry:Math.PI}),e("caper",-6.3,-189.9,{y:9,ry:Math.PI+.5,s:.9}),e("caper",-4.6,-189.85,{y:9,ry:Math.PI-.4,s:.8}),e("pot",-7.3,-172.2,{y:8}),e("pot",-6.3,-173.1,{y:8,ry:2,s:.85}),e("pot",-8.1,-173.5,{y:8,ry:4,s:1.1});{let u=new qt;u.position.set(-2.4,8,-185.2),u.rotation.y=.6,Dc(1.5,.08,1.5,Dd.dark,0,.04,0,u);let d=new Er(new cc(new si(1.5,1.2,1.5)),new Ss({color:15526628}));d.position.y=.68,u.add(d);let f=Kt(16734763);Dc(.5,.5,.5,f,-.3,.33,.2,u).rotation.y=.3,Dc(.42,.42,.42,Kt(2763565),.3,.29,-.25,u).rotation.y=.8,Dc(.34,.34,.34,f,.1,.72,.05,u).rotation.set(.4,.5,.2),lt.add(u)}let i=new ge,r=new Je,o=new w(0,1,0);[[-11,-221,1.3],[11,-212,1.1],[-4,-225,.9],[20,-217,1.6],[-22,-219,1.8],[6,-227,1.2]].forEach(([u,d,f],m)=>{Fs(Os(kn?8:12,31+m,{p:14,faces:9,rough:.08,chip:.08}),ol.shore,[i.compose(new w(u,De(u,d)+.16*f,d),r.setFromEuler(new Pt(.1*(m%3-1),n(),.08)),new w(f,f*.62,f*.8)).clone()],{colors:[wd[[1,3,4,1,0,4][m]].clone()],lite:Os(5,31+m,{p:14,faces:9,rough:.08,chip:.08})})}),MM();let a=(u,d,f=0,m=1/0)=>{let x=s[u];x.updateMatrixWorld(!0),x.traverse(g=>{g.isMesh&&Fs(g.geometry,g.material,d.map(p=>i.compose(new w(p.x,p.y+f*p.s,p.z),r.setFromAxisAngle(o,p.ry),new w(p.s,p.s,p.s)).clone().multiply(g.matrixWorld)),{far:m,lite:g.userData.lite||x.userData.lite,...g.userData.lite?{cx:36,cz:36}:d.length<500&&!x.userData.lite?{cx:180,cz:90}:{}})})},c=(u,d=16)=>(f,m)=>Go(f,m)>u&&!Td(f,m)&&jc(f,m)&&Z0(f,m)>d,l=(u,d,f,m,x,g,p)=>Array.from({length:u},(_,y)=>{let v=q(d,f),A=ci(v)+(Ze(y,u)<.5?-1:1)*q(m,x);return{x:A,y:De(A,v),z:v,ry:q(0,6.28),s:q(g,p)}});a("grass_tuft",[...Jn(2300,(u,d)=>c(1.7,0)(u,d)&&Hr(u,d)>66,-150,150,-204,60,.8,1.9),...l(320,-97,4,1.7,5,.7,1.5),...Jn(90,(u,d)=>Math.abs(u)>3.6&&!(u<-3&&d>-162)&&!(u>3&&d>-160&&d<-152),-14.3,14.3,-189,-150,.5,1)],0,130),a("broom",Jn(340,(u,d)=>c(4)(u,d)&&Hr(u,d)>72,-150,140,-100,50,.8,1.8)),a("prickly_pear",[...Jn(150,c(5),-130,130,-202,-15,.8,1.6),...[-149.4,-159,-168,-176].flatMap((u,d)=>[{x:d%2?13.6:-13.6,y:De(13.6,u),z:u,ry:d,s:1.1}])]),a("agave",[...Jn(190,c(3.2),-140,130,-202,20,.7,1.7),...l(40,-95,-5,2.4,4.5,.6,1.1),...[[-13.5,-188],[13.5,-188],[13.3,-151],[-3.4,-189],[3.6,-189.2],[12.5,-173]].map(([u,d],f)=>({x:u,y:De(u,d),z:d,ry:f,s:1.2}))]),Oo([...Jn(170,(u,d)=>c(2.6)(u,d),-160,130,-100,75,.3,1.7),...l(50,-96,0,2,3.6,.15,.4)],-.1),Oo(Jn(170,(u,d)=>c(2.6)(u,d)&&Hr(u,d)<130,-160,60,-60,90,.4,2.2)),fi(()=>{let u=[];for(let f=0;f<(kn?500:900);f++){let m=6-100*Math.pow(ft(),1.5),x=ft()<.5?-1:1,g=ci(m)+x*(.5+11*Math.pow(ft(),1.6)),p=.025+.2*Math.pow(ft(),4)+(Math.abs(g-ci(m))>1.5?.05*ft():0);u.push({x:g,y:De(g,m),z:m,ry:q(0,6.28),s:p})}Oo(u,.05);let d=[];for(let f=0;f<(kn?350:800);f++){let m=q(-22,70),x=ci(m)-3-62*Math.pow(ft(),1.3)+(ft()<.3?q(6,40):0),g=.06+.42*Math.pow(ft(),3.5);Go(x,m)>2&&Hr(x,m)<116&&d.push({x,y:De(x,m),z:m,ry:q(0,6.28),s:g})}Oo(d,.03)});let h=(u,d)=>Math.abs(u)>18&&jc(u,d);a("citrus",Jn(55,h,-115,115,-196,-90,.8,1.2,4)),a("palm",Jn(26,h,-115,115,-196,-90,.55,1.05,4)),a("bougainvillea",Yo.slice(0,80).filter((u,d)=>d%4===0).map(([u,d,f])=>({x:u+f*.75,y:De(u+f*.75,d)-.3,z:d,ry:q(0,6.28),s:q(.9,1.2)}))),a("pot",Jn(40,(u,d)=>h(u,d)&&!Yo.every(([f,m,x])=>(u-f)**2+(d-m)**2>(x+3)**2),-115,115,-196,-90,.9,1.3,4))}DM().then(async s=>{let e=new Set(lt.children);NM(s);let t=lt.children.filter(i=>!e.has(i)),n=i=>t.forEach(r=>r.traverse(o=>o.layers.set(i)));n(_M),await Y0(),n(0),K0=!0,q0(),vM(),window.__kit=!0}).catch(s=>console.error("kit failed",s));var Nc=[{t:0,top:66055,mid:197905,hor:526874,glow:0,lit:2106938,shade:658712,cloud:0,isle:1053468,haze:.3,fog:723998,sun:6320320,si:.12,hi:.35,hs:5924520,hg:1709074,sea:857638},{t:.1,top:197903,mid:724258,hor:2365484,glow:2756616,lit:4864586,shade:1315876,cloud:.12,isle:1382178,haze:.3,fog:1380906,sun:7370944,si:.15,hi:.4,hs:5924520,hg:1709074,sea:1055276},{t:.27,top:4875664,mid:13216140,hor:15632974,glow:16749632,lit:16765600,shade:9072760,cloud:.9,isle:9075334,haze:.42,fog:13666918,sun:16756848,si:1.3,hi:.9,hs:11056352,hg:6965818,sea:4999772},{t:.46,top:4158644,mid:8826578,hor:13031652,glow:3813408,lit:16777215,shade:10465476,cloud:.95,isle:16051940,haze:.4,fog:14081506,sun:16774372,si:1.5,hi:1.9,hs:15265524,hg:11051671,sea:2906234},{t:1,top:3107248,mid:8038610,hor:12769512,glow:2104340,lit:16777215,shade:10465992,cloud:.95,isle:16777215,haze:.34,fog:13884900,sun:16777215,si:1.5,hi:2,hs:15397110,hg:11051671,sea:2643320}],$0=new ae,UM=new ae,Cs=(s,e,t,n)=>n.copy($0.setHex(s)).lerp(UM.setHex(e),t);function FM(s){let e=0;for(;e<Nc.length-2&&s>Nc[e+1].t;)e++;let t=Nc[e],n=Nc[e+1],i=Ve(t.t,n.t,s);["top","mid","hor","glow","lit","shade"].forEach(l=>Cs(t[l],n[l],i,rn[l].value)),rn.uCloud.value=ie(t.cloud,n.cloud,i),rn.uTime.value=Nd.uTime.value,Cs(t.isle,n.isle,i,$c.uLight.value),$c.uHaze.value=ie(t.haze,n.haze,i),Cs(t.fog,n.fog,i,lt.fog.color),Cs(t.sun,n.sun,i,Or.color),Or.intensity=ie(t.si,n.si,i),Cs(t.hs,n.hs,i,Hc.color),Cs(t.hg,n.hg,i,Hc.groundColor),Hc.intensity=ie(t.hi,n.hi,i),Cs(t.sea,n.sea,i,P0.material.color),Zr.position.copy(it.position).multiplyScalar(1-N0);let r=1-Ve(.08,.3,s);il.material.opacity=r,Wr.material.opacity=r,cl.opacity=.6*r*r,kd.uOpacity.value=.35+.65*r,nm.forEach(l=>{l.material.opacity=.8*r*r}),Jo.material.opacity=.85*r*r,hs.lamp.emissiveIntensity=1.7*r,IM.material.opacity=.45*Ve(.2,.45,s),Pd.intensity=(2.2*r+.1)*(.4+3.2*Ho),Od.uniforms.uOpacity.value=.6+.4*r,qo.material.opacity=.35+.65*r,sl.material.opacity=.75*r,Zc.uGlow.value=.3+.7*r,H0=.25+.75*r,B0.setHex(1905944).lerp($0.setHex(9275523),Ve(.15,.45,s));let o=ie(-.03,.42,Ve(.12,.6,s)),a=-.25,c=new w(Math.sin(a)*Math.cos(o),Math.sin(o),-Math.cos(a)*Math.cos(o));rn.uSunDir.value.copy(c),Kc.position.copy(it.position).addScaledVector(c,1e3),Kc.material.opacity=Ve(.1,.24,s)*(1-.75*Ve(.36,.52,s)),Or.position.copy(it.position).addScaledVector(c,100),Or.target.position.copy(it.position)}var Zo=-210,Ko=new w,S0=new w,b0=new Je,w0=new Je,Wo=new Je,OM=new w(Bt.x,De(Bt.x,Bt.z)+6,Bt.z),bn=[[0,0],[1,Zo]],$o=0;function J0(){let s=document.documentElement.scrollHeight-window.innerHeight;bn=[[0,0]],s>0&&document.querySelectorAll("main section[data-z]").forEach(t=>{let n=t.querySelector(".card")||t,i=n.getBoundingClientRect(),r=At((i.top+window.scrollY+i.height/2-window.innerHeight/2)/s,0,1),o=+t.dataset.z,a=bn[bn.length-1];r>a[0]+.01&&o<a[1]&&bn.push([r,o])});let e=bn[bn.length-1];e[0]<.995?bn.push([1,Zo]):(e[0]=1,e[1]=Zo)}function BM(s){for(let e=0;e<bn.length-1;e++)if(s<=bn[e+1][0])return ie(bn[e][1],bn[e+1][1],(s-bn[e][0])/Math.max(1e-6,bn[e+1][0]-bn[e][0]));return Zo}function HM(s){let e=BM(s),t=ci(e);$o=e/Zo,Ko.set(t,De(t,e)+1.7,e);let n=e-14,i=ci(n);S0.set(i,Math.max(De(i,n),0)+1.5,n),it.position.copy(Ko),it.lookAt(OM),b0.copy(it.quaternion),it.lookAt(S0),w0.copy(it.quaternion),Wo.slerpQuaternions(b0,w0,Ve(.015,.17,$o))}var j0=[["Orion",[[5.919,7.41],[5.418,6.35],[5.679,-1.94],[5.604,-1.2],[5.533,-.3],[5.796,-9.67],[5.242,-8.2],[5.585,9.93]],[[7,0],[7,1],[0,1],[0,2],[1,4],[2,3],[3,4],[2,5],[4,6]]],["Big Dipper",[[11.062,61.75],[11.031,56.38],[11.897,53.69],[12.257,57.03],[12.9,55.96],[13.399,54.93],[13.792,49.31]],[[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6]]],["Little Dipper",[[2.53,89.26],[17.537,86.59],[16.766,82.04],[15.734,77.79],[16.292,75.76],[14.845,74.16],[15.345,71.83]],[[0,1],[1,2],[2,3],[3,5],[5,6],[6,4],[4,3]]],["Cassiopeia",[[.153,59.15],[.675,56.54],[.945,60.72],[1.43,60.24],[1.906,63.67]],[[0,1],[1,2],[2,3],[3,4]]],["Cepheus",[[21.31,62.59],[21.478,70.56],[23.656,77.63],[22.828,66.2],[22.181,58.2]],[[0,1],[1,2],[2,3],[3,4],[4,0],[1,3]]],["Taurus",[[4.599,16.51],[5.438,28.61],[5.627,21.14],[4.478,15.87],[4.33,15.63],[4.382,17.54],[4.477,19.18],[3.791,24.11]],[[4,5],[5,6],[6,1],[4,3],[3,0],[0,2]]],["Gemini",[[7.577,31.89],[7.755,28.03],[6.629,16.4],[6.732,25.13],[6.383,22.51],[7.335,21.98]],[[0,1],[0,3],[3,4],[1,5],[5,2]]],["Canis Major",[[6.752,-16.72],[6.378,-17.96],[6.977,-28.97],[7.14,-26.39],[7.401,-29.3]],[[1,0],[0,3],[3,2],[3,4]]],["Canis Minor",[[7.655,5.22],[7.453,8.29]],[[0,1]]],["Auriga",[[5.278,46],[5.992,44.95],[5.995,37.21],[5.438,28.61],[4.95,33.17]],[[0,1],[1,2],[2,3],[3,4],[4,0]]],["Perseus",[[3.405,49.86],[3.136,40.96],[3.715,47.79],[3.08,53.51],[3.964,40.01],[3.902,31.88]],[[3,0],[0,2],[2,4],[4,5],[0,1]]],["Leo",[[10.14,11.97],[10.122,16.76],[10.333,19.84],[10.278,23.42],[9.879,26.01],[9.764,23.77],[11.235,20.52],[11.237,15.43],[11.818,14.57]],[[0,1],[1,2],[2,3],[3,4],[4,5],[2,6],[6,8],[8,7],[7,0],[6,7]]],["Bo\xF6tes",[[14.261,19.18],[14.75,27.07],[15.258,33.31],[15.032,40.39],[14.535,38.31],[14.53,30.37]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0]]],["Virgo",[[13.42,-11.16],[12.694,-1.45],[13.036,10.96],[12.927,3.4],[11.845,1.76]],[[0,1],[1,3],[3,2],[1,4]]],["Corona Borealis",[[15.549,31.36],[15.464,29.11],[15.578,26.71],[15.712,26.3],[15.826,26.07],[15.96,26.88]],[[0,1],[1,2],[2,3],[3,4],[4,5]]],["Hercules",[[17.251,36.81],[16.715,38.92],[16.688,31.6],[17.005,30.93],[16.504,21.49]],[[0,1],[1,2],[2,3],[3,0],[2,4]]],["Lyra",[[18.616,38.78],[18.739,39.67],[18.746,37.61],[18.835,33.36],[18.982,32.69],[18.908,36.9]],[[0,1],[0,2],[2,3],[3,4],[4,5],[5,2]]],["Cygnus",[[20.69,45.28],[20.37,40.26],[19.512,27.96],[20.77,33.97],[19.75,45.13]],[[0,1],[1,2],[4,1],[1,3]]],["Aquila",[[19.846,8.87],[19.771,10.61],[19.922,6.41],[19.425,3.11],[19.09,13.86],[20.188,-.82],[19.104,-4.88]],[[4,1],[1,0],[0,2],[2,5],[0,3],[3,6]]],["Scorpius",[[16.091,-19.81],[16.006,-22.62],[15.981,-26.11],[16.353,-25.59],[16.49,-26.43],[16.598,-28.22],[16.836,-34.29],[16.864,-38.05],[16.91,-42.36],[17.203,-43.24],[17.622,-43],[17.793,-40.13],[17.708,-39.03],[17.56,-37.1],[17.512,-37.3]],[[0,1],[2,1],[1,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11],[11,12],[12,13],[13,14]]],["Sagittarius",[[18.097,-30.42],[18.35,-29.83],[18.403,-34.38],[18.466,-25.42],[18.761,-26.99],[18.921,-26.3],[19.116,-27.67],[19.044,-29.88]],[[0,1],[1,2],[2,0],[1,3],[3,4],[4,1],[4,5],[5,6],[6,7],[7,4],[7,2]]],["Pegasus",[[23.079,15.21],[23.063,28.08],[.22,15.18],[.14,29.09],[22.691,10.83],[21.736,9.88]],[[0,1],[1,3],[3,2],[2,0],[0,4],[4,5]]],["Andromeda",[[.14,29.09],[.656,30.86],[1.162,35.62],[2.065,42.33]],[[0,1],[1,2],[2,3]]],["Crux",[[12.443,-63.1],[12.795,-59.69],[12.519,-57.11],[12.252,-58.75]],[[0,2],[1,3]]],["Centaurus",[[14.661,-60.83],[14.064,-60.37]],[[0,1]]]],zM=[[6.399,-52.7],[1.629,-57.24],[22.961,-29.62]],Jt=Math.PI/180,Uc=23.4397*Jt,kM=new w(-1,0,-1).normalize(),VM=new w(1,0,-1).normalize(),ui={lat:38.79,lon:15.21};function Fc(s,e,t,n){let i=t-s,r=Math.sin(e),o=Math.cos(e),a=Math.sin(ui.lat*Jt),c=Math.cos(ui.lat*Jt);return n.copy(kM).multiplyScalar(r*c-o*Math.cos(i)*a).addScaledVector(VM,-o*Math.sin(i)).setY(r*a+o*Math.cos(i)*c)}var Q0=(s,e)=>[Math.atan2(Math.sin(s)*Math.cos(Uc)-Math.tan(e)*Math.sin(Uc),Math.cos(s)),Math.asin(Math.sin(e)*Math.cos(Uc)+Math.cos(e)*Math.sin(Uc)*Math.sin(s))];function GM(s){let e=Jt*(357.5291+.98560028*s),t=Jt*(1.9148*Math.sin(e)+.02*Math.sin(2*e)+3e-4*Math.sin(3*e));return Q0(e+t+Jt*102.9372+Math.PI,0)}function WM(s){let e=Jt*(218.316+13.176396*s),t=Jt*(134.963+13.064993*s),n=Jt*(93.272+13.22935*s);return Q0(e+Jt*6.289*Math.sin(t),Jt*5.128*Math.sin(n))}var $r=new qt,XM=new w(0,1,0);lt.add($r);var Ps=1050,em=200;function tm(s,e,t){let n=document.createElement("canvas"),i=n.getContext("2d"),r='500 44px "JetBrains Mono", ui-monospace, monospace';i.font=r;let o=Math.ceil(i.measureText(s).width+s.length*8)+16;n.width=o,n.height=64,i.font=r,i.letterSpacing="8px",i.fillStyle=t,i.textBaseline="middle",i.fillText(s,8,34);let a=new Sr(n);a.colorSpace=dt;let c=new Es(new Qi({map:a,transparent:!0,depthWrite:!1,fog:!1}));return c.scale.set(e*o/64,e,1),c.renderOrder=-1,c}var Wr=new bs(new rt,new ts({color:16774888,size:2.8,sizeAttenuation:!1,transparent:!0,fog:!1,depthWrite:!1}));Wr.geometry.setAttribute("position",new Ct(new Float32Array(em*3),3));var cl=new Lr({color:12900095,linewidth:1.6,transparent:!0,opacity:.6,depthWrite:!1});cl.fog=!1;var qc=new Pc(new As,cl),nm=j0.map(([s])=>{let e=tm(s.toUpperCase(),19,"#c2d1f2");return $r.add(e),e}),Jo=tm("\u25C7 L2 \xB7 JWST \xB7 ROMAN",19,"#ffd9a8");Jo.center.set(.06,.5);$r.add(Jo);[Wr,qc].forEach(s=>{s.renderOrder=-1,s.frustumCulled=!1,$r.add(s)});var kd={uSun:{value:new w},uOpacity:{value:1}},Hi=new Ke(new Mn(1,1),new kt({uniforms:kd,transparent:!0,depthWrite:!1,fog:!1,vertexShader:"varying vec2 vP; void main(){ vP = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 vP; uniform vec3 uSun; uniform float uOpacity;
    float mare(vec2 c, float r){ return 1.0 - smoothstep(r * 0.55, r, length(vP * 1.6 - c)); }
    void main(){
      float r2 = dot(vP * 1.6, vP * 1.6);
      if (r2 > 1.0) { float lit = 0.5 + 0.5 * dot(normalize(vec3(vP, 0.0)), uSun); float h = exp(-(sqrt(r2) - 1.0) * 7.0) * 0.18 * lit; gl_FragColor = vec4(vec3(1.0, 0.95, 0.85), h * uOpacity); return; }
      vec3 n = vec3(vP * 1.6, sqrt(1.0 - r2));
      float lit = smoothstep(-0.04, 0.08, dot(n, uSun));
      float m = max(max(max(mare(vec2(-0.25, 0.35), 0.3), mare(vec2(0.18, 0.36), 0.18)), max(mare(vec2(0.32, 0.12), 0.22), mare(vec2(0.66, 0.3), 0.11))),
                    max(max(mare(vec2(-0.55, 0.02), 0.36), mare(vec2(-0.15, -0.36), 0.18)), mare(vec2(0.5, -0.12), 0.15)));
      vec3 day = vec3(1.0, 0.97, 0.9) * (1.0 - 0.28 * m) * (0.82 + 0.18 * n.z);
      gl_FragColor = vec4(mix(vec3(0.07, 0.08, 0.11), day, lit), uOpacity);
    }`}));Hi.scale.setScalar(Ps*1.7*Jt*1.6);Hi.renderOrder=-1;Hi.frustumCulled=!1;$r.add(Hi);var Rd=new w,qM=new Je,im=-1e9;function Vd(s=Date.now()){im=Wt;let e=s/864e5-10957.5,t=Jt*(280.16+360.9856235*e+ui.lon),n=new w,i=new w,r=new w,o=Wr.geometry.attributes.position.array,a=[],c=0,l=x=>{x.y>-.01&&c<em&&(r.copy(x).multiplyScalar(Ps).toArray(o,c*3),c++)};j0.forEach(([,x,g],p)=>{let _=x.map(([v,A])=>Fc(v*15*Jt,A*Jt,t,new w));_.forEach(l),g.forEach(([v,A])=>{let b=_[v],T=_[A];if(b.y<.01||T.y<.01)return;let S=b.angleTo(T),M=Math.min(.9*Jt,S*.3)/S;n.lerpVectors(b,T,M).normalize().multiplyScalar(Ps),i.lerpVectors(b,T,1-M).normalize().multiplyScalar(Ps),a.push(n.x,n.y,n.z,i.x,i.y,i.z)}),r.set(0,0,0),_.forEach(v=>r.add(v)),r.normalize();let y=nm[p];y.visible=r.y>.04,y.position.copy(r).multiplyScalar(Ps).addScaledVector(XM,-22)}),zM.forEach(([x,g])=>l(Fc(x*15*Jt,g*Jt,t,n))),Wr.geometry.setDrawRange(0,c),Wr.geometry.attributes.position.needsUpdate=!0;let h=new As;a.length&&h.setPositions(a),qc.geometry.dispose(),qc.geometry=h,qc.visible=a.length>0;let[u,d]=GM(e),[f,m]=WM(e);Fc(u,d,t,Rd),Fc(f,m,t,n),Hi.visible=n.y>-.01,Hi.position.copy(n).multiplyScalar(Ps*.98),i.copy(Rd).negate(),Jo.visible=i.y>.02,Jo.position.copy(i).multiplyScalar(Ps)}function YM(){Hi.visible&&(Hi.lookAt(it.position),kd.uSun.value.copy(Rd).applyQuaternion(qM.copy(Hi.quaternion).invert()))}try{let s=JSON.parse(sessionStorage.getItem("garden-sky-here"));if(s&&isFinite(s.lat)&&isFinite(s.lon))Object.assign(ui,s);else throw 0}catch{fetch("https://get.geojs.io/v1/ip/geo.json").then(e=>e.json()).then(e=>{let t=parseFloat(e.latitude),n=parseFloat(e.longitude);if(!(!isFinite(t)||!isFinite(n))){ui.lat=t,ui.lon=n;try{sessionStorage.setItem("garden-sky-here",JSON.stringify(ui))}catch{}Vd()}}).catch(()=>{})}window.__sky={here:ui,place:(s,e,t)=>{ui.lat=s,ui.lon=e,Vd(t)}};var hi=window.matchMedia("(prefers-reduced-motion: reduce)").matches,T0=document.getElementById("alt"),ZM=document.getElementById("mark"),Qc=0,kr=0,Gd=()=>{let s=document.documentElement.scrollHeight-window.innerHeight;Qc=s>0?At(window.scrollY/s,0,1):0};window.addEventListener("scroll",()=>{Gd(),Te.on&&Math.abs(window.scrollY-Te.scrollY)>60&&ul()},{passive:!0});function ll(){let s=window.innerWidth,e=window.innerHeight;It.setSize(s,e,!1),Od.uniforms.uH.value=It.domElement.height/2,cl.resolution.set(s,e),it.aspect=s/e,it.fov=s<e?72:58,it.updateProjectionMatrix(),J0(),Gd()}window.addEventListener("resize",ll);window.addEventListener("load",ll);window.ResizeObserver&&new ResizeObserver(()=>{J0(),Gd()}).observe(document.querySelector("main"));var ot={yaw:0,pitch:0,yawT:0,pitchT:0,drag:null,hold:0},Cd=1.15,A0=.32,KM=.75,R0=.012,hl=()=>kr<R0&&Qc<R0&&!Te.on,Wd=s=>hl()?s:At(s,-Cd,Cd),sm=s=>{let e=hl()?KM:A0;return At(s,-A0,e)};Xr.addEventListener("pointerdown",s=>{if(!s.button){ot.drag={x:s.clientX,y:s.clientY,yaw:Wd(ot.yawT),pitch:sm(ot.pitchT)};try{Xr.setPointerCapture(s.pointerId)}catch{}document.documentElement.classList.add("is-looking")}});Xr.addEventListener("pointermove",s=>{let e=ot.drag;e&&(ot.yawT=Wd(e.yaw+(s.clientX-e.x)/window.innerWidth*(hl()?4.2:2.4)),ot.pitchT=sm(e.pitch+(s.clientY-e.y)/window.innerHeight*.9))});var rm=()=>{ot.drag&&(ot.drag=null,ot.hold=Wt+1.6,document.documentElement.classList.remove("is-looking"))};Xr.addEventListener("pointerup",rm);Xr.addEventListener("pointercancel",rm);window.addEventListener("keydown",s=>{s.target.closest&&s.target.closest("input, textarea, select")||((s.key==="ArrowLeft"||s.key==="ArrowRight")&&(ot.yawT=Wd(ot.yawT+(s.key==="ArrowLeft"?.25:-.25)),ot.hold=Wt+2.5,s.preventDefault()),s.key==="Escape"&&Te.on&&ul())});var Xo=12,el=Xo+1.55,om=[{x:-8.5,z:-156,n:[1,0]},{x:-8.5,z:-153.2,n:[1,0]},{x:-6.4,z:-151.75,n:[0,-1]},{x:-4.3,z:-152.9,n:[-1,0]},{x:-4.3,z:-159.1,n:[-1,0]},{x:-5.3,z:-163.4,n:[0,1]},{x:-7.5,z:-163.4,n:[0,1]},{x:-8.5,z:-158.8,n:[1,0]}],Xd=[{x:-11,z:-163.4,n:[0,1],rank:8},{x:-13.3,z:-163.4,n:[0,1],rank:9},{x:-14.5,z:-161,n:[1,0],rank:6},{x:-14.5,z:-158.4,n:[1,0],rank:3},{x:-14.5,z:-155.8,n:[1,0],rank:1},{x:-14.5,z:-153.2,n:[1,0],rank:5},{x:-12.6,z:-151.75,n:[0,-1],rank:7},{x:-8.64,z:-153.2,n:[-1,0],rank:2},{x:-8.64,z:-156,n:[-1,0],rank:0},{x:-8.64,z:-158.8,n:[-1,0],rank:4}],tl=om.length,$M=tl+Xd.length,Id=new w(-2.6,el,-156),Oc=[new w(-6.8,el,-161.6),new w(-10.4,el,-161.6)],am=new Oi;am.setCrossOrigin("anonymous");var JM=(()=>{let s=document.createElement("canvas");s.width=s.height=64;let e=s.getContext("2d"),t=e.createImageData(64,64);for(let n=0;n<64;n++)for(let i=0;i<64;i++)t.data[(n*64+i)*4+3]=150*Ve(0,9,Math.min(i,63-i))*Ve(0,9,Math.min(n,63-n));return e.putImageData(t,0,0),new gn({map:new Sr(s),color:0,transparent:!0,depthWrite:!1})})();function jM(s,e){let t=[[.062,0],[.062,.026],[.05,.038],[.034,.04],[.022,.03],[.008,.029],[0,.022],[0,.008]],n=new qr,i=o=>[[-s/2-o,-e/2-o],[s/2+o,-e/2-o],[s/2+o,e/2+o],[-s/2-o,e/2+o]],r=[[0,-1],[1,0],[0,1],[-1,0]];for(let o=0;o<4;o++)for(let a=0;a<t.length-1;a++){let[c,l]=t[a],[h,u]=t[a+1],d=(o+1)%4,f=i(c),m=i(h),x=Math.hypot(h-c,u-l),g=[r[o][0]*(u-l)/x,r[o][1]*(u-l)/x,(c-h)/x],p=n.pos.length/3,_=te(a>3?8806974:5913896,.88+.24*Ze(o,s*7));[[f[o],l],[f[d],l],[m[d],u],[m[o],u]].forEach(([y,v],A)=>{n.pos.push(y[0],y[1],v),n.nor.push(...g),n.col.push(..._),n.k.push(.66),n.uv.push((A<2?a:a+1)*.16+o,(o%2?y[1]:y[0])*.8)}),n.idx.push(p,p+1,p+2,p,p+2,p+3)}return n.build()}var QM=()=>{let s=new Cn(new Uint8Array([255,255,255,255]),1,1);return s.colorSpace=dt,s.needsUpdate=!0,s};function cm(s,e,t){let n=new qt,i=t||new wn,r=Math.abs(s.n[1]),o=Math.abs(s.n[0]),a=e&&s.x>-9?.88:.9;n.position.set(s.x,Xo,s.z),n.rotation.y=Math.atan2(s.n[0],s.n[1]),i.run([s.x-r*a,s.z-o*a],[s.x+r*a,s.z+o*a],(m,x)=>Xo+2.3-.07*Math.pow(((m-s.x)*r+(x-s.z)*o)/a,2),()=>Xo-.2,.2,vt,{bare:.42,wob:.008,step:.3});let c=new qt;t||(i.build(c),lt.add(c));let l=Vr(new rt,Qo,0,1.5,.098,n),h=Vr(new Mn(1,1),JM,.02,1.45,.11,n),u=new gn({color:2763565,map:QM()}),d=Vr(new Mn(1,1),u,0,1.5,.113,n),f=(m,x)=>{let g=Math.min(1.56/m,1.2/x);m*=g,x*=g,d.scale.set(m,x,1),h.scale.set(m+.32,x+.32,1),l.geometry.dispose(),l.geometry=jM(m,x)};return f(3,2),lt.add(n),{sp:s,room:e,g:n,wall:c,pm:u,fit:f,data:null,want:null}}var lm=new wn,hm=om.map(s=>cm(s,0,lm));lm.build();var Ur=Xd.map(()=>null),Ln=hm.slice(),nl=null,um=()=>Ln.length>tl;function eE(s){let e=At(s,tl,$M)-tl;Ln=hm.slice(),Xd.forEach((t,n)=>{let i=t.rank<e;i&&!Ur[n]&&(Ur[n]=cm(t,1)),Ur[n]&&(Ur[n].g.visible=Ur[n].wall.visible=i),i&&Ln.push(Ur[n])}),nl&&(nl.visible=!um()),K0&&q0(),Te.i>=Ln.length&&(Te.i=0),Te.on&&Yd(hi)}function tE(s,e){!s||!e||!e.src||(s.want=e.src,am.load(e.src,t=>{if(s.want!==e.src){t.dispose();return}t.colorSpace=dt,t.anisotropy=4,It.initTexture(t),s.pm.map&&s.pm.map.dispose(),s.pm.map=t,s.pm.color.set(16777215),s.pm.needsUpdate=!0,s.fit(t.image.width,t.image.height),s.data=e,Te.on&&Ln[Te.i]===s&&fm()},void 0,()=>{}))}var dm=s=>{s=Array.isArray(s)?s:[],eE(s.length),s.slice(0,Ln.length).forEach((e,t)=>tE(Ln[t],e))},Te={on:!1,i:0,b:0,room:0,scrollY:0,pos:new w,quat:new Je,tPos:new w,tQuat:new Je},Fr=new _t,sn={panel:document.getElementById("detour"),n:document.getElementById("detour-n"),name:document.getElementById("detour-name"),album:document.getElementById("detour-album"),note:document.getElementById("detour-note"),link:document.getElementById("detour-link"),main:document.querySelector("main")};function fm(){if(!sn.panel)return;let s=Ln[Te.i].data||{};sn.n.textContent=Te.i+1+" / "+Ln.length,sn.name.textContent=s.title||"Untitled",sn.album.textContent=s.album||"",sn.note.textContent=s.caption||"",sn.link&&(sn.link.href=s.url||"gallery.html",s.url?(sn.link.target="_blank",sn.link.rel="noopener noreferrer"):sn.link.removeAttribute("target"))}var at={on:!1,toPath:!1,t:0,u:0,dur:2,pts:[],curve:null,q0:new Je,q:new Je,tq:new Je},Ns={pos:new w,quat:new Je};function pm(s,e){at.pts=[Ns.pos.clone(),...s],at.curve=new Li(at.pts,!1,"centripetal"),at.dur=At(1.2+at.curve.getLength()/4,2,5.5),at.t=0,at.u=0,at.q0.copy(Ns.quat),at.q.copy(Ns.quat),at.toPath=e,at.on=!0,Te.b=1}function qd(){at.on&&(at.on=!1,Te.pos.copy(Ns.pos),Te.quat.copy(Ns.quat),Te.b=1)}var mm=(s,e)=>s===e?[]:e?[Oc[0].clone(),Oc[1].clone()]:[Oc[1].clone(),Oc[0].clone()];function Yd(s){let e=Ln[Te.i],t=e.sp;Fr.position.set(t.x+t.n[0]*2.7,el,t.z+t.n[1]*2.7),Fr.up.set(0,1,0),Fr.lookAt(t.x,Xo+.75,t.z),Fr.rotateY(Math.PI),Te.tPos.copy(Fr.position),Te.tQuat.copy(Fr.quaternion);let n=s?[]:mm(Te.room,e.room);Te.room=e.room,qd(),n.length&&(pm([...n,Te.tPos.clone()],!1),at.tq.copy(Te.tQuat)),s&&(Te.pos.copy(Te.tPos),Te.quat.copy(Te.tQuat)),fm(),ot.yawT=0,ot.pitchT=0}function gm(){if(Te.on=!0,Te.i=0,Te.scrollY=window.scrollY,at.on?qd():(Te.room=0,Te.pos.copy(Id),Te.quat.copy(Wo)),Yd(hi),sn.panel){sn.panel.hidden=!1,sn.main.inert=!0,document.documentElement.classList.add("is-detour");let s=sn.panel.querySelector('[data-detour="next"]');s&&s.focus({preventScroll:!0})}}function ul(){if(Te.on){if(Te.on=!1,!hi){let s=Id.clone().add(new w(1.2,0,0));qd(),pm([...mm(Te.room,0),Id.clone(),s,Ko.clone()],!0)}if(Te.room=0,sn.panel){sn.panel.hidden=!0,sn.main.inert=!1,document.documentElement.classList.remove("is-detour");let s=document.querySelector('[data-detour="start"]');s&&s.focus({preventScroll:!0})}}}var xm=s=>{Te.i=(Te.i+s+Ln.length)%Ln.length,Yd(hi)};document.addEventListener("click",s=>{let e=s.target.closest&&s.target.closest("[data-detour]");if(!e)return;let t=e.dataset.detour;t==="start"?gm():t==="end"?ul():xm(t==="next"?1:-1)});window.__detour={start:gm,end:ul,next:()=>xm(1),panels:()=>Ln.length};try{dm(JSON.parse(document.getElementById("garden-photos").textContent))}catch{}window.addEventListener("garden:photos",s=>dm(s.detail));var nE=new Je,iE=new w(0,1,0),sE=new w;function rE(s){if(HM(kr),at.on){at.t+=s;let i=At(at.t/at.dur,0,1);at.toPath&&(at.pts[at.pts.length-1].copy(Ko),at.curve.updateArcLengths()),at.u=i*i*i*(i*(i*6-15)+10),it.position.copy(at.curve.getPointAt(at.u));let r=At(i*1.35,0,1);at.q.slerpQuaternions(at.q0,at.toPath?Wo:at.tq,r*r*(3-2*r)),it.quaternion.copy(at.q),i>=1&&(at.on=!1,at.toPath?Te.b=0:(Te.pos.copy(it.position),Te.quat.copy(it.quaternion)))}else if((Te.on||Te.b>0)&&(Te.b=hi?Te.on?1:0:At(Te.b+(Te.on?1:-1)*s/1.6,0,1)),Te.b>0){let i=1-Math.exp(-s*2.4);Te.pos.lerp(Te.tPos,hi?1:i),Te.quat.slerp(Te.tQuat,hi?1:i);let r=Te.b*Te.b*(3-2*Te.b);it.position.lerpVectors(Ko,Te.pos,r),it.quaternion.slerpQuaternions(Wo,Te.quat,r)}else it.quaternion.copy(Wo);if(Ns.pos.copy(it.position),Ns.quat.copy(it.quaternion),hl())ot.hold=Wt+.4;else if(Math.abs(ot.yawT)>Math.PI){let i=Math.round(ot.yawT/(2*Math.PI))*2*Math.PI;ot.yawT-=i,ot.yaw-=i}if(!ot.drag&&Wt>ot.hold){let i=Math.exp(-s*1.3);ot.yawT*=i,ot.pitchT*=i}let e=hi?1:1-Math.exp(-s*10);ot.yaw+=(ot.yawT-ot.yaw)*e,ot.pitch+=(ot.pitchT-ot.pitch)*e;let t=Math.asin(At(sE.set(0,0,-1).applyQuaternion(it.quaternion).y,-1,1)),n=Ve(Cd,2.6,Math.abs(Math.atan2(Math.sin(ot.yaw),Math.cos(ot.yaw))));if(it.quaternion.premultiply(nE.setFromAxisAngle(iE,ot.yaw)),it.rotateX(ot.pitch-t*n),!hi){let i=Sd*Sd*.1*(1-Ve(.12,.4,$o));it.position.x+=Math.sin(Wt*47)*i,it.position.y+=Math.sin(Wt*61)*i}}var Bc=0,C0=!1,Yc=1;function oE(s){C0||Wt<3||(Bc=s>.045?Bc+1:Math.max(0,Bc-2),Bc>90&&(C0=!0,Yc=.45,It.setPixelRatio(1),ll()))}var aE=new gc;function _m(){let s=aE.getDelta(),e=Math.min(s,.05);Wt+=e,oE(s),kr=hi?Qc:kr+(Qc-kr)*(1-Math.exp(-e*5)),rE(e),FM($o),gM(),Fd.position.copy(it.position),il.position.copy(it.position),$r.position.copy(it.position),Wt-im>60&&Vd(),YM(),Wt>=Md&&(Ed=Wt,Md=Wt+20+Math.random()*12);let t=Wt-Ed,n=(t<.35?t/.35:t<1.9?1:Math.max(0,1-(t-1.9)/4.6))*(t<7?.86+.14*Math.sin(t*5.3)*Math.sin(t*2.1+1):1);for(Sd=n,Ho=Math.max(n,Ho-e*.11),pd+=e*70*Yc;pd>=1;)pd-=1,hd(0,0);for(md+=e*1150*Yc*n*n;md>=1;)md-=1,hd(1,n);for(gd+=e*(n>.2?250*Yc*n:0);gd>=1;)gd-=1,hd(2,n);for(let a=0;a<ei;a++){if(cs[a]<=0)continue;let c=a*3;if(cs[a]-=e,cs[a]<=0){Sn[c+1]=-9999,kc[a]=0;continue}let l=Vc[a];if(l!==4&&(Dt[c+1]-=16*e,Sn[c]+=Dt[c]*e,Sn[c+1]+=Dt[c+1]*e,Sn[c+2]+=Dt[c+2]*e,Dt[c+1]<0||l===1)){let u=Sn[c],d=Sn[c+2],f=De(u,d);if(l===1){let m=1-1*e;Dt[c]=(Dt[c]-(De(u+1.5,d)-f)/1.5*10*e)*m,Dt[c+2]=(Dt[c+2]-(De(u,d+1.5)-f)/1.5*10*e)*m}if(Sn[c+1]<f+.3){if(f<.3){cs[a]=0,Sn[c+1]=-9999,kc[a]=0;continue}Sn[c+1]=f+.3,l===3||l===0&&Math.random()<.62?(Vc[a]=4,cs[a]=Math.min(cs[a],l===3?1.6:7),Dt[c]=(Math.random()-.5)*9,Dt[c+1]=0,Dt[c+2]=(Math.random()-.5)*9,Sn[c+1]=f+.12):(l===0&&(Dt[c]*=.45,Dt[c+2]*=.45,Vc[a]=1),Dt[c+1]=(.6+Math.random()*.5)*(1+.45*Math.hypot(Dt[c],Dt[c+2])))}}let h=cs[a]/F0[a];zc[c]=Math.min(1,.2+h*2.2),zc[c+1]=.03+.85*Math.pow(h,1.7),zc[c+2]=.01+.62*Math.pow(h,5),kc[a]=U0[a]*(.55+.45*h)}["iPos","iVel","iCol","iSize"].forEach(a=>{Kr.attributes[a].needsUpdate=!0});let i=1+.07*Math.sin(Wt*9.1)*Math.sin(Wt*5.7)+.05*Math.sin(Wt*2.3),r=Math.max(n,Ho*.55);if(Zc.uHeat.value=Math.max(n*.95,.1,Zc.uHeat.value-e*.042),qo.scale.set((26+46*r)*i,(30+78*r)*i,1),qo.position.y=li.y+1+9*r,sl.scale.setScalar((110+250*Ho)*i),fd+=e*(n>.2?9:1.1),fd>=1){fd=0;let a=ud[dd];dd=(dd+1)%ud.length;let c=n>.2,l=Math.random()<.62?4.5:-5.5,h=a.userData;a.position.set(li.x+l*Jc.x+(Math.random()-.5)*5,li.y+1,li.z+l*Jc.z+(Math.random()-.5)*5),h.age=0,h.life=c?11+Math.random()*7:8,h.s=c?1:.55,h.turn=(Math.random()-.5)*.25,a.material.rotation=Math.random()*6.283,h.v.set(1+Math.random()*2,c?10+Math.random()*9:5,-1),a.visible=!0}let o=.3+.7*r;ud.forEach(a=>{let c=a.userData;if(!a.visible)return;if(c.age+=e,c.age>=c.life){a.visible=!1;return}c.v.y*=1-.2*e,c.v.x+=.9*e,a.position.addScaledVector(c.v,e),a.material.rotation+=c.turn*e;let l=c.age/c.life,h=a.position.y-li.y;a.scale.setScalar((9+c.age*5.5)*(.6+.4*c.s)),u0.copy(lM).lerp(cM,Math.exp(-h/16)).multiplyScalar(Math.exp(-h/(26+40*r))*o*H0),a.material.opacity=(.66*c.s+.1)*Math.min(1,c.age*2.5)*Math.pow(1-l,1.1),a.material.color.copy(B0).add(u0)}),Nd.uTime.value=Wt,T0&&(T0.textContent=String(Math.round(924*(1-$o))).padStart(3,"0")+" m",ZM.style.top=(kr*100).toFixed(2)+"%"),It.render(lt,it),requestAnimationFrame(_m)}ll();Y0().then(()=>_m());})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
